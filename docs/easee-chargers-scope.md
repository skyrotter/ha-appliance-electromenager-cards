# Easee EV chargers — standalone native-telemetry fronts

Use `custom:appliance-ev-charger-card` with an Easee `charger_model` option. This is a UI representation of an **individual configured charger**, not a charger integration, an installation guide, or a claim of tested physical devices.

## Model inventory and source evidence

All eight device product codes are explicit in the [Easee HACS integration, pinned 2026.11.0 source](https://github.com/nordicopen/easee_hass/blob/b2551b37e3ef4200bb589ee10f3334d65f0450db/custom_components/easee/const.py). The front geometries are shared intentionally between model families where the manufacturer shows the same cover (193 × 256 mm); no different artwork is invented for internally different charge electronics. These are original vector illustrations, not embedded OEM photographs. OEM names identify compatible device models and do not imply endorsement.

| Model prefix (append finish) | Integration product code | OEM identity / front |
|---|---:|---|
| `easee_home_` | 1 | [Home and Charge joint OEM user guide](https://download.easee.com/m/24c76cc923543ca9/original/EN_Home_Charge_UG.pdf), legacy |
| `easee_charge_` | 100 | [Charge product sheet](https://download.easee.com/m/59e508976a5cf676/original/EN_Easee_Charge_Productsheet.pdf), 10243 legacy |
| `easee_one_` | 400 | [One UK product sheet](https://download.easee.com/m/6c692ec649987675/original/EN_Easee_One_Productsheet.pdf), 10523 |
| `easee_charge_lite_` | 2 | [Charge Lite product sheet](https://download.easee.com/m/edc82efb940da79/original/EN_Charge_Lite_Productsheet.pdf), 10603; legacy/regional |
| `easee_charge_up_` | 4 | [Charge Up product sheet](https://download.easee.com/m/2dcca57491b3a0a2/original/-EN-Charge-Up-Productsheet.pdf), 10141 |
| `easee_charge_core_` | 102 | [Charge Core OEM product page and photographs](https://easee.com/en/products/ev-chargers/charge-core/) |
| `easee_charge_max_` | 3 | [Charge Max product sheet](https://download.easee.com/m/7717e61d992937c1/original/-EN-Charge-Max-Productsheet.pdf), 10233 |
| `easee_charge_pro_` | 103 | [Charge Pro product sheet](https://download.easee.com/m/5ad8c4d7f9f7c61f/original/EN_Charge_Pro_Productsheet.pdf), 10262 white/10263 black |

Classic family: choose `black`, `white`, `red`, `blue` (Dark Blue), or `anthracite`. OEM [charger family / cover](https://easee.com/en/products/ev-chargers/), [accessories](https://easee.com/en/products/accessories/) and [UK One configurator](https://configurator.easee.com/home/build) confirm the five swap-cover finishes; the configurator cover photos inform the actual palette. Charge Lite's OEM manual identifies the front cover as replaceable. MID family (Max/Pro) only `black` and `white` as explicitly confirmed by [OEM model comparison](https://support.easee.com/hc/en-gb/articles/15915437771921-What-are-the-differences-between-the-Easee-chargers). MID fronts have their distinctive black side recesses; the side meter is not visible in this straight-front illustration. 34 options across 8 product codes, not a claim that every legacy variant remains on sale. Easee [announced a changed EU range from 1 January 2027](https://easee.com/en/2026/09/easee-streamlines-its-eu-charger-range-to-two-products-ending-the-guessing-game-on-afir-and-iso-15118/) while the UK remains unaffected. The artwork is intentionally not an installation/compliance recommendation. Easee Ready (blind cover, no charger telemetry), Equalizer (meter, different device category), and undocumented cover/charger combinations excluded.

## Entity mapping

Requires a user-configured [nordicopen/easee_hass HACS integration](https://github.com/nordicopen/easee_hass/tree/b2551b37e3ef4200bb589ee10f3334d65f0450db); the authenticated user's charger must be registered in the Easee app. No installation, cloud calls, credentials, or service actions are performed by this card.

```yaml
type: custom:appliance-ev-charger-card
name: Driveway
charger_model: easee_one_blue
entity_status: sensor.my_easee_status
entity_power: sensor.my_easee_power
entity_current: sensor.my_easee_current
entity_session_energy: sensor.my_easee_session_energy
```

Replace all entity IDs with actual same-charger HA entities; select the model and finish manually. `Status` maps to `chargerOpMode` (explicit known native status values only); the optional measurements accept reported units W/kW, A, Wh/kWh respectively, preserve zero, suppress offline measurements and reject invalid/unrecognised units/values. The integration's optional Current is the maximum of its exposed current conductors, not added current or configured current limit, and can be disabled by default. Session energy is the charger-reported session value, not inferred from power or time. A valid HA state is displayed using its formatter; outside HA the native identifier is shown with spaces.

The small **card signal overlay** (not the physical charger LED) pulses only when the integration says `charging`. Waiting/authorization/ready is amber and still; completion green and still; error red and still; disconnected and unavailable neutral and still. Status text distinguishes individual native states. Reduced motion disables animation entirely. No inferred physical cable, car, grid, generation source, charging direction, battery %, charge limit, timing, billing, or LED colour. Unknown/unavailable never becomes an assumed charging/connected state. The drawing shows a fixed empty-front icon, not live socket condition. `show_power`, `show_energy`, `show_status` retain their options; current appears only when mapped. Legacy vehicle-scene controls/custom image and all existing charger models remain unchanged. For Easee standalone mode, arbitrary extra tiles/controls and vehicle-scene actions are not rendered; explicit `charger_image` retains its existing manual override and uses the legacy scene instead.

## Verification

Focused native repository EV checks, normal and compact real Chromium rendered states, reduced motion, deterministic build, 20 locale files and Portuguese checks. Synthetic HA entities only; no physical chargers or live HA systems accessed. Tested baseline upstream `81a16e04dee401405fb026aa7cbb677f4f6d343e`. Upstream subsequently advanced to #1231 (lights, translations and tests), so rebase and integrate the shared locale and test changes before upstream PR and run hosted Validate; this staged tree is not a claim of current-main merge readiness.

![Actual card render](easee-charger-states.gif)
