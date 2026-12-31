# Oil furnace

`custom:appliance-oil-furnace-card`

![Oil furnace card: off, igniting, heating, post-purge](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/867-chaudiere-fioul.gif)

**Oil furnace** (heating oil boiler): the boiler cabinet with its flame porthole, the burner with its motor and fan on the side, the flue and the heating oil tank with its level. States: off, standby, igniting (spark, small flames), heating (flames sized by `entity_modulation`), post-purge (fast fan, fading embers) and fault (reset button blinking red). The tank turns red below `oil_alert`.

Every entity is optional. Without a status entity, the state is deduced from the power: above `ignition_threshold` (60 W) igniting, above `threshold` (15 W) heating, above `off_threshold` (0.5 W) standby.

## Options

`device`: choose the device (or several) and the card finds the entities by itself: `entity_power`, `entity_energy`, `entity_cost`, `entity_status`, `entity_flame`, `entity_temp`, `entity_room_temp`, `entity_flue_temp`, `entity_pressure`, `entity_modulation`, `entity_burner_hours`, `entity_burner_starts`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

Every value tile can be hidden with its `show_…` option, and `language` forces the language. Temperatures follow `temperature_unit: C|F`, otherwise the unit of Home Assistant.

- `entity_status` (climate or text: ignition / heating / purge / standby / off / fault…)
- `entity_flame` (binary_sensor)
- `entity_power`, `entity_energy`
- `entity_oil_level`: tank level in **%**, or in **L / gal / m³** (then set `tank_capacity` so the tank can be drawn; with a %, `tank_capacity` adds the volume)
- `volume_unit`: `L` or `gal` for the volumes shown (level, oil used). By default follows Home Assistant's unit system (US customary → gallons). `tank_capacity` is in that unit, and a sensor in L or gal is converted. `price_per_gallon` is the gallon counterpart of `price_per_liter`
- `entity_oil_used` (L), `entity_cost` or `price_per_liter`
- `entity_temp` (boiler water), `entity_room_temp`, `entity_flue_temp`
- `entity_pressure` (bar): alert below `pressure_low` (0.8 bar)
- `entity_modulation` (%)
- `entity_burner_hours`, `entity_burner_starts`
- `threshold` (15 W), `ignition_threshold` (60 W), `off_threshold` (0.5 W), `oil_alert` (15 %), `pressure_low` (0.8 bar), `flue_temp_max` (300 °C)
- `show_status`, `show_power`, `show_energy`, `show_oil`, `show_oil_used`, `show_cost`, `show_temps`, `show_room`, `show_pressure`, `show_hours`, `show_starts`, `animations`, `labels`, `illustration_size`, `transparent`, `tap_action`, `hold_action`

```yaml
type: custom:appliance-oil-furnace-card
name: Oil boiler
entity_status: sensor.boiler_status
entity_power: sensor.boiler_power
entity_oil_level: sensor.oil_tank_level
tank_capacity: 1000
entity_temp: sensor.boiler_water_temperature
entity_flue_temp: sensor.boiler_flue_temperature
entity_pressure: sensor.boiler_pressure
entity_burner_hours: sensor.burner_hours
```

[← All cards](../../README.md#the-cards)
