# Siemens EQ900 • UK and Germany

Choose the exact model printed on the appliance. The Siemens sheets linked below show the front and finish on page 1 and Home Connect functions on page 2. All six measure 392 × 315 × 470 mm (H × W × D).

| Siemens sheet | Style | Finish | Bean compartments |
|---|---|---|---|
| [TQ903D03 (de-DE)](https://media3.bsh-group.com/Documents/specsheet/de-DE/TQ903D03.pdf) | `siemens_tq903d03` | Stainless steel | 1 |
| [TQ903D09 (de-DE)](https://media3.bsh-group.com/Documents/specsheet/de-DE/TQ903D09.pdf) | `siemens_tq903d09` | Black | 1 |
| [TQ905D03 (de-DE)](https://media3.bsh-group.com/Documents/specsheet/de-DE/TQ905D03.pdf) | `siemens_tq905d03` | Stainless steel | 1 |
| [TQ907D03 (de-DE)](https://media3.bsh-group.com/Documents/specsheet/de-DE/TQ907D03.pdf) | `siemens_tq907d03` | Stainless steel | 2 |
| [TQ907R03 (de-DE)](https://media3.bsh-group.com/Documents/specsheet/de-DE/TQ907R03.pdf) | `siemens_tq907r03` | Stainless steel | 2 |
| [TQ907GB3 (en-GB)](https://media3.bsh-group.com/Documents/specsheet/en-GB/TQ907GB3.pdf) | `siemens_tq907gb3` | Stainless steel | 2 |

## Manual configuration

```yaml
type: custom:appliance-coffee-maker-card
style: siemens_tq907gb3
entity: sensor.eq900_operation_state
online: binary_sensor.eq900_connected
progress: sensor.eq900_program_progress
view: front
```

Replace the sample IDs with Home Connect entities for the same appliance. Omit online or progress if unavailable. Use `view: side` for the angled illustration. The default front view keeps the panel, outlet and containers static. The dashed line below the machine moves only during a reported run and stays still with reduced motion or `animations: false`. The bar requires a reported percentage. Neither cue indicates heating, dispensing or ingredient levels. These profiles add no controls.

Home Assistant includes [coffee makers among program-capable appliances](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/const.py#L28-L37). The [operation and percentage definitions](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/sensor.py#L100-L124) and [connectivity sensor](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/binary_sensor.py#L195-L203) define the inputs. Individual program and firmware support can vary.

Check the entity roles manually where registry metadata is absent. The card rejects conflicting platform, device or role metadata, incompatible units and restored or assumed reports. Model evidence comes from Siemens and the entity contract from Home Assistant. The previews use synthetic reports. No physical appliances were tested.

[Compact fronts](../siemens-eq900-160.png) · [Normal angled views](../siemens-eq900-320.png) · [Reduced motion](../siemens-eq900-reduced.png) · [Running indicator](../siemens-eq900-motion.gif)
