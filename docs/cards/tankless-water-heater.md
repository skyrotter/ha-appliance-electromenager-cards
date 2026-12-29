# Tankless water heater

`custom:appliance-tankless-water-heater-card`

![Tankless water heater card: stages switching on with the flow](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/tankless-water-heater.gif)

**Tankless water heater** (multi-stage electric instantaneous water heater, 11-27 kW): the cabinet with its copper heating chambers (1 to 4, one per breaker), the cold water inlet on the right (blue), the hot water outlet on the left (red), the red display and a row of breakers. Each chamber glows and its breaker light turns red while its stage heats, and water flows in the pipes. The display shows the outlet temperature, otherwise the power in kW while heating, with a shower head. States: heating (with the number of active stages, e.g. « Heating · 2/3 »), standby and unavailable.

Every entity is optional. Made for a power monitor with one channel per circuit (Emporia Vue, Shelly EM, IoTaWatt…): a stage heats when its power goes above `stage_threshold` (50 W). With a single total power sensor (`entity_power`), the card shows heating / standby without the stages. The card editor finds circuits named like « water heater circuit 1 power » / « … daily energy ».

## Options

`device`: choose the device (or several) and the card finds the entities by itself: `entity_power`, `entity_energy`, `entity_outlet_temp`, `entity_flow`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

Every value tile can be hidden with its `show_…` option, and `language` forces the language. Temperatures follow `temperature_unit: C|F`, otherwise the unit of Home Assistant.

- `stage_1_power` … `stage_4_power`: power of each stage (W or kW)
- `stage_1_energy` … `stage_4_energy`: energy of each stage (Wh, kWh, MWh), added up in the energy tile
- `stage_count`: number of chambers drawn (1-4), by default the highest configured stage (3 without any)
- `stage_threshold` (50 W)
- `entity_power`, `entity_energy`: total power / energy, instead of the sum of the stages
- `entity_outlet_temp`, `entity_inlet_temp`, `entity_flow`
- `price_per_kwh` (number or entity): cost of the energy, `currency`
- `show_status`, `show_power`, `show_stages`, `show_energy`, `show_cost`, `show_outlet`, `show_inlet`, `show_flow`, `animations`, `labels`, `extra_tiles`, `illustration_size`, `transparent`, `tap_action`, `hold_action`

```yaml
type: custom:appliance-tankless-water-heater-card
name: Water heater
stage_1_power: sensor.water_heater_circuit_1_50a_power
stage_1_energy: sensor.water_heater_circuit_1_50a_daily_energy
stage_2_power: sensor.water_heater_circuit_2_50a_power
stage_2_energy: sensor.water_heater_circuit_2_50a_daily_energy
stage_3_power: sensor.water_heater_circuit_3_50a_power
stage_3_energy: sensor.water_heater_circuit_3_50a_daily_energy
price_per_kwh: 0.16
```

[← All cards](../../README.md#the-cards)
