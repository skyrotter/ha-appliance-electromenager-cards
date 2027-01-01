# Radiator valve (TRV) and smart thermostat

`custom:appliance-trv-card`: a thermostatic radiator valve for water radiators (photo of a Tado X head). The screen is drawn live: the target temperature in large digits, the measured temperature below, heat waves while heating, `OFF` when the valve is off and a snowflake when a window is open. An orange halo breathes around the head while it heats.

It works with the `climate` entity of any smart radiator valve (Zigbee2MQTT, ZHA, Tado, Netatmo, Danfoss Ally, Aqara…).

`device`: choose the device (or several) and the card finds the entities by itself: `entity_humidity`, `entity_battery`, `entity`, `entity_window`, `entity_valve_position`, `entity_child_lock`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

| Option | What it does |
|---|---|
| `entity` | the `climate` entity of the valve: current temperature, target, `hvac_action`, `hvac_modes` |
| `model` | `trv` (default, Tado X radiator valve), another radiator valve: `classic` (generic head, drawn), `netatmo_trv` (Netatmo, 1st gen.), `netatmo_trv2` (Netatmo, new), `danfoss` (Danfoss Ally), `homematic` (Homematic / Homematic IP, white head with grey LCD), `shelly` (Shelly TRV), `somfy` (Somfy io), `sonoff_trvzb` (Sonoff TRVZB, 1st gen.), `sonoff_trv_zbt` (Sonoff TRV-ZBT, 2nd gen.), or a wall thermostat: `netatmo`, `nest` (Google Nest), `tado` (Tado X wall thermostat), `t6` (Honeywell Home T6), `bht6000` (Tuya BHT6000 and similar round black-screen thermostats, drawn), `easycontrol` / `easycontrol_white` (Bosch EasyControl CT200, black or white, drawn), `vitotrol` (Viessmann Vitotrol 200 RF / E), `atlantic_io` and `atlantic_io2` (Atlantic io / Zone Control thermostats, Overkiz). The screen is drawn live |
| `entity_temperature` | room temperature sensor (`sensor`) shown instead of the valve's own measurement, e.g. the external sensor a Danfoss Ally regulates on. Used for the screen, the tile and the heating guess; without it (or when unavailable), the `current_temperature` of the valve is used |
| `entity_window` | window sensor (`binary_sensor`). Without it, the `window_open` attribute of the valve is used when it has one |
| `entity_battery` | battery (`sensor` %, or a low-battery `binary_sensor`). Without it, the `battery` attribute of the valve is used |
| `entity_valve_position` | valve opening in % (`sensor` / `number`). Without it, the `pi_heating_demand` / `valve_position` attribute is used |
| `entity_child_lock`, `show_child_lock` | child lock (`switch` or `lock`): tile, and a padlock on the screen of the Sonoff valves |
| `show_radiator` | Sonoff models: `false` shows the head alone, without the radiator (default `true`) |
| `show_alerts` | alerts for a cold room and a battery below 20 %. On by default on the Sonoff models; set `true` to get them on any other model |
| `cold_delta`, `cold_delay` | cold room alert: gap below the target (default 2 °C / 4 °F) and how long it must last, in minutes (default `120`) |
| `show_hvac_modes` | mode buttons (off, heat, auto…), only the modes the valve offers (default `true`) |
| `show_presets` | one button per preset of the thermostat (`preset_modes`: Comfort, Eco, Frost, Boost…), the active one highlighted; a tap calls `climate.set_preset_mode` (default `false`) |
| `preset_entity` | climate whose presets are shown and set, e.g. the **Versatile Thermostat** entity while `entity` stays the valve (default: `entity`) |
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
- **Shelly TRV** (`shelly`): the retained angled photograph shows the physical enclosure; on native profiles an external symbolic status cue follows reported HVAC action instead of an unreported physical LED.

## Homematic

`model: homematic`: white Homematic / Homematic IP valve, the grey LCD shows the target with one decimal, like the device.

<p align="center"><img src="../trv-homematic.gif" width="300" alt="Homematic radiator valve"></p>

```yaml
type: custom:appliance-trv-card
entity: climate.living_room
model: homematic
```

## Sonoff TRVZB and TRV-ZBT

`model: sonoff_trvzb` (1st gen., white digits) and `model: sonoff_trv_zbt` (2nd gen., colour screen) show the valve mounted on a radiator. While heating, the radiator glows more or less with the valve opening and heat rises from it. The screens are drawn live: target, measured temperature (2nd gen.), heating, clock in `auto` mode, padlock when the child lock is on.

