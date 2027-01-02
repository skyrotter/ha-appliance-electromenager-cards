# OnePlus OLED handset fronts

The phone charger card's OnePlus fronts display only actual native Android Companion battery state and level. They share the exact Android telemetry framework in the [Google Pixel model guide](google-pixel-models.md); the existing iPhone and generic phone models remain available.

<p align="center"><img src="../oneplus-battery-states.gif" width="640" alt="Actual OnePlus cards rendering native battery states and levels"></p>
<p align="center"><img src="../oneplus-open-battery-states.gif" width="640" alt="Actual OnePlus Open card renderings, showing manually selected cover and inner views"></p>

## Bounded verified UK/European-market range

Manufacturer specifications and original front photographs establish body size, display proportions, the center or offset selfie camera, and the real factory finish choices. This selection covers 15 physical handset families and 36 named factory finish options, plus 3 manually selected unfolded Open artwork options (39 selectors). Dimensions are width × height in mm. Artwork is proportional, original vector illustration, not manufacturing CAD. It depicts only the visible frame finish; no wallpaper or back texture is invented.

| Model | W × H (mm) | Model prefix | Factory finish suffixes & OEM source |
|---|---:|---|---|
| OnePlus 10 Pro 5G | 73.9 × 163.0 | `oneplus_10_pro_` | volcanic_black, emerald_forest ([specs](https://www.oneplus.com/global/10-pro/specs)) |
| OnePlus 10T 5G | 75.4 × 163.0 | `oneplus_10t_` | moonstone_black, jade_green ([specs](https://www.oneplus.com/global/10t/specs)) |
| OnePlus 11 5G | 74.1 × 163.1 | `oneplus_11_` | titan_black, eternal_green ([specs](https://www.oneplus.com/global/11/specs)) |
| OnePlus 12 | 75.8 × 164.3 | `oneplus_12_` | silky_black, flowy_emerald ([specs](https://www.oneplus.com/global/12/specs)) |
| OnePlus 12R | 75.3 × 163.3 | `oneplus_12r_` | cool_blue, iron_gray, electro_violet ([specs](https://www.oneplus.com/global/12r/specs), [Genshin Impact Edition UK specs](https://www.oneplus.com/uk/12r-edition/specs), [edition front photo](https://oasis.opstatics.com/content/dam/oasis/page/2024/global/product/martin/Martin-specs.png)) |
| OnePlus 13 | 76.5 × 162.9 | `oneplus_13_` | midnight_ocean, arctic_dawn, black_eclipse ([specs](https://www.oneplus.com/global/13/specs)) |
| OnePlus 13R | 75.77 × 161.72 | `oneplus_13r_` | astral_trail, nebula_noir ([specs](https://www.oneplus.com/global/13r/specs)) |
| OnePlus 15 | 76.7 × 161.4 | `oneplus_15_` | infinite_black, sand_storm, ultra_violet ([specs](https://www.oneplus.com/global/15/specs)) |
| OnePlus 15R | 77.04 × 163.41 | `oneplus_15r_` | charcoal_black, mint_breeze ([specs](https://www.oneplus.com/global/15r/specs)) |
| OnePlus Nord 3 5G | 75.1 × 162.6 | `oneplus_nord_3_` | misty_green, tempest_gray ([specs](https://www.oneplus.com/global/nord-3-5g/specs)) |
| OnePlus Nord 4 | 75.0 × 162.6 | `oneplus_nord_4_` | obsidian_midnight, mercurial_silver, oasis_green ([specs](https://www.oneplus.com/global/nord-4/specs)) |
| OnePlus Nord 5 | 77.04 × 163.41 | `oneplus_nord_5_` | marble_sands, dry_ice, phantom_grey ([specs](https://www.oneplus.com/global/nord-5/specs)) |
| OnePlus Nord CE4 Lite 5G | 75.6 × 162.9 | `oneplus_nord_ce4_lite_` | mega_blue, super_silver ([specs](https://www.oneplus.com/global/nord-ce4-lite-5g/specs)) |
| OnePlus Nord CE5 | 76.02 × 163.58 | `oneplus_nord_ce5_` | marble_mist, black_infinity ([specs](https://www.oneplus.com/global/nord-ce5/specs)) |
| OnePlus Open | 73.3 × 153.4 | `oneplus_open_` | voyager_black, emerald_dusk, crimson_shadow ([specs](https://www.oneplus.com/global/open/specs), [UK Apex Edition specs](https://www.oneplus.com/uk/open/specs)) |
| OnePlus Open, unfolded artwork | 143.1 × 153.4 | `oneplus_open_open_` | voyager_black, emerald_dusk, crimson_shadow ([front inner art](https://oasis.opstatics.com/content/dam/oasis/page/xueying/images-twice-3-1.png.webp)) |

The 10 Pro and 11 have an upper-left punch-hole; newer slab fronts have a center punch-hole. The covers and inner display of Open follow the OEM [front green](https://oasis.opstatics.com/content/dam/oasis/page/2023/global/product/hedwig/hedwig-specs-green.png), [front black](https://oasis.opstatics.com/content/dam/oasis/page/2023/global/product/hedwig/hedwig-specs-black.png) and [inner](https://oasis.opstatics.com/content/dam/oasis/page/xueying/images-twice-4-1.png.webp) photos; the inner punch-hole is upper-right. Crimson Shadow is the Apex Edition's real rear finish with a dark visible front frame; Electro Violet is the real 12R Genshin Impact Edition finish with the same published geometry as 12R. These artwork options are selected manually, never detected from the handset.

OnePlus's [UK 12/12R launch release](https://www.oneplus.com/uk/press/press-release/oneplus-unveils-oneplus-12-oneplus-12r-and-oneplus-buds-3-at-smooth-beyond-belief-launch-event), [UK 13/13R release](https://www.oneplus.com/uk/press/press-release/oneplus-launches-new-flagship-series-oneplus-13-and-oneplus-13r), [UK Nord 4 release](https://www.oneplus.com/uk/press/press-release/oneplus-unveils-oneplus-nord-4--the-only-metal-unibody-5g-phone), [European CE4 Lite launch colours](https://community.oneplus.com/thread/1625799364918116361), [15 global launch colours](https://community.oneplus.com/thread/1990936918031859718), and [Apex edition announcement](https://community.oneplus.com/thread/1652471017253109768) corroborate the marketed choices. Older UK product pages can redirect to the current homepage; global product details retain the original published geometry. Historic stock and capacity varied by country and channel. We intentionally don't include India-only colours, China-only Ace variants, Nord CE6 / 16 or uncertain/future regional products, non-OLED devices, or pre-10/Nord 3 phones in this bounded current/historical tranche.

## Actual Companion battery sensor mapping

```yaml
type: custom:appliance-phone-charger-card
model: oneplus_13_midnight_ocean
entity: sensor.my_oneplus_battery_state
battery_level: sensor.my_oneplus_battery_level
```

Select the exact model/finish, then map the actual Home Assistant Companion device or supply its two sensor entity IDs. Android's [native BatterySensorManager](https://github.com/home-assistant/android/blob/main/common/src/main/kotlin/io/homeassistant/companion/android/common/sensors/BatterySensorManager.kt) reports `charging`, `full`, `discharging`, `not_charging` and unknown. Charging alone animates the charge glyph; full is charged, discharging/not_charging are idle even at 100%. A valid reported 0% is shown as zero. Missing/malformed/out-of-range level shows a dash. Unknown and unavailable state are neutral, and reduced motion and the explicit animation disable are respected.

This is an illustrative battery dashboard, not evidence of a lit or unlocked display. No lock, presence, focus mode, activity, folding status, battery health, dock, charger type, wired/wireless state, mains power, energy, or controls are inferred or shown. No remote control is provided. No physical handset or Home Assistant installation was operated; the actual built card is exercised with native-format simulated HA reports. Existing Google and Apple options and behavior are preserved.
