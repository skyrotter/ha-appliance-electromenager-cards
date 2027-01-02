# LG ThinQ refrigerator choices

## Two owner-reported models
Independent manual model selections on top of original generic LG illustrations. Exact OEM physical reference and exact owner report via official HA integration. Actual browser regression passed 9,113 unique baseline checks and 46/46 focused checks (normal and reduced motion), plus startup, form and stale-helper probes. No live pairing, device testing, or writes.

| Key | OEM exact front and finish | Observed Home Assistant route |
|---|---|---|
| `lg_gbv5150dpy` | [GBV5150DPY LG Denmark Prime Silver](https://www.lg.com/dk/kol-frys/koleskab-med-fryser/gbv5150dpy/), [direct OEM front](https://www.lg.com/content/dam/channel/wcms/dk/images/kol-frys/gbv5150dpy_apyqeuz_eesw_dk_c/GBV5150DPY_APYQEUZ_EESW_DK_C-450x450.jpg), [exact 595×1860×682 mm dimensions](https://www.lg.com/hr/hladnjaci/lg-gbv5150dpy). Two doors, Prime Silver, central narrow control strip and horizontal recessed separation. | [Core #130850](https://github.com/home-assistant/core/issues/130850) owner explicitly names exact model, actual door and reports from fridge/freezer target entities. Historical target refresh bug and unavailable quick cool/rapid freeze reported. |
| `lg_gfd708bsl` | [GF-D708BSL LG NZ Black Stainless Steel](https://www.lg.com/nz/fridges/french-door/gf-d708bsl/), [direct OEM front](https://www.lg.com/content/dam/channel/wcms/nz/images/fridges/gf-d708bsl_asbrgap_ehap_nz_c/450.jpg). 912×1797×759 mm, four visible doors, left dispenser, right Door-in-Door, no InstaView. | [Core #140834](https://github.com/home-assistant/core/issues/140834) exact retail model, actual fridge/freezer target entities and door open/close updates; historic cross-compartment target changes and delays. |

Native symbolic SVG only; no OEM images bundled. The [official LG ThinQ integration](https://www.home-assistant.io/integrations/lg_thinq/) maps refrigerator door as door-class binary sensor and temperature as a writable number **target**; see [Core 2026.12.0 door class](https://github.com/home-assistant/core/blob/2026.12.0/homeassistant/components/lg_thinq/binary_sensor.py#L51-L105) and [target number source](https://github.com/home-assistant/core/blob/2026.12.0/homeassistant/components/lg_thinq/number.py#L39-L105). User explicitly maps existing HA entities.

```yaml
type: custom:appliance-fridge-card
model: lg_gbv5150dpy
entity: binary_sensor.example_refrigerator_door
target_temperature: number.example_refrigerator_fridge_temperature
freezer_target_temperature: number.example_refrigerator_freezer_temperature
```

Use a real door-class binary sensor in `entity` or optional explicit `door` which takes precedence. Actual aggregate open contact pulses amber status badge; actual closed, unknown, unavailable and unmapped are distinct still states. No physical individual leaf opening, compressor operation, ice, fan, dispensing or inferred thermal state. The optional number entities display separate reported targets, validated numeric and units °C/°F, never measured temperature and never used to infer activity. They are non-interactive read-only tiles; no generated temperature/start/quick-mode controls. In particular, the historic cross-compartment setting issue is not claimed fixed and this card never attempts a write. User-configured generic extra controls remain unchanged.

## Held exact identities and scope
The GSB470BASZ exact OEM product has [community protocol alias evidence](https://github.com/KazWolfe/lg-rethink) 2REB1GLVB1__2, which also appears in official core #130850 but is not conclusively tied to the official owner's exact retail identity; held. LRFXC2606S/LRFXS3106S share a community alias and no conclusive direct exact official owner report in this pass, held. DB365TXS/DBC435TSL/XD3A25MB community local mappings do not establish exact official core route. LG generic range drawings (american, multidoor, tall, dishwashers, ovens) and exact upstream microwave models remain intact. WFV474PGV/WLSI_6334 oven API profile identifiers do not resolve exact retail fascia/finish and only oven cavity data may be exposed; no claim of cooktop telemetry. No unsupported remote starts, temperature controls, or model aliases are invented.

## Actual rendered front evidence

[Both exact fridges and reported state transitions](../roadmap-lg-thinq-exact-fridges.gif), nine distinct decoded frames of normal, split and reduced-motion layouts. Synthetic HA reports exercise real aggregate door contact and independent read-only setpoints, not measurement or live devices.

## Three UK side-by-side profiles with manual mapping

Each official UK listing identifies ThinQ connectivity and a 913 × 1790 × 735 mm cabinet. The original front illustrations follow LG's product galleries.

| Model key | LG UK specification and gallery | Factory finish and visible fittings |
|---|---|---|
| `lg_gslv70mctf` | [GSLV70MCTF](https://www.lg.com/uk/fridge-freezers/american-style-fridge-freezers/gslv70mctf/) | Matte Black, left dispenser |
| `lg_gslv70pztf` | [GSLV70PZTF](https://www.lg.com/uk/fridge-freezers/american-style-fridge-freezers/gslv70pztf/) | Shiny Steel, left dispenser |
| `lg_gsvv80pyll` | [GSVV80PYLL](https://www.lg.com/uk/fridge-freezers/american-style-fridge-freezers/gsvv80pyll/) | Prime Silver, dark right InstaView panel |

These are manual visual profiles. The [native LG ThinQ integration](https://www.home-assistant.io/integrations/lg_thinq/) exposes entities according to the device profile. Exact UK owner reports were unavailable. Check the individual device in Home Assistant and omit mappings it does not provide.

```yaml
type: custom:appliance-fridge-card
model: lg_gslv70mctf
door: binary_sensor.example_refrigerator_door
target_temperature: number.example_fridge_target
freezer_target_temperature: number.example_freezer_target
```

Only the selected [door-class binary sensor](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/lg_thinq/binary_sensor.py#L104-L109) reporting open activates the amber badge. Reduced motion keeps the badge still. The aggregate report cannot identify a particular door. The dispenser and glass stay static.

Map the two [temperature target numbers](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/lg_thinq/number.py#L105) separately by compartment. These values are requested settings. No measured temperature, cooling activity, food condition or dispenser operation is inferred. The card sends no refrigerator commands. Verify model and sensor roles manually when registry metadata is absent.

![Synthetic Home Assistant reports at 320, 160 and 320 px](../lg-uk-side.png)
