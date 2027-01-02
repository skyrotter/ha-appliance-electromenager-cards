# LG OLED evo C5 (UK C54LA)

Select one of the six 2025 models below on the TV card. Each front follows its LG UK gallery and dimension table. The narrow dark bezel and graphite-coloured support are fixed to the pictured hardware. These are visual descriptions of the finish. There is no colour picker.

| LG UK gallery and specs | Model key | Cabinet width × height | Support width | Assembled height | VESA |
|---|---|---|---|---|---|
| [OLED42C54LA](https://www.lg.com/uk/tvs-soundbars/oled-evo/oled42c54la/) | `lg_oled42c54la` | 932 × 540 | 718 | 577 | 300 × 200 |
| [OLED48C54LA](https://www.lg.com/uk/tvs-soundbars/oled-evo/oled48c54la/) | `lg_oled48c54la` | 1071 × 618 | 470 | 675 | 300 × 200 |
| [OLED55C54LA](https://www.lg.com/uk/tvs-soundbars/oled-evo/oled55c54la/) | `lg_oled55c54la` | 1222 × 703 | 470 | 757 | 300 × 200 |
| [OLED65C54LA](https://www.lg.com/uk/tvs-soundbars/oled-evo/oled65c54la/) | `lg_oled65c54la` | 1441 × 826 | 470 | 880 | 300 × 200 |
| [OLED77C54LA](https://www.lg.com/uk/tvs-soundbars/oled-evo/oled77c54la/) | `lg_oled77c54la` | 1711 × 982 | 520 | 1035 | 300 × 200 |
| [OLED83C54LA](https://www.lg.com/uk/tvs-soundbars/oled-evo/oled83c54la/) | `lg_oled83c54la` | 1842 × 1055 | 460 | 1096 or 1144 | 400 × 400 |

All measurements are in millimetres. The 42-inch screen defaults to paired feet (`feet`). Larger sizes default to the centre pedestal (`stand`). Use `wall` on any size to omit the support. The 83-inch model alone accepts `lg_raised` for its 1144 mm position. Other mount selections revert to the model’s standard front. Installation is selected manually.

```yaml
type: custom:appliance-tv-card
model: lg_oled83c54la
entity: media_player.living_room_lg
style: lg_raised
```

## Home Assistant reports

Map a paired [LG webOS TV](https://www.home-assistant.io/integrations/webostv/) media player. The card checks the `webostv` platform, linked LG device and exact UK SKU in `model_id` or, when absent, `model`. The [coordinator](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/webostv/coordinator.py#L245-L260) reads the TV’s model name. A generic, missing or different identifier leaves status unavailable.

The [media player](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/webostv/media_player.py#L141-L188) can mark a powered set as assumed when media state is absent. Assumed, restored, unknown, unavailable or unsupported reports suppress active symbols and readings. Only reported `playing` pulses. The pause mark is steady for `paused`. Explicit `on` and `idle` show a steady power symbol. Off clears the screen. Reduced motion and `animations: false` stop the pulse. Source, volume and mute depend on valid active reports. These profiles send no commands and omit content, titles and application imagery.

An [OLED42C54LA owner](https://github.com/home-assistant/core/issues/160223#issuecomment-3708392924) confirmed operation after updating. An [OLED55C54LA owner](https://github.com/home-assistant/core/issues/147922) reported loss of connectivity and trouble pairing again. Successful pairing and exact registry strings across all six sizes and firmware versions remain unverified.

## Synthetic browser examples

From left to right the rows show 42 and 48 inches, 55 and 65 inches, then 77 and 83 inches. The 65-inch example is wall-mounted and the 83-inch example is raised. The compact preview shortens the display names by omitting the OLED prefix. Local fixture reports drive the recording. No live television or Home Assistant instance was used.

![Recorded C5 status changes](../lg-c54la-states.gif)

[160 px per card](../lg-c54la-160.png) · [320 px per card](../lg-c54la-320.png) · [Other LG webOS models](lg-webos-exact.md)
