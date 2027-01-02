# Sony BRAVIA televisions

Forty-five exact reference sets have straight-on vector drawings. The bezel and stand treatment follow the representative set's listed hardware. Drawings are schematic; stand widths below are Sony's published figures, not dimensions to take from the drawing.
See the [UK X90K guide](sony-x90k.md) for four 2022 sets with dark silver blade stands and their exact registry requirements.
See the [UK X95K Mini LED guide](sony-x95k.md) for three sets with titanium silver edge stands and separate narrow-position heights.
The [UK A90J OLED guide](sony-a90j.md) shows how the raised stance changes the footprint and which size supports narrow feet.
See the [UK XF9005 guide](sony-xf9005.md) for four earlier LCD sets with silver L-shaped feet.

![Historical six-model Sony BRAVIA captured fixture preview; the expanded range awaits a fresh complete capture](../sony-bravia-preview.gif)

| Model key | Reference set | Actual finish and stand |
|---|---|---|
| `sony_bravia_a80j` | [55-inch XR-55A80J, 2021](https://www.sony.co.uk/electronics/support/televisions-projectors-oled-tvs-android-/xr-55a80j/specifications) | Titanium Black front and stand; 103.4 cm standard, 69.2 cm narrow, 103.6 cm at soundbar height. |
| `sony_bravia_a80k` | [55-inch XR-55A80K, 2022](https://www.sony.co.uk/electronics/support/televisions-projectors-oled-tvs-android-/xr-55a80k/specifications) | Titanium Black metal flush frame and black slim metal wedge; 118.4 cm standard/raised and 84.7 cm narrow. |
| `sony_bravia_a80l` | [55-inch XR-55A80L, 2023](https://www.sony.co.uk/electronics/support/televisions-projectors-oled-tvs-android-/xr-55a80l/specifications) | Flush Titanium Black frame, dark-silver slim aluminium wedges; 116.4 cm standard or 86.7 cm narrow, 116.4 cm soundbar-height. |
| `sony_bravia_a95l` | [55-inch XR-55A95L, 2023](https://www.sony.co.uk/electronics/support/televisions-projectors-oled-tvs-android-/xr-55a95l/specifications) | Seamless Black edge and dark-silver aluminium edge feet. Both normal and raised feet span 122.3 cm. No narrow setting shown: the 77-inch reference is not the same configuration. The separate bundled camera is not depicted or treated as installed. |
| `sony_bravia_3` | [55-inch K-55S3, 2025 UK](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/k-55s3/specifications) | Black flush frame and slim black wedges, 102.8 cm outside or 42.5 cm narrow. These SKU facts are not a claim about another market's similarly named TV. |
| `sony_bravia_7` | [65-inch K-65XR70, 2024](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/k-65xr70/specifications) | Dark Silver with textured vibration finish and underlay feet; 121.7 cm outside or 48 cm inside, in regular height or raised for a soundbar. |
| `sony_bravia_8` | [65-inch K-65XR80, 2024](https://www.sony.co.uk/electronics/support/televisions-projectors-oled-tvs-android-/k-65xr80/specifications) | Dark Silver with textured vibration finish and underlay feet; 124.4 cm outside or 58.4 cm inside, in regular height or raised. |
| `sony_bravia_9` | [65-inch K-65XR90, 2024](https://www.sony.co.uk/bravia/products/bravia-9?sku=k65xr90pu), [Sony dimensions](https://www.sony.com.hk/en/electronics/support/televisions-projectors-lcd-tvs-android-/k-65xr90/specifications) | Dark Silver hairline finish, thin underlay plates; 141.9 cm outside or 48 cm inside, in regular height or raised. |
| `sony_bravia_a95l_77` | [77-inch XR-77A95L, 2023](https://www.sony.co.uk/electronics/support/televisions-projectors-oled-tvs-android-/xr-77a95l/specifications) | Black aluminium-edge family, with a genuine narrow position in addition to standard and soundbar height; the 55-inch does not gain this option. |
| `sony_bravia_a95k` | [55-inch XR-55A95K, 2022](https://www.sony.co.uk/electronics/support/televisions-projectors-oled-tvs-android-/xr-55a95k/specifications), [Sony setup drawings](https://www.sony.co.uk/electronics/support/articles/00286222) | Titanium Black body and broad Slate Black stand, not edge feet. Physical front/back placement changes depth; this straight-on artwork shows the stand rather than guessing depth or installation. |
| `sony_bravia_3_ii` | [55-inch K-55XR35M2, 2026](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/k-55xr35m2/specifications) | Black front and two-position Slim T Shape Blade feet: 103.3 cm outside or 45 cm narrow, distinct from the original BRAVIA 3 wedges. |
| `sony_bravia_7_ii` | [65-inch K-65XR75M2, 2026](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/k-65xr75m2/specifications), [front design](https://www.sony.co.uk/bravia/products/bravia-7m2?sku=k65xr75m2pb.uka) | Black wave bezel; centre Mirage stand uses slim steel and a Lenticular/Dark Silver transparent lens rather than four-position underlay feet. |
| `sony_bravia_8_ii` | [65-inch K-65XR8M2, 2025](https://www.sony.co.uk/electronics/support/televisions-projectors-oled-tvs-android-/k-65xr8m2/specifications) | Black flush casing and dark-silver Aluminum Edge feet, spanning 144.2 cm at standard or soundbar height. No narrow stance on this reference. |
| `sony_bravia_9_ii` | [75-inch K-75XR95M2, 2026](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/k-75xr95m2/specifications), [front design](https://www.sony.co.uk/bravia/products/bravia-9m2?sku=k75xr95m2pb.uka) | Wave bezel with a clear Mirage centre lens and mirror treatment; does not share the 2024 two-foot option. |

The default is the model’s real standard feet or centre stand. Use `wall` for the same straight-on cabinet without its feet, or choose `feet_narrow`, `feet_soundbar` or `feet_narrow_soundbar` where that exact model supports it. Unsupported stand values use the model’s standard front. This setting changes only the drawing.

```yaml
type: custom:appliance-tv-card
entity: media_player.living_room_bravia
model: sony_bravia_7
style: feet_narrow_soundbar
show_controls: true
show_source: true
```

The [Sony Bravia TV integration](https://www.home-assistant.io/integrations/braviatv/) reports power, source and volume, but its REST API does not report in-app playback. A native entity that reports `on` stays calm and is not assumed to play. Only an entity genuinely reporting playing, paused or buffering shows those illustrations; the card does not infer playback from a source/app name. Google Cast may provide playback metadata for supported apps, but is not a reliable substitute for the native TV's power state. If using a combined entity, follow the linked Home Assistant integration guide and use one with the appropriate reported capabilities. Optional `screen_switch` can blank the drawing and source overlay when explicitly off. Simulated checks do not verify a particular device/API pairing or send real commands.

## Modern UK range closure and genuine size-specific front options

Sony's [2026 UK launch](https://www.sony.co.uk/presscentre/the-future-of-colour-and-sound-is-here-sony-introduces-braviar-9-ii-and-bravia-7-ii-rgb-tvs-and-the-bravia-theatre-trio) specifically warns that stand design varies by size. These references preserve the original 14 choices and add distinct geometry/stand options.

| New selector | Manufacturer data | Stand/face reason |
|---|---|---|
| sony_bravia_3_43 | [K-43S3 UK 2025](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/k-43s3/specifications) | 96.4 cm wide panel, 71.5 cm one-way Slim Wedged Stand, no narrow. |
| sony_bravia_3_50 | [K-50S3 UK 2025](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/k-50s3/specifications) | 111.9 cm wide with same 71.5 cm one-way stand, visibly narrower relative spacing. |
| sony_bravia_3_85 | [K-85S3 UK](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/k-85s3/specifications) | 190.1 cm panel, 153.2 / 66 cm two-way Slim Blade, rather than the 55/65 wedged front. [75 UK](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/k-75s3/specifications) shares Slim Blade, outside 132.9 cm / inside 55.9 cm. |
| sony_bravia_3_ii_43 | [K-43XR35M2 UK 2026](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/k-43xr35m2/specifications) | 80.9 cm one-way Slim T Shape Blade, 95.8 cm cabinet. [50 UK](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/k-50xr35m2/specifications) confirms same one-way T family. 55/65/75/85 have two-way feet (e.g. [85 UK](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/k-85xr35m2/specifications)). |
| sony_bravia_7_ii_98 | [K-98XR75M2 UK 2026](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/k-98xr75m2/specifications), [actual manufacturer front](https://sony.scene7.com/is/image/sonyglobalsolutions/TVFY26_B7II_98in_360-image01?$originalDimensions$=) | 218 cm front and 185.1 cm wide one-way Mirror/Matt Black T Shape feet; no centre Mirage lens. |
| sony_bravia_9_ii_115 | [K-115XR95M2 UK 2026](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/k-115xr95m2/specifications), [actual manufacturer front](https://sony.scene7.com/is/image/sonyglobalsolutions/XK115_v01_2880x1748p_00?$originalDimensions$=&fmt=png-alpha) | 256.5 cm Aluminum Black face, 188.5 cm one-way Mirror/Matt Black T Shape feet; no centre Mirage lens. |
| sony_bravia_a80j_65 | [XR-65A80J](https://www.sony.co.uk/electronics/support/televisions-projectors-oled-tvs-android-/xr-65a80j/specifications) | 144.8 cm screen, standard 103.4 / narrow 69.2 cm. |
| sony_bravia_a80j_77 | [XR-77A80J](https://www.sony.co.uk/electronics/support/televisions-projectors-oled-tvs-android-/xr-77a80j/specifications) | 172.2 cm screen, same 103.4 / 69.2 cm stand produces visibly different relative stance from 55/65. |
| sony_bravia_a80k_65 | [XR-65A80K](https://www.sony.co.uk/electronics/support/televisions-projectors-oled-tvs-android-/xr-65a80k/specifications) | 144.8 cm cabinet, 118.4 / 84.7 cm Metal Slim Wedged Stand. |
| sony_bravia_a80k_77 | [XR-77A80K](https://www.sony.co.uk/electronics/support/televisions-projectors-oled-tvs-android-/xr-77a80k/specifications) | 172.2 cm cabinet, 140.9 / 61.9 cm standard/narrow; much narrower stance than 55. |
| sony_bravia_a80l_65 | [XR-65A80L](https://www.sony.co.uk/electronics/support/televisions-projectors-oled-tvs-android-/xr-65a80l/specifications) | 144.8 cm cabinet, 116.4 / 86.7 cm Aluminum Slim Wedged Stand. |
| sony_bravia_a80l_77 | [XR-77A80L](https://www.sony.co.uk/electronics/support/televisions-projectors-oled-tvs-android-/xr-77a80l/specifications) | 172.2 cm cabinet, 138.5 / 59.5 cm standard/narrow. |
| sony_bravia_a80l_83 | [Sony USA exact 83 A80L geometry](https://www.sony.com/electronics/support/televisions-projectors-oled-tvs-android-/xr-83a80l/specifications), [Sony UK lists same model](https://www.sony.co.uk/electronics/support/televisions-projectors-oled-tvs-android-/xr-55a80l/articles/00294823) | 185 cm Titanium Black face, 188/70 cm Aluminum Edge Stand. Actual front width extends slightly beyond panel, unlike wedged 55/65/77. US dimensional source disclosed; no regional pairing claim. |

The [UK 7 II family](https://www.sony.co.uk/bravia/products/bravia-7m2) lists 50/55/65/75/85/98, with [55](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/k-55xr75m2/specifications), [75](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/k-75xr75m2/specifications) and [85](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/k-85xr75m2/specifications) confirming the Mirage family already illustrated by the 65. The 50 model is listed but exact stand evidence was not obtained; no fabricated match or extra selector. The [9 II family](https://www.sony.co.uk/bravia/products/bravia-9m2) has 65/75/85 Mirage with [65 exact](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/k-65xr95m2/specifications); 115 now correctly separate T Shape. For A95K, the [official UK dimension diagram](https://www.sony.co.uk/electronics/support/televisions-projectors-monitors/articles/00286222) confirms both 55/65 have broad full-width slabs with front/back mounting; no extra fake front from a change in depth. [Sony UK A95L](https://www.sony.co.uk/store/product/xr77a95lpu/A95L-BRAVIA-XR-MASTER-Series-OLED-4K-Ultra-HD-High-Dynamic-Range-HDR-Smart-TV-Google-TV) explicitly reserves the three-way narrow stand for 77; 55/65 share 2-position edge front. Other regional derivatives and years are not presented as exact SKU additions. 2024 BRAVIA 7/8/9 current documented Underlay bodies share their respective illustrated families; the card is a schematic cabinet and not installation drawing.

All exact fronts respect normalized numeric HA volume and actual string source reporting, and validate supported action bits before dispatching media controls. No app name implies playback, no input or physical LED status is manufactured. This independent Sony-only checkpoint retains the historical six-set actual gallery from a narrower candidate; fresh model gallery, focused checks and full baseline still need running for the new exact target.

![Representative SONY front and reported-state animation captured from the local Home Assistant card fixture; not a physical device recording](../sony-av-state-preview.gif)

## Sony BRAVIA XR X90L UK

The 2023 UK series has a seamless aluminium edge and dark silver slim wedge feet. The [Sony UK store](https://www.sony.co.uk/store/product/xr55x90lu/X90L-X91BL-7C-BRAVIA-XR-7C-Full-Array-LED-7C-4K-Ultra-HD-7C-High-Dynamic-Range-28HDR-29-7C-Smart-TV-28Google-TV-29) describes three stand positions for these four sizes. Sony's linked specifications give approximate dimensions in millimetres after conversion. The drawings use each set's actual panel ratio, stand span and lift.

| Model key | Sony UK | Bare W × H | Normal / raised H | Standard / narrow span |
|---|---|---|---|---|
| `sony_xr55x90l` | [XR-55X90L](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/xr-55x90l/specifications) | 1225 × 707 | 738 / 778 | 1067 / 404 |
| `sony_xr65x90l` | [XR-65X90L](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/xr-65x90l/specifications) | 1445 × 831 | 861 / 901 | 1209 / 472 |
| `sony_xr75x90l` | [XR-75X90L](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/xr-75x90l/specifications) | 1668 × 959 | 992 / 1032 | 1426 / 502 |
| `sony_xr85x90l` | [XR-85X90L](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/xr-85x90l/specifications) | 1891 × 1085 | 1120 / 1160 | 1549 / 591 |

```yaml
type: custom:appliance-tv-card
model: sony_xr65x90l
entity: media_player.living_room_bravia
style: feet_narrow
```

Use `feet` (default), `feet_narrow`, `feet_soundbar` or `wall`. Unsupported combinations use standard feet. All face forward. The 98-inch version and X91 variants are excluded.

Select a [Sony BRAVIA TV](https://www.home-assistant.io/integrations/braviatv/) media player with the matching [Sony device registry identity](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/braviatv/entity.py#L26-L34). A [user report](https://www.reddit.com/r/homeassistant/comments/1x05x3x/what_tv_brand_works_well_with_home_assistant_when/) describes X90L use with Home Assistant. It does not establish every regional firmware or registry identifier. Check that your device exposes the exact hyphenated XR code as its model ID or, if absent, model. A missing registry, generic identifier, mismatched model, other platform, assumed or restored state leaves this profile unavailable.

The [Core media player](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/braviatv/media_player.py#L64-L92) reports on/off, input, volume and mute. These profiles show only those fields. The power glyph pulses on an explicit on report, pauses offscreen and stays still with reduced motion. No playback, poster, programme or physical light state is inferred. No device commands are added.

Chromium previews use synthetic entity and registry fixtures. From left to right the mounts are standard, narrow, raised and wall.

![X90L on, off and unavailable](../sony-x90l-states.gif)

[320 px](../sony-x90l-320.png) · [160 px split](../sony-x90l-160.png) · [Reduced motion 320 px](../sony-x90l-320-reduced.png) · [Reduced motion 160 px](../sony-x90l-160-reduced.png)
