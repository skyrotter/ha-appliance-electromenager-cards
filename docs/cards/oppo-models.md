# OPPO Android phones — native Companion battery fronts

Select a **Phone charger** card and choose an OPPO model/finish. These are original vector front drawings, with dimensions and marketed finish names checked against OPPO UK's specifications and front photos. They represent the handset without an implied dock; the small finish edge is an illustrative approximation, not a calibrated paint swatch or reproduction of the back. Identical CPH hardware marketed under F and FS names can share a front.

![OPPO Companion battery animation](../roadmap-oppo-phone-motion.gif)

## Configure

```yaml
type: custom:appliance-phone-charger-card
model: oppo_find_x10_glow_coral
entity: sensor.my_phone_battery_state
battery_level: sensor.my_phone_battery_level
```

Use the actual phone's Home Assistant Android Companion **Battery State** and **Battery Level** sensors; both are available in its full and minimal variants. The device picker looks for matching Mobile App sensors from one selected device only. If nothing reliable is discovered, map the two entities explicitly. No automatic physical form, colour or fold-state detection is claimed.

| Reported state | Card status/drawing |
| --- | --- |
| `charging` | Charging; subtle pulse on the battery cue |
| `full` | Charged; cue stops, reported percentage stays literal |
| `discharging`, `not_charging` | Standby; static battery overlay |
| Unknown, unavailable, unexpected token | Unavailable; only independently valid percentage remains visible |
| Missing, invalid or out-of-range percentage | No fill and em dash rather than fabricated battery level |

The artwork is only a symbolic battery display. No power/charger-type inference, actual phone screen, phone presence, lock, app activity, wireless/dock connection, fold-state, remote start or charger controls. Manually select the Find N2 Flip unfolded front or folded cover illustration, not a claimed hinge sensor value. No direct physical pairing was performed. Reduced motion disables the charging pulse and retains the icon.

