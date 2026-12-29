# Xbox One

`custom:appliance-xbox-one-card`: a white Xbox One S lying flat, with its controller in front (drawing, silhouette only, no logo).

States and animations:
- **Off**: grey power button.
- **Rest mode** (instant-on): the power button breathes in orange, the controller charges (cable plugged in).
- **On**: the buttons of the console and of the controller light up, a little warm air comes out of the top vents.
- **Gaming**: green glow around the console, more warm air, the controller moves and its buttons light up. With the Xbox integration, the status shows the game: "Gaming · Forza Horizon 5".

Two sources, together or apart:
- **A smart plug** (`power`): on above `threshold` (**20 W**), gaming above `gaming_threshold` (**45 W**), rest mode between `standby_threshold` (**2 W**) and `threshold`, off below. The plug wins over the integration.
- **The Xbox integration** (`entity: media_player.…`): gaming when the running title is a game (`media_content_type: game`), with its name (`media_title`); on for the home screen and the apps. Used alone when there is no plug. It reports a console in instant-on as off: only the plug shows the rest mode.

The default thresholds are estimates for the **One S**. The first **Xbox One** and the **One X** draw more: try `threshold: 30` and `gaming_threshold: 80`, then adjust to the power you read in the menu and in game.

`device`: choose the device (or several) and the card finds the entities by itself: `power`, `energy`, `cost`, `entity`. Never filled by itself, because it can switch, open or restart something: `switch`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

```yaml
type: custom:appliance-xbox-one-card
entity: media_player.xbox_one         # optional: Xbox integration
power: sensor.xbox_plug_power         # optional: smart plug
switch: switch.xbox_plug              # optional: power button
energy: sensor.xbox_plug_energy
```

| Option | Description |
|---|---|
| `entity` | `media_player` of the Xbox integration: on, gaming and game title. |
| `power` | Plug power: off, rest mode, on, gaming. |
| `switch` | Plug switch: power button. Cutting the plug while the console is on or in rest mode (downloads, updates) needs two clicks. |
| `threshold` | On above this power (W). Default 20. |
| `gaming_threshold` | Gaming above this power (W), even without the integration. Default 45. |
| `standby_threshold` | Rest mode above this power (W). Default 2. |
| `confirm_off` | `false` to cut the plug in one click. Default `true`. |

Common options (`energy`, `cost`, `energy_period`, `price_per_kwh`, `usage_time`, `display`, `tap_action`, `hold_action`, `labels`…): see [configuration.md](../configuration.md).

[← All cards](../../README.md#the-cards)
