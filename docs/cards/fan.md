# Fan

<p align="center"><img src="../fan.gif" width="480" alt="Fan card"></p>

`custom:appliance-fan-card`: a pedestal fan with its cage, five blades and a ribbon. Three speeds: the blades spin faster, airflow lines widen, the ribbon flutters and the base LEDs light up (1, 2 or 3). The head oscillates left and right (`oscillating: false` to stop it).
- With a `fan` entity: `percentage` (≤ 34 % speed 1, ≤ 67 % speed 2, above speed 3) and `oscillating`; the percentage is shown in the status.
- With a smart plug: speed 1 above `threshold` (5 W), speed 2 above `mid_threshold` (30 W), speed 3 above `high_threshold` (40 W).

`device`: choose the device (or several) and the card finds the entities by itself: `power`, `energy`, `cost`, `entity`. Never filled by itself, because it can switch, open or restart something: `switch`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

```yaml
type: custom:appliance-fan-card
entity: fan.bedroom_fan      # or power: sensor.fan_plug_power
```


[← All cards](../../README.md#the-cards)

**SwitchBot**: see [model and finish choices, actual telemetry and integration limitations](switchbot-aircare.md).

Additional verified model detail: [switchbot-fan-models](switchbot-fan-models.md).
