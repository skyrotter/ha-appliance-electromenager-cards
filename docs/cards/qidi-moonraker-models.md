# QIDI enclosed 3D printers (Moonraker)

For the three additional [X 3 series models](qidi-x3-moonraker.md), see their separate references and unavailable-state behavior.

Five original, front-on vector illustrations of recent QIDI printers, using the existing [3D printer card](printer-3d.md). The mechanical parts never animate from print status alone. Only the card's reported percentage fill and explicitly reported printing status cue animate; idle, paused, cancelled, error, unknown and unavailable are distinct.

<p align="center"><img src="../qidi-q1-plus4-states.gif" width="650" alt="Actual QIDI Q1 Pro and Plus4 cards showing native Moonraker print state and progress"></p>
<p align="center"><img src="../qidi-q2-max4-states.gif" width="900" alt="Actual QIDI Q2, Q2C and Max4 cards showing native Moonraker reports"></p>

## Verified model fronts

Factory finishes and original front configurations are based on exact QIDI UK product/specification photographs and dimensions. Chassis proportion, bevels, door glass, handle, fixed toolhead location in the illustration, build plate and touchscreen placement distinguish the models. These are proportional original artworks, not a live camera view or engineering CAD.

| Model | Model key | Factory finish | W × D × H (mm) | OEM reference and firmware evidence |
|---|---|---|---|---|
| Q1 Pro | `qidi_q1_pro_svg` | Graphite | 477 × 467 × 489 | [OEM UK specs/photos](https://uk.qidi3d.com/products/q1-pro-3d-printer), [official Q1 Pro firmware](https://github.com/QIDITECH/QIDI_Q1_Pro) |
| Plus4 | `qidi_plus4_svg` | Silver | 505 × 487 × 550 | [OEM UK specs](https://uk.qidi3d.com/pages/qidi-plus-4-techspecs), [photos](https://uk.qidi3d.com/products/plus4-3d-printer), [official Plus4 firmware](https://github.com/QIDITECH/QIDI_PLUS4) |
| Q2 | `qidi_q2_svg` | Silver | 402 × 438 × 494 | [OEM UK specs/photos](https://uk.qidi3d.com/products/qidi-q2), [official Q2 firmware](https://github.com/QIDITECH/QIDI_Q2) |
| Q2C | `qidi_q2c_svg` | Graphite | 402 × 438 × 494 | [OEM UK specs](https://uk.qidi3d.com/pages/qidi-q2c-techspecs), [photos](https://uk.qidi3d.com/products/q2c), [Q2C official firmware (Fluidd)](https://www.qidimaker.com/en/downloads/firmware/Q2C), [official Q2/Q2C firmware distinction](https://wiki.qidi3d.com/en/Q2/firmware-update) |
| Max4 | `qidi_max4_svg` | Silver | 558 × 578 × 612 | [OEM UK specs](https://uk.qidi3d.com/pages/qidi-max4-techspecs), [photos](https://uk.qidi3d.com/products/max4), [official Max4 firmware](https://github.com/QIDITECH/QIDI_MAX4) |

Q1 Pro is discontinued but documented for existing owners. Q2C is a distinct marketed printer, not an optional Q2 colour. The OEM documents Q2C's Fluidd support and its distinct firmware within the Q2 family; actual read-only Moonraker entity availability still depends on installed firmware. QIDI's [official Fluidd documentation](https://wiki.qidi3d.com/en/software/qidi-studio/fluidd) describes real-time status and progress monitoring. All five are a bounded recent range; older X-series units, other unverified suffixes, QIDI Box, Polar Cooler and Combo accessory-specific front artwork are outside this batch. The same bare printer front still applies if a Combo's base printer reports these same sensors; no accessory or filament state is inferred.

## Strict read-only mapping

These models use Home Assistant's [Moonraker community integration](https://github.com/marcolivierarsenault/moonraker-home-assistant) if stock printer firmware exposes the supported local API. The actual HA sensor code [sensor.py](https://github.com/marcolivierarsenault/moonraker-home-assistant/blob/main/custom_components/moonraker/sensor.py) reports `print_stats.state`, progress in percent and measured extrusion/bed temperatures. Its [enum definitions](https://github.com/marcolivierarsenault/moonraker-home-assistant/blob/main/custom_components/moonraker/const.py) distinguish print state from firmware state. No live hardware or HA installation was operated; actual built cards are tested with native-format simulated sensor reports. No firmware or security setting changes are required by the card.

```yaml
type: custom:appliance-printer-3d-card
model: qidi_q1_pro_svg
entity: sensor.qidi_print_state
progress: sensor.qidi_print_progress
temperature: sensor.qidi_extruder_temperature
bed_temperature: sensor.qidi_bed_temperature
```

Choose the registered Moonraker device to auto-discover its unambiguous `print_state`, `progress`, `heater_temperature`, and `bed_temperature` sensors, or manually map their actual entity IDs. Manual choices win. Do **not** use the separate firmware `printer.info.state` / printer state sensor, a plug entity, a target temperature, heater-power reading or a generated progress estimate instead.

| Reported print state | Card state |
|---|---|
| `standby` | Standby; no stale progress displayed |
| `printing` | Printing; percentage displayed/animated only when valid |
| `paused` | Paused, with last separately reported percentage if valid |
| `complete` | Finished, without inventing 100% |
| `cancelled` | Stopped, with separately reported percentage if valid |
| `error` | Failed, with separately reported percentage if valid |
| Other/malformed values | Unknown, no inferred job |
| Missing or `unavailable` | Unavailable |

Only an actual numeric 0–100% sensor with percent units is accepted as progress. Missing, malformed or out-of-range percentages display a dash. The nozzle and bed readings are separate actual measured temperature sensors; Celsius values are retained, Fahrenheit is converted to Celsius. Missing/malformed measurements show a dash. An independently available temperature remains visible even if the print state is unavailable: it does not imply heating or printing. The screen graphic is a stylized read-only telemetry display, not an assertion that the real touchscreen is lit or has that UI. Reduced motion and disabled animations are respected.

No virtual part, toolhead motion, moving build plate, chamber light, filament handling, external accessory, temperature target, estimated time, actual elapsed time, plug power or door/fan status is inferred. The QIDI selections do not expose commands for print start, stop, pause, power, heat, G-code or other machine actions. Generic legacy printer cards retain their prior modes and mappings.
