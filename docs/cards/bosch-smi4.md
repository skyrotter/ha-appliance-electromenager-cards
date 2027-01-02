# Bosch Serie 4 semi-integrated dishwashers

Choose the exact model in the dishwasher card. The original front illustrations show the exposed fascia above a neutral fitted door and plinth. The cabinet finish belongs to the kitchen. The Bosch sheets show the front and finish on page 1, Wi-Fi Home Connect on page 2 and installation dimensions on page 3 (598 mm wide, 815 mm minimum height, 573 mm deep).

| Bosch Germany specification | Model key | Fascia |
|---|---|---|
| [SMI4HBS00D](https://media3.bosch-home.com/Documents/specsheet/de-DE/SMI4HBS00D.pdf) | `bosch_smi4hbs00d` | Gebürsteter Stahl |
| [SMI4HBS02D](https://media3.bosch-home.com/Documents/specsheet/de-DE/SMI4HBS02D.pdf) | `bosch_smi4hbs02d` | Gebürsteter Stahl |
| [SMI4HBS19E](https://media3.bosch-home.com/Documents/specsheet/de-DE/SMI4HBS19E.pdf) | `bosch_smi4hbs19e` | Gebürsteter Stahl |
| [SMI4HUS00D](https://media3.bosch-home.com/Documents/specsheet/de-DE/SMI4HUS00D.pdf) | `bosch_smi4hus00d` | Gebürsteter Stahl |
| [SMI4HVS32E](https://media3.bosch-home.com/Documents/specsheet/de-DE/SMI4HVS32E.pdf) | `bosch_smi4hvs32e` | Edelstahl |

Map the [Home Connect](https://www.home-assistant.io/integrations/home_connect/) Operation State sensor. Add optional entities only when exposed for that same dishwasher. Replace these example IDs with your own.

```yaml
type: custom:appliance-dishwasher-card
model: bosch_smi4hbs02d
entity: sensor.dishwasher_operation_state
door: sensor.dishwasher_door
progress: sensor.dishwasher_program_progress
online: binary_sensor.dishwasher_connected
```

The [operation, door and progress sensors](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/sensor.py#L100-L136) drive the read-only display. A reported `run` shows a blue line below the appliance. Reduced motion or `animations: false` keeps it still. Progress requires a reported percentage from 0 through 100. An explicit open door suppresses the line and progress. Only a reported `locked` shows the lock. Unknown operation or a mapped [connection sensor](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/binary_sensor.py#L195-L203) without an active connection gives an unavailable display.

No cycle estimates, power-based detection or commands are added. The drawings keep the display dark and do not simulate heating, spray or moving parts. Evidence covers the manufacturer specifications and integration contract. Individual sensor availability depends on the connected appliance.

## Synthetic examples

Ready, running with a reported lock and 42% progress, paused, finished and unavailable, from left to right.

![320 px cards](../bosch-smi4-320.png)

![160 px cards with stacked titles](../bosch-smi4-160.png)
