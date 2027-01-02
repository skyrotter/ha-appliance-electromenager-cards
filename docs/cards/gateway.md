# Home automation gateway

`custom:appliance-gateway-card`

**Home automation gateway** with a cut-out photo: Somfy TaHoma switch (`model: tahoma_switch`), Somfy TaHoma previous generation (`tahoma`), Philips Hue Bridge (`hue_bridge`), Legrand Control socket with Netatmo (`legrand_control`), Legrand Control mobile (`legrand_control_mobile`), Bubendorff iDiamant with Netatmo (`idiamant`), Aeotec Z-Stick 7 Z-Wave controller (`zwave_stick`).

- **Online / Offline**: from `entity` (a connectivity `binary_sensor`, or any entity of the gateway: unavailable = offline). Without `entity`, the card looks at the entities of the gateway's integration (`overkiz`, `hue`, `netatmo`, `zwave_js`, found on their own): online while at least one is available.
- **Animations**: the gateway's own lights (yellow strip of the TaHoma switch, the three blue LEDs of the Hue Bridge, the Control socket LED…), radio waves, a burst of waves when a device of the integration changes state, red blinking light when offline.
- **Tiles**: devices of the integration, offline devices (all their entities unavailable), firmware version (`entity_update`, orange when an update is waiting).
- **Restart** button: presses `entity_restart` (confirmation).

| Option | What it does |
|---|---|
| `model` | gateway photo (see above) |
| `entity` | gateway state entity, optional |
| `integration` | integration whose devices are counted (default from the model; `none` to turn off) |
| `entity_update` | firmware `update` entity |
| `entity_version` | firmware version sensor (when there is no `update` entity) |
| `entity_devices` | devices count sensor (replaces the count from the integration) |
| `entity_restart` | restart `button` |
| `color` | LED and wave colour |
| `illustration_size`, `transparent`, `compact`, `animations`, `show_status`, `show_devices`, `show_controls`, `language` | |

```yaml
type: custom:appliance-gateway-card
model: tahoma_switch
entity_update: update.tahoma_switch_firmware
```

## Sure Petcare Hub (native read-only)

<img src="../sure-hub-native.gif" width="340" alt="Actual rendered Sure Petcare hub connectivity states">

