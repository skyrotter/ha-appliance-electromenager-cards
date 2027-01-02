# Bosch UK SPV fully integrated slimline dishwashers

Choose the exact model code. All four UK sheets list Home Connect over WLAN, top-edge push buttons and 815 × 448 × 550 mm dimensions (height × width × depth). The furniture door and plinth depend on the fitted kitchen. The illustration uses a neutral panel with a narrow reveal of the controls shown in the manufacturer photographs. A worktop can hide that edge in a real installation. The panel colour is illustrative and there is no factory door finish selector.

| UK specification and photograph | Series | Top edge in photograph | Model key |
|---|---|---|---|
| [SPV2HKX39G](https://media3.bsh-group.com/Documents/specsheet/en-GB/SPV2HKX39G.pdf) | 2 | Dark | `bosch_spv2hkx39g` |
| [SPV2HKX42G](https://media3.bsh-group.com/Documents/specsheet/en-GB/SPV2HKX42G.pdf) | 2 | Dark | `bosch_spv2hkx42g` |
| [SPV4EMX21G](https://media3.bsh-group.com/Documents/specsheet/en-GB/SPV4EMX21G.pdf) | 4 | Silver-toned | `bosch_spv4emx21g` |
| [SPV4EMX25G](https://media3.bsh-group.com/Documents/specsheet/en-GB/SPV4EMX25G.pdf) | 4 | Silver-toned | `bosch_spv4emx25g` |

## Mapping Home Assistant reports

Choose the operation state sensor from the [Home Connect integration](https://www.home-assistant.io/integrations/home_connect/). Replace the example entities with those of one dishwasher. Leave out optional door, progress or connectivity fields if the appliance does not expose them.

```yaml
type: custom:appliance-dishwasher-card
model: bosch_spv2hkx42g
entity: sensor.dishwasher_operation_state
door: sensor.dishwasher_door
progress: sensor.dishwasher_program_progress
online: binary_sensor.dishwasher_connectivity
```

The [operation state, door and percentage sensors](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/sensor.py#L100-L135) provide the reports. Verify entity roles manually when registry metadata is absent. A mapped [connectivity diagnostic](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/binary_sensor.py#L195-L207) must report online.

A blue line beneath the illustration moves during reported `run` and stays still with reduced motion. An open door suppresses activity and progress. A lock symbol requires a reported lock. The progress bar accepts only an explicit 0–100% value during a run. The line is a card status symbol. The illustration never simulates a projected floor light or physical display. The card sends no commands and makes no assumptions about spraying, heating, water use or time remaining.

## Rendered examples

The stills follow the table order and show ready, running with a reported lock and 42% progress, paused and finished. The animation compares the SPV2HKX39G and SPV4EMX25G. These captures use synthetic Home Assistant data and the built card in Chromium. No physical dishwasher was tested.

![Bosch SPV status and door transitions](../bosch-spv-uk.gif)

![320 px cards](../bosch-spv-uk-320.png)

![160 px cards with reduced motion](../bosch-spv-uk-160.png)
