# Sony BRAVIA XR X90K (UK)

All four fronts have a black bezel and dark silver metal blade feet. Each model offers the same four mounting choices, for 16 configurations. The drawings use Sony’s approximate measurements in millimetres. Follow the linked specifications for installation.

| Sony UK specifications | Model key | Bare cabinet W × H | Standard or narrow height / raised height | Standard / narrow span |
|---|---|---|---|---|
| [XR-55X90K](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/xr-55x90k/specifications) | `sony_xr55x90k` | 1233 × 711 | 740 / 780 | 1027 / 424 |
| [XR-65X90K](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/xr-65x90k/specifications) | `sony_xr65x90k` | 1452 × 834 | 863 / 903 | 1174 / 434 |
| [XR-75X90K](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/xr-75x90k/specifications) | `sony_xr75x90k` | 1675 × 962 | 992 / 1032 | 1361 / 509 |
| [XR-85X90K](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/xr-85x90k/specifications) | `sony_xr85x90k` | 1901 × 1090 | 1125 / 1165 | 1567 / 601 |

Choose `feet` for the standard position (default), `feet_narrow` for closer spacing, `feet_soundbar` for raised clearance at standard spacing, or `wall` to omit the feet. Each view faces forward.

```yaml
type: custom:appliance-tv-card
model: sony_xr65x90k
entity: media_player.living_room_bravia
style: feet_narrow
```

## What the card can show

Map the [Sony BRAVIA TV](https://www.home-assistant.io/integrations/braviatv/) media player manually. The entity must belong to the `braviatv` platform and link to a Sony device with the matching hyphenated SKU in `model_id` (or `model` when absent). The integration supplies [device identity](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/braviatv/entity.py#L26-L34) and [power and audio fields](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/braviatv/media_player.py#L64-L92).

Only reported `on` and `off` drive power. While on, the card can show reported source, volume and mute. The halo is a dashboard symbol. It makes no claim about video, playback or panel colour. Reduced motion and `animations: false` keep it still. Unknown, unavailable, assumed, restored, mismatched and unsupported reports suppress the active cue and stale details. These profiles send no commands.

An [X90K owner report](https://github.com/home-assistant/core/issues/95766) documents a failed sleep-timer command. It establishes family-level use only. Pairing, registry values and firmware behaviour remain unverified on individual sets. No physical TV or live Home Assistant installation was used.

## Synthetic browser examples

Clockwise from upper left are the 55-inch standard, 65-inch narrow, 85-inch wall and 75-inch raised fronts. The recording cycles through on, off and unavailable reports.

![Recorded power states](../sony-x90k-states.gif)

[160 px per card](../sony-x90k-160.png) · [320 px per card](../sony-x90k-320.png) · [Sony model guide](sony-tv.md)
