# Shutters and blinds

`custom:appliance-roller-shutter-card · custom:appliance-venetian-blind-card · custom:appliance-swing-shutter-card · custom:appliance-sliding-curtain-card · custom:appliance-pergola-card · custom:appliance-roof-window-card · custom:appliance-awning-card · custom:appliance-double-awning-card`

<p align="center"><img src="../shutters.gif" width="600" alt="Animated shutter cards"></p>

Shutters, blinds, sliding curtains, a bioclimatic pergola, a roof window and a retractable awning driven by a `cover` entity. The view through the window follows the sun: day sky with the sun, or night sky with the moon and stars when `sun.sun` is below the horizon.

| Card | Animation |
|---|---|
| Roller shutter (`roller-shutter`) | the aluminium slats roll up into the box at `current_position`; light slits between the slats by day, a beam of light into the room when open |
| Venetian blind (`venetian-blind`) | the slats stack under the head rail as the blind goes up, and turn with `current_tilt_position` (flat = see through, closed = full slats); a **Tilt** slider |
| Swing shutters (`swing-shutter`) | two louvred leaves swing open in 3D on their hinges and fold back against the wall |
| [Sliding curtains](sliding-curtain.md) (`sliding-curtain`) | two fabric panels gather sideways from the centre, following `current_position`; `color` sets the fabric colour |
| Bioclimatic pergola (`pergola`) | the louvres of an aluminium pergola, in front of a modern house with a pool, turn with `current_tilt_position` (or `current_position` when the cover has no tilt); sun rays and striped shadows on the terrace, LED strip and lit house at night |

**Tilt only (venetian blind)**: `tilt_only: true` hides Open / Stop / Close and the position slider and keeps only the slat angle: the **Tilt** slider and preset buttons **0 / 25 / 50 / 75 / 100 %** (0 % = slats closed, 50 % = half open, 100 % = closed again, tilted the other way). Each button calls `cover.set_cover_tilt_position`; the one matching the current angle is highlighted. Change the buttons with `tilt_presets`; the cover must support tilt.

```yaml
type: custom:appliance-venetian-blind-card
entity: cover.living_room_blind
tilt_only: true
tilt_presets: [0, 50, 100]   # optional, default [0, 25, 50, 75, 100]
```

**Motor on the tilt cord (venetian blind)**: some blinds are tilted by an ordinary roller-blind motor (Aqara E1…) fixed on the tilt cord. Home Assistant sees a plain cover (open / close / stop / position) without any tilt feature. With `tilt_from_position: true`, the cover position is used as the slat angle: the card works like `tilt_only`, the slider and preset buttons send `cover.set_cover_position`, and the slats follow the position. If the angle runs the wrong way, add `invert: true`. Without `set_cover_position`, the card shows Open / Stop / Close buttons for the cover instead.

```yaml
type: custom:appliance-venetian-blind-card
entity: cover.rolgordijn_voorraam
tilt_from_position: true
```

The badge shows **Open**, **Closed**, **Open 40 %** or **Closing… 65 %**; while moving, the box LED blinks and an arrow follows the shutter. Buttons **Open / Stop / Close** (Stop hidden if the cover cannot stop), a **Position** slider when the cover supports it, and tiles for position, tilt, motor power and last change. Without `current_position`, open = 100 % and closed = 0 %.

## Window or door behind the roller shutter

<p align="center"><img src="../1159-shutter-window.gif" width="600" alt="Roller shutter cards with an animated window, two-leaf window, balcony door and patio door behind the slats"></p>

`entity_window` draws an animated window or door behind the roller shutter. It opens and closes with its own sensor, whatever the position of the shutter. When the shutter is down and the window is open, an orange mark appears on the slats. Without `entity_window`, the card does not change.

| Option | Effect |
|---|---|
| `entity_window` | contact sensor of the window or door, or a `binary_sensor` group (`on` = open). Missing or unavailable: drawn closed, no mark |
| `window_model` | `window` (one leaf), `double_window` (two leaves, default), `service_door` (glazed balcony door) or `sliding_door` (patio door). The doors have a taller drawing |
| `same_height` | `true`: the drawing always takes the height of a door, so the buttons and tiles of a row of cards line up. The window keeps its size, the wall goes further down. Also works without `entity_window`. Give the cards the same width, `illustration_size` and `header_lines`. Off by default |