`surepetcare_hub_white` is an original front illustration of the [UK Sure Petcare Hub](https://www.surepetcare.com/en-gb/internet-hub/hub) (white cat-ear housing, iHBWT).

```yaml
type: custom:appliance-gateway-card
model: surepetcare_hub_white
entity: binary_sensor.surepetcare_hub_connectivity
```

Map the exact Hub's native connectivity binary sensor manually. The [native HA Hub binary sensor](https://github.com/home-assistant/core/blob/dev/homeassistant/components/surepetcare/binary_sensor.py) is available when online and reports Unavailable when the Hub is not reachable; unavailable must not be interpreted as a proven offline event. The marker remains neutral/static in Unavailable. An explicitly mapped connectivity binary sensor that reports `off` instead can show Offline with a symbolic red pulse (static when reduced motion or animations disabled). Physical ear colours and actual gateway traffic are not inferred; the [official HA integration](https://www.home-assistant.io/integrations/surepetcare/) also reports attributes such as LED mode and pairing mode, but those are not translated into a physical light claim. Integration-wide guessed device counts, activity waves, firmware, restart and extra/custom actions are disabled for this model. Existing gateway models remain unchanged. Tested with actual card rendering, not live physical hardware.

[← All cards](../../README.md#the-cards)

## Ring range extenders and lighting bridge

Their only main entity is the *Info* sensor of [ring-mqtt](https://github.com/tsightler/ring-mqtt): set it as `entity`.

| `model` | Ring product |
|---|---|
| `ring_extender_2` | Alarm Range Extender (2nd Gen) |
| `ring_extender_1` | Alarm Range Extender (1st Gen) |
| `ring_bridge_2` | Smart Lighting Bridge (2nd Gen) |

```yaml
type: custom:appliance-gateway-card
model: ring_extender_2
entity: sensor.landing_extender_info
entity_info: sensor.landing_extender_info   # charging battery
entity_battery: sensor.landing_extender_battery
entity_tamper: binary_sensor.landing_extender_tamper
```

| State | On the drawing |
|---|---|
| ok | blue waves on both sides; lit: green ring (extender 2nd Gen), blue ring (1st Gen), green and blue LED (bridge) |
| mains failed (`acStatus: error`, extenders) | shorter waves in orange, orange light ring, plug crossed out |
| connection lost (`commStatus: error`) | dotted red waves, red light ring (extenders); green LED off and blue LED flashing slowly (bridge) |
| `entity_battery` | battery filled to its level: green, orange below 50 %, red and blinking when low, with a bolt while it charges (`batteryStatus` of `entity_info`) |
| `entity_tamper` | closed case in green, open case in red and blinking when the device was opened or removed |

An entity that is `unknown` shows its sign with a question mark, an `unavailable` one with a red cross, and the device turns grey when its main entity gives nothing. The signs only show for the entities you set. The device never moves or changes size with a state.

### Shelly gateways (conditional diagnostics)
`shelly_blu_gateway`, `shelly_blu_gateway_gen3`, `shelly_ir_controller_gen4` represent the exact OEM USB dongles and IR puck. For reachability map only a real connectivity binary sensor (on/off/unknown/unavailable), if independently available in your installation. Native Shelly may expose firmware/update diagnostics separately, but not every gateway has a connectivity binary sensor by default; no integration-wide device count or availability is inferred, and a BLU/Zigbee/IR remote event does not prove another appliance's state. Optionally map an actual update/version entity. No gateway restart, IR transmission, control or service call. Front default, optional `view: side` and `compact: true`. Static badge cues are not real RF traffic.


## Home Assistant Connect ZWA-2
| Home automation gateway | `ha_zwa2` | Home Assistant Connect ZWA-2, white narrow standing antenna and base (125 × 125 × 315 mm) | Native Z-Wave JS **controller status** sensor, not node status |

### Native ZWA-2

Use the Z-Wave JS **controller status** sensor for the actual controller node. HA [2026.12.4 source](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/zwave_js/sensor.py) creates `ZWaveControllerStatusSensor` on its own node, reads controller.status and listens for changes; [HA's native strings](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/zwave_js/strings.json) enumerate `ready`, `jammed` and `unresponsive`. Unknown/unavailable are neutral; a generic node alive/dead, switch, or other sensor is not accepted as controller health. If the registry is available, the entity must be `zwave_js` with the `controller_status` role. Select the correct controller entity if more than one network exists. No network-wide device counts, inferred packet activity, or control.

```yaml
type: custom:appliance-gateway-card
model: ha_zwa2
entity: sensor.zwa_2_status
compact: true
```

- [Connect ZWA-2 OEM specifications](https://www.home-assistant.io/connect/zwa-2/), [neutral front photo](https://www.home-assistant.io/images/connect/zwa-2/device/intro.webp), [white product photo](https://www.home-assistant.io/images/connect/zwa-2/og.jpeg), [native Z-Wave compatibility](https://www.home-assistant.io/docs/z-wave/controllers).

Exact controller front: white narrow standing enclosure. Only an explicitly mapped actual Z-Wave JS controller status is shown, not radio activity or a physical light.

![Original Shelly gateway front evidence](../roadmap-shelly-gateway-0.gif)
![Original ZWA-2 controller status](../roadmap-coordinator-zwa2.gif)

## Consolidated gateway category

Four new exact native model selections, preserving 10 legacy choices and Ring options. Source slices: #1206 ZWA-2 at `9267a1ff9d4b8e628b22444ebbe5727c6c82bb33`; #1176 Shelly gateways at `08f49ab273201a4a05d96b73e0108333604ced54`. Other categories from those branches are intentionally excluded and remain in their existing PRs. No new commands, inferred hardware/radio states or unsupported control paths. The original source vectors/optional Shelly side views are unchanged. The named Shelly state rejects assumed input; obsolete actions are not bound. ZWA-2 only reports its native controller-status diagnostic.

![Actual gallery fixture: four gateway models and report-driven states](../gateway-consolidated.gif)

Actual test fixtures, not physical hardware: 352 focused browser checks; 21 compiled checks; 60 actual gallery observations in normal, 116px compact, reduced-motion and optional side layouts. All 20 locale files, Portuguese and deterministic build pass. Derived evidence GIF has 18 frames, 11 distinct.

Core test coverage for the manually mapped reports is available in [connectivity fixtures](https://github.com/home-assistant/core/blob/dev/tests/components/surepetcare/test_binary_sensor.py).
