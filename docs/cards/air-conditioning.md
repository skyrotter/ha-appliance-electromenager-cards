# Air conditioning pack (indoor split + outdoor heat pump)

See [Panasonic Etherea and Fujitsu KMCC](etherea-kmcc.md) for indoor units that display the selected mode only.

See [Toshiba SHORAI Edge White](toshiba-shorai-edge.md) for the five exact indoor profiles, static hardware and reported mode cues.

<p align="center"><img src="../air-conditioning.gif" width="560" alt="Air conditioning cards"></p>

Two cards meant to sit side by side, both driven by the same `climate` entity (and/or a power sensor).

**Indoor split** (`custom:appliance-ac-split-card`): the flap opens and swings, air blows down — blue when cooling, orange with a warm glow and rising heat waves when heating, grey in fan mode, droplets in dry mode; the display shows the target temperature with a mode icon. At target: the flap stays open with a gentle airflow.

**Outdoor unit** (`custom:appliance-heat-pump-card`): the fan spins behind its grille, the unit vibrates while the compressor runs, warm air waves come out when cooling, cold air waves when heating, steam rises during defrost. At target: the fan turns slowly.

`device`: choose the device (or several) and the card finds the entities by itself: `power`, `energy`, `cost`, `temperature`, `humidity`, `entity` (ac split); `power`, `energy`, `cost`, `temperature`, `entity` (heat pump). Never filled by itself, because it can switch, open or restart something: `switch`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

- With a `climate` entity: `hvac_action` (cooling, heating, drying, fan, idle, defrosting) or, failing that, the HVAC mode.
- With a power sensor only: running above `threshold` (60 W); set `hvac: cool` or `hvac: heat` (default `auto` = cooling May–September, heating otherwise).
- `temperature` on the outdoor card can be an outdoor temperature sensor.

**Humidity** (indoor split): shown under the temperature on the display and in a **Humidity** tile. It comes from the `climate` entity (`current_humidity` attribute, when your integration provides it) or from a humidity sensor set with `humidity`, which takes priority. `lcd_humidity: false` hides it from the display (the tile stays).

**Icon only**: `show_temperature: false` hides the room temperature tile and `show_target: false` hides the set temperature tile (also available in the visual editor).

```yaml
type: custom:appliance-ac-split-card
entity: climate.living_room
power: sensor.ac_power
humidity: sensor.living_room_humidity   # optional, else the climate's current_humidity
---
type: custom:appliance-heat-pump-card
entity: climate.living_room
temperature: sensor.outdoor_temperature
power: sensor.heat_pump_power
power_factor: sensor.heat_pump_power_factor   # optional: power factor (cos φ) tile
```

`power_factor` (heat pump outdoor unit and induction hob cards) takes a sensor holding the power factor, as a decimal (0.93) or in % (93 %); the tile is hidden while the power is 0.

## LG air conditioners

`model` on the indoor split card draws an LG unit, seen straight from the front (a cassette straight from below). Without an LG `model` nothing changes on this card.

![Twelve LG air conditioners: cooling, heating, drying and fan only](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/lg-air-conditioners.webp)

