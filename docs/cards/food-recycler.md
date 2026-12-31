# Food waste recycler

`custom:appliance-food-recycler-card`

<p align="center"><img src="../1059-food-recycler.gif" width="720" alt="Food waste recycler card: grinding, drying, finished, lid open, self-cleaning; also with the tiles on the right"></p>

**Kitchen food waste recycler** (grinds and dries), drawn from the Dreame SF25 WiFi but usable with any similar appliance, even behind a plain smart plug. The large round window shows what happens in the bucket: pieces and blades while grinding, hot powder and steam while drying, water and bubbles during self-cleaning, dry powder when it is finished.

With the [Dreame SF25 Waste Disposer](https://github.com/maestrea76/HA-Dreame-SF25-WiFi-Integration) integration (HACS), adding the card fills in the entities it recognises; check them in the editor.

## Options

`device`: choose the device (or several) and the card finds the entities by itself: `entity_power`, `entity_energy`, `entity_temperature`, `entity_humidity`, `entity_status`, `entity_running`, `entity_program`, `entity_time`, `entity_error`, `entity_lid`, `entity_filter`, `entity_filter_days`, `entity_child_lock`, `entity_silent`. Never filled by itself, because it can switch, open or restart something: `entity_pause`, `entity_resume`, `entity_wake`, `entity_open`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

All entities are optional, but the card needs at least `entity_status`, `entity_running` or `entity_power`.

- `entity_status`: text sensor with the state. Words such as grinding, drying, cleaning, cooling, paused, finished, standby, sleeping (or suspended) or error are recognised (also in French, partly in German)
- `entity_running`: `binary_sensor`, `on` = running
- `entity_program`: `select` with the programs, shown as a menu. It also tells drying from self-cleaning when the state only says "working". The SF25 "grinding" program grinds, then dries, without telling which: the card then shows "Running" with both
- `entity_power` and `threshold` (default `10` W): power tile. Without state or running sensor, the appliance is running above the threshold
- `entity_time`: time left, shown under the window
- `entity_error`, `entity_lid`: warnings (error, lid open)
- `entity_filter` (% left), `entity_filter_days`: filter tile. `filter_alert` (default `10`): warning at or below this value
- `entity_temperature`, `entity_humidity`, `entity_energy`: tiles
- `entity_pause`, `entity_resume`, `entity_wake`, `entity_open`: `button` or `script`. Each one appears when it is useful. Opening the lid asks for confirmation while running or from 50 °
- `entity_child_lock`, `entity_silent`: `switch`
- `tiles_position: right`: appliance on the left, controls and tiles on the right
- `show_status`, `show_controls`, `show_remaining`, `show_temperature`, `show_humidity`, `show_filter`, `show_power`, `show_energy`
- `compact`, `language`, `labels`, `extra_tiles`, `extra_controls`, `illustration_size`, `transparent`, `animations`, `tap_action`, `hold_action`

"Finished" is kept until the lid is opened or the next cycle starts. The dashboard must be open when the cycle ends, unless the appliance itself reports a finished state.

```yaml
type: custom:appliance-food-recycler-card
name: Dreame SF25
entity_status: sensor.sf25_status
entity_running: binary_sensor.sf25_running
entity_program: select.sf25_program
entity_time: sensor.sf25_remaining_time
entity_lid: binary_sensor.sf25_lid
entity_error: sensor.sf25_error
entity_temperature: sensor.sf25_temperature
entity_humidity: sensor.sf25_humidity
entity_filter: sensor.sf25_carbon_filter_life
entity_filter_days: sensor.sf25_carbon_filter_remaining
entity_power: sensor.sf25_power
entity_energy: sensor.sf25_energy
entity_pause: button.sf25_pause
entity_resume: button.sf25_resume
entity_wake: button.sf25_wake
entity_open: button.sf25_open_lid
entity_child_lock: switch.sf25_child_lock
entity_silent: switch.sf25_silent_mode
```

With a smart plug only:

```yaml
type: custom:appliance-food-recycler-card
name: Food recycler
entity_power: sensor.food_recycler_power
threshold: 10
```

[← All cards](../../README.md#the-cards)
