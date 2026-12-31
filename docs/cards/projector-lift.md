# Projector lift

<p align="center"><img src="../1007-projector-lift.gif" width="900" alt="Projector lift cards: raised, lowering then lowered with the light beam"></p>

`custom:appliance-projector-lift-card`: a motorised projector lift, the ceiling motor that lowers the projector for the film and raises it back into the false ceiling. Cutaway view of the ceiling: the motor stays above, the projector comes down on its scissor arm with the ceiling hatch under it, flush with the ceiling when raised.

`device`: choose the device (or several) and the card finds the entities by itself: `power`, `energy`, `cost`, `entity`. Here the main entity can be the cover of that device, since the card is about it. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

- `entity`: a `cover` (position 0 to 100 %, 100 = lowered, *open* = lower), or a `switch` / `input_boolean` (on = lowered).
- `invert_position: true`: for a motor module where 100 % means raised (everything is swapped, buttons included).
- `projector` (optional): the projector (`media_player`, `switch`, `binary_sensor`…). The **light beam** shows when the lift is down and the projector is on; without `projector`, it shows as soon as the lift is down.
- **Light** on the motor: red when raised, green when lowered, orange and blinking while it moves.
- Status: raised / lowered / lowering / raising / part way; position tile and projector tile.
- Buttons **Lower / Stop / Raise** (`cover.open_cover`, `stop_cover`, `close_cover`; on a switch: turn on / turn off), hidden with `show_buttons: false`.
- **Position slider** (`cover.set_cover_position`, cover with a position), hidden with `show_position_slider: false`.
- Optional `power`, `energy`, `cost` (motor on a smart plug).

```yaml
type: custom:appliance-projector-lift-card
name: Projector lift
entity: cover.projector_lift
projector: media_player.projector
```

For a home cinema, put it in a stack with the [projector screen](projector-screen.md) card.

[← All cards](../../README.md#the-cards)
