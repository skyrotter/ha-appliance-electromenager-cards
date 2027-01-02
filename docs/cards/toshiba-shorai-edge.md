# Toshiba SHORAI Edge White

Select the exact indoor unit in the existing split AC card. Use the climate entity from a working [Toshiba AC custom integration](https://github.com/h4de5/home-assistant-toshiba_ac/tree/8cbb581e29e5a0343cd3029c30ec7a7ac0c613c7). This integration is available through HACS and requires a compatible Wi-Fi device. Entity IDs vary by installation.

```yaml
type: custom:appliance-ac-split-card
entity: climate.living_room
model: toshiba_ras_b13g3kvsg_e
view: front
```

Use `view: angled` for the low viewpoint. The default is straight ahead. The selector also accepts the exact indoor code, ignoring case. Existing manual sensor mappings and the card’s normal and split layouts remain available.

![Five synthetic 320 px cards showing heat, cool, dry, off and unavailable](../toshiba-shorai-edge.png)

[Compact preview at 160 px per card](../toshiba-shorai-edge-compact.png)

## Hardware and evidence

[Toshiba’s UK multisplit data sheet, page 3](https://www.toshiba-aircon.co.uk/content/dam/public-toshiba/gb/documents/products/r32-split-systems/residential/multi-split/ras-outdoor-2-5-rooms-g3/RAS-Multi-G3-Data-Sheet.pdf/_jcr_content/renditions/original./RAS-Multi-G3-Data-Sheet.pdf#page=3) identifies the white E units and dimensions. [Toshiba’s SHORAI Edge White sheet, page 1](https://data.toshiba-klima.at/de/SHORAI%20EDGE%20WHITE%20-%202%2C00%20kW%20-%20R32%20-%20SET143%20-%20Home%20RAS-B07G3KVSG-E%20-%20RAS-07J2AVSG-E1%20de.pdf#page=1) shows the matte face, brand location, lower outlet and right indicator area. The original SVG uses the same cabinet for units with a shared front. The larger cabinet has a wider aspect ratio.

| Indoor code | Selector | Width × height × depth (mm) | Working HA installation report |
| --- | --- | --- | --- |
| RAS-B07G3KVSG-E | `toshiba_ras_b07g3kvsg_e` | 800 × 293 × 226 | [07 and 24](https://github.com/h4de5/home-assistant-toshiba_ac/issues/45#issuecomment-2310551499) |
| RAS-B10G3KVSG-E | `toshiba_ras_b10g3kvsg_e` | 800 × 293 × 226 | [07, 10 and 16](https://github.com/h4de5/home-assistant-toshiba_ac/issues/45#issuecomment-3861940041) |
| RAS-B13G3KVSG-E | `toshiba_ras_b13g3kvsg_e` | 800 × 293 × 226 | [13](https://github.com/h4de5/home-assistant-toshiba_ac/issues/45#issuecomment-2252951927) |
| RAS-B16G3KVSG-E | `toshiba_ras_b16g3kvsg_e` | 800 × 293 × 226 | [16](https://github.com/h4de5/home-assistant-toshiba_ac/issues/45#issuecomment-2037591119) |
| RAS-B24G3KVSG-E | `toshiba_ras_b24g3kvsg_e` | 1053 × 320 × 245 | [07 and 24](https://github.com/h4de5/home-assistant-toshiba_ac/issues/45#issuecomment-2310551499) |

The 10 and 16 reports use the regional name Kazumi+. Match by the exact indoor code. Reports establish compatibility on individual installations. They do not guarantee specific optional features, firmware or account availability. M05, B18, B22, alternate finish and regional suffixes and outdoor profiles are outside this selection.

## What the card reports

The [2026.12.5 climate entity](https://github.com/h4de5/home-assistant-toshiba_ac/blob/8cbb581e29e5a0343cd3029c30ec7a7ac0c613c7/custom_components/toshiba_ac/climate.py#L170-L237) exposes mode and measured and target temperatures. Its mode list follows the connected device. The integration does not implement `hvac_action`. A selected mode alone gives a stationary colour cue below the case. An explicit supported action from a mapped climate entity can animate the separate application cue. Reduced motion and `animations: false` keep it still.

The hardware illustration remains static. The card makes no estimate of compressor operation, heat output, physical vane position, indicator lights or safety. Unknown and unavailable climate states suppress stale climate temperatures. Independent manual measurements retain their existing rules. No new commands are added. Previews use synthetic entities only.
