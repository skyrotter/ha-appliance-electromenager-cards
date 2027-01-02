# Google Pixel 6–10 exact handset fronts

The phone charger card's Pixel profiles show only the selected Android handset's actual [Home Assistant Companion battery state and level](https://companion.home-assistant.io/docs/core/sensors/#battery-sensors). Read the [iPhone model guide](iphone-models.md) for the shared native-phone framework; the Pixel range preserves its Apple and generic options.

<p align="center"><img src="../pixel-battery-states.gif" width="640" alt="Actual Pixel handset cards showing native Android battery states"></p>
<p align="center"><img src="../pixel-fold-battery-states.gif" width="640" alt="Actual Pixel foldable cards with manually selected cover and inner front views"></p>

## Exact UK-compatible factory finishes

Google's [UK hardware technical specifications](https://support.google.com/pixelphone/answer/7158570?hl=en-GB) and [OEM hardware diagrams](https://support.google.com/pixelphone/answer/7157629?hl=en-GB) show the exact body dimensions and front hardware of the following marketed devices. Use a model prefix below with the chosen finish suffix (for example `pixel_10_pro_jade`). Width × height is the published body size in mm; screen dimensions, corner radius, colour swatch and bezels are proportional illustrations rather than manufacturing CAD.

| Model | W × H (mm) | Prefix | Factory finish suffixes |
|---|---:|---|---|
| Pixel 6 | 74.8 × 158.6 | `pixel_6_` | stormy_black, kinda_coral, sorta_seafoam |
| Pixel 6 Pro | 75.9 × 163.9 | `pixel_6_pro_` | stormy_black, cloudy_white, sorta_sunny |
| Pixel 6a | 71.8 × 152.2 | `pixel_6a_` | charcoal, chalk, sage |
| Pixel 7 | 73.2 × 155.6 | `pixel_7_` | obsidian, snow, lemongrass |
| Pixel 7 Pro | 76.6 × 162.9 | `pixel_7_pro_` | obsidian, snow, hazel |
| Pixel 7a | 72.9 × 152.0 | `pixel_7a_` | charcoal, snow, sea, coral |
| Pixel Fold | 79.5 × 139.7 | `pixel_fold_` | obsidian, porcelain |
| Pixel Fold (unfolded) | 158.7 × 139.7 | `pixel_fold_open_` | obsidian, porcelain |
| Pixel 8 | 70.8 × 150.5 | `pixel_8_` | obsidian, hazel, rose, mint |
| Pixel 8 Pro | 76.5 × 162.6 | `pixel_8_pro_` | obsidian, porcelain, bay, mint |
| Pixel 8a | 72.7 × 152.1 | `pixel_8a_` | obsidian, porcelain, bay, aloe |
| Pixel 9 | 72.0 × 152.8 | `pixel_9_` | obsidian, porcelain, wintergreen, peony |
| Pixel 9 Pro | 72.0 × 152.8 | `pixel_9_pro_` | obsidian, porcelain, hazel, rose_quartz |
| Pixel 9 Pro XL | 76.6 × 162.8 | `pixel_9_pro_xl_` | obsidian, porcelain, hazel, rose_quartz |
| Pixel 9 Pro Fold | 77.1 × 155.2 | `pixel_9_pro_fold_` | obsidian, porcelain |
| Pixel 9 Pro Fold (unfolded) | 150.2 × 155.2 | `pixel_9_pro_fold_open_` | obsidian, porcelain |
| Pixel 9a | 73.3 × 154.7 | `pixel_9a_` | obsidian, porcelain, iris, peony |
| Pixel 10 | 72.0 × 152.8 | `pixel_10_` | indigo, frost, lemongrass, obsidian |
| Pixel 10 Pro | 72.0 × 152.8 | `pixel_10_pro_` | moonstone, jade, porcelain, obsidian |
| Pixel 10 Pro XL | 76.6 × 162.8 | `pixel_10_pro_xl_` | moonstone, jade, porcelain, obsidian |
| Pixel 10 Pro Fold | 76.3 × 155.2 | `pixel_10_pro_fold_` | moonstone, jade |
| Pixel 10 Pro Fold (unfolded) | 150.4 × 155.2 | `pixel_10_pro_fold_open_` | moonstone, jade |
| Pixel 10a | 73.0 × 153.9 | `pixel_10a_` | lavender, berry, fog, obsidian |

20 marketed models, 69 official factory finishes and 6 additional manually selected unfolded views (75 selectors). The first Fold has a wider, lower-aspect cover and inner front with a camera in the top bezel; the newer 9/10 Pro Fold have a narrower outer display, a near-square inner face and upper-right inner punch-hole. The inner drawing is selected explicitly, never inferred as the current fold state. Fold cover hinge asymmetry and inner display dimensions follow the OEM hardware diagrams.

The visible metal rails use the approximate factory swatch, not painted screen backgrounds or invented rear artwork. Pixel 6 and Pixel 6a housings share the matte black frame across their named factory finishes; their colour-specific labels represent real back finishes not visible straight on, so they intentionally share front appearance. [Google's Pixel 6 design article](https://blog.google/products-and-platforms/devices/pixel/meet-pixel-6-pixel-6-pro/) and [UK launch carrier announcement](https://newsroom.ee.co.uk/google-pixel-6-and-6-pro-available-to-pre-order-on-ees-award-winning-5g-network/) confirm the original factory finishes. [Pixel 7a launch](https://blog.google/products-and-platforms/devices/pixel/pixel-7a-io-2023/), [UK Mint launch](https://support.google.com/pixelphone/thread/255319492/meet-our-new-mint-colorway-more-exciting-new-features?hl=en-GB), [Pixel 8a launch](https://blog.google/products-and-platforms/devices/pixel/pixel-8a-launch/), [Pixel 10a UK specs](https://store.google.com/gb/product/pixel_10a_specs?hl=en-GB) and [Pixel 10 Pro Fold UK finishes](https://store.google.com/gb/config/pixel_10_pro_fold?hl=en-GB) corroborate the listed finish families. Historical availability varied by capacity and sales channel; no claim that every finish is still for sale, or that colours from other regional SKUs are represented.

## Native Android Companion telemetry only

```yaml
type: custom:appliance-phone-charger-card
model: pixel_10_pro_jade
entity: sensor.my_pixel_battery_state
battery_level: sensor.my_pixel_battery_level
```

Manual entity IDs can be used, or choose one registered mobile_app device to discover its unambiguous non-Watch battery sensors. Android's [native BatterySensorManager](https://github.com/home-assistant/android/blob/main/common/src/main/kotlin/io/homeassistant/companion/android/common/sensors/BatterySensorManager.kt) explicitly reports charging, full, discharging, not_charging and unknown. Charging alone animates the charge glyph; full is charged, discharging/not_charging are idle (including 100%). Zero percent is a valid empty meter. Unknown/missing/unavailable state remains neutral; the battery meter uses only a separately reported valid percentage from a sensor entity. Malformed/out-of-range data shows a dash. Reduced-motion and explicit animation disable are respected.

The depicted screen is an illustrative battery dashboard, not evidence of a lit, locked, active or always-on physical screen. No charging dock, back cover, charger type, power consumption, presence, focus mode, activity, network connection, lock state or fold state is inferred. Unrelated generic power/energy/switch/extra controls are not displayed or added when these exact Pixel models are selected. No live phone or account was operated during development; simulated native HA entity states test the renderer.

The Pixel source delta expects the existing exact iPhone native-phone framework from #1207, preserving those models and tests.
