# LG kitchen range

LG fridges, kimchi fridges, wine cellars, dishwashers, ovens, ranges, microwaves, cooktops, hoods and the HomeBrew, on the ordinary cards of this project. `model` draws the appliance, `finish` its colour. A colour that LG does not sell for that model gives the first one of its list. Without an LG `model` nothing changes on these cards.

They read the [LG ThinQ](https://www.home-assistant.io/integrations/lg_thinq/) integration and the community integration [SmartThinQ LGE Sensors](https://github.com/ollo69/ha-smartthinq-sensors). Every state of these has its own picture, also with `animations: false`. The appliance keeps the same size, shape and place in every state: only doors, lights, displays and symbols change. The line under the title ("Door open", "Too warm", "Ends at …") keeps its place too, so the card keeps its height.

For washers, dryers and Stylers see [the laundry range](washer-dryer-dishwasher.md#lg-laundry-range-washer-washer-dryer-dryer-styler).

What is drawn and what is not: [LG range](lg-range.md).

![LG fridges, wine cellars, dishwasher, oven, range, microwave and HomeBrew](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/lg-kitchen.webp)

## Models

| Card | `model` | Appliance | `finish` |
|---|---|---|---|
| Fridge | `lg_american` | American style, water dispenser | `black_steel`, `black` |
| Fridge | `lg_american_instaview` | American style, InstaView glass | `black_steel`, `stainless` |
| Fridge | `lg_multidoor` | Multi-door, water dispenser | `silver`, `black_steel` |
| Fridge | `lg_multidoor_plain` | Multi-door | `silver` |
| Fridge | `lg_multidoor_instaview` | Multi-door, InstaView | `black_steel` |
| Fridge | `lg_french` | French door, two drawers | `black_steel` |
| Fridge | `lg_french_instaview` | French door, InstaView | `black_steel` |
| Fridge | `lg_moodup` | MoodUP | `lux` |
| Fridge | `lg_tall` | Tall, freezer below | `silver`, `black_steel` |
| Fridge | `lg_kimchi4` | Kimchi fridge, 4 doors | `silver` |
| Fridge | `lg_kimchi3` | Kimchi fridge, 3 doors | `beige`, `white`, `silver` |
| Chest freezer | `lg_kimchi_lid` | Kimchi fridge, lids on top | `silver` |
| Wine cooler | `lg_cellar_tall` | Wine cellar, tall | `green`, `beige` |
| Wine cooler | `lg_cellar` | Wine cellar, low | `green` |
| Wine cooler | `lg_cellar_81` | Wine cellar, 81 bottles | `green` |
| Wine cooler | `lg_cellar_77` | Wine cellar, 77 bottles | `beige` |
| Wine cooler | `lg_cellar_mini` | Wine cellar, mini | `beige`, `pink` |
| Dishwasher | `lg_dishwasher` | Freestanding | `black`, `silver`, `platinum` |
| Dishwasher | `lg_dishwasher_integrated` | Integrated | `white` |
| Dishwasher | `lg_dishwasher_top` | Controls on the top edge (US) | `stainless` |
| Dishwasher | `lg_dishwasher_front` | Controls on the front (US) | `stainless`, `white` |
| Oven | `lg_wall_oven` | Wall oven | `stainless`, `black` (Black Stainless Steel) |
| Oven | `lg_double_oven` | Double wall oven | `stainless`, `black_steel` |
| Oven | `lg_combo_oven` | Wall oven with a microwave above | `stainless`, `white` |
| Oven | `lg_range` | Range, slide-in | `stainless` |
| Oven | `lg_range_double` | Range with two ovens | `stainless` |
| Oven | `lg_range_back` | Range with a panel at the back | `stainless` |
| Microwave | `lg_microwave_otr` | Over-the-range, with hood fan and light (MVEL2137) | `stainless`, `black_steel` |
| Microwave | `lg_microwave_mvel2033` | Over-the-range, MVEL2033 | `stainless` |
| Microwave | `lg_microwave_mvem1825` | Over-the-range, MVEM1825 | `stainless`, `black_steel` |
| Microwave | `lg_microwave_mvef1323`, `lg_microwave_mvef1337` | Over-the-range, low profile, MVEF1323 and MVEF1337 | `stainless` |
| Microwave | `lg_microwave_studio` | Over-the-range, LG Studio | `white` |
| Microwave | `lg_microwave_builtin` | Built-in | `stainless`, `black_steel` |
| Cooktop | `lg_induction` | Induction hob | `black` |
| Cooktop | `lg_range_glass` | Top of a range, glass | `stainless` |
| Cooktop | `lg_range_gas` | Top of a range, gas | `stainless` |
| Range hood | `lg_hood` | Wall hood | `stainless`, `black_steel` |
| Beer tap | `lg_homebrew` | LG HomeBrew | `silver`, `green`, `beige` |

The fridges open the doors or the drawer of the part whose sensor is on: `door` for the fridge, `freezer_door` for the freezer. As on the real ones, `lg_multidoor`, `lg_french` and `lg_french_instaview` show both temperatures at the dispenser; the American style models, `lg_multidoor_plain`, `lg_multidoor_instaview`, `lg_moodup`, `lg_tall`, `lg_kimchi4` and `lg_kimchi3` have their display inside, so the temperatures show in the drawing only with the fridge open. Under an LG fridge, a snowflake shows while the compressor works and the off sign when the fridge is off; at rest there is nothing. The round display of `lg_homebrew` shows the step and, as a ring, the value of `keg_level`; a glass stands on the tray only while `pouring` is on or the beer is ready. Of `lg_kimchi_lid` you see the front edge of the two lids; with `door` open they stand up behind it. The wall ovens and ranges light up behind the window of the part that works; with two ovens (`status` and `status_2`) each has its own window and its own line on the display. The colour panels of `lg_moodup` are drawn as they look with their light off. Nothing shows on the front of `lg_dishwasher_integrated`: the time left is in the text of the card.

The kimchi fridges and the wine cellars are Korean models; the wall ovens, ranges, microwaves, cooktops and hoods are US models.

## Examples

Fridge. LG ThinQ gives only the two set temperatures, as `number` entities; with your own sensors the card shows the real ones:

```yaml
type: custom:appliance-fridge-card
model: lg_french
finish: black_steel
temperature: number.fridge_temperature
freezer_temperature: number.freezer_temperature
door: binary_sensor.fridge_door
notification: event.fridge_notification
lamps:
  - switch.fridge_express_mode
  - binary_sensor.fridge_eco_friendly
  - select.fridge_fresh_air_filter
```

Kimchi fridge, one sensor for each compartment, from the top (left before right):

```yaml
type: custom:appliance-fridge-card
model: lg_kimchi3
finish: beige
entity: sensor.kimchi_top
compartment_1: sensor.kimchi_top
compartment_2: sensor.kimchi_middle
compartment_3: sensor.kimchi_bottom
```

Wine cellar:

```yaml
type: custom:appliance-wine-cooler-card
model: lg_cellar
temperature: number.wine_upper_temperature
zone2_temperature: number.wine_lower_temperature
light: number.wine_light
lamps:
  - switch.wine_ventilation
```

LG ThinQ gives a wine cellar no door sensor, no power or on/off sensor and no measured temperature: there is only the light, the temperature you set (one or two), the ventilation or humidity setting, Sabbath mode and the notifications. For `door`, `power` or a measured `temperature`, use sensors of your own; without them the card leaves those out.

Dishwasher:

```yaml
type: custom:appliance-dishwasher-card
model: lg_dishwasher
finish: silver
entity: sensor.dishwasher_current_status
program: sensor.dishwasher_current_cycle
remaining: sensor.dishwasher_remaining_time
door: binary_sensor.dishwasher_door
error: event.dishwasher_error
notification: event.dishwasher_notification
remote_start: binary_sensor.dishwasher_remote_start
lamps:
  - binary_sensor.dishwasher_rinse_refill
  - sensor.dishwasher_rinse_level
```

Two ovens, or an oven with a microwave above it. The main entities are the upper one, those ending in `_2` the lower one, as for [the other ovens with two cavities](oven-hob.md):

```yaml
type: custom:appliance-oven-card
model: lg_double_oven
entity: sensor.oven_upper_current_status
target_temperature: number.oven_upper_target_temperature
program: select.oven_upper_cook_mode
status_2: sensor.oven_lower_current_status
target_temperature_2: number.oven_lower_target_temperature
```

Range, oven and cooktop on one card:

```yaml
type: custom:appliance-oven-hob-card
power: sensor.range_power
oven:
  model: lg_range
  entity: sensor.range_oven_state
hob:
  model: lg_range_gas
  zone_state_1: sensor.range_left_front
  zone_state_2: sensor.range_right_front
  zone_state_3: sensor.range_left_rear
  zone_state_4: sensor.range_right_rear
  zone_state_5: sensor.range_center
```

Cooktop, a state and a level for each zone:

```yaml
type: custom:appliance-hob-card
model: lg_induction
zone_state_1: sensor.cooktop_left_front_current_status
zone_1: sensor.cooktop_left_front_power_level
remote_start: binary_sensor.cooktop_remote_start
```

Microwave over the range, and hood:

```yaml
type: custom:appliance-microwave-card
model: lg_microwave_otr
entity: sensor.microwave_current_status
fan_speed: fan.microwave_fan
light: number.microwave_light
---
type: custom:appliance-range-hood-card
model: lg_hood
entity: binary_sensor.hood_operation
speed: fan.hood
light: number.hood_light
```

HomeBrew:

```yaml
type: custom:appliance-beer-tap-card
model: lg_homebrew
entity: sensor.homebrew_current_status
program: sensor.homebrew_recipe
keg_level: sensor.homebrew_recipe_progress
lamps:
  - sensor.homebrew_wort
  - sensor.homebrew_yeast
  - sensor.homebrew_hop_oil_capsule_1
```

## Options of these drawings

| Option | Cards | Shows |
|---|---|---|
| `lamps` | all | List of entities, each one a small round symbol while it is on (see below). The symbol comes from the translation key that LG ThinQ gives the entity, otherwise from the end of the entity id |
| `notification` | all but cooktop, hood and beer tap | *Notification* event entity: its text and a lamp for one hour |
| `error` | dishwasher | *Error* event entity: its reason, while the status is `error` |
| `remote_start` | dishwasher, oven, cooktop | *Remote start* binary sensor, as a lamp |
| `delayed_end` | dishwasher | End time of a delayed start |
| `compartment_1` to `compartment_4` | fridge, chest freezer | What each compartment of a kimchi fridge is set to |
| `zone_state_1` to `zone_state_5` | cooktop | State of each zone: 1 front left, 2 front right, 3 back left, 4 back right, 5 centre |
| `zone_1` to `zone_5` | cooktop | Level of each zone, same order |
| `fan_speed`, `light` | microwave | Fan and light of the hood under it: `fan`, `light`, `number`, `select` |
| `speed`, `light` | range hood | Also a `fan` and a `number` |
| `program` | dishwasher, oven, beer tap | Cycle, cooking mode or recipe, as a lamp |

## States and pictures

### Current status (dishwasher, oven, microwave, cooktop, HomeBrew)

The *Current status* sensor of LG ThinQ has one list of words for all appliances. Yours uses only some of them; all are drawn. A small symbol is beside or over the lit window while the appliance works, a large one takes its place when it does not. The last column is for an oven or a microwave: the dishwasher shows its racks and water, the cooktop has only the symbol, the HomeBrew has it in the round display.

| State | Home Assistant text | Display | Symbol | Inside |
|---|---|---|---|---|
| `add_drain` | Filling | DRAIN | small: tub, arrow down | Lit inside, food, heating elements |
| `as_pop_up` | Product requires attention | ERROR | large: warning triangle | Dark inside, nothing moves |
| `cancel` | Cancel | CANCEL | large: cross | Dark inside, nothing moves |
| `carbonation` | Carbonation | CO2 | small: glass with bubbles | Bubbles in the round display |
| `change_condition` | Settings Change | SET | large: sliders | Dark inside, nothing moves |
| `charging` | Charging | CHARG | small: battery with lightning | Lit inside, food, heating elements |
| `charging_complete` | Charging completed | FULL | large: full green battery | Dark inside, nothing moves |
| `checking_turbidity` | Detecting soil level | SOIL | small: spotted drop | Lit inside, food, heating elements |
| `cleaning` | Cleaning | CLEAN | small: two sparkles | Sparkles inside, no food |
| `cleaning_is_done` | Cleaning is done | END | large: green tick with sparkles | Dark inside, nothing moves |
| `complete` | Done | END | large: green tick | Dark inside, nothing moves |
| `cook` | Cooking | COOK | small: pan | Lit inside, food, heating elements |
| `cook_complete` | Done | END | large: green tick | Dark inside, nothing moves |
| `cooking_in_progress` | Cooking | COOK | small: pan | Lit inside, food, heating elements |
| `cool_down` | Cool down | COOL | small: thermometer, arrow down | Blue inside |
| `cooling` | Cooling | COOL | small: thermometer, arrow down | Blue inside |
| `detecting` | Detecting | SENSE | small: scales | Lit inside, food, heating elements |
| `detergent_amount` | Providing the info about the amount of detergent | DOSE | small: measuring cup | Lit inside, food, heating elements |
| `diagnosis` | Smart diagnosis is in progress | CHECK | large: heart-beat line | Dark inside, nothing moves |
| `dispensing` | Auto dispensing | DOSE | small: bottle and drop | Lit inside, food, heating elements |
| `display_loadsize` | Load size | LOAD | small: shirt | Lit inside, food, heating elements |
| `done` | Done | END | large: green tick | Dark inside, nothing moves |
| `drying` | Drying | DRY | small: dryer sign | Glow and a little steam |
| `during_aging` | Aging | AGE | small: barrel | Dark inside, nothing moves |
| `during_fermentation` | Fermentation | FERM | small: fermenter with bubbles | Bubbles in the round display |
| `end` | Finished | END | large: green tick | Dark inside, nothing moves |
| `end_cooling` | Drying | COOL | small: box, arrow down | Blue inside |
| `error` | Product requires attention | ERROR | large: warning triangle | Dark inside, nothing moves |
| `extracting_capsule` | Capsule brewing | CAPS | small: capsule | Lit inside, food, heating elements |
| `extraction_mode` | Storing | KEEP | large: keg with a snowflake | Dark inside, nothing moves |
| `firmware` | Updating firmware | UPDATE | large: download arrow | Dark inside, nothing moves |
| `fota` | Updating | UPDATE | large: download arrow | Dark inside, nothing moves |
| `frozen_prevent_initial` | Freeze protection standby | FROST | large: snowflake | Dark inside, nothing moves |
| `frozen_prevent_pause` | Freeze protection paused | PAUSE | large: two amber bars, small: snowflake | Stopped where it was |
| `frozen_prevent_running` | Freeze protection in progress | FROST | small: snowflake | Blue inside |
| `homing` | Moving | HOME | small: house | Lit inside, food, heating elements |
| `initial` | Standby | READY | large: power sign | Dark inside, nothing moves |
| `initializing` | Standby | STBY | large: power sign | Dark inside, nothing moves |
| `lock` | Control lock | LOCK | large: padlock | Dark inside, nothing moves |
| `macrosector` | Remote is in use | REMOTE | large: radio waves | Dark inside, nothing moves |
| `melting` | Wort dissolving | MELT | small: ear of grain | Lit inside, food, heating elements |
| `monitoring_detecting` | Home Guard is active | GUARD | small: eye | Lit inside, food, heating elements |
| `monitoring_moving` | Going to the starting point | GUARD | small: eye with an arrow | Lit inside, food, heating elements |
| `monitoring_positioning` | Setting Home Guard start point | GUARD | small: eye with a cross-hair | Lit inside, food, heating elements |
| `night_dry` | Night dry | NIGHT | small: box with a moon | Glow and a little steam |
| `oven_setting` | Cooktop connected | LINK | large: chain link | Dark inside, nothing moves |
| `pause` | Paused | PAUSE | large: two amber bars, small: the step it was in | Stopped where it was |
| `paused` | Paused | PAUSE | large: two amber bars, small: the step it was in | Stopped where it was |
| `power_fail` | Power fail | POWER | large: crossed-out lightning | Dark inside, nothing moves |
| `power_off` | Off | (blank) | none | Everything dark |
| `power_on` | On | ON | large: ring with a line (on) | Dark inside, nothing moves |
| `preference` | Setting | SET | large: gear | Dark inside, nothing moves |
| `preheat` | Preheating | HEAT | small: thermometer, arrow up | Dim warm glow |
| `preheat_complete` | Preheating is done | HOT | small: thermometer with a tick | Bright glow |
| `preheating` | Preheating | HEAT | small: thermometer, arrow up | Dim warm glow |
| `preheating_is_done` | Preheating is done | HOT | small: thermometer with a tick | Bright glow |
| `prepareing_fermentation` | Preparing now | PREP | small: hourglass | Lit inside, food, heating elements |
| `presteam` | Ready to steam | HEAT | small: steam over a plate | Dim warm glow |
| `prewash` | Prewashing | PRE | small: tub with one line | Lit inside, food, heating elements |
| `proofing` | Proofing | PROOF | small: loaf | Lit inside, food, heating elements |
| `refreshing` | Refreshing | STEAM | small: star | Steam |
| `reservation` | Remote is in use | REMOTE | large: radio waves | Dark inside, nothing moves |
| `reserved` | Delay set | DELAY | large: clock | Dark inside, nothing moves |
| `rinse_hold` | Waiting to rinse | HOLD | small: tub with two lines | Lit inside, food, heating elements |
| `rinsing` | Rinsing | RINSE | small: tub with a shower | Lit inside, food, heating elements |
| `running` | Running | ON | small: play sign | Lit inside, food, heating elements |
| `running_end` | Complete | END | large: green tick | Dark inside, nothing moves |
| `setdate` | Remote is in use | REMOTE | large: radio waves | Dark inside, nothing moves |
| `shoes_module` | Drying shoes | SHOES | small: shoe | Lit inside, food, heating elements |
| `sleep` | In sleep mode | SLEEP | large: moon | Dark inside, nothing moves |
| `smart_grid_run` | Running smart grid | GRID | small: plug | Lit inside, food, heating elements |
| `soaking` | Soak | SOAK | small: full tub | Lit inside, food, heating elements |
| `softening` | Softener | SOFT | small: flower | Lit inside, food, heating elements |
| `spinning` | Spinning | SPIN | small: spiral | Lit inside, food, heating elements |
| `standby` | Standby | STBY | large: power sign | Dark inside, nothing moves |
| `stay` | Refresh | STEAM | small: three steam lines | Steam |
| `steam` | Refresh | STEAM | small: three steam lines | Steam |
| `steam_softening` | Steam softening | STEAM | small: steam and a drop | Steam |
| `sterilize` | Sterilize | STERIL | small: shield with a cross | Steam |
| `temperature_stabilization` | Temperature adjusting | TEMP | small: thermometer with an equals sign | Bright glow |
| `working` | Cleaning | CLEAN | small: two sparkles | Sparkles inside, no food |
| `wrinkle_care` | Wrinkle care | CARE | small: iron | Lit inside, food, heating elements |
| `unknown` | Unknown | - - - | large: question mark | Grey |
| `unavailable` | Unavailable | - - - | large: crossed-out radio waves | Grey |

The second oven (`status_2`) and each zone (`zone_state_1`…) use the same symbols in their own window or ring. A working zone lights up, brighter with its level: a red line on the induction hob, red rings under the glass, blue flames on gas. A zone that has just been on glows faintly for `residual_minutes`.

States with one text, or one meaning, in Home Assistant share a picture on purpose: `initial`, `standby` and `initializing`; `setdate`, `reservation` and `macrosector`; `firmware` and `fota`; `steam` and `stay`; `preheat` and `preheating`; `preheat_complete` and `preheating_is_done`; `cooling` and `cool_down`; `pause` and `paused`; `end`, `complete`, `done`, `running_end` and `cook_complete`; `cleaning` and `working`; `cook` and `cooking_in_progress`; `error` and `as_pop_up`.

### Fridge, freezer drawer, wine cellar

| State | Picture |
|---|---|
| on | Display lit, light on in the wine cellar |
| cooling (from `power`) | The snowflake under the appliance lights up and pulses, cold air under the fridge |
| off | Display and light out |
| `door` | The upper doors open, or the lids of the kimchi chest, or the glass door of the cellar |
| `freezer_door` | The lower doors or the drawer open |
| `light` of a wine cellar | Bottles brighter with the level, dark at 0 |
| unknown, unavailable | Grey, with a question mark or crossed-out radio waves |

### Compartments of a kimchi fridge

| State | Symbol on the door |
|---|---|
| `freezer` | snowflake |
| `fridge` | fridge |
| `kimchi` | kimchi jar |
| `meat_fish` | fish |
| `off` | power sign |
| `rice_grain` | bowl of rice |
| `storage` | box |
| `temperature_number` | number sign |
| `vegetable_fruit` | apple |
| `unknown` | question mark |
| `unavailable` | crossed-out radio waves |

### Hood, and the hood of a microwave

| State | Picture |
|---|---|
| fan `low`, `mid`, `high`, `turbo`, `max` | 1 to 5 lights, air streams, faster each step |
| light `low`, `high`, or a level | Light falls below the hood, brighter with the level |
| on, no fan or light | Power sign lit |
| off | All out |

`lg_microwave_builtin` has no hood: its fan and light are lamps.

### Cycle, cooking mode, recipe (`program`)

| State | Lamp |
|---|---|
| `auto` | A in a ring |
| `delicate` | wine glass |
| `download_cycle` | download arrow |
| `eco` | leaf |
| `express` | double arrow |
| `heavy` | pan |
| `machine_clean` | drum with a star |
| `normal` | plate |
| `quick` | stopwatch |
| `refresh` | star |
| `rinse` | tub with a shower |
| `short_mode` | long bar and short bar |
| `spray` | spray arm |
| `steam` | three steam lines |
| `turbo` | fan |
| `bake` | oven, heat below |
| `convection_bake` | oven with a fan, heat below |
| `convection_roast` | oven with a fan, heat above |
| `crisp_convection` | oven with a fan, zigzag below |
| `roast` | oven, heat above and below |
| `broil` | oven, heat above |
| `ipa`, `my_recipe`, `pale_ale`, `pilsner`, `red_ale`, `stout`, `wheat` | a glass with the first letters of the recipe, in the colour of the beer |

The recipe progress (`keg_level`) is the ring around the round display. `pouring` tilts the tap and fills the glass.

### Function lamps (`lamps`)

| Entity (translation key, or end of the entity id) | Appliance | Lamp |
|---|---|---|
| `express_mode` | fridge | snowflake with an arrow |
| `rapid_freeze` | fridge | snowflake |
| `express_fridge` | fridge | thermometer, arrow down |
| `ice_plus` | fridge | ice cube |
| `eco_friendly_mode` | fridge | leaf |
| `power_save_enabled` | fridge | half dial |
| `sabbath_mode` | fridge | two candles |
| `fresh_air_filter` | fridge | filter |
| `fresh_air_filter_remain_percent` | fridge | filter |
| `used_time` | fridge | drop in a filter |
| `water_filter_state` | fridge | drop in a filter |
| `water_filter_1_remain_percent` | fridge | drop in a filter |
| `fresh_air_filter` | kimchi fridge | filter |
| `one_touch_filter` | kimchi fridge | filter |
| `optimal_humidity` | wine cellar | drop with waves |
| `sabbath_mode` | wine cellar | two candles |
| `rinse_refill` | dishwasher | bottle with two drops |
| `machine_clean_reminder` | dishwasher | drum with a star |
| `signal_level` | dishwasher | ringing bell |
| `clean_light_reminder` | dishwasher | plate with a sparkle |
| `rinse_level` | dishwasher | bottle with two drops |
| `softening_level` | dishwasher | flower |
| `sound` | microwave | ringing bell |
| `clock_display` | microwave | clock |
| `display_scroll_speed` | microwave | scrolling text |
| `weight_unit` | microwave | scales |
| `wort_info` | Home Brew | ear of grain |
| `yeast_info` | Home Brew | three cells |
| `hop_oil_capsule_1` | Home Brew | hop cone, one mark |
| `hop_oil_capsule_2` | Home Brew | hop cone, two marks |
| `flavor_capsule_1` | Home Brew | fruit slice, one mark |
| `flavor_capsule_2` | Home Brew | fruit slice, two marks |
| `elapsed_day_state` | Home Brew | calendar |
| `elapsed_day_total` | Home Brew | calendar |

- A lamp is there only while its function is on. A level, a number of months or days, or a percentage is a ring that fills up, with the number.
- Fresh air filter has a second symbol: `auto` A in a ring, `off` cross, `power` double arrow, `replace` download arrow, `smart_off` cross, `smart_on` shield with a cross, `smart_power` shield with a cross. *Water filter state* has a green tick for `normal` and a download arrow for `replace`.
- A filter to replace or with 10 % or less, rinse aid or salt to refill and the machine clean reminder are amber and give an alert.
- Wort, yeast, hop oil and flavour each have a colour and two letters for every kind.

### Notifications

| Event | Lamps |
|---|---|
| `door_is_open` | bell, door |
| `drying_failed` | bell, warning triangle, dryer sign |
| `drying_is_complete` | bell, green tick, dryer sign |
| `error_during_cleaning` | bell, warning triangle, drum with a star |
| `error_during_washing` | bell, warning triangle, tub with water |
| `error_has_occurred` | bell, warning triangle |
| `filter_reset_complete` | bell, filter, green tick |
| `frozen_is_complete` | bell, green tick, snowflake |
| `lack_of_water` | bell, empty tank with a cross |
| `rinse_is_not_enough` | bell, bottle with two drops |
| `styling_is_complete` | bell, green tick, shirt |
| `time_to_change_filter` | bell, filter, download arrow |
| `time_to_clean` | bell, drum with a star |
| `time_to_clean_filter` | bell, filter, drum with a star |
| `timer_is_complete` | bell, green tick, clock |
| `washing_is_complete` | bell, green tick, tub with water |
| `water_is_full` | bell, full tank |
| `water_leak_has_occurred` | bell, drop over water |
| `charging_is_complete` | bell, full green battery |
| `cleaning_is_complete` | bell, green tick, play sign |
| `cleaning_is_completed` | bell, green tick with sparkles |
| `cleaning_is_failed` | bell, warning triangle, two sparkles |
| `cooking_is_complete` | bell, green tick, pan |
| `homeguard_is_stopped` | bell, eye, square |
| `motion_is_detected` | bell, eye with an arrow |
| `need_to_check_location` | bell, eye with a cross-hair |
| `pollution_is_high` | bell, warning triangle, fan |
| `preheating_is_complete` | bell, green tick, thermometer, arrow up |
| `salt_refill_is_needed` | bell, salt bag |
| `scheduled_cleaning_starts` | bell, clock, two sparkles |
| `time_to_change_water_filter` | bell, drop in a filter, download arrow |
| `water_filter_reset_complete` | bell, drop in a filter, green tick |

### Reasons of an error (dishwasher)

| Reason | Large symbol | Small symbol |
|---|---|---|
| `child_lock_active_error` | padlock | child |
| `clutch_error` | motor (M) | gear |
| `compressor_error` | thermometer, arrow down |  |
| `dispensing_error` | bottle with ! |  |
| `door_close_error` | door | cross |
| `door_lock_error` | padlock | door |
| `door_open_error` | door |  |
| `door_sensor_error` | door | sensor waves |
| `drainmotor_error` | motor (M) | tub, arrow down |
| `empty_water_alert_error` | full tank |  |
| `fan_motor_error` | motor (M) | fan |
| `filter_clogging_error` | filter |  |
| `frozen_error` | snowflake |  |
| `heater_circuit_error` | thermometer with ! | lightning |
| `high_power_supply_error` | lightning |  |
| `high_temperature_detection_error` | thermometer with ! |  |
| `inner_lid_open_error` | door | shirt |
| `le2_error` | motor (M) | sensor waves |
| `le_error` | motor (M) | lightning |
| `locked_motor_error` | motor (M) | play sign |
| `motor_error` | motor (M) |  |
| `motor_lock_error` | motor (M) | padlock |
| `need_water_drain` | full tank |  |
| `need_water_replenishment` | empty tank with a cross |  |
| `no_filter_error` | filter | cross |
| `out_of_balance_error` | tilted scales |  |
| `overfill_error` | tub, arrow up |  |
| `part_malfunction_error` | warning triangle | gear |
| `power_code_connection_error` | lightning | plug |
| `power_fail_error` | crossed-out lightning |  |
| `steam_heat_error` | three steam lines | thermometer with ! |
| `temperature_sensor_error` | thermometer with ! | sensor waves |
| `time_to_run_the_tub_clean_cycle_error` | drum with a star |  |
| `timeout_error` | warning triangle | clock |
| `turbidity_sensor_error` | spotted drop | sensor waves |
| `unable_to_lock_error` | padlock | door |
| `unbalanced_load_error` | tilted scales |  |
| `unknown_error` | warning triangle |  |
| `vibration_sensor_error` | tilted scales | sensor waves |
| `water_drain_error` | tub, arrow down |  |
| `water_leakage_error` | drop over water |  |
| `water_leaks_error` | drop over water |  |
| `water_level_sensor_error` | tub with two lines | sensor waves |
| `water_supply_error` | tap |  |

With `door_open_error` the door opens in the drawing.

### SmartThinQ LGE Sensors

Use the main sensor of the appliance as `entity`. The card reads its attributes:

- **Dishwasher**: `run_state` for the step, `error_message`, `run_completed`, `door_open`, and a lamp for each option that is on: `auto_door` door with an arrow, `child_lock` child, `delay_start` clock, `dual_zone` two racks, `energy_saver` half dial, `extra_dry` waves over a line, `half_load` half-filled plate, `high_temp` thermometer with a plus, `night_dry` box with a moon, `pre_steam` steam over a plate, `rinse_refill` bottle with two drops, `salt_refill` salt bag, `steam` steam in a ring.
- **Fridge**: `door_open`, `eco_friendly`, `express_mode`, `express_fridge`, `ice_plus`, `fresh_air_filter`, `smart_saving_mode`, with the lamps of the table above. Put the two temperature sensors in `temperature` and `freezer_temperature`.
- **Range**: its state sensors, as in the example. **Microwave**: *Oven state* as `entity`; sound, clock display, display speed and weight unit go in `lamps`. **Hood**: the main sensor as `entity`, fan and light as above.

This integration has no wine cellar, kimchi fridge or HomeBrew.


[← All cards](../../README.md#the-cards)
