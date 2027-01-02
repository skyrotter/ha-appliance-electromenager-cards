# Samsung Galaxy Companion battery cards

Twenty Galaxy S-series handset fronts (S22–S26, including the marketed Plus, Ultra, FE and S25 Edge variants) and nine Galaxy Tab S-series fronts (S10–S12). 134 model/finish selections. This is a manually selected, bounded UK model range, not automatic discovery of the device model or a global catalogue. Wi-Fi/5G and storage SKUs sharing the same housing are a single front. Body aspect ratios follow OEM dimensions; bezel, camera, front rim tones and corner geometry are original vector approximations of the marketed hardware. The overlay is a dashboard battery readout, not the actual on-device display. No dock, cable, folding posture or actual wallpaper is represented.

![Simulated Companion charge states](../galaxy-companion-battery.gif)

For Galaxy Z Fold and Flip models, see the [manual cover and unfolded front range](galaxy-foldables.md).

## Setup

Use the Home Assistant [Android Companion app battery sensors](https://companion.home-assistant.io/docs/core/sensors/#battery-sensors), enable battery state and battery level on the device, and manually select the correct model/finish. Device picker supports the existing mobile_app battery-state and battery-level lookup; explicitly mapped entity IDs take precedence. These are app-provided readings; periodic Android sensor updates are not instant. A failed/stale update cannot establish whether a device is offline, present or physically docked.

```yaml
type: custom:appliance-phone-charger-card
name: Galaxy S26 Ultra
model: galaxy_s26_ultra_cobalt_violet
entity: sensor.galaxy_battery_state
battery_level: sensor.galaxy_battery_level
```

| Actual sensor state | Visual status |
| --- | --- |
| Charging / charging | Charging (gentle charge symbol pulse; battery fill is the reported percentage, no fake rising charge) |
| Full / full | Charged (still); no assumed 100 if level missing |
| Not Charging / not_charging / discharging | Standby (still), not necessarily unplugged |
| Missing, unavailable, unknown, unrecognised | Unavailable; valid independently reported level retained, no charge cue |

Level is accepted only from a sensor with a valid numeric value from 0–100. A missing level shows an em dash, never an estimated charge. The selected Galaxy drawing deliberately does not use power, switches, device location, focus, lock, activity, extra controls, or a charger as a proxy. More-info can open the explicitly mapped sensor; no automatic actuator actions. Animation is disabled by reduced-motion or animations:false. The existing generic Apple/Android charge-pad drawings retain their original behaviour.

## Model/finish evidence and dimensions

Dimensions in mm (width × height in rendered orientation); model keys below are prefixed with `galaxy_` and suffixed with the lower-case finish using underscores for spaces. All finishes use the same hardware silhouette for that model; the visible front metal tone is approximate and rear-only distinctions are not invented.

| Galaxy model | Width × height | Model key stem | UK evidenced options | OEM specification / product reference |
| --- | ---: | --- | --- | --- |
| S22 | 70.6 × 146 | `galaxy_s22` | Phantom Black; Phantom White; Green; Pink Gold | [UK S22/S22+ launch](https://news.samsung.com/uk/new-samsung-galaxy-s22-and-s22-deliver-revolutionary-camera-experiences-day-and-night) |
| S22+ | 75.8 × 157.4 | `galaxy_s22_plus` | Phantom Black; Phantom White; Green; Pink Gold | [UK S22/S22+ launch](https://news.samsung.com/uk/new-samsung-galaxy-s22-and-s22-deliver-revolutionary-camera-experiences-day-and-night) |
| S22 Ultra | 77.9 × 163.3 | `galaxy_s22_ultra` | Phantom Black; Phantom White; Green; Burgundy | [UK S22 Ultra launch](https://news.samsung.com/uk/samsung-galaxy-s22-ultra-offers-the-ultimate-and-most-premium-s-series-experience-yet) |
| S23 | 70.9 × 146.3 | `galaxy_s23` | Phantom Black; Cream; Green; Lavender; Graphite; Lime | [UK launch](https://news.samsung.com/uk/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond), [UK colour selector](https://www.samsung.com/uk/smartphones/galaxy-s23/buy/) |
| S23+ | 76.2 × 157.8 | `galaxy_s23_plus` | Phantom Black; Cream; Green; Lavender; Graphite; Lime | [UK launch](https://news.samsung.com/uk/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond), [UK colour selector](https://www.samsung.com/uk/smartphones/galaxy-s23/buy/) |
| S23 Ultra | 78.1 × 163.4 | `galaxy_s23_ultra` | Phantom Black; Cream; Green; Lavender; Graphite; Lime; Sky Blue; Red | [UK launch](https://news.samsung.com/uk/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond), [UK Ultra selector](https://www.samsung.com/uk/smartphones/galaxy-s23-ultra/buy/) |
| S23 FE | 76.5 × 158 | `galaxy_s23_fe` | Graphite; Mint; Cream; Purple; Indigo; Tangerine | [UK dimensions](https://www.samsung.com/uk/support/mobile-devices/specifications-for-the-new-galaxy-s23-fe/), [UK colour selector](https://www.samsung.com/uk/smartphones/galaxy-s23-fe/buy/), [UK Indigo SKU](https://www.samsung.com/uk/business/smartphones/galaxy-s/galaxy-s23-fe-blue-256gb-online-exclusive-sm-s711bzbgeub/buy/) |
| S24 | 70.6 × 147 | `galaxy_s24` | Onyx Black; Marble Grey; Cobalt Violet; Amber Yellow; Sapphire Blue; Sandstone Orange; Jade Green | [UK launch](https://news.samsung.com/uk/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series), [UK colours](https://news.samsung.com/uk/samsung-galaxy-s24-series-is-now-available) |
| S24+ | 75.9 × 158.5 | `galaxy_s24_plus` | Onyx Black; Marble Grey; Cobalt Violet; Amber Yellow; Sapphire Blue; Sandstone Orange; Jade Green | [UK launch](https://news.samsung.com/uk/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series), [UK colours](https://news.samsung.com/uk/samsung-galaxy-s24-series-is-now-available) |
| S24 Ultra | 79 × 162.3 | `galaxy_s24_ultra` | Titanium Black; Titanium Grey; Titanium Violet; Titanium Yellow; Titanium Blue; Titanium Orange; Titanium Green | [UK launch](https://news.samsung.com/uk/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series), [UK colours](https://news.samsung.com/uk/samsung-galaxy-s24-series-is-now-available) |
| S24 FE | 77.3 × 162 | `galaxy_s24_fe` | Blue; Graphite; Grey; Mint; Yellow | [UK launch](https://news.samsung.com/uk/galaxy-s24-series-expands-with-s24-fe-a-premium-experience-that-makes-full-galaxy-ai-capabilities-attainable-for-more-users) |
| S25 | 70.5 × 146.9 | `galaxy_s25` | Navy; Icyblue; Mint; Silver Shadow; Blueblack; Coralred; Pinkgold | [UK launch](https://news.samsung.com/uk/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion), [UK colour selector](https://www.samsung.com/uk/smartphones/galaxy-s25/) |
| S25+ | 75.8 × 158.4 | `galaxy_s25_plus` | Navy; Icyblue; Mint; Silver Shadow; Blueblack; Coralred; Pinkgold | [UK launch](https://news.samsung.com/uk/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion), [UK colour selector](https://www.samsung.com/uk/smartphones/galaxy-s25/) |
| S25 Ultra | 77.6 × 162.8 | `galaxy_s25_ultra` | Titanium Silverblue; Titanium Black; Titanium Whitesilver; Titanium Grey; Titanium Jetblack; Titanium Jadegreen; Titanium Pinkgold | [UK launch](https://news.samsung.com/uk/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion) |
| S25 Edge | 75.6 × 158.2 | `galaxy_s25_edge` | Titanium Silver; Titanium Jetblack; Titanium Icyblue | [UK launch](https://news.samsung.com/uk/meet-the-samsung-galaxy-s25-edge-an-engineering-marvel-of-new-slim-hardware-innovation) |
| S25 FE | 76.6 × 161.3 | `galaxy_s25_fe` | Navy; Jetblack; Icyblue; White | [UK launch](https://news.samsung.com/uk/meet-samsung-galaxy-s25-fe-the-gateway-to-the-galaxy-ai-and-flagship-essentials) |
| S26 | 71.7 × 149.6 | `galaxy_s26` | Cobalt Violet; Sky Blue; Black; White; Silver Shadow; Pink Gold | [UK launch](https://news.samsung.com/uk/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet) |
| S26+ | 75.8 × 158.4 | `galaxy_s26_plus` | Cobalt Violet; Sky Blue; Black; White; Silver Shadow; Pink Gold | [UK launch](https://news.samsung.com/uk/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet) |
| S26 Ultra | 78.1 × 163.6 | `galaxy_s26_ultra` | Cobalt Violet; Sky Blue; Black; White; Silver Shadow; Pink Gold | [UK launch](https://news.samsung.com/uk/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet) |
| S26 FE | 76.9 × 161.6 | `galaxy_s26_fe` | Blueberry; Graphite; Pistachio | [UK launch](https://news.samsung.com/uk/samsung-galaxy-s26-fe-delivering-the-latest-flagship-experience-focused-on-what-matters-most) |
| Tab S10+ | 285.4 × 185.4 | `galaxy_tab_s10_plus` | Moonstone Grey; Platinum Silver | [UK launch](https://news.samsung.com/uk/galaxy-tab-s10-series-is-samsungs-ai-ready-tablet) |
| Tab S10 Ultra | 326.4 × 208.6 | `galaxy_tab_s10_ultra` | Moonstone Grey; Platinum Silver | [UK launch](https://news.samsung.com/uk/galaxy-tab-s10-series-is-samsungs-ai-ready-tablet) |
| Tab S10 FE | 254.3 × 165.8 | `galaxy_tab_s10_fe` | Grey; Silver; Blue | [UK launch](https://news.samsung.com/uk/galaxy-tab-s10-fe-series-brings-intelligent-experiences-to-the-forefront-with-premium-versatile-design) |
| Tab S10 FE+ | 300.6 × 194.7 | `galaxy_tab_s10_fe_plus` | Grey; Silver; Blue | [UK launch](https://news.samsung.com/uk/galaxy-tab-s10-fe-series-brings-intelligent-experiences-to-the-forefront-with-premium-versatile-design) |
| Tab S10 Lite | 254.3 × 165.8 | `galaxy_tab_s10_lite` | Grey; Silver; Coralred | [UK launch](https://news.samsung.com/uk/galaxy-tab-s10-lite-a-versatile-tablet-for-everyday-needs) |
| Tab S11 | 253.8 × 165.3 | `galaxy_tab_s11` | Grey; Silver | [UK launch](https://news.samsung.com/uk/meet-samsung-galaxy-tab-s11-series-packing-everything-you-expect-from-a-premium-tablet) |
| Tab S11 Ultra | 326.3 × 208.5 | `galaxy_tab_s11_ultra` | Grey; Silver | [UK launch](https://news.samsung.com/uk/meet-samsung-galaxy-tab-s11-series-packing-everything-you-expect-from-a-premium-tablet) |
| Tab S12+ | 289.5 × 187.8 | `galaxy_tab_s12_plus` | Grey; Silver | [UK launch](https://news.samsung.com/uk/samsung-introduces-galaxy-tab-s12-series-the-ultimate-productivity-powerhouse-built-for-growth) |
| Tab S12 Ultra | 326.3 × 208.5 | `galaxy_tab_s12_ultra` | Grey; Silver | [UK launch](https://news.samsung.com/uk/samsung-introduces-galaxy-tab-s12-series-the-ultimate-productivity-powerhouse-built-for-growth) |

## Held for further verification

S22 official global online exclusive colours (Cream, Graphite, Sky Blue, Violet for S22/S22+; Graphite, Red, Sky Blue for S22 Ultra) and Bora Purple S22 are not claimed as UK-verified here: [global online options](https://news.samsung.com/global/introducing-the-galaxy-s22-series-online-exclusive-colors), [global Bora Purple edition](https://news.samsung.com/global/meet-the-new-purple-edition-s22-bora-purple). Retired UK S22 product URLs currently redirect; hold until region-specific evidence is recovered. No S22 FE was included. Galaxy Z Fold/Flip, Galaxy A/M/XCover and Tab A/Active/older S generations are outside this bounded S-series front batch, and are not represented by fabricated hinge or front geometry. Model-specific physical devices were not available in this environment; the animated gallery and fixtures use simulated Companion telemetry, not a physical charging test.
