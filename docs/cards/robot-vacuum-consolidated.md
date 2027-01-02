# Consolidated robot vacuum and mop range

One existing `custom:appliance-robot-vacuum-solo-card` model picker combines 91 added model, finish and station choices from iRobot, SwitchBot, eufy Clean, Shark and Roborock. All original Roborock, DEEBOT, LG and generic models remain available, as does the user-supplied image override.

| Existing contribution | Verified selectable model/finish/station choices |
|---|---:|
| iRobot Roomba and Braava | 52 |
| SwitchBot (4 robot families, 5 configured packages) | 5 |
| eufy Clean | 20 |
| Shark Matrix Plus UK | 1 |
| [Roborock US packages](roborock-packages.md) | 5 |
| [Roborock Qrevo US packages](qrevo-packages.md) | 5 |
| [Roborock German packages](roborock-de.md) | 3 |
| **New native range** | **91** |

Together with 17 earlier entries the picker has 108 distinct options.

![Actual combined robot vacuum card runtime, simulated Home Assistant entities](../robot-vacuum-consolidated.gif)

See the [complete existing robot guide](robots.md), [iRobot station/model evidence](irobot-stations.md) and [eufy OEM sources](../eufy-clean-sources.md). Original front and preserved alternative three-quarter views are included.

```yaml
type: custom:appliance-robot-vacuum-solo-card
model: switchbot_s20_auto_fill
entity: vacuum.example
view: front
entity_battery: sensor.example_battery
```

A station portrait depicts the configured package. Roborock package portraits stay separate regardless of the reported state. No station illustration proves charging, emptying, washing, drying, water level or wheel motion. Eufy uses the mapped station status only when the primary state is docked, and only where supported by the exact station type. iRobot/SwitchBot use primary reported state and explicit status evidence. Native commands require the actual vacuum entity and its advertised feature bit; unknown/unavailable inputs do not enable controls. A command switch cannot establish SwitchBot/eufy emptying activity. Invalid or unavailable mapped battery readings are not displayed or replaced by a fabricated value.

All unique original verified model, finish and station artwork is preserved. Normal and compact layouts retain front and optional three-quarter selection; motion is symbolic state feedback, not a claim of physical camera or mechanism activity. The GIF uses actual cards with simulated Home Assistant state inputs. No physical devices or live Home Assistant installation were tested.