They read the [LG ThinQ](https://www.home-assistant.io/integrations/lg_thinq/) integration and the community integration [SmartThinQ LGE Sensors](https://github.com/ollo69/ha-smartthinq-sensors). Every state of these has its own picture, also with `animations: false`. The unit keeps the same size, shape and place in every state: only the flap, the air, the display and the symbols change.

| `model` | Unit |
|---|---|
| `lg_dualcool_ai` | DUALCOOL AI Air, wall |
| `lg_artcool_ai` | ARTCOOL AI Air, wall, dark mirror |
| `lg_dualcool` | DUALCOOL (Special EZ, Deluxe), wall |
| `lg_dualcool_standard` | DUALCOOL Standard Plus, wall |
| `lg_dualcool_wz` | DUALCOOL Special WZ, wall |
| `lg_dualcool_prestige` | DUALCOOL Prestige, wall (North America) |
| `lg_artcool_mirror` | ARTCOOL Mirror, wall |
| `lg_gallery` | ARTCOOL Gallery Premium, with a screen |
| `lg_gallery_special` | ARTCOOL Gallery Special, with a picture |
| `lg_console` | Floor console |
| `lg_cassette` | Ceiling cassette, Dual Vane |
| `lg_cassette_mini` | Ceiling cassette, small |
| `lg_portable` | Portable, DUAL Inverter (North America) |
| `lg_window` | Window unit, DUAL Inverter (North America) |
| `lg_tower` | AirTower, floor standing |
| `lg_one_way` | Ceiling cassette, one way (Korea), from below |
| `lg_round` | Ceiling cassette, round (Korea), from below |
| `lg_floor` | Floor unit for shops, 1.84 m (Korea) |
| `lg_whisen_tower_i` | Whisen Tower I, black glass display |
| `lg_whisen_tower_i_mood` | Whisen Tower I, metal display with a ring of light |
| `lg_whisen_tower_heat` | Whisen Tower Heat |
| `lg_whisen_view_i_pro` | Whisen View I Pro |
| `lg_whisen_view_i` | Whisen View I |
| `lg_whisen_view_ii` | Whisen View II |
| `lg_whisen_cool_pro` | Whisen Cool Pro |
| `lg_whisen_cool` | Whisen Cool |
| `lg_whisen_winner` | Whisen Winner |
| `lg_whisen_kan` | Whisen Kan |

Most are sold in one colour. `finish` chooses where there are more: `white` or `beige` for `lg_one_way`, `lg_whisen_view_i_pro` and `lg_whisen_view_i`; `white` or `black` for `lg_round`; `silver` or `gold` (the line in the outlets) for `lg_whisen_cool`; `rose` or `silver` for `lg_whisen_winner`, `grey` or `rose` for `lg_whisen_kan` (mirror and covers). The first one is used without it.

Some of the older units, the console and the cassettes need the LG Wi-Fi modem.

What the drawing shows:

- **Mode**: a symbol and the colour of the air, for off, cool, heat, dry, fan only, auto and heat/cool. In auto mode the card says "auto" unless `hvac_action` or `hvac` tells which way it works.
- **Display**: the target temperature, or a range such as 20-24. `lcd_value: current` shows the room temperature. `CH` stands for an error from `notification`. The console, the portable, the window unit and the AirTower have small displays; the Gallery Special has none, so its mode shows as a symbol below.
- **Fan**: the ring of the fan symbol and the strength of the air. Left and right can have different speeds.
- **Vanes**: the direction of the air and a symbol, for each fixed position and for swinging.
- **Room temperature and humidity**: symbols below the unit, on the screen of `lg_gallery`. `show_temperature: false` and `lcd_humidity: false` hide them.
- **Presets**: energy saving, air clean, aroma.

`lamps` takes the other entities of the unit: fine dust, odour, air quality, filter, timers, sleep timer, energy saving, air clean, jet mode, ioniser, display light. Each one shows as a symbol while it is active. With the display light off, the display in the drawing is dark too. `notification` takes the notification event of LG ThinQ, shown for an hour.

```yaml
type: custom:appliance-ac-split-card
model: lg_dualcool_ai
entity: climate.living_room
notification: event.living_room_notification
lamps:
  - sensor.living_room_filter_remaining
  - sensor.living_room_pm2_5
  - number.living_room_sleep_timer
  - switch.living_room_display_light
```


[← All cards](../../README.md#the-cards)

## Daikin and Mitsubishi Electric exact fronts

See [the verified Daikin and Mitsubishi Electric model range](daikin-mitsubishi-climate.md), including exact OEM SKU/finish options, conditional HA adapters and truthful reported-state animations. Existing generic and LG options are unchanged.

## Whirlpool connected AC

| Type | Model | Source | Selector |
|---|---|---|---|
| Air conditioner | SPIW309A2WF, EU white | [Whirlpool Spain product](https://www.whirlpool.es/w/aire-acondicionado-whirlpool-spiw309a2wf/853120201070) | `whirlpool_spiw309a2wf` |
| Air conditioner | SPIW312A2WF, EU white | [Whirlpool Spain product](https://www.whirlpool.es/w/aire-acondicionado-whirlpool-spiw312a2wf/853120201080) | `whirlpool_spiw312a2wf` |
| Air conditioner | SPIW409A2WF, EU white | [OEM exact product sheet (archived copy)](https://manualzz.com/doc/58467742/whirlpool-spiw409a2wf-air-conditioner-product-data-sheet), [OEM manual](https://whirlpool-cdn.thron.com/static/LQM2DP_Ifu1_2EXZ5Z.pdf) | `whirlpool_spiw409a2wf` |

Map the native climate entity. Core 2026.12.4 exposes HVAC **mode**, current and target temperatures, and optionally humidity; it does not publish an actual compressor `hvac_action`. The external teal/blue/amber cue depicts the reported fan-only/cool/heat **mode**, not active airflow or compressor operation. The unit itself does not animate a flap, fan or air stream; no target-temperature, power or fan service is offered by this card.

```yaml
type: custom:appliance-ac-split-card
model: whirlpool_spiw312a2wf
entity: climate.whirlpool_aircon
```
