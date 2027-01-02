# Smart plug + cycle detection (recommended for washer, dryer, dishwasher)

For [Bosch SMI4](bosch-smi4.md), [Bosch SMI6](bosch-smi6.md) and [NEFF S145 Home Connect dishwashers](neff-s145.md), select the exact model and map its Operation State sensor. These read-only models ignore smart plug estimates.

## Quick start: a smart plug is enough

A smart plug with a power sensor is all you need. No helper, no automation:

`device`: choose the device (or several) and the card finds the entities by itself: `power`, `energy`, `cost`, `entity`, `remaining`, `progress`, `program`, `phase`, `door`. Never filled by itself, because it can switch, open or restart something: `switch`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

```yaml
type: custom:appliance-dryer-card   # or appliance-washer-card / appliance-dishwasher-card
power: sensor.dryer_plug_power
energy: sensor.dryer_plug_energy_today   # optional
```

How the card reads the power:
- **Running**: power is above `threshold` (**10 W by default** for washer, dryer and dishwasher).
- **Idle**: power is at or below `threshold`. If your plug itself draws a few watts, or the appliance sits at more than 10 W in standby, raise it: `threshold: 15`. Check your plug's power history to choose the value.
- The dryer shows **Drying** while it runs (the phase detection below only applies to washers and dishwashers).

## Last cycle: start, end, duration, energy, cost

`last_cycle: true` adds, between cycles, the **last cycle** tiles: start → end time (with "yesterday" or the date when it was not today), duration, energy used and, with `price_per_kwh`, its cost. The card reads them from the Home Assistant history of `power` (last 4 days): no helper, no automation, no template sensor.

```yaml
type: custom:appliance-dishwasher-card
power: sensor.dishwasher_plug_power
energy: sensor.dishwasher_plug_energy   # optional: more accurate energy
last_cycle: true
price_per_kwh: 0.2516                   # or a tariff entity: sensor.electricity_price
```

- A cycle is power above `threshold`; drops below it shorter than `cycle_gap` (**15 min** by default) stay in the same cycle (soaking, drying). Raise `cycle_gap` if a long drying phase splits the cycle in two.
- Energy is the difference of the `energy` counter over the cycle, otherwise the power history integrated over time.
- The cost uses the Home Assistant currency.

## Estimated remaining time and progress, without a sensor

With only a smart plug, `estimate: true` estimates the remaining time and the progress during a cycle. The card reads the history of `power` (last 10 days), takes the **median duration of the last 7 cycles** as the reference, and finds when the current cycle started:

- remaining ≈ reference − time elapsed, shown as "≈ 1 h 30" and "Estimated end 12:19";
- progress = time elapsed ÷ reference (progress bar);
- past the reference: "Almost done", with the bar held at 99 %.

```yaml
type: custom:appliance-dishwasher-card
power: sensor.dishwasher_plug_power
estimate: true
```

### Typical cycle duration (`typical_duration`)

If the estimate stays on "Almost done" (a dishwasher with long pauses below `threshold`, split by the history into short cycles), or if there is no `power` history at all, set the usual duration of your program in minutes. It replaces the median of the history, and the start of the cycle is then taken from the state of `entity`, so no power sensor is needed:

```yaml
type: custom:appliance-dishwasher-card
entity: sensor.dishwasher_status
estimate: true
typical_duration: 150
```

It works best when you mostly use the same program. A `remaining` or `progress` sensor, when set, wins over the estimate. Cycles are split like `last_cycle` (`threshold`, `cycle_gap`); at least one complete cycle in the history is needed.

`progress_reverse: true` turns the progress bar into a countdown: it starts full and empties as the cycle runs, and is gone at 100 %.

`progress_position: top` puts the progress bar above the information tiles, below the drawing when it sits on top, instead of below the tiles (`bottom`, default). It is in the visual editor too, and works on every standard card that has a progress bar. Ignored with `layout: split`.

![Progress bar below the tiles (default) and above them](../994-progress-position.gif)

The rest of this page is only needed if the card flickers during a cycle.

## Cycle detection (stops the flicker)

