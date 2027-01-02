# LG NanoCell NANO90A6B (UK)

Select the exact UK code on the TV card. Each front uses the dark frame and paired feet shown in the linked gallery. There is no alternative finish selector. Measurements below are in millimetres.

| LG UK product and specifications | Model key | Cabinet W × H | Height with feet | Feet span (wide / narrow) | VESA |
|---|---|---|---|---|---|
| [43NANO90A6B](https://www.lg.com/uk/tvs-soundbars/nanocell/43nano90a6b/) | `lg_43nano90a6b` | 968 × 565 | 633 | 845 | 200 × 200 |
| [50NANO90A6B](https://www.lg.com/uk/tvs-soundbars/nanocell/50nano90a6b/) | `lg_50nano90a6b` | 1123 × 652 | 720 | 941 | 200 × 200 |
| [55NANO90A6B](https://www.lg.com/uk/tvs-soundbars/nanocell/55nano90a6b/) | `lg_55nano90a6b` | 1236 × 716 | 783 | 1074 | 300 × 300 |
| [65NANO90A6B](https://www.lg.com/uk/tvs-soundbars/nanocell/65nano90a6b/) | `lg_65nano90a6b` | 1456 × 840 | 904 | 1167 / 425 | 300 × 300 |
| [75NANO90A6B](https://www.lg.com/uk/tvs-soundbars/nanocell/75nano90a6b/) | `lg_75nano90a6b` | 1677 × 965 | 1032 | 1349 / 524 | 400 × 300 |

The front defaults to wide feet (`feet`). Select `wall` to hide the feet or `feet_narrow` for the second position on the 65 and 75. Unsupported styles fall back to wide feet. Set the mount manually.

```yaml
type: custom:appliance-tv-card
model: lg_65nano90a6b
entity: media_player.living_room_lg
style: feet_narrow
```

Map a paired [LG webOS TV](https://www.home-assistant.io/integrations/webostv/) media player. The card checks the `webostv` platform, linked LG device and exact UK SKU in `model_id` or, when absent, `model`. The [coordinator](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/webostv/coordinator.py#L245-L260) reads the TV’s model name. A generic, missing or different identifier leaves status unavailable.

The [media player](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/webostv/media_player.py#L141-L188) can mark a powered set as assumed when media state is absent. Assumed, restored, unknown, unavailable or unsupported reports suppress active symbols and readings. Only reported `playing` pulses. The pause mark is steady for `paused`. Explicit `on` and `idle` show a steady power symbol. Off clears the screen. Reduced motion and `animations: false` stop the pulse. Source, volume and mute depend on valid active reports. These profiles send no commands and omit content, titles and application imagery.

A [43NANO90A6B owner](https://github.com/home-assistant/core/issues/193302) reported brief transitions from playing to off while the TV remained on. The card follows Home Assistant even during such interruptions. Compatibility on all five sizes requires the exact registry identity above. Pairing on the other four sizes remains unconfirmed. No physical TV was tested here.

## Examples

These browser captures use synthetic reports and dashboard symbols. Read each row left to right. The first row shows 43 and 50 on feet, the second 55 on feet and 65 on the wall, the third 65 and 75 on narrow feet. Compact labels are shortened for the examples.

[160 px animation](../lg-nano90a6b-160.gif) · [320 px animation](../lg-nano90a6b-320.gif)

![160 px cards with reduced motion](../lg-nano90a6b-160.png)
![320 px cards with reduced motion](../lg-nano90a6b-320.png)
