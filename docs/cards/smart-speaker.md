# Smart speaker

See [Bluesound PULSE speakers](bluesound-pulse.md) for three 2i models and the FLEX P130 with its three factory finishes.

![Smart speaker cards](../smart-speaker.png)

`custom:appliance-smart-speaker-card`: a smart speaker drawn from a **real product photo or native device drawing**, picked with `model` in the visual editor. 56 models:

| Brand | `model` |
|---|---|
| Amazon Echo | `echo_pop`, `echo_dot` (5th gen with the clock display), `echo_dot_5` (5th gen without clock), `echo_dot_3` (3rd gen, fabric), `echo_plus_2` (Echo Plus, 2nd gen), `echo_flex` (Echo Flex, drawn), `echo_show_5`, `echo_show_8`, `echo_show_10`, `echo_show_11`, `echo_show_15`, `echo_spot` |
| Amazon Fire TV | `fire_tv_cube` (Fire TV Cube, 3rd gen, fabric front, drawn), `fire_tv_cube_2` (2nd gen, glossy black, drawn) |
| Google Nest | `nest_mini`, `nest_audio`, `nest_hub` (7"), `nest_hub_2` (2nd gen), `nest_hub_max` |
| IKEA SYMFONISK | `symfonisk_frame` (picture frame speaker: a reflection sweeps the panel), `symfonisk_lamp` (table lamp: the shade glows warm; with the optional `light` option, the lit tube follows your lamp's `light` entity: on / off and brightness), `symfonisk_bookshelf` (bookshelf speaker: indicator and bass pump) |
| Sonos | `sonos_play_1`, `sonos_play_3`, `sonos_play_5`, `sonos_one`, `sonos_one_sl`, `sonos_era_100`, `sonos_era_300`, `sonos_five`, `sonos_roam`, `sonos_beam` (Beam / Arc), `sonos_sub_mini`, `sonos_sub`; 11 exact [Sonos models and finishes](#sonos-range) below |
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

### Sonos range

The [official Home Assistant Sonos integration](https://www.home-assistant.io/integrations/sonos/) exposes room `media_player` entities. These native SVG models are selected explicitly; the older photo selectors (`sonos_beam`, `sonos_roam`, `sonos_sub`) and default model guessing remain unchanged. Choose the actual model and finish in the editor:

| Sonos model | `model` | Verified `finish` values | Manufacturer reference |
|---|---|---|---|
| Arc | `sonos_arc` | `black`, `white` | [Arc](https://www.sonos.com/en-gb/shop/arc) |
| Arc Ultra | `sonos_arc_ultra` | `black`, `white` | [Arc Ultra](https://www.sonos.com/en-gb/shop/arc-ultra) |
| Beam (Gen 1) | `sonos_beam_gen1` | `black`, `white` | [Original Sonos launch](https://newsroom.sonos.com/254742-meet-sonos-beam-the-world-s-most-versatile-smart-speaker-for-both-tv-and-music/), [Gen 1 photos](https://www.sonos.com/en-nz/shop/beam-b-stock) |
| Beam (Gen 2) | `sonos_beam_gen2` | `black`, `white` | [Beam](https://www.sonos.com/en-gb/shop/beam), [Gen 2 factsheet](https://assets.sonos.com/media-kits/hardware/beam-gen2/beam-gen2factsheet.pdf) |
| Ray | `sonos_ray` | `black`, `white` | [Ray](https://www.sonos.com/en-gb/shop/ray) |
| Move | `sonos_move` | `black`, `white` (Lunar White) | [Move](https://support.sonos.com/en-gb/products/move), [Lunar White design](https://www.sonos.com/en/blog/move-lunar-white) |
| Move 2 | `sonos_move_2` | `black`, `white`, `olive` | [Move 2](https://www.sonos.com/en-gb/shop/move-2) |
| Roam 2 | `sonos_roam_2` | `black`, `white`, `olive`, `sunset`, `wave` | [Roam 2](https://www.sonos.com/en-gb/shop/roam-2) |
| Sub 4 | `sonos_sub_4` | `black`, `white` | [Sub 4](https://www.sonos.com/en-gb/shop/sub-4) |
| Amp | `sonos_amp` | `black` | [Amp](https://www.sonos.com/en-gb/shop/amp) |
| Port | `sonos_port` | `black` | [Port](https://www.sonos.com/en-gb/shop/port) |

All 24 model/finish pairs are based on the manufacturer's device reference images, dimensions and materials. Choose `view: front` for the straight-on front grille/control face; `view: side` or omitted `view` retains the original angled art. Front soundbars and portable speakers do not depict top/rear controls hidden by the viewing angle, Sub 4 shows the central front aperture, Amp shows its actual front controls, and Port shows only the physical neutral status mark. Manufacturer guides: [Amp](https://www.sonos.com/en-us/guides/amp), [Port](https://www.sonos.com/en-us/guides/port) and each product reference above. This setting applies to these exact native Sonos models, not earlier photo selections. The original Beam uses a woven fabric grille (including the lighter grey weave on the white model); Gen 2 has a perforated polycarbonate grille. Colours are illustrative, not colour-calibrated. No reference photos are embedded in these drawings.

The enclosure stays fixed. Animated waves represent the mapped player's reported playback, not measured sound, bass, cone movement or a physical status LED. Playing animates; muted, paused, idle, on, standby, off, loading, unavailable and unknown have distinct status labels/cues and no continuous playback animation. Missing playback cannot be inferred from watts. On Sub 4, use the **bonded room's player**: this is not a separate Sub 4 hardware, bass or power-state readout. All controls use the selected player and its advertised features. Portable Move, Move 2 and Roam 2 optionally show explicitly mapped `battery_level` and `battery_charging`; the Sonos integration's external-power status alone does not establish charging. No explicit charging entity means a plain battery icon, and missing battery readings are not invented.

```yaml
type: custom:appliance-smart-speaker-card
model: sonos_roam_2
finish: wave
view: front
entity: media_player.roam
battery_level: sensor.roam_battery      # optional, actual battery percentage
battery_charging: binary_sensor.roam_charging # optional, only if it reports charging
```

Demo fixtures simulate Home Assistant media-player state and service calls; no physical Sonos hardware or live HA was used. Device configuration and available features depend on the actual integration, firmware and connection. Demo GIF filenames are provisional until an issue/PR number is assigned. All 24 finishes appear in the four dashboard-size captures below (idle, playing, paused, buffering, muted, off, unknown, unavailable).

![Arc, Arc Ultra and Beam Gen 1](../sonos-range-soundbars-i.gif)

![Beam Gen 2, Ray and Move](../sonos-range-soundbars-ii-move.gif)

![Move 2 and Roam 2](../sonos-range-move2-roam2.gif)

![Roam 2, Sub 4, Amp and Port](../sonos-range-roam2-sub4-amp-port.gif)

Straight-on front view demos (the original angled demos remain above). These actual distribution renders use reported mock media state; they do not claim physical speaker LED or measured acoustic activity. The normal and 296px compact gallery covers all 24 exact model/finish combinations; reduced-motion media preference disables the animated rings.

![Front view: Arc, Arc Ultra and Beam Gen 1](../sonos-front-arc-beam-gen1.gif)

![Front view: Beam Gen 2, Ray and Move](../sonos-front-beam-gen2-ray-move.gif)

![Front view: Move 2 and Roam 2](../sonos-front-move2-roam2.gif)

![Front view: Roam 2, Sub 4, Amp and Port](../sonos-front-roam2-sub4-amp-port.gif)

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


### Native Denon Home / HEOS and Yamaha MusicCast models

[Exact fronts, finishes and HA evidence](native-smart-speaker-models.md) accompany the existing Sonos options. The soundbar card remains its own category.

## Bose SoundTouch

![Actual cards rendered with synthetic Home Assistant reports](../bose-soundtouch-reports.gif)

Select a SoundTouch media player manually. Use `finish: black` (default) or `finish: white`. With no view specified the drawing faces forward. Choose `view: side` for a shallow angle. Both views keep the physical display and indicator strip inactive. The playback symbol above the cabinet belongs to the dashboard.

| Model | Key | Black / white Bose SKU | HA installation report |
|---|---|---|---|
| SoundTouch 10 | `bose_soundtouch_10` | 731396-1100 / 731396-1200 | [Core #72456](https://github.com/home-assistant/core/issues/72456) |
| SoundTouch 20 Series III | `bose_soundtouch_20_iii` | 738063-1100 / 738063-1200 | [Core #145099](https://github.com/home-assistant/core/issues/145099) |
| SoundTouch 30 Series III | `bose_soundtouch_30_iii` | 738102-1100 / 738102-1200 | [Core #70101](https://github.com/home-assistant/core/issues/70101) |

[Bose catalogue, printed page 8](https://outofthebox-co.com/wp-content/uploads/2017/10/bose2017.pdf#page=5) shows the three fronts and both finishes. The [Bose systems catalogue, printed pages 37–39](https://www.cepro.com/wp-content/uploads/2019/09/BCS_Catalog_FY19-2.pdf#page=19) supplies the order codes. The SoundTouch 10 drawing uses the former catalogue’s 8.34 × 5.56 inch proportions because the two publications disagree. The 20 and 30 drawings represent Series III specifically. The owner reports identify model families and include limitations with grouping, presets or playback. They do not independently establish every revision. The [SoundTouchPlus API notes](https://github.com/thlucas1/homeassistantcomponent_soundtouchplus/wiki/Services-Provided) identify all three exact devices separately.

Use the [Home Assistant SoundTouch integration](https://www.home-assistant.io/integrations/soundtouch/) for a compatible local device. [Core](https://github.com/home-assistant/core/blob/dev/homeassistant/components/soundtouch/media_player.py) maps both playing and buffering to playing, and stop or standby to off. The card follows that reported state. A playback cue does not establish audible output. A separate buffering cue requires a player that actually reports buffering. Volume is the reported percentage, never measured loudness. Existing controls require the selected player's feature flags. No notification, grouping or preset commands are added. See [Bose’s service changes](https://www.bose.com/soundtouch-end-of-life) for discontinued online features. These choices exclude Bose Music, Smart Soundbar and earlier SoundTouch generations.

### KEF LSX

Use the original LSX stereo pair's [Home Assistant KEF media player](https://www.home-assistant.io/integrations/kef/). The illustration shows one front-facing cabinet. KEF’s [product information sheet, page 3](https://assets.kef.com/product-support/lsx/lsx-product-information-sheet-en.pdf#page=3) shows the 155 × 240 mm front and five finishes. Choose `white` for gloss white, `maroon`, `olive`, `blue` or `black` (default). This profile excludes LSX II, LSX II LT and LS50 Wireless.

```yaml
type: custom:appliance-smart-speaker-card
model: kef_lsx
finish: olive
entity: media_player.living_room_lsx
```

Replace the example entity with the one configured for your LSX. [Home Assistant Core’s KEF update method](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/kef/media_player.py#L198-L222) reports availability, on/off, mute, volume and source. It supplies no playback state. The power icon above the cabinet has a gently pulsing halo when on, a steady amber slash when muted and a grey outline when off. Reduced motion keeps the halo still. Unknown, unavailable, restored, assumed and unsupported reports leave a dimmed, slashed icon. The cue represents dashboard status only. The cone and indicator stay fixed. Existing feature-gated controls are unchanged.

Chromium previews use synthetic Home Assistant states, from left to right, on, muted, off, unavailable and on.

![Five original LSX finishes at 320 pixels](../kef-lsx-320.png)
![Five original LSX finishes in 160-pixel split cards](../kef-lsx-160.png)

### KEF LS50 Wireless

Select the original LS50 Wireless pair's [KEF media player](https://www.home-assistant.io/integrations/kef/) configured with type `LS50`. This front view shows one 200 × 300 mm cabinet. KEF's [archived information sheet](https://assets.kef.com/archive/ls50_wireless/ls50_wireless_infosheet.pdf) shows the curved front and three Uni-Q driver colour combinations on page 1 and the dimensions on page 2.

| Cabinet and driver | `finish` |
|---|---|
| Titanium Grey / Red (default) | `titanium_red` |
| Gloss Black / Blue | `gloss_black_blue` |
| Gloss White / Copper | `gloss_white_copper` |

```yaml
type: custom:appliance-smart-speaker-card
entity: media_player.living_room_ls50
model: kef_ls50_wireless
finish: gloss_black_blue
```

Replace the example entity with your own. [Home Assistant Core](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/kef/media_player.py#L198-L222) reports power, availability, volume, mute and source. A dashboard halo pulses above the cabinet when powered on and stays still with reduced motion. Explicit mute shows a steady amber slash. Off is grey. Unknown, unavailable, restored, assumed and unsupported states show a dimmed slash. There is no playback or physical indicator inference. Controls continue to follow the media player's advertised features. Older units have [network wake restrictions](https://www.home-assistant.io/integrations/kef/). The passive LS50, Wireless II and special editions are outside this profile.

Chromium captures with synthetic reports show power, mute, off and unavailability. The cone stays fixed.

![Power and mute transitions](../kef-ls50-states.gif)

[320 px cards](../kef-ls50-320.png) · [160 px split cards](../kef-ls50-160.png)
