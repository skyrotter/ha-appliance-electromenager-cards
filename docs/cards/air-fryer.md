# Air fryer

<p align="center"><img src="../air-fryer.gif" width="340" alt="Air fryer card"></p>

A black dual-basket air fryer with its touch panel and two stainless drawers with windows (fries on the left, nuggets on the right).

- **Cooking** (power above `threshold`, 50 W by default): the baskets light up, the heating coils glow, hot air swirls, the food bounces and steam escapes from the top. The display shows the remaining time (`remaining`), otherwise the temperature (`temperature`), otherwise `ON`.
- **Finished**: `End` in green on the display (with a status entity reporting `finished`), food golden brown.
- Designed for a simple smart plug (power + energy), works with a connected air fryer too.

`device`: choose the device (or several) and the card finds the entities by itself: `power`, `energy`, `cost`, `temperature`, `entity`, `remaining`. Never filled by itself, because it can switch, open or restart something: `switch`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

```yaml
type: custom:appliance-air-fryer-card
entity: switch.airfryer_plug        # optional: the plug
power: sensor.airfryer_power
energy: sensor.airfryer_energy_today
cost: sensor.airfryer_cost_today
# remaining: sensor.airfryer_remaining   # optional
```

## Two baskets managed separately

<p align="center"><img src="../air-fryer-baskets.gif" width="760" alt="Cosori Turbo Tower air fryer: each stacked basket has its own state, remaining time, temperature and buttons"></p>

`baskets` gives each basket its own state, remaining time, temperatures and buttons. `model: cosori_turbo_tower` replaces the drawing with the photo of the **Cosori Turbo Tower Pro Smart** (stacked baskets, white with black handles; `cosori_turbo_tower_black` for the black and gold one).

```yaml
type: custom:appliance-air-fryer-card
model: cosori_turbo_tower          # optional: without it, the drawing with side-by-side baskets
baskets:
  - entity: sensor.air_fryer_basket_1_cooking_status
    remaining: sensor.air_fryer_basket_1_cooking_end
    temperature: sensor.air_fryer_basket_1_current_temperature
    target_temperature: sensor.air_fryer_basket_1_cooking_set_temperature
    duration: sensor.air_fryer_basket_1_cooking_set_time
    pause: button.air_fryer_basket_1_pause_cooking
    resume: button.air_fryer_basket_1_resume_cooking
    stop: button.air_fryer_basket_1_stop_cooking
  - entity: sensor.air_fryer_basket_2_cooking_status
    # same options for basket 2
```

| Option of a basket | |
|---|---|
| `entity` | **Required.** State of the basket. The states of the official VeSync integration are recognised (`cooking`, `heating`, `ready`, `hold`, `cooking_stop`, `cooking_end`, `pull_out`, `standby`…), and most usual words |
| `name` | Name of the basket (default: Basket 1, Basket 2) |
| `remaining` | Remaining time: minutes, seconds, `H:MM:SS` or the time the cooking ends |
| `temperature`, `target_temperature` | Current and set temperature |
| `duration` | Cooking time set: adds a progress bar when `remaining` is known |
| `pause`, `resume`, `stop` | `button`, `input_button` or `script`. Each button only shows when it makes sense |

- Only the basket that cooks glows. A drawer pulled out moves forward on the photo; a finished basket turns green on the display.
- The title of the card shows the most active basket, and the end time of the last one. With `switch`, the plug being off wins.
- `baskets` is a list of one or two items: the first one is the top (or left) basket. It is also in the visual editor.
- The `model` also works with a simple smart plug, without `baskets`: both baskets then light up together.

## Cosori Dual Blaze TwinFry 10 L

<p align="center"><img src="../1247-cosori-twinfry.gif" width="760" alt="Cosori TwinFry air fryer: one zone cooking, two synced zones, then the grand zone"></p>

`model: cosori_twinfry` shows the photo of the **Cosori Dual Blaze TwinFry 10 L** (black and rose gold): one drawer, with a divider that makes two zones of 5 L. Each half glows on its own, and the display shows the remaining time of each zone, as on the appliance.

```yaml
type: custom:appliance-air-fryer-card
model: cosori_twinfry
active_basket: sensor.air_fryer_active_basket     # optional: detects the grand zone
sync: binary_sensor.air_fryer_sync_baskets        # optional
baskets:
  - entity: sensor.air_fryer_basket_1_cooking_status
    remaining: sensor.air_fryer_basket_1_cooking_end
    target_temperature: sensor.air_fryer_basket_1_cooking_set_temperature
    duration: sensor.air_fryer_basket_1_cooking_set_time
    stop: button.air_fryer_basket_1_stop_cooking
  - entity: sensor.air_fryer_basket_2_cooking_status
    # same options for basket 2
```

| Option | |
|---|---|
| `active_basket` | Basket in use. On `grandzone` (divider removed), VeSync gives everything on basket 1: the card then shows a single large basket, with the set temperature and the remaining time on the display |
| `sync` | `on` when both baskets finish at the same time: adds "Baskets synced" under the baskets and lights SYNC on the photo |

- Both options need `baskets`, and work with every `model`.
- With the VeSync integration, this air fryer (CAF-TF101S, CAF-TF102S) has no pause or resume button, and its current temperature stays unknown: leave `pause`, `resume` and `temperature` out. Home Assistant cannot start a cook or choose the mode.
- The **Active basket** sensor is recent: if your version of Home Assistant does not have it yet, leave `active_basket` out.

[← All cards](../../README.md#the-cards)
