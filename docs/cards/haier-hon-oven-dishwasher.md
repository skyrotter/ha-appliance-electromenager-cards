# Exact Haier hOn oven and dishwasher fronts

Three additional exact owner-listed Haier products from [pinned community hOn README](https://github.com/poweredbycoffee/hon/blob/bbbe0b6919b5262e3ea2a8dc551926fb09310533/README.md). Original straight-on model drawings; current generic and LG options remain. No complete global catalogue or physical device pairing claim.

| Exact `model` | OEM and frontal source | Appearance |
|---|---|---|
| `haier_hwo60sm2f3xh` | [OEM connected exact 33703247](https://www.haier-europe.com/es_ES/products/33703247-hwo60sm2f3xh), [OEM straight-on photo](https://cdn.shopify.com/s/files/1/0950/6750/4919/files/28_33703247_16_01_f_hwo60sm2f3xh-L.jpg?v=1798712162) | 595×595 full-height single cavity; stainless upper/lower framing, central recessed touch display and rotary, long silver handle marked Haier, black glass. |
| `haier_xib_3b2sfs_80` | [Exact OEM authored XIB 3B2SFS-80 32901553 datasheet p1](https://domestica.com.cy/wp-content/uploads/X1B6B2D3FB-1.pdf#page=1) | Full integrated 60cm, hidden metallic controls, matching customer cabinet. |
| `haier_xib_6b2d3fb` | [Exact Haier manufacturer sheet cited p2](https://api.cenoteka.rs/uploads/2023/03/informacije-o-proizvodu-haier-ugradna-masina-za-pranje-sudova-xib-6b2d3fb-640f9f97abc58.pdf#page=2), [manufacturer French product sheet exact 32901498](https://boulanger.scene7.com/is/content/Boulanger/8059019025285_f_0), [OEM Spain catalogue p88](https://www.abcgrup.com/catalogos_marcas/Haier_catalogo.pdf#page=88) | Full integrated 60cm, hidden black controls, customer cabinet. Closed external appearance legitimately follows cabinet, not OEM fascia color; no fake visible display. |

The oven hOn source [On binary sensor](https://github.com/poweredbycoffee/hon/blob/bbbe0b6919b5262e3ea2a8dc551926fb09310533/custom_components/hon/binary_sensor.py#L108-L125) is `attributes.parameters.onOffStatus` class running; this means actually on, **not independently reported active heating, preheat, fan or cooking**. The rendering pulses a symbolic on-status line only. No actual heat/fan/element/steam animation. Actual OFF, unavailable, unknown and unmapped still. [Oven sensor source](https://github.com/poweredbycoffee/hon/blob/bbbe0b6919b5262e3ea2a8dc551926fb09310533/custom_components/hon/sensor.py#L285-L315) has separate temp/tempSel/remainingTimeMM; explicit measured input must be a temperature-class sensor with genuine units, target input number with genuine units. If integration's native temp has no unit/class, use an actual verified temperature-class/unit HA sensor or omit; never invent units. Time and program alone do not imply running. No generated start/stop/power action or second cavity; stale side/cavities config retains exact verified front.

Dishwasher [actual machMode and prPhase mapping](https://github.com/poweredbycoffee/hon/blob/bbbe0b6919b5262e3ea2a8dc551926fb09310533/custom_components/hon/const.py#L119-L174) is ready (includes end), running, pause, scheduled, error, test, ending; exact ready can never prove completed. Reported prewash, washing, rinse/hot_rinse, drying only rendered when actual running. Unknown phase stays generic running. No power/selected program inferred wash, spray, pump, drying, floor indicator or automatic door movement. Door is actual binary door-class contact, static symbol suppresses motion. Salt/rinse problem sensors only actual true reports; no filter level percentage or reset. [Actual sensor definitions](https://github.com/poweredbycoffee/hon/blob/bbbe0b6919b5262e3ea2a8dc551926fb09310533/custom_components/hon/sensor.py#L401-L433), [door/salt/rinse binary sensors](https://github.com/poweredbycoffee/hon/blob/bbbe0b6919b5262e3ea2a8dc551926fb09310533/custom_components/hon/binary_sensor.py#L167-L195). The exterior report badge is explicitly symbolic and outside actual controls. Manually map actual per-appliance entities only.

```yaml
type: custom:appliance-oven-card
model: haier_hwo60sm2f3xh
entity: binary_sensor.example_oven_on
# Optional actual validated measurement and target:
# temperature: sensor.example_actual_temperature
# target_temperature: number.example_target_temperature
```

```yaml
type: custom:appliance-dishwasher-card
model: haier_xib_3b2sfs_80
entity: sensor.example_machine_status
phase: sensor.example_program_phase
door: binary_sensor.example_door
remaining: sensor.example_remaining_time
salt_alert: binary_sensor.example_salt
rinse_aid_alert: binary_sensor.example_rinse_aid
```

No remote controls generated; manually configured user extra controls unchanged. Reduced or disabled animations remain still. Static build, locale validation and actual browser regression with mocked Home Assistant reports passed. The high power input in demonstration cards is synthetic, not typical appliance consumption. No real HA paired or hardware exercised.

Actual distribution demonstration (simulated reports, not live hardware):
[Oven](../roadmap-haier-02-oven.gif) · [Dishwashers](../roadmap-haier-03-dishwasher.gif).