<p align="center"><img src="../1159-same-height.gif" width="600" alt="Four roller shutter cards in a row: with same_height, their buttons and tiles line up"></p>

A single sensor or a group does not say which leaf is open: with `double_window`, both leaves open together. Roller shutter card only.

```yaml
type: custom:appliance-roller-shutter-card
entity: cover.living_room_shutter
entity_window: binary_sensor.balcony_door_contact
window_model: service_door
```

## Bioclimatic pergola

<p align="center"><img src="../pergola.gif" width="420" alt="Animated bioclimatic pergola card"></p>

Same states, buttons and options as the shutters. The badge reads **Open 40 %** / **Closing… 30 %**, the slider and the **Louvres** tile show the louvre angle (the slider sets the tilt when the cover reports one, the position otherwise). Extra options:

- `entity_rain` (binary_sensor `on`, or a sensor above 0): grey sky, rain drops, water running down the post, **Rain** tile
- `entity_light` (light or switch of the LED strip): **LED** button, glowing strip and light on the terrace at night
- `entity_wind` (wind speed sensor): **Wind** tile
- `show_rain`, `show_wind`

```yaml
type: custom:appliance-pergola-card
entity: cover.pergola
entity_power: sensor.pergola_motor_power
entity_rain: binary_sensor.rain
entity_light: light.pergola_led
entity_wind: sensor.wind_speed
travel_time: 25
```

## Retractable awning

<p align="center"><img src="../awning.gif" width="420" alt="Animated retractable awning card: unrolling, strong wind, night with LED"></p>

`custom:appliance-awning-card`: a retractable (folding-arm) awning on the front of a house, above a wooden terrace with garden furniture. The fabric unrolls with `current_position` (0 = retracted in its box, 100 = fully extended), the articulated arms follow, and the shade on the terrace grows with it. If the cover reports `current_tilt_position`, it sets the pitch of the fabric (a **Tilt** slider and tile). Buttons **Extend / Stop / Retract**. By default `open` means extended; if your motor reports the opposite, use `invert: true`.

| Option | Effect |
|---|---|
| `entity_wind` + `wind_max` (km/h, default 40) | **Wind** tile; above the threshold the badge shows **Strong wind**, the fabric flutters and the tile turns orange. Sensors in m/s, mph or knots are converted |
| `entity_rain` | rain, grey sky, wet fabric, **Rain** tile |
| `entity_light` | **LED** button, light strip under the front bar and a pool of light on the terrace at night |
| `entity_lux` | **Sunlight** tile (lux sensor) |
| `entity_temperature` | outdoor **Temperature** tile |
| `entity_power` | **Motor** tile (W) |
| `color` | fabric colour (default sand taupe `#b3a086`) |
| `show_tilt`, `show_rain`, `show_wind`, `show_lux`, `show_temperature`, `show_power`, `show_since` | hide a tile |

Like every card: `name`, `illustration_size`, `transparent`, `travel_time`, `invert`, `labels`, `language`, `animations: false`, tap actions.

```yaml
type: custom:appliance-awning-card
entity: cover.terrace_awning
entity_wind: sensor.wind_speed
wind_max: 35
entity_rain: binary_sensor.rain
entity_light: light.awning_led
entity_lux: sensor.sunlight
entity_temperature: sensor.outdoor_temperature
entity_power: sensor.awning_motor_power
color: "#a88f6a"
transparent: true
illustration_size: 80
```

## Roof window

<p align="center"><img src="../water-roof-window.gif" width="600" alt="Animated roof window card"></p>

`custom:appliance-roof-window-card`: a centre-pivot roof window (Velux, Fakro…) on a tiled roof. The sash pivots with `current_position` and shows the room inside (lit at night). Same states, buttons and options as the shutters; badge **Open 60 %** / **Closing… 20 %**. Extra options:

- `entity` is the **window opening** (the sash). When it opens, the room inside shows through: a dark ceiling with a hanging lamp.
- `entity_blind` (cover of the exterior roller blind): grey slats roll down over the glass, **Blind** button (raise / lower) and tile, "Blind down" in the badge. If it is the same cover as `entity`, it is ignored.
- **Blind only** (a Velux with a motorised roller blind but a manual window): set `entity_blind` without `entity`. The window stays closed, the badge, buttons and slider control the blind.
- `entity_rain` (binary_sensor `on`, or a sensor above 0): grey sky and rain, **Rain** tile
- `show_blind`, `show_rain`

