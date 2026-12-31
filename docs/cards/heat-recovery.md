# Heat recovery ventilation (HRV / MVHR)

`custom:appliance-heat-recovery-card`

![Heat recovery ventilation card: running, boost, bypass open](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/1098-heat-recovery.gif)

Animated cutaway of a balanced ventilation unit: the exchanger in the middle, two filters, two fans and the four airflows, with their temperatures. **Outdoor air** (green) warms up through the exchanger and becomes **supply air** (red); **extract air** (yellow) gives its heat back and leaves as **exhaust air** (blue). The fans and the airflows follow the real speeds.

Every option is optional: start with a single temperature, anything you do not set is not shown.

## States

| State | When |
|---|---|
| Off | `entity` is off, or both fans are at 0, or the power is below `threshold` |
| Running | default state |
| Boost | `entity_boost` is on, or the mode / preset contains boost, party, turbo, intensive, high… |
| Bypass | `entity_bypass` is on or open: the outdoor air goes around the exchanger, the colours no longer change |
| Defrosting | `entity_defrost` is on, or the state contains "defrost" |

Alerts: filter to replace, fault. If a single fan is at 0, only its airflow stops.

## Example

`device`: choose the device (or several) and the card finds the entities by itself: `entity`, `entity_outdoor_temp`, `entity_supply_temp`, `entity_extract_temp`, `entity_exhaust_temp`, `entity_supply_fan`, `entity_extract_fan`, `entity_efficiency`, `entity_bypass`, `entity_defrost`, `entity_humidity`, `entity_co2`, `entity_filter`, `entity_power`, `entity_energy`. Never filled by itself, because it can switch something: a `switch` for `entity_bypass` or `entity_boost`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

```yaml
type: custom:appliance-heat-recovery-card
name: Ventilation
entity: fan.ventilation_unit
entity_outdoor_temp: sensor.ventilation_outdoor_air_temperature
entity_supply_temp: sensor.ventilation_supply_air_temperature
entity_extract_temp: sensor.ventilation_extract_air_temperature
entity_exhaust_temp: sensor.ventilation_exhaust_air_temperature
entity_supply_fan: sensor.ventilation_supply_airflow
entity_extract_fan: sensor.ventilation_extract_airflow
entity_bypass: binary_sensor.ventilation_bypass
entity_filter: sensor.ventilation_filter_remaining
```

## Options

| Option | Description |
|---|---|
| `entity` | The unit: `fan`, `climate`, `switch`, `input_boolean`, `select`, `sensor`… Gives on / off, the speed and the modes |
| `entity_mode` | Another entity with the modes (`select`, `input_select`, `fan`, `climate`) |
| `entity_outdoor_temp`, `entity_supply_temp`, `entity_extract_temp`, `entity_exhaust_temp` | Temperature of each airflow, shown on its duct. Tap one to open its sensor |
| `entity_supply_fan`, `entity_extract_fan` | Speed or airflow of each fan (%, rpm, m³/h, l/s, level…): sets the pace of the animation |
| `fan_max` | Value of these sensors at full speed, in their own unit. Default: 100 %, 3000 rpm, 300 m³/h, 85 l/s, level 4 |
| `entity_efficiency` | Efficiency (%). Without it, it is computed: (supply − outdoor) / (extract − outdoor), when the unit runs, the bypass is closed and extract and outdoor air are at least 3 °C apart |
| `entity_bypass`, `entity_boost`, `entity_defrost` | On / off, open / closed, or a number above 0. A `switch` or `input_boolean` for the bypass or the boost also adds a button |
| `entity_humidity`, `entity_co2`, `entity_power`, `entity_energy` | Tiles |
| `threshold` | Power (W) above which the unit runs, without `entity` nor fan sensors (default 5) |
| `entity_filter` | `binary_sensor` (on = replace), what is left (%, days, hours…) or a replacement date |
| `filter_alert` | Alert at or below this value, in the unit of the sensor (default 10) |
| `entity_fault` | `binary_sensor` or text sensor: anything but `off`, `ok`, `0`, `none`, `normal`… shows an alert |
| `show_controls` | Buttons: on / off, speeds of a `fan` (4 at most), bypass, boost, and the lists of modes (default `true`) |
| `show_labels` | Name of each airflow in the drawing (default `true`) |
| `show_status`, `show_efficiency`, `show_supply_fan`, `show_extract_fan`, `show_humidity`, `show_co2`, `show_filter`, `show_power`, `show_energy` | Show or hide each element (default `true`) |
| `labels` | Your own names: `outdoor`, `supply`, `extract`, `exhaust`, `efficiency`, `supply_fan`, `extract_fan`, `humidity`, `co2`, `filter`, `power`, `energy` |
| `extra_tiles`, `extra_controls`, `compact`, `transparent`, `illustration_size`, `animations`, `temperature_unit`, `language`, `tap_action`, `hold_action` | Same as the other cards |

For a bathroom extractor or a single-flow unit, see the [VMC card](vmc.md).

**LG**: `model: lg_ventilator` draws the LG ventilation unit, with every state of LG ThinQ: see [LG water heaters, heat pump, water purifier, ventilation, ceiling fan and plants](lg-home.md).

[← All cards](../../README.md#the-cards)
