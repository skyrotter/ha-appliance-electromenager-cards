# Starlink dish

`custom:appliance-starlink-card`

**Starlink dish**, for the official [Starlink integration](https://www.home-assistant.io/integrations/starlink/) of Home Assistant. Choose your dish with `model`: `standard` (Standard, Gen3 / V4, on its kickstand, default), `mini` (Mini), `actuated` (Standard Actuated, Gen2, on its mast) or `round` (round dish, Gen1). Choose the illustration with `style`: `drawing` (vector drawing, default) or `photo` (photo of the dish; `round` is always drawn).

<p align="center"><img src="../917-starlink.gif" width="760" alt="Starlink card: Standard, Actuated (photo), Gen1 obstructed and Mini heating"></p>

Animations: a satellite crosses the sky, linked to the dish by a data beam (download in blue, upload in green, faster with higher throughput); when it leaves, the next one takes over. The drawing tilts with the dish elevation (`entity_elevation`).

States, shown in the badge and on the illustration:
- **Connected**: the beam is on.
- **Obstructed**: a tree stands in the way and the beam turns red.
- **Heating**: the dish glows orange and the snow melts.
- **Sleeping** (sleep schedule): the dish is dimmed under the moon.
- **Stowed**: the drawn dish lies flat and the beam is off.
- **Offline**: no beam, a red cross on the dish.

Under the illustration: the ping and download throughput over the last 24 hours (Home Assistant history), the **Stow / Unstow** and **Restart** buttons (always with a confirmation), and the tiles.

## Options

`device`: choose the device (or several) and the card finds the entities by itself: `entity_power`, `entity_energy`, `entity_connected`, `entity_obstructed`, `entity_heating`, `entity_sleep`, `entity_download_speed`, `entity_upload_speed`, `entity_ping`, `entity_ping_drop`, `entity_signal`, `entity_downloaded`, `entity_uploaded`, `entity_last_boot`, `entity_azimuth`, `entity_elevation`. Never filled by itself, because it can switch, open or restart something: `entity_restart`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

- `entity_connected` (connectivity binary sensor). Without it, the dish is connected as soon as the ping is readable
- `entity_obstructed`, `entity_heating`, `entity_sleep` (binary sensors)
- `entity_stowed` (switch: the Stow button), `entity_restart` (button: the Restart button)
- `entity_download_speed`, `entity_upload_speed` (throughput sensors, any unit: bit/s, kbit/s, Mbit/s, B/s, kB/s, MB/s…; shown in Mbit/s)
- `entity_ping` (ms), `entity_ping_drop` (ping drop rate, %), `entity_signal` (signal quality, %)
- `entity_power` (W), `entity_energy` (kWh), `entity_downloaded`, `entity_uploaded` (data totals)
- `entity_last_boot` (timestamp sensor of the last restart, or an uptime sensor in seconds, minutes, hours or days)
- `entity_azimuth`, `entity_elevation` (degrees; the elevation tilts the drawing). `tilt`: tilt of the drawing in degrees when there is no elevation sensor
- `model` (`standard` | `mini` | `actuated` | `round`), `style` (`drawing` | `photo`)
- `trend_hours` (history of the chart, default 24)
- `animations` (default true), `compact: true`, `transparent: true`, `illustration_size` (%)
- `show_status`, `show_trend`, `show_controls`, `show_download`, `show_upload`, `show_ping`, `show_ping_drop`, `show_signal`, `show_power`, `show_energy`, `show_downloaded`, `show_uploaded`, `show_uptime`, `show_orientation`
- `tap_action`, `hold_action` on the illustration, `labels`, `icons`, `extra_tiles`, `language`

Every entity is optional: a tile only appears when its entity is set. The visual editor fills in the Starlink entities it finds.

## Example

```yaml
type: custom:appliance-starlink-card
model: standard
style: photo
entity_connected: binary_sensor.starlink_connectivity
entity_obstructed: binary_sensor.starlink_obstructed
entity_heating: binary_sensor.starlink_heating
entity_sleep: binary_sensor.starlink_sleep
entity_stowed: switch.starlink_stowed
entity_restart: button.starlink_restart
entity_download_speed: sensor.starlink_downlink_throughput
entity_upload_speed: sensor.starlink_uplink_throughput
entity_ping: sensor.starlink_ping
entity_ping_drop: sensor.starlink_ping_drop_rate
entity_power: sensor.starlink_power
entity_energy: sensor.starlink_energy
entity_downloaded: sensor.starlink_download
entity_uploaded: sensor.starlink_upload
entity_last_boot: sensor.starlink_last_restart
entity_azimuth: sensor.starlink_azimuth
entity_elevation: sensor.starlink_elevation
```

Photos: starlink.com.
