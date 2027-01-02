# Bosch Serie 8 ovens for Germany

Select the exact model in the oven card. The DE suffix in the picker identifies the German catalogue. Keep the final B on UK model numbers where applicable. Bosch specifies black glass fronts and 595 × 594 × 548 mm (height × width × depth). The original drawing follows the circular display, wide handle and door window shown on the first page of each sheet. The shared front has two display sizes.

| Bosch Germany data sheet | Model key | Panel |
|---|---|---|
| [HBG7341B1](https://media3.bosch-home.com/Documents/specsheet/de-DE/HBG7341B1.pdf) | `bosch_hbg7341b1` | TFT |
| [HBG7721B1](https://media3.bosch-home.com/Documents/specsheet/de-DE/HBG7721B1.pdf) | `bosch_hbg7721b1` | TFT |
| [HBG7741B1](https://media3.bosch-home.com/Documents/specsheet/de-DE/HBG7741B1.pdf) | `bosch_hbg7741b1` | TFT |
| [HBG7742B1](https://media3.bosch-home.com/Documents/specsheet/de-DE/HBG7742B1.pdf) | `bosch_hbg7742b1` | TFT |
| [HBG7764B1](https://media3.bosch-home.com/Documents/specsheet/de-DE/HBG7764B1.pdf) | `bosch_hbg7764b1` | TFT Plus |

## Home Assistant

Use [Home Connect](https://www.home-assistant.io/integrations/home_connect/). Map Operation State to `entity`. The other mappings below are optional. Replace example IDs with actual entities from one oven and omit any sensors the integration does not expose.

```yaml
type: custom:appliance-oven-card
model: bosch_hbg7721b1
entity: sensor.oven_operation_state
online: binary_sensor.oven_connected
temperature: sensor.oven_current_cavity_temperature
progress: sensor.oven_program_progress
door: sensor.oven_door
```

The [operation, door and program progress sensors](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/sensor.py#L100-L136) control the symbols below the cabinet. A reported `run` shows the dashed line. Only an explicit `locked` shows the lock. An open door replaces activity with a door symbol and suppresses progress. Progress requires a percentage from 0 through 100. Reduced motion and `animations: false` keep the line still.

The [cavity measurement](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/sensor.py#L220-L226) accepts °C or °F. Unknown operation or a mapped [connection sensor](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/binary_sensor.py#L195-L203) without an active connection suppresses measurements and motion. No commands, power estimates or simulated heat, door, steam or fan movement are included.

## Synthetic browser examples

Ready, running, paused, finished and unavailable. The running example reports a locked door, 167 °C and 42% progress. These renders use the built card with synthetic inputs. No live oven or Home Assistant instance was used.

![320 px cards](../bosch-hbg-de-320.png)

![160 px cards](../bosch-hbg-de-160.png)

[Animated activity indicator](../bosch-hbg-de-motion.gif)
