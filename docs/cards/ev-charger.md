# EV charger

`custom:appliance-ev-charger-card`

<p align="center"><img src="../ev-charger.gif" width="300" alt="EV charger card"></p>

**EV charger**: wall box with a status light (grey unplugged, blue plugged, pulsing green charging, steady green complete), energy flowing through the cable to the car and a battery gauge on the car door.

## Car and charger photos

Cut-out photos of real cars on a Legrand Green'up pedestal, with the same animations (`car_model`, `charger_model`):

<p align="center"><img src="../ev-charger.gif" width="720" alt="Renault Zoé and Volkswagen ID.3 on a Legrand Green'up charger: unplugged, plugged, charging, climate, doors open"></p>

<p align="center"><img src="../ev-charger-photos.png" width="720" alt="The photo scenes in their different states"></p>

<p align="center"><img src="../ev-scenic-schneider-v2.gif" width="480" alt="Renault Scénic E-Tech on a Schneider Charge wall box: unplugged, plugged, charging (blue half ring), complete"></p>

<p align="center"><img src="../ev-megane.gif" width="480" alt="Renault Mégane E-Tech on a Legrand Green'up wall socket: unplugged, plugged, charging, complete"></p>

<p align="center"><img src="../ev-tesla-keba.gif" width="480" alt="Tesla Model Y on a KEBA KeContact P30 PV Edition wall box: unplugged, plugged, charging, complete"></p>

<p align="center"><img src="../ev-puma.gif" width="480" alt="Yellow Ford Puma Gen-E: unplugged, plugged, charging, complete"></p>

<p align="center"><img src="../1217-ev-green-up-home.gif" width="720" alt="Tesla Model Y and Volkswagen ID.3 on a Legrand Green'up Home wall box: plugged, charging, complete, unplugged, with the charge limit on the battery gauge"></p>

