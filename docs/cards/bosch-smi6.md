# Bosch Serie 6 semi-integrated dishwashers

Choose the exact model in the dishwasher card. Check the full suffix against the rating plate. These eight German specifications each show the fascia on page 1, Home Connect over Wi-Fi on page 2 and the installation drawing on page 3 (598 mm wide, 815 mm minimum height, 573 mm deep). Other suffixes and finishes are outside this set.

The front drawings distinguish the full touch strip from the recessed controls with two round buttons. The grip below the Bosch rail varies by model. The panel below the fascia and the plinth represent fitted kitchen furniture. The appliance display stays dark.

| Bosch Germany specification | Model key | Fascia | Round buttons | Grip |
|---|---|---|---|---|
| [SMI6ECS57E](https://media3.bosch-home.com/Documents/specsheet/de-DE/SMI6ECS57E.pdf) | `bosch_smi6ecs57e` | Gebürsteter Stahl | No | Light |
| [SMI6ZBS01D](https://media3.bosch-home.com/Documents/specsheet/de-DE/SMI6ZBS01D.pdf) | `bosch_smi6zbs01d` | Gebürsteter Stahl | No | Dark |
| [SMI6ZBS02D](https://media3.bosch-home.com/Documents/specsheet/de-DE/SMI6ZBS02D.pdf) | `bosch_smi6zbs02d` | Edelstahl | Yes | Dark |
| [SMI6ZCS00E](https://media3.bosch-home.com/Documents/specsheet/de-DE/SMI6ZCS00E.pdf) | `bosch_smi6zcs00e` | Gebürsteter Stahl | Yes | Grey |
| [SMI6ZCS13E](https://media3.bosch-home.com/Documents/specsheet/de-DE/SMI6ZCS13E.pdf) | `bosch_smi6zcs13e` | Gebürsteter Stahl | Yes | Dark |
| [SMI6ZCS16E](https://media3.bosch-home.com/Documents/specsheet/de-DE/SMI6ZCS16E.pdf) | `bosch_smi6zcs16e` | Gebürsteter Stahl | No | Light |
| [SMI6ZCS49E](https://media3.bosch-home.com/Documents/specsheet/de-DE/SMI6ZCS49E.pdf) | `bosch_smi6zcs49e` | Gebürsteter Stahl | No | Dark |
| [SMI6ZDS16E](https://media3.bosch-home.com/Documents/specsheet/de-DE/SMI6ZDS16E.pdf) | `bosch_smi6zds16e` | Gebürsteter Stahl | No | Dark |

Map the [Home Connect](https://www.home-assistant.io/integrations/home_connect/) Operation State sensor. Add optional entities only when exposed for that same dishwasher. Replace these example IDs with your own.

```yaml
type: custom:appliance-dishwasher-card
model: bosch_smi6zbs01d
entity: sensor.dishwasher_operation_state
door: sensor.dishwasher_door
progress: sensor.dishwasher_program_progress
online: binary_sensor.dishwasher_connected
```

The [operation, door and progress sensors](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/sensor.py#L100-L136) drive the read-only display. A reported `run` shows a blue line below the appliance. Reduced motion or `animations: false` keeps it still. Progress requires a reported percentage from 0 through 100. An explicit open door suppresses the line and progress. Only a reported `locked` shows the lock. Unknown operation or a mapped [connection sensor](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/binary_sensor.py#L195-L203) without an active connection gives an unavailable display.

No cycle estimates, power-based detection or commands are added. The drawings keep the display dark and do not simulate heating, spray or moving parts. Evidence covers the manufacturer specifications and integration contract. Individual sensor availability depends on the connected appliance.

The card ignores assumed or restored values and conflicting platform, device or sensor metadata when provided. Offscreen cards pause the animation. The integration decides which reports are available for your dishwasher.

## Rendered examples

These browser captures use synthetic Home Assistant reports. In reading order the first row shows ready, running with a reported lock and 42% progress, paused and finished. The second row shows unavailable, error, action required and a run report with the door explicitly open.

![320 px normal cards](../bosch-smi6-320.png)

![160 px compact cards with stacked titles and reduced motion](../bosch-smi6-160.png)
