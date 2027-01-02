# Wine cooler

`custom:appliance-wine-cooler-card`: a glass-door wine cabinet with bottles on wooden shelves. When the compressor runs (above `threshold`, 15 W) the interior lights up, cold air flows between the bottles, condensation drips on the glass and the LED pulses. On standby the cabinet stays lit; opening the door (`door` sensor) swings it open. The display shows the temperature, and the card warns when it exceeds `max_temperature` (18 °C by default).

`device`: choose the device (or several) and the card finds the entities by itself: `power`, `energy`, `cost`, `temperature`, `humidity`, `zone2_temperature`, `door` (wine cooler); `power`, `energy`, `cost`, `temperature`, `freezer_temperature`, `flex_temperature`, `door`, `freezer_door` (fridge). Never filled by itself, because it can switch, open or restart something: `switch`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

```yaml
type: custom:appliance-wine-cooler-card
power: sensor.cave_a_vin_power
temperature: sensor.cave_a_vin_temperature
door: binary_sensor.cave_a_vin_door   # optional
```

# Refrigerator layouts and dual-zone wine cooler

<p align="center"><img src="../fridge-styles.gif" width="640" alt="Refrigerator layouts and dual-zone wine cooler"></p>

The refrigerator card has seven layouts, chosen with `style` (also in the visual editor):
- `top` (default): freezer on top, fridge below.
- `bottom`: fridge on top, two pull-out freezer drawers below (European combi).
- `bottom_door`: fridge on top, one hinged freezer door below (classic combi). Aliases: `bottom-door`, `combi_door`.
- `french`: two fridge doors on top, two freezer drawers below.
- `four_door`: two fridge doors on top, two hinged freezer doors below (cross door). Aliases: `4_door`, `cross_door`.
- `single`: one full-height door, no freezer (larder fridge): glass shelves and two crisper drawers. Aliases: `one_door`, `une_porte`, `larder`.
- `american`: side-by-side, freezer on the left with an ice and water dispenser (it lights up and drips while cooling), fridge on the right.

`finish` sets the colour of the doors: `inox` (default, stainless steel), `white` or `black` (also in the visual editor).

`door` opens the fridge door(s), `freezer_door` opens the freezer door(s) or pulls out the top drawer. Temperatures, alerts and status work the same in every layout.

The wine cooler becomes dual-zone (reds on top, whites below) when you add `zone2_temperature`: a second display, a divider shelf, a cooler lower zone, and an Upper zone / Lower zone chip each. `max_temperature_2` sets the lower zone alert (defaults to `max_temperature`).

```yaml
type: custom:appliance-fridge-card
style: american            # top | bottom | bottom_door | french | four_door | american | single
power: sensor.fridge_power
temperature: sensor.fridge_temperature
door: binary_sensor.fridge_door
freezer_door: binary_sensor.freezer_door
---
type: custom:appliance-wine-cooler-card
power: sensor.wine_cellar_power
temperature: sensor.wine_cellar_red_temperature
zone2_temperature: sensor.wine_cellar_white_temperature
max_temperature: 18
max_temperature_2: 12
```


**LG**: `model` draws the LG fridges, kimchi fridges and wine cellars, with every state of LG ThinQ: see [LG kitchen range](lg-kitchen.md).

[← All cards](../../README.md#the-cards)

**Bosch**: [connected UK refrigerator and fridge-freezer fronts, real target/measurement and door semantics](bosch-uk-cooling.md).

See also [Siemens UK connected model range and entity mapping](siemens-cooling.md).

## Samsung Bespoke AI RS70F exact model options

See [Samsung UK Bespoke AI Series 6 and 7 RS70F](samsung-rs70f.md) for the five verified model selectors, actual SmartThings entity mapping and limitations.

[All 40 verified refrigerator model keys and actual card state preview](fridge-category-models.md).
