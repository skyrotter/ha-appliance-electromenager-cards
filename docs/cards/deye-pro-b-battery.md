# Deye SE-G5.1 Pro-B battery (stackable modules)

`custom:appliance-deye-pro-b-battery-card`

<p align="center"><img src="../deye-pro-b-battery.gif" width="420" alt="Stack of three Deye SE-G5.1 Pro-B modules: charging, discharging, one module switched off"></p>

Drawing of the **Deye SE-G5.1 Pro-B** rack battery on its feet. The modules stack: the feet of each one rest on the module below and the power cables link them, with energy flowing one way when charging and the other when discharging (faster with more power). Each module shows:

- **the charge in %** and the state on a display (added to the drawing, the real unit has none), and on its 5 charge LEDs (20 % each, the last one blinks while charging)
- **a 3-colour health light** (`SOH`): green, orange or red (blinking). It stays dark without `entity_health` or when the health is unknown
- **the on / off switch**: the rocker and the yellow breaker levers follow `entity_switch`. A module that is off has a dark display, no LED and no flow. The switch only shows the state: a click does not turn the battery off

## One reading for the whole stack

```yaml
type: custom:appliance-deye-pro-b-battery-card
count: 2
entity_soc: sensor.battery_soc
entity_power: sensor.battery_power        # positive = charging, otherwise invert_power: true
entity_temperature: sensor.battery_temperature
entity_health: sensor.battery_soh
entity_switch: binary_sensor.battery_on
```

## One reading per module

Lists go from the top module to the bottom one.

```yaml
type: custom:appliance-deye-pro-b-battery-card
entity_power: sensor.battery_power
entity_module_soc:
  - sensor.battery_1_soc
  - sensor.battery_2_soc
  - sensor.battery_3_soc
entity_health:
  - sensor.battery_1_soh
  - sensor.battery_2_soh
  - sensor.battery_3_soh
entity_switch:
  - binary_sensor.battery_1_on
  - binary_sensor.battery_2_on
  - binary_sensor.battery_3_on
```

The entity names above are examples: use the ones of your integration.

## Options

`device`: choose the device (or several) and the card finds the entities by itself: `entity_temperature`, `entity_soc`, `entity_power`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

| Option | Default | Description |
|---|---|---|
| `count` | `1` | Number of modules (1 to 8, on two columns above 4). A longer list of sensors adds the missing modules |
| `module_columns` | auto | `1` stacks all the modules in one column, `2` splits them on two. Not set: two columns above 4 modules |
| `entity_soc` | | Charge of the battery (%), shown on every module without `entity_module_soc`. When it is not set, the average of `entity_module_soc` is used |
| `entity_module_soc` | | Charge of each module (%), a list |
| `entity_power` | | Power, positive = charging (`invert_power: true` if yours is reversed). W, kW and MW are converted |
| `entity_charge_power` / `entity_discharge_power` | | Two separate sensors, used when `entity_power` is not set |
| `entity_health` | | Battery health, one sensor for all the modules or a list: SOH in %, a `binary_sensor` (on = problem) or a text state (normal, warning, fault…). The **Health** tile shows the worst one |
| `health_warn` / `health_bad` | `80` / `60` | The light turns orange / red below these SOH values (%) |
| `entity_switch` | | On / off state (`switch`, `input_boolean`, `binary_sensor` or `sensor`), one for all the modules or a list. Not set: drawn on. Unavailable: the switch is faded |
| `entity_energy` | | Stored energy (kWh), otherwise charge × capacity |
| `entity_temperature` | | Battery temperature |
| `capacity_kwh` | 5.12 per module | Total capacity, for the energy and the time to full / empty |
| `max_power` | `5000` | Power (W) at which the flow is the fastest |
| `low_threshold` | `15` | Low battery badge (whole battery or any single module) and red LEDs at or below this charge (%) |
| `status_position` | `auto` | `auto` (the state moves below the drawing on narrow cards), `inside` or `below` |
| `show_power`, `show_energy`, `show_temperature`, `show_health`, `show_time` | `true` | Hide a tile |
| `labels` | | Own tile names: `power`, `energy`, `temp`, `health`, `full`, `empty` |

The [common options](../configuration.md) (`tiles_position`, `extra_tiles`, `illustration_size`, `tap_action`…) also apply.

[← All cards](../../README.md#the-cards)
