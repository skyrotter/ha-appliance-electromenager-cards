# Thermodynamic water heater

`custom:appliance-thermo-heater-card`

<p align="center"><img src="../thermo-heater.gif" width="376" alt="Thermodynamic water heater card: Green, Boost, Pause and Off modes"></p>

Heat-pump water heater (Ariston Nuos type): cut-out photo with a cut-away of the tank. The tank goes from blue (cold) to red (hot) with the hot water reserve, the **fan spins** in Green and Boost modes (faster in Boost) and the **electric element turns red** in Boost. Drawing by Ppatou.

Every entity is optional. **Modes**: `off`, `pause` (on but not heating), `green` (heat pump) and `boost` (electric element). The mode is read from the entity (`water_heater` operation mode, `select`…): `eco`, `heat_pump`, `green`, `auto`… count as Green; `performance`, `electric`, `boost`, `turbo`… as Boost. Without a recognised mode it is **deduced from the power**: above `boost_above` (1000 W) it is Boost, above `green_above` (150 W) Green, below that Pause. A Green mode drawing more than `boost_above` switches to Boost (the element is on).

`device`: choose the device (or several) and the card finds the entities by itself: `entity_power`, `entity_energy`, `entity`, `entity_temp`, `entity_temp_bottom`, `hot_water_level`, `hot_water_volume`, `entity_pump`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

| Option | What it does |
|---|---|
| `entity` | `water_heater`, `climate` or `switch`: state, operation mode, current and target temperature |
| `entity_mode` | optional `select` / `input_select` / `sensor` giving the mode |
| `entity_power` | power (W) |
| `entity_energy` | energy (kWh, for instance today) |
| `entity_temp` | tank temperature (otherwise the `current_temperature` of `entity`) |
| `entity_target` | target temperature (otherwise the `temperature` of `entity`) |
| `entity_temp_bottom` | bottom-of-tank temperature (extra tile, `show_bottom`) |
| `entity_room_temp` | temperature of the room the water heater stands in, i.e. the air the heat pump draws (**Room** tile, `show_room`) |
| `room_temp_min` / `room_temp_max` | heat pump operating range, in the displayed unit. Below the min the Room tile turns blue, above the max it turns red. Each one is optional |
| `entity_reserve` | hot water reserve in %: fills the tank. Without it, estimated from the temperature and the target |
| `hot_water_level` | remaining hot water in % (used when `entity_reserve` is not set): fills the tank |
| `hot_water_volume` | remaining hot water in L: extra **Volume** tile, and fills the tank when `tank_volume` is set |
| `tank_volume` | tank capacity in L (number or entity), links `hot_water_volume` and `hot_water_level` |
| `last_cycle` | `true` shows the **last heating cycle** when idle (start → end, duration, energy), read from the Home Assistant history (4 days) of `entity_power`. A cycle is power above `green_above`. Default `false` |
| `cycle_gap` | pause (min) kept inside the same cycle (15) |
| `green_above` | below this power, the heater is in Pause; above it, Green (150 W). `running_above` still works as an alias |
| `boost_above` | above this power, Boost (1000 W) |
| `lcd_big` | `true` puts a **large readable value** on the tank (icon + temperature), since the small display is easy to miss on a small card. Default `false` |
| `lcd_value` | with `lcd_big`: `current` (default, tank temperature, thermometer icon) or `target` (setpoint, target icon) |
| `show_status`, `show_energy`, `show_power`, `show_mode`, `show_temp`, `show_bottom`, `show_target`, `show_reserve`, `show_volume`, `show_cycle`, `animations`, `labels`, `language`, `illustration_size`, `transparent`, `tap_action`, `hold_action` | |

```yaml
type: custom:appliance-thermo-heater-card
name: Boiler
entity: water_heater.nuos
entity_power: sensor.boiler_power
entity_energy: sensor.boiler_energy_today
entity_reserve: sensor.boiler_hot_water_reserve   # optional, %
```

## Room temperature and heat pump range

![Room temperature out of the heat pump range](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/thermo-heater-room.gif)

```yaml
type: custom:appliance-thermo-heater-card
entity: water_heater.chauffe_eau
entity_room_temp: sensor.garage_temperature
room_temp_min: 7    # check your model's range in its manual
room_temp_max: 35
```