<p align="center"><img src="../trv-sonoff.gif" width="720" alt="Sonoff TRVZB and TRV-ZBT radiator valves"></p>

```yaml
type: custom:appliance-trv-card
name: Living room
model: sonoff_trv_zbt
entity: climate.living_room_valve
entity_temperature: sensor.living_room_temperature   # optional: room sensor
```

With Zigbee2MQTT, the other entities are found from the prefix of the `climate` entity, as long as you did not rename them (here `living_room_valve`). An `entity_…` option always wins.

| Shown | Entity |
|---|---|
| Battery | `sensor.<prefix>_battery` |
| Child lock | `switch.<prefix>_child_lock` or `lock.<prefix>_child_lock` |
| Window | `binary_sensor.<prefix>_open_window_detected` (TRV-ZBT only) |
| Valve opening | `number.<prefix>_heating_valve_position` and `_idle_valve_position` (TRV-ZBT), `number.<prefix>_valve_opening_degree` and `_valve_closing_degree` (TRVZB) |

- **Valve opening**: these valves report the opening *set* for heating and for idle, not a measured position. The card shows the one that matches the current state.
- **Window**: `switch.<prefix>_open_window` only turns the detection on or off, so the card does not use it. The TRVZB does not report an open window: set `entity_window` to a window sensor.

**Cold room alert**: shown when the room has stayed at least `cold_delta` below the target for the whole `cold_delay`, without warming up by 0.5 °C (1 °F). It often means air in the radiator or a stuck valve. The card reads this from the Home Assistant history, so the `climate` entity (and `entity_temperature`) must be recorded.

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
- **Bosch EasyControl CT200** (`easycontrol` black, `easycontrol_white` white; sold by Worcester Bosch too): drawn glass panel with its small round screen: measured temperature in large digits, tenths beside it, target on the right. While heating, the arc and the target turn red, a flame shows and the light rings glow orange; everything is still otherwise. The arc follows the **target** (between `min_temp` and `max_temp`): on the device it shows how hard the boiler works, which a `climate` entity does not tell. A crossed-out Wi-Fi symbol shows when the thermostat is unavailable.

  ![Bosch EasyControl CT200: heating, at target, off, unavailable, and in white](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/bosch-easycontrol.webp)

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
entity: climate.hall
model: easycontrol   # or easycontrol_white
```

```yaml
type: custom:appliance-trv-card
entity: climate.bedroom_valve
entity_temperature: sensor.bedroom_temperature  # optional: external sensor instead of the valve's measurement
entity_window: binary_sensor.bedroom_window     # optional
entity_battery: sensor.bedroom_valve_battery    # optional
```


[← All cards](../../README.md#the-cards)

### Shelly TRVs
The existing `model: shelly` retains its legacy angle by default; set `view: front` for the actual square front face of Shelly TRV (SHTRV-01). `model: shelly_blu_trv` is the genuine Shelly BLU TRV (SBTR-001AEU) with front default and optional `view: side`. Both support optional compact layout. Use a manually selected real `climate` entity from the [Shelly integration](https://www.home-assistant.io/integrations/shelly/). BLU TRV requires a compatible associated BLU Gateway Gen3 or IR Controller Gen4. The native Home Assistant BLU climate entity supports heat only, not a fabricated off/cool/preset mode. Temperature and target are reported by HA; heating status tracks actual reported `hvac_action` (valve demand, not proof of boiler operation or room heating). Missing action/target/current position remains unknown; no below-setpoint heat calculation or fake battery/valve percentage. Optional actual battery/valve percent sensors only. Controls require explicit available native climate, supported feature and reported bounds/modes. No arbitrary illustration action. The [V2 OEM product page](https://www.shelly.com/products/shelly-blu-trv-v2-single) identifies the same SBTR-001AEU model code and compatible local BLU Gateway Gen3 route. Alias `shelly_blu_trv_v2` maps the same illustrated front/cylinder and manual native climate contract; this does not claim Zigbee coordinator/firmware equivalence or actual device pairing. V2 SKU FG3800238074746 is a separate marketed package, not another duplicate front selector.

The Shelly-specific compact layout retains the genuine plus/minus temperature controls without overlap at 160px, including auto-height dashboard rows. The native angled photograph now uses the same external symbolic reported-heating cue as the front; unreported physical LED animation is disabled. An automatically suggested PI heating-demand percentage is not valve position. Explicit valid valve-position percentage measurement is required; the temperature/target remains the native climate report. The original Sonoff, generic and other TRV models remain unchanged.

![Demonstration of actual built Shelly TRV reported states](../trv-category-native-states.gif)
