# Video doorbell (`custom:appliance-video-doorbell-card`)

Animated smart video doorbell with ringing LED halo and bell waves, camera snapshot viewport (or animated porch SVG scene), visitor / motion / package detections, last ring time, battery & Wi-Fi tiles, lock/chime/light controls, `extra_tiles`, and `icons`.

## Choose the device

`device`: choose the device (or several) and the card finds the entities by itself: `entity_battery`, `entity_signal`, `entity_camera`, `entity_ring`, `entity_last_ring`, `entity_motion`, `entity_person`, `entity_package`, `entity_charging`, `entity_chime`, `entity_light`. Never filled by itself, because it can switch, open or restart something: `entity_lock`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

## Example configuration

```yaml
type: custom:appliance-video-doorbell-card
name: Front doorbell
entity_camera: camera.front_doorbell
entity_ring: binary_sensor.front_doorbell_ring
entity_last_ring: sensor.front_doorbell_last_ring
entity_motion: binary_sensor.front_doorbell_motion
entity_person: binary_sensor.front_doorbell_person
entity_package: binary_sensor.front_doorbell_package
entity_battery: sensor.front_doorbell_battery
entity_signal: sensor.front_doorbell_wifi_signal
entity_chime: switch.front_doorbell_chime
entity_lock: lock.front_door
entity_light: light.porch_light
entity_night: binary_sensor.front_doorbell_night_vision
ring_duration: 30
```

## Ring doorbells

`model` draws a Ring doorbell, and `finish` gives it the colour of yours. The light ring is unlit at rest, and a blue light runs around it while it rings. Without `model`, the card keeps its own doorbell. Everything else works the same with all of them. The whole range is on [Ring devices](../ring.md).

Doorbells with the same front share one value:

