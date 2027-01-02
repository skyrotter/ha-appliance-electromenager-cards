# Panasonic VIERA ST50 plasma (US)

The 2012 ST50 sets have a dark glass and metal Crystal Frame, a clear outer edge and a low centre pedestal. Choose `stand` (default) or `wall` to omit the pedestal. Both views are front-on. Unsupported positions from the shared editor fall back to the pedestal.

| Model | Picker key | Cabinet W × H | Active panel W × H | Height on pedestal |
|---|---|---|---|---|
| TC-P50ST50 | `panasonic_tcp50st50` | 1180 × 709 | 1105 × 622 | 757 |
| TC-P55ST50 | `panasonic_tcp55st50` | 1295 × 774 | 1221 × 686 | 823 |
| TC-P60ST50 | `panasonic_tcp60st50` | 1405 × 836 | 1330 × 748 | 885 |

Measurements in millimetres follow Panasonic’s [owner’s manual TQB2AA0646, printed page 19](https://help.na.panasonic.com/wp-content/uploads/2023/02/TCP50ST50_P55ST50_P60ST50_TQB2AA0646_ENG_ESP.pdf#page=20). [Pages 8–9](https://help.na.panasonic.com/wp-content/uploads/2023/02/TCP50ST50_P55ST50_P60ST50_TQB2AA0646_ENG_ESP.pdf#page=9) document wall brackets and pedestal assembly. The [Panasonic ST50 series sheet](https://images-na.ssl-images-amazon.com/images/G/01/electronics/Cat500/Panasonic/2012/specsheets/ST50_actual._V135790998_.pdf) shows the front and identifies the finish for each size. Pedestal width and trim are schematic. Use Panasonic’s instructions for installation.

```yaml
type: custom:appliance-tv-card
model: panasonic_tcp55st50
entity: media_player.living_room_viera
style: stand
```

## Home Assistant requirements

[Home Assistant lists all three models](https://www.home-assistant.io/integrations/panasonic_viera/#currently-known-supported-models) and flags the TC-P60ST50 as unable to power on through the integration. The 65-inch model appears in Panasonic’s series sheet but lacks the same listing. It has no profile here.

Select the native `panasonic_viera` media player manually. Its linked device must report Panasonic or Panasonic Corporation and the exact model above in `model_id` or, if absent, `model`. The [integration](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/panasonic_viera/media_player.py#L75-L128) can expose a player without device details or with a [generic model](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/panasonic_viera/const.py). In either case the artwork remains available but status stays unavailable. Exact identifiers on individual firmware versions have not been verified on hardware.

Only explicit on and off reports drive power. While on, the card can show reported source, volume and mute. Missing, mismatched, assumed, restored, unknown, unavailable or playback-only reports clear the active symbol and readings. The pulse represents reported power only. Reduced motion or `animations: false` keeps it still. The card sends no commands and shows no inferred TV content.

## Synthetic browser examples

The top row shows the 50- and 55-inch pedestal views. Below are the 60-inch pedestal and 55-inch wall views. Local fixtures cycle through on, off and unavailable. No live Home Assistant instance was used.

![Recorded ST50 power reports](../panasonic-st50-states.gif)

[160 px per card](../panasonic-st50-160.png) · [320 px per card](../panasonic-st50-320.png) · [Panasonic guide](panasonic-viera.md)
