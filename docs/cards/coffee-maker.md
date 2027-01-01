# Coffee maker

<p align="center"><img src="../coffee-maker.gif" width="520" alt="Coffee maker card"></p>

Illustrations chosen with `style`: `filtre` (drip coffee maker with glass carafe, default), `dosette` (pod machine: Senseo, Nespresso, Dolce Gusto…), `expresso` (bean-to-cup espresso machine) or `e61` (portafilter machine with an E61 group, see below).

- **Brewing** (power above `threshold`, 300 W by default): coffee drips or flows, the carafe or cup fills up, the water tank empties, steam rises, the buttons blink and the display shows `BREW` (`CAFE` in French).
- **Keeping warm** (drip only, between `warm_threshold` — 5 W by default — and `threshold`): the hot plate glows and the full carafe steams.
- **Ready** (pods / espresso, same power range): green LEDs, display `READY`.
- Designed for a smart plug (power + energy). If your keep-warm plate draws more than 300 W, raise `threshold`.

`device`: choose the device (or several) and the card finds the entities by itself: `power`, `energy`, `cost`. Never filled by itself, because it can switch, open or restart something: `switch`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

```yaml
type: custom:appliance-coffee-maker-card
style: dosette                 # filtre | dosette | expresso | e61 | latte | eletta_explore
entity: switch.coffee_plug
power: sensor.coffee_power
energy: sensor.coffee_energy_today
```

## E61 portafilter espresso machine

`style: e61` draws a stainless-steel espresso machine with an E61 group head, portafilter, steam wand, pressure gauge and drip tray (Isomac, Profitec, Rocket, Lelit, Bezzera…). It follows the same power thresholds as the other styles: the red lamps light up when the machine heats or brews, the gauge rises while brewing, two coffee streams fall under the group into the cup, which fills, then steam rises. A plug with power monitoring is enough.

```yaml
type: custom:appliance-coffee-maker-card
style: e61
entity: switch.espresso_plug
power: sensor.espresso_power
```

## Philips 5400 LatteGo (photo)

`style: latte` shows the Philips EP544X (5400 series, LatteGo) as a cut-out photo: the screen lights up, a coffee stream falls into the cup, which fills while brewing (power above `threshold`), then steam.

## De'Longhi Eletta Explore (photo)

`style: eletta_explore` shows the De'Longhi Eletta Explore (titanium, ECAM450.86.T) as a cut-out photo.

<p align="center"><img src="../1136-eletta-explore.gif" width="420" alt="De'Longhi Eletta Explore: the glass fills with coffee and milk foam"></p>

- **Brewing** (power above `threshold`, 300 W by default): the screen lights up, coffee and milk flow, the glass fills up to the foam, steam rises.
- **Ready** (above `warm_threshold`, 5 W by default): the screen stays on, the glass is empty.
- **Idle or off**: the screen and the drink buttons are dark.

```yaml
type: custom:appliance-coffee-maker-card
style: eletta_explore
entity: switch.coffee_plug
power: sensor.coffee_power
```

## Samsung MS23F301TAK microwave (photo)

On the microwave card, `model: samsung_ms23f301tak` shows the Samsung MS23F301TAK as a cut-out photo: lit window, turning plate, steam, clock / countdown on the display.


[← All cards](../../README.md#the-cards)

**Bosch**: [connected UK built-in coffee maker models and Home Connect reports](bosch-uk-coffee.md).
