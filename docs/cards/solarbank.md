# Anker Solix solar battery (Solarbank 2 / 3 / 4 + Power Dock)

`custom:appliance-solarbank-card`

<p align="center"><img src="../609-anker-solix.gif" width="360" alt="Anker Solix Solarbank 3 Pro card"> <img src="../609-anker-solix-4.gif" width="360" alt="Anker Solix Solarbank 4 Pro card"></p>

By default (`style: photo`) the card shows the cut-out photos of the **Solarbank**, its **expansion batteries** stacked below and the **Power Dock**, with a state-coloured halo and a floor reflection: the light bar of the Solarbank becomes the charge gauge, the six Power Dock LEDs chase while power goes to the home, and animated current lines link the solar node, the battery, the Power Dock and the output node. `style: illustration` keeps the drawn version below.

Drawn version: **Anker Solix Solarbank 2 / 3 / 4** on its **Power Dock**, with up to 5 **expansion batteries** stacked on top: solar panels on the left, house on the right. Every module fills from the bottom up with the state of charge (green → orange → red when low), the dock LED shows the state (charging, supplying the house, solar direct, standby, fault, offline) and the flows move along the cables: yellow from the panels to the battery, blue from the dock to the house, faster as the power rises.

Made for the [Anker Solix integration](https://github.com/thomluther/ha-anker-solix) (all entities are optional, pick the ones your system provides):

```yaml
type: custom:appliance-solarbank-card
name: Solarbank 3 Pro
entity_soc: sensor.solarbank_3_e2700_pro_state_of_charge
entity_solar: sensor.solarbank_3_e2700_pro_solar_power
entity_output: sensor.solarbank_3_e2700_pro_ac_socket_power
entity_battery_power: sensor.solarbank_3_e2700_pro_battery_power
entity_home: sensor.system_home_load
entity_third_party: sensor.system_third_party_pv_power
entity_daily_yield: sensor.system_solar_yield_today
entity_total_yield: sensor.system_solar_yield_total
entity_capacity: sensor.solarbank_3_e2700_pro_capacity
entity_expansion: sensor.solarbank_3_e2700_pro_expansion_packs
entity_mode: select.system_usage_mode
entity_error: sensor.solarbank_3_e2700_pro_error_code
entity_cloud: binary_sensor.system_cloud_status
```

## Several Solarbanks on one Power Dock

The Power Dock takes up to 4 Solarbanks that work as one system. List them in `units`: as in a real installation, the Power Dock hangs on the wall, centred above the Solarbanks, and each Solarbank has its own photo (model and expansion batteries), charge gauge and animated cable up to the Power Dock (blue while it supplies, green while it charges). Under each one: its name, its solar power and, with `entity_ac_socket`, the power of its backup AC socket. With `smart_meter`, the Power Dock feeds an electrical panel holding the Smart Meter, then the home output. A row per Solarbank under the picture sums up its charge, solar and output.

<p align="center"><img src="../609-anker-solix-units.gif" width="520" alt="Three Solarbanks on a Power Dock"></p>

The tiles show the whole system: the top-level entities (`entity_soc`, `entity_solar`, `entity_output`, `entity_battery_power`, `entity_capacity`…) are those of the Power Dock / system. Left empty, the card adds up the powers of the units and averages their charge, weighted by their capacity (`entity_capacity` / `capacity_wh` of each unit, otherwise by their number of modules).

```yaml
type: custom:appliance-solarbank-card
name: Power Dock
entity_output: sensor.system_ac_output_power   # optional: otherwise the sum of the units
units:
  - name: Solarbank 4
    model: solarbank4
    expansion: 1
    entity_soc: sensor.solarbank_4_e5000_pro_state_of_charge
    entity_solar: sensor.solarbank_4_e5000_pro_solar_power
    entity_output: sensor.solarbank_4_e5000_pro_ac_socket_power
  - name: Solarbank 3
    model: solarbank3
    expansion: 1
    entity_soc: sensor.solarbank_3_e2700_pro_state_of_charge
    entity_solar: sensor.solarbank_3_e2700_pro_solar_power
    entity_output: sensor.solarbank_3_e2700_pro_ac_socket_power
  - name: Solarbank 2
    model: solarbank2
    expansion: 1
    entity_soc: sensor.solarbank_2_e1600_pro_state_of_charge
    entity_solar: sensor.solarbank_2_e1600_pro_solar_power
    entity_output: sensor.solarbank_2_e1600_pro_ac_socket_power
```

In the visual editor each Solarbank is an item of the `units` list with its own model, expansion batteries and entities. In YAML the keys are `entity_soc`, `entity_solar`, `entity_output`… (not `entity:`), and `model` / `expansion` are set per unit, so different models can be mixed.

The expansion batteries do not have to match the Solarbank: `battery: bp2700` (BP1600 / BP2700), `battery: bp5000` or `battery: bp7000` sets their model, per unit or for the whole card (default: the one that goes with the Solarbank). For example a Solarbank 4 Pro on a BP2700, a Solarbank 2 Pro on a BP2700 and a Solarbank 3 Pro on a BP5000.

Each unit accepts `name`, `battery`, `model`, `expansion` / `entity_expansion`, `entity_soc`, `entity_solar`, `entity_output`, `entity_battery_power` (otherwise solar − output), `invert_power`, `entity_capacity` / `capacity_wh`, `entity_ac_socket` (power of the backup AC socket of the Solarbank 3 / 4, e.g. `sensor.solarbank_4_e5000_pro_ac_steckdose`). `units` is ignored with `style: illustration`.

## Options

`device`: choose the device (or several) and the card finds the entities by itself: `entity_soc`, `entity_solar`, `entity_output`, `entity_battery_power`, `entity_home`, `entity_third_party`, `entity_daily_yield`, `entity_total_yield`, `entity_forecast`, `entity_capacity`, `entity_expansion`, `entity_mode`, `entity_savings`, `entity_co2`, `entity_error`, `entity_cloud`, `entity_ac_socket`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

| Option | Default | Role |
|---|---|---|
| `model` | `solarbank3` | Photo version: `solarbank2` (Solarbank 2 Pro + BP1600), `solarbank3` (Solarbank 3 Pro + BP2700) `solarbank4` (Solarbank 4 Pro + BP5000) or `solarbank_max` (Solarbank Max AC, 7 kWh, + BP7000 of 7 kWh each, up to 5). The screen of the Solarbank 4 Pro and Max AC shows the live solar input, charge and output |
| `units` | | Several Solarbanks on one Power Dock (1 to 4), see below. Visual list in the editor (recent Home Assistant), or YAML |
| `show_dock` | `false` | A single Solarbank works without the Power Dock (it is only needed from two Solarbanks), so it is hidden by default and the output leaves the Solarbank directly. `true` shows the dock and its LEDs. Photo style, without `units` |
| `entity_ac_socket` | | Power of the **backup AC socket** of the Solarbank 3 / 4 (W): socket icon and power next to the Solarbank, lit while it supplies. Photo style (per unit with `units`) |
| `smart_meter` | | `1` or `2`: shows the **Anker Solix Smart Meter 1 / 2** (cut-out photo) above the dock (in an electrical panel before the house output with `units`), with its grid power from `entity_meter` (sensor, W or kW). Photo style |
| `show_units` | `true` | One row per Solarbank under the picture (`units`) |
| `style` | `photo` | `photo` (product photos) or `illustration` (drawing with panels and house) |
| `entity_soc` | | Charge level (%) |
| `entity_solar` | | Solar power (W) |
| `entity_output` | | Power sent to the home (W) |
| `entity_battery_power` | | Battery power (W), positive while charging. Without it, solar − output is used |
| `invert_power` | `false` | Invert the sign of the battery power |
| `entity_home`, `entity_third_party` | | Home consumption and third-party solar power |
| `entity_daily_yield`, `entity_total_yield`, `entity_forecast` | | Yield today, total, solar forecast (Wh / kWh) |
| `entity_capacity` / `capacity_wh` | | Total capacity, used for the time to full / empty |
| `entity_expansion` / `expansion` | `0` | Number of expansion batteries (0-5): draws that many extra modules |
| `entity_mode`, `entity_savings`, `entity_co2` | | Usage mode, savings, CO₂ saved |
| `entity_error` | | Error code: anything other than 0 / off / ok turns the card to fault |
| `entity_cloud` | | Cloud connection: offline shows a warning |
| `threshold` | `10` | Activity threshold (W) |
| `max_power` | `1200` | Power at which the flows are fastest (W) |
| `low_threshold` | `15` | Charge below which the fill turns orange (red below half) |
| `show_*` | `true` | Hide a tile: `show_soc`, `show_solar`, `show_output`, `show_battery_power`, `show_home`, `show_third_party`, `show_daily`, `show_total`, `show_forecast`, `show_capacity`, `show_time`, `show_mode`, `show_savings`, `show_co2`, `show_status` |
| `compact`, `animations` | `false`, `true` | Compact layout, disable the animations |

The usual options (`name`, `labels`, `icons`, `illustration_size`, `extra_tiles`, `tile_order`, tap / hold actions, `language`) are available too.
