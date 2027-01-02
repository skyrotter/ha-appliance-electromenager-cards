# Freezers (chest and upright with drawers)

- **Chest freezer**: drawn in three-quarter view. When `door` opens, the **lid lifts up** and reveals the lit inside (tubs, bags, basket) with cold mist escaping.
- **Upright drawer freezer**: when `door` opens, the door swings open on **four transparent drawers** full of food and one **drawer slides out**.
- Both: the display shows the temperature, the snowflake pulses and cold air flows out at the bottom while the compressor runs (power above `threshold`, 20 W). A **too warm** alert fires above `freezer_max_temperature` (−12 °C by default), plus a door-open alert. Set `freezer_min_temperature` for a **too cold** alert. A colour-coded temperature pill (blue below the minimum, green, then yellow / orange / red approaching and above the maximum) is shown in the corner.
- A freezer should never be switched off by mistake: if you set `switch:`, turning it off always needs a second click.

`device`: choose the device (or several) and the card finds the entities by itself: `power`, `energy`, `cost`, `temperature`, `door`. Never filled by itself, because it can switch, open or restart something: `switch`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

```yaml
type: custom:appliance-chest-freezer-card
power: sensor.chest_freezer_plug_power
energy: sensor.chest_freezer_plug_energy_today
temperature: sensor.chest_freezer_temperature
door: binary_sensor.chest_freezer_lid
```


**LG**: `model` draws the LG kimchi fridge with lids (chest freezer card), with every state of LG ThinQ: see [LG kitchen range](lg-kitchen.md).

[← All cards](../../README.md#the-cards)

**Bosch**: [connected UK GSN36VWDGG upright model front and target/measurement semantics](bosch-uk-freezer.md).

See also [Siemens UK connected model range and entity mapping](siemens-cooling.md).

[Four exact verified drawer-freezer profiles and actual card preview](drawer-freezer-category-models.md).
