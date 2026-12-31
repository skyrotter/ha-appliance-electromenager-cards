# Motion sensor

`custom:appliance-motion-sensor-card`

<p align="center"><img src="../motion-sensor.gif" width="480" alt="Motion sensor card"></p>

A flat-style room corner (greige walls, white ceiling, wooden floor, pictures and a plant) with a white detector fixed high on the wall. Works with any motion / occupancy / presence `binary_sensor`.

Six looks (`model`): `room` (default, the room scene above) and five cut-out detector photos with no background, with detection waves from the lens:

<p align="center"><img src="../motion-sensor-models.gif" width="720" alt="The five looks of the motion sensor card"></p>

 `aqara` (stand sensor), `luminea` (flat sensor), `wall` (round wall sensor), `radar` (PIR + radar sensor), `ceiling` (round ceiling sensor, see below).

- **No motion**: green LED, soft green arcs sweep the room.
- **Motion detected**: fast red arcs, the lens and the room glow red, a silhouette with a torch walks on the floor, its shadow on the wall, and « Motion detected for X ».
- **Recent motion**: calm room, blue LED, « Last motion X ago » during `recent_motion_minutes` (10 by default, 0 turns it off).
- **Battery** (optional): a `sensor` in % or a low-battery `binary_sensor`; a battery pictogram blinks below `battery_low`.
- **Light** and **temperature** (optional): extra tiles.

`device`: choose the device (or several) and the card finds the entities by itself: `entity_battery`, `entity_temperature`, `entity`, `entity_illuminance`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

```yaml
type: custom:appliance-motion-sensor-card
model: room                                          # room (default), aqara, luminea, wall, radar or ceiling
entity: binary_sensor.hallway_motion
entity_battery: sensor.hallway_motion_battery        # optional
entity_illuminance: sensor.hallway_motion_illuminance  # optional
entity_temperature: sensor.hallway_motion_temperature  # optional
recent_motion_minutes: 10
battery_low: 20
background_image: /local/rooms/dining.jpg            # optional, photo models only
```

## Ceiling sensor and its position

`model: ceiling` is a round white ceiling / wall PIR detector. `position` turns it to match where it is on your `background_image` photo: `top` (seen from below, ceiling mount, default), `left` or `right` (lens on that side, wall or side view). Use `illustration_size` to scale it to the photo.

`position` also **places the sensor on the photo**: `left` and `right` stick it to that side of the `background_image`, `top` to the top edge, instead of the middle. It works with every photo model (`aqara`, `luminea`, `wall`, `radar`, `ceiling`); without `position` the sensor stays centered. On the Aqara and the other models it only moves the sensor, the picture is the same.

```yaml
type: custom:appliance-motion-sensor-card
model: ceiling
position: left                    # top (default), left or right
entity: binary_sensor.dining_motion
background_image: /local/rooms/dining.jpg
illustration_size: 80
```

`background_image` shows a photo of the room behind a detector photo model (`aqara`, `luminea`, `wall`, `radar`, `ceiling`) so you can tell at a glance where the sensor is. It takes an `https://` URL, a `/local/...` path (file in `config/www`) or a `data:image` URI, and is cropped to fill the card. It is ignored with `model: room`.

Options: `model`, `background_image`, `name`, `labels`, `illustration_size`, `transparent`, `tap_action` / `hold_action`, `language`, `show_status`, `show_battery`, `show_since`, `show_lux`, `show_temp`, `animations`.

[← All cards](../../README.md#the-cards)

## Ring motion and glass break sensors

`model` draws a sensor of Ring Alarm or Ring Smart Lighting, with the states of [ring-mqtt](https://github.com/tsightler/ring-mqtt).

| `model` | Ring product | `finish` (the first one is the default) |
|---|---|---|
| `ring_motion_2` | Alarm Motion Detector (2nd Gen) | white |
| `ring_motion_1` | Alarm Motion Detector (1st Gen) | white |
| `ring_glass_break` | Alarm Glass Break Sensor | white |
| `ring_light_motion` | Smart Lighting Motion Sensor | `white`, `black` |
| `ring_mailbox` | Mailbox Sensor | `white`, `black` |

```yaml
type: custom:appliance-motion-sensor-card
model: ring_motion_2
entity: binary_sensor.landing_motion
entity_battery: sensor.landing_motion_battery
entity_tamper: binary_sensor.landing_motion_tamper
entity_info: sensor.landing_motion_info
```

| State | On the drawing |
|---|---|
| motion | lens in red with waves and a glow; a letter below the mailbox sensor |
| recent motion (`recent_minutes`) | lens in blue |
| glass break | the pane behind the sensor cracks, red centre and glow |
| `entity_battery` | battery filled to its level: green, orange below 50 %, red and blinking when low, with a bolt while it charges (`batteryStatus` of `entity_info`) |
| `entity_tamper` | closed case in green, open case in red and blinking when the device was opened or removed |
| `entity_info` | *Info* sensor of ring-mqtt: radio waves in green, red and crossed out when the connection is lost |
| `entity_bypass` | bypass mode when arming: shield in green (*Never*), half filled orange (*Faulted*), red and crossed out (*Always*). Alarm sensors only |
| `entity_chirp` | chirp tone of the base station: crossed out note (*Disabled*), or one sign for each of the ten tones. Alarm sensors only |

An entity that is `unknown` shows its sign with a question mark, an `unavailable` one with a red cross, and the device turns grey when its main entity gives nothing. The signs only show for the entities you set. The device never moves or changes size with a state.