A washer pauses, soaks and heats in steps: its power can drop to a few watts for several minutes in the middle of a cycle. Reading raw power alone makes the card flicker between *Running* and *Standby*. This automation fixes that. It decides a cycle has **started** when power stays above 100 W for 30 s, and that it has **ended** when power stays below 20 W for 8 minutes.

> **Without helper or automation: [Appliance AutoNotify](https://appliance-autonotify.rhizomatics.org.uk).** This integration (Marketplace) works out the cycle of each appliance, from its own integration or from the plug's power, and sends phone notifications. On the appliance's device it adds a *Running* `binary_sensor` and a *To unload* `switch` (see [below](#laundry-to-hang-out--dishes-to-put-away-unload_entity)). The washer, dryer, washer-dryer and dishwasher cards find them on their own, from the device of `power`, `switch` or `energy` (or, for an appliance watched through a plug, from the AutoNotify device *connected via* that plug): leave `entity` and `unload_entity` empty. A tap on the card turns *To unload* off and clears the notification on the phones; *Finished* on the phone turns the red outline off. `autonotify: false` stops the search.

**1. Create the helper:** Settings → Devices & services → Helpers → Create helper → Toggle → name it `Washer running` (entity `input_boolean.washer_running`). Or in YAML:

```yaml
input_boolean:
  washer_running:
    name: Washer running
    icon: mdi:washing-machine
```

**2. Add the automation** (Settings → Automations → ⋮ → Edit in YAML). Replace `sensor.washer_plug_power` with your plug's power sensor:

```yaml
alias: Washer – cycle detection
mode: restart
triggers:
  - trigger: numeric_state
    entity_id: sensor.washer_plug_power
    above: 100
    for: "00:00:30"
    id: start
  - trigger: numeric_state
    entity_id: sensor.washer_plug_power
    below: 20
    for: "00:08:00"
    id: end
actions:
  - choose:
      - conditions:
          - condition: trigger
            id: start
        sequence:
          - action: input_boolean.turn_on
            target:
              entity_id: input_boolean.washer_running
      - conditions:
          - condition: trigger
            id: end
          - condition: state
            entity_id: input_boolean.washer_running
            state: "on"
        sequence:
          - action: input_boolean.turn_off
            target:
              entity_id: input_boolean.washer_running
          # optional: get notified when the laundry is done
          # - action: notify.mobile_app_your_phone
          #   data:
          #     message: "The washing machine is done 🧺"
```

**3. Use it in the card:**

```yaml
type: custom:appliance-washer-card
entity: input_boolean.washer_running
power: sensor.washer_plug_power
energy: sensor.washer_plug_energy_today
```

Suggested values for the automation (start above / end below / end delay): washer 100 W / 20 W / 8 min, dryer 100 W / 15 W / 5 min, dishwasher 50 W / 10 W / 10 min (dishwashers sit at a few watts while drying). Adjust them to your appliance by looking at its power history.

For a dryer, use the same automation with its own plug and helper (`input_boolean.dryer_running`), then:

```yaml
type: custom:appliance-dryer-card
entity: input_boolean.dryer_running
power: sensor.dryer_plug_power
energy: sensor.dryer_plug_energy_today
``` Requires Home Assistant 2024.10 or newer for the `triggers:` / `actions:` syntax; on older versions, use `trigger:` / `platform:` / `action:` / `service:`.




### Door sensor

With `door`, the red *Door open* warning is shown and the drawing follows the sensor, even when the appliance is idle or off: the porthole of the washer, the dryer and the washer-dryer swings open, and the door of the dishwasher folds down. It works with `view: front` and `view: side` (the washer-dryer only has a front view). While the door is open nothing moves in the drawing, even if the state says that a cycle is running (`anti_wrinkle` of WashData for example).

`show_door_alert: false` hides the red warning and keeps the open door in the drawing (default: `true`).

![Doors opening and closing](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/1085-door-open.gif)

```yaml
type: custom:appliance-washer-card
power: sensor.washer_plug_power
door: binary_sensor.washer_door
```

### LG Series 5 AI, ezDispense (washer)

`model: lg_series5` replaces the generic drawing of the washer card with an LG Series 5 AI front loader with ezDispense: white body, full-width black panel with the drawer, the dial and the touch display, and a large rimless black glass door. The light in the drum is on while it works, and the sign of the step stands on the dark ring of the door. `model: lg_series5_white` has a white panel and `model: lg_series5_black` is the same front in LG's matte black (a dark brushed charcoal), both without the two ezDispense marks on the display. All three are drawings. The drum, water, foam, display, LEDs, phases and door behave like the generic drawing. There is only a front view: `view: side` is ignored.

```yaml
type: custom:appliance-washer-card
name: Washing machine
model: lg_series5
entity: sensor.washing_machine_current_status      # LG ThinQ integration
remaining: sensor.washing_machine_remaining_time
door: binary_sensor.washing_machine_door           # optional: your own contact sensor
```

Laundry is drawn in the drum from the moment the load is weighed until the machine is switched off, and with a delayed start. The drum is empty when the machine is off, just switched on or protecting itself from frost, unless `unload_entity` is on (see [Laundry to hang out](#laundry-to-hang-out--dishes-to-put-away-unload_entity)). This is **worked out from the cycle**: the washer has no sensor for the load.

### LG laundry range (washer, washer-dryer, dryer, Styler)

With an LG drawing the line under the title ("Ends at …", "Door open", the reason of an error) has its place in every state, and so have the progress bar and the tiles that come and go. No state moves the drawing or changes the height of the card. A long text is cut off with "…" and shows whole on hover.

`model` draws the machine, `finish` its colour. A colour that LG does not sell for that model gives the first one of its list.

| Card | `model` | `finish` |
|---|---|---|
| Washer | `lg_series5`, `lg_series5_white`, `lg_series5_black` | (in the model) |
| Washer | `lg_16kg` (650 x 950 mm) | `white` |
| Washer | `lg_series9` | `black`, `platinum_black` |
| Washer | `lg_series4` | `black` |
| Washer | `lg_series7` | `black`, `silver` |
| Washer | `lg_series3` | `white`, `black`, `white_ez` |
| Washer | `lg_series2` | `onyx`, `grey` |
| Washer | `lg_washtower` (the lower half works) | `black`, `white_24`, `green_beige`, `white`, `green`, `graphite_steel`, `black_steel`, `red` |
| Washer | `lg_mini` (the small washer under another one) | `black_steel`, `graphite_steel` |
| Washer-dryer | `lg_series10` | `black`, `white` |
| Washer-dryer | `lg_series7` | `black`, `white`, `platinum_black` |
| Washer-dryer | `lg_series3` | `white` |
| Washer-dryer | `lg_series2` | `onyx` |
| Washer-dryer | `lg_washcombo` (27 in, North America) | `black_steel`, `graphite_steel` |
| Washer-dryer | `lg_series5_white`, `lg_series5_black` | (in the model) |
| Dryer | `lg_series7` | `black`, `platinum_black` |
| Dryer | `lg_series5` | `white` |
| Dryer | `lg_series4` | `grey`, `white` |
| Dryer | `lg_series2` | `onyx`, `grey`, `white` |
| Dryer | `lg_washtower` (the upper half works) | as the washer |
| Dryer | `lg_styler` (3 hangers) | `black`, `white`, `mirror`, `espresso` |
| Dryer | `lg_styler5` (5 hangers) | `mirror`, `beige` |

LG sells some series with two fronts. The number on the label of the machine tells which one you have:

| Machine | `model` | `finish` |
|---|---|---|
| F4Y913BCTA1, Series 9 washer with a metal dial and printed programme names | `lg_series9` | `platinum_black` |
| FWY916BBTN1, Series 7 washer-dryer, the same dial | `lg_series7` | `platinum_black` |
| FDV1110B, Series 7 dryer, the same dial | `lg_series7` | `platinum_black` |
| F4Y509WWLA1, Series 3 washer with a white dial and ezDispense | `lg_series3` | `white_ez` |
| F0Z8016TWC, 16 kg washer | `lg_16kg` | `white` |

```yaml
type: custom:appliance-dryer-card
name: Styler
model: lg_styler
finish: mirror
entity: sensor.styler_current_status
notification: event.styler_notification
```

A WashTower is two devices in Home Assistant: use one card for the washer and one for the dryer. The half that belongs to the card is lit and shows its time in the round display; the other one is drawn closed and dark, because the card does not know its state. `black`, `white_24` and `green_beige` are the 24 in model sold in Europe, the other colours are the 27 in one.

The door of a Styler is not see-through in real life. In the drawing it turns to smoked glass while the Styler works, so that you see the clothes, the steam and the water tanks.

The dot beside the status is red for an error, as on the LG kitchen cards.

These drawings show every state by itself, even with `animations: false`: a large symbol on the door when nothing runs (standby, paused, finished, error and its reason…), a small one on the door ring for the step of the cycle, and round lamps for the options that are on. The machine keeps the same size and place in every state.

Fridges, dishwashers, ovens and the other kitchen appliances: see [LG kitchen range](lg-kitchen.md).

What is drawn and what is not: [LG range](lg-range.md).

![LG laundry range: Series 5, 7 and 9, WashCombo, dryer, WashTower, Styler and Mini](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/lg-laundry.webp)

![LG Series 5 washer: off, weighing, washing, rinsing, spinning, paused, finished, door open, delay set, error, unknown, unavailable](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/lg-washer-states.webp)

### LG ThinQ states (washer, washer-dryer)

With the current status sensor of the [LG ThinQ](https://www.home-assistant.io/integrations/lg_thinq/) integration as `entity`, every state has its own text and picture, with any drawing of the card. The lit ezDispense marks, the steam, the snowflake and the empty drum are only in the LG drawings.

| State | Picture |
|---|---|
| `power_off`, `initial` | Still, empty drum (`initial`: switched on, nothing started) |
| `reserved` | Delayed start: still, laundry in the drum, end time with `delayed_end` |
| `detecting` | Weighing the load: the drum rocks slowly |
| `detergent_amount`, `dispensing` | The first LED and the ezDispense marks pulse, faster and with a little water for `dispensing` |
| `soaking` | Water, almost still |
| `prewash`, `running` | Washing |
| `rinsing`, `rinse_hold`, `add_drain` | Rinsing; still, water in the drum; the water goes down |
| `spinning` | Fast drum |
| `steam_softening`, `refreshing` | Steam, slow drum |
| `drying`, `cool_down` | The drum turns |
| `pause` | Stopped in the step it was in (washing if the card did not see it) |
| `end` | Finished |
| `error` | *Error* in red on the display, with the reason if `error` is set |
| `frozen_prevent_initial`, `frozen_prevent_running`, `frozen_prevent_pause` | Frost protection: snowflake |

- `error`: the *Error* event entity of the integration. Its last reason (water supply, out-of-balance load…) is shown in the words of Home Assistant, only while the status is `error`. With `door_open_error` the door opens in the drawing. A text `sensor` works too.
- `delayed_end`: the *Delayed end* sensor, shown as *Ends at* under the status with a delayed start.
- `door`: LG ThinQ has no door sensor for a washer, so use your own contact sensor.
- `state_labels` also accepts the LG states as keys (`detecting: Sensing`).

With a `model` that starts with `lg_`, on the washer, washer-dryer and dryer cards, the card also reads:

- the other words of the same sensor: `power_on`, `standby`, `sleep`, `lock`, `cancel`, `diagnosis`, `fota` (update), `setdate` (remote in use), `display_loadsize`, `checking_turbidity`, `softening`, `sterilize`, `night_dry`, `preheat`, `shoes_module`, `wrinkle_care`, `smart_grid_run`, `power_fail` and so on;
- `error` and `delayed_end` for a dryer too, with a symbol for the reason of the error;
- `notification`: the *Notification* event entity. Its text and a lamp are shown for one hour;
- `remote_start`: the *Remote start* binary sensor, shown as a lamp.

### SmartThinQ LGE Sensors

The community integration [SmartThinQ LGE Sensors](https://github.com/ollo69/ha-smartthinq-sensors) has one main sensor, on or off, and gives the step in its attributes. Use that sensor as `entity` with an LG `model`: the card reads `run_state` and `error_message`, opens the door with `door_open`, and shows a lamp for each option that is on (`door_lock`, `child_lock`, `remote_start`, `detergent_low`, `softener_low`, `turbo_wash`, `steam`, `pre_wash`, `medic_rinse`, `crease_care`, `night_dry`, `self_clean` and so on). `run_state` is read in English; in another language, a word the card does not know is read as with any other machine.

Values that are not states (cycles, tub clean count, spin speed, water temperature, course) go in `extra_tiles`.

```yaml
type: custom:appliance-washer-card
name: Washing machine
model: lg_series7
finish: silver
entity: sensor.washing_machine
```

The other entities go in `extra_tiles`:

```yaml
type: custom:appliance-washer-card
name: Washing machine
model: lg_series5
entity: sensor.washing_machine_current_status
remaining: sensor.washing_machine_remaining_time
energy: sensor.washing_machine_energy_today
delayed_end: sensor.washing_machine_delayed_end
error: event.washing_machine_error
extra_tiles:
  - entity: binary_sensor.washing_machine_remote_start
    name: Remote start
    icon: mdi:remote
  - entity: sensor.washing_machine_cycles
    name: Cycles
    icon: mdi:counter
```

### WashData states

With [WashData](https://github.com/3dg1luk43/ha_washdata), use its state sensor as `entity`:

| State | What the card shows |
|---|---|
| `clean` (cycle over, door not opened yet) | finished, no animation |
| `finished` | finished, no animation |
| `paused`, `user_paused` | paused, `PAUSE` on the display, drum stopped |
| `ending` (power has dropped, cycle about to end) | the word of WashData, `END` on the display, nothing moves |
| `interrupted`, `force_stopped`, `delay_wait` | at rest, no animation |

![Paused, ending, door open](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/1153-wash-pause-door.gif)

The reminder to unload (`unload_entity`) stays visible as long as its entity is on.

### Phase sensor

Some integrations (WashData for example) have three separate sensors: the state, the program and the current phase. Give the last one to `phase` (washer, dryer, washer-dryer and dishwasher cards, also in the visual editor):

```yaml
type: custom:appliance-dishwasher-card
entity: sensor.dishwasher_state
program: sensor.dishwasher_program
phase: sensor.dishwasher_phase
phase_map:                        # optional
  Regeneration: rinse
```

<p align="center"><img src="../1076-program-phase.gif" width="720" alt="Dishwasher and washer cards following a phase sensor: washing, rinsing, spinning, drying"></p>

- The header shows the exact name of the phase, then the program: *Zeolith-Trocknung · Eco 50 °C*.
- The animation follows the phase. It is recognised by keywords in the 20 languages of the cards (*rinse*, *Klarspülen*, *séchage*…). The display of the drawing keeps the remaining time when it is known, otherwise it shows the phase.
- `phase_map` links a name to `wash`, `rinse`, `spin`, `dry`, `cool` or `heat` when it is not recognised, or to change the animation. Upper and lower case do not matter.
- An unknown name is still shown in the header, and the animation follows the automatic detection below.
- The state of the appliance comes first: when it is paused, finished, idle or off, the phase is ignored. `state_labels` can still rename a phase.

A dishwasher has no spin or cooling animation, and a dryer only has drying and cooling.

### Automatic cycle phase detection from power draw (washer and dishwasher)

When the appliance has no smart integration that reports its program, the card infers the cycle phase from the live power. A phase given by `phase`, or by a status or program entity (for example Home Connect) always takes priority. This applies to **washers and dishwashers only**: a dryer shows *Drying* while it runs.

- **Heating (`heat`)**: power ≥ `heating_power` (default `1000` W). The heating element is on (steam and a warm glow on the dishwasher).
- **Spinning (`spin`)**: on washers, power ≥ `spin_power` (default `200` W).
- **Washing (`wash`)**: any other power above `threshold`.
- **Drying (`dry`)**: on dishwashers, when power falls to `threshold` or less (10 W by default) within 20 minutes after the cycle was active. The card keeps this memory in the browser, so it is lost when you reload the page.

You can change the power thresholds if your appliance runs at different wattages:

```yaml
type: custom:appliance-washer-card
power: sensor.washer_plug_power
heating_power: 1200
spin_power: 250
```

[← All cards](../../README.md#the-cards)

## Laundry to hang out / dishes to put away (`unload_entity`)

Turn a helper on at the end of the cycle and the card shows that the machine must be emptied: red outline, red badge **Laundry to hang out** (washer), **Laundry to take out** (dryer, washer-dryer) or **Dishes to put away** (dishwasher). A tap on the card turns the helper off.

- `unload_entity`: `input_boolean`, `switch` or `binary_sensor` (on = to empty). A `binary_sensor` is shown but can't be turned off by the card. Found on its own with Appliance AutoNotify (*To unload* switch), see [Cycle detection](#cycle-detection-stops-the-flicker).
- `unload_label`: your own text for the badge.
- `unload_tap` (default `true`): `false` keeps the usual tap (more-info) and leaves the helper to your automations.

```yaml
type: custom:appliance-washer-card
power: sensor.washer_power
unload_entity: input_boolean.laundry_to_hang
```

Example automation, with the *Washer running* helper of the [cycle detection](#cycle-detection-stops-the-flicker) below: when the cycle ends, the laundry is to hang out.

```yaml
alias: Laundry to hang out
triggers:
  - trigger: state
    entity_id: input_boolean.washer_running
    from: "on"
    to: "off"
actions:
  - action: input_boolean.turn_on
    target:
      entity_id: input_boolean.laundry_to_hang
```

## Washer-dryer

`custom:appliance-washer-dryer-card`: the washing machine with its porthole, water and foam, plus the dryer's warmth. During the **drying** phase the drum turns steadily, the machine vibrates softly and the drum glows warm; during **cooling** it keeps turning. Wash, rinse and spin behave like the washer card.

```yaml
type: custom:appliance-washer-dryer-card
power: sensor.washer_dryer_plug_power
program: sensor.washer_dryer_program     # optional: the phase is read from the program text (rinse, spin, dry, cool…)
remaining: sensor.washer_dryer_remaining_time
```

All the options of the washer card apply (`threshold`, `heating_power`, `spin_power`, `remaining`, `program`, `last_cycle`, `estimate`…). With a smart plug only, the phase is guessed from the power: drying draws about as much as the heating of the wash, so give the card a `program` text sensor when your appliance exposes one.


## Verified native category batches

These model-specific front choices use actual separately mapped operation/status reports, optional reported phase, contact, progress and finish/remaining only where supported. Exact model keys include factory finishes. Generic and existing LG drawings, configurations, side views and state handling remain unchanged. The following bounded references are retained from the original tested branches, not a universal compatibility claim:

- [Bosch laundry](bosch-connected-laundry.md), [Bosch dishwashers](bosch-uk-dishwashers.md)
- [Samsung SmartThings laundry](samsung-laundry-category-extract.md)
- [Siemens laundry](siemens-laundry-category-extract.md), [Siemens dishwashers](siemens-dishwashers.md)
- [Miele laundry](miele-laundry.md), [Miele G7000 dishwashers](miele-dishwashers.md)
- [AEG / Electrolux laundry](aeg-electrolux-laundry.md), [AEG / Electrolux dishwashers](aeg-electrolux-dishwashers.md)
- [Whirlpool laundry](whirlpool-category-extract.md)
- [Haier / Candy / Hoover hOn dishwashers](hon-dishwashers-category.md)
- [Gaggenau dishwashers](gaggenau-category-extract.md)

The consolidated native profiles are display-only: no actuator actions, no automatic device selection and no guessed movement from a selected program or power draw. Explicit contact suppresses contradictory animation independently of the `show_door_alert` option. Existing generic/LG paths are unchanged. Actual availability depends on the matching integration, firmware, region and entities in your HA setup; no physical pairings were performed.

**Bosch dishwashers**: see [28 connected UK model portraits and Home Connect state mapping](bosch-uk-dishwashers.md).

See [Siemens UK connected dishwasher model range and actual Home Connect state mapping](siemens-dishwashers.md).

[Exact connected AEG and Electrolux integrated dishwasher fronts and actual lifecycle/phase mapping](aeg-electrolux-dishwashers.md) are also available.
