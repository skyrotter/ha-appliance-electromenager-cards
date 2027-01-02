# Robot vacuum and robot mower

`custom:appliance-robot-vacuum-solo-card · custom:appliance-robot-mower-solo-card`

<p align="center"><img src="../robot-vacuum.gif" width="300" alt="Robot vacuum card"></p>

<p align="center"><img src="../robot-mower.gif" width="300" alt="Robot mower card"></p>

**Robot vacuum / robot mower**: the robot alone, no background. Vacuum: side brushes spin, dust is sucked in, lidar scans, a light ring shows the battery level. Mower: wheels and blade spin, grass clippings fly, rain when `entity_rain` is on. Both have **Start / Pause / Dock** buttons (`vacuum.start` / `pause` / `return_to_base`, `lawn_mower.start_mowing` / `pause` / `dock`).

## Options

`device`: choose the device (or several) and the card finds the entities by itself: `entity_battery`, `entity`, `entity_area`, `entity_time`, `entity_status`, `entity_filter`, `entity_brush` (robot vacuum solo); `entity_battery`, `entity`, `entity_area`, `entity_time`, `entity_next_start`, `entity_blade`, `entity_status`, `entity_error`, `entity_zone` (robot mower solo). What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

Every value tile can be hidden with its `show_…` option, and `language: fr|en|de|it|es|nb|nl|pl|ro|ru|sr|sr-Latn` forces the language.

**Robot vacuum**

- `entity` (`vacuum.*`, required)
- `entity_battery`
- `entity_area` (m²)
- `entity_time` (duration: the sensor unit is used, seconds, minutes or hours; a text `H:MM:SS` works too; no unit = minutes)
- `entity_status`
- `entity_fan`: `select`, `number` or `sensor` shown in the suction tile instead of the global `fan_speed` of the robot, for example the suction power of the current room. With a `select` or `input_select`, a click opens its list of options in the tile, to change the suction without leaving the card; with a `number` or a `sensor`, it opens the entity
- `entity_filter`
- `entity_brush` (%)
- `show_battery`
- `show_area`
- `show_time`
- `show_fan`
- `show_status`
- `show_consumables`
- `show_buttons`

**LG**: `model: lg_…` draws the LG robot vacuums, from above and with their station, with every state of LG ThinQ: see [LG air care and vacuums](lg-air-care.md).

### Roborock

See [Qrevo US packages](qrevo-packages.md) for the Qrevo S, Edge, Slim and MaxV front views.
See [Roborock German packages](roborock-de.md) for the Q7 Max+ in black and white and S8 Pro Ultra in white.

For front views of Q5 Max+, Q8 Max+ and S8 MaxV Ultra with their factory docks, see [Roborock US packages](roborock-packages.md).

For a top view, choose a model in the editor or set `model` in YAML. Both layouts support these drawings. Leave the model blank for the original illustration. A custom `image` always takes precedence.

| Model | White | Black |
| --- | --- | --- |
| S7 | `roborock_s7_white` | `roborock_s7_black` |
| S8 | `roborock_s8_white` | `roborock_s8_black` |
| Qrevo Curv | `roborock_qrevo_curv` | |
| Saros 10R | | `roborock_saros_10r` |

![Roborock vacuum illustrations in eight states](../roborock-vacuums.webp)

