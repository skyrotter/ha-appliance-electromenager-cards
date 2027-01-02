# Balay 3VN slimline freestanding dishwashers

Choose the complete Spanish model code in the dishwasher card. These four appliances measure 845 × 450 × 600 mm (height × width × depth). Their original front drawings show the freestanding top, recessed key bank with central display, lower-left badge, recessed handle, full metal door and lower plinth. The white models share the same external layout. The display remains dark.

| Balay specification and photograph | Factory finish | Model key |
|---|---|---|
| [3VN4010BA](https://media3.bsh-group.com/Documents/specsheet/es-ES/3VN4010BA.pdf) | Blanco (white) | `balay_3vn4010ba` |
| [3VN4010IA](https://media3.bsh-group.com/Documents/specsheet/es-ES/3VN4010IA.pdf) | Acero cepillado antihuellas (brushed fingerprint-resistant steel) | `balay_3vn4010ia` |
| [3VN5330BA](https://media3.bsh-group.com/Documents/specsheet/es-ES/3VN5330BA.pdf) | Blanco (white) | `balay_3vn5330ba` |
| [3VN5330IA](https://media3.bsh-group.com/Documents/specsheet/es-ES/3VN5330IA.pdf) | Acero antihuellas (fingerprint-resistant steel) | `balay_3vn5330ia` |

Each sheet explicitly lists Home Connect. Check the entities available for your appliance and account. The illustration cannot determine the model or finish automatically.

## Mapping Home Assistant reports

Choose the operation state sensor from the [Home Connect integration](https://www.home-assistant.io/integrations/home_connect/). Replace the example entities with those of one dishwasher. Leave out optional door, progress or connectivity fields if the appliance does not expose them.

```yaml
type: custom:appliance-dishwasher-card
model: balay_3vn4010ia
entity: sensor.dishwasher_operation_state
door: sensor.dishwasher_door
progress: sensor.dishwasher_program_progress
online: binary_sensor.dishwasher_connectivity
```

The [operation state, door and percentage sensors](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/sensor.py#L100-L135) provide the reports. Verify entity roles manually when registry metadata is absent. A mapped [connectivity diagnostic](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/binary_sensor.py#L195-L207) must report online.

A blue line beneath the illustration moves during reported `run` and stays still with reduced motion. An open door suppresses activity and progress. A lock symbol requires a reported lock. The progress bar accepts only an explicit 0–100% value during a run. The panel display remains dark. The card sends no commands and makes no assumptions about spraying, heating, water use or time remaining.

## Rendered examples

The stills follow the table order and show ready, running with a reported lock and 42% progress, paused and finished. The animation compares the 3VN4010BA and 3VN5330IA. These captures use synthetic Home Assistant data and the built card in Chromium. No physical dishwasher was tested.

![Balay status and door transitions](../balay-3vn.gif)

![320 px cards](../balay-3vn-320.png)

![160 px cards with reduced motion](../balay-3vn-160.png)
