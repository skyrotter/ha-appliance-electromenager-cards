# Sony BRAVIA XR A90J OLED (UK)

The three 2021 sets use Titanium Black bezels and matching aluminium edge stands. The 55- and 65-inch models have a seamless edge. Their standard feet extend beyond the panel and their raised feet sit farther in. The 83-inch set has a metal flush front and a third, narrow stand position.

Sony UK lists the following approximate dimensions, converted to millimetres. Stand measurements give span × overall height. See the linked specifications for installation details.

| Sony reference | Model key | Bare width × height | Standard | Raised | Narrow |
|---|---|---|---|---|---|
| [XR-55A90J](https://www.sony.co.uk/electronics/support/televisions-projectors-oled-tvs-android-/xr-55a90j/specifications) | `sony_xr55a90j` | 1223 × 709 | 1282 × 709 | 1150 × 776 | — |
| [XR-65A90J](https://www.sony.co.uk/electronics/support/televisions-projectors-oled-tvs-android-/xr-65a90j/specifications) | `sony_xr65a90j` | 1444 × 833 | 1502 × 834 | 1365 × 902 | — |
| [XR-83A90J](https://www.sony.co.uk/electronics/support/televisions-projectors-oled-tvs-android-/xr-83a90j/specifications) | `sony_xr83a90j` | 1850 × 1067 | 1880 × 1072 | 1880 × 1137 | 700 × 1099 |

Choose `feet` (standard, default), `feet_soundbar` (raised) or `wall` (no feet) manually. Only the 83-inch model accepts `feet_narrow`. Unsupported positions from the shared TV selector fall back to standard feet.

```yaml
type: custom:appliance-tv-card
model: sony_xr55a90j
entity: media_player.living_room_bravia
style: feet_soundbar
```

## Reported status

An [XR-55A90J owner](https://github.com/home-assistant/core/issues/61590) reported working BRAVIA integration and increased standby consumption with that integration enabled. The power glyph shows the reported state only. It cannot indicate energy use. No model-specific pairing evidence was confirmed for the 65- or 83-inch sets. Firmware and registry details may vary.

First verify that [Sony BRAVIA TV](https://www.home-assistant.io/integrations/braviatv/) already exposes the set. Select its media player manually. The card checks the `braviatv` platform, linked Sony device and matching hyphenated SKU in `model_id` or, when absent, `model`. Home Assistant supplies the [registry identity](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/braviatv/entity.py#L26-L34) and [power, input and audio attributes](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/braviatv/media_player.py#L64-L92).

Only explicit `on` and `off` drive the display. Source, volume and mute depend on valid reports while on. Unknown, unavailable, assumed, restored, mismatched and unsupported reports clear active details. The power symbol represents dashboard status only. The illustration conveys no video, playback or physical backlight activity and sends no commands. Reduced motion or `animations: false` keeps the symbol still.

## Synthetic browser examples

Top left is the 55-inch standard front. Top right is the 65-inch raised view. Below are the 83-inch narrow and 65-inch wall views. The recording rotates on, off and unavailable reports using local fixtures. No live device was accessed.

![Recorded A90J power states](../sony-a90j-states.gif)

[160 px per card](../sony-a90j-160.png) · [320 px per card](../sony-a90j-320.png) · [Sony guide](sony-tv.md)