Example with optional entities from the [Roborock integration](https://www.home-assistant.io/integrations/roborock/). Replace the example IDs with your own. Omit any sensors that your model does not provide.

```yaml
type: custom:appliance-robot-vacuum-solo-card
entity: vacuum.qrevo_curv
model: roborock_qrevo_curv
entity_battery: sensor.qrevo_curv_battery
entity_status: sensor.qrevo_curv_status
entity_charging: binary_sensor.qrevo_curv_charging
entity_emptying: switch.qrevo_curv_dust_emptying
```

The outer ring shows the battery percentage when available. The side brush spins while cleaning. The badge distinguishes idle, cleaning, returning, paused, docked, charging, emptying, error, unknown and unavailable. The card reads the optional charging and dust emptying entities without operating them. A reading of `on` or `off` takes priority over the corresponding status text.

### ECOVACS DEEBOT

Choose a model in the visual editor or use a value below. Both layouts support the top view. A custom `image` takes priority. Leave `model` unset to keep the original drawing.

| Vacuum | Model |
| --- | --- |
| DEEBOT N8 | `deebot_n8` |
| DEEBOT OZMO T8 AIVI | `deebot_t8_aivi` |
| DEEBOT T9 | `deebot_t9` |
| DEEBOT X1 OMNI | `deebot_x1_omni` |

![DEEBOT vacuums in eight states](../ecovacs-deebot.webp)

Example with optional entities from the [Ecovacs integration](https://www.home-assistant.io/integrations/ecovacs/). Use your own entity IDs and leave out any sensors your robot does not provide.

```yaml
type: custom:appliance-robot-vacuum-solo-card
model: deebot_x1_omni
entity: vacuum.deebot_x1_omni
entity_battery: sensor.deebot_x1_omni_battery_level
entity_status: sensor.deebot_x1_omni_station_state
entity_mop: binary_sensor.deebot_x1_omni_mop_attached
```

The blue drop means the mop is attached. The outer arc shows the battery level when available. The side brushes turn while cleaning. When the robot is idle or docked, the station state can indicate dust emptying, mop washing or mop drying. A status of `charging` also shows a charging badge. Without that signal a docked vacuum shows as docked. The card only reads the station and mop entities.

[Combined iRobot, SwitchBot and eufy model picker and animation](robot-vacuum-consolidated.md).

### iRobot Roomba and Braava

Choose an exact device and package in the visual editor or set the corresponding `model` in YAML. These original SVG portraits work in both layouts. Your custom `image` still wins. The dock appears only when the primary `vacuum.*` entity reports `docked`, not from a return command, charging flag or elapsed time.

| Model / package | Key |
| --- | --- |
| Roomba 670 (pictured integrated Home Base), 671 Black, classic 675 Black / White, 676, 677 Silver, 695 | `roomba_670`, `roomba_671`, `roomba_675_black`, `roomba_675_white`, `roomba_676`, `roomba_677`, `roomba_695` |
| Roomba 690, 960, 980, 985, e5, e6 (original station revision not assumed) | `roomba_690`, `roomba_960`, `roomba_980`, `roomba_985`, `roomba_e5`, `roomba_e6` |
| Legacy 671, 675 Black/White, 676, 677, 690, 695, 960, 980, 985, e5/e6 with documented compatible optional Home Base 4648035 (select only if you own this base) | Add suffix `_homebase_4648035` to the model key above |
| Roomba i5+ I555020, i7+ I755840, s9+, j7+, j9+ | `roomba_i5_plus`, `roomba_i7_plus`, `roomba_s9_plus`, `roomba_j7_plus`, `roomba_j9_plus` |
| Roomba Combo j7+, Combo 10 Max | `roomba_combo_j7_plus`, `roomba_combo_10_max` |
| Roomba 105 Combo black / white, charge-only dock ADU-N1 | `roomba_105_combo_black`, `roomba_105_combo_white` |
| Roomba 105 Combo black AutoEmpty dock ADV-N2; 105 Vac black Q314020 charge-only dock, Q352020 AutoEmpty dock | `roomba_105_combo_autoempty_black`, `roomba_105_vac_black`, `roomba_105_vac_autoempty_black` |
| Roomba 205 DustCompactor Combo and Vac, black / white, ADT-N1 | `roomba_205_combo_black`, `roomba_205_combo_white`, `roomba_205_vac_black`, `roomba_205_vac_white` |
| Roomba Plus 405 and 505 Combo, black / white | `roomba_405_black`, `roomba_405_white`, `roomba_505_black`, `roomba_505_white` |
| Roomba Max 705 Vac and Combo, black / white | `roomba_705_vac_black`, `roomba_705_vac_white`, `roomba_705_combo_black`, `roomba_705_combo_white` |
| Braava jet m6 White / Black / Graphite, ADD-N1 | `braava_m6_white`, `braava_m6_black`, `braava_m6_graphite` |

Example (replace entity IDs with your actual entities):

```yaml
type: custom:appliance-robot-vacuum-solo-card
model: roomba_105_combo_white
entity: vacuum.roomba
```

In contrast to the generic drawing, the branded illustration uses a pulsing mission halo while cleaning rather than implying moving wheels, deployed mop, spray or suction hardware. The badge reflects primary state; optional charging/emptying evidence is read only and never used to override a primary fault, unavailable or returning state. Optional mop badge requires an actual attached-mop entity. Unknown or unavailable primary state suppresses stale battery, mission statistics, fan values and consumable readings. An out-of-range battery reading is not displayed. Buttons for iRobot models, including custom-image overrides, require a valid vacuum entity and respect the reported feature bitmask. Motion preferences and `animations: false` also disable the fault badge animation. No extra commands are made automatically.

[Home Assistant Core](https://www.home-assistant.io/integrations/roomba/) documents tested older models (including 960/980/s9+/Braava m6 and expected Wi-Fi 690). Older Wi-Fi family support is not a guarantee for every firmware. [iRobot Matter FAQ](https://homesupport.irobot.com/articles/en_US/Knowledge/1606) lists compatible 505, 705 Vac/Combo and Combo 10 Max for Matter-capable firmware/software, including Home Assistant pairing. The local older-protocol integration and Matter are separate; supported features vary by robot and firmware. Newer 105/205/405 require a separately verified working vacuum entity; these illustrations are manual mapping options, not a claim of native integration. Where third-party Roomba+ cloud support exists, confirm your exact robot and actual entity first. No physical devices were tested. For confirmed model, color, station geometry and outstanding limits, see [iRobot station source ledger](irobot-stations.md).

### Shark Matrix Plus (UK)

![Shark Matrix Plus RV2620WKUK front-view cleaning animation](../shark-matrix-rv2620wkuk.gif)

Choose `shark_matrix_rv2620wkuk_black` for the black **RV2620WKUK**. This is an original front view rather than a generic top-view silhouette. The optional `shark_dock` selects robot only (`none`, default), `standard` or `autoempty` artwork. Select the physical dock you own: the drawing does not discover it, and a static station does not indicate dust emptying, mopping or charging.

```yaml
type: custom:appliance-robot-vacuum-solo-card
entity: vacuum.shark_matrix
model: shark_matrix_rv2620wkuk_black
shark_dock: standard
entity_battery: sensor.shark_matrix_battery
entity_charging: binary_sensor.shark_matrix_charging
```

Replace entity IDs with those actually exposed by your installation. [Shark2MQTT](https://github.com/CamSoper/shark2mqtt/blob/main/CONFIRMED_MODELS.md) lists RV2620WKUK with Skegox in the UK; it is a community bridge, not a claim of native [Shark IQ](https://www.home-assistant.io/integrations/sharkiq/) support. Its [discovery implementation](https://github.com/CamSoper/shark2mqtt/blob/main/src/mqtt_client.py) publishes an MQTT vacuum and battery sensor, with an actual charging binary sensor. The card displays the vacuum state; a docked vacuum shows charging only with an explicitly mapped, ON charging binary sensor (or an explicit charging state). No station jobs, water level, active room, or mop state are deduced. The floor-motion stripes and badge are dashboard cues, not reported hardware lights. Battery is displayed only for valid 0–100% readings; Start/Pause/Return are individually available only with the corresponding advertised vacuum feature. Unknown or unavailable states suppress controls and stale battery. Existing custom images and manual entity mapping remain supported.

Evidence: [Shark UK Matrix family quick-start guide](https://support.sharkninja.co.uk/article/RV2620WDUK-Series-Shark-Matrix-Plus-2-In-1-Robot-Quick-Start-Guide-uk), [exact black RV2620WKUK with both photographed dock styles](https://www.backmarket.co.uk/en-gb/p/shark-rv2620wkuk-vacuum-cleaner/6a26e088-5a0d-4c95-a7a7-5ef7abd9c14f), [OEM standard dock compatibility](https://www.sharkninja.co.uk/shark-matrix-2-in-1-standard-dock/XDKRV2600WDUK.html), [OEM auto-empty dock compatibility](https://www.sharkninja.co.uk/shark-matrix-2-in-1-60-day-auto-empty-dock/XDRV2600WDUK.html). Dock options are physical styles, not assumed bundled part numbers. The exact retail label and chassis finish were not established for other Shark2MQTT-reported PowerDetect/Navigator IDs; those are not selectable. Browser fixtures do not substitute for physical testing.

**Robot mower**

- `entity` (`lawn_mower.*` or `vacuum.*`, required)
- `entity_battery`
- `entity_area`
- `entity_time` (duration: the sensor unit is used, seconds, minutes or hours; a text `H:MM:SS` works too; no unit = minutes)
- `entity_next_start`
- `entity_blade` (%)
- `entity_rain`
- `entity_status`
- `model`: `navimow_i105` shows an animated photo of the **Segway Navimow i105 / i105E** instead of the drawing (#1072). See also [Husqvarna Automower](#husqvarna-automower) below
- `entity_progress` (%): progress of the mowing, hidden when the sensor is unknown
- `entity_zone`: current zone, hidden when the sensor is unknown
- `entity_error`: text of the error, shown in the red badge; `none` means no error
- `show_battery`
- `show_area`
- `show_time`
- `show_next`
- `show_status`
- `show_blade`
- `show_buttons`

```yaml
type: custom:appliance-robot-vacuum-solo-card
entity: vacuum.robot
entity_area: sensor.robot_cleaned_area
entity_time: sensor.robot_cleaning_time
```

`extra_tiles` adds your own entities after the tiles of both cards, in the same style:

<p align="center"><img src="../1067-robot-vacuum-tiles.gif" width="720" alt="Robot vacuum card, compact and default layouts: the suction tile follows the room, with two extra tiles"></p>

```yaml
type: custom:appliance-robot-vacuum-solo-card
entity: vacuum.robot
layout: compact
entity_fan: select.robot_room_suction
extra_tiles:
  - entity: sensor.robot_current_room
    name: Room
```

Add `dropdown: true` to a `select` or `input_select` of `extra_tiles` to open its options in the tile:

```yaml
extra_tiles:
  - entity: select.robot_cleaning_mode
    name: Mode
    dropdown: true
```

![Suction and cleaning mode changed from a menu in the tiles](../1067-tile-dropdown.gif)

## Segway Navimow i105

<p align="center"><img src="../1072-navimow-i105.gif" width="720" alt="Navimow i105 mower card: mowing, rain, pause, return to the dock, docked and error"></p>

```yaml
type: custom:appliance-robot-mower-solo-card
entity: lawn_mower.navimow_i105
model: navimow_i105
entity_battery: sensor.navimow_i105_battery
entity_progress: sensor.navimow_i105_mowing_progress
entity_zone: sensor.navimow_i105_mowing_zone
entity_error: sensor.navimow_i105_error
```

The wheel turns while it mows or returns, grass flies while it mows, and the light ring is blue, orange (paused) or red (error).

## Compact layout and your own image

Both cards take two options shared by the vacuum and the mower:

- `layout: compact`: the same size and style as the appliance cards (picture on the left, name and status dot, value tiles, buttons below), to sit next to the washer or the fridge in a grid. The status moves under the name, so the Status tile is not repeated.
- `image`: your own picture (`/local/my-robot.png` or an `https://` URL) instead of the drawing, dimmed when the robot is docked and bright while it is working. It works with both layouts.

```yaml
type: custom:appliance-robot-vacuum-solo-card
entity: vacuum.roborock
layout: compact
image: /local/roborock.png
entity_area: sensor.roborock_cleaned_area
```

[← All cards](../../README.md#the-cards)

### Husqvarna Automower

Select a model in the mower editor or use one of the following values for `model`.

| Model | Value |
| --- | --- |
| Automower 405X | `husqvarna_405x` |
| Automower 415X | `husqvarna_415x` |
| Automower 430X NERA | `husqvarna_430x_nera` |
| Automower 450X NERA | `husqvarna_450x_nera` |

![Automower drawings and state indicators](../husqvarna-automower.webp)

The top views work in both layouts. The tyres move while the mower travels. Clippings appear only when cutting. A house marks the return trip or a parked mower, a bolt indicates charging and an arrow shows departure. The battery gauge follows `entity_battery` or the mower's battery attribute. Set `show_battery: false` to hide it. A custom `image` overrides the drawing.

The [Husqvarna Automower integration](https://www.home-assistant.io/integrations/husqvarna_automower/) exposes two optional binary sensors. Use `entity_charging` for **Battery charging** and `entity_leaving` for **Leaving dock**. These distinguish charging from parking and leaving the station from mowing. The card still works if you only specify the mower. Replace the example entity IDs with yours.

```yaml
type: custom:appliance-robot-mower-solo-card
entity: lawn_mower.garden
model: husqvarna_415x
entity_battery: sensor.garden_battery_level
entity_charging: binary_sensor.garden_battery_charging
entity_leaving: binary_sensor.garden_leaving_dock
```


### Mammotion

Choose a top view in the robot mower editor. Both layouts support these models.

| Model | Value for `model` |
| --- | --- |
| LUBA 2 AWD | `mammotion_luba_2_awd` |
| LUBA mini AWD | `mammotion_luba_mini_awd` |
| YUKA without the sweeper | `mammotion_yuka` |
| YUKA mini | `mammotion_yuka_mini` |

![Mammotion mowers in eight states](../mammotion-mowers.webp)

For the [community Mammotion integration](https://github.com/mikey0000/Mammotion-HA), select the lawn mower entity and optionally its battery percentage, charging and rain detection sensors. Replace the example IDs below with your own.

```yaml
type: custom:appliance-robot-mower-solo-card
entity: lawn_mower.garden
model: mammotion_luba_2_awd
entity_battery: sensor.garden_battery_percent
entity_charging: binary_sensor.garden_charging
entity_rain: binary_sensor.garden_rain_detected
```

The tyres move while mowing or returning. Grass appears only while mowing. The charging sensor adds a lightning bolt when docked or paused. A paused mower keeps its pause symbol while charging. The lights indicate movement on the card and do not report the physical LEDs. A custom `image` takes priority.
If you have a separate sensor for leaving the station, set `entity_leaving` to that binary sensor to show a departure arrow and suppress clippings while the mower leaves.

### SwitchBot

Choose a product or dock package in the model selector, or set its `model` key in YAML. Both default and compact layouts work with the existing entity picker. A custom `image` still overrides the drawing.

| Model key | White product / configured charging base | OEM source |
| --- | --- | --- |
| `switchbot_k10_plus` | K10+ mini, narrow front sensor, 261 × 210 × 323 mm auto-empty station | [K10+](https://www.switch-bot.com/products/switchbot-mini-robot-vacuum-k10) |
| `switchbot_k10_plus_pro` | K10+ Pro mini, larger front sensor and lateral PSD, grey lower auto-empty station; same base dimensions | [K10+ Pro](https://www.switch-bot.com/pages/switchbot-mini-robot-vacuum-k10-pro) |
| `switchbot_s10` | Full-size S10, 260 × 207 × 412 mm auto-empty/charging station | [S10 dual-station package](https://uk.switch-bot.com/pages/switchbot-floor-cleaning-robot-s10) |
| `switchbot_s20` | Full-size S20, 380 × 223 × 460 mm Water Tank MultiClean station | [S20](https://www.switch-bot.com/products/switchbot-floor-cleaning-robot-s20) |
| `switchbot_s20_auto_fill` | Same S20 robot, shorter 380 × 223 × 300 mm Auto-Fill & Drain MultiClean station | [S20 Auto-Fill & Drain](https://www.switch-bot.com/products/switchbot-s20-with-auto-fill-drain-system) |

[Manufacturer comparison and dimensions](https://www.switch-bot.com/pages/your-dream-cleaning-assistant-is-here-2) and [K10/K10+ Pro dimensions](https://support.switch-bot.com/hc/en-us/articles/22090613176471-Dimensions-of-Mini-Robot-K10-K10-Pro-K11-K11-Pro-with-Auto-Empty-Station). The four specified robots and the two distinct S20 base packages are OEM-verified white finishes. Region-specific power plugs and accessory bundles do not change that portrait. The S10 uses a separate optional-location water station (not an independently observed HA entity); the illustration shows its configured charging base, not the separate water station or external tank. No alternative robot colours, K10+ Pro Combo, K11, K20 or S20 Mini are implied.

[View the animated demonstration](../switchbot-robot-vacuums.gif) (simulated HA entity states).

```yaml
type: custom:appliance-robot-vacuum-solo-card
entity: vacuum.example
model: switchbot_s20
# Optional, only if the actual installation exposes the sensor:
entity_battery: sensor.example_battery
animations: true
```

[SwitchBot Bluetooth](https://www.home-assistant.io/integrations/switchbot/) and [SwitchBot Cloud](https://www.home-assistant.io/integrations/switchbot_cloud/) expose these vacuum entities. The [core BLE state and service mapping](https://github.com/home-assistant/core/blob/dev/homeassistant/components/switchbot/vacuum.py) maps K10+ / Pro firmware to cleaning/docked only; S10/S20 protocol 2 also maps idle, returning, paused and error but combines water servicing, dust collection and other work into cleaning. The [Cloud mapping](https://github.com/home-assistant/core/blob/dev/homeassistant/components/switchbot_cloud/vacuum.py) can report paused and maps charging/charge-complete/dust collection to docked. The mission halo represents reported cleaning as a whole; brushes, camera, wheels, water and station mechanisms are not falsely animated. A docked report shows the configured base portrait, **not proof that charging or a particular station operation is happening**. Returning, idle, paused, error, unavailable and unknown have distinct static cues. Optional explicit charging/emptying binary sensors or a recognized status can refine a docked state; an emptying command switch is not treated as activity. No tank level or water flow is invented. An optional actual mop-attached binary sensor is shown as an attachment only. The battery arc is hidden without valid telemetry.

Start / Pause / Dock call HA only after an explicit button press and only with the corresponding `supported_features` bit. BLE has Start and Return Home, not Pause; Cloud can advertise Pause. Missing feature data, error and unavailable/unknown states disable these commands. The appearance respects `animations: false` and reduced-motion preferences. These are original SVG product illustrations verified against the manufacturer references, tested in a simulated browser dashboard; no physical HA device or firmware was operated.


#### Front and preserved three-quarter views (SwitchBot)

The five SwitchBot packages now default to `view: front`, a true straight-on frontal elevation with a minimal physical bumper profile, static wheels under the chassis and evidence-backed sensor windows. Set `view: overhead` for the previous three-quarter drawing. Nothing changes about the existing custom `image` override, model keys, compact/default layout, entity mapping, state and feature guards.

The K10+ narrow front detection window, K10+ Pro larger sensor housing, S10 front docking/obstacle sensor and S20 offset dark front sensor window are derived from the exact OEM product references and [K10/K10+ Pro bumper/LiDAR support guide](https://support.switch-bot.com/hc/en-us/articles/27820108537239-How-to-Reset-SwitchBot-Mini-Robot-K10-K10-Pro-K11-K11-Pro), [S10 front docking sensor guide](https://support.switch-bot.com/hc/en-us/articles/46064993409431-What-to-Do-If-My-Floor-Cleaning-Robot-S10-Can-t-Automatically-Return-to-the-Auto-Empty-Station). No side-only PSD is drawn as a front sensor. OEM dimensions above govern station width/height proportions and the short Auto-Fill & Drain versus tall Water Tank package. Drawing dimensions and details are schematic, not actual physical measurements. When docked, the configured station is shown head-on with robot at its foot and drive-facing sensor window omitted to avoid asserting its docking orientation. It remains a portrait, not telemetry about the station, water, sensor optics, wheel rotation or robot heading. The existing symbolic activity state marker is the only running animation.

[Actual five-package front/three-quarter demonstration](../roadmap-switchbot-front-g0.gif) (288 px normal and compact card renders, simulated HA state transitions; no live appliance). Focused regression: 143/143 ordinary motion, 143/143 reduced motion. Actual front captures showed a single symbolic cleaning pulse; the existing non-physical error badge blink remains. Off/idle/paused/docked/returning/unknown/unavailable and reduced-motion captures recorded zero infinite animations. No wheel, fan blade, camera, water or station movement is implied.


## eufy Clean model range

Sixteen exact appearance choices, each front-on by default and optional `view: overhead` (three-quarter drawing). The dock appears only when the primary vacuum entity actually reports docked. The front camera/lidar and tank hardware are fixed illustrations, not inferred tracking, rotation, water level or real camera footage.

| Model key | Exact OEM family / finish |
|---|---|
| `eufy_x10_pro_omni_black` | X10 Pro Omni T2351 black |
| `eufy_x10_pro_omni_white` | X10 Pro Omni T2351 white |
| `eufy_c28_omni_black` | C28 Omni T211A black |
| `eufy_c28_omni_white` | C28 Omni T211A white |
| `eufy_s1_pro_black` | S1 Pro T2080 black (T2080A integration device ID) |
| `eufy_e25_omni_black` | E25 Omni T2353 black |
| `eufy_e25_omni_white` | E25 Omni T2353 white |
| `eufy_e28_omni_black` | E28 Omni T2352 black |
| `eufy_g30_black` | G30 T2250 black |
| `eufy_g30_edge_black` | G30 Edge T2251 black |
| `eufy_g30_verge_black` | G30 Verge T2252 black |
| `eufy_g30_hybrid_black` | G30 Hybrid T2253 black |
| `eufy_l60_black` | L60 T2267 black |
| `eufy_l60_hybrid_black` | L60 Hybrid T2268 black |
| `eufy_l60_ses_black` | L60 SES T2277 black |
| `eufy_l60_hybrid_ses_black` | L60 Hybrid SES T2278 black |
| `eufy_e35_omni_black` | Omni E35 T210M black |
| `eufy_x9_pro_black` | X9 Pro T2320 black |
| `eufy_c20_omni_black` | Omni C20 T2280 black |
| `eufy_x8_pro_ses_black` | X8 Pro SES T2276 black |

Configure an actual `vacuum` entity from your integration; explicitly map `entity_battery` (actual percentage), `entity_charging` (actual charging binary sensor), and optional `entity_dock_status` (actual dock phase sensor, such as Washing, Drying, or Emptying dust). An actual binary `entity_emptying` can also show emptying only when the robot itself reports docked; do not map an auto-empty configuration switch for this. Returning, paused, idle, error, unavailable and unknown never imply dock presence, washing, drying or charge. G30, G30 Edge, G30 Verge and G30 Hybrid have only a small charging base. Washing, drying and self-empty states never animate on these models even if mapped to an unrelated entity. L60 and L60 Hybrid have a simple charge base; L60 SES and L60 Hybrid SES additionally support explicit actual emptying. No L60 model supports dock washing or drying. X9 Pro washes and dries but does not self-empty; X8 Pro SES only has charging and actual emptying. E35 and C20 Omni can show supported explicit dock wash/dry/empty phases. The artwork gauge is omitted for unknown/unavailable or invalid battery data, and area/time/consumables show real mapped telemetry. The existing Start/Pause/Dock buttons are available only when the actual HA feature mask supports them, no new service actions. Manual `image` overrides the illustration and retains guarded controls.

See the [exact OEM sources and Home Assistant integration compatibility ledger](../eufy-clean-sources.md): community eufy-clean and Eufy Omni are separate from EufyHome; E25/E28 also have OEM Matter support. Actual availability depends on integration, firmware, transport and entity configuration. This artwork does not install or test an integration.

[All 16 eufy Clean straight-front model/state renders](../eufy-clean-front-states.gif) · [Optional three-quarter views](../eufy-clean-angle-states.gif). Actual distribution with simulated Home Assistant entities; the selected artwork does not guarantee integration telemetry.

[Four additional exact E35, X9, C20 and X8 SES straight-front states](../eufy-clean-next-front-states.gif) · [optional angle states](../eufy-clean-next-overhead-states.gif), actual distribution and simulated mapped entities only.
