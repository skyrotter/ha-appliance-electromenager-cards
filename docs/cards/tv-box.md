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

## Roku front range

Uses the [native Roku integration](https://www.home-assistant.io/integrations/roku/) media player; explicitly map an optional Roku remote. These are original straight-on broad-face vector illustrations, not physical status-light readouts. The floating screen is an illustration of reported media state, not a separate paired TV. The app/input and playback state are separate; unknown/off clears media and unsupported controls are hidden. Numeric volume is displayed only when actually reported. Play/pause is sent only for the corresponding actual state and advertised feature, and home only via an available configured Roku `remote`. No voice, tuner channels, wirelessly connected speakers, or box LED state is inferred. The Streambar models represent the integrated streaming player, not separate speaker entities.

| Model | Verified OEM reference |
|---|---|
| `roku_express_3960` | [Express](https://support.roku.com/article/set-up-your-express), [3960 setup guide p2](https://image.roku.com/c3VwcG9ydC1B/Express-QSG-US-Fall2022.pdf#page=2), rounded black fascia |
| `roku_premiere_3920_black`, `roku_premiere_3920_white` | [Premiere](https://support.roku.com/article/set-up-premiere), [both genuine housing finishes](https://images.contentstack.io/v3/assets/blt7e9bdfb5b3e9fadb/blt9f57d7d7f27323f5/6981a3270466fed161a44122/RokuPremiere-1300x265.jpg); same dark optical front |
| `roku_stick_4k_3820` | [3820/3821 OEM family](https://support.roku.com/en-us/article/getting-to-know-your-roku-streaming-stick-4k-or-streaming-stick-4kplus), [3820 guide](https://image.roku.com/c3VwcG9ydC1B/RSS4K-QSG-US-Fall2022.pdf#page=2), [3821 guide](https://image.roku.com/c3VwcG9ydC1B/RSS4K-Plus-QSG-US-Fall2022.pdf#page=2); same front chassis, 4K+ remote bundle not drawn as a different player |
| `roku_ultra_4850`, `roku_ultra_lt_4801` | [Ultra and LT](https://support.roku.com/article/learn-about-ultra), [actual side-by-side fronts](https://images.contentstack.io/v3/assets/blt7e9bdfb5b3e9fadb/blt571df25210e73c67/6981a420a31f6f0843a20f59/RokuUltraRokuUltraLT.png), [Ultra 4850 dimensions](https://www.roku.com/products/players/roku-ultra), black |
| `roku_streambar_9102` | [Original Streambar](https://support.roku.com/article/learn-about-streambar), [OEM front](https://images.contentstack.io/v3/assets/blt7e9bdfb5b3e9fadb/blt613b6d8c6a4e0164/6981a521aed71984a3bf7203/Streambar-US-2020-800.jpg), dark grille |
| `roku_streambar_se_9104` | [Streambar SE](https://www.roku.com/products/players/roku-streambar-se), [direct front](https://images.contentstack.io/v3/assets/blt7e9bdfb5b3e9fadb/blt76f4f5a79eb6689d/6981a35a5b4ae7d10cf1d9ff/RokuStreambarSEFront-1491x382.jpg), 9.6×2.4 inch face |
| `roku_streambar_pro_9101` | [Streambar Pro](https://support.roku.com/article/learn-about-streambar-pro), [actual 9101R2 OEM panel](https://images.contentstack.io/v3/assets/blt7e9bdfb5b3e9fadb/blt12e759d334eba8ec/6981a5174eff842b3cf6bc77/Streambar-Pro-Hero-US-800.jpg), long black grille |

The selectors cover these exact referenced player bodies, not every historical Roku generation. See [four additional Roku players](roku-streaming-fronts.md) for the 3840, 3830, 3940 and 3941. Other generations require separate front evidence. The [HA native implementation](https://github.com/home-assistant/core/blob/dev/homeassistant/components/roku/media_player.py) determines available commands; a Roku support list is not an assurance that a particular physical device reports every attribute.

```yaml
type: custom:appliance-tv-box-card
model: roku_stick_4k_3820
entity: media_player.roku
entity_remote: remote.roku
```


![Representative ROKU front and reported-state animation captured from the local Home Assistant card fixture; not a physical device recording](../roku-av-state-preview.gif)

[Combined TV-box range guide and actual fixture animation](tv-box-consolidated.md).
