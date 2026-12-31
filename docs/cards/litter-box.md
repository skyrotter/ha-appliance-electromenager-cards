# Automatic litter box

<p align="center"><img src="../litter-box.gif" width="400" alt="Animated automatic litter box card: free, cat inside, cleaning, error"></p>

`custom:appliance-litter-box-card`: an automatic self-cleaning litter box with a drum (PETKIT Pura Max…) on a cut-out photo, with live animations drawn on top. Every entity is optional.

- **Cleaning / emptying / levelling**: the drum turns in the entrance window (rings and falling litter) and the round hatch on the side moves.
- **Cat inside** (`entity_occupied`): a cat sits in the entrance, the badge shows "Occupied" and the status light turns orange.
- **Paused**, **maintenance**, **deodorising** (spray), **error** (red blinking light, with the error text) and **unavailable** have their own look.
- **Alerts**: waste bin full, litter missing, N50 odour eliminator to replace (below `odor_low` days, 3 by default) and spray liquid low (below `spray_low` %, 15 by default).
- **Rings chart** (like the PETKIT dashboards, `rings: false` to go back to tiles): concentric rings for the N50 pellet (days left over `n50_max_days`, 30 by default), the spray liquid, the spray battery (`entity_spray_battery`) and the litter level, with a legend, and the number of uses in the centre.
- **Tiles**: waste bin, number of uses, last cat (and litter, N50 and spray when `rings: false`). Each can be hidden (`show_litter`, `show_waste`, `show_odor`, `show_uses`, `show_spray`, `show_lastcat`).
- **Action buttons** (shown only for the entities you give): clean, pause / resume, deodorise, level, **empty the litter** and **reset N50** (both ask for a confirmation, `confirm_dangerous: false` to turn it off), maintenance start / end.
- **Inner light** (`entity_light`, a `light` or `switch`): a **Light** button turns it on or off, and when it is on the inside of the window is lit up on the photo.
- The status sensor is read from its text: `idle`, `cleaning`, `paused`, `maintenance`, `emptying`, `leveling`, `deodorizing`, `error`, and `resetting_device` (the box recalibrating its position after the maintenance mode, shown as "Recalibrating")…

`device`: choose the device (or several) and the card finds the entities by itself: `entity_status`, `entity_occupied`, `entity_error`, `entity_waste_full`, `entity_no_litter`, `entity_litter_level`, `entity_litter_weight`, `entity_odor_days`, `entity_times_used`, `entity_spray_liquid`, `entity_last_cat`, `entity_last_event`, `entity_light`. Never filled by itself, because it can switch, open or restart something: `button_clean`, `button_pause`, `button_continue`, `button_deodorize`, `button_level`, `button_empty`, `button_maintenance`, `button_maintenance_exit`, `button_reset_n50`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

```yaml
type: custom:appliance-litter-box-card
name: Litter box
entity_status: sensor.litiere_statu
entity_occupied: binary_sensor.litiere_toilet_occupied
entity_error: sensor.litiere_erreur
entity_waste_full: binary_sensor.litiere_wastebin
entity_no_litter: binary_sensor.litiere_manque_de_litiere
entity_litter_level: sensor.litiere_litter_level
entity_odor_days: sensor.litiere_n50_odor_eliminator
entity_times_used: sensor.litiere_times_used
entity_spray_liquid: sensor.litiere_pura_air_liquid
entity_last_cat: sensor.litiere_derniere_utilisation_par
entity_light: light.litiere_lumiere
button_clean: button.litiere_nettoyer
button_pause: button.litiere_action_pause
button_continue: button.litiere_action_continuer
button_deodorize: button.toilettes_litiere_desodoriser
button_level: button.litiere_level_litter
button_empty: button.litiere_vider_la_litiere
button_maintenance: button.litiere_maintenance_demarrer
button_maintenance_exit: button.litiere_maintenance_quitter
button_reset_n50: button.litiere_reset_n50_odor_eliminator_2
```

## Whisker Litter-Robot 4

Choose `litter_robot_4_white` or `litter_robot_4_black`. Use the [Whisker integration](https://www.home-assistant.io/integrations/litterrobot/) status code sensor for `entity_status`. The globe follows the clean and empty cycles, pauses and cat detection. A strip on the drawer indicates almost full or full. The indicator colours are card overlays. Add controls only if you have matching entities. Omitting the model keeps the original photo.

```yaml
type: custom:appliance-litter-box-card
model: litter_robot_4_white
entity_status: sensor.litter_robot_4_status_code
entity_litter_level: sensor.litter_robot_4_litter_level
```

[← All cards](../../README.md#the-cards)
