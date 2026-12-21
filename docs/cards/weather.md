# Animated weather

<p align="center"><img src="../weather.gif" width="380" alt="Animated weather card: animated sky, forecast, details, sun arc and rain radar"></p>

`custom:appliance-weather-card`: a complete weather card from a single `weather.*` entity, on an **animated scene** that follows the condition and the day / night.

- **Animated sky**: sun with turning rays, moon and twinkling stars, drifting clouds, rain and heavy rain, snow, hail, storm with lightning flashes, fog, wind streaks. Day or night comes from `sun.sun` (or is calculated from your position).
- **Now**: temperature, condition (translated by Home Assistant), high / low of the day and feels-like.
- **Alert banner** (`entity_alert`): a `binary_sensor` (shown when `on`, text = its name or `headline` / `event` attribute) or a `sensor` such as the Météo-France weather alert (hidden when green / off).
  The banner takes the colour of the warning: yellow, orange or red (Météo-France state `Jaune` / `Orange` / `Rouge`, or `severity` moderate / severe / extreme). With the Météo-France sensor it also lists the phenomena that are not green, most severe first: « Vigilance jaune : Orages, Pluie-inondation ».
- **Rain in the next hour** (`entity_next_rain`): bars for the Météo-France *next rain* sensor (`1_hour_forecast`).
- **Hourly forecast** (`hourly_count`, 12 by default) and **daily forecast** (`daily_count`, 5 by default) with icons, rain probability and a min / max bar, from `weather.get_forecasts`.
- **Details**: wind with a direction arrow and gusts, humidity and dew point, UV index (attribute or `entity_uv`), pressure, visibility, cloud cover. A tile opens the more-info of the entity.
- **Sun and moon**: sunrise, sunset and length of the day, calculated for the position of Home Assistant, with the sun on its arc, and the **moon phase**.
- **Rain radar** around your home: animated RainViewer layers (last frames and, when available, the next ones) over a grey Esri base map (light or dark following the theme, no API key needed), with a marker on your home, play / pause and a timeline. Needs internet access from the browser. `radar_zoom` (3 to 7), `radar_height`, `radar_color` (RainViewer scheme 1 to 8), `latitude` / `longitude` to look elsewhere, `radar_map_url` for another base map (a tile URL with `{z}`, `{x}`, `{y}`, e.g. a provider for which you have a key). OpenStreetMap's own tile servers block requests coming from Home Assistant, and CARTO needs an API key.
- **Another place**: `latitude` and `longitude` move the sun arc, the day / night and the radar to that place (`sun.sun` is ignored when the place is more than 1° away from Home Assistant, since it follows the place of Home Assistant). For a place in another time zone, add `timezone` with its IANA name (`Pacific/Tahiti`, `America/New_York`…): sunrise, sunset, the hours and days of the forecast and the radar time are then shown in the local time of the place, and « today » is the local day there.
- Each block can be hidden: `show_alert`, `show_next_rain`, `show_hourly`, `show_daily`, `show_details`, `show_sun`, `show_radar`. `animations: false` freezes the scene (also frozen by the system setting "reduce motion").

```yaml
type: custom:appliance-weather-card
entity: weather.home
name: Home                        # optional
entity_alert: binary_sensor.home_weather_alert   # optional
entity_next_rain: sensor.home_next_rain          # optional (Météo-France)
entity_uv: sensor.uv_index                       # optional
hourly_count: 12
daily_count: 5
radar_zoom: 7
```

A place in another time zone:

```yaml
type: custom:appliance-weather-card
entity: weather.tahiti
name: Tahiti
latitude: -17.6
longitude: -149.6
timezone: Pacific/Tahiti
```

[← All cards](../../README.md#the-cards)
