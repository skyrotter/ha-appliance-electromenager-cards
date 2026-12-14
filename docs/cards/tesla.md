# Tesla

`custom:appliance-tesla-card`

<p align="center"><img src="../tesla.gif" width="300" alt="Tesla card"></p>

**Tesla**: photo of the car, openings (doors, trunk, frunk, windows, charge port), estimated range, odometer and a battery gauge with a needle. The line across the gauge marks the charge limit. Below: charging rate and power, outdoor and cabin temperatures, last charge session, and the car seen from above with the tire pressures. Open doors swing out in red on the drawing, the frunk and trunk turn red.

States: parked, driving, charging, asleep, unavailable. The time at the top left is how long the car has been in that state, as recorded by Home Assistant (it restarts with Home Assistant).

## Setup

Works with the official **Tesla Fleet**, **Teslemetry** and **Tessie** integrations. Pick your car in `device`: the card finds its entities by their internal key, whatever the language or names of your entity IDs. Without `device` it takes the first Tesla found. Any `entity_…` option replaces the detected entity, so the card also works with other integrations.

**TeslaFi** (HACS integration `teslafi`) is detected too: its entities have fixed English names, so the card finds them by the end of their entity ID (`sensor.<car>_battery`, `binary_sensor.<car>_front_trunk`…). If you renamed them, set the `entity_…` options by hand. With TeslaFi:
- *Charging* comes from the `Charging` binary sensor, *Asleep* and *Driving* from the `Car State` sensor;
- frunk, trunk and doors are read-only sensors: they show open or closed on the car, but the frunk and trunk buttons are hidden;
- the end of charge is computed from `Charge Time Remaining`;
- there is no windows or sentry control, and no charge rate.

Home Assistant disables some entities by default: odometer, tire pressures, tire warnings and shift state (needed for *Driving*). Enable them on the device page to see them in the card.

Commands need the matching permissions in the Tesla integration, and most recent cars also need its virtual key.

## Commands

| Button | Action |
|---|---|
| Lock / Unlock | `lock.lock`, `lock.unlock` |
| Climate | `climate.turn_on`, `climate.turn_off` |
| Cabin target − / + | `climate.set_temperature` |
| Charge limit − / + | `number.set_value` (steps of 5 %) |
| Trunk, windows, charge port | `cover.open_cover`, `cover.close_cover` |
| Frunk | `cover.open_cover` (closed by hand) |
| Charge, Sentry | `switch.turn_on`, `switch.turn_off` |
| Lights, Horn, Wake (while asleep) | `button.press` |

Unlocking, opening the frunk and moving the trunk or windows take **two taps** within 4 seconds. Set `confirm: false` to turn this off. Quick taps on − / + are sent as one command.

Closing the trunk remotely needs a powered trunk. Tesla has no separate heating and cooling modes: the car heats or cools to reach the target.

## Options

- `device` (vehicle, otherwise the first Tesla found)
- `name`
- `car_color`: `red` (default), `blue`, `white`, `silver`, `grey`, `black`
- `image` (your own picture, e.g. `/local/my-car.png`)
- `illustration_size` (photo size in %, default 100), `transparent` (no background)
- `style`: `dark` (default, black background) or `theme` (follows your Home Assistant theme)
- `rhd` (default false): `true` for right-hand drive cars
- `tire_min` (pressure shown in red below this value, in the unit of your sensors)
- `price_per_kwh`: a number or a price entity, for the cost of the last charge (`currency`: your Home Assistant currency by default)
- `confirm` (default true)
- `animations` (default true)
- `tap_action`, `hold_action`: actions on the photo
- `language`: `en`, `fr`, `de`, `es`, `it`, `nb`, `nl`, `pt-BR`, `pt-PT`, `ro`, `sv` (English otherwise)
- `show_openings`, `show_range`, `show_battery`, `show_location`, `show_details` (everything below the separator), `show_session`, `show_top_view`, `show_tires`, `show_controls`

## Entities

All optional, filled in automatically from `device`.

| Option | Domain | Key looked up |
|---|---|---|
| `entity_battery` | `sensor` | `charge_state_battery_level`, `charge_state_usable_battery_level` |
| `entity_range` | `sensor` | `charge_state_battery_range` |
| `entity_odometer` | `sensor` | `vehicle_state_odometer` |
| `entity_status` | `binary_sensor` | `state` |
| `entity_shift` | `sensor` | `drive_state_shift_state` |
| `entity_location` | `device_tracker` | `location` |
| `entity_charging` | `sensor` | `charge_state_charging_state` |
| `entity_charge_rate` | `sensor` | `charge_state_charge_rate` |
| `entity_charge_power` | `sensor` | `charge_state_charger_power` |
| `entity_charge_energy` | `sensor` | `charge_state_charge_energy_added` |
| `entity_charge_end` | `sensor` | `charge_state_minutes_to_full_charge` |
| `entity_charge_limit` | `number` | `charge_state_charge_limit_soc` |
| `entity_charge_switch` | `switch` | `charge_state_charging_state`, `charge_state_user_charge_enable_request` |
| `entity_outside_temp` | `sensor` | `climate_state_outside_temp` |
| `entity_inside_temp` | `sensor` | `climate_state_inside_temp` |
| `entity_climate` | `climate` | `driver_temp`, `primary` |
| `entity_lock` | `lock` | `vehicle_state_locked` |
| `entity_frunk` | `cover` | `vehicle_state_ft` |
| `entity_trunk` | `cover` | `vehicle_state_rt` |
| `entity_windows` | `cover` | `windows` |
| `entity_charge_port` | `cover` | `charge_state_charge_port_door_open` |
| `entity_sentry` | `switch` | `vehicle_state_sentry_mode` |
| `entity_flash` | `button` | `flash_lights` |
| `entity_honk` | `button` | `honk` |
| `entity_wake` | `button` | `wake` |
| `entity_door_driver_front` | `binary_sensor` | `vehicle_state_df` |
| `entity_door_driver_rear` | `binary_sensor` | `vehicle_state_dr` |
| `entity_door_passenger_front` | `binary_sensor` | `vehicle_state_pf` |
| `entity_door_passenger_rear` | `binary_sensor` | `vehicle_state_pr` |
| `entity_tire_fl` | `sensor` | `vehicle_state_tpms_pressure_fl` |
| `entity_tire_fr` | `sensor` | `vehicle_state_tpms_pressure_fr` |
| `entity_tire_rl` | `sensor` | `vehicle_state_tpms_pressure_rl` |
| `entity_tire_rr` | `sensor` | `vehicle_state_tpms_pressure_rr` |
| `entity_tire_warning_fl` | `binary_sensor` | `vehicle_state_tpms_soft_warning_fl` |
| `entity_tire_warning_fr` | `binary_sensor` | `vehicle_state_tpms_soft_warning_fr` |
| `entity_tire_warning_rl` | `binary_sensor` | `vehicle_state_tpms_soft_warning_rl` |
| `entity_tire_warning_rr` | `binary_sensor` | `vehicle_state_tpms_soft_warning_rr` |

## Example

```yaml
type: custom:appliance-tesla-card
device: 0123456789abcdef   # pick it in the visual editor
car_color: white
price_per_kwh: 0.2516
```

Photo: [Tesla Model 3 173317](https://commons.wikimedia.org/wiki/File:Tesla_Model_3_173317.jpg) by Trop86, Wikimedia Commons, CC0, background removed.

[← All cards](../../README.md#the-cards)
