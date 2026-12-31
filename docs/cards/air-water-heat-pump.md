# Air-to-water heat pump (2 zones)

`custom:appliance-air-water-heat-pump-card`

**Air-to-water heat pump with two heating zones**: the outdoor unit (fan and air flow), the indoor module, then two circuits, each with its circulation pump: zone 1 (radiators) and zone 2 (underfloor heating). The fan spins while the compressor runs (faster with `entity_demand`), the flow pipes are red and the return pipes blue, and the water of a zone flows while its circulator runs. When the 3-way valve is on (hot water), both zones are dimmed and stop, and the badge shows *Hot water*. The COP comes from `entity_cop`, or is computed from the heat output (`entity_heat_power`) and the electric power (`entity_power`).

Without a status entity, the compressor runs when `entity_frequency` is above `frequency_threshold` (otherwise `entity_power` above `threshold`, otherwise `entity_heat_power` above 0). Without circulator entities, both zones flow while the compressor runs.

## Options

`device`: choose the device (or several) and the card finds the entities by itself: `entity_status`, `entity_power`, `entity_heat_power`, `entity_cop`, `entity_frequency`, `entity_demand`, `entity_outdoor_temp`, `entity_flow_temp`, `entity_return_temp`, `entity_dhw_temp`, `entity_dhw_target`, `entity_buffer_temp`, `entity_energy`, `entity_heat_energy`, `entity_pump_1`, `entity_pump_2`, `entity_valve`, `entity_backup`, `entity_immersion`, `entity_boiler`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

Every group of tiles can be hidden with its `show_…` option, and `language: fr|en|de|it|es|nb|nl|pl|ro|ru|sr|sr-Latn` forces the language. Tile names (and the zone names, with `zone1` and `zone2`) can be renamed with `labels`, for example `labels: { zone1: Radiators, zone2: Floor }`. Temperatures follow `temperature_unit: C|F`, otherwise the unit of Home Assistant.

- `entity_status` (climate, water_heater or text: heating / hot water / cooling / off / fault…)
- `entity_heat_power` (heat output, W or kW)
- `entity_power` (electric power, W or kW)
- `entity_cop` (otherwise computed: heat output / electric power while the compressor runs)
- `entity_frequency` (compressor frequency, Hz)
- `entity_demand` (demand, %)
- `entity_flow_temp`
- `entity_return_temp` (ΔT shown)
- `entity_dhw_temp` (hot water tank: a sensor, or a `water_heater` whose current temperature is read)
- `entity_dhw_target` (optional: hot water setpoint, a sensor / `number`, or a `water_heater` whose target is read): setpoint tile
- `entity_buffer_temp` (buffer tank)
- `entity_outdoor_temp`
- `entity_energy` (electric, Wh, kWh or MWh, shown in kWh)
- `entity_heat_energy` (heat produced)
- `entity_pump_1` and `entity_pump_2` (circulators of zone 1 and zone 2: binary_sensor, switch or a numeric sensor, running above 0)
- `entity_valve` (3-way valve: on = hot water)
- `entity_backup`, `entity_immersion` and `entity_boiler` (backup heater, immersion heater, boiler: shown as On / Off)
- `threshold` (compressor running above this electric power, default 100 W, used without `entity_frequency`)
- `frequency_threshold` (compressor running above this frequency, default 0 Hz)
- `standby_threshold` (W, default 0 = off): without a status entity, an electric power above this value (but below `threshold`) shows **Standby** instead of **Off**, and keeps the flow temperature on the module display. For a heat pump that stays powered (about 27 W) while waiting for a heat demand
- `zones` (`1` or `2`, default `2`): `1` hides the second zone (circulator, pipes, emitter and label)
<p align="center"><img src="../1009-heat-pump-dhw.gif" width="900" alt="Air-to-water heat pump with a heating zone and a hot water tank zone"></p>

- `zone1_type`, `zone2_type` (`radiator`, `floor` or `dhw`, defaults `radiator` and `floor`): the emitter drawn for each zone, e.g. `floor` for both zones with two underfloor heating manifolds. `dhw` draws the **hot water tank** with its coil, the `entity_dhw_temp` value on it and the water colour from cold blue (25 °C) to hot red (60 °C). In hot water mode (status `dhw` or `entity_valve` on) the flow goes to the tank and the heating zone is greyed out; in heating mode the heating zone runs and the tank stays idle. With `entity_pump_N` set on the tank zone, its flow follows that pump. Zone label defaults to « Hot water » (`labels: { zone2: … }` to change it).

```yaml
type: custom:appliance-air-water-heat-pump-card
entity_status: sensor.heat_pump_compressor_status
entity_flow_temp: sensor.heat_pump_flow_temperature
entity_return_temp: sensor.heat_pump_return_temperature
entity_dhw_temp: sensor.heat_pump_dhw_temperature
zones: 2
zone1_type: radiator
zone2_type: dhw
labels:
  zone1: Heating circuit 1
```
- `show_status`
- `show_heat`
- `show_power`
- `show_cop`
- `show_compressor` (frequency and demand)
- `show_temps` (flow, return, ΔT, hot water tank, buffer tank, outdoor)
- `show_energy`
- `show_backup` (backup heater, immersion heater, boiler)
- `animations`

**LG**: `model: lg_…` draws an LG THERMA V heat pump (R290 and R32 Monobloc, Split, Hydrosplit, IWT), with every state of LG ThinQ and SmartThinQ: see [LG water heaters, heat pump, water purifier, ceiling fan and plants](lg-home.md).

[← All cards](../../README.md#the-cards)

Long custom `labels` wrap on two lines in the tiles instead of being cut off (the full label is also shown as a tooltip).
