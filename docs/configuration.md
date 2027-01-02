# Configuration


All cards have a visual editor. When added from the card picker, entities are detected automatically by name (`lave_linge`, `washer`, `dryer`, `frigo`, `ballon`…).

## Portuguese languages

Cards, visual editor labels and appliance names in the card picker follow the Home Assistant language. Home Assistant identifies Portuguese (Portugal) as `pt` and Portuguese (Brazil) as `pt-BR`. These select the `pt-PT` and `pt-BR` translations respectively. Explicit `pt-PT` and other Portuguese regions also select `pt-PT`. Language matching accepts case differences and underscores, such as `pt-br` and `pt_BR`.

On standalone cards that expose the `language` option, you can override the card language:

```yaml
type: custom:appliance-battery-card
entity_power: sensor.battery_power
language: pt-BR  # or pt-PT
```

Shared visual editor labels follow Home Assistant's language; card-specific editor labels may follow the card's explicit language override. Number formatting continues to respect the Home Assistant profile settings; an explicit card language takes precedence on standalone cards. Currency and temperature units follow the existing card settings.

## Common options

| Option | Description |
|---|---|
| `entity` | Status entity: `switch`, `input_boolean`, `binary_sensor`, `sensor`, `input_select`, `water_heater`… |
| `device` | Device, or list of devices, whose entities the card finds by itself. See [Choose the device](#choose-the-device) |
| `power` | Power sensor (W or kW) |
| `current`, `voltage` | Smart plug only: current (A) and voltage (V) sensors, shown as two extra tiles after the power. Units come from the entity (A, mA, V…) |
| `energy` | Energy sensor (Wh, kWh or MWh, shown in kWh) — e.g. today's consumption |
| `cost` | Cost sensor (any currency). Displayed as is, not calculated: a plain number with its unit, or a text with its currency (`A$12.34`, `12,34 €`, `$1,234.56`). To compute the cost from the energy, use `price_per_kwh` |
| `leak` | Water heater: leak sensor next to the tank (`binary_sensor`, class `moisture`, e.g. Aqara). Its puck is drawn next to the tank; on a leak, puddle, red **Water leak!** alert and red **Leak** tile (`show_leak: false` hides the tile) |
| `energy_period` | `day`, `week` or `month` (calendar: since midnight, Monday, the 1st), or `24h`, `7d`, `30d` (rolling: last 24 hours, 7 days, 30 days): show the energy used in that period instead of the raw counter, computed by Home Assistant from the long-term statistics of `energy` (like the Energy dashboard), so a cumulative smart-plug counter works without a Utility Meter. Needs a sensor with statistics (`state_class: total_increasing`); otherwise the counter is shown. **Without an `energy` sensor**, with only `power` (a plug that reports watts), the energy of the period is computed from the long-term statistics of `power` (hourly means) and, with `price_per_kwh`, its cost is shown too, e.g. `energy_period: month` for the oven or the fridge (`power` needs `state_class: measurement`). `none` hides the energy tile (the `energy` sensor still feeds the last cycle) |
| `energy_tile_period`, `cost_tile_period` | `day`, `week`, `month`, `year`, `total`, `24h`, `7d` or `30d`: period named in the header of the energy / cost tile when the value comes from **your own** `energy` / `cost` sensor (e.g. a Utility Meter), so the tile reads "Cost this month" instead of just "Cost". Nothing is computed, it only chooses the header text (translated). A custom text in `labels.energy` / `labels.cost` wins over it. With a `labels.energy` or `energy_tile_period`, the energy tile no longer switches to "Yesterday x kWh" when the sensor has a `last_period` attribute. Not used when `energy_period` computes the value (its header already names the period) |
| `model` (oven) | Single oven, front view only. Choose `bosch_hbg7741b1b`, `siemens_hb776g1b1b` or `neff_b54cr71n0b`. Additional exact [Siemens Home Connect model choices](cards/siemens-ovens.md) provide single-cavity straight-on views and report actual operation only. Use the available status and temperature sensors from [Home Connect](https://www.home-assistant.io/integrations/home_connect/). The original illustration is used for other models, side views and dual cavities. |
| `cavities`, `status_2`, `temperature_2`, `target_temperature_2`, `remaining_2` | Oven with two cavities (Samsung Dual Cook…): `cavities: 2` splits the door into two cavities (cavity 1 on top = the main oven entities, cavity 2 below). `status_2` (state sensor: *running*, *cooking*, *heating*, *preheating*, *on*… light the lamp and the heating element; *ready*, *off* and *enabled* do not), `temperature_2`, `target_temperature_2` and `remaining_2` fill the second half of the display and add tiles. Without `status_2`, the cavity counts as cooking above 50 °C |
| `model: lg_…`, `lamps`, `compartment_1`…, `zone_state_1`… | Fridge, chest freezer, wine cooler, dishwasher, oven, microwave, cooktop, range hood, beer tap: LG drawings and their options, see [LG kitchen range](cards/lg-kitchen.md). Air conditioner, indoor split: see [LG air conditioners](cards/air-conditioning.md#lg-air-conditioners). TV (with `screen_switch`, `finish`), soundbar: see [LG televisions and soundbars](cards/lg-tv.md). Air purifier, dehumidifier, humidifier, stick and robot vacuum (with `finish`, `mode`, `notification`, `error`): see [LG air care and vacuums](cards/lg-air-care.md). Heat pump water heater, air/water heat pump, water filter, ceiling fan, plants: see [LG water heaters, heat pump, water purifier, ceiling fan and plants](cards/lg-home.md). The LG drawings are in a file of their own (`dist/assets/lg.js`), fetched with the first card that has one of these models: until then the card shows its text and tiles beside an empty frame of the same size, and the ordinary drawing when the file cannot be fetched |
| `last_cycle` | Washer, dryer, dishwasher, oven, water heater: `true` shows, between cycles, the last cycle start → end, duration, energy and cost, read from the history of `power` (last 4 days; water heater: `power` + `power_solar`, and `energy` + `energy_solar` for the energy). `cycle_gap` (min, default 15): drops below `threshold` shorter than this stay in the same cycle |
| `estimate` | Washer, dryer, dishwasher: `true` estimates the remaining time and progress during a cycle from the median duration of the last 7 cycles (history of `power`, 10 days): "≈ 1 h 30", "Estimated end", then "Almost done". A `remaining` / `progress` sensor wins |
| `typical_duration` | Washer, dryer, dishwasher, with `estimate: true`: usual cycle duration in minutes. Replaces the history median and works without a power sensor (the start of the cycle comes from the state of `entity`) |
| `price_per_kwh` | Price of a kWh (number or tariff entity, e.g. `sensor.tarif_kwh_actuel` that changes between peak and off-peak hours): adds a **cost tile** = energy of the counter × price (without a `cost` sensor), and gives the last cycle cost and, with `display: cost`, the period cost |
| `display` | How consumption is shown when `price_per_kwh` is set: `energy` (kWh only, hides the cycle cost), `cost` (money only: hides the cycle energy and, with `energy_period`, shows the cost of the period instead of its kWh), `both` (with `energy_period`: the period's kWh **and** a second tile with its cost, kWh × `price_per_kwh`). Default: kWh and the cycle cost |
| `switch` | Switch controlled by the power button (button hidden if unset) |
| `threshold` | Power above which the appliance is considered running (W). Defaults: 10 (washer/dryer/dishwasher), 20 (fridge), 50 (others) |
| `heating_power` | Washer and dishwasher: power draw threshold (W) above which the cycle phase is inferred as `heat` (default: `1000`) |
| `spin_power` | Washer: power draw threshold (W) above which the cycle phase is inferred as `spin` (default: `200`) |
| `layout` | Layout mode: `default` (vertical on narrow viewports) or `split` (compact horizontal side-by-side layout, keeps illustration beside telemetry even in narrow columns) |
| `name` | Custom name |
| `color` | Accent color (any CSS color). Also colours the power button when it is on, unless `toggle_color` is set |
| `toggle_color` | Colour of the power button when the plug is on (any CSS color). Default: the accent colour of the appliance (`color`, otherwise the theme colour of its kind: blue for a fridge, primary colour for a dryer or a laptop…) |
| `show_toggle` | `false` to hide the power button |
| `show_state` | `false` hides the state next to the title (dot and text). The fridge / freezer temperature pill stays |
| `state_labels` | Renames the state shown next to the title. Give the state and your text, see [Custom state labels](#custom-state-labels) |
| `tap_action` / `hold_action` | All cards: standard Home Assistant action when tapping / holding (0.5 s) the illustration: `more-info`, `toggle`, `navigate`, `url`, `perform-action`, `none`. On the standalone cards (gas boiler, battery…), `toggle` acts on the main `entity`; on the core cards it switches the `switch` plug, with the same safety confirmation as the power button (`confirm_off`). Default: tap opens more-info, hold does nothing. The tiles keep opening the more-info of their own entity |
| `usage_time`, `show_usage_time` | TV, monitor, PS5, desktop PC, laptop: **Usage today** tile (time switched on since midnight). Read from `usage_time` (a sensor such as `history_stats`, in h, min or `h:mm`) if set; otherwise computed by the card from the Home Assistant history since midnight — `power` above `threshold`, or the `entity` on / playing / idle. `show_usage_time: false` hides it. Shown by default |
| `show_power` | `false` to hide the power chip (e.g. when `power` is an estimated sensor used only to detect the running state) |
| `show_energy` / `show_cost` | `false` to hide the energy / cost tiles (checkboxes in the visual editor, on by default) |
| `show_toggle` | `false` to hide the on/off button of the `switch` (checkbox in the visual editor, on by default) |
| `hide_zero_power` | power tiles are hidden while they read 0 (under 1 W) and appear when the appliance draws power (water heater: grid and solar surplus tiles too). On by default; `false` always shows them |
| `hide_when_inactive` | `true` hides the card while the appliance is not working (off, idle, standby, finished) and has no alert (washer, dryer, dishwasher: nor laundry to hang out / dishes to put away, `unload_entity`): it appears when a cycle starts, like a `conditional` card but using the card's own state. In the card editor and in dashboard edit mode the card stays visible, faded |
| `hide_delay` | with `hide_when_inactive`: minutes the card stays visible after the activity ends, e.g. `30` to still see "Finished" (default `0`) |
| `animations` | `false` to disable animations. By default the cards follow the "reduce animations" setting of the device (Windows: Accessibility → Visual effects → Animation effects; Android: Remove animations; iOS / macOS: Reduce motion); `true` keeps the core cards animated even when it is on |
| `illustration_size` | Size of the drawing in % (30–300, default 100), on every card. In a sections dashboard, every card can also be resized with the mouse, from 3 columns wide and in height |
| `transparent` | `true` removes the card background, shadow and border, so the dashboard background shows through, on every card |
| `tile_background` | `transparent` (default, light translucent tint), `theme` (secondary background colour of the Home Assistant theme) or `none` (no background at all): background of the tiles, so appliance and heating cards look the same side by side |
| `view` | `front` (default) or `side`: draws the appliance seen slightly from the side, in perspective, with all its animations (drum, doors that open, drawers, lights, display). Available on washer, dryer, dishwasher, oven (one or two cavities), refrigerator (all `style` values and finishes), drawer freezer and wine cooler, and on the UniFi bullet cameras (default `side`, as these are long cameras) and PTZ cameras of the camera card. The chest freezer is already drawn at an angle. In the visual editor: "View" |
| `illustration_background` | `default` (soft frame behind the drawing) or `none`: removes the frame behind the drawing on the standard cards. With `transparent: true` and `tile_background: none`, the card is fully transparent |
| `tile_transparent` / `illustration_transparent` | `true`: checkboxes in the editor that make the tiles / the frame behind the drawing transparent (same as `tile_background: none` / `illustration_background: none`; `tile_background` and `tile_color` take priority) |
| `tile_color` | Free background colour of the tiles: CSS name, `#hex`, `rgb()` / `rgba()` / `hsl()`, `var(--x)` or `transparent` (takes priority over `tile_background`) |
| `text_color` / `label_color` | Colour of the title and values / of the tile labels (names such as Power, Voltage…), same syntax as `tile_color` |
| theme variables `--ac-tile-bg`, `--ac-illus-bg` | Set them in a Home Assistant theme (`ac-tile-bg: transparent`, `ac-illus-bg: transparent`) to remove the tile backgrounds and the drawing frame on **every** card at once; an option set on a card overrides it |
| `title_size`, `title_bold` | title font size in px (default `14`, like the newer cards) and bold title (default off). Standard cards and heated blanket; useful for long names such as « Lave-vaisselle » |
| `tile_size` | font size of the tile values in px (default `14`); the labels follow (3/4 of it). Standard cards and heated blanket |
| `controls_size` | size of the tiles **and** the buttons in % (`80` to `200`, default `100`), on every card: text, icons, padding and touch area grow together, handy on a wall tablet. The title and the drawing keep their size (see `title_size`, `illustration_size`). Tiles and buttons that no longer fit move to the next line, so the card gets taller. Adds to `tile_size`. With `compact: true`, 150 % at most |
| `header_lines` | height kept for the header (title and status badge), in lines, `1` to `4`. Give the same value to a row of cards whose titles take 1, 2 or 3 lines (long name, badge moved under the title on a narrow card): their drawings line up. Off by default |
| `illustration_position` | `center` (default): drawing above the tiles on narrow cards; `left` or `right`: compact layout, the drawing sits beside the first two tiles (stacked) and the other tiles go below on two columns, which saves a row on phones. Standard cards only, ignored with `layout: split`. The light cards have their own version, see [Side layout](cards/lights.md#side-layout-and-effects) |
| `title_layout` | `inline` (default): title on the left and status on the right on one row above the drawing, like the newer cards; `stacked`: the former layout (title, then status below). Standard cards only; on narrow cards (under 280 px) the drawing stays above, the title and status stay on one row (the status drops below a long title) |
| `vertical_align` | `top` (default) or `center`: position of the content when the card sits in a cell taller than itself (sections view with a fixed height). Standard cards only; top matches the newer cards so a row of mixed cards lines up |
| `tile_sort` | Ordered list of the tiles to put **first**, in that order: the tile names **as displayed** (`Power`, `Energy`…, case ignored), the internal key, or the entity id of an `extra_tiles` entry. Unlisted tiles keep their place after them. Works for every card, including `extra_tiles`. Example: `tile_sort: [Energy, Power, sensor.garage_temperature]` (in the editor, a list field) |
| `tile_order` | `name` (name above, value below) or `value` (value above, name below): order inside the tiles. Not set = each card keeps its historical order (appliance cards: value first, heating cards: name first) |
| `tiles_position` | `bottom` (default), `top`, `left` or `right`: where the tiles sit relative to the drawing, on all cards. `left` / `right` put them beside the drawing, stacked in one column (best on wide cards). On the appliance cards it replaces `illustration_position` when both are set. |
| `progress_position` | `bottom` (default): progress bar below the tiles; `top`: above the tiles. Standard cards with a progress bar (washer, dryer, dishwasher, 3D printer…), ignored with `layout: split` |
| `extra_tiles` | A list of `{ entity, name, icon, dropdown, state_labels, stat_type, period }` (or plain entity ids) shown as extra tiles after the card's own tiles, in the same style, on every card that has tiles: `extra_tiles: [{ entity: sensor.cpu_temperature, name: CPU temp., icon: mdi:thermometer }]`. `name` and `icon` are optional (default: the friendly name and the icon of the entity). An unavailable entity is hidden, and a tap opens the entity. With `dropdown: true` on a `select` or `input_select`, a tap opens its list of options in the tile instead, to change it without leaving the card (#1067). `state_labels` replaces the text of a state in that tile, see [Labels for one extra tile](#labels-for-one-extra-tile). `stat_type` and `period` show a value from the long-term statistics, such as the energy or the cost of this month, see [Statistics in an extra tile](#statistics-in-an-extra-tile). Also in the visual editor. |
| `extra_controls` | A list of `{ entity, name, icon, control, visible, confirm }` (or plain entity ids) shown as **compact controls** under the tiles, on every card (#1027). The control depends on the domain: `switch`, `input_boolean`, `light`, `fan` → on / off pill; `select`, `input_select` → menu; `number`, `input_number` → − value + (step, min and max of the entity), or a full-width slider with `control: slider` (the value is sent on release); `button`, `input_button`, `script`, `scene` → action button. `visible: { entity, state }` shows a control only while that entity is in that state (`state` can be a list; `state_not` for the opposite; a list of conditions must all be true). `confirm: true`: the pill or button asks for a second tap within 4 s, like the power button; a menu or a value asks with a Cancel / OK pop-up. Unavailable entities are hidden (as with `extra_tiles`); buttons, scripts and scenes stay shown when `unknown` (never pressed). `name` and `icon` are optional. Also in the visual editor. See the example below. |
| `extra_controls_collapsed` | `true`: the `extra_controls` fold into one **Settings** line that sums up what is on (pills that are on, menu choices, values); a tap unfolds them. |
| `confirm_action` / `confirm_text` | tick **Ask for confirmation before the action** in the editor (off by default) to get an "Cancel / OK" pop-up before the `tap_action` / `hold_action` of the drawing (not for `more-info` / `none`); `confirm_text` is the optional message. The standard Home Assistant option also works in YAML: `tap_action: { action: toggle, confirmation: true }` or `confirmation: { text: "Are you sure?", exemptions: [{ user: <user id> }] }` (users in `exemptions` are not asked). |
| `lcd_value` | Radiator, towel dryer and AC split cards: `target` (default, setpoint) or `current` (current temperature) shown on the display drawn on the appliance. The heat pump display shows the current power, the air purifier display the PM2.5 value, the thermodynamic water heater display the water temperature |
| `lcd_big` | Radiator, towel dryer, AC split and thermodynamic water heater cards: `true` puts a **large readable value** on the drawing (icon + temperature, thermometer for `current`, target for `target`), since the small display is easy to miss. Default `false` |
| `illustration_only` | Core cards (washer, fridge, AC split…): `true` shows only the animated drawing, hiding the name, status, tiles and buttons. Handy to put the animation above another card that already shows the data, e.g. an `ac-split` over a `thermostat`. Combine with `transparent` and `illustration_size` |
| `show_tiles` | `false` hides all the tiles (`extra_tiles` included) and keeps the title, the status and the drawing, on all cards that have a tile block (checkbox *Show the tiles* in the editor). |
| `temperature_unit` | `C` or `F`: temperature unit of the aquarium, battery, pellet boiler, gas boiler, diesel heater, hot tub, pump, pool robot, sauna, underfloor heating and water heat pump cards, and of the refrigerator, wine cooler and freezers (values are converted from each sensor's unit; `max_temperature`, `max_temperature_2`, `freezer_max_temperature` are then entered in this unit). Default: the unit of Home Assistant. Sensors are converted from their own unit, and temperature thresholds are entered in this unit |
| `confirm_off` | Washer, dryer, dishwasher, pellet stove, 3D printer, freezers, desktop PC, server rack: `false` to turn off the safety confirmation (default `true`, see below) |
| `confirm_always` | Any card with a `switch` (or power strip `outlets`): `true` to always ask for a second click before cutting the plug while it is on, even on appliances without a cycle (e.g. a computer on a smart plug). Checkbox in the visual editor. `confirm_off: always` does the same |

### Custom state labels

`state_labels` replaces the text of a state next to the title, in any language. Give the state key (in English, as below) and your text; states you leave out keep the built-in translation. For washers, dryers and dishwashers, a cycle phase (`wash`, `rinse`, `spin`, `dry`, `cool`) can be renamed too. In the visual editor, the **Custom state labels** field takes the same `state: text` lines.

```yaml
type: custom:appliance-laptop-card
name: Lenovo Dock
switch: switch.zen15
power: sensor.zen15_power
state_labels:
  off: Device off
  standby: Device asleep
  screen_on: Device on
```

Common keys: `off`, `idle`, `standby`, `running`, `finished`, `heating`, `ready`, `cooling`, `unavailable`. Some kinds have their own states (e.g. `screen_on` for a TV, monitor or PC, `charging` / `charged` for a charger, `powered` for a smart plug). The key of a state is the `st-…` class of the card (browser inspector), or its name in `src/i18n/en.json`.

**Idle or Standby?** The two states do not mean the same thing:

- **Standby**: the `switch` (or a `switch` entity) is **on** but the appliance draws less than `threshold`. The plug gives power, the appliance is not working.
- **Idle**: the appliance is at rest and the card has no plug that is on to look at: power sensor only, an `input_boolean` / `binary_sensor` that is off, or an entity reporting `idle`, `ready`, `paused`…
- **Off**: the plug is off, or (TV, monitor, PC, laptop, consoles…) the appliance draws less than `standby_threshold`, even when the plug is on: the state describes the appliance, the power button describes the plug. Raise or lower `standby_threshold` to move the line between Off and Standby.

To show the same text for both, give them the same label (`idle: Ready`, `standby: Ready`).

### Labels for one extra tile

`state_labels` inside an `extra_tiles` entry replaces the state text of that tile only, on every card with tiles. Handy on narrow cards, where a long word such as "Geschlossen" is cut off. Give the raw state of the entity (as in the developer tools: `on` / `off` for a contact sensor) and your text; states you leave out keep the text of Home Assistant.

```yaml
extra_tiles:
  - entity: binary_sensor.bathroom_window_contact
    name: Window
    state_labels:
      "on": Open
      "off": Shut
```

### Statistics in an extra tile

`stat_type` and `period` inside an `extra_tiles` entry show a value computed from Home Assistant's long-term statistics instead of the current state, on every card with tiles (#1245). No Utility Meter is needed. The syntax is the one of the native Statistic card.

```yaml
extra_tiles:
  - entity: sensor.air_compressor_energy_total
    name: Energy this month
    icon: mdi:lightning-bolt
    stat_type: change
    period:
      calendar:
        period: month
  - entity: sensor.air_compressor_cost_total
    name: Cost last month
    icon: mdi:cash
    stat_type: change
    period:
      calendar:
        period: month
        offset: -1
  - entity: sensor.air_compressor_energy_total
    name: Last 7 days
    stat_type: change
    period:
      rolling_window:
        duration:
          days: 7
```

- `stat_type`: `change` (default, for a meter that adds up: energy, cost, water), `mean`, `min` or `max` (for a measurement: power, temperature).
- `period`: `calendar` (`period`: `day`, `week`, `month` or `year`, and `offset: -1` for the previous one), `rolling_window` (`duration`, and an optional `offset`) or `fixed_period` (`start_time`, `end_time`). Without `period`, all the recorded statistics are used.
- The entity must have long-term statistics (a `state_class`). The tile keeps the unit of the entity and shows `–` while loading, without statistics, or when `stat_type` or `period` is not valid.
- The value is read again every 5 minutes, or after a minute when the entity changes. Home Assistant itself updates its statistics every 5 minutes.
- `state_labels` and `dropdown` have no effect on such a tile.

### Custom tile labels

`labels` renames the tiles under the drawing, in any language. Give the tile key and your text; tiles you leave out keep the built-in translation. In the visual editor, the **Custom tile labels** field takes the same `key: text` lines.

```yaml
type: custom:appliance-sauna-card
entity: switch.sauna
labels:
  temp: Chaleur
  power: Conso
  energy: Total
```

| Card | Tile keys |
|---|---|
| Washer, dryer, fridge, oven… (all appliance cards) | `power`, `energy`, `yday` ("Yesterday x kWh" of the energy tile), `cost`, `remaining`, `temperature`, `target`, `fridge_temp`, `freezer_temp`, `zone_top`, `zone_bottom`, `humidity`, `level`, `pellets`, `keg`, `battery`, `water`, `today`, `speed`, `progress`, `nozzle`, `bed`; water heater: `grid`, `energy_grid`, `solar_surplus`, `energy_solar`; washer, dryer, dishwasher, water heater: `last_cycle`, `cycle_duration`, `cycle_energy`, `cycle_cost`; wet & dry vacuum: `clean_water`, `dirty_water`; solar: `production`, `today`, `savings`, `of_peak` |
| Aquarium | `power`, `energy`, `temp`, `cost` |
| Linky | `power`, `active`, `hp`, `hc`, `injection`, `injection_power`, `tariff`, `cost` |
| Battery | `power`, `energy`, `temp` |
| EV charger | `power`, `energy`, `soc`, `status`, `duration`, `cost` |
| Robot vacuum (solo) | `battery`, `status`, `area`, `time`, `fan`, `filter`, `brush` |
| Robot mower (solo) | `battery`, `status`, `area`, `time`, `next`, `blade` |
| Pellet boiler | `status`, `power`, `flow`, `ret`, `pellets`, `energy`, `cost` |
| Gas boiler | `power`, `energy`, `gas`, `cost`, `flow`, `ret`, `pressure`, `mod` |
| Water heat pump | `power`, `heat`, `cop`, `flow`, `ret`, `delta`, `buffer`, `src_in`, `src_out`, `rate`, `energy`, `heat_energy`, `scop` |
| Diesel heater | `power`, `energy`, `fuel`, `used`, `cost`, `temp`, `flue` |
| Jacuzzi | `power`, `energy`, `temp`, `target`, `ph`, `cost` |
| Barrier, gates, garage door | `position`, `power`, `energy`, `cost`, `since` |
| Sauna | `temp`, `target`, `humidity`, `power`, `energy`, `cost` |
| Pumps (water, industrial, sump) | `flow`, `pressure`, `power`, `temp`, `level`, `runtime`, `starts`, `energy`, `cost` |
| Pool robot | `status`, `filter`, `water_level`, `water_temp`, `time`, `battery`, `mode`, `power`, `energy` |
| UPS | `charge`, `runtime`, `load`, `power`, `input`, `output`, `energy` |
| Underfloor heating | `temp`, `target`, `floor`, `water`, `power`, `energy`, `cost` |
| Lights (all 10) | `brightness`, `power`, `energy` |

### Custom tile icons

`icons` changes the icon of a tile, with the **same keys as `labels`**. Give the tile key and an icon (`mdi:…`); tiles you leave out keep their default icon. In the visual editor, the **Custom tile icons** field takes the same `key: icon` lines. Currently supported by the mailbox card (more cards to follow).

```yaml
type: custom:appliance-mailbox-card
labels:
  count: Parcels
icons:
  count: mdi:mailbox
```
### Extra controls (`extra_controls`)

Options of a dishwasher shown before the cycle, Stop while it runs:

![extra_controls](1027-extra-controls.png)

```yaml
type: custom:appliance-dishwasher-card
entity: sensor.dishwasher_state
power: sensor.dishwasher_power
extra_controls:
  - entity: select.dishwasher_program
    name: Program
    visible: { entity: sensor.dishwasher_operation, state: ready }
  - entity: switch.dishwasher_half_load
    name: Half load
    icon: mdi:circle-half-full
    visible: { entity: sensor.dishwasher_operation, state: ready }
  - entity: script.dishwasher_start
    name: Start
    icon: mdi:play
    visible: { entity: sensor.dishwasher_operation, state: ready }
  - entity: button.dishwasher_stop
    name: Stop
    icon: mdi:stop
    confirm: true
    visible: { entity: sensor.dishwasher_operation, state: run }
# a number as a slider instead of − / +:
#  - entity: number.speaker_volume
#    icon: mdi:volume-high
#    control: slider
# extra_controls_collapsed: true   # one "Settings" line instead
```

## Type-specific options

| Option | Cards |
|---|---|
| `remaining` | washer, dryer, dishwasher, oven, microwave, air fryer — minutes, `H:MM[:SS]`, or a timestamp of the end |
| `progress` | washer, dryer, dishwasher — % |
| `program` | washer, dryer, dishwasher, oven, microwave, air fryer |
| `phase`, `phase_map` | washer, dryer, washer-dryer, dishwasher: current phase of the cycle, see [Phase sensor](cards/washer-dryer-dishwasher.md#phase-sensor) (#1076) |
| `door` | all except water heater (`binary_sensor`, `on` = open) |
| `temperature`, `target_temperature` | water heater, oven, fridge (`temperature` only) |
| `freezer_temperature`, `freezer_door` | fridge |
| `power_level` (1–5), `pellet_level` (%), `ignition_threshold` (default 250 W), `pellet_alert` (default 15 %) | pellet stove |
| `temperature` (water), `runtime` (filtration time today), `speed` (rpm or %), `max_power` | pool pump |
| `flex_temperature`, `flex_max_temperature` | Fridge: third compartment (flex / convertible zone) temperature sensor, shown as a Flex zone tile and on the lower right door (`four_door`) or top drawer (`french`); optional alert threshold |
| `progress`, `remaining`, `program` (job name), `temperature` (nozzle), `nozzle_temperatures` (list of 2–4 nozzle sensors, shown as T0, T1…), `bed_temperature`, `filament_color` | 3D printer |
| `temperature`, `door`, `freezer_max_temperature` (default −12 °C), `freezer_min_temperature` (optional) | chest freezer, drawer freezer |
| `power` (production), `energy` (today), `cost` (savings), `max_power` (peak Wp, default 3000), `sun_entity` (default `sun.sun`) | solar panels |
| `speed` (select/sensor: text, level or %), `humidity`, `high_threshold` (default 35 W), `humidity_max` (default 70 %) | extractor fan (VMC) |
| `humidity` (sensor, shown as a tile), `humidity_max` (optional alert threshold, no default) | wine cooler |
| `zone_1`…`zone_4` (level 0–9, W or %), `zone_power` (default 1500 W), `residual_minutes` (default 10) | cooktop |
| `mode` (pilot wire / select: comfort, comfort -1, comfort -2, eco, frost, off), `window`, `temperature`, `target_temperature`, `humidity`, `max_power` (default 1500 W) | electric radiator (`humidity` also on the heated towel rail; otherwise `current_humidity` of a `climate` entity) |
| `max_temperature` (default 8), `freezer_max_temperature` (default −12), `min_temperature`, `freezer_min_temperature` (optional, **too cold** alert) | fridge alerts; with `freezer_temperature` the display and a second corner pill also show the freezer |
| `style`: `top` (default), `bottom`, `bottom_door`, `french`, `four_door`, `american` | fridge layout |
| `zone2_temperature`, `max_temperature_2` (default = `max_temperature`) | dual-zone wine cooler |

## How the status is computed

1. `entity` set to a descriptive state (`running`, `finished`, `idle`, `off`… or a free text such as *Rinsing*) → used as-is.
2. `entity` is an `input_boolean`/`binary_sensor` → `on` = running.
3. `entity`/`switch` is a plug that is on → the **power sensor** decides (above `threshold` = running, otherwise standby).
4. Power only → above `threshold` = running.

**Phases** (washer, dryer, dishwasher): if the status entity or `program` contains *wash/lavage*, *rinse/rinçage*, *spin/essorage*, *dry/séchage* or *cool/refroidissement*, the illustration and LCD follow that phase (water, foam, fast spin…). Otherwise the default phase is used. When your integration has a separate phase sensor, give it to `phase`: it takes priority, see [Phase sensor](cards/washer-dryer-dishwasher.md#phase-sensor).

**Detecting the state without the power sensor**: when `entity` is a `binary_sensor` or an `input_boolean`, its state wins over the power sensor on the **laptop and desktop PC** cards (since 1.23.1). Useful when a charging automation cuts the plug while the machine is still running: a `ping` binary sensor then reports the real state, and the power tile keeps showing the plug's consumption. In that case do not set `switch:` to that plug — a plug reported `off` forces the off state.

Tip: for washers, a cycle-detection automation driving an `input_boolean` is more reliable than raw power (soaking phases drop to a few watts). Ready-to-use example below.

## Choose the device

Instead of picking entities one by one, choose the device in the visual editor. The card finds the status, power, energy, remaining time and so on by itself.

```yaml
type: custom:appliance-washer-card
device:
  - 1a2b3c4d5e6f      # the washing machine
  - 6f5e4d3c2b1a      # its smart plug
```

![Visual editor with a device chosen](device-option.webp)

Once a device is chosen, the editor only shows the name, the model or colour (if the card has one), the device and three closed sections:

- **Found on the device: 9 of 12** shows, in each field, the entity that was found, and its current state under it. Nothing is written in the configuration: the card uses what was found. Choose an entity only to replace it, and clear the field to go back to the device.
- **Not on this device (3)** holds the fields for which nothing was found. They are optional. This section is left out if everything was found; if nothing was, all the fields are in the first one.
- **Options** holds everything else, including the entities that are never filled by themselves (`switch`…) and the custom tile labels.

Without a device, the editor shows all the fields as before.

- **What you fill in always wins.** Only the options left empty are filled. Set one to `false` to keep it empty (`energy: false`).
- **Several devices** can be combined: an appliance and its smart plug, or a boiler that Home Assistant splits into several devices. When two of them fit, the first in the list is used.
- The search uses the key each integration gives its entities, then the device class, then the end of the entity ID. It does not depend on the language, except for entities found by their ID only.
- Hidden and disabled entities are left out.
- Options that take a list (`ams`, NAS volumes, leak sensors, batteries…) get every entity that fits, in the order of the devices, then of the entity IDs.
- **Nothing that cuts the power, opens, unlocks, sounds or restarts something is ever filled**: `switch`, the lock of the video doorbell, the valve of a meter, the open / stop buttons of a gate, restart and test buttons. Such a button is only shown when you ask for it. Child lock, chime, indicator light, quiet mode and light sync are harmless settings and are filled.
- **The exception is a card about a switch, a lock, a cover or a valve**: there, that entity is what you want to see, so `entity` is filled when the device has exactly one. These cards are: smart plug, [simple switch](cards/simple-switch.md), [smart lock](cards/smart-lock.md), [barrier, gates and garage door](cards/access.md), [shutters, blinds, awnings, windows](cards/shutters.md), [sliding curtain](cards/sliding-curtain.md), [chicken coop](cards/chicken-coop.md) (`entity_door`), [projector screen](cards/projector-screen.md) and [lift](cards/projector-lift.md), [garden tap](cards/smart-tap.md), [water valve](cards/water-valve.md) and [perfume diffuser](cards/perfume-diffuser.md) (Rituals only).
- A fridge, freezer or wine cooler that only reports the temperature it is **set to** shows that one.
- If nothing suitable is found, the option stays empty: fill it in as before.

| Card | Options found, besides power, energy and cost |
|---|---|
| Washer, washer-dryer, dryer, dishwasher | `entity`, `remaining`, `progress`, `program`, `phase`, `door` (LG ThinQ, Home Connect, SmartThings, Miele, Whirlpool, Matter) |
| Oven, microwave | `entity`, `remaining`, `program`, `door`; oven also `temperature`, `target_temperature` and, with `cavities: 2`, `status_2`, `temperature_2`, `target_temperature_2`, `remaining_2`. The upper oven is cavity 1 |
| [Cooktop](cards/hob.md), [range hood](cards/tv-range-hood.md), [air fryer](cards/air-fryer.md) | status, cooking zones `zone_1` to `zone_4`, fan speed, light, time and temperature |
| Fridge, freezers, wine cooler | temperatures of each zone, doors |
| [3D printer](cards/printer-3d.md) | `entity`, `progress`, `remaining`, `program` (the current stage, never the name of the print), layers, nozzle and bed temperatures, `light`, `camera`, `ams` (Creality `ha_creality_ws`, Bambu Lab, Moonraker, PrusaLink, Prusa Connect, Elegoo) |
| [Printer](cards/printer.md) | status, page counter, ink and toner levels |
| TV, AV receiver, smart speaker, PS5, Xbox, HTPC, TV box, soundbar | `entity` (the `media_player`), `picture_mode`, bass, treble |
| Fans, air purifier, air conditioner, heat pump, radiator, humidifier, dehumidifier, water heater, stoves, spas, sauna | the main entity, temperatures, pressure, filters, levels |
| Boilers and heat pumps | status, flame, flow and return temperature, pressure, modulation, outdoor and hot water temperature, pumps and valves |
| Vacuums, mower, pool robot | `entity`, battery, area, time, status, consumables |
| Solar, batteries, Solarbank, EV charger, UPS, electric, gas, water and heat meters | production, charge, power per phase, tariffs, index, flow |
| Doors, motion, leaks, smoke, air quality, climate, weather, plants, scale | the sensors, by device class |
| NAS, mini PC, Raspberry Pi, internet box, Starlink, Zigbee coordinator | load, memory, temperatures, network, uptime; volumes and drives of a Synology NAS |
| Cameras, [video doorbell](cards/video-doorbell.md) | camera, motion, person, animal, vehicle, package, ring, last ring, battery, chime, light |
| Pet feeder, fountain, litter box, food recycler, laser engraver, perfume diffuser | status, levels, errors, consumables |
| Other appliances of the common list | power, energy, cost, temperature, humidity, battery… when the card has the option |

The page of each card lists the options it fills. The option does not exist on the cards that are not about one device: [weather](cards/weather.md), [solar house](cards/solar-house.md), [energy monitor](cards/energy-monitor.md), [kitchen timer](cards/kitchen-timer.md), [waste bin](cards/poubelle.md), and on the [alarm keypad](cards/alarm-keypad.md), where choosing a device must not arm or disarm anything. [Tesla](cards/tesla.md), [toothbrush](cards/toothbrush.md), [anemometer](cards/anemometer.md) and [gateway](cards/gateway.md) have their own way of finding the entities.

## Several appliances of the same kind

Each card is independent: it only reads the entities in its own configuration and keeps its own status, timers and drawing. Two washing machines, a washer and a washer-dryer or several fridges can sit side by side; just give each card its own entities (and a `name` to tell them apart).

## Modes (radiator and heated towel rail)

With a `mode` entity (`select`, `input_select`, or a `climate` entity used as `entity`), the radiator and the heated towel rail show up to six buttons — **Comfort, Comfort -1, Comfort -2, Eco, Frost protection, Off** (the six pilot-wire orders) — to switch mode, and the active mode is highlighted. Options are matched by name (Confort, Confort -1 / comfort-1, Confort -2 / comfort-2, Eco/Nuit, Hors-gel, Arrêt/Off…); a button is only shown if a matching option exists. Hide them with `show_modes: false`.

```yaml
type: custom:appliance-towel-dryer-card
power: sensor.towel_rail_power
mode: select.towel_rail_mode
```

## Power button safety

The power button only appears when you set `switch:`. On the **washer, dryer, dishwasher and pellet stove**, cutting the plug **while a cycle is running (or the stove is burning)** takes **two clicks**: the first one turns the button red and shows "Cycle running – click again to cut power" for 4 seconds. On the **desktop PC and server rack**, cutting the plug while the machine is on or asleep also takes two clicks ("Computer on – click again to cut power"). Turning the plug on, or off while idle, stays a single click. Set `confirm_off: false` to turn this off. Set `confirm_always: true` ("Always confirm before cutting power" in the visual editor) to require the second click on any card as soon as the plug is on.

Advice: on a washing machine you usually don't need `switch:` at all. Leave it out and the button won't be shown.

## Examples

```yaml
type: custom:appliance-washer-card
entity: input_boolean.washer_running
power: sensor.washer_power
energy: sensor.washer_energy_daily
cost: sensor.washer_cost_today
```

```yaml
type: custom:appliance-water-heater-card
switch: switch.water_heater
power: sensor.water_heater_power
temperature: sensor.water_heater_temperature
target_temperature: input_number.water_heater_target
```

```yaml
type: custom:appliance-fridge-card
power: sensor.fridge_power
temperature: sensor.fridge_temperature
freezer_temperature: sensor.freezer_temperature
door: binary_sensor.fridge_door
```

## Theming

The cards use your theme variables. You can override them in a theme or with card-mod:

```yaml
appliance-active-color: "#03a9f4"
appliance-heat-color: "#ff8a3d"
appliance-cold-color: "#2b9af9"
appliance-alert-color: "#db4437"
appliance-ok-color: "#43a047"
appliance-illustration-size: 116px
```

## Sélecteur de cartes : une seule entrée

La carte `custom:appliance-card` (**Appliance électroménager – Carte unique**) est **la seule entrée Appliance du sélecteur de Home Assistant, par défaut** : on l'ajoute, puis on choisit le type d'appareil dans une liste de son éditeur. Les cartes déjà posées (YAML) continuent de marcher. L'aperçu live des cartes individuelles est désactivé par défaut (onglet « Par carte » plus fluide).

Dans l'éditeur de cette carte, trois cases (réglage enregistré dans le navigateur, à cocher aussi sur le smartphone, puis recharger la page) :

- **N'afficher que la carte unique Appliance** (cochée par défaut) : décoche-la, puis recharge la page, pour revoir toutes les cartes Appliance une par une dans le sélecteur.
- **Afficher l'aperçu des cartes Appliance dans le sélecteur (plus lent)** : réactive l'image animée de chaque carte Appliance dans le sélecteur. Pour la cocher : « Ajouter une carte », cherche « Appliance », choisis **Appliance électroménager – Carte unique**, coche la case dans l'éditeur, puis recharge la page.
- **Désactiver les aperçus de toutes les cartes personnalisées** : plus aucun aperçu live pour les cartes personnalisées, y compris celles d'autres dépôts HACS. Les aperçus des cartes natives de Home Assistant ne sont pas concernés.

Équivalent sans l'éditeur, dans la console du navigateur :

```js
localStorage.setItem('applianceCardsSinglePicker', '0');   // '0' = afficher toutes les cartes ; '1' (ou rien) = carte unique seule
localStorage.setItem('applianceCardsPreviews', '1');
localStorage.setItem('applianceCardsNoPreview', '1');
```

(ou `window.applianceCardsSinglePicker = false` (toutes les cartes) / `window.applianceCardsPreviews = true` / `window.applianceCardsNoPreview = true` avant le chargement du module ; retire les clés pour revenir à l'état par défaut.)

```yaml
type: custom:appliance-card
appliance: appliance-washer-card
entity: sensor.lave_linge
```

### Illustration area that fits the drawing

On wide, flat appliances (air conditioner, AV receiver), the illustration area follows the real size of the drawing instead of a fixed 120 × 140 frame, so there is no empty space above and below. While an effect is running (air flow, sound waves), the area grows to contain it. `autofit: false` goes back to the fixed frame.
