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
