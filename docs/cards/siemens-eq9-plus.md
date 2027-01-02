# Siemens EQ.9 plus connect for Germany

Choose the full code in the coffee maker style selector. The German sheets below show the stainless steel front, display above a rotary selector, milk container on the left and the outlet over the tray. The machines measure 392 × 299 × 470 mm (height × width × depth). The front view distinguishes the single hopper on the s500 from the two hoppers on the s700. The illustrations show no fill levels or simulated screen values.

| Manufacturer sheet | Style | Series | Finish |
|---|---|---|---|
| [TI9555X1DE](https://media3.bsh-group.com/Documents/specsheet/de-DE/TI9555X1DE.pdf) | `siemens_ti9555x1de` | s500 | Edelstahl |
| [TI9558X1DE](https://media3.bsh-group.com/Documents/specsheet/de-DE/TI9558X1DE.pdf) | `siemens_ti9558x1de` | s500 | Edelstahl |
| [TI9575X1DE](https://media3.bsh-group.com/Documents/specsheet/de-DE/TI9575X1DE.pdf) | `siemens_ti9575x1de` | s700 | Edelstahl |
| [TI9578X1DE](https://media3.bsh-group.com/Documents/specsheet/de-DE/TI9578X1DE.pdf) | `siemens_ti9578x1de` | s700 | Edelstahl |

All four sheets explicitly document Home Connect. The similarly named TI955F09DE is excluded because its sheet does not establish Home Connect support.

## Manual configuration

```yaml
type: custom:appliance-coffee-maker-card
style: siemens_ti9575x1de
entity: sensor.eq9_plus_operation_state
online: binary_sensor.eq9_plus_connected
progress: sensor.eq9_plus_program_progress
view: front
```

Replace the sample IDs with Home Connect entities for the same appliance. Omit online or progress if unavailable. These four styles use only the verified front view. It keeps the panel, outlet and containers static. The dashed line below the machine moves only during a reported run and stays still with reduced motion or `animations: false`. The bar requires a reported percentage. Neither cue indicates heating, dispensing or ingredient levels. These profiles add no controls.

Home Assistant includes [coffee makers among program-capable appliances](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/const.py#L28-L37). The [operation and percentage definitions](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/sensor.py#L100-L124) and [connectivity sensor](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/binary_sensor.py#L195-L203) define the inputs. Individual program and firmware support can vary.

Check the entity roles manually where registry metadata is absent. The card rejects conflicting platform, device or role metadata, incompatible units and restored or assumed reports. Model evidence comes from Siemens and the entity contract from Home Assistant. The previews use synthetic reports. No physical appliances were tested.

## Browser examples

The cards follow the table order. The synthetic reports are ready, running at 42%, paused and unavailable. A running report alone does not identify a drink or a physical process. Chromium captured the built card without live equipment.

![Reported activity](../siemens-eq9-plus.gif)

![Normal 320 px cards](../siemens-eq9-plus-320.png)

![Compact 160 px cards](../siemens-eq9-plus-160.png)

![Reduced motion](../siemens-eq9-plus-reduced.png)
