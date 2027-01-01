# TV box

`custom:appliance-tv-box-card`

<p align="center"><img src="../home-tech.gif" width="720" alt="Mini PC, NAS, TV box and smart scale cards"></p>

**TV box** with a cut-out photo of your model (`model`): `apple_tv_4k` (Apple TV 4K: a light halo shows the state), `freebox_pop` (Freebox Player Pop), `freebox_revolution` (Freebox Player Révolution, v6: the blue light of the power button follows the state), `freebox_devialet` (Player TV Free Devialet of the Freebox Delta, Ultra or Pop, seen from above: a red ring around the black disc and a glow under the box show the state), `xiaomi_tv_box_s` (Xiaomi TV Box S), `shield_tv_pro` (NVIDIA Shield TV Pro, default), `google_tv_streamer` (Google TV Streamer), `google_tv` (Google TV / Chromecast with Google TV), `chromecast` (Google Chromecast, 3rd generation), `fire_tv_stick` (Amazon Fire TV Stick 4K / 4K Max with its Alexa remote: the blue light of the remote follows the state), `fire_tv_stick_gen1` (1st-generation Fire TV Stick with the simple remote: an orange glow under the photo shows the state) or `orange_tv` (Orange TV 4K decoder, KaonMedia: its green light follows the state). It reads a `media_player` (Android TV Remote, Google Cast, Freebox…).

A floating screen sits next to the box: the artwork of what is playing with a slow Ken Burns zoom, an ambilight glow in the main colour of the artwork, the app, title and episode / artist, a running equaliser and the progress bar. Paused: the artwork dims and a pause icon pulses. Loading: a spinner. Home screen: an animated aurora in the colour of the box. Off or in standby: the screen goes dark with its red standby LED. The box answers too: the green stripe of the Shield lights up with a running light, the white LED of the Xiaomi turns on, the Player Pop glows on the table (the Google TV Streamer and Google TV have no status LED), and signal waves go from the box to the screen while playing. When the volume changes, a volume bar shows on screen.

Remote buttons (only those the entity supports): power, home (with `entity_remote`), previous, play / pause, next, **source** (next source of the `source_list`, e.g. HDMI 1 → HDMI 2, when the integration supports `select_source`), volume −, mute, volume +. With **Android TV Remote**, set `entity_remote`: turning on goes through the remote entity, which is more reliable.

**UniFi Viewport** (`unifi_viewport`, drawn): it has no media player, so `entity` is the `select` (or, for a user without write access, the `sensor`) that holds the name of its live view. The screen shows that name, its place in the list and a dot for each view; previous and next change the view of a `select`. An unknown view gives a yellow question mark, an unavailable Viewport a grey cross and no light. `entity_ssh` (`switch` or `binary_sensor`) adds a small terminal: green when SSH is on, struck out when it is off. Uptime, link speed and Wi-Fi signal are off by default in Home Assistant; add them with `extra_tiles`. Works with [UniFi Protect](https://www.home-assistant.io/integrations/unifiprotect/).

## Options

`device`: choose the device (or several) and the card finds the entities by itself: `entity_power`, `entity`, `entity_remote`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

- `entity` (media_player), `model`, `entity_remote` (remote entity), `entity_power` (W)
- `volume_step` (default 0.05)
- `animations` (default true)
- `compact: true` (small fixed slots: smaller title, tiles and buttons, the illustration takes the remaining height), `transparent: true` (no card background), `illustration_size` (%)
- `show_status`, `show_controls`, `show_artwork`, `show_app`, `show_volume`, `show_power`
- One checkbox per remote button: `show_btn_power`, `show_btn_home`, `show_btn_prev`, `show_btn_play_pause`, `show_btn_next`, `show_btn_source`, `show_btn_vol_down`, `show_btn_mute`, `show_btn_vol_up`
- `language: fr|en|de|it|es|nb|nl|pl|ro|ru|sr|sr-Latn`

## Examples

```yaml
type: custom:appliance-tv-box-card
model: shield_tv_pro
entity: media_player.shield
entity_remote: remote.shield
```

```yaml
type: custom:appliance-tv-box-card
model: freebox_pop
entity: media_player.freebox_player_pop
```

```yaml
type: custom:appliance-tv-box-card
model: xiaomi_tv_box_s
entity: media_player.xiaomi_tv_box_s
entity_remote: remote.xiaomi_tv_box_s
```

```yaml
type: custom:appliance-tv-box-card
model: google_tv_streamer
entity: media_player.google_tv_streamer
entity_remote: remote.google_tv_streamer
```

```yaml
type: custom:appliance-tv-box-card
model: google_tv
entity: media_player.google_tv
entity_remote: remote.google_tv
```

```yaml
type: custom:appliance-tv-box-card
model: unifi_viewport
entity: select.office_viewport_liveview
entity_ssh: switch.office_viewport_ssh_enabled
```


[← All cards](../../README.md#the-cards)

Verified explicit Apple TV and NVIDIA SHIELD front/top profiles: [exact models and actual HA capability notes](apple-shield-streaming.md). Generic photo models remain available unchanged.
