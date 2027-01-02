# Panasonic Etherea and Fujitsu KMCC indoor units

Choose the exact model in the split AC card and map your existing Home Assistant climate entity. The selector also accepts the case-insensitive indoor unit code. Use the default front view or set `view: angled` to show more of the underside. These drawings represent the indoor unit only.

```yaml
type: custom:appliance-ac-split-card
entity: climate.living_room
model: panasonic_cs_z20xkew
view: front
```

| Indoor code | Card selector | Finish | Width × height (mm) |
| --- | --- | --- | --- |
| CS-Z20XKEW | `panasonic_cs_z20xkew` | Pure White Matt | 870 × 295 |
| CS-Z35XKEW | `panasonic_cs_z35xkew` | Pure White Matt | 870 × 295 |
| ASYG07KMCC | `fujitsu_asyg07kmcc` | White | 834 × 270 |
| ASYG09KMCC | `fujitsu_asyg09kmcc` | White | 834 × 270 |
| ASYG12KMCC | `fujitsu_asyg12kmcc` | White | 834 × 270 |
| ASYG14KMCC | `fujitsu_asyg14kmcc` | White | 834 × 270 |

![Six synthetic split cards at 320 pixels each](../etherea-kmcc-320.png)

[160 px preview](../etherea-kmcc-160.png). Both previews alternate front and low views, with synthetic heat, cool, dry, auto, off and unavailable states.

## Reporting limits

The coloured strip follows the climate entity's selected mode. Its colour transitions gently when motion is enabled. The cabinet, outlet and indicator lights stay still. Both documented integrations can calculate `hvac_action` from mode or temperature differences. These six profiles therefore ignore that attribute even when it says heating or cooling. They make no claim about compressor operation, heat output, airflow or safety.

Unknown and unavailable climate states clear stale climate readings. Existing manual sensor mappings remain independent. No extra switches, presets or commands are added. Optional capabilities vary by installation. Validation used synthetic states only.

## Model and integration evidence

- **Panasonic** — [Etherea leaflet, pages 3 and 11](https://aircon.cis.panasonic.com/wp-content/uploads/eu-digital-leaflet-etherea-21.pdf#page=11) gives the front photograph, white finish, exact codes and dimensions. An [owner report for both codes](https://github.com/sockless-coding/panasonic_cc/issues/364) confirms climate functionality and describes unsupported optional switches. The [panasonic_cc 2026.11.1 climate implementation](https://github.com/sockless-coding/panasonic_cc/blob/7604c1304da481a69b701263bb294c0c5f1c6ba3/custom_components/panasonic_cc/panasonic/climate.py#L82-L245) maps selected mode, measured temperature and target, and may derive an action. This is a custom Comfort Cloud integration.
- **Fujitsu** — The [manufacturer's dimensioned front elevation](https://webstore.uk.fujitsu-general.com/product/attachment/ASYG09KMCC/dimensional%20drawing.pdf) explicitly names all four KMCC units. The [UK catalogue, PDF page 15](https://www.fujitsu-general.com/shared/pdf-fcuk-ctlg-2020-multi-01.pdf#page=15) shows the white cabinet. The [faircon tested-device table](https://github.com/Benas09/FujitsuAC/discussions/24) lists each exact code as compatible and tested. Use an existing faircon installation with [Home Assistant MQTT discovery](https://github.com/Benas09/FujitsuAC/blob/96b49164be257d8e00f5057dafdcf0797a0086f0/src/TFSXW1Bridge.cpp#L107-L177). [Bridge 1.4.12 action logic](https://github.com/Benas09/FujitsuAC/blob/96b49164be257d8e00f5057dafdcf0797a0086f0/src/TFSXW1Bridge.cpp#L885-L942) explains the conservative display. This evidence covers faircon, without assuming compatibility through other Fujitsu apps or adapters.
