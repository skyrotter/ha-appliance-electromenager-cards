# Video doorbell (`custom:appliance-video-doorbell-card`)

Animated smart video doorbell with ringing LED halo and bell waves, camera snapshot viewport (or animated porch SVG scene), visitor / motion / package detections, last ring time, battery & Wi-Fi tiles, lock/chime/light controls, `extra_tiles`, and `icons`.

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
