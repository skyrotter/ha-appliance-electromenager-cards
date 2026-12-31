# Xbox One

`custom:appliance-xbox-one-card`: a white Xbox One S lying flat, with its controller in front (drawing, silhouette only, no logo).

States and animations:
- **Off**: grey power button.
- **Rest mode** (instant-on): the power button breathes in orange, the controller charges (cable plugged in).
- **On**: the buttons of the console and of the controller light up, a little warm air comes out of the top vents.
- **Gaming**: green glow around the console, more warm air, the controller moves and its buttons light up. With the Xbox integration, the status shows the game: "Gaming · Forza Horizon 5".
- **Playing / Paused** (Xbox integration): a green play mark or an orange pause mark over the controller, for games and apps. While paused the controller rests and the glow and the warm air calm down: "Paused · Forza Horizon 5".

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

## Xbox Series X and Series S

![Xbox Series X and Series S editions, off and gaming](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/xbox-series-x-s.webp)

![Xbox Series X, Series S and One S: off, gaming, paused](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/1096-xbox-series.gif)

`model: series_x` draws an Xbox Series X standing upright (matt black tower, green showing through the round holes of its dished top grille, disc slot at the lower left) with its black controller in front, silhouette only, no logo. Same states and animations: in game, the grille glows green and the warm air rises from it.

`model: series_s` draws an Xbox Series S (slim body turned like the official pictures: round black vent on the large face, power button and ports on the front, no disc slot), with the same states and animations; in game, a soft green light shows in the round vent (an effect of the card, the real console has no light there).

The standard colours and the limited editions sold by Xbox each have their own value. The pattern of the special editions is only suggested, with simple shapes.

| `model` | Console |
|---|---|
| `series_x` | Series X, black |
| `series_x_white` | Series X all-digital, Robot White: no disc slot, no colour under the grille |
| `series_x_galaxy` | Series X, Galaxy Black Special Edition: silver and green speckles, green back on the controller |
| `series_x_halo` | Series X, Halo Infinite Limited Edition: stars, grey plates with gold lines, blue under the grille |
| `series_x_25` | Series X25, 25th anniversary Limited Edition: see-through green |
| `series_s` | Series S, Robot White |
| `series_s_black` | Series S, Carbon Black |

The Series X draws more in game, so gaming starts above **80 W** by default (`gaming_threshold`); the other thresholds do not change. This default comes from the averages [published by Microsoft](https://learn.microsoft.com/en-us/gaming/sustainability/global-platform-baselines), measured at the wall socket: 122 W in games (104 W for the lightest genre), 51 W in apps. A heavy app or a very light game can fall on the wrong side: adjust to the power you read. In rest mode, an energy-saving console draws less than the 2 W of `standby_threshold` and shows as off; if rest mode shows as on, raise `threshold` above the power you read in rest mode. The Series S keeps the default of **45 W**, between its averages on the same page: 61 W in games, 31 W in apps.

```yaml
type: custom:appliance-xbox-one-card
model: series_x
entity: media_player.xbox_series_x
power: sensor.xbox_plug_power
```

| Option | Description |
|---|---|
| `model` | Xbox Series X or Series S and its colour: see the table above. Default: Xbox One S. |
| `entity` | `media_player` of the Xbox integration: on, gaming and game title. |
| `power` | Plug power: off, rest mode, on, gaming. |
| `switch` | Plug switch: power button. Cutting the plug while the console is on or in rest mode (downloads, updates) needs two clicks. |
| `threshold` | On above this power (W). Default 20. |
| `gaming_threshold` | Gaming above this power (W), even without the integration. Default 45 (80 for every Series X). |
| `standby_threshold` | Rest mode above this power (W). Default 2. |
| `confirm_off` | `false` to cut the plug in one click. Default `true`. |

Common options (`energy`, `cost`, `energy_period`, `price_per_kwh`, `usage_time`, `display`, `tap_action`, `hold_action`, `labels`…): see [configuration.md](../configuration.md).

[← All cards](../../README.md#the-cards)
