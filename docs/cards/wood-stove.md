# Wood stove

`custom:appliance-wood-stove-card`

![Wood stove card: ignition, burn level, door open, add wood, overheat](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/wood-stove.gif)

**Wood stove** (freestanding log burner that heats the room by air, no water circuit): the steel stove with its glass door, logs and flames, the flue with rising smoke and warm air on the sides. Built for HWAM Smart Control (IHS) stoves but works with any stove that exposes a few sensors. States: off, ignition (small, fast flames), burning, embers (glowing logs), add wood (log blinking next to the stove), overheat (red halo, alert) and unavailable. The flames grow with the burn level, or with the stove temperature when there is no burn level. When the door is open, the door swings open on the drawing and an alert is shown.

Every entity is optional. Without a phase entity, the state is deduced from the stove temperature: burning above `burning_temp` (120 °C), embers above `embers_temp` (50 °C), off below. Overheat is raised by `entity_overheating` or when the stove goes above `overheat_temp` (not set by default), whatever the phase says. Add wood is shown when `entity_refill_needed` is on and the stove is not off.

## Options

`device`: choose the device (or several) and the card finds the entities by itself: `entity_stove_phase`, `entity_stove_temp`, `entity_burn_level`, `entity_stove_door`. Never filled by itself, because it can switch, open or restart something: `entity_start_button`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

Every value tile can be hidden with its `show_…` option, and `language` forces the language. Temperatures follow `temperature_unit: C|F`, otherwise the unit of Home Assistant.

- `entity_stove_phase`: phase of the stove (sensor, select). HWAM phases are recognised (`standby` → off, `ignition` / `start` → ignition, `burn` → burning, `glow` → embers), as well as common words in several languages (off, burning, embers, refill, overheat…).
- `phase_map`: your own phase → state mapping, for phases that are not recognised, e.g. `{"Phase 3": embers}`. States: `off`, `ignition`, `burning`, `embers`, `refill`, `overheat`.
- `entity_stove_temp` (stove / firebox temperature), `entity_room_temp`
- `entity_burn_level`: burn level (number or input_number). The − and + buttons set it, between the entity's `min` and `max` (0-5 by default, `burn_min` / `burn_max` to override).
- `entity_refill_needed`, `entity_stove_door`, `entity_overheating` (binary sensors)
- `entity_night_setback` (sensor, binary_sensor or switch)
- `entity_start_button`: button, input_button or script pressed by the « Light » button, shown while the stove is off. It asks for confirmation (`start_confirmation: false` to skip it).
- `burning_temp` (120 °C), `embers_temp` (50 °C), `overheat_temp`
- `show_status`, `show_controls`, `show_stove_temp`, `show_room`, `show_burn_level`, `show_phase`, `show_night`, `animations`, `labels`, `extra_tiles`, `illustration_size`, `transparent`, `tap_action`, `hold_action`

```yaml
type: custom:appliance-wood-stove-card
name: Living room stove
entity_stove_phase: sensor.hwam_stove_phase
entity_stove_temp: sensor.hwam_stove_temperature
entity_room_temp: sensor.hwam_room_temperature
entity_burn_level: number.hwam_burn_level
entity_refill_needed: binary_sensor.hwam_refill_needed
entity_stove_door: binary_sensor.hwam_door_open
entity_overheating: binary_sensor.hwam_overheating
entity_night_setback: sensor.hwam_night_setback
entity_start_button: button.hwam_start
```

[← All cards](../../README.md#the-cards)
