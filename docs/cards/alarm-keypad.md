# Alarm keypad

`custom:appliance-alarm-keypad-card`

<p align="center"><img src="../alarm-keypad.gif" width="300" alt="Alarm keypad card"></p>

A white touch keypad (screen, padlocks, number pad, navigation and function keys) drawn in vector. Its screen shows the alarm status and the number of open zones; optional zone chips below it turn orange when a zone is open and red when it is in fault. Tap the keypad body to open the status entity; with an alarm panel the keys are live (see below).

```yaml
type: custom:appliance-alarm-keypad-card
entity: sensor.alarm_status
name: Alarm
entity_control: alarm_control_panel.house    # optional, makes the keys live
entity_zones_open: sensor.nb_zone_open      # optional
entity_zones_fault: sensor.nb_zone_default  # optional
zones:                                      # optional, up to 8
  - name: Living room
    entity: binary_sensor.detection_living
    entity_fault: binary_sensor.default_living
  - name: Kitchen
    entity: binary_sensor.detection_kitchen
```

## Options

| Option | Description |
|---|---|
| `entity` | Alarm status: a text `sensor` or an `alarm_control_panel`. |
| `entity_control` | `alarm_control_panel` to drive with the keys. Defaults to `entity` when that is already an `alarm_control_panel`; without a panel the keys do nothing. |
| `entity_zones_open`, `entity_zones_fault` | Counters of open / faulty zones. Without them, the count is taken from `zones`. |
| `zones` | Up to 8 zones: `name`, `entity` (open) and `entity_fault` (both optional `binary_sensor`). |
| `show_status`, `show_open`, `show_fault`, `show_zones` | Show the badge, the two counter tiles and the zone chips (default true). |
| `animations` | Set false to disable the blinking. |

## Keys

With an alarm panel, the keypad can be used directly:

- **Digits** type the code (shown as dots on the screen, up to 8 digits, cleared after 10 s or on send); **×** clears it.
- **Red padlock**: `alarm_arm_away`. **Green padlock**: `alarm_disarm`. **Stay**: `alarm_arm_home`. **↵**: disarms if the alarm is armed, arms (away) otherwise.
- Arm modes the panel does not support (`supported_features`) are greyed out.
- The typed code is sent with the command (`code`) when there is one. A refused command shows a message on the screen.
- Force, Memory, Bypass and the arrows are decorative.

The code is only typed on the keypad and is never stored in the card configuration.

Recognised statuses (English or French text, or `alarm_control_panel` states): not armed / disarmed / non actif, ready / prêt, armed / actif, armed partially / armed_home / armed_night / actif partiel, entry delay / pending / tempo entrée, exit delay / arming / tempo sortie, intrusion / triggered. Override the displayed words with `labels` (keys `disarmed`, `ready`, `armed`, `armed_partial`, `entry_delay`, `exit_delay`, `intrusion`).

The shared options `language`, `illustration_size`, `transparent`, `tile_background`, `tile_order`, `labels`, `tap_action` and `hold_action` work too.

[← All cards](../../README.md#the-cards)

## Ring Alarm

`model` draws a keypad, base station, panic button or outdoor siren of Ring Alarm, with the states of [ring-mqtt](https://github.com/tsightler/ring-mqtt). Home Assistant's own Ring integration does not support Ring Alarm.

| `model` | Ring product |
|---|---|
| `ring_keypad_2` | Alarm Keypad (2nd Gen) |
| `ring_keypad_1` | Alarm Keypad (1st Gen) |
| `ring_base_2` | Alarm Base Station (2nd Gen) |
| `ring_base_1` | Alarm Base Station (1st Gen) |
| `ring_panic_button` | Alarm Panic Button |
| `ring_siren` | Alarm Outdoor Siren (`entity`: its siren switch, or the alarm panel) |

```yaml
type: custom:appliance-alarm-keypad-card
model: ring_keypad_2
entity: alarm_control_panel.house_alarm
entity_alarm_kind: sensor.house_alarm_info
entity_motion: binary_sensor.hall_keypad_motion
entity_volume: number.hall_keypad_volume
entity_battery: sensor.hall_keypad_battery
entity_tamper: binary_sensor.hall_keypad_tamper
entity_info: sensor.hall_keypad_info
# entity_control: alarm_control_panel.house_alarm   # only this makes the keys live
```

| State | On the drawing |
|---|---|
| disarmed | whole ring in blue, or the shield key lit on a keypad |
| armed home | lower half of the ring in orange, house key |
| armed away | whole ring in red, away key |
| arming | short orange arc turning; the mode it is going to stays faint, its key blinks |
| pending (entry delay) | fast orange arc over a half ring, all number keys lit |
| triggered | red ring, waves and glow, number keys in red, rim of the siren lit in red |
| `entity` an alarm panel (`ring_siren`) | rim orange when armed home, light red when armed away, dashed while arming (red dashes when going to away) or pending |
| `entity` a `switch` (`ring_siren`) | on: the rim lights up red, with a red glow and sound marks |
| `entity_alarm_kind` | *Info* sensor of the alarm panel: green shield, or what set the alarm off (entry delay, intruder, fire, carbon monoxide, panic; with a tick when a person confirmed it, with arrows when it was accelerated). *panic* also lights the panic button |
| `entity_siren_state` | siren sign, and sound marks beside the ring of a base station |
| `entity_panic_police`, `entity_panic_fire` | signs, and the red keys of a keypad |
| `entity_motion` (keypad) | someone is near: number keys in blue, blue arcs below |
| `entity_chirps` | note, crossed out when the keypad chirps are off |
| `entity_volume` | loudspeaker with a level bar, crossed out at 0 |
| `entity_signal` | Wi-Fi bars: category, dBm (steps at -75, -65 and -50) or % |
| `entity_battery` | battery filled to its level: green, orange below 50 %, red and blinking when low, with a bolt while it charges (`batteryStatus` of `entity_info`) |
| `entity_tamper` | closed case in green, open case in red and blinking when the device was opened or removed |
| `entity_info` | *Info* sensor of the device: plug on a base station, red and crossed out when the mains fail; radio waves on the others |

The 2nd generation lights up as the real devices do. `ring_keypad_2`: the key of the mode in blue (disarmed) or red (home, away), a red bar under these keys during the entry and exit delay, the number keys and the detector when someone is near, a battery sign (yellow, red, or green while it charges) and a network sign (red when the connection is lost) under the name. `ring_base_2`: the ring behind the grille in blue (disarmed) or red (home, away), filling up during the exit delay and blinking during the entry delay and an alarm; a shield beside it shows which mode it is.

An entity that is `unknown` shows its sign with a question mark, an `unavailable` one with a red cross, and the device turns grey when its main entity gives nothing. The signs only show for the entities you set. The device never moves or changes size with a state.

On these models the keys do nothing until you set `entity_control`, even when `entity` is an alarm panel. The siren and the panic keys are only shown: the card never switches them.

## eufy T8960 Keypad (read-only)

`model: eufy_keypad_t8960` is the exact white, straight-on keypad. Its depicted keys are decorative; no command is sent, even if `entity_control` is present. Map actual `entity_battery` (battery-low binary or actual percent) and/or `entity_charging` (charging binary sensor). Optionally map `entity` to the actual HomeBase alarm state; that represents the **system**, not an inferred local keypad mode. With no alarm entity, no alarm mode is shown. Unknown battery readings do not become a percentage. [Source and HA compatibility ledger](../eufy-keypad-readonly-sources.md). Native mode discards all custom actions and extra controls; all legacy modes remain unchanged.

![Actual built Eufy keypad states](../eufy-keypad-readonly-category.gif)
