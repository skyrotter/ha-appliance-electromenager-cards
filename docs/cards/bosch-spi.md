# Bosch SPI slimline dishwashers

Select the exact model on the dishwasher card. These 45 cm semi-integrated units measure 448 × 815 × 573 mm (W × H × D). All seven German specification sheets confirm brushed steel (Gebürsteter Stahl) and Home Connect over Wi-Fi. The visible furniture panel and plinth depend on the kitchen and appear in neutral colours in the drawings.

| Bosch specification and front photograph | Model key | Fascia detail |
|---|---|---|
| [SPI2HKS42E](https://media3.bsh-group.com/Documents/specsheet/de-DE/SPI2HKS42E.pdf) | `bosch_spi2hks42e` | Silence, outer buttons, dark grip |
| [SPI2IKS10E](https://media3.bsh-group.com/Documents/specsheet/de-DE/SPI2IKS10E.pdf) | `bosch_spi2iks10e` | Silence, outer buttons, dark grip |
| [SPI4HKS49E](https://media3.bsh-group.com/Documents/specsheet/de-DE/SPI4HKS49E.pdf) | `bosch_spi4hks49e` | SilencePlus, extended key banks, dark grip |
| [SPI4HMS49E](https://media3.bsh-group.com/Documents/specsheet/de-DE/SPI4HMS49E.pdf) | `bosch_spi4hms49e` | SilencePlus, extended key banks, dark grip |
| [SPI6YMS14E](https://media3.bsh-group.com/Documents/specsheet/de-DE/SPI6YMS14E.pdf) | `bosch_spi6yms14e` | PerfectDry, touch panel, dark grip |
| [SPI6ZMS29E](https://media3.bsh-group.com/Documents/specsheet/de-DE/SPI6ZMS29E.pdf) | `bosch_spi6zms29e` | PerfectDry, touch panel, dark grip |
| [SPI6ZMS35E](https://media3.bsh-group.com/Documents/specsheet/de-DE/SPI6ZMS35E.pdf) | `bosch_spi6zms35e` | PerfectDry, touch panel, silver grip |

## Mapping Home Assistant reports

Choose the operation state sensor from the [Home Connect integration](https://www.home-assistant.io/integrations/home_connect/). Replace the example entities with those of one dishwasher. Leave out optional door, progress or connectivity fields if the appliance does not expose them.

```yaml
type: custom:appliance-dishwasher-card
model: bosch_spi4hms49e
entity: sensor.dishwasher_operation_state
door: sensor.dishwasher_door
progress: sensor.dishwasher_program_progress
online: binary_sensor.dishwasher_connectivity
```

The [operation state, door and percentage sensors](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/sensor.py#L100-L135) provide the reports. Verify entity roles manually when registry metadata is absent. A mapped [connectivity diagnostic](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/binary_sensor.py#L195-L207) must report online.

A blue line beneath the illustration moves during reported `run` and stays still with reduced motion. An open door suppresses activity and progress. A lock symbol requires a reported lock. The progress bar accepts only an explicit 0–100% value during a run. The panel display remains dark. The card sends no commands and makes no assumptions about spraying, heating, water use or time remaining.

## Rendered examples

Synthetic Home Assistant states in Chromium. The animation shows a Serie 2 and a Serie 6. Each still shows ready, running with a reported lock and 42% progress, paused, finished and unavailable.

![Bosch SPI state transitions](../bosch-spi.gif)

![First five profiles at 320 px](../bosch-spi-320.png)

![Last five profiles at 160 px with reduced motion](../bosch-spi-160.png)
