# LG OLED evo C4 (UK C44LA)

Select one of the six 2024 models below on the TV card. Each front follows its LG UK gallery and dimension table. The narrow dark bezel and graphite-coloured support are fixed to the pictured hardware. These are visual descriptions of the finish. There is no colour picker.

| LG UK gallery and specs | Model key | Cabinet width × height | Support width | Assembled height | VESA |
|---|---|---|---|---|---|
| [OLED42C44LA](https://www.lg.com/uk/tvs-soundbars/oled-evo/oled42c44la/) | `lg_oled42c44la` | 932 × 540 | 718 | 577 | 300 × 200 |
| [OLED48C44LA](https://www.lg.com/uk/tvs-soundbars/oled-evo/oled48c44la/) | `lg_oled48c44la` | 1071 × 620 | 470 | 675 | 300 × 200 |
| [OLED55C44LA](https://www.lg.com/uk/tvs-soundbars/oled-evo/oled55c44la/) | `lg_oled55c44la` | 1222 × 703 | 470 | 757 | 300 × 200 |
| [OLED65C44LA](https://www.lg.com/uk/tvs-soundbars/oled-evo/oled65c44la/) | `lg_oled65c44la` | 1441 × 826 | 470 | 880 | 300 × 200 |
| [OLED77C44LA](https://www.lg.com/uk/tvs-soundbars/oled-evo/oled77c44la/) | `lg_oled77c44la` | 1711 × 982 | 520 | 1035 | 300 × 200 |
| [OLED83C44LA](https://www.lg.com/uk/tvs-soundbars/oled-evo/oled83c44la/) | `lg_oled83c44la` | 1851 × 1062 | 1199 | 1092 | 400 × 400 |

All measurements are in millimetres. The 42-inch screen defaults to paired feet (`feet`). Larger sizes default to the centre pedestal (`stand`). Use `wall` on any size to omit the support. The 83-inch model has a fixed wide plinth. No C44LA model offers the raised C54LA position. Other mount selections revert to the model’s standard front. Installation is selected manually.

```yaml
type: custom:appliance-tv-card
model: lg_oled83c44la
entity: media_player.living_room_lg
style: stand
```

## Home Assistant reports

Map a paired [LG webOS TV](https://www.home-assistant.io/integrations/webostv/) media player. The card checks the `webostv` platform, linked LG device and exact UK SKU in `model_id` or, when absent, `model`. The [coordinator](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/webostv/coordinator.py#L245-L260) reads the TV’s model name. A generic, missing or different identifier leaves status unavailable.

The [media player](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/webostv/media_player.py#L141-L188) can mark a powered set as assumed when media state is absent. Assumed, restored, unknown, unavailable or unsupported reports suppress active symbols and readings. Only reported `playing` pulses. The pause mark is steady for `paused`. Explicit `on` and `idle` show a steady power symbol. Off clears the screen. Reduced motion and `animations: false` stop the pulse. Source, volume and mute depend on valid active reports. These profiles send no commands and omit content, titles and application imagery.

An [OLED55C44LA owner](https://github.com/home-assistant/core/issues/131494) reported adding the set and finding volume control unavailable. A [maintainer traced the issue](https://github.com/home-assistant/core/issues/131494#issuecomment-2617014782) to handling of the external ARC output. These profiles only display reported values. Pairing and exact registry strings across all six sizes and firmware versions remain unverified. Other regional suffixes are excluded.

## Synthetic browser examples

From left to right the rows show 42 and 48 inches, 55 and 65 inches, then 77 and 83 inches. The 65-inch example is wall-mounted and the 83-inch example shows the low plinth. The compact preview shortens the display names by omitting the OLED prefix. Local fixture reports drive the recording. No live television or Home Assistant instance was used.

![Recorded C4 status changes](../lg-c44la-320.gif)

[Compact recording](../lg-c44la-160.gif) · [160 px per card](../lg-c44la-160.png) · [320 px per card](../lg-c44la-320.png) · [Other LG webOS models](lg-webos-exact.md)
