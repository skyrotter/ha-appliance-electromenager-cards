# Electric toothbrush

`custom:appliance-toothbrush-card`

<p align="center"><img src="../974-toothbrush.gif" width="720" alt="Electric toothbrush card: photo and drawing"></p>

**Electric toothbrush** standing on its charger, made for the **Oral-B** integration of Home Assistant (Bluetooth). Two looks: a cut-out photo of an Oral-B iO (`style: photo`, default) or a drawing (`style: drawing`).

- **Brushing**: the brush screen shows the mouth sectors (done in green, the current one blinking) and the progress towards the brushing goal; the light ring takes the pressure color (green: good, red: too much, white: too little) and the head vibrates. On the side: the brushing time in large type against the goal (`target_seconds`, 2 min), with one mark per sector.
- **Charging**: the screen shows the battery with a lightning bolt and the charger glows blue.
- **Idle / standby**: the battery in large type (orange at 25 % or less, red at 10 % or less) and the time of the last brushing.
- **Out of range**: when Home Assistant no longer receives the brush (Bluetooth).

Pick the **device** (or only the state entity): the other entities of the same brush are found automatically (state, time, sector, number of sectors, mode, pressure, battery, signal), whatever the language of their names. Each entity can still be set by hand.

Mode and pressure use the Home Assistant translations. Tiles: battery, brushing time (last brushing at rest), mode, pressure, sector, signal (hidden by default).

## Options

- `device`: the Oral-B device (entities found automatically)
- `style`: `photo` (default) or `drawing`
- `entity_state`, `entity_battery`, `entity_time`, `entity_sector`, `entity_sectors`, `entity_mode`, `entity_pressure`, `entity_signal`: set an entity by hand (any brush, not only Oral-B: the state is read as `running` / `charging` / `idle` / `sleeping` / `off`)
- `target_seconds`: brushing goal (default 120)
- `name`, `labels`, `icons`, `illustration_size` (%), `transparent: true`
- `show_status`, `show_battery`, `show_time`, `show_mode`, `show_pressure`, `show_sector`, `show_signal` (default false), `animations`
- `tap_action`, `hold_action`, `extra_tiles`, `language`

## Example

```yaml
type: custom:appliance-toothbrush-card
name: iO Series 9
device: 0123456789abcdef0123456789abcdef
```

Without the device, by entities:

```yaml
type: custom:appliance-toothbrush-card
style: drawing
entity_state: sensor.io_series_6_7_9512
entity_battery: sensor.io_series_9512_batterie
```


[← All cards](../../README.md#the-cards)
