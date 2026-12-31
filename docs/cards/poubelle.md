# Bin collection (Poubelle)

`custom:appliance-poubelle-card`

<p align="center"><img src="../poubelle.gif" width="420" alt="Bin collection card"></p>

Animated card for bin collection days: the bin fills up over the days, shakes the evening before pickup, jumps on collection day and sparkles once emptied. It comes from the standalone [ha-poubelle-card](https://github.com/skyrotter/ha-poubelle-card) project (MIT), now part of this collection: same options, with the card name `appliance-poubelle-card` (replace `custom:poubelle-card` by `custom:appliance-poubelle-card` if you come from the standalone card).

## ✨ Features

| State | When | Animation |
|---|---|---|
| Normal | other days | contents rise, the lid lifts |
| Full (≥ 60 %) | end of the cycle | flies 🪰 and smells, bags wobble |
| **Tonight** | the day before pickup | the bin shakes, red border |
| **Pickup** | pickup day, before the truck | the bin hops |
| **Out** | from the day before until the truck, when `entity_out` is on | the bin rolls to the kerb and stays still, lid closed, blue border |
| **Emptied** | pickup day, after the truck | sparkles ✨, green border |

- 12 colours: `grey`, `black`, `yellow`, `green`, `blue`, `brown`, `red`, `purple`, `burgundy`, `lime`, `orange`, `pink`
- **Fully coloured bin** (`full_color: true`) or coloured lid only
- **Rubbish bag** (`container: bag`) and **bulky waste** pile (`container: bulky`), **mobile hazardous waste collection** truck (`container: hazardous`), or your own picture (`image`)
- **UK containers** seen from the front: [wheelie bins of 240 and 140 litres, food caddy and recycling box](#uk-bins), with separate lid and body colours
- Schedules: weekly, **every N weeks from a start date** (fortnightly, four-weekly…), even/odd weeks, once a month, seasonal months
- **Public holidays** from the [Holiday](https://www.home-assistant.io/integrations/holiday) integration, **next work day** from the [Workday](https://www.home-assistant.io/integrations/workday) integration
- Or read the date from an entity: date sensor, days-left sensor, `calendar`, [Waste Collection Schedule](https://github.com/mampfes/hacs_waste_collection_schedule)
- Card and visual editor follow your **Home Assistant language** automatically (English, French, Serbian Cyrillic and Latin; other languages fall back to English)
- No dependencies, respects `prefers-reduced-motion`

## ⚙️ Configuration

Everything can be set from the visual editor. YAML examples:

### Weekly
```yaml
type: custom:appliance-poubelle-card
bin: red
name: General waste
days: [tuesday, friday]   # or [1, 4] (0 = Monday … 6 = Sunday)
hour: 6                   # time the truck comes
```

### Australian bins
Typical lids: `red` general waste, `yellow` recycling, `lime` garden or FOGO, `burgundy` food / FOGO, `purple` glass, `blue` paper. Councils differ, so pick the colour of your lid and set `content` for what goes in it.
```yaml
type: custom:appliance-poubelle-card
bin: lime
name: FOGO
content: organics
start_date: 2026-11-04
every: 2
full_color: true
```

### UK bins
The containers UK councils hand out, seen straight from the front:

| `container` | What it is | Colours |
|---|---|---|
| `uk_bin` | two-wheeled bin of 240 litres | `bin` is the lid. The body is grey (black with `bin: black`), the colour of the lid with `full_color: true`, or `body_color` |
| `uk_bin_slim` | the narrower one of 140 litres | same |
| `food_caddy` | outdoor food waste caddy of 23 litres | `bin` for all of it. With `body_color`, `bin` is the lid only |
| `recycling_box` | kerbside box of 55 litres | `bin` for the box, with a black lid. With `body_color`, `bin` is the lid |

`body_color` takes the same names as `bin`, or any CSS colour. Colours mean different things in each council, so set `content` to what goes in yours. General waste is a plain green bin in some councils, black or grey in others:
```yaml
type: custom:appliance-poubelle-card
container: uk_bin
bin: green
full_color: true          # the whole bin, not just the lid
name: General waste
content: rubbish
days: [tuesday]
hour: 7
```
Without `content`, a plain green UK bin holds rubbish and one with only a green lid holds recycling.

![UK bins, food caddies and recycling boxes](../uk-bins.webp)

The lid opens as the bin fills up. In every state the drawing itself is different, also without movement: a moon the evening before, the amber beacon of the lorry on pickup day, the kerb when it is out, sparkles once emptied, and pale without colour when the date is unknown. When they are put out, the caddy has its handle up and the box has its lid on.

![A UK bin in every state](../uk-bins-states.webp)

An example with rubbish and recycling on alternate weeks, and food waste and glass every week:
```yaml
type: grid
columns: 2
square: false
cards:
  - type: custom:appliance-poubelle-card
    container: uk_bin
    bin: black
    name: Rubbish
    start_date: 2026-11-04
    every: 2
    hour: 7
  - type: custom:appliance-poubelle-card
    container: uk_bin
    bin: blue                 # lid
    body_color: black         # body
    name: Recycling
    content: recycling
    start_date: 2026-11-11
    every: 2
    hour: 7
  - type: custom:appliance-poubelle-card
    container: food_caddy
    bin: brown
    days: [wednesday]
    hour: 7
  - type: custom:appliance-poubelle-card
    container: recycling_box
    bin: green
    name: Glass
    content: glass
    days: [wednesday]
    hour: 7
```
With [Waste Collection Schedule](https://github.com/mampfes/hacs_waste_collection_schedule), which has a source for many UK councils, use its sensor or calendar instead of the dates:
```yaml
type: custom:appliance-poubelle-card
container: food_caddy
bin: brown
entity: calendar.waste_collection
calendar_filter: Food         # text in the title of the collection
```

### Every N weeks from a start date (fortnightly recycling)
`start_date` is any date the bin was or will be collected. Pickups repeat every `every` weeks from it, forwards and backwards. The weekday comes from `start_date` unless you set `days`.
```yaml
type: custom:appliance-poubelle-card
bin: yellow
start_date: 2026-11-04    # a known recycling Wednesday
every: 2                  # 1 = weekly, 2 = fortnightly, 4 = every four weeks
```
Recycling and garden waste on alternate weeks? Give the second card a start date one week later.

### Public holidays
Add the **Holiday** integration (Settings → Devices & services → Add integration → Holiday) for your country and state. The card finds its calendar automatically, or you can pick it with `holiday_calendar`.

```yaml
type: custom:appliance-poubelle-card
bin: red
days: [friday]
holidays: next_work_day
```

| `holidays` | A pickup that falls on a public holiday… | Needs |
|---|---|---|
| `none` (default) | is unaffected | — |
| `next_day` | moves to the next calendar day | Holiday |
| `next_work_day` | moves to the next working day | Holiday + Workday |
| `shift_week` | moves to the same day the following week (again if that is also a holiday) | Holiday |
| `shift_rest_of_week` | it and the rest of that week's pickups move one day later | Holiday |
| `cancel` | doesn't happen | Holiday |

`next_work_day` uses the calendar of the **Workday** integration, so your weekends, excluded days and added/removed holidays are respected. Without it, the card skips holidays and Sundays and shows a warning.

When a pickup is moved the card says so: “Pickup on Tuesday · moved (public holiday)”. Extra one-off dates can be added with `holiday_dates: ["2026-12-24"]`.

### Fully coloured bin
By default only the lid is coloured. With `full_color` the whole bin is (the wheel stays black), which is easier to read with several bins side by side.
```yaml
type: custom:appliance-poubelle-card
bin: blue
days: [tuesday]
full_color: true
```
![Fully coloured bins](../poubelle-preview-full-color.png)

### Rubbish bag
A tied bag replaces the wheelie bin. It is flat at the start of the cycle and fills out until pickup day. The yellow bag is translucent, like recycling bags.
```yaml
type: custom:appliance-poubelle-card
bin: yellow
container: bag
days: [thursday]
```
![Rubbish bags](../poubelle-preview-sacs.png)

### Bulky waste
A pile of items (fridge, mattress, TV, tyre, box…) that grows until pickup day. `bin` is optional (grey meter by default).
```yaml
type: custom:appliance-poubelle-card
container: bulky
month_week: 1        # first Wednesday of the month
days: [wednesday]
```

### Mobile hazardous waste collection
For the truck that comes once or twice a year for paint, solvents, acids, used oil, spray cans and batteries. The things to bring gather in front of it as the date gets closer, and its beacon flashes on collection day. `bin` is optional (red by default) and colours the stripe and the meter.
```yaml
type: custom:appliance-poubelle-card
container: hazardous
entity: calendar.waste
calendar_filter: hazardous     # text in the event title
```
With a calendar, the card reads about a year ahead and shows the hours and the place of the next stop when the event has them (“14:00 – 16:00 · Town hall”). The collection ends with the event; for an all-day event or another entity, it ends at `hour` (18 by default here).

![Mobile hazardous waste collection](../poubelle-hazardous.gif)

### Custom image
`image` replaces the drawing with your own picture (PNG or SVG, ideally on a transparent background), whatever the container.
```yaml
type: custom:appliance-poubelle-card
container: bulky
image: /local/bulky.png
days: [wednesday]
month_week: 1
```

### Seasonal pickups
`months` limits pickups to some months (numbers or names). Out of season the card shows the next pickup date.
```yaml
type: custom:appliance-poubelle-card
bin: green
name: Garden waste
days: [friday]
months: [9, 10, 11, 12, 1, 2, 3]
```

### Even / odd weeks
```yaml
type: custom:appliance-poubelle-card
bin: yellow
days: [tuesday]
weeks: even        # ISO week numbers; the other bin: weeks: odd
```
For fortnightly pickups, `start_date` + `every: 2` is usually easier to match to your council calendar.

### Once a month
```yaml
type: custom:appliance-poubelle-card
bin: blue
days: [tuesday]
month_week: 1        # 1st Tuesday of the month (2, 3, 4 or last)
```
```yaml
type: custom:appliance-poubelle-card
bin: green
days: [saturday]
month_week: [2, 4]   # 2nd and 4th Saturdays
```
```yaml
type: custom:appliance-poubelle-card
bin: green
month_day: 15        # the 15th of every month
```

### From an entity
```yaml
type: custom:appliance-poubelle-card
bin: yellow
entity: sensor.recycling_pickup   # date, days left, calendar.*, Waste Collection Schedule…
interval: 14                      # days between pickups (for the fill level)
hour: 6
```

The entity state can be a date (`2026-12-03`), a timestamp, a number of days, `today` / `tomorrow`, or text such as the Waste Collection Schedule default (`on Thu, 03.12.2026`, `in 3 days`) or `03/12/26` (day first, year on 2 or 4 digits). A date attribute (`nextDate`, `next_date`, `date`) or Waste Collection Schedule's `daysTo` attribute is also used when present. No helper is needed to convert the date.

### From a calendar
One calendar for all bins? `calendar_filter` keeps only the events whose title contains this text (case-insensitive). The fill level then follows the real previous pickup, so `interval` isn't needed.
```yaml
type: custom:appliance-poubelle-card
bin: yellow
entity: calendar.bin_collections
calendar_filter: Recycling      # or a list: [Recycling, Paper]
hour: 6
```
Is the event the day before pickup (“Put the bins out”)? Add `calendar_offset: 1`.

### Tap and hold actions
A tap or a long press (0.5 s) anywhere on the card can run any standard Home Assistant action: open a calendar view, a pop-up (a `#hash` path for Bubble Card), a script…
```yaml
type: custom:appliance-poubelle-card
bin: yellow
days: [tuesday]
tap_action:
  action: navigate
  navigation_path: /lovelace/calendar   # or "#bins" for a Bubble Card pop-up
hold_action:
  action: more-info
  entity: calendar.bin_collections
```
Without `tap_action`, a tap opens the more-info window of `entity`, if there is one.

### Bin already put out
With `entity_out`, the card shows **Out** instead of the reminder, from the day before until the truck comes (`hour`). Nothing changes on the other days. A tap can mark the bin as out:
```yaml
type: custom:appliance-poubelle-card
bin: yellow
days: [tuesday]
entity_out: input_boolean.yellow_bin_out
tap_action:
  action: perform-action
  perform_action: input_boolean.toggle
  target:
    entity_id: input_boolean.yellow_bin_out
```
![Bin put out: it rolls to the kerb](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/1095-bin-out.gif)

The card does not reset the entity. If it stays on, the bin shows as already out before the next pickup, so turn it off after each one:
```yaml
automation:
  - alias: Reset the yellow bin
    triggers:
      - trigger: time
        at: "12:00:00"        # after the truck
    conditions:
      - condition: time
        weekday: [tue]        # pickup day
    actions:
      - action: input_boolean.turn_off
        target:
          entity_id: input_boolean.yellow_bin_out
```

### Two cards side by side (sections view)
```yaml
type: grid
columns: 2
square: false
cards:
  - type: custom:appliance-poubelle-card
    bin: red
    days: [1, 4]
    compact: true
    show_meter: false
    scale: 0.47
    headroom: 20
  - type: custom:appliance-poubelle-card
    bin: yellow
    start_date: 2026-11-04
    every: 2
    compact: true
    show_meter: false
    scale: 0.47
    headroom: 20
```

### Options

| Option | Type | Default | Description |
|---|---|---|---|
| `bin` | text | **required** (except bulky and hazardous) | `grey`, `black`, `yellow`, `green`, `blue`, `brown`, `red`, `purple`, `burgundy`, `lime`, `orange`, `pink` |
| `name` | text | from the colour, or the container | Card title |
| `days` | list | — | Pickup days: numbers (0 = Monday) or names (`tuesday`, `tue`). Required unless `start_date`, `month_day` or `entity` is set |
| `start_date` | date | — | A known pickup date; pickups repeat every `every` weeks from it. Overrides `weeks` |
| `every` | number | `1` | Weeks between pickups, counted from `start_date` |
| `weeks` | text | all | `even` / `odd`: every other week by ISO week number |
| `month_week` | text / list | — | Only the `1`st, `2`nd, `3`rd, `4`th or `last` given weekday of the month; a list is possible: `[2, 4]` |
| `month_day` | number | — | Once a month on a fixed date (1–31; 31 = last day of the month). Replaces `days` |
| `months` | list | all year | Pickup months: numbers (`5` = May) or names. Combines with the options above |
| `holidays` | text | `none` | `none`, `next_day`, `next_work_day`, `shift_week`, `shift_rest_of_week`, `cancel` (see above) |
| `holiday_calendar` | entity | auto | Calendar of the Holiday integration |
| `workday_calendar` | entity | auto | Calendar of the Workday integration (for `next_work_day`) |
| `holiday_dates` | list | — | Extra dates treated as holidays, e.g. `["2026-12-24"]` |
| `entity` | entity | — | Source of the next pickup (see below). Click opens more-info, unless `tap_action` is set |
| `entity_out` | entity | — | Tells that the bin has been put out (`input_boolean`, `binary_sensor`, `switch`…). Not used with `container: hazardous` |
| `out_state` | text / list | `on` | State(s) of `entity_out` meaning “out”, e.g. `not_home` for a Bluetooth tag |
| `tap_action` / `hold_action` | action | more-info of `entity` / — | Action on tap / long press (0.5 s) anywhere on the card: `more-info`, `toggle`, `navigate`, `url`, `perform-action`, `none` |
| `confirm_action` / `confirm_text` | boolean / text | `false` / — | Ask for confirmation before the action, with an optional message |
| `hour` | number | `9` (`18` for hazardous) | Time the truck comes (decimals allowed: `6.5` = 6:30) |
| `calendar_filter` | text / list | — | With a `calendar.*` entity: only events whose title contains this text |
| `calendar_offset` | number | `0` | Days between the calendar event and the pickup (`1` if the event is the day before) |
| `interval` | number | `7` (`182` for hazardous) | Days between pickups (sensor entities only, for the fill level) |
| `content` | text | from the colour | What sticks out when full: `rubbish`, `recycling`, `glass`, `paper`, `organics`. Colours mean different things in different councils, so set this to match yours |
| `color` | CSS colour | from the colour | Meter colour |
| `full_color` | boolean | `false` | Colour the whole bin, not just the lid |
| `body_color` | CSS colour | from the colour | Bin colour with `full_color`. On the [UK containers](#uk-bins): body colour, with or without `full_color`, also a name of `bin` |
| `container` | text | `wheelie_bin` | `wheelie_bin`, `bag` (rubbish bag), `bulky` (pile of bulky waste) `hazardous` (mobile hazardous waste collection truck), or a [UK container](#uk-bins): `uk_bin`, `uk_bin_slim`, `food_caddy`, `recycling_box` |
| `image` | URL | — | Your own picture instead of the drawing, e.g. `/local/bulky.png` |
| `lid_filter` / `body_filter` | CSS filter | — | Custom tint, e.g. `hue-rotate(90deg)` |
| `scale` | number | `0.62` | Size of the bin |
| `headroom` | px | `70` (`15` for hazardous) | Space above the bin (for the open lid) |
| `animations` | boolean | `true` | `false` stops all movement |
| `compact` | boolean | `false` | Smaller margins |
| `show_meter` | boolean | `true` | Fill meter |
| `show_status` | boolean | `true` | Text under the bin |
| `theme_background` | boolean | `false` | Use the HA theme card background |
| `language` | text | `auto` | `auto` (your HA profile language), `en`, `fr`, `sr`, `sr-Latn` |

### Supported entities
- **Waste Collection Schedule**: `daysTo` attribute
- `sensor` whose state is a **date** (`2026-10-20`), a **timestamp**, a **number of days** (`3`) or `today` / `tomorrow`
- `calendar.*`: events of the past and next 60 days (about a year with `container: hazardous`), filterable by title (`calendar_filter`)
- `input_datetime` (with a date)

### Styling with card-mod / themes
CSS variables: `--poubelle-card-background`, `--poubelle-card-border-color`, `--poubelle-card-text-color`, `--poubelle-card-secondary-color`. State classes on `ha-card`: `veille` (tonight), `jour` (pickup), `sortie` (out), `videe` (emptied), `plein` (full), `inconnu` (unknown date, UK containers only).

## 🌍 Translations

Translations live in [`src/i18n/`](../../src/i18n/), one JSON file per language, named with the Home Assistant language code (`de.json`, `pt-BR.json`…). To add one: copy `en.json`, translate the values (keep `{placeholders}`), follow the [build instructions](../development.md) and open a pull request. Missing keys fall back to English; day and month names come from the browser automatically.

[← All cards](../../README.md#the-cards)
