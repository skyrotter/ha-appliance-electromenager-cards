# Chicken coop

<p align="center"><img src="../chicken-coop.gif" width="380" alt="Chicken coop card: heat lamp, heated waterer, automatic door, snow and frost"></p>

`custom:appliance-chicken-coop-card`: a winter chicken coop. A raised wooden coop seen in cross-section, with its hens on the perch, a nesting box, an automatic pop door on a ramp, a fenced run and a heated waterer.

- **Heat lamp** (`entity_heater`: switch, light or input_boolean, e.g. the plug or relay driven by a generic thermostat): the ceramic bulb in its reflector glows and the heat ripples inside the coop.
- **Heated waterer** (`entity_waterer`): the red light of the heated base turns on, heat rises under the fount and steam comes off the water when it is cold. When the temperature is at or below `freeze_alert` (0 °C by default) and the waterer is **off**, the water freezes and the card shows a red **freezing alert**.
- **Automatic door** (`entity_door`: a `cover`): the door slides up and down following its position, the light of the motor turns green when open, and a hen comes out into the run. Buttons Open / Stop / Close.
- **Spare switch** (`entity_spare`, `spare_name`, `spare_icon`): a button and a tile, and the outdoor lantern under the eaves lights up when it is on.
- **Temperature and humidity** (`entity_temperature`, `entity_humidity`): tiles, and the small sensor drawn on the wall shows the temperature. Alert above `humidity_high` (80 % by default). Snow covers the ground, the roof and the run near freezing, with falling snowflakes, and icicles hang from the roof below 0 °C.
- Each tile can be hidden (`show_temp`, `show_hum`, `show_heater`, `show_waterer`, `show_door`, `show_spare`), `show_buttons: false` hides the buttons. `animations`, `illustration_size`, `transparent`, `language` as usual.

`device`: choose the device (or several) and the card finds the entities by itself: `entity_temperature`, `entity_humidity`, `entity_door`. Here the main entity can be the cover of that device, since the card is about it. Never filled by itself, because it can switch, open or restart something: `entity_heater`, `entity_waterer`, `entity_spare`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

```yaml
type: custom:appliance-chicken-coop-card
name: Chicken coop
entity_temperature: sensor.coop_temperature
entity_humidity: sensor.coop_humidity
entity_heater: switch.coop_heat_lamp
entity_waterer: switch.coop_waterer
entity_door: cover.coop_door        # optional (future door)
entity_spare: switch.coop_spare
spare_name: Light
freeze_alert: 0
```

[← All cards](../../README.md#the-cards)
