# Camera and NVR

`custom:appliance-camera-card` and `custom:appliance-nvr-card`

<p align="center"><img src="../camera-nvr.png" width="640" alt="Camera cards (dome, bullet, turret) with detections, and NVR cards"></p>

## Camera

A cut-out photo of the camera (models `dome`, `bullet`, `turret`, `blink_mini2` (Blink Mini 2), `blink_outdoor4` (Blink Outdoor 4), or **your own picture** in `image`) in a viewfinder frame with a blinking REC dot. A detection lights a halo and waves in the colour of its type (motion orange, person red, animal purple, vehicle blue) and shows a chip on the picture. Night mode turns the scene dark blue with a moon. **A click on the camera opens the live video** (the more-info dialog of `entity_camera`); `tap_action` / `hold_action` can replace it.

`device`: choose the device (or several) and the card finds the entities by itself: `entity_camera`, `entity_motion`, `entity_person`, `entity_animal`, `entity_vehicle`, `entity_connected`, `entity_sd`, `entity_night` (camera); `entity_power`, `entity_energy`, `entity_disk_problem`, `entity_disk_used`, `entity_archive_start`, `entity_uptime`, `entity_cpu` (nvr). What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

| Option | What it does |
|---|---|
| `model` | `dome` (default), `bullet`, `turret`, `blink_mini2`, `blink_outdoor4`, a [UniFi Protect camera](#unifi-protect-cameras) or a [Ring camera](#ring-cameras) |
| `image` | your own picture (cut-out PNG / WebP / SVG), replaces the model |
| `entity_camera` | the `camera.*` entity: video on click, and used to tell if the camera is offline |
| `entity_motion`, `entity_person`, `entity_animal`, `entity_vehicle` | detections (`binary_sensor`, on = detected). Priority: person > animal > vehicle > motion |
| `entity_recording` | recording state (`binary_sensor`, on = recording): the **REC** dot only shows while it records (without it, the dot always blinks) and a **Recording** tile appears |
| `entity_connected` | `binary_sensor` on = connected: off shows the camera as **offline** |
| `entity_video_loss`, `entity_blinded` | `binary_sensor` (on = problem): red alert badge and outline, **Video lost** or **Camera blinded** |
| `entity_bitrate` | bitrate (tile, in the unit of the sensor, `kbps` by default) |
| `entity_sd` | free space of the SD card (red below `sd_low`, 10 %, when in %) |
| `entity_night` | night / day switch (`switch`, `input_boolean`, `binary_sensor`, `select`): **on = night**. A click on its tile toggles a `switch` |
| `entity_ptz` | UniFi G6 PTZ only: the head turns while this entity says so (`binary_sensor`, `select`, `sensor`, `switch`). It stays still on `off`, `stop`, `stopped`, `idle`, `none` or `home` |
| `show_motion`, `show_person`, `show_animal`, `show_vehicle`, `show_recording`, `show_bitrate`, `show_sd`, `show_night`, `show_status`, `compact`, `animations`, `labels`, `language`, `illustration_size`, `transparent`, `tap_action`, `hold_action` | |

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

### UniFi Protect cameras

![Six UniFi Protect cameras in white and black](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/unifi-cameras.webp)

![UniFi Protect cameras: day, person detected, night](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/1097-unifi-cameras.gif)

These models are animated drawings, not photos. Each one comes in the two colours it is sold in: the plain name is white, `_black` is black.

| Camera | White | Black |
|---|---|---|
| G6 Turret | `unifi_g6_turret` | `unifi_g6_turret_black` |
| G6 Dome | `unifi_g6_dome` | `unifi_g6_dome_black` |
| G6 Bullet | `unifi_g6_bullet` | `unifi_g6_bullet_black` |
| G6 PTZ | `unifi_g6_ptz` | `unifi_g6_ptz_black` |
| G6 Pro Bullet (light ring) | `unifi_g6_pro_bullet` | `unifi_g6_pro_bullet_black` |
| G5 Dome Ultra | `unifi_g5_dome_ultra` | `unifi_g5_dome_ultra_black` |

- **Night**: the infrared LEDs glow red behind the glass.
- **Detection**: the lens takes the colour of what was detected.
- **Offline**: the camera turns grey. The ring of the G6 Pro Bullet is blue while the camera is online, and goes out when it is offline or the video is lost.
- **Blinded**: a white glare covers the glass.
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

## NVR

<p align="center"><img src="../nvr-xiongmai.png" width="720" alt="Xiongmai NVR: idle, motion with recording, disk problem"></p>

The NVR recorder photo with its **PWR (green) and HDD (red) LEDs animated** (the HDD LED blinks faster when the CPU works). The card turns red when the disk is almost full, orange on a high CPU load.

| Option | What it does |
|---|---|
| `model` | `default` (generic recorder) or `xiongmai`: cut-out photo of a **Xiongmai (XMEye) NVR** such as the NBD8008R-PL, with its **Power** (green), **Alarm** (orange) and **Rec** (red) LEDs lit according to the state |
| `entity` | status of the NVR (`binary_sensor`, `switch`…): off greys the picture |
| `entity_recording` | recording state (`binary_sensor`, on = recording): lights the **Rec** LED of the Xiongmai model (without it, the LED is on while the NVR runs) |
| `entity_motion` | motion / alarm input (`binary_sensor`): **Alarm** LED, orange halo and **Motion** badge |
| `entity_disk_problem` | `binary_sensor` on = disk problem: red badge and outline, **Alarm** LED |
| `entity_channels_online`, `entity_recording_channels` | number of channels online / recording (tiles) |
| `entity_bitrate` | total bitrate (tile, `kbps` by default) |
| `entity_disk_used` | used disk space (tile, in the unit of the sensor) |
| `entity_archive_start`, `entity_archive_end` | dates (timestamp sensors): the **Archive** tile shows the duration in days, from the start to the end (or to now without `entity_archive_end`) |
| `entity_memory_free` | free memory (%) |
| `entity_disk_free` | free disk space (%). Alert at or below `disk_low` (10 %) |
| `entity_power`, `entity_energy` | power (W, kW) and energy (kWh) |
| `entity_uptime` | uptime: a duration (s / min / h / d) or the last boot date, shown as `3 d 4 h` |
| `entity_cpu` | CPU load (%). High from `cpu_high` (85 %) |
| `image`, `show_channels`, `show_rec_channels`, `show_bitrate`, `show_disk_used`, `show_archive`, `show_memory`, `show_disk`, `show_power`, `show_energy`, `show_uptime`, `show_cpu`, `show_status`, `compact`, `animations`, `labels`, `language`, `illustration_size`, `transparent`, `tap_action`, `hold_action` | |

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

[← All cards](../../README.md#the-cards)
