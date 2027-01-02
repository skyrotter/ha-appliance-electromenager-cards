# Bosch connected laundry — UK exact model catalogue

The [washing machine](https://www.bosch-home.co.uk/en/category/laundry/washing-machines?qconvenience_filtergroup=homeconnectable), [washer dryer](https://www.bosch-home.co.uk/en/category/laundry/washer-dryers?qconvenience_filtergroup=homeconnectable) and [tumble dryer](https://www.bosch-home.co.uk/en/category/laundry/tumble-dryers?qconvenience_filtergroup=homeconnectable) current UK Home Connect-filtered lists, checked 1 January 2027, have 5, 2 and 3 exact model entries respectively. Two additional genuine, recently retired product pages WGB256A2GB and WQB246C9GB were verified as Home Connect Yes. Every row below has individual manufacturer connectivity, exact marketed finish, dimensions, and front image evidence. Stock status is not a connectivity claim. SVG fronts are independently drawn, with fixed approximate finish swatches; physically equivalent WGB 8 series fronts intentionally share their geometry. Exact Bosch front selection always wins over unrelated generic side/colour choices.

| model config | Existing card | Exact model and finish | H × W × D | Manufacturer sources | Scope |
|---|---|---|---|---|---|
| `bosch_wgb256a2gb` | washer | WGB256A2GB · White | 845 × 598 × 590 mm | [OEM product](https://www.bosch-home.co.uk/en/product/WGB256A2GB) · [OEM front](https://media3.bsh-group.com/Product_Shots/25248750_WGB256A2GB_STP_def.webp) | Recently retired product page |
| `bosch_wgb264a1gb` | washer | WGB264A1GB · White | 845 × 598 × 590 mm | [OEM product](https://www.bosch-home.co.uk/en/product/laundry/washing-machines/front-load-washing-machine/WGB264A1GB) · [OEM front](https://media3.bsh-group.com/Product_Shots/26803715_WGB264A1GB_STP_def.webp) | Current filtered list |
| `bosch_wgb264a2gb` | washer | WGB264A2GB · White | 845 × 598 × 590 mm | [OEM product](https://www.bosch-home.co.uk/en/product/laundry/washing-machines/front-load-washing-machine/WGB264A2GB) · [OEM front](https://media3.bsh-group.com/Product_Shots/29718695_WGB264A2GB_STP_def.webp) | Current filtered list |
| `bosch_wgh254a0gb` | washer | WGH254A0GB · White | 845 × 598 × 590 mm | [OEM product](https://www.bosch-home.co.uk/en/product/laundry/washing-machines/front-load-washing-machine/WGH254A0GB) · [OEM front](https://media3.bsh-group.com/Product_Shots/25838297_WGH254A0GB_STP_def.webp) | Current filtered list |
| `bosch_wgh254argb` | washer | WGH254ARGB · Cast iron grey | 845 × 598 × 590 mm | [OEM product](https://www.bosch-home.co.uk/en/product/laundry/washing-machines/front-load-washing-machine/WGH254ARGB) · [OEM front](https://media3.bsh-group.com/Product_Shots/25846220_WGH254ARGB_STP_def.webp) | Current filtered list |
| `bosch_wgj25400gb` | washer | WGJ25400GB · White | 845 × 598 × 590 mm | [OEM product](https://www.bosch-home.co.uk/en/product/laundry/washing-machines/front-load-washing-machine/WGJ25400GB) · [OEM front](https://media3.bsh-group.com/Product_Shots/27963723_WGJ25400GB_STP_def.webp) | Current filtered list |
| `bosch_wnc25410gb` | washer dryer | WNC25410GB · White | 848 × 598 × 622 mm | [OEM product](https://www.bosch-home.co.uk/en/product/laundry/washer-dryers/washer-dryers2/WNC25410GB) · [OEM front](https://media3.bsh-group.com/Product_Shots/22675448_WNC25410GB_STP_def.webp) | Current filtered list |
| `bosch_wnc254argb` | washer dryer | WNC254ARGB · Cast iron grey | 848 × 598 × 622 mm | [OEM product](https://www.bosch-home.co.uk/en/product/laundry/washer-dryers/washer-dryers2/WNC254ARGB) · [OEM front](https://media3.bsh-group.com/Product_Shots/22745650_WNC254ARGB_STP_def.webp) | Current filtered list |
| `bosch_wqb246c9gb` | dryer | WQB246C9GB · White | 842 × 598 × 613 mm | [OEM product](https://www.bosch-home.co.uk/en/product/WQB246C9GB) · [OEM front](https://media3.bsh-group.com/Product_Shots/21776002_WQB246C9GB_STP_def.webp) | Recently retired product page |
| `bosch_wqh246d9gb` | dryer | WQH246D9GB · White | 842 × 598 × 613 mm | [OEM product](https://www.bosch-home.co.uk/en/product/laundry/tumble-dryers/heat-pump-tumble-dryer/WQH246D9GB) · [OEM front](https://media3.bsh-group.com/Product_Shots/26080768_WQH246D9GB_STP_def.webp) | Current filtered list |
| `bosch_wqh246drgb` | dryer | WQH246DRGB · Cast iron grey | 842 × 598 × 613 mm | [OEM product](https://www.bosch-home.co.uk/en/product/laundry/tumble-dryers/heat-pump-tumble-dryer/WQH246DRGB) · [OEM front](https://media3.bsh-group.com/Product_Shots/26080765_WQH246DRGB_STP_def.webp) | Current filtered list |
| `bosch_wrb247c9gb` | dryer | WRB247C9GB · White | 842 × 598 × 627 mm | [OEM product](https://www.bosch-home.co.uk/en/product/laundry/tumble-dryers/heat-pump-tumble-dryer/WRB247C9GB) · [OEM front](https://media3.bsh-group.com/Product_Shots/27397913_WRB247C9GB_STP_def.webp) | Current filtered list |

## Home Assistant mapping

[Official Home Connect integration](https://www.home-assistant.io/integrations/home_connect/) and [HA Core 2026.12.4 operation-state enum](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/home_connect/strings.json) support the operation state (inactive, ready, delayedstart, run, pause, actionrequired, finished, error, aborting), optionally active program, program progress and program finish time. Map the actual sensor/active program entity manually. Only actual `run` displays current telemetry and symbolic activity cue (a UI overlay, not physical drum or panel lighting). Unknown, disconnected, paused, completed, invalid or non-running data clears; power presence alone never starts animation. No inferred washer/dryer phase, drum motion, water, steam, heat, load or contents. The Home Connect integration does not expose a standard laundry door-contact or phase sensor here; a user can independently map a real supported sensor if available. No remote start/heat or auto service commands are added. An explicit user's manually configured switch or control remains their choice.

```yaml
type: custom:appliance-washer-card
model: bosch_wgh254a0gb
entity: sensor.example_operation_state
program: select.example_active_program
remaining: sensor.example_program_finish_time
progress: sensor.example_program_progress
```

Excluded: WAN28259GB, WQG24502GB, WQG245R2GB (OEM Home Connect No), unspecified worldwide/historical model variants, and smart plugs as a proxy for native operation. Existing generic and other brand drawings remain unchanged. No physical pairing, model firmware or home installation has been tested.

## Actual browser runtime previews

Each gallery uses the real built card with simulated Home Connect operation states: inactive, ready, delayed start, run, pause, action required, finished, error, aborting, unavailable, and reduced motion. The galleries are deliberately stepped at 750 ms per state, not a recording of physical appliances.

| Model group | Normal (329 px) | Compact split (160 px) |
|---|---|---|
| WGB 8-series and WGH white | [Gallery](../roadmap-bosch-laundry-01-normal.gif) | [Gallery](../roadmap-bosch-laundry-01-split.gif) |
| WGH grey, WGJ, WNC washer-dryers | [Gallery](../roadmap-bosch-laundry-02-normal.gif) | [Gallery](../roadmap-bosch-laundry-02-split.gif) |
| WQB, WQH, WRB dryers | [Gallery](../roadmap-bosch-laundry-03-normal.gif) | [Gallery](../roadmap-bosch-laundry-03-split.gif) |

[Continuous operation indicator preview](../roadmap-bosch-laundry-motion.gif) samples the actual CSS cue at 25 fps (40 ms increments). The cue is an illustration overlay, not an assertion of drum movement or display lighting on the physical appliance. No real HA performance or hardware pairing is claimed.
