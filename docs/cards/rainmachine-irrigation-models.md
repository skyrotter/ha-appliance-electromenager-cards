# RainMachine irrigation controllers (read-only)

Five selectable original closed-cover front elevations of RainMachine controllers in the existing [irrigation card](irrigation.md). This is a read-only controller-specific mode. Its animated dashboard indicator represents reported run activity; it does not animate a sprinkler, valve, pump or water flow from a switch state.

<p align="center"><img src="../rainmachine-native-states.gif" width="900" alt="Actual Mini-8, Touch HD and Pro cards displaying reported running, queued and idle activities"></p>

## Exact controller fronts

Official RainMachine product photographs show white enclosure and gloss black touch panel. The Mini-8 has numeric segment display, Touch HD has broad touchscreen, and Pro has a smaller colour display. The models sharing a closed-cover face retain individual capacity-specific selectors; no fabricated design differences. The display and physical touch markings remain unlit/stylized because HA does not report the controller display UI or button illumination.

| Controller | Model key | OEM SKU / capacity | Exterior dimensions (W × H × D) | OEM source |
|---|---|---|---|---|
| Mini-8 | `rainmachine_mini8` | SPK2-8 / 8 | 115 × 115 × 27 mm | [Mini-8](https://www.rainmachine.com/products/rainmachine-mini-8.html) |
| Touch HD-12 | `rainmachine_touch_hd12` | SPK3-12 / 12 | 150 × 115 × 27 mm | [Touch HD-12](https://www.rainmachine.com/products/rainmachine-touch-hd-12.html) |
| Touch HD-16 | `rainmachine_touch_hd16` | SPK3-16 / 16 | 150 × 115 × 27 mm | [Touch HD-16](https://www.rainmachine.com/products/rainmachine-touch-hd-16.html) |
| Pro-8 | `rainmachine_pro8` | SPK5-8 / 8 | 150 × 150 × 25 mm | [Pro](https://www.rainmachine.com/products/rainmachine-pro.html) |
| Pro-16 | `rainmachine_pro16` | SPK5-16 / 16 | 150 × 150 × 25 mm | [Pro](https://www.rainmachine.com/products/rainmachine-pro.html) |

Dimensions follow the current OEM product pages, not the inconsistent legacy Pro installation-guide dimensions. The 12/16 and 8/16 control panels share the corresponding manufacturer closed-cover form. Mini-8 and Touch HD may use one configured zone as a master valve, which is not a separate watering zone; only mapped native zone entities are shown. No internal wiring or master valve allocation is depicted. Pro has a separate master-valve connector. Factory finish is white/black, no alternate confirmed finishes in this range.

## Native HA integration

Use the existing [Home Assistant RainMachine integration](https://www.home-assistant.io/integrations/rainmachine/) connected via the controller's local network. All five exact models are named in the manufacturer's [local network access documentation](https://support.rainmachine.com/hc/en-us/articles/7116888557719-Local-Network-Access). RainMachine specifies its [REST API](https://support.rainmachine.com/hc/en-us/articles/228022248-Controlling-RainMachine-through-REST-API) for local/remote access, while HA's [config flow](https://github.com/home-assistant/core/blob/dev/homeassistant/components/rainmachine/config_flow.py) uses the local controller client. Native integration operation is conditional on accessible firmware/API; no live controller or firmware was modified or tested.

The integration exposes native switches for programs and zones with explicit `activity_type`, integer `id` and `status` attributes. See [switch.py](https://github.com/home-assistant/core/blob/dev/homeassistant/components/rainmachine/switch.py) and [util.py](https://github.com/home-assistant/core/blob/dev/homeassistant/components/rainmachine/util.py): **Running** and **Queued** both produce an on switch, so an on state alone does not establish watering. The separately exposed enable/disable switches lack the run status and ID. The native zone `remaining` attribute reports seconds while running or queued. The integration also has separate completion timestamp sensors; these can be calculated estimates, so the card does not fabricate or count down a program duration.

```yaml
type: custom:appliance-irrigation-card
model: rainmachine_touch_hd16
zones:
  - entity: switch.front_lawn
    name: Front lawn
  - entity: switch.rose_border
    name: Rose border
programs:
  - switch.evening_program
```

Replace IDs with the actual **run** switch entities, not enable/disable config switches. Zones may be listed as bare entity IDs or named objects. Programs can be selected as multiple switch entities. Alternatively choose one registered RainMachine device and omit the relevant list: the card reads only matching native registry switches with actual zone/program attributes and does not select a controller across multiple devices. Manual mapped lists prevail, including an explicit empty list. Maximum zone entries are 8, 12 or 16 for the selected hardware capacity. No unrelated device sensors are auto-filled.

| Native activity | Display |
|---|---|
| Zone `Running` + on | Watering reported, pulsing blue **dashboard** cue; actual reported seconds formatted M:SS |
| Zone/program `Queued` + on, no known running zone/program | Queued, amber, actual zone seconds if reported |
| Program `Running` + on, no known running zone | Program Running; no watering inference |
| `Not Running` + off for all mapped activities | Idle; only for mapped run entities |
| Missing, unknown, unavailable, inconsistent status/switch, or enabled-only config | Unknown/unavailable; no fabricated activity or timer |

A running report is not proof of water flow. When some mapped sensors are unknown, a remaining known run can still be reported with the individual unknown rows visible. No timer increments or decrements on its own; it changes only when HA updates the native `remaining` value. Zero is a valid reported timer and nonnumeric/negative/missing values show no timer. Unknown/unavailable state suppresses the timer. Program running does not imply any specific zone, master valve or physical actuator motion.

This mode deliberately suppresses any stale legacy control config, image, flow, leak, soil, pump, rain, pressure, power, tap/hold actions, custom controls or stop buttons. Default generic irrigation mode retains its prior behavior. No automatic actuation or watering commands are exposed; reduced motion and disabled animations are respected.
