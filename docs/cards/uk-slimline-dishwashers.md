# UK 45 cm freestanding dishwashers

Choose the complete model code. These Home Connect machines measure 845 × 450 × 600 mm (height × width × depth). Each drawing shows the closed front. The Siemens sheet shows an open door, so the drawing uses its fascia and the published cabinet dimensions without depicting the interior. The display and printed controls remain static.

| UK specification and photograph | Factory finish | Panel | Model key |
|---|---|---|---|
| [Bosch SPS2IKW04G](https://media3.bsh-group.com/Documents/specsheet/en-GB/SPS2IKW04G.pdf) | White | Light, dark central display | `bosch_sps2ikw04g` |
| [Bosch SPS4HMI49G](https://media3.bsh-group.com/Documents/specsheet/en-GB/SPS4HMI49G.pdf) | Brushed steel anti-fingerprint | Inset dark strip | `bosch_sps4hmi49g` |
| [Bosch SPS4HMW49G](https://media3.bsh-group.com/Documents/specsheet/en-GB/SPS4HMW49G.pdf) | White | Inset dark strip | `bosch_sps4hmw49g` |
| [Bosch SPS4HMW53G](https://media3.bsh-group.com/Documents/specsheet/en-GB/SPS4HMW53G.pdf) | White | Raised dark strip | `bosch_sps4hmw53g` |
| [Siemens SR23EI28ME](https://media3.bsh-group.com/Documents/specsheet/en-GB/SR23EI28ME.pdf) | Brushed steel anti-fingerprint | Full dark strip with central grip | `siemens_sr23ei28me` |

## Mapping Home Assistant reports

Choose the operation state sensor from the [Home Connect integration](https://www.home-assistant.io/integrations/home_connect/). Replace the example entities with those of one dishwasher. Leave out optional door, progress or connectivity fields if the appliance does not expose them.

```yaml
type: custom:appliance-dishwasher-card
model: bosch_sps4hmi49g
entity: sensor.dishwasher_operation_state
door: sensor.dishwasher_door
progress: sensor.dishwasher_program_progress
online: binary_sensor.dishwasher_connectivity
```

The [operation state, door and percentage sensors](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/sensor.py#L100-L135) provide the reports. Verify entity roles manually when registry metadata is absent. A mapped [connectivity diagnostic](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/binary_sensor.py#L195-L207) must report online.

A blue line beneath the illustration moves during reported `run` and stays still with reduced motion. An open door suppresses activity and progress. A lock symbol requires a reported lock. The progress bar accepts only an explicit 0–100% value during a run. The panel display remains dark. The card sends no commands and makes no assumptions about spraying, heating, water use or time remaining.

## Rendered examples

The stills follow the table order and show ready, running with a reported lock and 42% progress, paused, finished and unavailable. The animation compares the SPS2IKW04G and SR23EI28ME. These captures use synthetic Home Assistant data and the built card in Chromium. No physical dishwasher was tested.

![Bosch and Siemens status and door transitions](../uk-slimline-dishwashers.gif)

![320 px cards](../uk-slimline-dishwashers-320.png)

![160 px cards with reduced motion](../uk-slimline-dishwashers-160.png)