```yaml
type: custom:appliance-roof-window-card
name: Bedroom Velux
entity: cover.velux_bedroom
entity_blind: cover.velux_bedroom_blind
entity_rain: binary_sensor.velux_rain_sensor
```

Blind only:

```yaml
type: custom:appliance-roof-window-card
name: Bedroom Velux
entity_blind: cover.velux_bedroom_blind
```

## Window

`custom:appliance-window-card`: a two-leaf casement window on a rendered wall, with the room (curtain and hanging lamp, lit at night) seen through the opening. The two leaves swing inwards with `current_position` (0 closed, 100 open). Same states, buttons (Open / Half / Stop / Close), slider and tiles as the roof window.

- `entity` is the **motorised window** (a `cover`: Velux KLF, Shelly, Zigbee window motor…). For a window **without motor**, give an opening sensor instead: `entity_state` (a contact `binary_sensor`, `on` = open) and, if you have it, `entity_position`. With sensors only the buttons are optional (`entity_open` / `entity_close` / `entity_stop` for independent devices).
- `entity_rain` (binary_sensor `on`, or a sensor above 0): grey sky and rain, **Rain** tile
- `show_rain`
- `entity_tilt` (**tilt-and-turn window**): shows the **Tilted** state, and the right leaf tips inwards at the top while the other one stays closed. An angle in degrees (Shelly BLU Door/Window, Shelly Door/Window 2…), a `binary_sensor` (`on` = tilted) or a sensor whose state is `tilted` / `gekippt`
- `tilt_threshold`: tilted above this angle, in degrees (default `2`; the sign of the angle is ignored)

When `entity`, `entity_state` or `entity_position` is set too, it has the last word: a window it reports as closed stays closed, whatever the angle. With `entity_tilt` alone, the window is tilted or closed (or open, if the sensor says `open`). A sensor with three states (open / tilted / closed, such as some Homematic handles) needs no `entity_tilt`: give it as `entity_state`.

```yaml
type: custom:appliance-window-card
name: Living room window
entity: cover.living_room_window
entity_rain: binary_sensor.rain_sensor
```

Window with a contact sensor only:

```yaml
type: custom:appliance-window-card
name: Bathroom window
entity_state: binary_sensor.bathroom_window_contact
```

Tilt-and-turn window with a contact and an angle sensor:

```yaml
type: custom:appliance-window-card
name: Kitchen window
entity_state: binary_sensor.kitchen_window_contact
entity_tilt: sensor.kitchen_window_rotation
tilt_threshold: 5   # optional, default 2
```

For a window or a door that only has opening sensors, with a drawing in PVC (door, service door, sliding door, window), see the [Door and window sensor](door-sensor.md) card: it accepts several opening sensors (handle, second leaf, shutter…) and shows one chip per sensor.

## Options

`device`: choose the device (or several) and the card finds the entities by itself: `entity_power`, `entity` (roller shutter, venetian blind, swing shutter); `entity_power`, `entity`, `entity_rain`, `entity_wind` (pergola); `entity_power`, `entity`, `entity_rain` (roof window); `entity_power`, `entity`, `entity_rain`, `entity_wind`, `entity_lux`, `entity_temperature` (awning, double awning). Here the main entity can be the cover of that device, since the card is about it. Never filled by itself, because it can switch, open or restart something: `entity_open`, `entity_close`, `entity_stop`, `entity_half`, `entity_blind`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