## Atlantic Explorer V5 200 L (photo)

<p align="center"><img src="../atlantic-explorer-v5.gif" width="360" alt="Atlantic Explorer V5: pause, heat pump, hot water draw, boost"></p>

`model: atlantic_explorer_v5` shows a photo of the heat pump water heater with its pipes and expansion vessel, animated:

- **Screen**: day and time, a drop filled according to the remaining hot water, and the temperature (`lcd_value: target` shows the set temperature).
- **Tank**: the casing is tinted red (hot) at the top and blue (cold) at the bottom, the boundary following the hot water level.
- **Heat pump**: air flows through the two ducts at the top and the unit vibrates slightly while it runs.
- **Boost**: an orange glow at the bottom of the tank while the electric backup heats.
- **Pipes**: the red hot water outlet and the blue cold water inlet are animated while hot water is drawn.

| Option | Description |
|---|---|
| `layout` | `vertical`: large photo at full width with the tiles below (default with the photo model); `side`: photo on the left, tiles on the right (default with the drawn tank). |
| `entity_pump` | `on` / `off` sensor: heat pump running. Without it, the mode and the power decide. |
| `entity_boost` | `on` / `off` sensor: boost / electric backup. |
| `entity_pump_time`, `entity_backup_time` | Cumulative operating time of the heat pump and of the electric backup (seconds, or min / h / d from the sensor unit, e.g. Overkiz / Cozytouch). Shown as tiles in hours, and used to tell what is running: a counter that changed less than `run_window` minutes ago (10 by default) means the heat pump (Green) or the backup (Boost) is working; both idle means Pause. `entity_pump` / `entity_boost` take precedence. |
| `entity_draw` | Optional `on` / `off` sensor (or flow): hot water drawn. Without it, a drop of the hot water level or of the bottom temperature is detected. |

```yaml
type: custom:appliance-thermo-heater-card
model: atlantic_explorer_v5
entity_temp: sensor.tank_middle_temperature
entity_temp_bottom: sensor.tank_bottom_temperature
hot_water_level: sensor.hot_water_available
tank_volume: 200
entity_power: sensor.tank_plug_power
entity_pump: sensor.tank_heat_pump_running
entity_boost: sensor.tank_boost_mode
```

## Thermor Aéromax Split (photo)

<p align="center"><img src="../thermor-aeromax-split.gif" width="360" alt="Thermor Aéromax Split: off, heat pump with the outdoor fan, boost"></p>

`model: thermor_aeromax_split` shows the indoor hot water tank and the separate outdoor heat pump unit, animated:

- **Tank**: tinted red (hot) at the top and blue (cold) at the bottom, the boundary following the hot water level, with the water temperature written on it (`lcd_value: target` shows the set temperature).
- **Outdoor unit**: the **fan spins** behind its grille while the heat pump runs (faster in Boost) and the air blows out in front of the unit.
- **Refrigerant lines** between the outdoor unit and the tank: hot gas (orange) going to the tank and liquid (blue) going back, animated while the heat pump runs.
- **Boost**: an orange glow at the bottom of the tank while the electric backup heats.
- The mode comes from the `water_heater` operation mode (`eco` = heat pump) or from the power, like the other models; `entity_pump` / `entity_boost` (`on` / `off` sensors) force it.

```yaml
type: custom:appliance-thermo-heater-card
model: thermor_aeromax_split
entity: water_heater.thermor_aeromax_split      # Overkiz / Cozytouch
entity_temp: sensor.thermor_middle_water_temperature
entity_power: sensor.thermor_electric_power_consumption
entity_energy: sensor.thermor_electric_energy_consumption
entity_pump_time: sensor.thermor_heat_pump_operating_time       # s
entity_backup_time: sensor.thermor_electric_booster_operating_time   # s
tank_volume: 200
```

**LG**: `model: lg_…` draws the LG heat pump water heaters, with every state of LG ThinQ and SmartThinQ: see [LG water heaters, heat pump, water purifier, ceiling fan and plants](lg-home.md).

[← All cards](../../README.md#the-cards)
