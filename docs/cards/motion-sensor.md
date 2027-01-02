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

## UniFi sensors

All UniFi devices with a drawing: [UniFi](../unifi.md).

| `model` | Sensor |
|---|---|
| `unifi_motion` | Motion Sensor |
| `unifi_glass_break` | Glass Break Sensor. Its glass break entity can be `entity`: the badge then says **Glass break** or **OK** |
| `unifi_sense` | All-In-One Sensor (UP Sense): motion, contact, leak, alarm sound, temperature, humidity and light. Also a model of the [door](door-sensor.md) and [leak](leak-detector.md) cards, for a sensor mounted on a door or on the floor |

These are animated drawings, not photos, in the only colour the products are sold in. The device never changes shape, size or place: only its lights, its moving part and the marks around it change. List the other entities of the device in `indicators`: the card finds out by itself what each one is, a click on a mark opens it, and the marks are larger when there are only a few. Works with [UniFi Protect](https://www.home-assistant.io/integrations/unifiprotect/) (checked against Home Assistant 2026.12) and with the community integrations [ha-unifi-sensors](https://github.com/simplytoast1/ha-unifi-sensors) and [ha-unifi-insights](https://github.com/tinkerologie/ha-unifi-insights). Glass break as an entity comes from ha-unifi-sensors.

| Home Assistant | Option | What changes in the picture |
|---|---|---|
| Motion: clear, detected | `entity` or `indicators` | grey walker, or orange walker with waves from the lens |
| Glass break | `entity` or `indicators` | whole pane, or blue cracked pane |
| Contact | `indicators` | magnet against the sensor, or away with the gap marked |
| Leak | `indicators` | grey drop, or blue drop and a puddle |
| Alarm sound: none, smoke, CO | `indicators` | grey speaker; red flame or pink CO sign, with waves at the top |
| Battery (%) | `entity_battery` | battery with its level and figure, orange when low |
| Battery low | `indicators` | full green battery, or orange with an exclamation mark |
| Tampering | `indicators` | shield with a tick, or red and broken |
| Status light | `indicators` | light of the device and lamp mark blue, or light out and mark struck out |
| Mount type: door, window, garage, leak, none | `indicators` | a door, a window, a garage door, a drop on the floor, an empty frame |
| Detection switches: motion, temperature, humidity, light, alarm sound | `indicators` | their sign over a green or grey switch |
| Motion sensitivity | `indicators` | ramp filled to that level, with the figure |
| Paired camera | `indicators` | camera with its name, struck out for none |
| Temperature, humidity, illuminance | `indicators` | their sign with the value |
| Mounted incorrectly (ha-unifi-insights) | `indicators` | sensor upright, or red and leaning |
| Clear tamper (button) | `indicators` | grey, green for 30 seconds after a press |
| any of them: unavailable | | grey dashed box with a cross; the device itself turns dark when its main entity is unavailable |
| any of them: unknown | | yellow dotted box with a question mark |

A button that was never pressed is `unknown` in Home Assistant: it is drawn at rest, because nothing is wrong.

```yaml
type: custom:appliance-motion-sensor-card
model: unifi_sense
entity: binary_sensor.hall_sensor_motion
entity_battery: sensor.hall_sensor_battery
indicators:
  - binary_sensor.hall_sensor_contact
  - binary_sensor.hall_sensor_leak
  - sensor.hall_sensor_alarm_sound
  - binary_sensor.hall_sensor_tampering
```

Options: `model`, `indicators`, `background_image`, `name`, `labels`, `illustration_size`, `transparent`, `tap_action` / `hold_action`, `language`, `show_status`, `show_battery`, `show_since`, `show_lux`, `show_temp`, `animations`.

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

## Exact native motion, presence and glass-break fronts

These exact models are read-only illustrations of a single actual mapped Home Assistant sensor. The generic, Ring and UniFi options keep their existing behaviour. Choose the actual native sensor or its equivalent normalized reported binary state.

| Manufacturer | Precise models |
|---|---|
| eufy | `eufy_motion_t8910`, original white T8910 |
| Shelly | `shelly_motion`, `shelly_motion_2`, `shelly_blu_motion`, `shelly_blu_motion_zb` (white); `shelly_presence_gen4_white`, `shelly_presence_gen4_black`; `shelly_wave_motion` (QLMO-003FUS / QLMO-003FEU) |
| SONOFF | `sonoff_snzb_03p`, `sonoff_snzb_03pr2`, `sonoff_snzb_06p`, `sonoff_snzb_06p24`, `sonoff_snzt_03p`, `sonoff_snwf_06p24` (white, existing pack aliases retained) |
| SimpliSafe | `simplisafe_ssms3`, `simplisafe_motion_gen2`, `simplisafe_ssgb3` (actual motion or glass-break binary for the SSGB3) |
| Philips Hue | `hue_sml001`, `hue_sml003` (white indoor); `hue_sml002`, `hue_sml004` (black outdoor) |

All named models have primary front artwork; Shelly retains optional side views. Active state and status change only from actual reports; no "recent" occupancy inference from the last-changed timestamp. Native glass-break and presence labels are distinct. Battery-low flags and true measured percentages are not interchangeable. Optional real illuminance and temperature telemetry is separately mapped with verified units, and Shelly Presence Gen4 optional `entity_count` is a separately reported sensor count, not inferred from presence. Wave Motion does not display temperature. Eufy and SimpliSafe native models do not display unverified environmental telemetry. Unknown/unavailable cannot imply clear. No new command or actuator service is exposed by the native cards, including custom actions.

[Source and integration scope](../motion-sensor-native-category-sources.md)

![Actual built motion-sensor category example states](../motion-sensor-native-category.gif)
