# Haier hOn named refrigerator range

Seven exact Haier model names independently listed as supported by [community hOn integration at b b b e 0 b 6](https://github.com/poweredbycoffee/hon/blob/bbbe0b6919b5262e3ea2a8dc551926fb09310533/README.md#supported-fridge-models). This is the complete seven Haier entries of that pinned owner-reported compatibility list, not the complete global or current UK Haier product catalogue. Each actual marketed finish and exterior is identified below. No live HA or physical device pairing performed. All are original straight-on front drawings; stale generic `style`, `finish` or `view: side` does not substitute unrelated appearance. No manufacturer photo bundled.

| Exact `model` | Source and exact exterior | Physical shape/finish |
|---|---|---|
| `haier_hdpw5620anpd` | [Exact OEM product](https://www.haier-europe.com/fr_FR/products/34005469-hdpw5620anpd), [OEM straight-on packshot](https://cdn.shopify.com/s/files/1/0684/9776/8534/files/640-28_34005469_15_01_f_hdpw5620anpd-48743-M.jpg?v=1777374647) | 595×2050 mm dark inox, two doors bottom freezer, narrow centre display, recessed seam pull |
| `haier_hdw5620cnpk` | [Exact OEM product](https://www.haier-europe.com/es_ES/products/34005253-hdw5620cnpk), [OEM straight-on packshot](https://cdn.shopify.com/s/files/1/0950/6750/4919/files/28_34005253_15_01_f_hdw5620cnpk-L.jpg?v=1798713841) | 595×2000 silver, two doors, central narrow display and recessed pull |
| `haier_hfw7720enmb` | [Exact OEM product](https://www.haier-europe.com/fr_FR/products/34004945-hfw7720enmb), [OEM straight-on packshot](https://cdn.shopify.com/s/files/1/0684/9776/8534/files/28_34004945_15_01_f_hfw7720enmb-L.jpg?v=1798718725) | 700×2006 black French doors, two lower drawers, vertical right display, no dispenser |
| `haier_hfw7819ewmp` | [Exact OEM product](https://www.haier-europe.com/es_ES/products/34004872-hfw7819ewmp), [OEM straight-on packshot](https://cdn.shopify.com/s/files/1/0950/6750/4919/files/28_34004872_15_01_f_hfw7819ewmp-L.jpg?v=1798713731) | 830×1925 Platinum Inox, two top doors and two lower drawers; right display and water dispenser |
| `haier_hsw59f18eipt` | [Exact OEM product](https://www.haier-europe.com/fr_FR/products/34005274-hsw59f18eipt), [OEM straight-on packshot](https://cdn.shopify.com/s/files/1/0684/9776/8534/files/640-28_34005274_15_01_f_hsw59f18eipt-M.jpg?v=1776856373) | 905×1775 Slate black, unequal side-by-side double full-height doors, left external dispenser/control strip |
| `haier_htw5620dnmg` | [Exact OEM product](https://www.haier-europe.com/fr_FR/products/34005437-htw5620dnmg), [OEM straight-on packshot](https://cdn.shopify.com/s/files/1/0684/9776/8534/files/28_34005437_15_01_f_htw5620dnmg-L.jpg?v=1798718883) | 595×2050 Inox, upper single fridge and two freezer drawers, narrow centred display |
| `haier_hbw5519ecm` | [Haier promotion exact product 34901547](https://promocja-haier-static-content.s3.eu-west-1.amazonaws.com/tos/promocja-urzadzenia-agd-20032023/regulamin-promocji-v1.pdf#page=3), [manufacturer-issued manual and Wi-Fi instructions](https://www.notice-facile.com/en/manual/652535/haier%2Bhbw5519ecm), [exact front open/installed](https://image2.ceneostatic.pl/data/lp/705f2941c71b4ecf84814b54181a1edf/c5dc72cb_293b_4050_a575_a138feed6135/static/img/ins1-22-poprawka-2-1669639576.jpg), [exact exposed interior](https://f00.esfr.pl/foto/3/122000218049/4749a42a46384dd992ac6ea7fb99b619/haier-hbw5519ecm-pelny-no-frost-193-5-cm%2C122000218049_3.webp) | 540×1935 built-in dual doors, customer furniture fronts and concealed display. Neutral cabinet illustration (not OEM door finish). |

## Actual hOn reports only

Read [binary sensor definitions](https://github.com/poweredbycoffee/hon/blob/bbbe0b6919b5262e3ea2a8dc551926fb09310533/custom_components/hon/binary_sensor.py#L210-L260), [measured sensor definitions](https://github.com/poweredbycoffee/hon/blob/bbbe0b6919b5262e3ea2a8dc551926fb09310533/custom_components/hon/sensor.py#L536-L558), [setpoint number definitions](https://github.com/poweredbycoffee/hon/blob/bbbe0b6919b5262e3ea2a8dc551926fb09310533/custom_components/hon/number.py#L152-L174). `quickModeZ1`/`quickModeZ2` running-class binary sensors describe Super Cool and Super Freeze, not compressor/fan/physical cooling operation. Only actual ON pulses the matching symbolic dot outside cabinet. Actual OFF, unknown/unavailable/unmapped and door-open indication remain still; actual second door contact included in aggregate without choosing which physical leaf opens. Unknown or unavailable is not closed. `tempZ1`/`tempZ2` temperature-class **sensor** are genuine measured temperature reports; `settings.tempSelZ1`/`settings.tempSelZ2` **number** are independently labelled target setpoints. No automatic mapping guessed; wrong type, nonnumeric and wrong units omitted. Generic auto-filled numeric temperature is not treated as measured. No inferred thermal alarms, actual compressor state, water/ice delivery, interior contents or door travel. Integrated cabinetry colour is customer-supplied. Existing generic and LG model keys and behavior unchanged. Existing user extra controls unchanged; no automatic native switch or remote-start action is generated for these exact named models. No hardware pairing assumption each SKU exposes every optional sensor. No raw undocumented `errors` enum interpretation, no filter life or quick mode inferred from setpoint or power. Actual reduced motion and `animations:false` stop both pulses.

```yaml
type: custom:appliance-fridge-card
model: haier_hfw7819ewmp
entity: binary_sensor.example_super_cool
freezer_quick_mode: binary_sensor.example_super_freeze
# Map only actual existing entities for this physical SKU:
door: binary_sensor.example_door1_fridge
fridge_door_2: binary_sensor.example_door2_fridge
freezer_door: binary_sensor.example_door1_freezer
freezer_door_2: binary_sensor.example_door2_freezer
temperature: sensor.example_temperature_fridge
freezer_temperature: sensor.example_temperature_freezer
target_temperature: number.example_fridge_target
freezer_target_temperature: number.example_freezer_target
```

This tranche also includes the oven, two dishwashers, two hobs and hood from the same owner-reported list. Candy/Hoover manufacturer ranges are separate. Other current OEM-connected but non-individually-reported Haier SKUs are not silently added. Browser validation used mocked HA states, not hardware; the explicit high power in the demonstrations is synthetic stress-test input, not typical appliance consumption.

Actual distribution demonstration (simulated reports, not live hardware):
[Four models](../roadmap-haier-00-fridge.gif) · [Three models](../roadmap-haier-01-fridge.gif).

Related manufacturer-specific models: [Candy / Hoover hOn refrigerators](candy-hoover-hon-fridges.md).
