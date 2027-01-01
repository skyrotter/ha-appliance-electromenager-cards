# Smart speaker

![Smart speaker cards](../smart-speaker.png)

`custom:appliance-smart-speaker-card`: a smart speaker drawn from a **real product photo**, picked with `model` in the visual editor. 45 models:

| Brand | `model` |
|---|---|
| Amazon Echo | `echo_pop`, `echo_dot` (5th gen with the clock display), `echo_dot_5` (5th gen without clock), `echo_dot_3` (3rd gen, fabric), `echo_plus_2` (Echo Plus, 2nd gen), `echo_flex` (Echo Flex, drawn), `echo_show_5`, `echo_show_8`, `echo_show_10`, `echo_show_11`, `echo_show_15`, `echo_spot` |
| Amazon Fire TV | `fire_tv_cube` (Fire TV Cube, 3rd gen, fabric front, drawn), `fire_tv_cube_2` (2nd gen, glossy black, drawn) |
| Google Nest | `nest_mini`, `nest_audio`, `nest_hub` (7"), `nest_hub_2` (2nd gen), `nest_hub_max` |
| IKEA SYMFONISK | `symfonisk_frame` (picture frame speaker: a reflection sweeps the panel), `symfonisk_lamp` (table lamp: the shade glows warm; with the optional `light` option, the lit tube follows your lamp's `light` entity: on / off and brightness), `symfonisk_bookshelf` (bookshelf speaker: indicator and bass pump) |
| Sonos | `sonos_play_1`, `sonos_play_3`, `sonos_play_5`, `sonos_one`, `sonos_one_sl`, `sonos_era_100`, `sonos_era_300`, `sonos_five`, `sonos_roam`, `sonos_beam` (Beam / Arc), `sonos_sub_mini`, `sonos_sub` |
| Devialet | `devialet_phantom` (1st gen), `devialet_phantom_reactor`, `devialet_phantom_i`, `devialet_phantom_ii`, `devialet_phantom_ultimate`: `finish` `white` (default) or `black` |
| Samsung | `samsung_hw_q800c` (HW-Q800C soundbar with its wireless subwoofer, photo), `samsung_hw_q800c_svg` (same, drawing): the subwoofer pumps with the bass, the front speakers pulse, the small display shows an equaliser and waves rise towards the ceiling (Atmos) |
| Google | `nest_mini`: `finish` `chalk` (default), `charcoal`, `coral` or `sky` |
| Apple | `homepod` (2nd gen): `finish` `midnight` (default) or `white`; `homepod_mini` (mini 2): `white` (default), `pink`, `green`, `blue`, `midnight` or `yellow` |
| Ubiquiti UniFi | `unifi_poweramp` (PowerAmp), `unifi_audio_port` (Audio Port), drawn: `finish` `white` (default) or `black`. See [UniFi Play](#unifi-play) |

![Amazon Fire TV Cube, 3rd and 2nd gen, playing](../977-fire-tv-cube.gif)

![Samsung HW-Q800C soundbar, photo and SVG versions](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/soundbar-samsung-hw-q800c.gif)

Without `model`, the card guesses from the entity id: `fire_tv_cube` → Fire TV Cube, `sonos` → Sonos One, `homepod` → HomePod (or HomePod mini), `devialet` / `phantom` → Phantom II, `nest` / `google` → Nest Mini, otherwise Echo Dot. `style` is accepted as an alias of `model`.

States and animations:
- **Playing**: sound waves come out of the speaker, faster and brighter as the volume goes up. Echo Pop / Dot: the blue light ring breathes; Echo Flex / Fire TV Cube: the light bar at the top breathes. Echo Show, Echo Spot and Nest Hub: a light sweep, a glow and an equalizer on the screen. Nest Mini / Audio: the 4 white dots light up in a wave. Sonos: the speaker pumps with the bass (more on the subs), the white status light breathes. Devialet Phantom: the speaker pumps with the bass. HomePod: the Siri glow on top swirls and breathes.
- **Muted**: no waves, dimmed lights; the mute button is lit and the volume tile is highlighted.
- **Paused / idle**: dimmed, no waves.
- **Standby / off / unavailable**: greyed out, black screen.

The card reads a **`media_player`** entity (Alexa Media Player, Google Cast, Sonos…): state, `volume_level`, `is_volume_muted`, `app_name` (or `source`), `media_artist` and `media_title`. Without a media player, a smart plug (`power`) works too: playing above `threshold` (**3 W**), idle above `standby_threshold` (**0.5 W**).

`device`: choose the device (or several) and the card finds the entities by itself: `power`, `energy`, `cost`, `entity`. Never filled by itself, because it can switch, open or restart something: `switch`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

```yaml
type: custom:appliance-smart-speaker-card
entity: media_player.living_room_speaker
model: nest_audio
power: sensor.speaker_plug_power     # optional
energy: sensor.speaker_plug_energy   # optional
```

| Option | Description |
|---|---|
| `entity` | The `media_player`: state, volume, mute, source app, artist and title. |
| `model` | The speaker photo (see the table above). |
| `finish` | Colour of the Google Nest Mini, Devialet and HomePod models (see the table above). |
| `show_controls` | Buttons: power, volume −, play/pause, volume +, mute. On by default; only the features the entity supports are shown. |
| `show_volume_slider` | Volume slider above the buttons (sends `volume_set` when released), shown when the entity supports setting the volume. On by default. |
| `buttons` | Which buttons to show, in this order: `power`, `vol_down`, `play_pause`, `vol_up`, `mute`, `prev_track`, `next_track`. Default: `power`, `vol_down`, `play_pause`, `vol_up`, `mute`. In the visual editor, drag to reorder. |
| `show_media` | The "artist · title" line under the state. On by default. |
| `volume_step` | Volume − / + step, from 0 to 1. Default 0.05 (5 %); also the slider step (minimum 1 %). |
| `threshold` / `standby_threshold` | Plug only: playing / idle above these powers (W). |
| `show_power` / `show_energy` / `show_cost` / `show_toggle` | Checkboxes in the visual editor (on by default; unchecked on newly created smart speaker cards). |

### UniFi Play

The PowerAmp and the Audio Port reach Home Assistant through the community integration [ha-unifiplay](https://github.com/willbeeching/ha-unifiplay). Above the device, the round screen of the PowerAmp is drawn larger (the Audio Port has no screen: a plain ring there). The ring is the volume; its middle shows an equaliser when playing, else a symbol for paused, idle, muted, off, unavailable or unknown. The integration reports `off` when the console has lost the device.

| Option | Shown as |
|---|---|
| `connectivity` | off: red light and cross |
| `announcing`, `in_zone`, `zone_broadcast`, `admin_lock` | four marks beside the volume ring: announcement, zone, wired source sent to the zone, lock (on = unlocked) |
| `upgrade_status` | green arrow (waiting), white and blue light (installing), red mark (failed). The integration passes on the text of the device, which is not documented: the card looks for these words in it |
| `led_brightness`, `led_color` | brightness (0 = off) and colour of the light |
| `restart_button` | restarting, for ten minutes after it was pressed |

```yaml
type: custom:appliance-smart-speaker-card
model: unifi_poweramp
finish: black
entity: media_player.terrace_amp
connectivity: binary_sensor.terrace_amp_connectivity
announcing: binary_sensor.terrace_amp_announcing
led_brightness: number.terrace_amp_led_brightness
led_color: text.terrace_amp_led_color
```

Tiles: volume (%), source app, then power, energy and cost.

Common options (`energy`, `cost`, `energy_period`, `price_per_kwh`, `display`, `tap_action`, `hold_action`, `labels`…): see [configuration.md](../configuration.md).

Product photos belong to their respective brands (Amazon, Google, Sonos, Devialet, Apple); they are only used to illustrate the device in the card.

[Denon Home and Yamaha MusicCast straight-on model drawings](denon-yamaha-speakers.md).
