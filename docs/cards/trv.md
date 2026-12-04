# Radiator valve (TRV) and smart thermostat

`custom:appliance-trv-card`: a thermostatic radiator valve for water radiators (photo of a Tado X head). The screen is drawn live: the target temperature in large digits, the measured temperature below, heat waves while heating, `OFF` when the valve is off and a snowflake when a window is open. An orange halo breathes around the head while it heats.

It works with the `climate` entity of any smart radiator valve (Zigbee2MQTT, ZHA, Tado, Netatmo, Danfoss Ally, Aqara…).

| Option | What it does |
|---|---|
| `entity` | the `climate` entity of the valve: current temperature, target, `hvac_action`, `hvac_modes` |
| `model` | `trv` (default, Tado X radiator valve), another radiator valve: `classic` (generic head, drawn), `netatmo_trv` (Netatmo, 1st gen.), `netatmo_trv2` (Netatmo, new), `danfoss` (Danfoss Ally), `homematic` (Homematic / Homematic IP, white head with grey LCD), `shelly` (Shelly TRV), `somfy` (Somfy io), or a wall thermostat: `netatmo`, `nest` (Google Nest), `tado` (Tado X wall thermostat), `t6` (Honeywell Home T6), `bht6000` (Tuya BHT6000 and similar round black-screen thermostats, drawn), `vitotrol` (Viessmann Vitotrol 200 RF / E), `atlantic_io` and `atlantic_io2` (Atlantic io / Zone Control thermostats, Overkiz). The screen is drawn live |
| `entity_temperature` | room temperature sensor (`sensor`) shown instead of the valve's own measurement, e.g. the external sensor a Danfoss Ally regulates on. Used for the screen, the tile and the heating guess; without it (or when unavailable), the `current_temperature` of the valve is used |
| `entity_window` | window sensor (`binary_sensor`). Without it, the `window_open` attribute of the valve is used when it has one |
| `entity_battery` | battery (`sensor` %, or a low-battery `binary_sensor`). Without it, the `battery` attribute of the valve is used |
| `entity_valve_position` | valve opening in % (`sensor` / `number`). Without it, the `pi_heating_demand` / `valve_position` attribute is used |
| `show_hvac_modes` | mode buttons (off, heat, auto…), only the modes the valve offers (default `true`) |
| `entity_humidity`, `show_humidity` | Nest model: humidity (droplet) at the bottom of the screen, from this sensor or the thermostat's `current_humidity` attribute |
| `big_value` | `target` or `current`: which value is shown in large digits on models that display both (Nest, Netatmo, Tado, T6…). Default: the model's own choice |
| `override`, `override_durations` | temporary target (Netatmo), see below. `override` is on by default for Netatmo entities; `false` hides it, `true` forces it. `override_durations`: durations in minutes (default `[45, 180, 720]`) |
| `header` | `name` (default), `icon` or `both`: what the header shows. The icon is `icon` (default `mdi:thermostat`) |
| `minimal` | `true` shows only the header and the dial (no badge, buttons or tiles). Combine with `tap_action: navigate` to open a page or pop-up with all the details |
| `show_status`, `show_temperature`, `show_valve`, `show_battery`, `show_window`, `animations`, `labels`, `language`, `illustration_size`, `transparent` | |

**Target**: **− / +** buttons, sent 0.8 s after the last tap, respecting the valve's step and limits. On the **Nest** model, you can also drag the arc around the dial: the target follows your finger or mouse live (between `min_temp` and `max_temp`, snapped to the step) and is sent when you let go. A simple tap on the dial still opens the entity.

States: **Heating** (from `hvac_action`, or the valve opening when there is no `hvac_action`), **At target**, **Off**, **Window open** (blue alert), **Unavailable**.

## Radiator valves

- **Classic head** (`classic`): drawn white head with a small screen (target, measured temperature) and an LED ring at the base that glows orange while heating.
- **Netatmo 1st gen.** (`netatmo_trv`): e-ink digits drawn live (target), the two orange rings light up while heating.
- **Netatmo new** (`netatmo_trv2`) and **Somfy io** (`somfy`): no screen, orange halo while heating.
- **Danfoss Ally** (`danfoss`): green LCD with the target drawn live.
- **Shelly TRV** (`shelly`): the LED under the logo is blue at rest, orange while heating, blinks when a window is open.

## Homematic

`model: homematic`: white Homematic / Homematic IP valve, the grey LCD shows the target with one decimal, like the device.

<p align="center"><img src="../trv-homematic.gif" width="300" alt="Homematic radiator valve"></p>

```yaml
type: custom:appliance-trv-card
entity: climate.living_room
model: homematic
```

## Temporary target (Netatmo)

With a Netatmo valve or thermostat, a row of durations appears under the target: **Default**, **45 min**, **3 h**, **12 h**. Pick one, then use **− / +**: the new target is sent with `netatmo.set_temperature_with_time_period` and the valve goes back to its schedule at the end. **Default** uses `climate.set_temperature` (the default duration set in the Netatmo app). While a manual target is active (`heat` mode), **Back to schedule** switches the valve back to `auto`.

```yaml
type: custom:appliance-trv-card
entity: climate.bathroom
model: netatmo_trv
override_durations: [45, 120, 720]   # optional
```

## Smart thermostats

With `model`, the same card shows a wall thermostat, with its screen drawn live and its own animations:

- **Netatmo**: e-ink screen, measured temperature in large digits, target below, flame while heating.
- **Google Nest**: black round screen with the target arc; the screen turns orange and shows **HEATING** while heating.
- **Tado X wall thermostat**: dot-matrix digits, orange heat waves while heating.
- **Honeywell Home T6**: blue LCD, measured temperature, `Target: …` line, flame while heating.
- **Viessmann Vitotrol 200 RF / E** (`vitotrol`): cut-out photo of the wall thermostat, grey LCD redrawn live: target in large digits (`big_value: current` for the measured temperature), the other value on the left, `HK1` heating circuit, device date and time, flame while heating, snowflake when a window is open.
- **Tuya BHT6000** (`bht6000`): drawn round thermostat with a black screen, measured temperature, `SET` target, clock and touch keys; heat waves while heating.
- **Atlantic io, square** (`atlantic_io`): wall thermostat of the Atlantic Zone Control (Overkiz), turquoise LCD: measured temperature at the top left, target in large digits (always with one decimal), radiator icon while heating.
- **Atlantic io, vertical** (`atlantic_io2`): Atlantic io remote with a dial, turquoise LCD with a central circle: target in large digits, measured temperature (thermometer), live time and date at the top, sun badge (flame while heating).

Some thermostats (e.g. Tuya BHT6000) report the temperature and target but no HVAC mode: their state stays `unknown`. The card still shows the values and the **− / +** buttons work; without `hvac_action`, heating is assumed when the temperature is at least 0.5 °C below the target.

While you tap **− / +**, the new target is shown in large digits on every model.

```yaml
type: custom:appliance-trv-card
entity: climate.living_room
model: nest
```

```yaml
type: custom:appliance-trv-card
entity: climate.bedroom_valve
entity_temperature: sensor.bedroom_temperature  # optional: external sensor instead of the valve's measurement
entity_window: binary_sensor.bedroom_window     # optional
entity_battery: sensor.bedroom_valve_battery    # optional
```


[← All cards](../../README.md#the-cards)