| `model` | Ring doorbell | Power | `finish` (the first one is the default) |
|---|---|---|---|
| `ring` | Battery Doorbell Plus, Battery Doorbell Pro (first generation) | battery | `satin_nickel`, `smooth_black`, `galaxy_black`, `pearl_white`, `night_sky`, `blue_metal`, `blueprint`, `bright_turquoise`, `firecracker_red`, `ivy_leaf`, `gold_metal`, `brushed_silver`, `brushed_bronze`, `brushed_graphite` |
| `ring_battery` | Battery Doorbell (first generation of that name) | battery | `satin_nickel`, `venetian_bronze` |
| `ring_battery_2k` | Battery Doorbell 2K | battery | `speckled_grey`, `speckled_white`, `matte_mocha` |
| `ring_battery_2k_plus` | Battery Doorbell 2K Plus | battery | `nickel_silver`, `polished_night_navy`, `polished_mocha`, `polished_sandstone` |
| `ring_battery_4k_pro` | Battery Doorbell 4K Pro | battery | `deep_silver`, `polished_night_navy`, `polished_mocha`, `polished_sandstone` |
| `ring_wired_2k` | Wired Doorbell 2K | wired | `speckled_grey` |
| `ring_wired_2k_plus` | Wired Doorbell 2K Plus | wired | `nickel_silver`, `polished_night_navy`, `polished_mocha`, `polished_sandstone` |
| `ring_wired_4k_pro` | Wired Doorbell 4K Pro | wired | `deep_silver`, `polished_night_navy`, `polished_mocha`, `polished_sandstone` |
| `ring_elite_4k` | Wired Doorbell 4K Elite | wired | `deep_silver`, `polished_night_navy`, `polished_mocha`, `polished_sandstone` |
| `ring_peephole_2k` | Peephole Cam 2K | battery | `speckled_grey`, `speckled_white`, `matte_mocha` |
| `ring_3` | Video Doorbell 3, Video Doorbell 4 | battery | `satin_nickel`, `venetian_bronze`, `smooth_black`, `galaxy_black`, `pearl_white`, `night_sky`, `blue_metal`, `blueprint`, `bright_turquoise`, `firecracker_red`, `ivy_leaf`, `gold_metal` |
| `ring_3_plus` | Video Doorbell 3 Plus | battery | `satin_nickel`, `venetian_bronze`, `smooth_black`, `galaxy_black`, `pearl_white`, `night_sky`, `blue_metal`, `blueprint`, `bright_turquoise`, `firecracker_red`, `ivy_leaf`, `gold_metal` |
| `ring_2` | Video Doorbell 2 | battery | `satin_nickel`, `venetian_bronze`, `white`, `black` |
| `ring_2nd_gen` | Video Doorbell (2nd generation) | battery | `satin_nickel`, `venetian_bronze` |
| `ring_1st_gen` | Video Doorbell (1st generation) | battery | `satin_nickel`, `venetian_bronze`, `polished_brass`, `antique_brass` |
| `ring_wired` | Video Doorbell Wired | wired | `black`, `galaxy_black`, `mocha_brown`, `white`, `pearl_white`, `night_sky`, `blue_metal`, `blueprint`, `bright_turquoise`, `firecracker_red`, `ivy_leaf`, `gold_metal`, `brushed_gold` |
| `ring_pro` | Video Doorbell Pro (sold as Wired Doorbell Plus in the US) | wired | `satin_nickel`, `black`, `venetian_bronze`, `galaxy_black`, `pearl_white`, `night_sky`, `blue_metal`, `blueprint`, `firecracker_red`, `ivy_leaf` |
| `ring_pro_2` | Video Doorbell Pro 2, later named Wired Doorbell Pro | wired | `satin_nickel`, `smooth_black`, `galaxy_black`, `mocha_brown`, `white`, `pearl_white`, `night_sky`, `blue_metal`, `blueprint`, `firecracker_red`, `ivy_leaf`, `gold_metal` |
| `ring_elite` | Video Doorbell Elite | wired | `satin_nickel`, `black`, `venetian_bronze`, `pearl_white`, `white_bronze_light`, `white_bronze_medium`, `silicon_bronze_light`, `silicon_bronze_brushed` |
| `ring_door_view` | Peephole Cam, named Door View Cam in the UK | battery | `satin_nickel`, `galaxy_black`, `pearl_white`, `silver_metal`, `night_sky`, `blue_metal`, `blueprint`, `ice_blue`, `bright_turquoise`, `ivy_leaf`, `gold_metal`, `brushed_gold`, `mustard`, `firecracker_red`, `light_burgundy`, `cotton_blush`, `neon_purple` |

- The finishes are the ones Ring sells for each doorbell, faceplates included. A `finish` that the chosen doorbell does not have gives its default one, and the editor only lists the right ones.
- Two shades are an assumption, because Ring shows no picture of them: `venetian_bronze` on `ring_2`, `ring_3` and `ring_3_plus` has the colour of the 2nd generation doorbell, and `ring_battery_2k_plus` keeps its chrome camera rim with a polished faceplate.
- The four bronze finishes of `ring_elite` are cast metal plates: larger, flat, and held by two screws you can see. The Elite models sit in the wall, so only their front is drawn.
- Wired models have no battery, so the card draws no battery sign, tile or warning for them, even if `entity_battery` is set. Home Assistant's Ring integration creates a battery sensor for a wired doorbell too, but it is always unknown. Neither integration reports the transformer or the supply voltage. Of the bell in your house, Home Assistant only has the on / off switch (`entity_chime`), and only if a mechanical or digital one is set up in the Ring app.

With Home Assistant's Ring integration:

```yaml
type: custom:appliance-video-doorbell-card
name: Front door
model: ring
finish: night_sky
entity_camera: camera.front_door_live_view
entity_ring: event.front_door_ding
entity_motion: event.front_door_motion
entity_battery: sensor.front_door_battery
ring_duration: 30
```

- **`event` entities** (any brand) work for `entity_ring`, `entity_motion`, `entity_person` and `entity_package`: their state is the time of the last event, so the card rings, or shows the motion, for `ring_duration` seconds after it (default 30). An older event does nothing, so nothing rings after a restart of Home Assistant.
- The **Last ring** tile then reads the time from `entity_ring`: `entity_last_ring` is not needed. The *Last activity* sensor of Ring also moves on motion; if you set it as `entity_last_ring`, it only fills the tile (rename it with `labels: { last_ring: Last activity }`) and never makes the card ring, as long as `entity_ring` is an `event` entity.

