# Hydro fireplace

`custom:appliance-hydro-fireplace-card`

![Hydro fireplace card: off, burning, embers, overheat](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/864-insert-bouilleur.gif)

**Hydro fireplace** (wood-burning fireplace insert with a boiler, hydro stove): the insert with its wide glass door, logs and flames, the flue, the supply pipe through the circulation pump to the domestic hot water tank and a radiator, and the return pipe. The pipes and the tank take the colour of the water temperature (blue when cold, orange then red when hot), the tank display shows the hot water temperature and the circulation pump spins when it runs. States: off (cold), burning (flames, smoke), embers (fire out, water still warm) and overheat (alert, blinking supply pipe).

Every entity is optional. Without a status entity, the state is deduced from the supply temperature and the circulation pump: burning above `active_temp` (40 °C) or while the pump runs, embers above `cool_temp` (30 °C), off below. Overheat is raised when the supply or return goes above `overheat_temp` (90 °C), whatever the status entity says.

## Options

`device`: choose the device (or several) and the card finds the entities by itself: `entity_power`, `entity_energy`, `entity_status`, `entity_return_temp`, `entity_dhw_temp`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

Every value tile can be hidden with its `show_…` option, and `language` forces the language. Temperatures follow `temperature_unit: C|F`, otherwise the unit of Home Assistant.

- `entity_status` (binary_sensor, climate or text: on / burning / embers / off / overheat…). When it says off but the supply is still above `cool_temp`, the card shows the embers.
- `entity_supply_temp` (flow), `entity_return_temp`, `entity_dhw_temp` (hot water tank)
- `entity_circulator`: circulation pump, as a switch / binary_sensor (on / off) or a power sensor (running above `circulator_threshold`, 5 W)
- `entity_power` (heat output), `entity_energy`, `entity_runtime` (operating hours)
- `active_temp` (40 °C), `cool_temp` (30 °C), `overheat_temp` (90 °C), `circulator_threshold` (5 W)
- `show_status`, `show_supply`, `show_return`, `show_dhw`, `show_circulator`, `show_power`, `show_energy`, `show_runtime`, `animations`, `labels`, `illustration_size`, `transparent`, `tap_action`, `hold_action`

```yaml
type: custom:appliance-hydro-fireplace-card
name: Living room insert
entity_supply_temp: sensor.insert_supply_temperature
entity_return_temp: sensor.insert_return_temperature
entity_dhw_temp: sensor.hot_water_tank_temperature
entity_circulator: switch.insert_circulation_pump
entity_runtime: sensor.insert_operating_hours
overheat_temp: 85
```

[← All cards](../../README.md#the-cards)
