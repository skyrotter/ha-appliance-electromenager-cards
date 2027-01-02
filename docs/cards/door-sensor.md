# Door and window sensor

`custom:appliance-door-sensor-card`
See [Aqara EU contact sensors](aqara-contacts.md) for the white MCCGQ11LM and P2 fronts.
See [Tapo T110](tapo-t110.md) for the white TP-Link contact sensor.

<p align="center"><img src="../door-sensor.gif" width="320" alt="Door sensor card"></p>

Nine models (`model`) and three UniFi sensors:

| `model` | Drawing |
|---|---|
| `front_door` (default) | Front door: glazing, moulded panel, stainless bar handle |
| `service_door` | Service door, glazed door style: glass all the way down, thin PVC rail at the bottom |
| `interior_door` | White interior door with two moulded panels (picture) |
| `wooden_door` | Wooden plank door with a small window and black iron fittings (picture) |
| `sliding_door` | Sliding door (patio door): a fixed leaf and a sliding leaf that slides in front of it, with a vertical handle |
| `window` | Window: four panes (white PVC cross bars) and window handle |
| `double_window` | Two-leaf window: both leaves swing inwards, together or each with its own sensor |
| `wooden_double_window` | Wooden two-leaf window (picture), with the same options as `double_window` |
| `unifi_entry`, `unifi_entry_recessed`, `unifi_sense` | The UniFi sensor itself, see [UniFi sensors](#unifi-sensors) |
| `roof_window` | Roof window (Velux, Fakro…) with a simple opening sensor: anthracite frame in the slope of a tiled roof, centre-pivot sash |

<p align="center"><img src="../door-sensor-models.png" width="640" alt="Front door, service door and window"></p>

<p align="center"><img src="../doors-windows-hue-v2.gif" width="720" alt="Motorised window, sliding door with two opening sensors, and two Philips Hue bulbs, off then on"></p>


A white PVC front door, service door or window seen in 3/4 view, with the opening sensor on the frame and its magnet on the leaf. Works with any `binary_sensor` (door, opening, window, garage door contact).

- **Closed**: the leaf closes, green LED.
- **Open**: the leaf swings inward and the room lights up behind it, orange LED.
- **Left open**: after `open_alert_minutes` the LED blinks red, an alert outline pulses, waves leave the sensor and the line « Open for X min » appears.
- **Battery** (optional): a `sensor` in % or a low-battery `binary_sensor`. A battery pictogram blinks below `battery_low`.

## Interior door, wooden door and wooden window

<p align="center"><img src="../1223-wooden-doors.gif" width="720" alt="Interior door, wooden door and wooden two-leaf window: closed, open, left open, closed again"></p>

These three models are pictures, provided by a user. The frame stays still and the leaf of the picture swings inwards.

```yaml
type: custom:appliance-door-sensor-card
model: wooden_door                     # or interior_door, wooden_double_window
entity: binary_sensor.cellar_door
```

## Two-leaf window

<p align="center"><img src="../1061-double-window-sensor.gif" width="720" alt="Two-leaf window sensor, with one sensor for both leaves and with one sensor per leaf"></p>

With `model: double_window` or `wooden_double_window` and one sensor, both leaves open together. With one sensor per leaf, `side: left` or `side: right` tells which leaf each one watches, and only that leaf opens. A single sensor with a `side` opens only its leaf. Once one sensor has a `side`, the main sensor without a `side` counts as the right leaf.

`device`: choose the device (or several) and the card finds the entities by itself: `entity_battery`, `entity`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

```yaml
type: custom:appliance-door-sensor-card
model: double_window
entity: binary_sensor.window_left
side: left
entities:
  - entity: binary_sensor.window_right
    side: right
```

## Roof window and rain

<p align="center"><img src="../1061-roof-window-sensor.gif" width="720" alt="Roof window sensor: closed, open, left open, rain while open, closed again; next to the window model"></p>

`model: roof_window` is for a roof window that you open by hand and that only has an opening sensor. For a motorised one (`cover`), use the [roof window card](shutters.md#roof-window).

`entity_rain` (optional, `window`, `double_window`, `wooden_double_window` and `roof_window` models): a `binary_sensor`, a `sensor` above 0 (mm/h) or a `weather` entity. Rain falls on the drawing, and if the window is open the alert « It is raining, window open » appears at once, without waiting for `open_alert_minutes`.

```yaml
type: custom:appliance-door-sensor-card
model: roof_window
name: Bedroom Velux
entity: binary_sensor.bedroom_velux_contact
entity_battery: sensor.bedroom_velux_battery
entity_rain: binary_sensor.rain        # optional
```

## Tilt-and-turn window

<p align="center"><img src="../1249-door-sensor-tilted.gif" width="720" alt="Window, two-leaf window and wooden two-leaf window: closed, tilted, fully open"></p>

`entity_tilt` (optional, `window`, `double_window` and `wooden_double_window` models) adds the **Tilted** state to the opening sensor: the leaf tips inwards at the top. On a two-leaf window, the right leaf tips and the left one stays closed.

- `entity_tilt`: an angle in degrees (Shelly BLU Door/Window, Shelly Door/Window 2…), a `binary_sensor` (`on` = tilted) or a sensor whose state is `tilted` / `gekippt`.
- `tilt_threshold`: tilted above this angle, in degrees (default `2`; the sign of the angle is ignored).

The opening sensor has the last word: while it is closed, the window stays closed, whatever the angle. A tilted window is still open: the left-open and rain alerts stay on.

```yaml
type: custom:appliance-door-sensor-card
model: window
name: Kitchen window
entity: binary_sensor.kitchen_window_contact
entity_tilt: sensor.kitchen_window_rotation
tilt_threshold: 2                      # optional, default 2
```

## Sensors and options

**Several opening sensors**: `entities` adds extra opening sensors to the main `entity` (the handle, the second leaf of a sliding door, a shutter contact…). The door counts as **open as soon as one of them is open**; one chip per sensor (green closed, orange open, grey unavailable, click for its details) appears under the drawing. The "Open since" duration and the left-open alert follow the sensor that has been open the longest. Each extra sensor is an entity id or `{ entity, name }` to choose the chip label (otherwise its friendly name).

```yaml
type: custom:appliance-door-sensor-card
model: sliding_door
entity: binary_sensor.patio_door_contact
entities:
  - binary_sensor.patio_door_handle
  - entity: binary_sensor.patio_door_second_leaf
    name: Second leaf
```

**Which leaf slides** (`sliding_door` only): `side: left` or `side: right` tells which leaf a sensor watches, and that leaf slides when the sensor opens. With both open, each leaf slides halfway and leaves a gap on its side. Without any `side`, the right leaf slides as soon as one sensor is open. Once one sensor has a `side`, the main sensor without a `side` counts as the right leaf, and extra sensors without a `side` (a handle for example) only change their chip and the state. In the visual editor, one « Leaf » list per sensor appears when there are extra sensors.

```yaml
type: custom:appliance-door-sensor-card
model: sliding_door
entity: binary_sensor.patio_door_left
side: left
entities:
  - entity: binary_sensor.patio_door_right
    side: right
```

```yaml
type: custom:appliance-door-sensor-card
model: front_door                                   # front_door (default), service_door, interior_door, wooden_door, sliding_door, window, double_window, wooden_double_window or roof_window
entity: binary_sensor.front_door_contact
entity_battery: sensor.front_door_contact_battery   # optional (% sensor or low-battery binary_sensor)
open_alert_minutes: 5                               # 0 turns the "left open" alert off
battery_low: 20                                     # %
```

## UniFi sensors

All UniFi devices with a drawing: [UniFi](../unifi.md).

`unifi_entry` (Entry Sensor), `unifi_entry_recessed` (Recessed Entry Sensor) and `unifi_sense` (All-In-One Sensor) draw the sensor itself with its magnet.

These are animated drawings, not photos, in the only colour the products are sold in. The device never changes shape, size or place: only its lights, its moving part and the marks around it change. List the other entities of the device in `indicators`: the card finds out by itself what each one is, a click on a mark opens it, and the marks are larger when there are only a few. Works with [UniFi Protect](https://www.home-assistant.io/integrations/unifiprotect/) (checked against Home Assistant 2026.12) and with the community integrations [ha-unifi-sensors](https://github.com/simplytoast1/ha-unifi-sensors) and [ha-unifi-insights](https://github.com/tinkerologie/ha-unifi-insights).

| Home Assistant | Option | What changes in the picture |
|---|---|---|
| Contact: closed, open | `entity` | magnet against the sensor with a green line, or magnet away with the gap marked |
| Battery (%) | `entity_battery` | battery with its level and figure, orange when low |
| Battery low | `indicators` | full green battery, or orange with an exclamation mark |
| Tampering | `indicators` | shield with a tick, or red and broken |
| Status light | `indicators` | light of the device and lamp mark blue, or light out and mark struck out |
| Connected (ha-unifi-sensors) | `indicators` | waves, or red and struck out |
| any of them: unavailable | | grey dashed box with a cross; the device itself turns dark when its main entity is unavailable |
| any of them: unknown | | yellow dotted box with a question mark |

The marks of the All-In-One Sensor are listed on the [motion sensor](motion-sensor.md#unifi-sensors) page.

```yaml
type: custom:appliance-door-sensor-card
model: unifi_entry
entity: binary_sensor.back_door_contact
entity_battery: sensor.back_door_battery
indicators:
  - binary_sensor.back_door_tampering
  - switch.back_door_status_light
```

Options: `model`, `indicators`, `name`, `entities`, `side`, `entity_rain`, `entity_tilt`, `tilt_threshold`, `labels`, `illustration_size`, `transparent`, `tap_action` / `hold_action`, `language`, `show_status`, `show_battery`, `show_since`, `animations`.

[← All cards](../../README.md#the-cards)

## Ring contact sensors

`model` draws a contact sensor of Ring Alarm from close up, with the states of [ring-mqtt](https://github.com/tsightler/ring-mqtt).

| `model` | Ring product |
|---|---|
| `ring_contact_2` | Alarm Contact Sensor (2nd Gen) |
| `ring_contact_1` | Alarm Contact Sensor (1st Gen) |
| `ring_outdoor_contact` | Alarm Outdoor Contact Sensor |

```yaml
type: custom:appliance-door-sensor-card
model: ring_contact_2
entity: binary_sensor.back_door
entity_battery: sensor.back_door_battery
entity_tamper: binary_sensor.back_door_tamper
entity_info: sensor.back_door_info
entity_bypass: select.back_door_bypass_mode   # optional
entity_chirp: select.back_door_chirp_tone     # optional
```

| State | On the drawing |
|---|---|
| closed | magnet against the sensor, green marks between them |
| open | the magnet leaves with the door, the gap between door and frame lit in orange, with an arrow |
| left open (`open_alert_minutes`) | the same in red, blinking, with waves |
| `entity_battery` | battery filled to its level: green, orange below 50 %, red and blinking when low, with a bolt while it charges (`batteryStatus` of `entity_info`) |
| `entity_tamper` | closed case in green, open case in red and blinking when the device was opened or removed |
| `entity_info` | *Info* sensor of ring-mqtt: radio waves in green, red and crossed out when the connection is lost |
| `entity_bypass` | bypass mode when arming: shield in green (*Never*), half filled orange (*Faulted*), red and crossed out (*Always*) |
| `entity_chirp` | chirp tone of the base station: crossed out note (*Disabled*), or one sign for each of the ten tones |

An entity that is `unknown` shows its sign with a question mark, an `unavailable` one with a red cross, and the device turns grey when its main entity gives nothing. The signs only show for the entities you set. The device never moves or changes size with a state.

The Retrofit Alarm Kit zones and the tilt sensors have the same entities: use the door, window or contact model that suits the opening.

## Exact read-only manufacturer contacts

Choose the exact original front for your physical contact sensor; each named profile uses one actual mapped opening binary sensor, not a group. Existing generic, Ring, UniFi and wooden door/window options retain their existing behaviour.

| Manufacturer range | Exact selectable models / finishes |
|---|---|
| eufy | `eufy_entry_t8900`, `eufy_entry_e20_t90e0` (white; E20 equal-height magnet and actual optional tamper binary) |
| Shelly | `shelly_door_window_1`, `shelly_door_window_2` (white); `shelly_blu_door_window_{white,black,brown}`, `shelly_blu_door_window_zb_{white,black,brown}`, `shelly_blu_door_window_mini_zb_{white,black}`, `shelly_blu_door_window_outdoor_zb_{ivory,black,mocha}`; `shelly_wave_door_window` (QNDW-002CEU / QLDW-002CUS / QLDW-002CEU) |
| SONOFF | `sonoff_snzb_04p`, `sonoff_snzb_04pr2`, `sonoff_snzt_04p`, `sonoff_dw2_wi_fi` (white; old numeric pack aliases preserved) |
| SimpliSafe | `simplisafe_sses3` (white, actual V3 native entry binary) |
| Hue | `hue_soc001_white`, `hue_soc001_black` (SOC001 factory finishes) |
| Abode | `abode_mini_door_window` (white; native Door Contact, no_response false, optional actual battery_low attribute) |

Shelly legacy/BLU fronts retain the optional side view as well. Native contact art uses measured binary open/closed and actual battery data only. Sensor/magnet separation is a diagram, not a measurement; stale, unknown or unavailable reports cannot imply a closed contact. Actual open duration requires a real timestamp. Wave illuminance and tilt represent only separately mapped actual values in lx and degrees. Native cards do not issue service calls or actuation, including custom actions. For SimpliSafe require HA 2026.12.4 or a version containing the entry availability fix. The card is not a replacement for functioning alarm hardware.

[Source and integration scope](../door-sensor-native-category-sources.md)

![Actual built manufacturer fronts with mock HA states](../door-sensor-native-category.gif)
