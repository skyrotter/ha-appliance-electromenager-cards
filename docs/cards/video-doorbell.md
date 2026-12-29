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
