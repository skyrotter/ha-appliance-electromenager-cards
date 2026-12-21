# Wind sensor (anemometer)

`custom:appliance-anemometer-card`

<p align="center"><img src="../1003-anemometer.gif" width="900" alt="Animated wind sensor card: compass rose, cup anemometer and ultrasonic station"></p>

**Wind sensor** drawn in SVG, in your choice of three illustrations (`style`):

- `compass` (default): **compass rose** with 8 or 16 directions (`rose_points`), a needle pointing into the wind and air streaks crossing the dial at the wind speed. The ring takes the Beaufort color.
- `cups`: **cup anemometer and wind vane** on a mast. The cups spin with the wind speed, the vane points into the wind above a perspective compass on the ground.
- `ultrasonic`: **ultrasonic station** in the style of the Ecowitt WS90. The air flows between the two plates in the wind direction.

The indicator moves smoothly to the new direction, always the shortest way round (359° to 1° turns by 2°, not 358°). An optional second marker shows the **average direction** (`entity_wind_direction_avg`).

Next to the drawing: the **wind speed**, the direction (“from NNE · 23°”), the **Beaufort scale** in color with the force and its description (also in the badge), and a **history** of the speed (area) and gusts (dotted) over `hours_to_show` hours.

Tiles: gusts, **max gust today**, direction (hidden by default, already under the speed), average direction, battery (red at 15 % or less, or when a low-battery binary sensor is on), voltage, signal. Without a max-gust sensor, the max gust of the day is computed from the history since midnight.

**Any integration**: pick sensors with the `wind_direction` / `wind_speed` device classes (Ecowitt, Netatmo, Davis, Tempest, ESPHome…), or a `weather` entity (`entity_weather`: `wind_bearing`, `wind_speed`, `wind_gust_speed`). Pick only the direction (or the `device`): the other sensors of the same device are found by their device class (speed, gust, max gust, average direction, battery, voltage, signal); `auto_entities: false` turns this off. Directions given as text (N, NNE…) work too.

Speeds are converted: `speed_unit` (`km/h`, `m/s`, `mph`, `kn`, `ft/s`), otherwise the unit of the speed sensor.

## Options

- `style`: `compass`, `cups`, `ultrasonic`
- `entity_wind_direction`, `entity_wind_speed`, `entity_wind_gust`, `entity_gust_max`, `entity_wind_direction_avg`, `entity_battery`, `entity_voltage`, `entity_signal`
- `entity_weather`: fallback for the direction, speed and gusts
- `device`: the device whose sensors are used; `auto_entities` (default true)
- `speed_unit`, `rose_points` (16 or 8), `needle_color`, `avg_color` (any CSS color), `hours_to_show` (24)
- `show_status`, `show_beaufort`, `show_history`, `show_gust`, `show_gust_max`, `show_direction` (default false), `show_avg_direction`, `show_battery`, `show_voltage`, `show_signal`, `animations`
- `name`, `labels`, `icons`, `illustration_size` (%), `transparent: true`
- `tap_action`, `hold_action`, `extra_tiles`, `language`

Several cards side by side can use different styles and different tiles: every entity except the direction or speed is optional.

## Examples

Ecowitt WS90 (Ecowitt Local integration):

```yaml
type: custom:appliance-anemometer-card
name: Wind
style: ultrasonic
entity_wind_direction: sensor.ws90_wind_direction
entity_wind_speed: sensor.ws90_wind_speed
entity_wind_gust: sensor.ws90_wind_gust
entity_gust_max: sensor.ws90_max_daily_gust
entity_wind_direction_avg: sensor.ws90_wind_direction_avg10m
entity_battery: sensor.ws90_battery
speed_unit: km/h
```

From a weather entity only:

```yaml
type: custom:appliance-anemometer-card
style: cups
entity_weather: weather.home
```


[← All cards](../../README.md#the-cards)
