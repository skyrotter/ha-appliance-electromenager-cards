# Bosch Serie 8 steam-assisted ovens for Germany

Select the German model number on the oven card. The black glass cabinets measure 595 × 594 × 548 mm (height × width × depth). Both have a full-width metal handle and an upper control fascia. The original front illustrations distinguish the circular Plus panel from the wider Pro display. Screens stay dark because Home Assistant does not reproduce the display.

| Bosch specification and front | Model key | Display |
|---|---|---|
| [HRG7764B1](https://media3.bsh-group.com/Documents/specsheet/de-DE/HRG7764B1.pdf) | `bosch_hrg7764b1` | TFT Touchdisplay Plus |
| [HRG7784B1](https://media3.bsh-group.com/Documents/specsheet/de-DE/HRG7784B1.pdf) | `bosch_hrg7784b1` | TFT Touchdisplay Pro |

The existing UK HRG7764B1B choice remains separate. Check the full E-number before selecting a drawing.

## Home Assistant

Use [Home Connect](https://www.home-assistant.io/integrations/home_connect/). Map Operation State to `entity`. The other mappings below are optional. Replace example IDs with actual entities from one oven and omit any sensors the integration does not expose.

```yaml
type: custom:appliance-oven-card
model: bosch_hrg7784b1
entity: sensor.oven_operation_state
online: binary_sensor.oven_connected
temperature: sensor.oven_current_cavity_temperature
progress: sensor.oven_program_progress
door: sensor.oven_door
```

The [operation, door and program progress sensors](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/sensor.py#L100-L136) control the symbols below the cabinet. A reported `run` shows the dashed line. Only an explicit `locked` shows the lock. An open door replaces activity with a door symbol and suppresses progress. Progress requires a percentage from 0 through 100. Reduced motion and `animations: false` keep the line still.

The [cavity measurement](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/sensor.py#L220-L226) accepts °C or °F. Unknown operation or a mapped [connection sensor](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/binary_sensor.py#L195-L203) without an active connection suppresses measurements and motion. No commands, power estimates or simulated heat, door, steam or fan movement are included.

## Synthetic browser examples

The left oven reports ready. The right oven reports run, locked, 167 °C and 42% progress. The detached blue line is a running indicator. It does not indicate steam output, fan rotation or active elements. These are synthetic Chromium captures with no physical device access.

![320 px cards](../bosch-hrg-de-320.png)

![160 px cards](../bosch-hrg-de-160.png)

[Reduced motion](../bosch-hrg-de-reduced.png) · [Animated running indicator](../bosch-hrg-de-motion.gif)
