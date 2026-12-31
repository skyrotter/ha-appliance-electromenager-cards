# Home theater PC (HTPC)

<p align="center"><img src="../htpc.gif" width="360" alt="Animated HTPC card"></p>

`custom:appliance-htpc-card`: a media player (Kodi, Plex, any `media_player`) on the cut-out photo of an HTPC case.

- **Front of the case**: the three lights follow the state (blue = on, green = playing, orange = paused / standby), the knob glows while playing, and the display of the case shows the title in progress (scrolling when it is long) with the elapsed / total time.
- **Below**: poster, title and subtitle (series · SxxExx, artist…), clickable progress bar to seek, previous / play-pause / next / shuffle, power, volume with mute, source list. Each control only shows if the player supports it (`supported_features`).
- Optional power sensor of the PC (smart plug) as a tile.
- `poster_position` (`center` by default, `left` or `right`): where the poster and the title sit under the case.
- `switch` (optional): the **smart plug of the PC** (`switch`, `input_boolean`, `light`). The power button then drives the plug: it stays usable when the player is unavailable (PC cut), lights up when the plug is on, and asks for a confirmation before cutting the plug while the PC is on. Without `switch`, the button controls the media player (`turn_on` / `turn_off`) as before.
- Options: `entity` (the `media_player`), `entity_power`, `switch`, `show_poster`, `show_seek`, `show_volume`, `show_source`, `show_status`.

`device`: choose the device (or several) and the card finds the entities by itself: `entity_power`, `entity`. Never filled by itself, because it can switch, open or restart something: `switch`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

```yaml
type: custom:appliance-htpc-card
name: Home theater
entity: media_player.htpc_kodi
entity_power: sensor.htpc_plug_power   # optional
switch: switch.htpc_plug               # optional: the power button drives the plug
```

[← All cards](../../README.md#the-cards)