Sources: [OPPO UK smartphone range](https://www.oppo.com/uk/smartphones/), [Android Companion sensors](https://companion.home-assistant.io/docs/core/sensors/#battery-sensors), [Android Companion feature table](https://companion.home-assistant.io/docs/core/).

## Verified bounded UK range

| Model / model ID | UK finish names | Body and display | Source |
| --- | --- | --- | --- |
| OPPO A40 (CPH2669) | Sparkle Black; Starry Purple | 76.08 × 165.77 mm; 6.67 in | [UK specification](https://www.oppo.com/uk/smartphones/series-a/a40/specs/) · [front reference](https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/a40-a3-a40m-a60/product/black-purple.png) |
| OPPO A5 5G (CPH2735) | Black Green; Mist White | 76.24 × 165.71 mm; 6.67 in | [UK specification](https://www.oppo.com/uk/smartphones/series-a/a5-5g/specs/) · [front reference](https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/a5-series-en/v3/specs/green-white.png) |
| OPPO A5 Pro 5G (CPH2695) | Black Brown; Olive Green | 75.53 × 164.82 mm; 6.67 in | [UK specification](https://www.oppo.com/uk/smartphones/series-a/a5-pro-5g/specs/) · [front reference](https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/a5-pro/specs/a5-pro-5g/brown-green-v1.png) |
| OPPO A5 (CPH2727) | Mist White; Midnight Purple | 76.24 × 165.71 mm; 6.67 in | [UK specification](https://www.oppo.com/uk/smartphones/series-a/a5/specs/) · [front reference](https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/a5-series-en/v2/specs/white-purple.png) |
| OPPO A6 5G (CPH2831) | Sapphire Black; Aurora Gold | 78.51 × 166.61 mm; 6.75 in | [UK specification](https://www.oppo.com/uk/smartphones/series-a/a6-5g/specs/) · [front reference](https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/a6-series/b4/specs/a6/blue-gold.png) |
| OPPO A6 Pro 5G (CPH2781) | Stellar Black; Lunar Titanium | 75.02 × 158.2 mm; 6.57 in | [UK specification](https://www.oppo.com/uk/smartphones/series-a/a6-pro-5g/specs/) · [front reference](https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/a6-pro-series/specs/blue-tai.png) |
| OPPO A60 5G (CPH2683) | Black Red | 76.02 × 165.71 mm; 6.67 in | [UK specification](https://www.oppo.com/uk/smartphones/series-a/a60-5g/specs/) · [front reference](https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/ab5-a3-5g-en/specs/Product-image-red.png) |
| OPPO A6x (CPH2819) | Black Purple; Ice Blue | 78.51 × 166.61 mm; 6.75 in | [UK specification](https://www.oppo.com/uk/smartphones/series-a/a6x/specs/) · [front reference](https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/a6-series/b4/specs/a6x/taipurple-blue.png) |
| OPPO A80 5G (CPH2639) | Starry Black; Moonlight Purple | 76.14 × 165.79 mm; 6.67 in | [UK specification](https://www.oppo.com/uk/smartphones/series-a/a80-5g/specs/) · [front reference](https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/oppo-a3-pro-5g-en/product-image/860_720-black-purple.png) |
| OPPO Find N2 Flip (CPH2437) | Astral Black; Moonlit Purple | 75.2 × 166.2 mm; 6.8 in | [UK specification](https://www.oppo.com/uk/smartphones/series-find-n/find-n2-flip/specs/) · [front reference](https://www.oppo.com/content/dam/oppo/product-asset-library/specs/find-n2-flip/find-n2-flip-bp.png) |
| OPPO Find X10 Pro Max (CPH2913) | Titanium Grey; Luna White | 76.57 × 161.32 mm; 6.78 in | [UK specification](https://www.oppo.com/uk/smartphones/series-find-x/find-x10-pro-max/specs/) · [front reference](https://www.oppo.com/content/dam/oppo_com/common/mkt/v2-2/find-x10-series-en/specs/find-x10-pro-max/tai-white.png) |
| OPPO Find X10 (CPH2911) | Glow Coral; Mist Grey; Glacier Blue; Olive Green | 74.29 × 156.51 mm; 6.59 in | [UK specification](https://www.oppo.com/uk/smartphones/series-find-x/find-x10/specs/) · [front reference](https://www.oppo.com/content/dam/oppo_com/common/mkt/v2-2/find-x10-series-en/specs/find-x10/orange-gray-blue-green.png) |
| OPPO Find X8 Pro (CPH2659) | Space Black; Pearl White | 76.67 × 162.27 mm; 6.78 in | [UK specification](https://www.oppo.com/uk/smartphones/series-find-x/find-x8-pro/specs/) · [front reference](https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/find-x8-series-en/find-x8-pro/products/932-720.png) |
| OPPO Find X9 Pro (CPH2791) | Titanium Charcoal; Silk White | 76.46 × 161.26 mm; 6.78 in | [UK specification](https://www.oppo.com/uk/smartphones/series-find-x/find-x9-pro/specs/) · [front reference](https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/find-x9-series-en/product/find-x9-pro/titanium-white.png) |
| OPPO Find X9 Ultra (CPH2841) | Canyon Orange; Tundra Umber | 76.97 × 163.16 mm; 6.82 in | [UK specification](https://www.oppo.com/uk/smartphones/series-find-x/find-x9-ultra/specs/) · [front reference](https://www.oppo.com/content/dam/oppo_com/common/mkt/v2-2/find-x9-ultra-x9s-en/find-x9-ultra/specs/orange-brown.png) |
| OPPO Find X9 (CPH2797) | Space Black; Titanium Grey | 73.93 × 156.98 mm; 6.59 in | [UK specification](https://www.oppo.com/uk/smartphones/series-find-x/find-x9/specs/) · [front reference](https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/find-x9-series-en/product/find-x9/black-titanium.png) |
| OPPO Reno12 F 5G (CPH2637) | Black Green | 75.8 × 163.1 mm; 6.67 in | [UK specification](https://www.oppo.com/uk/smartphones/series-reno/reno12-f-5g/specs/) · [front reference](https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/reno12-f-en/product/860-720-green.png) |
| OPPO Reno12 FS 5G (CPH2637) | Black Green | 75.8 × 163.1 mm; 6.67 in | [UK specification](https://www.oppo.com/uk/smartphones/series-reno/reno12-fs-5g/specs/) · [front reference](https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/reno12-f-en/product/860-720-green.png) |
| OPPO Reno12 5G (CPH2625) | Matte Brown; Astro Silver | 74.1 × 161.4 mm; 6.7 in | [UK specification](https://www.oppo.com/uk/smartphones/series-reno/reno12/specs/) · [front reference](https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/reno-12-en/product/860-720-brown-silver.png) |
| OPPO Reno13 F 5G (CPH2699) | Graphite Grey; Luminous Blue | 75.05 × 162.2 mm; 6.67 in | [UK specification](https://www.oppo.com/uk/smartphones/series-reno/reno13-f-5g/specs/) · [front reference](https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/reno13-series/specs/reno13-f-5g/grey-darkblue-v1.png) |
| OPPO Reno13 FS 5G (CPH2699) | Graphite Grey; Luminous Blue | 75.05 × 162.2 mm; 6.67 in | [UK specification](https://www.oppo.com/uk/smartphones/series-reno/reno13-fs-5g/specs/) · [front reference](https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/reno13-series/specs/reno13-f-5g/grey-darkblue-v1.png) |
| OPPO Reno13 Pro 5G (CPH2697) | Graphite Grey; Plume Purple | 76.55 × 162.73 mm; 6.83 in | [UK specification](https://www.oppo.com/uk/smartphones/series-reno/reno13-pro/specs/) · [front reference](https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/reno13-series/specs/reno13-pro-5g/grey-purple.png) |
| OPPO Reno13 5G (CPH2689) | Plume White; Luminous Blue | 74.73 × 157.9 mm; 6.59 in | [UK specification](https://www.oppo.com/uk/smartphones/series-reno/reno13/specs/) · [front reference](https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/reno13-series/specs/reno13-5g/white-blue.png) |
| OPPO Reno15 F 5G (CPH2801) | Twilight Black; Aurora Blue | 74.93 × 158.18 mm; 6.57 in | [UK specification](https://www.oppo.com/uk/smartphones/series-reno/reno15-f/specs/) · [front reference](https://www.oppo.com/content/dam/oppo_com/common/mkt/v2-2/reno15-series-en/specs/reno15-f/darkblue-blue.png) |
| OPPO Reno15 FS 5G (CPH2801) | Twilight Black; Aurora Blue | 74.93 × 158.18 mm; 6.57 in | [UK specification](https://www.oppo.com/uk/smartphones/series-reno/reno15-fs/specs/) · [front reference](https://www.oppo.com/content/dam/oppo_com/common/mkt/v2-2/reno15-series-en/specs/reno15-f/darkblue-blue.png) |
| OPPO Reno15 5G (CPH2825) | Twilight Black; Aurora White | 74.83 × 158.0 mm; 6.59 in | [UK specification](https://www.oppo.com/uk/smartphones/series-reno/reno15/specs/) · [front reference](https://www.oppo.com/content/dam/oppo_com/common/mkt/v2-2/reno15-series-en/specs/reno15/darkblue-white.png) |
| OPPO Reno16 F 5G (CPH2859) | Purple Black; Pop White | 74.93 × 158.16 mm; 6.57 in | [UK specification](https://www.oppo.com/uk/smartphones/series-reno/reno16-f/specs/) · [front reference](https://www.oppo.com/content/dam/oppo_com/common/mkt/v2-2/oppo-reno16-series-en/specs/reno16-f/deep-purple-white.png) |
| OPPO Reno16 FS 5G (CPH2859) | Purple Black; Pop White | 74.93 × 158.16 mm; 6.57 in | [UK specification](https://www.oppo.com/uk/smartphones/series-reno/reno16-fs/specs/) · [front reference](https://www.oppo.com/content/dam/oppo_com/common/mkt/v2-2/oppo-reno16-series-en/specs/reno16-f/deep-purple-white.png) |
| OPPO Reno16 Pro 5G (CPH2863) | Starlight Black; Pop White | 72.42 × 151.21 mm; 6.32 in | [UK specification](https://www.oppo.com/uk/smartphones/series-reno/reno16-pro/specs/) · [front reference](https://www.oppo.com/content/dam/oppo_com/common/mkt/v2-2/oppo-reno16-series-en/specs/reno16-pro/black-white.png) |
| OPPO Reno16 5G (CPH2865) | Purple Black; Pop White | 72.42 × 151.21 mm; 6.32 in | [UK specification](https://www.oppo.com/uk/smartphones/series-reno/reno16/specs/) · [front reference](https://www.oppo.com/content/dam/oppo_com/common/mkt/v2-2/oppo-reno16-series-en/specs/reno16/deep-purple-white.png) |

Coverage is bounded to source-backed UK models and their UK finish list; global-only variants, the Reno12 Pro front image retrieval blocker and older incomplete evidence are held back. Find N5 and other Find N book foldables are not claimed UK models from the current UK smartphone list.
