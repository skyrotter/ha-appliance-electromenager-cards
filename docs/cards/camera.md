# Camera and NVR

`custom:appliance-camera-card` and `custom:appliance-nvr-card`

<p align="center"><img src="../camera-nvr.png" width="640" alt="Camera cards (dome, bullet, turret) with detections, and NVR cards"></p>

## Camera

A cut-out photo of the camera (models `dome`, `bullet`, `turret`, `blink_mini2` (Blink Mini 2), `blink_outdoor4` (Blink Outdoor 4), or **your own picture** in `image`) in a viewfinder frame with a blinking REC dot. A detection lights a halo and waves in the colour of its type (motion orange, person red, animal purple, vehicle blue) and shows a chip on the picture. Night mode turns the scene dark blue with a moon. **A click on the camera opens the live video** (the more-info dialog of `entity_camera`); `tap_action` / `hold_action` can replace it.

`device`: choose the device (or several) and the card finds the entities by itself: `entity_camera`, `entity_motion`, `entity_person`, `entity_animal`, `entity_vehicle`, `entity_connected`, `entity_sd`, `entity_night` (camera); `entity_power`, `entity_energy`, `entity_disk_problem`, `entity_disk_used`, `entity_archive_start`, `entity_uptime`, `entity_cpu` (nvr). What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

