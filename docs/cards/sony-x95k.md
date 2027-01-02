# Sony BRAVIA XR X95K Mini LED (UK)

These 2022 sets have a Titanium Silver seamless edge and matching aluminium edge feet. Each front has four mounting choices. Sony lists a different overall height for each stand position. The narrow position brings the feet inward and lifts the cabinet slightly. The soundbar position keeps the wide spacing and raises the panel further.

The linked Sony UK specifications give approximate measurements in millimetres after conversion. Consult Sony’s installation instructions for mounting.

| Sony reference | Model key | Bare width × height | Height with standard / narrow / raised feet | Wide / narrow span |
|---|---|---|---|---|
| [XR-65X95K](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/xr-65x95k/specifications) | `sony_xr65x95k` | 1443 × 835 | 846 / 859 / 907 | 1442 / 514 |
| [XR-75X95K](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/xr-75x95k/specifications) | `sony_xr75x95k` | 1667 × 961 | 972 / 984 / 1033 | 1665 / 571 |
| [XR-85X95K](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/xr-85x95k/specifications) | `sony_xr85x95k` | 1889 × 1086 | 1097 / 1110 / 1158 | 1888 / 758 |

Choose `feet` (standard, default), `feet_narrow`, `feet_soundbar` or `wall` (no feet). Mounting is a manual artwork setting.

```yaml
type: custom:appliance-tv-card
model: sony_xr75x95k
entity: media_player.living_room_bravia
style: feet_narrow
```

## Conditional status display

First verify that [Sony BRAVIA TV](https://www.home-assistant.io/integrations/braviatv/) already exposes the set. Select its media player manually. The card checks the `braviatv` platform, linked Sony device and matching hyphenated SKU in `model_id` or, when absent, `model`. Home Assistant supplies the [registry identity](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/braviatv/entity.py#L26-L34) and [power, input and audio attributes](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/braviatv/media_player.py#L64-L92). No model-specific pairing report was verified. Device discovery, returned identifiers and firmware compatibility remain unconfirmed on these three sets.

Only explicit `on` and `off` drive the display. Source, volume and mute depend on valid reports while on. Unknown, unavailable, assumed, restored, mismatched and unsupported reports clear active details. The power symbol represents dashboard status only. The illustration conveys no video, playback or physical backlight activity and sends no commands. Reduced motion or `animations: false` keeps the symbol still.

## Synthetic browser examples

The top row shows the 65-inch standard and 75-inch narrow positions. Below are the 85-inch raised and 65-inch wall views. The recording rotates on, off and unavailable reports. All examples use local fixtures without live hardware.

![Recorded BRAVIA status changes](../sony-x95k-states.gif)

[160 px per card](../sony-x95k-160.png) · [320 px per card](../sony-x95k-320.png) · [Sony guide](sony-tv.md)
