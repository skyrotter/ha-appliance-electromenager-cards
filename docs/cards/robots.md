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
