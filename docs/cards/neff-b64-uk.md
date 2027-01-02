# NEFF N90 B64 UK Slide & Hide ovens

Select the exact model in the oven editor. Each linked NEFF UK sheet identifies Home Connect, a Graphite-Grey finish and a 595 × 596 × 548 mm cabinet (height × width × depth). The front drawings share the side trims and recessed dark window. The smaller and larger touch displays have different proportions and stay dark.

| UK specification and front photograph | Model key | Oven type | TFT diagonal |
|---|---|---|---|
| [B64CS51G0B](https://media3.bsh-group.com/Documents/specsheet/en-GB/B64CS51G0B.pdf) | `neff_b64cs51g0b` | Built-in oven | 4.1 inches |
| [B64CS71G0B](https://media3.bsh-group.com/Documents/specsheet/en-GB/B64CS71G0B.pdf) | `neff_b64cs71g0b` | Built-in oven | 4.1 inches |
| [B64CT73G0B](https://media3.bsh-group.com/Documents/specsheet/en-GB/B64CT73G0B.pdf) | `neff_b64ct73g0b` | Built-in oven | 6.8 inches |
| [B64FS31G0B](https://media3.bsh-group.com/Documents/specsheet/en-GB/B64FS31G0B.pdf) | `neff_b64fs31g0b` | Intensive Steam | 4.1 inches |
| [B64FT53G0B](https://media3.bsh-group.com/Documents/specsheet/en-GB/B64FT53G0B.pdf) | `neff_b64ft53g0b` | Intensive Steam | 6.8 inches |
| [B64VS71G0B](https://media3.bsh-group.com/Documents/specsheet/en-GB/B64VS71G0B.pdf) | `neff_b64vs71g0b` | Vario Steam | 4.1 inches |
| [B64VT73G0B](https://media3.bsh-group.com/Documents/specsheet/en-GB/B64VT73G0B.pdf) | `neff_b64vt73g0b` | Vario Steam | 6.8 inches |

## Home Assistant

Use [Home Connect](https://www.home-assistant.io/integrations/home_connect/). Map Operation State to `entity`. The other mappings below are optional. Replace example IDs with actual entities from one oven and omit any sensors the integration does not expose.

```yaml
type: custom:appliance-oven-card
model: neff_b64cs71g0b
entity: sensor.oven_operation_state
online: binary_sensor.oven_connected
temperature: sensor.oven_current_cavity_temperature
progress: sensor.oven_program_progress
door: sensor.oven_door
```

The [operation, door and program progress sensors](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/sensor.py#L100-L136) control the symbols below the cabinet. A reported `run` shows the dashed line. Only an explicit `locked` shows the lock. An open door replaces activity with a door symbol and suppresses progress. Progress requires a percentage from 0 through 100. Reduced motion and `animations: false` keep the line still.

The [cavity measurement](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/sensor.py#L220-L226) accepts °C or °F. Unknown operation or a mapped [connection sensor](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/binary_sensor.py#L195-L203) without an active connection suppresses measurements and motion. No commands, power estimates or simulated heat, door, steam or fan movement are included.

Verify device and entity roles manually if registry metadata is missing. Home Connect support does not guarantee that every optional entity is present on your account. Use a measured cavity temperature and leave the field empty if only a setpoint is available.

## Synthetic Chromium captures

In table order, the cards show ready, running with a reported lock, paused, finished, unavailable, running with a reported open door and running with a closed door. The running examples use a synthetic 167 °C reading and 42% progress. The open door suppresses the progress bar and running line. No live oven was accessed.

![Reported running indicator](../neff-b64-uk.gif)

![320 px cards](../neff-b64-uk-320.png)

![160 px cards](../neff-b64-uk-160.png)

[Reduced motion at 160 px](../neff-b64-uk-reduced.png)