- `entity` (cover)
- `entity_open`, `entity_close`, `entity_stop` (**independent devices** for the Open / Close / Stop buttons: a `button`, `input_button`, `script`, `switch`, `scene` or `cover`, one per command; they replace the `cover` service calls, and `entity` becomes optional). With only these commands and no `cover` nor sensor, the card cannot know the real state: it **assumes** the state of the last command sent from the card (remembered in the browser) and never greys the buttons
- `entity_half`, `half_position` (**half-open** button: `entity_half` is a button / script that goes to the half-open position; or `half_position` (1-99 %) sends `cover.set_cover_position` to that value, for a cover that can go to a position; the button is lit when the shutter is at that position and hidden when neither is set)
- `entity_state` (own open/closed sensor for a cover without state feedback: a `binary_sensor` contact, `on` = open and `off` = closed, or any entity with an `open` / `closed` state; replaces the cover state, `invert` applies)
- `entity_position` (own position sensor, 0-100, replaces `current_position`; the position wins if both sensors disagree; a movement reported by the cover is kept)
- `entity_power` (motor power sensor)
- `sun_entity` (default `sun.sun`; day view if missing)
- `color` (CSS colour of the slats or leaves; defaults: aluminium, beige, green)
- `travel_time` (s, full travel: the drawing moves at the speed of the motor; default 1.2 s per change)
- `invert` (`true` for a cover that reports its position upside down, 0 = open and 100 = closed, as some Tuya shutters do: the drawing, badge, tiles and slider are flipped; the Open / Close buttons are unchanged)
- `invert_buttons` (`true` when the motor is wired the other way round and the **Open / Extend** button actually closes the cover: the buttons then send the opposite command, `close_cover` for Open and `open_cover` for Close, and are greyed accordingly (with an external `entity_state` / `entity_position` sensor, the buttons are greyed from the real state it reports instead). The drawing, position and slider are unchanged, use `invert` for those)
- `animations`, `show_status`, `show_controls`, `show_slider`, `show_position`, `show_tilt`, `show_power`, `show_since`
- `labels` (tile keys: `position`, `tilt`, `power`, `since`)
- `language: fr|en|de|it|es|nb|nl|pl|ro|ru|sr|sr-Latn`

## Example

```yaml
type: custom:appliance-roller-shutter-card
name: Living room
entity: cover.living_room_shutter
entity_power: sensor.living_room_shutter_power
travel_time: 20
```

```yaml
type: custom:appliance-swing-shutter-card
entity: cover.kitchen_shutters
color: "#3f6f9a"
```

## Somfy covers

For a roller shutter or Venetian blind exposed as a `cover` by [Overkiz](https://www.home-assistant.io/integrations/overkiz/), set `model` to `somfy_smoove_origin_io` (wall switch) or `somfy_situo_1_io` (handset). Omit the option for the original view.

The illustration highlights the reported direction of travel. The switch or handset is decorative. It needs no separate entity, reports no button presses and adds no actions. Position and tilt depend on the capabilities of the connected cover.

[← All cards](../../README.md#the-cards)

```yaml
# Roller shutter without state feedback, with its own contact sensor
type: custom:appliance-roller-shutter-card
entity: cover.living_room_shutter
entity_state: binary_sensor.shutter_contact
entity_position: sensor.shutter_position   # optional
```

## Free-standing double awning

<p align="center"><img src="../double-awning.gif" width="420" alt="Animated free-standing double awning card: the fabric unrolls on both sides"></p>

`custom:appliance-double-awning-card`: a free-standing double awning (two posts, a central box, folding arms and a front bar on each side) in a garden. The fabric unrolls **on both sides at once** with `current_position` (0 = retracted in the box, 100 = fully extended). Buttons **Extend / Stop / Retract**; `invert: true` if the motor reports the opposite. Same options as the retractable awning (`entity_wind` + `wind_max`, `entity_rain`, `entity_light`, `entity_lux`, `entity_temperature`, `entity_power`, `color`, `show_*`), without the tilt.

```yaml
type: custom:appliance-double-awning-card
entity: cover.garden_double_awning
entity_wind: sensor.wind_speed
wind_max: 35
entity_rain: binary_sensor.rain
color: "#d9cfb4"
```

### SONOFF wall controller view

Use the roller-shutter card with a manually mapped Home Assistant cover. These configurations display the controller and reported position. No position is derived from elapsed time or an open or closed label. Assumed positions are hidden. Existing position and button reversal options operate independently. Only open, stop and close actions explicitly advertised by the selected available cover are offered. Disable controls with `show_controls: false`. A bare relay or pair of switch entities cannot substitute for a cover.

| Controller | Zigbee | Matter over Wi-Fi |
|---|---|---|
| Orb wall plate | MINI-ZBRBS-E `sonoff_6920075743449` | MINI-RBS-E `sonoff_6920075743432` |
| In-wall module | MINI-ZBRBS `sonoff_6920075743333` | MINI-RBS `sonoff_6920075743180` |

The MINI-ZBRBS Zigbee2MQTT converter supports lift. Check that your exact adapter exposes the intended cover, especially with Orb kits. Multipacks use one selector per device. The default view is front. Use `view: side` for the angle.

```yaml
type: custom:appliance-roller-shutter-card
model: sonoff_6920075743449
entity: cover.study
show_controls: false
```
