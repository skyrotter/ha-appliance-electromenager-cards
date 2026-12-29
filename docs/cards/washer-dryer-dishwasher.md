# Smart plug + cycle detection (recommended for washer, dryer, dishwasher)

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

With `door`, the red *Door open* warning is shown and the drawing follows the sensor, even when the appliance is idle or off: the porthole of the washer, the dryer and the washer-dryer swings open, and the door of the dishwasher folds down. It works with `view: front` and `view: side` (the washer-dryer only has a front view).

![Doors opening and closing](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/1085-door-open.gif)

```yaml
type: custom:appliance-washer-card
power: sensor.washer_plug_power
door: binary_sensor.washer_door
```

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
