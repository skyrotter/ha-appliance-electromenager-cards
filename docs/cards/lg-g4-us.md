# LG OLED evo G4 (US)

These 2024 fronts use LG’s US gallery images and dimension tables. Each has a dark panel with a slim metallic edge. The 55- and 65-inch sets have a dark centre post and a shallow, flared base. The optional 77- and 83-inch pedestal has a broader upright and silver-toned plate. Colours describe the pictured hardware. There are no speculative finish variants. The original `lg_oled_g` family drawing and controls remain available separately.

| LG US reference | Model key | Bare width × height (in) | Support width (in) | Height on stand (in) |
|---|---|---|---|---|
| [OLED55G4SUB](https://www.lg.com/us/tvs/lg-oled55g4sub-oled-4k-tv) | `lg_oled55g4sub` | 48.1 × 27.7 | 19.1 | 29.2 or 30.9 |
| [OLED65G4SUB](https://www.lg.com/us/tvs/lg-oled65g4sub-oled-4k-tv) | `lg_oled65g4sub` | 56.7 × 32.5 | 19.1 | 34 or 36 |
| [OLED77G4WUA](https://www.lg.com/us/tvs/lg-oled77g4wua-oled-4k-tv) | `lg_oled77g4wua` | 67.4 × 38.7 | 19.7 | 40.9 |
| [OLED83G4WUA](https://www.lg.com/us/tvs/lg-oled83g4wua-oled-4k-tv) | `lg_oled83g4wua` | 72.7 × 41.6 | 19.7 | 43.9 |
| [OLED97G4WUA](https://www.lg.com/us/tvs/lg-oled97g4wua-oled-4k-tv) | `lg_oled97g4wua` | 84.8 × 48.8 | — | — |

Select the actual installation manually. All views face forward.

- **55 and 65 inches** default to the lower pedestal (`stand`, LG position 2). Use `lg_raised` for position 1 or `wall` to omit the stand.
- **77 and 83 inches** default to `wall`. Select `stand` only for the optional [ST-G4WR8377](https://www.lg.com/us/tv-home-theater-accessories/lg-st-g4wr8377-oled-g4-stand).
- **97 inches** always shows the wall view. LG lists installed dimensions but the matching stand geometry was not verified. Unsupported selections use the model default.

```yaml
type: custom:appliance-tv-card
model: lg_oled83g4wua
entity: media_player.living_room_lg
style: wall
```

## Home Assistant reports

Map a paired [LG webOS TV](https://www.home-assistant.io/integrations/webostv/) media player. The card checks the `webostv` platform, linked LG device and exact US SKU in `model_id` or, when absent, `model`. The [coordinator](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/webostv/coordinator.py#L245-L260) reads the TV’s model name. A generic, missing or different identifier leaves status unavailable.

The [media player](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/webostv/media_player.py#L141-L188) can mark a powered set as assumed when media state is absent. Assumed, restored, unknown, unavailable or unsupported reports suppress active symbols and readings. Only reported `playing` pulses. The pause mark is steady for `paused`. Explicit `on` and `idle` show a steady power symbol. Off clears the screen. Reduced motion and `animations: false` stop the pulse. Source, volume and mute depend on valid active reports. These profiles send no commands and omit content, titles and application imagery.

An [OLED83G4WUA owner](https://github.com/home-assistant/core/issues/182555) reported a registered set becoming unavailable even while physically on. The card respects that unavailable state. Neither physical power nor video content is inferred. Successful pairing and matching device identifiers across all five models and firmware versions remain unverified. Other regional suffixes are excluded.

## Synthetic browser examples

The top row shows the 55-inch lower and 65-inch raised supports. The second row shows the 77-inch optional stand and 83-inch wall view. Below are the 97-inch wall and 83-inch optional stand views. Compact display names omit the OLED prefix. The recording uses local fixture reports without a live TV or Home Assistant instance.

![Recorded G4 status changes](../lg-g4-us-320.gif)

[Compact recording](../lg-g4-us-160.gif) · [160 px per card](../lg-g4-us-160.png) · [320 px per card](../lg-g4-us-320.png) · [Other LG webOS models](lg-webos-exact.md)
