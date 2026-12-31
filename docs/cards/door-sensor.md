# Door and window sensor

`custom:appliance-door-sensor-card`

<p align="center"><img src="../door-sensor.gif" width="320" alt="Door sensor card"></p>

Six models (`model`):

| `model` | Drawing |
|---|---|
| `front_door` (default) | Front door: glazing, moulded panel, stainless bar handle |
| `service_door` | Service door, glazed door style: glass all the way down, thin PVC rail at the bottom |
| `sliding_door` | Sliding door (patio door): a fixed leaf and a sliding leaf that slides in front of it, with a vertical handle |
| `window` | Window: four panes (white PVC cross bars) and window handle |
| `double_window` | Two-leaf window: both leaves swing inwards, together or each with its own sensor |
| `roof_window` | Roof window (Velux, Fakro…) with a simple opening sensor: anthracite frame in the slope of a tiled roof, centre-pivot sash |

<p align="center"><img src="../door-sensor-models.png" width="640" alt="Front door, service door and window"></p>

<p align="center"><img src="../doors-windows-hue-v2.gif" width="720" alt="Motorised window, sliding door with two opening sensors, and two Philips Hue bulbs, off then on"></p>


A white PVC front door, service door or window seen in 3/4 view, with the opening sensor on the frame and its magnet on the leaf. Works with any `binary_sensor` (door, opening, window, garage door contact).

- **Closed**: the leaf closes, green LED.
- **Open**: the leaf swings inward and the room lights up behind it, orange LED.
- **Left open**: after `open_alert_minutes` the LED blinks red, an alert outline pulses, waves leave the sensor and the line « Open for X min » appears.
- **Battery** (optional): a `sensor` in % or a low-battery `binary_sensor`. A battery pictogram blinks below `battery_low`.

## Two-leaf window

<p align="center"><img src="../1061-double-window-sensor.gif" width="720" alt="Two-leaf window sensor, with one sensor for both leaves and with one sensor per leaf"></p>

With `model: double_window` and one sensor, both leaves open together. With one sensor per leaf, `side: left` or `side: right` tells which leaf each one watches, and only that leaf opens. A single sensor with a `side` opens only its leaf. Once one sensor has a `side`, the main sensor without a `side` counts as the right leaf.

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

`entity_rain` (optional, `window`, `double_window` and `roof_window` models): a `binary_sensor`, a `sensor` above 0 (mm/h) or a `weather` entity. Rain falls on the drawing, and if the window is open the alert « It is raining, window open » appears at once, without waiting for `open_alert_minutes`.

```yaml
type: custom:appliance-door-sensor-card
model: roof_window
name: Bedroom Velux
entity: binary_sensor.bedroom_velux_contact
entity_battery: sensor.bedroom_velux_battery
entity_rain: binary_sensor.rain        # optional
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
model: front_door                                   # front_door (default), service_door, sliding_door, window, double_window or roof_window
entity: binary_sensor.front_door_contact
entity_battery: sensor.front_door_contact_battery   # optional (% sensor or low-battery binary_sensor)
open_alert_minutes: 5                               # 0 turns the "left open" alert off
battery_low: 20                                     # %
```

Options: `model`, `name`, `entities`, `side`, `entity_rain`, `labels`, `illustration_size`, `transparent`, `tap_action` / `hold_action`, `language`, `show_status`, `show_battery`, `show_since`, `animations`.

[← All cards](../../README.md#the-cards)