| Option | What it does |
|---|---|
| `model` | `dome` (default), `bullet`, `turret`, `blink_mini2`, `blink_outdoor4`, a [UniFi Protect camera](#unifi-protect-cameras) or a [Ring camera](#ring-cameras) |
| `view` | `front` or `side`, for the UniFi cameras that are drawn both ways: the bullets, AI Pro, G5 Pro, G4 Pro, G3 Pro, AI LPR and AI DSLR (default `side`) and the PTZ cameras (default `front`) |
| `image` | your own picture (cut-out PNG / WebP / SVG), replaces the model |
| `entity_camera` | the `camera.*` entity: video on click, and used to tell if the camera is offline |
| `entity_motion`, `entity_person`, `entity_animal`, `entity_vehicle` | detections (`binary_sensor`, on = detected). Priority: person > animal > vehicle > motion |
| `detections` | list of other detections: `binary_sensor` or `event` entities. The card finds out by itself what each one detects, see [Every state](#every-state). An event counts for 30 seconds |
| `entity_privacy` | privacy mode (`switch`): the lens closes, **Privacy** badge, no REC |
| `indicators` | list of settings (`switch`, `select`, `binary_sensor`, `sensor`, `media_player`) shown as small icons under the picture, and with UniFi models also in the picture itself: lit = on, struck out = off, dashed = unavailable. A click opens the entity |
| `entity_recording` | recording state (`binary_sensor`, on = recording, or the `camera` entity itself when it reports `recording`): the **REC** dot only shows while it records (without it, the dot always blinks) and a **Recording** tile appears |
| `entity_connected` | `binary_sensor` on = connected: off shows the camera as **offline** |
| `entity_video_loss`, `entity_blinded` | `binary_sensor` (on = problem): red alert badge and outline, **Video lost** or **Camera blinded** |
| `entity_bitrate` | bitrate (tile, in the unit of the sensor, `kbps` by default) |
| `entity_sd` | free space of the SD card (red below `sd_low`, 10 %, when in %) |
| `entity_night` | night / day switch (`switch`, `input_boolean`, `binary_sensor`, `select`): **on = night**. A click on its tile toggles a `switch` |
| `entity_ptz` | UniFi PTZ cameras only: the head turns while this entity says so (`binary_sensor`, `select`, `sensor`, `switch`). It stays still on `off`, `stop`, `stopped`, `idle`, `none` or `home` |
| `show_motion`, `show_person`, `show_animal`, `show_vehicle`, `show_recording`, `show_bitrate`, `show_sd`, `show_night`, `show_status`, `compact`, `animations`, `labels`, `language`, `illustration_size`, `transparent`, `tap_action`, `hold_action` | With `compact` and a UniFi model, the motion, person, animal, vehicle, recording and night tiles are left out: the drawing shows them |

```yaml
type: custom:appliance-camera-card
name: Garden
model: bullet
entity_camera: camera.garden
entity_motion: binary_sensor.garden_motion
entity_person: binary_sensor.garden_person
entity_animal: binary_sensor.garden_animal
entity_vehicle: binary_sensor.garden_vehicle
entity_sd: sensor.garden_sd_free
entity_night: switch.garden_ir
```

### Tapo and Reolink

These [15 white front views](../camera-reported-fronts.md) use explicit entity mapping. Choose the model and an existing camera entity in the editor. Reolink can also display the same camera’s motion binary sensor. These profiles have no video, device discovery, custom image, tap actions or camera controls.

### UniFi Protect cameras

All UniFi devices with a drawing: [UniFi](../unifi.md).

![UniFi Protect cameras](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/unifi-cameras.webp)

These models are animated drawings, not photos. Each one comes in the colours it is sold in: the plain name is white, `_black` is black. The AI LPR, AI DSLR, AI Bullet and G4 PTZ are only sold in black, under their plain name.

| Camera | White | Black |
|---|---|---|
| G6 Turret | `unifi_g6_turret` | `unifi_g6_turret_black` |
| G6 Dome | `unifi_g6_dome` | `unifi_g6_dome_black` |
| G6 Bullet | `unifi_g6_bullet` | `unifi_g6_bullet_black` |
| G6 PTZ | `unifi_g6_ptz` | `unifi_g6_ptz_black` |
| G6 Pro Bullet | `unifi_g6_pro_bullet` | `unifi_g6_pro_bullet_black` |
| G5 Dome Ultra | `unifi_g5_dome_ultra` | `unifi_g5_dome_ultra_black` |
| G6 Pro Turret | `unifi_g6_pro_turret` | `unifi_g6_pro_turret_black` |
| G6 Edge Turret | `unifi_g6_edge_turret` |  |
| G6 Pro Dome | `unifi_g6_pro_dome` | `unifi_g6_pro_dome_black` |
| G6 Edge Dome | `unifi_g6_edge_dome` |  |
| G6 Edge Bullet | `unifi_g6_edge_bullet` |  |
| G6 Mini Dome | `unifi_g6_mini_dome` | `unifi_g6_mini_dome_black` |
| G6 Pro 360 | `unifi_g6_pro_360` | `unifi_g6_pro_360_black` |
| G6 180 | `unifi_g6_180` | `unifi_g6_180_black` |
| G6 Instant | `unifi_g6_instant` |  |
| AI Multi Sensor 4 | `unifi_ai_multi_sensor_4` | `unifi_ai_multi_sensor_4_black` |
| AI Multi Sensor 2 | `unifi_ai_multi_sensor_2` |  |
| AI Turret | `unifi_ai_turret` | `unifi_ai_turret_black` |
| AI Dome | `unifi_ai_dome` | `unifi_ai_dome_black` |
| AI Pro | `unifi_ai_pro` | `unifi_ai_pro_black` |
| AI LPR |  | `unifi_ai_lpr` |
| AI DSLR |  | `unifi_ai_dslr` |
| AI Bullet |  | `unifi_ai_bullet` |
| AI Theta | `unifi_ai_theta` |  |
| AI Theta Pro | `unifi_ai_theta_pro` |  |
| AI PTZ Industrial | `unifi_ai_ptz` | `unifi_ai_ptz_black` |
| AI PTZ Precision | `unifi_ai_ptz_precision` | `unifi_ai_ptz_precision_black` |
| G5 Turret Ultra | `unifi_g5_turret_ultra` | `unifi_g5_turret_ultra_black` |
| G5 Dome | `unifi_g5_dome` |  |
| G5 Pro | `unifi_g5_pro` |  |
| G5 Bullet | `unifi_g5_bullet` |  |
| G5 Flex | `unifi_g5_flex` |  |
| G5 PTZ | `unifi_g5_ptz` | `unifi_g5_ptz_black` |
| G4 PTZ |  | `unifi_g4_ptz` |
| G4 Instant | `unifi_g4_instant` |  |
| G4 Dome | `unifi_g4_dome` |  |
| G4 Pro | `unifi_g4_pro` |  |
| G4 Bullet | `unifi_g4_bullet` |  |
| AI 360 | `unifi_ai_360` | `unifi_ai_360_black` |
| G3 Pro | `unifi_g3_pro` |  |
| G3 Bullet | `unifi_g3_bullet` |  |
| G3 Dome | `unifi_g3_dome` |  |
| G3 Micro | `unifi_g3_micro` |  |
| G3 Flex | `unifi_g3_flex` |  |
| G3 Instant | `unifi_g3_instant` |  |

- **Night**: the infrared LEDs glow red behind the glass.
- **Detection**: the lens takes the colour of what was detected.
- **Offline**: the camera turns grey. The light ring, on the models that have one, is blue while the camera is online. It goes out when the camera is offline, when the video is lost or when its status light is switched off.
- **Blinded**: a white glare covers the glass.
- **Privacy**: every lens closes.
- **PTZ**: the head only turns while `entity_ptz` is active. With the [UniFi Protect](https://www.home-assistant.io/integrations/unifiprotect/) integration, use the *PTZ patrol* select: the head turns while a patrol runs. Do not use the *Person tracking* switch, which stays on even when the camera is still.

```yaml
type: custom:appliance-camera-card
name: Driveway
model: unifi_g6_ptz_black
entity_camera: camera.driveway
entity_person: binary_sensor.driveway_person_detected
entity_vehicle: binary_sensor.driveway_vehicle_detected
entity_night: binary_sensor.driveway_is_dark
entity_ptz: select.driveway_ptz_patrol

### Ring cameras

Drawn cameras, with `finish` for the colour. Cameras with the same front share one value. The whole range is on [Ring devices](../ring.md).

`view` is `front` (default) or `side`. The side view exists for `ring_outdoor_2k`, `ring_outdoor_4k_plus`, `ring_outdoor_plus`, `ring_outdoor_4k_pro`, `ring_stick_up`, `ring_stick_up_pro`, `ring_stick_up_1`, the `ring_spotlight_…` and the `ring_floodlight_…` models (on the wall mount), `ring_stick_up_2` (on its stand), `ring_pan_tilt` and `ring_pan_tilt_2k`; the other models have the front only. The privacy cover of `ring_indoor` and `ring_pan_tilt` is drawn open and never moves, nor does the motor of the pan-tilt cameras: neither Ring integration reports them. The side view of the Floodlight Cams is an estimate: Ring gives the depth but no straight picture of the side. So are the height of the Floodlight Cam 4K Plus, and the wall mount and the place of the status light of `ring_stick_up_1`. The Elite Cams and the Dome Cam 4K are drawn as you see them standing in front of them: the 270 with its corner mount, the 360 and the dome hanging from the ceiling. That the light ring of the dome flashes with the siren is an estimate.

| `model` | Camera | `finish` (first = default) |
|---|---|---|
| `ring_outdoor_2k` | Outdoor Cam 2K | `white`, `black` |
| `ring_outdoor_4k_plus` | Outdoor Cam 4K Plus | `white`, `black` |
| `ring_outdoor_plus` | Outdoor Cam Plus | `white`, `black` |
| `ring_outdoor_4k_pro` | Outdoor Cam 4K Pro | `white`, `black` |
| `ring_stick_up` | Stick Up Cam (3rd Gen) / Outdoor Cam | `white`, `black` |
| `ring_stick_up_pro` | Stick Up Cam Pro | `white`, `black` |
| `ring_stick_up_2` | Stick Up Cam (2nd Gen) / Wired / Elite | `white`, `black` |
| `ring_stick_up_1` | Stick Up Cam (1st Gen) | `black` |
| `ring_indoor` | Indoor Cam (2nd Gen) | `white`, `black`, `starlight`, `blush`, `charcoal` |
| `ring_indoor_2k` | Indoor Cam 2K / Plus | `white`, `black` |
| `ring_indoor_4k` | Indoor Cam 4K | `white`, `black` |
| `ring_indoor_1` | Indoor Cam (1st Gen) | `white`, `black` |
| `ring_pan_tilt` | Pan-Tilt Indoor Cam | `white`, `black`, `starlight`, `blush`, `charcoal` |
| `ring_pan_tilt_2k` | Pan-Tilt Indoor Cam 2K | `white`, `black` |
| `ring_spotlight_plus` | Spotlight Cam Plus | `white`, `black` |
| `ring_spotlight_pro` | Spotlight Cam Pro | `white`, `black` |
| `ring_spotlight_2k` | Spotlight Cam 2K | `white`, `black` |
| `ring_spotlight_4k_plus` | Spotlight Cam 4K Plus | `white`, `black` |
| `ring_spotlight_4k_pro` | Spotlight Cam 4K Pro (wired, no battery) | `white`, `black` |
| `ring_spotlight_1` | Spotlight Cam (1st Gen) | `white`, `black` |
| `ring_floodlight_2k` | Floodlight Cam 2K | `white`, `black` |
| `ring_floodlight_4k_plus` | Floodlight Cam 4K Plus | `white`, `black` |
| `ring_floodlight_4k_pro` | Floodlight Cam 4K Pro | `white`, `black` |
| `ring_floodlight_pro` | Floodlight Cam Wired Pro | `white`, `black` |
| `ring_floodlight_plus` | Floodlight Cam Wired Plus | `white`, `black` |
| `ring_floodlight_1` | Floodlight Cam (1st Gen) | `white`, `black` |
| `ring_elite_140` | Elite 140 | `white` |
| `ring_elite_180` | Elite 180 | `white` |
| `ring_elite_270` | Elite 270 | `white` |
| `ring_dome_4k` | Dome Cam 4K | `white` |
| `ring_elite_360` | Elite 360 | `white` |

Every state of [Home Assistant's Ring integration](https://www.home-assistant.io/integrations/ring/) and of [ring-mqtt](https://github.com/tsightler/ring-mqtt) has its own look. The camera itself never moves or changes size.

| Entity | On the drawing |
|---|---|
| `entity_motion` | lens and halo in orange (an `event` entity counts for 30 s), in red for a person |
| `entity_light` | the lamps light up and glow, on or off: neither Ring integration reports a brightness. A click on its tile switches the light |
| `entity_siren` | sound waves and a red halo; the lens still shows a detection. On most Spotlight Cams and Floodlight Cams, `ring_stick_up_2`, `ring_stick_up_pro`, the Elite Cams and `ring_dome_4k` the status light flashes too, as on the real one: red, or red and blue in turn |
| `entity_camera` | blue circle round the lens (each lens of an Elite Cam) and **LIVE** while it streams, red circle and **REC** while it records |
| `entity_live` | live stream switch of ring-mqtt: the same, orange dashes while it starts, red dashes when it failed |
| `entity_battery` | at the side of the picture: battery, filled to its level: green, orange below 50 %, red and blinking below `battery_low`. `ring_outdoor_4k_pro`, `ring_indoor`, `ring_indoor_1`, `ring_indoor_2k`, `ring_indoor_4k`, `ring_pan_tilt`, `ring_pan_tilt_2k`, `ring_spotlight_4k_pro`, the `ring_floodlight_…` and `ring_elite_…` models and `ring_dome_4k` have no battery: this entity is ignored. On a wired Spotlight Cam of another model, and on a Stick Up Cam Wired or Elite, leave the option out |
| `entity_charging` | a bolt on the battery. Neither Ring integration reports charging or a solar panel: use a sensor of your own |
| `entity_signal` | bars: *Wi-Fi signal category* (four levels), or dBm (steps at -75, -65 and -50), or % |
| `entity_volume` | loudspeaker with a level bar, crossed out at 0 |
| `entity_motion_detection` | eye, crossed out when off |
| `entity_motion_warning` | speech bubble, crossed out when off (ring-mqtt) |
| `entity_last_activity` | clock with hands at that time, and a dot: orange motion, blue ring, white anything else |
| `entity_last_recording` | film with the same hands |
| `entity_event_stream` | play sign: green playing, orange starting, red failed (ring-mqtt) |

An entity that is `unknown` shows its sign with a question mark, an `unavailable` one with a red cross; the camera turns grey when nothing answers. These gauges work with the other models too. Home Assistant's Ring integration never reports that somebody watches or that a recording runs: that needs ring-mqtt. Its *Last recording* and Wi-Fi sensors are off by default. Options of the tiles: `show_light`, `show_siren`, `show_motion_detection`, `show_motion_warning`, `show_battery`, `show_signal`, `show_volume`, `show_last_activity`, `show_last_recording`.

```yaml
type: custom:appliance-camera-card
name: Drive
model: ring_floodlight_pro
finish: black
entity_camera: camera.drive_live_view
entity_motion: event.drive_motion
entity_light: light.drive_light
entity_siren: siren.drive_siren
entity_motion_detection: switch.drive_motion_detection
entity_battery: sensor.drive_battery
entity_volume: number.drive_volume
entity_last_activity: sensor.drive_last_activity
```

#### Every state

With the [UniFi Protect](https://www.home-assistant.io/integrations/unifiprotect/) integration the card can show everything a camera reports. Checked against Home Assistant 2026.12. Which entities you have depends on the camera, and some are disabled by default.

| Home Assistant | Option | What changes in the picture |
|---|---|---|
| `camera`: recording, idle | `entity_recording` | red **REC** lamp, or no lamp |
| `camera`: unavailable, unknown | `entity_camera` | dark camera behind a crossed screen, or a question mark over it |
| Motion, person, vehicle, animal, object detected | `detections` | a drawn figure of what was seen, its colour in the lens and in the frame, rings |
| Smoke alarm, CO alarm, siren, baby cry, speaking, barking, car alarm, car horn, glass break, audio object detected | `detections` | the same with its own figure and dotted rings, faster for the alarms |
| Events: smart detection (person, vehicle, animal, package, face, number plate, car, pet), sound detection, motion detection, vehicle, package | `detections` | the same figure, for 30 seconds |
| Privacy mode | `entity_privacy` | every lens closed |
| Is dark | `entity_night` | night sky and moon, infrared LEDs lit |
| Infrared mode | `indicators` | ring around the lens: red with the LEDs, violet for *filter only*, short dashes for automatic, long dashes for custom, fine teeth for manual, thick and glowing for *Always enable*, grey for *Always disable* |
| Status light | `indicators` | the light ring or the small light of the camera, and a lamp at the top |
| Recording mode | `indicators` | the bar at the bottom: full, in blocks (schedule), in short peaks (detections), thin with thick parts (adaptive), empty (never) |
| HDR mode | `indicators` | sun: full, hollow (auto), struck out |
| Lens type | `indicators` | shape of the lens at the top |
| Color night vision, high FPS, person tracking, system sounds, name, date, logo and nerd mode overlays, SSH | `indicators` | a mark at the edge of the picture, white or struck out |
| The switch of each detection (motion, person, vehicle...) | `indicators` | its coloured arc in the ring behind the camera; thin and grey when switched off |
| Speaker (`media_player`): idle, playing | `indicators` | loudspeaker, with waves while it plays |
| PTZ patrol | `entity_ptz` | the head turns, with as many dots as the place of the patrol in the list |
| Any of these unavailable or unknown | | dashed box with a cross, or yellow dotted box with a question mark, at its place in the picture |

The camera itself never moves, grows or changes its outline: only the lights, the lens, the marks and, on a PTZ, the head change.

Several detections at once: the most urgent one gives the colour and the text, the others are shown as icons beside it. Measurements (storage used, write rate, voltage, uptime, link speed, Wi-Fi signal, microphone level, zoom level) go in [`extra_tiles`](../configuration.md), and what you want to change from the card in `extra_controls`.

```yaml
type: custom:appliance-camera-card
name: Porch
model: unifi_g6_pro_turret
entity_camera: camera.porch
entity_recording: camera.porch
entity_night: binary_sensor.porch_is_dark
entity_privacy: switch.porch_privacy_mode
detections:
  - binary_sensor.porch_motion
  - binary_sensor.porch_person_detected
  - binary_sensor.porch_smoke_alarm_detected
  - event.porch_smart_detection
  - event.porch_package
indicators:
  - switch.porch_status_light
  - select.porch_recording_mode
  - select.porch_infrared_mode
```

## NVR

<p align="center"><img src="../nvr-xiongmai.png" width="720" alt="Xiongmai NVR: idle, motion with recording, disk problem"></p>

The NVR recorder photo with its **PWR (green) and HDD (red) LEDs animated** (the HDD LED blinks faster when the CPU works). The card turns red when the disk is almost full, orange on a high CPU load. The [UniFi Protect recorders](#unifi-protect-recorders) are drawn, with every disk in its own bay.

| Option | What it does |
|---|---|
| `model` | `default` (generic recorder) or `xiongmai`: cut-out photo of a **Xiongmai (XMEye) NVR** such as the NBD8008R-PL, with its **Power** (green), **Alarm** (orange) and **Rec** (red) LEDs lit according to the state, or one of the [UniFi Protect recorders](#unifi-protect-recorders) |
| `entity` | status of the NVR (`binary_sensor`, `switch`…): off greys the picture |
| `entity_recording` | recording state (`binary_sensor`, on = recording): lights the **Rec** LED of the Xiongmai model (without it, the LED is on while the NVR runs) |
| `entity_motion` | motion / alarm input (`binary_sensor`): **Alarm** LED, orange halo and **Motion** badge |
| `entity_disk_problem` | `binary_sensor` on = disk problem: red badge and outline, **Alarm** LED |
| `disks` | UniFi models: the disk entities (`binary_sensor`, on = problem). The number at the end of the name is the bay; without a number they fill the bays in order |
| `entity_memory_used`, `entity_temperature`, `entity_capacity` | used memory (%), processor temperature, recording time left (a duration): a tile each, and a mark in the picture of the UniFi models |
| `indicators` | UniFi models: the other entities of the recorder, each with its mark in the picture |
| `entity_channels_online`, `entity_recording_channels` | number of channels online / recording (tiles) |
| `entity_bitrate` | total bitrate (tile, `kbps` by default) |
| `entity_disk_used` | used disk space (tile, in the unit of the sensor) |
| `entity_archive_start`, `entity_archive_end` | dates (timestamp sensors): the **Archive** tile shows the duration in days, from the start to the end (or to now without `entity_archive_end`) |
| `entity_memory_free` | free memory (%) |
| `entity_disk_free` | free disk space (%). Alert at or below `disk_low` (10 %) |
| `entity_power`, `entity_energy` | power (W, kW) and energy (kWh) |
| `entity_uptime` | uptime: a duration (s / min / h / d) or the last boot date, shown as `3 d 4 h` |
| `entity_cpu` | CPU load (%). High from `cpu_high` (85 %) |
| `image`, `show_channels`, `show_rec_channels`, `show_bitrate`, `show_disk_used`, `show_archive`, `show_memory`, `show_disk`, `show_power`, `show_energy`, `show_uptime`, `show_cpu`, `show_temperature`, `show_capacity`, `show_status`, `compact`, `animations`, `labels`, `language`, `illustration_size`, `transparent`, `tap_action`, `hold_action` | |

```yaml
type: custom:appliance-nvr-card
name: NVR
entity_memory_free: sensor.nvr_memory_free
entity_disk_free: sensor.nvr_disk_free
entity_power: sensor.nvr_power
entity_energy: sensor.nvr_energy
entity_uptime: sensor.nvr_uptime
entity_cpu: sensor.nvr_cpu
```

### UniFi Protect recorders

All UniFi devices with a drawing: [UniFi](../unifi.md).

![UniFi Protect recorders](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/unifi-recorders.webp)

Drawn straight from the front, for the [UniFi Protect](https://www.home-assistant.io/integrations/unifiprotect/) integration.

| `model` | Recorder | Bays |
|---|---|---|
| `unifi_unvr` | UNVR | 4 |
| `unifi_unvr_pro` | UNVR Pro | 7 |
| `unifi_unvr_g2` | UNVR G2 | 4 |
| `unifi_unvr_g2_pro` | UNVR G2 Pro | 8 |
| `unifi_envr` | Enterprise NVR | 16 |
| `unifi_envr_core` | Enterprise NVR Core | 16 |
| `unifi_unvr_instant` | UNVR Instant | 1, inside: the result is on its screen |
| `unifi_cloudkey_plus` | CloudKey+ (hard disk or SSD) | 1, inside: the result is on its screen |

| Home Assistant | Option | What changes in the picture |
|---|---|---|
| Storage used | `entity_disk_used` | the bar and its percentage, and the screen of the UNVR Instant and CloudKey+ |
| Storage by type (continuous, detections, timelapse) and by resolution (HD, 4K, free) | `indicators` | the coloured parts of the bar, and a second bar below it |
| Disk of a bay: healthy, problem | `disks` | white light, or red bay with a warning sign. A bay without a disk entity stays dark |
| CPU, memory, temperature | `entity_cpu`, `entity_memory_used`, `entity_temperature` | a ring each: green, orange, red |
| Recording time left, uptime | `entity_capacity`, `entity_uptime` | film and clock with the time |
| Recording mode: always, detections, schedule, adaptive, never | `entity_recording` | a symbol each. Home Assistant keeps this per camera, not per recorder: give the `select` of one camera, or leave it out |
| Alarm: disarmed, arming, armed, pending, triggered, and its profile | `indicators` | shield with its own symbol; the name of the profile |
| Storage degraded, storage nearly full (UniFi Insights) | `indicators` | a symbol each, red when it is on, with the badge |
| Analytics, insights | `indicators` | blue, or struck through |
| any of them: unavailable | | struck through, dashed; the recorder turns dark when everything is unavailable |
| any of them: unknown | | yellow with a question mark |

A UniFi recorder fills its disks and then overwrites the oldest video, so a high percentage is normal: only the "nearly full" entity gives a warning. CPU, memory and temperature are switched off in Home Assistant until you enable them.

```yaml
type: custom:appliance-nvr-card
name: Recorder
model: unifi_unvr
entity_disk_used: sensor.recorder_storage_utilization
disks:
  - binary_sensor.recorder_hdd_1
  - binary_sensor.recorder_hdd_2
entity_capacity: sensor.recorder_recording_capacity
entity_uptime: sensor.recorder_uptime
indicators:
  - alarm_control_panel.recorder
  - sensor.recorder_type_continuous_video
```

[← All cards](../../README.md#the-cards)

## eufy Security cameras




The existing camera card includes a source-verified selection of eufy cameras. Choose these exact model keys and explicitly map your camera's available Home Assistant entities. These are hand-drawn housings, not live camera thumbnails; the coloured rings, crossed lens, and status symbols are dashboard indicators, not claims about the hardware LED colours or actual shutter position.

| `model` | Product / hardware | Verified appearance | Power |
|---|---|---|---|
| `eufy_cam_s330` | eufyCam S330 / eufyCam 3 (T8160) | White enclosure, black front and integral solar panel | Rechargeable battery/solar |
| `eufy_cam_s300` | eufyCam S300 / eufyCam 3C (T8161) | White enclosure, dark front, no integral solar panel | Rechargeable battery |
| `eufy_indoor_e220` | Indoor Cam E220 (T8410) | White rounded pan-and-tilt housing, dark lens panel | USB mains |
| `eufy_indoor_c120` | Indoor Cam C120 / Solo IndoorCam C24 (T8400) | White fixed-camera housing and pedestal, dark lens panel | USB mains |
| `eufy_indoor_s350` | Indoor Cam S350 (T8416) | White rounded rectangular head, two lenses and metallic side pivot | USB mains |
| `eufy_solocam_s340` | SoloCam S340 (T8170) | White upper housing, black dual-lens lower PTZ head, external solar panel | Rechargeable battery/solar |
| `eufy_cam_2` | eufyCam S211 / 2 (T8114) | White case and square rounded dark front | Rechargeable battery |
| `eufy_cam_2_pro` | eufyCam S221 / 2 Pro (T8140) | Same external shape as eufyCam 2 | Rechargeable battery |
| `eufy_cam_2c` | eufyCam S210 / 2C (T8113) | White case, dark upright face, fixed light element | Rechargeable battery |
| `eufy_cam_2c_pro` | eufyCam S220 / 2C Pro (T8142) | Same external shape as eufyCam 2C | Rechargeable battery |
| `eufy_cam_s3_pro` | eufyCam S3 Pro (T8162) | White case, dark front with dual lights and solar top | Rechargeable battery/solar |
| `eufy_indoor_e30` | Indoor Cam E30 (T8417), white | Rounded head, dark panel and spotlight | USB mains |
| `eufy_indoor_e30_black` | Indoor Cam E30 (T8417), black | Same case in genuine OEM black finish | USB mains |
| `eufy_indoor_c210` | Indoor Cam C210 (T8419) | White rounded head and dark lens panel | USB mains |
| `eufy_solocam_s220` | SoloCam S220 (T8134) | White wide case and dark front | Rechargeable battery/solar |
| `eufy_solocam_s230` | SoloCam S230 / S40 (T8124) | White solar-top case and dark front | Rechargeable battery/solar |
| `eufy_floodlight_e340` | Floodlight Cam E340 (T8425) | White dual-panel, black dual-lens head | Mains |


| `eufy_cam_e330` | eufyCam E330 Professional T8600 | Round white wired bullet, black central optic and upper light | Mains |
| `eufy_solocam_e30` | SoloCam E30 T8171 | White PTZ, single dark lower lens, solar panel | Battery/solar |
| `eufy_cam_s4` | eufyCam S4 T8172 | White fixed upper lens and dual lower optics, detachable solar | Battery/solar |
| `eufy_poe_s4` | PoE Bullet-PTZ Cam S4 T8E00 | White upper fixed lens and dual lower optics, no battery | PoE |
| `eufy_outdoor_e210`, `eufy_outdoor_e220` | Outdoor Cam E210 T8442, E220 T8441 | White magnetic rounded camera, single optic | Mains |
| `eufy_floodlight_s330` | Floodlight Cam S330 T8423 | Three white floodlight panels and single black dome | Mains |
| `eufy_wall_s100` | Wired Wall Light Cam S100 T84A1 | Vertical black body, frosted white upper/lower lamp | Mains |
| `eufy_indoor_c220` | Indoor Cam C220 T8W11 | White ball and tapered base, one lens | USB mains |
| `eufy_wired_c31_white`, `eufy_wired_c31_black`, `eufy_wired_c31_green` | Wired Cam C31 T817L | Three OEM finishes; one camera optic and distinct second element, side antennas | USB mains |
| `eufy_lte_s330` | 4G LTE Cam S330 T86P2 | Single dark PTZ lens, white top and solar panel; motion-only verified | Battery/solar |
| `eufy_solocam_e50` | SoloCam E50 T8180 | Two diagonal lenses, white body/solar, verified person and battery only | Battery/solar |
| `eufy_wall_s120` | Solar Wall Light S120 T81A0 | Wide black housing, top panel, lower white lamp | Battery/solar |
| `eufy_floodlight_e30` | Floodlight Cam E30 T8426 | Two rectangular panels, single dark lens within white head | Mains |
| `eufy_wall_s4` | Wall Light Cam S4 T86C1 | White broad panel, black top solar and lower optic | Battery/solar |
| `eufy_cam_c37_2k`, `eufy_cam_c37_4k` | C37 2K T814X321, 4K T814X32S | Same OEM white single-lens/PIR housing and external solar accessory | Battery/solar |
| `eufy_cam_e40` | eufyCam E40 T8144 | White solar-top rounded case, central lens | Battery/solar |
| `eufy_cam_original` | eufyCam T8111 | White compact bullet, black inset lens and lower PIR | Battery |
| `eufy_window_e10` | Window Camera E10 T8404 | Black rounded-square anti-reflection face on white rim | USB mains |
| `eufy_solocam_e42` | SoloCam E42 T8173 | White PTZ, single lens, two side lights, solar panel | Battery/solar |
| `eufy_floodlight_e221`, `eufy_floodlight_original` | Floodlight E221 T8424, original T8420 | Matched white rounded twin lamps, vertical fixed lens and lower PIR | Mains |
| `eufy_cam_c35_white`, `eufy_cam_c35_black`, `eufy_cam_c35_green` | C35 T8110 (historical/manual only) | Three verified OEM finishes; single lens, central light, lower PIR | Battery |
| `eufy_floodlight_e_2k` | Floodlight Cam E 2K T8422 (historical/manual only) | White round floodlight cans, fixed optic and lower PIR | Mains |
| `eufy_poe_e40` | PoE E40 T8P00 (NVR route) | White bullet, black ribbed face, central optic | PoE |
| `eufy_poe_e41` | PoE E41 T8P10 (partial/manual) | White turret, black rounded-square face | PoE |
| `eufy_solocam_l40` | SoloCam L40 T8123 (historical motion/person only) | White rounded translucent frame, central dark face | Battery |
| `eufy_solocam_e20` | SoloCam E20 T8130 (historical/manual) | White rounded square front, dark face | Battery |
| `eufy_tracklight_s1_white` | TrackLight S1 T8L60 white, HA light-only | White upper radar housing and asymmetric lower head | Battery/solar |
| `eufy_tracklight_s1_black` | TrackLight S1 T8L60 black, HA light-only | Black upper radar housing and asymmetric lower head | Battery/solar |

All models default to a straight-on front view. S330/S300/S350/S340 additionally support `view: side` (optional angled illustration), with the same reported-state overlays. E220, C120, eufyCam 2/2 Pro/2C/2C Pro and S3 Pro are front-only, as are Indoor E30/C210, SoloCam S220/S230 and Floodlight E340. The E30 has explicit white and black keys, both from OEM product imagery. No separate unverified colour combinations are offered. The community [eufy_security](https://github.com/fuatakgun/eufy_security) integration and [client hardware support list](https://github.com/bropat/eufy-security-client/blob/master/docs/supported_devices.md) identify most of these exact model IDs (T8142 is instead documented by OEM and the newer community [ha-eufy-cam](https://github.com/keesmod/ha-eufy-cam/blob/main/docs/COMPATIBILITY.md) hardware ledger); available entities and P2P/RTSP streaming depend on firmware, integration and configuration. E220/C120 additionally have OEM-documented HomeKit and NAS/RTSP support, which is not evidence that HomeKit exposes every security feature. No physical device was tested. See [source ledger](../camera-native-category-sources.md) and [current catalogue closure ledger](../camera-native-category-sources.md) for exact hardware routes and held models. Every additional model is a straight front; no new angles are required. T8410C uses the existing Indoor E220 artwork with manually verified entities. The C35 three OEM finishes and original T8422 are separate historical/manual options only, not current integration support.

Map `entity_motion`, `entity_person`, `entity_animal`, `detections`, `entity_night`, `entity_privacy`, `entity_recording`, `entity_live`, `entity_battery`, or other existing camera entities only where your setup actually reports them. Idle has no implied recording; a known recording or live state shows its own status, and motion/person events illuminate the lens indicator. Unknown and unavailable show distinct status signs. `animations: false` and reduced motion stop continuous transitions; no model introduces commands or changes the existing manual image option. A solar panel on the S330 drawing is fixed: no solar production or charging is inferred from it. The pan/tilt drawings do not simulate PTZ motion from detection alone. Indoor E30, SoloCam S230, and Floodlight E340 show lamp overlays only for explicitly mapped actual entity_light on-state, not motion detection; they are schematic, not claims about physical LED colour/position. Both lenses on dual models receive the same schematic state overlay, not separate inferred tracking or lens telemetry.


The six additional manual/limited native options intentionally restrict their entity fields: E40/E41/E20 only an actual **camera** entity (E41 and E20 partial/historical; no stream guarantee); L40 only actual motion/person (historical; no camera); TrackLight S1 both finishes only a real mapped **light** entity. For TrackLight the badge reports Light On/Off, Unknown or Offline and a generic dashboard light cue, never camera monitoring, live, recording, PTZ, detections or battery state. No implicit light service toggle is provided. A user-supplied explicit custom image retains original manual camera configuration behavior. These choices are not automatically detected by model/SKU, and exact physical HA compatibility remains model/firmware/route dependent. See [evidence ledger](../camera-native-category-sources.md).


### Shelly and SONOFF

Shelly exact `shelly_camera_white`, `shelly_camera_black`, `shelly_window_camera` front and optional side; actual camera, optional actual mapped motion and privacy only. Enable RTSP in the camera setup if required. SONOFF exact `sonoff_6979033600355` CAM-C44HE, `sonoff_6979033600799` CAM-S3W, `sonoff_6920075743357` CAM-B1P, `sonoff_6920075743173` CAM-PT2, `sonoff_cam_s2` CAM-S2; front/side, read-only actual camera state only.

All 60 native options retain exact artwork. Partial/manual models are not evidence that the vendor integration exposes all camera entities. Discovery disabled on known partial/manual routes; explicitly map a genuinely reported entity where available. Native named camera modes never perform a service call to toggle lights, night, privacy, recording or siren, and strip custom controls/actions. Legacy Ring, UniFi, generic cameras and NVR control behaviour unchanged.

[Full source and native compatibility scope](../camera-native-category-sources.md)

![Actual built camera fronts, mock HA states](../camera-native-category.gif)