### What each state changes on the drawing

Every state of [Home Assistant's Ring integration](https://www.home-assistant.io/integrations/ring/) and of [ring-mqtt](https://github.com/tsightler/ring-mqtt) has its own look. The doorbell itself never moves or changes size.

| Entity | On the drawing |
|---|---|
| `entity_ring` | light ring of the button running |
| `entity_motion` | camera in orange with a wave, in red for a person (`entity_person`, or the `personDetected` attribute of ring-mqtt), also while the button rings |
| `entity_camera` | blue circle round the camera and **LIVE** while it streams, red circle while it records. At rest a Ring model does not say LIVE |
| `entity_live` | live stream switch of ring-mqtt: blue circle and **LIVE**, orange dashes while it starts, red dashes when it failed |
| `entity_chime` | bell, crossed out when off |
| `entity_battery` | battery models only, beside the doorbell: battery, filled to its level: green, orange below 50 %, red and blinking below `battery_low` |
| `entity_signal` | bars: *Wi-Fi signal category* (four levels), or dBm (steps at -75, -65 and -50), or % |
| `entity_volume` | loudspeaker with a level bar, crossed out at 0 |
| `entity_motion_detection` | eye, crossed out when off |
| `entity_motion_warning` | speech bubble, crossed out when off (ring-mqtt) |
| `entity_last_activity` | clock with hands at that time, and a dot: orange motion, blue ring, white anything else |
| `entity_last_recording` | film with the same hands |
| `entity_event_stream` | play sign: green playing, orange starting, red failed (ring-mqtt) |

The coloured ring around the lens (orange, red or blue) is the card's own sign for motion, a person and live view: the real doorbell has no such light. The light ring of the button is real.

An entity that is `unknown` shows its sign with a question mark, an `unavailable` one with a red cross. The gauges only show for the entities you set, on Ring models. Home Assistant's Ring integration never reports that somebody watches or that a recording runs: that needs ring-mqtt. Its *Last recording* and Wi-Fi sensors are off by default.

## Doorbells with `event` entities

`event` entities (any brand) work for `entity_ring`, `entity_motion`, `entity_person` and `entity_package`: their state is the time of the last event, so the card rings, or shows the motion, for `ring_duration` seconds after it (default 30). An older event does nothing, so nothing rings after a restart of Home Assistant. The **Last ring** tile then reads the time from `entity_ring`: `entity_last_ring` is not needed.

## UniFi doorbells

All UniFi devices with a drawing: [UniFi](../unifi.md).

`model` draws a UniFi doorbell, with the `finish` it is sold in or the cover you put on it. Without `model`, the card keeps its own doorbell:

| `model` | UniFi doorbell | Screen | `finish` (the first one is the default) |
|---|---|---|---|
| `unifi_doorbell_lite` | Doorbell Lite | no | `white`, `black` |
| `unifi_g4_doorbell_pro` | G4 Doorbell Pro, G4 Doorbell Pro PoE Kit | yes | `white`, `black`, `cover_white`, `cover_silver`, `cover_brick`, `cover_concrete`, `cover_wood` |
| `unifi_g4_doorbell` | G4 Doorbell | yes | `white`, `cover_black`, `cover_silver`, `cover_brick`, `cover_concrete`, `cover_fabric`, `cover_wood` |
| `unifi_g6_entry` | G6 Entry | no | `dark_grey` |
| `unifi_g6_pro_entry` | G6 Pro Entry | yes | `dark_grey` |

With the [UniFi Protect](https://www.home-assistant.io/integrations/unifiprotect/) integration, everything the doorbell reports changes the drawing. Checked against Home Assistant 2026.12. Which entities you have depends on the doorbell, and some are disabled by default.

The doorbell is drawn straight from the front. Beside it stands a column of small marks, one for each thing you configured, and then the camera picture. The doorbell shows first what the real one shows (its button light, display, infrared LEDs, fingerprint sensor); the marks show the rest.

| Home Assistant | Option | What changes in the picture |
|---|---|---|
| Doorbell event: ring | `entity_ring` | the button lights up blue with waves; its mark lights up |
| NFC event: card scanned | `detections` | the button light turns turquoise, and the NFC sign lights up on the G6 Entry and G6 Pro Entry; card mark |
| Fingerprint event: identified, not identified | `detections` | the button light turns green or red, and so does the fingerprint sensor of the G4 Doorbell Pro; fingerprint mark with a tick or a cross |
| Text on the screen (`text` or `select`): default, leave package at door, do not disturb, own text, picture | `entity_message` | the display: welcome, parcel, no-entry sign, speech bubble with the text, small picture |
| Motion, person, vehicle, animal, object detected; smoke alarm, CO alarm, siren, baby cry, speaking, barking, car alarm, car horn, glass break, audio object detected | `detections` | a ring around the lens in the colour of the detection; its mark lights up in the same colour |
| Events: smart detection (also package, face, number plate, car, pet), sound detection, motion detection, vehicle, package | `detections` | the same, for `ring_duration` seconds |
| `camera`: recording, idle | `entity_camera` or `entity_recording` | red or grey recording mark |
| `camera`: unavailable, unknown | `entity_camera` | a red cross or a yellow question mark on the lens; the LIVE label goes away and the badge says *Unavailable* or *Unknown*, unless something rings or is detected |
| Privacy mode | `entity_privacy` | lens closed; eye struck out |
| Is dark | `entity_night` | infrared LEDs lit; moon instead of sun |
| Infrared mode | `indicators` | LED mark: *Always enable* with rays (and the LEDs lit), automatic with an A, custom with a slider, manual with an arrow, *filter only* with violet bars instead of rays, *Always disable* struck out |
| Status light | `indicators` | the light around the button, lit or dark (Doorbell Lite: its light underneath) |
| Chime type: mechanical, digital, none | `indicators` | full bell, outlined bell with a square wave, struck out |
| Recording mode | `indicators` | red disc (always), clock (schedule), pulse line (detections), A with a dot (adaptive), struck out (never) |
| HDR mode, color night vision, high FPS, person tracking, system sounds, name, date, logo and nerd mode overlays, SSH | `indicators` | a mark each, grey and struck out when off |
| The switch of each detection | `indicators` | a green dot in the corner of the mark of that detection; the mark is grey and struck out when switched off |
| Speaker (`media_player`): idle, playing | `indicators` | loudspeaker, with waves on green while it plays |
| Any of these unavailable or unknown | | red box with a cross, or yellow box with a question mark, at its place |

Nothing moves or changes size with a state: neither the doorbell, nor the marks, nor the card. Marks get a little smaller when there are more than 16. A click on a mark opens its entity. A doorbell without its own screen does not show `entity_message`. The [UniFi Doorbell Display](https://github.com/Coollision/unifi-doorbell-display) community integration works for `entity_message` too.

**Names.** With an NFC card or a fingerprint, UniFi Protect also reports whose it is. The card does not show the name unless you set `show_person_name: true`; it then stands before the state, for instance *Alex · NFC card*. An unknown card or finger has no name. Home Assistant only creates the NFC and fingerprint events for a doorbell that has the reader: the G4 Doorbell Pro has both, the G6 Entry and G6 Pro Entry have an NFC reader and, according to their tech specs, no fingerprint sensor.

```yaml
type: custom:appliance-video-doorbell-card
name: Front door
model: unifi_g4_doorbell_pro
finish: cover_brick
entity_camera: camera.front_door
entity_ring: event.front_door_doorbell
entity_message: select.front_door_doorbell_text
entity_privacy: switch.front_door_privacy_mode
entity_night: binary_sensor.front_door_is_dark
detections:
  - event.front_door_nfc
  - event.front_door_fingerprint
  - event.front_door_package
  - binary_sensor.front_door_person_detected
indicators:
  - switch.front_door_status_light
  - select.front_door_chime_type
```

## UniFi intercoms

All UniFi devices with a drawing: [UniFi](../unifi.md).

| `model` | UniFi intercom |
|---|---|
| `unifi_g3_intercom` | G3 Intercom (UA-G3-Intercom) |
| `unifi_intercom` | Intercom (UA-Intercom) |

Both have the same housing, sold in dark grey only; what differs is the home page on the screen. The card **only shows**: with these two models `entity_lock` is drawn but gives no button, and a press on the drawn doorbell button never runs an action that could open a door (`button_action` accepts `more-info`, `navigate` and `url`). Your own `tap_action`, `hold_action` and `extra_controls` still do what you write in them.

The entities come from several integrations, and most of them belong to the *door*, not to the intercom. Add the ones of the door the intercom stands at. [UniFi Access](https://www.home-assistant.io/integrations/unifi_access/) is part of Home Assistant; `Access (HACS)` is [hass-unifi-access](https://github.com/imhotep/hass-unifi-access), `Advanced` its variant [Access Advanced](https://github.com/Si-Al-Ri/hass-unifi-access-advanced), `Insights` is [UniFi Insights](https://github.com/tinkerologie/ha-unifi-insights), `Directory` is [Advanced UniFi Access Directory](https://github.com/Internerd/ha-advanced-uaccess) and `Family Router` is [UniFi Access Family Router](https://github.com/alfo152/unifi-access-family-router).

| Home Assistant | From | Option | What changes in the picture |
|---|---|---|---|
| Doorbell event: ring | UniFi Access, all others | `entity_ring` | the doorbell button lights up with waves, *Ringing* on the screen |
| Call event: accepted, rejected, missed, cancelled, ended | Directory | `detections` | handset with its own sign and colour on the screen and in its mark |
| Call result event: answered elsewhere, unlocked, rejected, cancelled, timeout, expired, unknown | Family Router | `detections` | the same; *unlocked* reads *Door released* |
| Call active | Family Router | `detections` | *Call in progress* |
| Access event: granted, denied, not completed, entry, exit | UniFi Access, Access (HACS), Advanced, Insights | `detections` | open or closed padlock, arrow in or out; a card lights the NFC sign, a PIN the keypad, a face the lens |
| Lock: locked, unlocking, unlocked, locking, jammed, opening, open | Access (HACS), Advanced, Insights, Family Router | `entity_lock` or `indicators` | padlock or door mark; on the screen too, unless it is locked |
| Door position | UniFi Access, Access (HACS), Advanced | `indicators` | closed or open door |
| Gate or garage door (`cover`) | Access (HACS), Advanced, Insights | `indicators` | gate closed, open, opening, closing |
| Lockdown, evacuation | UniFi Access, Access (HACS), Advanced, Insights | `indicators` | shield or running figure on the screen; struck out when off |
| Lock rule and its end | UniFi Access, Access (HACS), Advanced | `indicators` | padlock with a pin, clock, flash, arrow or calendar; an empty clock when there is no end |
| Ways to open: NFC, Bluetooth button and tap, PIN, wave, QR code, Touch Pass, face; face check level; order of the keypad; learning a card | Advanced | `indicators` | a mark each, struck out when off |
| Rooms, last call, receivers and the switch of each receiver | Directory | `indicators` | number of rooms or receivers; how the last call ended |
| Last access | Advanced | `indicators` | open or closed padlock, arrow in or out |
| Routing problem | Family Router | `indicators` | warning triangle, or signpost with a tick |
| Camera, motion, privacy mode, is dark, recording mode, status light, overlays, speaker | [UniFi Protect](https://www.home-assistant.io/integrations/unifiprotect/), when the intercom is added there | as for the doorbells | as for the doorbells; the bar at the top lights up when it is dark |
| Any of these unavailable or unknown | | | red box with a cross, or yellow box with a question mark, at its place |

Ring, call and access belong together: the newest one counts, so *Door released* or *Call ended* stops the ringing. If one event reports both the ring and the rest of the call (Directory), set it as `entity_ring` only. The name of the person stays hidden unless you set `show_person_name: true`.

```yaml
type: custom:appliance-video-doorbell-card
name: Main entrance
model: unifi_g3_intercom
entity_camera: camera.entrance_intercom
entity_ring: event.main_door_doorbell
entity_lock: lock.main_door
detections:
  - event.main_door_access
indicators:
  - binary_sensor.main_door
  - switch.unifi_access_lockdown
  - switch.unifi_access_evacuation
```

## Gate or door strike on a pulse relay

<p align="center"><img src="../1034-video-doorbell-gate.gif" width="380" alt="Video doorbell opening a gate: round button and Open gate button, with confirmation"></p>

`entity_lock` also takes a `button`, `input_button` or `script` (e.g. an ESPHome relay that opens a gate). The big button then shows **Open** with `mdi:gate-open`, it presses the button (or runs the script) after a confirmation, and the Locked / Unlocked tile is hidden, since such an entity has no lock state.

- `lock_label` / `lock_icon`: text and icon of the big button (e.g. `Open the gate`, `mdi:gate-open`), for any `entity_lock`
- `button_action`: action of the **round doorbell button** on the drawing, apart from the rest of the picture (`tap_action`). `toggle` without an entity acts on `entity_lock` (presses the gate button); `perform-action` runs any action. Without it, a tap on the round button does what a tap on the picture does
- `confirm_unlock` (default true): asks before unlocking or opening, from the big button or the round button (`confirm_unlock: false` to skip it)
- `show_lock: false` hides the lock tile for a real `lock` too

```yaml
type: custom:appliance-video-doorbell-card
entity_camera: camera.tapo_c520ws
entity_person: binary_sensor.tapo_tuin_person_occupancy
entity_lock: button.schuur_poortrelais_poort_openen
lock_label: Open the gate
button_action:
  action: toggle
```

## Ring chimes and intercoms

These have no camera, so the card draws them alone. They work with [Home Assistant's Ring integration](https://www.home-assistant.io/integrations/ring/) and with [ring-mqtt](https://github.com/tsightler/ring-mqtt).

| `model` | Ring product |
|---|---|
| `ring_chime_3` | Chime (3rd Gen) |
| `ring_chime_plus` | Chime Plus |
| `ring_chime_2` | Chime (2nd Gen) |
| `ring_chime_pro` | Chime Pro (2nd Gen) |
| `ring_intercom` | Intercom Audio |
| `ring_intercom_video` | Intercom Video |

```yaml
type: custom:appliance-video-doorbell-card
model: ring_chime_pro
entity_ring: binary_sensor.front_door_ding
entity_volume: number.hall_chime_volume
entity_snooze: switch.hall_chime_snooze
entity_snooze_minutes: number.hall_chime_snooze_minutes
entity_ding_sound: switch.hall_chime_play_ding_sound
entity_motion_sound: switch.hall_chime_play_motion_sound
entity_nightlight: switch.hall_chime_nightlight_enabled
entity_signal: sensor.hall_chime_wireless
```

| State | On the drawing |
|---|---|
| `entity_ring` | light ring blinks, blue waves and glow; the light ring of a chime is blue at rest, that of the intercoms is off. On a chime, set the ding entity of your doorbell |
| `entity_motion` | orange waves |
| `entity_snooze`, `entity_snooze_minutes` | « zzz » beside the chime; stopwatch filled to the snooze time |
| `entity_ding_sound`, `entity_motion_sound` | bell button and walking figure, crossed out when that sound is off |
| `entity_nightlight` | warm light under the chime (Chime Pro; Chime Plus if ring-mqtt gives it that switch) |
| `entity_chime` | the `siren` of a chime in Home Assistant is always unknown: it only tells when the chime is unavailable |
| `entity_lock` (`lock`), `entity_unlock_event` (`event`) | intercoms: a closed door appears below it, it opens and the light ring turns green when it was unlocked |
| `entity_mic_volume`, `entity_voice_volume` | microphone and person with a level bar, crossed out at 0 |
| `entity_volume` | loudspeaker with a level bar, crossed out at 0 |
| `entity_battery` | battery filled to its level: green, orange below 50 %, red and blinking when low |
| `entity_signal` | Wi-Fi bars: category, dBm (steps at -75, -65 and -50) or % |
| `entity_last_activity` | clock with hands at that time |

An entity that is `unknown` shows its sign with a question mark, an `unavailable` one with a red cross, and the device turns grey when its main entity gives nothing. The signs only show for the entities you set. The device never moves or changes size with a state.

The card shows no door and no unlock button until you set `entity_lock` yourself; it then asks for confirmation, as with any lock.

## eufy Security doorbells


These exact model keys render their respective OEM dark/black housings in straight-on front view. The status overlays are dashboard indicators, not a claim that the physical doorbell LED or camera lens behaves this way.

| `model` | Hardware | Camera | Power |
|---|---|---|---|
| `eufy_doorbell_e340` | E340 T8214 (black) | Dual lens, dual-light hardware | Removable battery, optional wiring |
| `eufy_doorbell_s330_battery` | S330 T8213 (black) | Dual lens | Battery, optional wiring |
| `eufy_doorbell_s330_wired` | S330 T8203 (black) | Dual lens, smaller housing | Wired only; no battery field |
| `eufy_doorbell_s220` | S220 T8210 (black) | Single camera | Battery, optional wiring |
| `eufy_doorbell_c31` | C31 T8223 (black) | Single camera | Removable battery, optional wiring |
| `eufy_doorbell_c30` | C30 T8224 (dark housing) | Single camera | Built-in battery |
| `eufy_doorbell_c210` | C210 T8222 (black; discontinued in UK) | Single camera | Built-in battery |
| `eufy_doorbell_2k_wired` | 2K Wired T8200 (black) | Single camera | Wired only; no battery |
| `eufy_doorbell_1080p_wired` | 1080p Wired T8201 (black) | Single camera | Wired only; no battery |
| `eufy_doorbell_slim` | Slim T8220 (black) | Single camera | Built-in battery |
| `eufy_doorbell_s4` | S4 T8215 (dark housing) | Single large panoramic lens | Wired transformer + real backup battery |

Configure `entity_ring` (binary sensor or event), `entity_motion`, `entity_person`, `entity_package`, `entity_camera`, `entity_recording`, `entity_privacy`, `entity_battery`, or the existing optional signals only when actually exposed by your HA integration. Recent ring events animate the doorbell outline and expire after `ring_duration`; motion, person and package indicators are distinct. Package state is **not** inferred from a dual camera, and face identification is not inferred or displayed. A configured live/recording entity or camera state is required for a live/recording overlay. Without an actual snapshot this model family shows its own illustration, not a fictional live view. Unknown and unavailable show different status signs; privacy suppresses snapshot and live/recording indicators. Controls default off for this model family; explicitly configured actions remain available according to the card's existing rules. `animations: false` and reduced-motion stop continuous animation.

These hardware IDs were historically listed by the community [eufy-security-client](https://github.com/bropat/eufy-security-client/blob/master/docs/supported_devices.md) used via the [eufy_security custom integration](https://github.com/fuatakgun/eufy_security). The client repository was archived September 2026; its historical list is not a current guarantee of camera streaming, entity availability, or firmware compatibility. This card simply renders HA entities already available to you. [Source ledger](../video-doorbell-native-category-sources.md) records OEM details and compatibility caveats.


Named Eufy device profiles are explicitly read-only. They strip custom button and illustration actions, extra controls, and lock operation fields. The card never issues service calls to unlock, ring, toggle light/chime, or change recording/privacy; existing generic, Ring and UniFi controls remain unchanged. Only actual mapped ring timestamp/event, motion, person, package, recording and privacy state are rendered. Off camera cannot show a live stream. No assumed camera stream or physical button/LED activity.

[Source and exact model compatibility](../video-doorbell-native-category-sources.md)

![Actual built Eufy doorbell category states](../eufy-video-doorbell-native-category.gif)