- `car_model`: `generic` (default, drawn side-view car), `zoe` (white Renault Zoé), `id3` (grey Volkswagen ID.3), `scenic` (slate-grey Renault Scénic E-Tech) `puma` (yellow Ford Puma Gen-E) `megane` (silver Renault Mégane E-Tech, the cable plugs in behind the diamond logo) or `tesla_y` (white Tesla Model Y).
- `charger_model`: `green_up` (Legrand Green'up pedestal, default with a photo car), `green_up_wall` (Legrand Green'up wall socket, without the pedestal), `green_up_home` (wall-mounted Legrand Green'up Home 7.4 kW, 057001: its light bar is green when plugged, blue while charging and green when complete, and the cable starts at its socket), `schneider` (wall-mounted Schneider Charge), `keba_p30` (wall-mounted KEBA KeContact P30 PV Edition, its LED bar follows the state) `wallbox` (drawn wall box), or one of the [drawn wall chargers](#drawn-wall-chargers). It also applies with the drawn car or `car_image` (the charger photo replaces the drawn wall box; `charger_image` still takes priority). With `schneider`, a half ring around the socket stays green while the charger is available and turns blue and "breathes" while charging.
- The pedestal light follows the state (grey unplugged, blue plugged, pulsing green charging, steady green complete); the cable hangs on the pedestal when unplugged, and energy flows through it when charging. On the ID.3 the socket is at the rear: the cable goes behind the car.
- `entity_plugged`: a binary_sensor / switch for « plugged in » (takes priority over the status entity).
- `entity_climate`: a `climate`, binary_sensor, switch or sensor. When it is on, waves and an **A/C** badge appear above the roof (blue for cooling, orange for heating).
- `entity_doors`: one or several binary_sensors (or covers): when one is open the car glows orange with a **Doors** badge.
- `show_climate`, `show_doors`: tiles for these two states.

## Drawn wall chargers

Real chargers, drawn from the front. Choose one with `charger_model` and give `entity_status` the status sensor of its integration. They work with the drawn car, `car_image` and the photo cars (`car_model`).

<p align="center"><img src="../ev-chargers.webp" width="720" alt="Ohme, zappi, Pod Point, Tesla, Wallbox and Octopus chargers while charging"></p>

| `charger_model` | Charger | Integration |
|---|---|---|
| `ohme_epod` | Ohme ePod (socket) | [Ohme](https://www.home-assistant.io/integrations/ohme/) |
| `ohme_home_pro` | Ohme Home Pro (fixed cable) | same |
| `zappi`, `zappi_black` | myenergi zappi with a socket, white or black | [myenergi](https://github.com/CJNE/ha-myenergi) (HACS) |
| `zappi_tethered`, `zappi_tethered_black` | myenergi zappi with a fixed cable | same |
| `pod_point_solo_3`, `pod_point_solo_3_tethered` | Pod Point Solo 3 / 3S, socket or fixed cable | [Pod Point](https://github.com/mattrayner/pod-point-home-assistant-component) (HACS) |
| `tesla_wall_connector` | Tesla Wall Connector (Gen 3), white | [Tesla Wall Connector](https://www.home-assistant.io/integrations/tesla_wall_connector/) |
| `tesla_wall_connector_black`, `tesla_wall_connector_silver`, `tesla_wall_connector_blue`, `tesla_wall_connector_red` | same, with a coloured front | same |
| `wallbox_pulsar_plus`, `wallbox_pulsar_plus_white` | Wallbox Pulsar Plus, black or white | [Wallbox](https://www.home-assistant.io/integrations/wallbox/) |
| `wallbox_copper_sb` | Wallbox Copper SB (socket) | same |
| `wallbox_commander_2` | Wallbox Commander 2 | same |
| `octopus_charge`, `octopus_charge_tethered` | Octopus Charge (Octopus Energy, UK), socket or fixed cable | [Octopus Energy](https://github.com/BottlecapDave/HomeAssistant-OctopusEnergy) (HACS), see [below](#octopus-charge) |

Every state of the integration has its own picture, also without movement: the light of the charger, the cable (in the car or on the charger), the energy in the cable, the screen if there is one, and a small sign beside the charger. States with the same meaning share a picture. `unavailable` and `unknown` make the charger pale, with a question mark. The charger keeps its size and place.

<p align="center"><img src="../ev-chargers-states.webp" width="720" alt="Every state of the Ohme Home Pro, the Tesla Wall Connector and the Octopus Charge"></p>

| Integration | State | Light | Sign |
|---|---|---|---|
| **Ohme** (ePod / Home Pro) | `unplugged` | green / off | |
| | `plugged_in` | last lamp green / green | |
| | `pending_approval` | purple, moving / green | phone |
| | `charging` | blue, moving / green, fading | |
| | `paused` | white, flashing / green | pause |
| | `finished` | green, flashing / off | tick |
| **zappi** | `Disconnected` | off | |
| | `EV Connected`, `Surplus available`, `EV ready to charge` | pink | |
| | `Waiting for EV`, `EV is preventing charging` | pink | hourglass |
| | `Waiting for surplus` | pink | sun |
| | `Waiting for schedule`, `Smart charge delay`, `Waiting` | pink | clock |
| | `Waiting for limit`, `Waiting for temperature` | pink | bars |
| | `Paused`, `Charge stopping`, `Finishing`, `Charging stopped`, `Session stopped` | pink | pause |
| | `Charging` | green, fading | |
| | `Importing` | white, fading | |
| | `Boosting` | white, fading | arrows up |
| | `Completed`, `EV is full` | blue | tick |
| | `EV preconditioning` | pink | thermometer |
| | `Phase switching in progress`, `Restarting` | pink | round arrow |
| | `Zappi locked` | pink | padlock |
| | `Fault` and the other faults | red, flashing | ! |
| **Pod Point** | `available`, `idle` | blue | |
| | `pending` | blue | |
| | `charging` | green | |
| | `charge-override` | green | arrows up |
| | `suspended-ev` | green, flashing | tick |
| | `suspended-evse` | yellow | pause |
| | `waiting-for-schedule`, `connected-waiting-for-schedule` | yellow, without / with the car | clock |
| | `out-of-service` | red, flashing | ! |
| **Tesla** | `not_connected` | top lamp green | |
| | `connected`, `ready` | blue | |
| | `negotiating` | blue, flashing | two arrows |
| | `waiting_car` | blue | hourglass |
| | `charging` | five green lamps, running down | |
| | `charging_reduced` | same, with red flashes | arrows down |
| | `charging_finished` | top lamp green | tick |
| | `booting` | all lamps | round arrow |
| | `error` | red, flashing | ! |
| **Wallbox** | `Ready` | green | |
| | `Disconnected` | off | |
| | `Charging` | dark blue, fading | |
| | `Discharging` | dark blue, fading; the energy runs back, in orange | arrow left |
| | `Paused` | turquoise | pause |
| | `Scheduled` | turquoise, flashing | clock |
| | `Waiting`, `Waiting for car demand` | turquoise | hourglass |
| | `Waiting in queue by Power Sharing` / `Power Boost` | turquoise, flashing | bars |
| | `Waiting in queue by Eco-Smart` | turquoise, flashing | sun |
| | `Locked`, `Locked, car connected` | yellow, without / with the car | padlock |
| | `Updating` | white, flashing (Copper SB and Commander 2: green) | round arrow |
| | `Waiting MID failed`, `Waiting MID safety margin exceeded` | orange, flashing | meter |
| | `Error` | red | ! |
| **Octopus** | `AUTHENTICATION_PENDING` | white, flashing | two arrows |
| | `AUTHENTICATION_COMPLETE` | white, flashing | hourglass |
| | `AUTHENTICATION_FAILED` | white, flashing | ! |
| | `TEST_CHARGE_IN_PROGRESS` | white | meter |
| | `TEST_CHARGE_FAILED` | purple | ! |
| | `SETUP_COMPLETE` | purple | tick |
| | `SMART_CONTROL_NOT_AVAILABLE`, `TEST_CHARGE_NOT_AVAILABLE` | purple | |
| | `SMART_CONTROL_CAPABLE` | white | |
| | `SMART_CONTROL_IN_PROGRESS` | white; green once power flows | clock |
| | `BOOSTING` | green | arrows up |
| | `SMART_CONTROL_OFF` | purple | pause |
| | `LOST_CONNECTION` | amber, flashing when `entity_plugged` is on | no signal |
| | `RETIRED` | off | cross |

- The light colours follow the makers' manuals where these name them.
- When a state does not say whether the cable is in the car (a fault, for example), `entity_plugged` decides.
- `animations: false` stops all movement on these models. So does the system setting « reduce motion ».
- The status tile shows the state in the words of the integration.

```yaml
# Ohme
type: custom:appliance-ev-charger-card
name: Ohme
charger_model: ohme_home_pro
entity_status: sensor.ohme_home_pro_status
entity_power: sensor.ohme_home_pro_power
entity_session_energy: sensor.ohme_home_pro_energy
```
```yaml
# myenergi zappi
type: custom:appliance-ev-charger-card
name: zappi
charger_model: zappi_tethered
entity_status: sensor.my_zappi_status
entity_power: sensor.my_zappi_power
entity_plugged: binary_sensor.my_zappi_plugged
```
```yaml
# Pod Point
type: custom:appliance-ev-charger-card
name: Pod Point
charger_model: pod_point_solo_3
entity_status: sensor.my_pod_status
entity_session_energy: sensor.my_pod_energy
```
```yaml
# Tesla Wall Connector
type: custom:appliance-ev-charger-card
name: Wall Connector
charger_model: tesla_wall_connector_black
entity_status: sensor.my_wall_connector_status
entity_session_energy: sensor.my_wall_connector_session_energy
```
```yaml
# Wallbox
type: custom:appliance-ev-charger-card
name: Wallbox
charger_model: wallbox_pulsar_plus
entity_status: sensor.my_wallbox_status_description
entity_power: sensor.my_wallbox_charging_power
max_power: 7400
```

### Octopus Charge

`entity_status` is the **Intelligent State** sensor of the Octopus Energy integration, for homes on Intelligent Octopus Go. It says what Octopus's smart control does, not whether the car is charging: `SMART_CONTROL_IN_PROGRESS` means « scheduled or charging ». So on this model:

- `entity_power` decides whether energy flows (above 50 W), in every state. Take a meter or a clamp on the charger's circuit: the integration has no sensor for the live power of the charger.
- Without `entity_power`, `SMART_CONTROL_IN_PROGRESS` shows the plugged-in car with a clock, and only `BOOSTING` shows energy.
- `entity_plugged` puts the cable in the car or on the wall, where you have such a sensor.
- The light follows Octopus's own list: purple standby, white with the car connected, green charging, amber offline.
- The **Is dispatching** sensor tells when Octopus has planned a charge, not what the charger does. Do not use it for `entity_plugged`.

```yaml
# Octopus Charge
type: custom:appliance-ev-charger-card
name: Octopus Charge
charger_model: octopus_charge
entity_status: sensor.octopus_energy_my_charger_intelligent_state
entity_power: sensor.my_charger_circuit_power
```

The entity names are examples: take the ones of your own integration.

## Options

`device`: choose the device (or several) and the card finds the entities by itself: `entity_power`, `entity_status`, `entity_plugged`, `entity_car_soc`, `entity_session_miles`, `entity_cost`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

Every value tile can be hidden with its `show_…` option, and `language: fr|en|de|it|es|nb|nl|pl|ro|ru|sr|sr-Latn` forces the language.

- `entity_power`
- `entity_session_energy`: while the car is unplugged, this tile and the cost are named « Last session » and « Last cost »
- `entity_session_miles` (device_class: **distance**) – range added during the current charging session, shown in the unit of the sensor (km, mi…; `mi` when it has none).
- `entity_car_soc`
- `entity_status` (charging / connected / complete…)
- `entity_cost` or `price_per_kwh` (a number, or an entity for a tariff that changes, such as peak / off-peak). With an entity, each kWh of the session counts at the price of its moment, even across midnight: the session starts at the last reset of `entity_session_energy`, looked up over 3 days. Without a reset, the average price since midnight is used.
- `charge_efficiency` (in %, for example `90`): when the energy comes from the car, it is what went into the battery, without the losses. The cost computed from `price_per_kwh` is divided by this efficiency; the kWh shown and `entity_cost` do not change
- `entity_duration`: duration of the session (h, min, s or `H:MM`; minutes without a unit), or `entity_session_start`: date and time at which it started. The duration then stays once the charge is over, named « Last duration » while the car is unplugged, and a restart of Home Assistant does not change it. With `entity_session_start`, the end is the last rise of `entity_session_energy` in the history (without it, the last time `entity_power` was above 50 W)
- `entity_charge_limit`: charge limit of the car in % (sensor or number), shown as a line on the battery gauge
- `max_power` (default 7400 W)
- `car_color` (drawn car only)
- `car_image`: your own picture of the vehicle (`/local/tesla.png` or a URL) shown **instead of the drawn car**: side view, front on the right, transparent background (PNG / WebP). One card per vehicle (car, scooter…); the charge gauge stays on top
- `charger_image`: your own picture of the charger (`/local/wallbox.png` or a URL), front view, PNG / WebP with a transparent background, shown **instead of the drawn wall box or the built-in photos**. A halo around the picture takes the state colour (grey unplugged, blue plugged, green charging with a pulse, steady green complete). Works with the drawn car, with `car_image` and with the photo cars (`car_model`)
- `charger_image_scale`: zoom of the charger picture in % (50–300, default 100), independent of the car (`car_image_scale`). Anchored at the bottom centre; works with `charger_image` and with the built-in charger photos, the cable follows
- `car_image_entity` + `car_images`: **one card for a charger shared by several vehicles**. `car_image_entity` is an entity whose state names the vehicle that is charging (an `input_select`, a `select`, a sensor…); `car_images` maps each state to a picture (case and spaces ignored). The key `default` is used when no state matches, then `car_image`. Works with the drawn scene / `car_image` (not with the built-in photo cars of `car_model`).
- `car_socs`: same idea for the battery: maps each state of `car_image_entity` to **that vehicle's battery sensor**, instead of `entity_car_soc` (kept as a fallback when no state matches).

```yaml
type: custom:appliance-ev-charger-card
entity_power: sensor.easee_power
charger_image: /local/Easee-EV-Charger.png
car_image_entity: input_select.easee_vehicule_actif
car_images:
  Tesla Model Y: /local/Tesla-Model-Y.png
  BMW 225xe: /local/bmw-225xe.png
  default: /local/generic-car.png
car_socs:
  Tesla Model Y: sensor.tesla_model_y_battery_level
  BMW 225xe: sensor.bmw_225xe_battery
```
- `car_image_align`: `right` (default), `center` or `left`: where the vehicle picture sits in its area. `left` puts it next to the charger, useful for a narrow picture such as a scooter
- `car_image_scale`: zoom of the vehicle picture in % (50–300, default 100). The picture is fitted in a 216×94 area (ratio ≈ 2.3:1), so crop transparent margins around the vehicle in your PNG / WebP (a 1280 px wide file is fine, but empty borders make the car look tiny) and raise the zoom if needed
- `show_power`
- `show_energy`
- `show_soc`
- `show_status`
- `show_duration`
- `show_miles`
- `show_cost`

[← All cards](../../README.md#the-cards)

### Easee native standalone fronts
Eight individual Easee charger models with 34 OEM cover choices for the existing EV charger card. This deliberately read-only mode maps charger status, power, current and session energy directly, without inferring vehicle/cable or physical LED state. See [model choices, source evidence and configuration](../easee-chargers-scope.md).

### go-e native standalone fronts
Twelve white front choices for the HOME series V3, Gemini/Gemini flex, Gemini 2.0/Gemini flex 2.0 in 11 and 22 kW ratings. The existing read-only native mode reports charging status, power, independent measured currents and the charger-reported session energy, without simulating vehicle cable or LED state. See [go-e model list, source evidence and mapping](../goe-chargers-scope.md).

## Consolidated native read-only charger options

The standalone front selects one exact physical model; it does not draw or animate a vehicle, inferred cable path, physical status LEDs or energy-flow arrows. Independently map actual reported charger state and compatible measured sensor values. A separate exterior status marker reflects that state. No automatic actions or generic actuator widgets. The original conventional EV scene and its existing model choices are unchanged, including the Legrand Green'up Home indicator behaviour.

- [Easee 34 model / cover choices](../easee-chargers-scope.md)
- [go-e 12 model / rating choices](../goe-chargers-scope.md)
- [V2C 8 model / connector choices](../v2c-verified-models.md)
- [OpenEVSE 4 model / connector choices](../openevse-verified-models.md)
- [NRGkick 5 model choices](../nrgkick-verified-models.md)
- [Anker SOLIX V1 socket and cable](../anker-v1-ev-scope.md)

![Combined native charger cards in actual rendered states](../ev-native-combined.gif)

### Hypervolt Home 3 Pro

Choose a finish from the charger model list. The default view faces forward. Set `view: side` in YAML for a three-quarter view.

| Finish | `charger_model` |
|---|---|
| Ultra White | `hypervolt_home_3_pro_ultra_white` |
| Ultra Black | `hypervolt_home_3_pro_ultra_black` |
| Space Grey | `hypervolt_home_3_pro_space_grey` |

```yaml
type: custom:appliance-ev-charger-card
charger_model: hypervolt_home_3_pro_ultra_black
view: side
entity_hv_charging: switch.example_charging
entity_power: sensor.example_ev_power
entity_session_energy: sensor.example_session_energy
```

Replace the examples with entities from one charger in the [community Hypervolt integration](https://github.com/gndean/home-assistant-hypervolt-charger/tree/d654dd522b7ca5dcdda5b97d663a00044e27acf8). The card reads **Hypervolt Charging** (on or off) without toggling it. The integration flags this switch for future replacement. If it is missing or unknown, status is unknown. An unavailable switch shows unavailable. Both cases suppress measurements.

Map **EV Power** (W or kW) and **Session Energy** (Wh or kWh) manually. Session energy can describe the most recent session. Avoid house, grid, CT, readiness and cumulative entities. Registry metadata can help reject mismatches when present. Verify the mapping yourself when Home Assistant omits that metadata. A separate badge pulses only with charging on and positive EV power. Reduced motion or `animations: false` keeps the badge still. No vehicle, physical LED, current or safety state is inferred.

[Manufacturer dimensions and finishes](https://support.hypervolt.co.uk/en/knowledge-base/home-3-pro-technical-specification) · [Product reference](https://hypervolt.co.uk/assets/images/home-3-pro/product.webp) · [Home 3 Pro owner report](https://github.com/gndean/home-assistant-hypervolt-charger/issues/136) · [Switch state](https://github.com/gndean/home-assistant-hypervolt-charger/blob/d654dd522b7ca5dcdda5b97d663a00044e27acf8/custom_components/hypervolt_charger/switch.py#L31-L35) · [Sensors](https://github.com/gndean/home-assistant-hypervolt-charger/blob/d654dd522b7ca5dcdda5b97d663a00044e27acf8/custom_components/hypervolt_charger/sensor.py#L39-L110)

![Synthetic Home 3 Pro readings in the actual card, including unavailable state](../hypervolt-native.gif)

### Zaptec Go

Select the front cover fitted to your original Zaptec Go. Check the [manufacturer’s serial prefix table](https://docs.zaptec.com/docs/identify-device-types) for ZAP, ZGB or ZAG. Go 2, Pro and Home are outside this profile. These are six appearances of one charger. The [Zaptec Go product sheet](https://help.zaptec.com/objects/sa-migration-assets/aaffa4be-5f88-4e9a-9a9e-c16298de05c7/6ca5df38770187c2cf11854d4a8e9b9fcf17e0ede3959d14592db330005d02cd.pdf) shows the front on page 1 and the cover range on page 3.

| Cover | `charger_model` |
|---|---|
| Asphalt Black | `zaptec_go_asphalt_black` |
| Cloud White | `zaptec_go_cloud_white` |
| Rock Grey | `zaptec_go_rock_grey` |
| Midnight Blue | `zaptec_go_midnight_blue` |
| Moss Green | `zaptec_go_moss_green` |
| Wood Brown | `zaptec_go_wood_brown` |

```yaml
type: custom:appliance-ev-charger-card
charger_model: zaptec_go_midnight_blue
entity_status: sensor.example_charger_mode
entity_power: sensor.example_total_charge_power
entity_session_energy: sensor.example_total_charge_power_session
```

Replace the example IDs with sensors from the same charger in the [community Zaptec integration](https://github.com/custom-components/zaptec/blob/24269a52b54906354bab557bec78fd7b8561d8e2/README.md#L23-L28). Use its [charger operation mode enum](https://github.com/custom-components/zaptec/blob/24269a52b54906354bab557bec78fd7b8561d8e2/custom_components/zaptec/sensor.py#L77-L94) for status. For the optional tiles, use [total_charge_power and total_charge_power_session](https://github.com/custom-components/zaptec/blob/24269a52b54906354bab557bec78fd7b8561d8e2/custom_components/zaptec/sensor.py#L285-L302) respectively. Power accepts W or kW and energy accepts Wh or kWh. The card checks device classes and available registry metadata, including [unique IDs](https://github.com/custom-components/zaptec/blob/24269a52b54906354bab557bec78fd7b8561d8e2/custom_components/zaptec/entity.py#L54).

The corner badge pulses only for `connected_charging` with positive measured power and motion enabled. Waiting, finished and disconnected reports remain still. Unknown or unavailable mode clears both tiles and leaves a neutral badge. With a recognized mode, each missing measurement clears only its own tile. The drawing leaves the physical light ring neutral. The profile sends no commands.

![Six front covers showing charging, finished, unavailable and waiting with synthetic Home Assistant data](../zaptec-go.gif)
