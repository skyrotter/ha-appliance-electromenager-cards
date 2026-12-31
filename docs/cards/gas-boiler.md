# Gas boiler

`custom:appliance-gas-boiler-card`

**Gas boiler**: wall-mounted gas boiler, no background. Blue flames on the burner rail (sized by modulation), flue gas, pressure gauge, and flow/return copper pipes that turn from blue to red with temperature, with water flowing when the pump runs. Hot-water (DHW) and heating modes, low/high pressure and flow-too-hot alerts.

## Options

`device`: choose the device (or several) and the card finds the entities by itself: `entity_power`, `entity_energy`, `entity_status`, `entity_flame`, `entity_gas`, `entity_flow_temp`, `entity_return_temp`, `entity_pressure`, `entity_modulation`, `entity_outdoor_temp`, `entity_hot_water_temp`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

Every value tile can be hidden with its `show_…` option, and `language: fr|en|de|it|es|nb|nl|pl|ro|ru|sr|sr-Latn` forces the language. Temperatures follow `temperature_unit: C|F`, otherwise the unit of Home Assistant: each sensor is converted from its own unit, and temperature thresholds are entered in that unit (the defaults below are in °C and are converted, e.g. 40 °C → 104 °F).

- `entity_status` (climate or text: heating / dhw / standby / alarm…)
- `entity_flame` (binary_sensor)
- `entity_power`
- `entity_energy`
- `entity_gas` (m³ or kWh)
- `entity_cost` or `price_per_unit`
- `entity_flow_temp`
- `entity_return_temp`
- `entity_pressure` (bar)
- `entity_modulation` (%)
- `entity_hot_water_temp`, `entity_cold_water_temp`: hot and cold water temperatures, shown on the hot (red) and cold (blue) water pipes and as tiles
- `entity_circulator`: hot water circulation pump (switch, binary sensor, or power sensor in W: running above `circulator_threshold`, default 2 W). While it runs, a circulation loop between the hot and cold water pipes is animated
- `entity_circulation_temp`: circulation return temperature (tile, and shown on the loop while the pump runs)
- `threshold` (default 15 W)
- `off_threshold` (off below, standby above, default 0.5 W)
- `pressure_min` / `pressure_max` (default 1–2.5 bar)
- `flow_temp_max` (default 80 °C)
- `show_power`
- `show_energy`
- `show_gas`
- `show_cost`
- `show_temps`
- `show_pressure`
- `show_modulation`
- `show_water_temps` (hot / cold water temperatures)
- `show_circulator` (circulation tile)
- `show_status`

## Vaillant ecoTEC plus (photo)

<p align="center"><img src="../vaillant-ecotec-plus.gif" width="360" alt="Vaillant ecoTEC plus: standby, heating, hot water, low pressure, fault"></p>

`model: vaillant_ecotec_plus` shows a photo of the boiler with its pipes, expansion vessel and wall unit, animated:

- **Screen**: flow temperature in large digits, outdoor temperature (`entity_outdoor_temp`) and the time in the top bar, green leaf lit while the burner runs.
- **Pipes**: the red heating pipe is animated while the circuit runs; the hot water pipe (red valve) and the cold water pipe (blue valve) are animated in hot water mode, and the return pipe while heating.
- **Flue**: a condensation plume rises while the burner runs.
- **Wall unit**: the LED bar follows the modulation, turns dim in standby and blinks red on a fault.
- **Expansion vessel**: the water pressure is shown above it, in red when out of range.
- **Hot and cold water**: their temperatures (`entity_hot_water_temp`, `entity_cold_water_temp`) are shown on the red and blue pipes. While the circulation pump runs (`entity_circulator`), a red bridge between both pipes is animated, with the return temperature (`entity_circulation_temp`).

<p align="center"><img src="../gas-boiler-circulation.gif" width="560" alt="Hot and cold water temperatures and circulation loop"></p>

```yaml
type: custom:appliance-gas-boiler-card
model: vaillant_ecotec_plus
entity_status: sensor.house_circuit_0_state
entity_flow_temp: sensor.house_circuit_0_current_flow_temperature
entity_pressure: sensor.house_system_water_pressure
entity_outdoor_temp: sensor.house_outdoor_temperature
entity_room_temp: sensor.house_room_current_temperature   # optional tile
entity_room_target: sensor.house_room_desired_temperature  # optional tile
entity_hot_water_temp: sensor.hot_water_pipe_temperature   # optional
entity_cold_water_temp: sensor.cold_water_pipe_temperature # optional
entity_circulator: switch.hot_water_circulation_pump       # optional
entity_circulation_temp: sensor.circulation_return_temperature  # optional
```

## Worcester Bosch Greenstar 4000 (drawing)

`model: worcester_greenstar_4000` draws the UK combi boiler to scale (case 400 × 724 mm): plain white closed case, round black control panel, flue on top, five pipes below.

![Worcester Bosch Greenstar 4000: heating, hot water, standby, fault, off](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/worcester-greenstar-4000.webp)

- **Round panel**: the flame light at the top is lit while the burner runs. The screen shows the flow temperature, the time, a radiator (heating) or a tap (hot water), and the water pressure on a 0–4 bar strip whose green part goes from `pressure_min` to `pressure_max`. On a fault it shows a warning sign and a red rim.
- **Burner**: the real case has no window, so a soft blue glow shows through it, sized by the modulation.
- **Pipes**, left to right: heating flow, hot water, gas, cold water, heating return. The heating pipes move while heating, the hot and cold water pipes in hot water mode, the gas pipe while the burner runs.
- **Flue**: a condensation plume rises while the burner runs.

With a thermostat as `entity_status` (climate with `hvac_action`) and a burner sensor as `entity_flame`, this model reads a combi boiler: burner on while the thermostat does not ask for heat = hot water; burner off = no flame, even if the flow is still warm or heat is asked for. Do not use a `water_heater` entity as `entity_status`: its state is a mode (`eco`, `high_demand`…), not proof that water is running.

```yaml
type: custom:appliance-gas-boiler-card
model: worcester_greenstar_4000
entity_status: climate.living_room_thermostat
entity_flame: binary_sensor.boiler_burner
entity_flow_temp: sensor.boiler_flow_temperature
entity_pressure: sensor.boiler_water_pressure
entity_modulation: sensor.boiler_modulation
entity_outdoor_temp: sensor.outdoor_temperature
entity_gas: sensor.boiler_gas_today    # optional
entity_cost: sensor.boiler_cost_today  # optional
```

[← All cards](../../README.md#the-cards)
