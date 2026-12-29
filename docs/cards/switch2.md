# Nintendo Switch 2 and Nintendo Switch

<p align="center"><img src="../switch2.gif" width="440" alt="Animated Nintendo Switch 2 card: off, sleep mode, on and gaming"></p>

`custom:appliance-switch2-card`: cut-out photo of the console on its dock (seen from the front, Joy-Con 2 on each side), animated on top: screen, stick rings (blue on the left, orange on the right), dock LED, buttons, warm air and glow.

There is no Home Assistant integration for the Switch 2: the card relies on a **smart plug** (power, energy and switch).

States and animations:
- **Off**: dark screen, unlit dock LED.
- **Sleep mode**: the dock LED breathes in orange.
- **On**: the screen lights up, the rings turn blue and orange, a little warm air comes out of the top.
- **Gaming**: bright screen with a blue glow around the console, more warm air, the Joy-Con buttons light up one after the other.

The plug gives the state: on above `threshold` (**6 W**), gaming above `gaming_threshold` (**18 W**), sleep mode between `standby_threshold` (**0.5 W**) and `threshold`, off below. The thresholds are estimates: check the power your console draws (docked, handheld charging, in game) and adjust them.

## First Nintendo Switch

`model: switch` draws the first Switch on its black dock, with neon blue and red Joy-Con (drawing, no logo). Same states and animations; the dock LED is green when the console is on, and the sticks have no light ring. The console draws less, so the default thresholds change: on above **3 W**, gaming above **9 W**, sleep mode above **0.3 W**. These are estimates too, to adjust to your console. Only docked play is seen: the plug knows nothing of handheld play.

```yaml
type: custom:appliance-switch2-card
model: switch
power: sensor.switch_plug_power
switch: switch.switch_plug
```

## Nintendo Switch OLED

`model: switch_oled` draws the Switch OLED: the same console in white, with white Joy-Con, a white dock with rounded corners and a slightly larger screen. It uses the thresholds of the first Switch (on above **3 W**, gaming above **9 W**, sleep mode above **0.3 W**).

```yaml
type: custom:appliance-switch2-card
model: switch_oled
power: sensor.switch_plug_power
```

## Options

`device`: choose the device (or several) and the card finds the entities by itself: `power`, `energy`, `cost`. Never filled by itself, because it can switch, open or restart something: `switch`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

```yaml
type: custom:appliance-switch2-card
name: Switch 2
power: sensor.switch2_plug_power
switch: switch.switch2_plug      # power button
energy: sensor.switch2_plug_energy
```

| Option | Description |
|---|---|
| `model` | `switch` for the first Nintendo Switch, `switch_oled` for the Switch OLED. Default: Switch 2 (photo). |
| `power` | Plug power: off, sleep mode, on, gaming. |
| `switch` | Plug switch: power button. Cutting the plug while the console is on or asleep (downloads, updates) needs two clicks. |
| `energy` | Plug energy meter: consumption tile (period with `energy_period`). |
| `threshold` | On above this power (W). Default 6 (3 with `model: switch` or `switch_oled`). |
| `gaming_threshold` | Gaming above this power (W). Default 18 (9 with `model: switch` or `switch_oled`). |
| `standby_threshold` | Sleep mode above this power (W). Default 0.5 (0.3 with `model: switch` or `switch_oled`). |
| `confirm_off` | `false` to cut the plug in one click. Default `true`. |

Common options (`cost`, `energy_period`, `price_per_kwh`, `usage_time`, `display`, `tap_action`, `hold_action`, `labels`…): see [configuration.md](../configuration.md).

[← All cards](../../README.md#the-cards)
