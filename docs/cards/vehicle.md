# Vehicle

`custom:appliance-vehicle-card`

**Vehicle**: a car drawn from its left side and, below at the same scale, from above. Every state shows on the drawing: doors, windows, hood, tailgate, sunroof, flaps, tires, bulbs, fluids, service, lock, charging, battery, fuel, range, location. The car never changes size, shape or place. It works for electric cars, plug-in hybrids and combustion cars. The first make is **Volvo**.

![Volvo range](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/vehicle-volvo.webp)

## Setup

1. Add the [Volvo integration](https://www.home-assistant.io/integrations/volvo/) of Home Assistant.
2. Add the card and pick your car in `device` (automatic status discovery requires one unambiguous car).
3. Pick the paint in `car_color`. The model and the powertrain are found from the car; set `model` or `powertrain` if they are wrong.

The card finds the entities by their internal key, whatever the language or the names of your entity IDs. An `entity_…` option always wins over the detected entity, so the card also works with an integration it does not know: pick each entity by hand.

## Buttons

Select a device to discover command targets. Otherwise map them explicitly. Ambiguous automatic matches are skipped. A command entity registered to another car is rejected. Unavailable controls are disabled. Changing the configuration cancels pending confirmations.

There is **no button by default**. List the ones you want in `controls`: `lock`, `unlock`, `climate_start`, `climate_stop`, `engine_start`, `engine_stop`, `flash`, `honk`, `honk_flash`, `lock_reduced`. A button is hidden when the car has no entity for it.

- `unlock` is never filled in for you: it also needs `entity_lock` in the config.
- `unlock` and `engine_start` take **two taps** within 4 seconds (`confirm: false` turns this off).
- The button entities can be replaced with `entity_btn_climate_start`, `entity_btn_flash`, and so on.

## State and drawing

![Locks, charging, doors, tires and other states](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/vehicle-states.webp)

| State | What is drawn |
|---|---|
| Parked | The car, wheels still, lights off |
| In use (`car_in_use`, or `entity_driving` on) | Wheels turn, road moves, lights on, steering wheel sign |
| Engine running | Light beams, lights on; exhaust smoke, or a green line under an electric car |
| At home / away / in another zone | House / hills / map pin |
| Direction | Compass |
| Locked / unlocked | Green closed / amber open padlock on the roof, same colour on the door handles |
| Locking / unlocking | Blue padlock with a turning ring |
| Door, hood, tailgate, sunroof open | The part opens in both views, amber edge (right doors: view from above) |
| Window open / ajar | Glass down, light opening / glass partly down, hatched from above. Volvo reports both as open |
| Fuel flap, charge port flap open | The flap opens |
| Unplugged | No cable |
| Charging | Cable and wall box, green dashes move to the car and in the battery. AC wave or DC line and orange cable |
| Discharging | Amber dashes move out of the car, arrow sign |
| Charging about to start / plugged in, not started | Three dots / pause sign |
| No power at the charger | Crossed-out bolt |
| Charging scheduled | Clock (without cable while unplugged) |
| Charging complete | Check mark |
| Charging fault / charger fault | Red sign and ring on the car's port / red sign only |
| Battery level, charge target | Filled cells under the floor (amber from 20 %, red from 10 %), white mark |
| Fuel level | Filled tank under the floor, pump sign when low |
| Range | Bar at the bottom: electric part, then fuel part |
| Tire pressure warning | Red tire in both views, tire sign beside it |
| Bulb warning (23 of them) | Red dot on the lamp, line to its own sign |
| Brake fluid, oil, coolant, washer fluid | Sign on the hood |
| Service due soon / due / overdue | Wrench with a short / medium / long line, red when overdue |
| Unknown service warning | Question mark at the same place |
| Climate on | Waves in the windows: amber heating, blue cooling. Not reported by Volvo, set `entity_climate` |
| Power saving | Dark car, moon |
| No connection | Greyish car, crossed-out signal |
| Updating software | Download sign with a turning ring |
| One value *unknown* | Amber dots around the part, amber hatching, or a small `?` on its sign |
| One value *unavailable* | Grey dashes around the part, empty dashed gauge, or a small cross on its sign |
| Everything *unknown* | Car covered with amber hatching, question mark |
| Everything *unavailable* | Ghost of the car in grey dashes, cross |

The strip under the car works like the lamps of a dashboard: lock, plug, engine, climate, tires, brake fluid, oil, coolant, washer fluid, service, bulbs, fuel. The line below names what is open or needs attention.

Volvo says that a tire, a fluid or a bulb needs attention, without a value. It does not report the climate state, the gear or the speed. The car is read every 1 to 30 minutes depending on the value.

## Models and paints

- `ex30`: **EX30** (electric). `car_color`: `cloud_blue`, `crystal_white`, `onyx_black`, `denim_blue`, `vapour_grey`, `sand_dune`, `moss_yellow`
- `ex30_cc`: **EX30 Cross Country** (electric). `car_color`: `cloud_blue`, `crystal_white`, `onyx_black`, `vapour_grey`, `sand_dune`
- `ex40`: **EX40 / XC40 Recharge** (electric). `car_color`: `crystal_white`, `ice_white`, `onyx_black`, `vapour_grey`, `cloud_blue`, `denim_blue`, `fjord_blue`, `sand_dune`, `aurora_silver`, `silver_dawn`, `forest_lake`, `sage_green`, `heather_bronze`
- `ec40`: **EC40 / C40 Recharge** (electric). `car_color`: `crystal_white`, `ice_white`, `onyx_black`, `vapour_grey`, `cloud_blue`, `denim_blue`, `fjord_blue`, `sand_dune`, `aurora_silver`, `silver_dawn`, `forest_lake`, `sage_green`, `fusion_red`, `heather_bronze`
- `ex60`: **EX60** (electric). `car_color`: `crystal_white`, `ice_white`, `onyx_black`, `vapour_grey`, `denim_blue`, `sand_dune`, `aurora_silver`, `forest_lake`, `heather_bronze`
- `ex60_cc`: **EX60 Cross Country** (electric). `car_color`: `crystal_white`, `ice_white`, `onyx_black`, `vapour_grey`, `denim_blue`, `sand_dune`, `aurora_silver`, `forest_lake`, `heather_bronze`, `frost_green`
- `ex90`: **EX90** (electric). `car_color`: `crystal_white`, `onyx_black`, `vapour_grey`, `platinum_grey`, `denim_blue`, `silver_dawn`, `sand_dune`, `mulberry_red`
- `es90`: **ES90** (electric). `car_color`: `crystal_white`, `onyx_black`, `vapour_grey`, `aurora_silver`, `denim_blue`, `sand_dune`, `mulberry_red`, `forest_lake`
- `xc40`: **XC40** (gasoline, diesel, mild hybrid; plug-in hybrid). `car_color`: `crystal_white`, `ice_white`, `onyx_black`, `black_stone`, `vapour_grey`, `thunder_grey`, `cloud_blue`, `denim_blue`, `fjord_blue`, `sand_dune`, `bright_dusk`, `aurora_silver`, `silver_dawn`, `forest_lake`, `sage_green`, `fusion_red`, `heather_bronze`
- `xc60`: **XC60** (gasoline, diesel, mild hybrid; plug-in hybrid). `car_color`: `crystal_white`, `ice_white`, `onyx_black`, `vapour_grey`, `denim_blue`, `aurora_silver`, `bright_dusk`, `mulberry_red`, `forest_lake`, `heather_bronze`
- `xc90`: **XC90** (gasoline, diesel, mild hybrid; plug-in hybrid). `car_color`: `crystal_white`, `onyx_black`, `vapour_grey`, `denim_blue`, `aurora_silver`, `bright_dusk`, `mulberry_red`
- `v60`: **V60** (gasoline, diesel, mild hybrid; plug-in hybrid). `car_color`: `crystal_white`, `ice_white`, `onyx_black`, `vapour_grey`, `platinum_grey`, `denim_blue`, `bursting_blue`, `aurora_silver`, `bright_dusk`, `maple_brown`, `fusion_red`, `forest_lake`
- `v60_cc`: **V60 Cross Country** (gasoline, diesel, mild hybrid). `car_color`: `crystal_white`, `onyx_black`, `vapour_grey`, `denim_blue`, `aurora_silver`, `bright_dusk`, `forest_lake`
- `v90`: **V90** (gasoline, diesel, mild hybrid; plug-in hybrid). `car_color`: `crystal_white`, `ice_white`, `onyx_black`, `denim_blue`
- `v90_cc`: **V90 Cross Country** (gasoline, diesel, mild hybrid). `car_color`: `crystal_white`, `onyx_black`, `vapour_grey`, `platinum_grey`, `denim_blue`
- `s60`: **S60** (gasoline, diesel, mild hybrid; plug-in hybrid). `car_color`: `crystal_white`, `ice_white`, `onyx_black`, `thunder_grey`, `osmium_grey`, `pine_grey`, `pebble_grey`, `bright_silver`, `birch_light`, `denim_blue`, `bursting_blue`, `maple_brown`, `fusion_red`
- `s90`: **S90** (gasoline, diesel, mild hybrid; plug-in hybrid). `car_color`: `crystal_white`, `ice_white`, `onyx_black`, `platinum_grey`, `bright_silver`, `aurora_silver`, `denim_blue`, `maple_brown`, `mulberry_red`

The first paint of each list is the default. The drawings follow the published length, height, wheelbase and ground clearance of each car; the screen colours are close to the real paints, not exact. A renamed or facelifted car with the same body shares a drawing. Older Volvo generations (before 2015, V40, S80, XC70…) are not drawn: pick the closest model.

## Options

- `device`, `name`, `model`, `car_color`, `powertrain` (`electric`, `plug_in_hybrid`, `combustion`)
- `tank_capacity`: liters, used when the fuel sensor gives a volume (default: the usual tank of the model)
- `range_max`: range of a full bar (default 700 km / 400 mi electric, 1000 km / 600 mi otherwise)
- `controls`, `confirm`: see [Buttons](#buttons)
- `tiles`: tiles to show, among `battery`, `range`, `fuel`, `fuel_range`, `charging_power`, `charging_time`, `lock`, `location`, `odometer`, `service_distance`
- `illustration_size`: 30 to 100 (the drawing already fills the card at 100)
- `animations: false` stops all movement (the reduced motion setting of the device does too)
- Battery and charging: `entity_battery`, `entity_range`, `entity_charging`, `entity_charger_connection`, `entity_charger_status`, `entity_charging_type`, `entity_charging_power`, `entity_charging_time`, `entity_charge_target`
- Fuel and trip: `entity_fuel` (L, gal or %), `entity_fuel_range`, `entity_odometer`, `entity_engine`, `entity_driving`, `entity_connection`, `entity_location`, `entity_direction`, `entity_climate`
- Openings (`on` or `open` = open; `ajar` for windows): `entity_lock`, `entity_door_fl`, `_fr`, `_rl`, `_rr`, `entity_window_fl`, `_fr`, `_rl`, `_rr`, `entity_hood`, `entity_tailgate`, `entity_sunroof`, `entity_tank_lid`, `entity_charge_flap` (`fl` = front left, seen from the driver's seat)
- Warnings (`on` = warning): `entity_tire_fl`, `_fr`, `_rl`, `_rr`, `entity_brake_fluid`, `entity_oil`, `entity_coolant`, `entity_washer_fluid`, `entity_service`, `entity_service_distance`
- Bulbs: `entity_bulb_` followed by `low_beam_left`, `low_beam_right`, `high_beam_left`, `high_beam_right`, `drl_left`, `drl_right`, `position_fl`, `position_fr`, `position_rl`, `position_rr`, `turn_fl`, `turn_fr`, `turn_rl`, `turn_rr`, `brake_left`, `brake_center`, `brake_right`, `fog_front`, `fog_rear`, `reverse`, `plate`, `side`, `hazard`
- The [options shared by the cards](../configuration.md): tiles, colours, `labels`, `icons`, `extra_tiles`, `extra_controls`, `tap_action`, `language`…

## Example

With the Volvo integration:

```yaml
type: custom:appliance-vehicle-card
device: 0123456789abcdef0123456789abcdef
model: ex40
car_color: cloud_blue
controls:
  - lock
  - climate_start
```

With entities picked by hand:

```yaml
type: custom:appliance-vehicle-card
name: Family car
model: xc60
car_color: denim_blue
powertrain: plug_in_hybrid
entity_battery: sensor.my_car_battery
entity_range: sensor.my_car_electric_range
entity_fuel: sensor.my_car_fuel
entity_lock: lock.my_car
entity_door_fl: binary_sensor.my_car_front_left_door
entity_climate: climate.my_car
controls:
  - lock
  - unlock
```

## Adding a make

The code keeps three things apart:

- `src/assets/vehicle-models-<make>.json`: the shape of each model in meters (from the front bumper and the ground) and its paints;
- `src/assets/vehicle-map-<make>.json`: for the integration, which entity fills which option, and its states in the words of the card;
- `src/cards/vehicle.js`: draws any shape and reads the states.

A new make adds the first two files and their markers in the `MODELS` and `MAPS` lists of `vehicle.js`.
