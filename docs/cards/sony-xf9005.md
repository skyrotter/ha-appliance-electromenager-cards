# Sony BRAVIA XF9005 (UK)

These 2018 LCD televisions have a black bezel and silver L-shaped feet. The 49- and 55-inch models have nearly the same stand width, so the feet sit closer to the edges on the smaller set. Select `feet` (default) or `wall` (no feet). Unsupported mount choices in the shared editor use the standard feet. The card does not detect installation or orientation.

Sony UK gives the following approximate dimensions, converted to millimetres. Use the linked specifications for installation.

| Sony UK reference | Model key | Bare width × height | Height with feet | Foot span | VESA |
|---|---|---|---|---|---|
| [KD-49XF9005](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/kd-49xf9005/specifications) | `sony_kd49xf9005` | 1093 × 629 | 694 | 987 | 200 × 200 |
| [KD-55XF9005](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android%E2%88%92/kd-55xf9005/specifications) | `sony_kd55xf9005` | 1228 × 706 | 771 | 993 | 300 × 300 |
| [KD-65XF9005](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/kd-65xf9005/specifications) | `sony_kd65xf9005` | 1447 × 829 | 898 | 1148 | 300 × 300 |
| [KD-75XF9005](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/kd-75xf9005/specifications) | `sony_kd75xf9005` | 1674 × 958 | 1032 | 1382 | 400 × 300 |

```yaml
type: custom:appliance-tv-card
model: sony_kd65xf9005
entity: media_player.living_room_bravia
style: feet
```

## Registry and power reporting

A [Home Assistant owner](https://github.com/home-assistant/core/issues/160322) added the 65-inch set but encountered a duplicate-device error adding the 55-inch set on Core 2025.12.5. The [system information responses](https://github.com/home-assistant/core/issues/160322#issuecomment-3715549425) confirm both exact model strings. Successful pairing of both sets together and individual pairing of the 49- and 75-inch models remain unverified. Select a working player explicitly. The card cannot resolve discovery or pairing issues.

First verify that [Sony BRAVIA TV](https://www.home-assistant.io/integrations/braviatv/) already exposes the set. Select its media player manually. The card checks the `braviatv` platform, linked Sony device and matching hyphenated SKU in `model_id` or, when absent, `model`. Home Assistant supplies the [registry identity](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/braviatv/entity.py#L26-L34) and [power, input and audio attributes](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/braviatv/media_player.py#L64-L92).

Only explicit `on` and `off` drive the display. Source, volume and mute depend on valid reports while on. Unknown, unavailable, assumed, restored, mismatched and unsupported reports clear active details. The power symbol represents dashboard status only. The illustration conveys no video, playback or physical backlight activity and sends no commands. Reduced motion or `animations: false` keeps the symbol still.

## Synthetic browser examples

From left to right, the top row shows the 49- and 55-inch fronts. Below are the 65-inch stand and 75-inch wall views. The recording cycles through on, off and unavailable reports from local fixtures. No live TV or Home Assistant instance was accessed.

![Recorded XF9005 power states](../sony-xf9005-states.gif)

[160 px per card](../sony-xf9005-160.png) · [320 px per card](../sony-xf9005-320.png) · [Sony guide](sony-tv.md)
