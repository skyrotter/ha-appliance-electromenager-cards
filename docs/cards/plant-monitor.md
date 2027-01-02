# Plant monitor

`custom:appliance-plant-monitor-card`: a card for a Bluetooth plant sensor (Xiaomi Mi Flora / HHCC, Parrot Flower Power…) read through Home Assistant (Xiaomi BLE, ESPHome, Mi Flora integration…). The soil darkens with its moisture, the leaves droop and a drop asks for water below `min_moisture`; every other threshold raises an alert on the badge and the tile.

![Plant monitor card: the four styles: the soil dries, then is watered](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/plant-monitor.gif)

## Style

| `style` | Illustration |
|---|---|
| `plant` (default) | a variegated schefflera in a terracotta pot, drawn in SVG; the leaves droop when the soil is dry |
| `sensor` | the sensor stuck in a cross-section of soil, drawn in SVG; its LED follows the state |
| `plant_photo` | cut-out photo of the plant (turns pale when the soil is dry) |
| `sensor_photo` | cut-out photo of the sensor stuck in the soil |

## Identify a plant

In the editor, set **Plant photo / GIF** to a local path such as `/local/plants/fern.jpg` (file `www/plants/fern.jpg` in the Home Assistant configuration directory). Use a picture suitable for public access. Home Assistant serves `/local/` without authentication. The card fetches the image from the same origin without credentials or redirects. It does not upload files.

The circular thumbnail sits beside the title. The selected illustration and its controls stay in place even if the file is missing. Reduced motion and `animations: false` show a still frame.

![At 6 °C with a 10 °C minimum, the LG power badge previously hid the warning. Too cold now stays visible with a local GIF in reduced motion and when the image is missing.](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/plant-monitor-warning.png)

## Options

`device`: choose the device (or several) and the card finds the entities by itself: `entity_temperature`, `entity_battery`, `entity_moisture`, `entity_conductivity`, `entity_brightness`, `entity_rssi`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

| Option | What it does |
|---|---|
| `plant_image` | optional `/local/` path to a JPEG, PNG, WebP or GIF. Use simple folder and file names with ASCII letters, digits, spaces, underscores or hyphens |
| `entity_moisture` | soil moisture (%): darkens the soil, makes the leaves droop |
| `entity_temperature` | temperature |
| `entity_conductivity` | conductivity (µS/cm), the fertility of the soil |
| `entity_brightness` | light (lx): the sun in the corner grows with it (full at 20 000 lx) |
| `entity_battery` | battery (%) |
| `entity_rssi` | signal strength (dBm) |
| `min_moisture` | **Needs water** below this value (default 20 %) |
| `min_temperature` | **Too cold** below this value (no alert if empty). Equality does not trigger an alert |
| `min_temperature_unit` | `sensor` (default), `°C` or `°F`. For example, a 10 °C minimum warns at 49 °F and clears at 50 °F. The tile keeps the measured unit |
| `min_brightness` | **Not enough light** below this value (no alert if empty) |
| `min_conductivity` | **Needs fertiliser** below this value (no alert if empty) |
| `min_battery` | **Low battery** below this value (default 15 %) |
| `style` | `plant`, `sensor`, `plant_photo` or `sensor_photo` |
| `show_status`, `show_moisture`, `show_temperature`, `show_conductivity`, `show_brightness`, `show_battery`, `show_rssi` | turn the badge and each tile on or off (a tile without an entity is hidden) |
| `compact`, `animations`, `labels`, `language`, `illustration_size`, `transparent`, `tap_action`, `hold_action` | same as the other cards |

With a minimum set, a missing or invalid temperature reading shows **Unavailable** unless another threshold is crossed. The card compares the unrounded sensor state. It accepts a decimal point or comma and assumes °C when the sensor supplies no unit.

The badge shows the first threshold crossed, by priority: moisture, temperature, light, conductivity, battery. States: Healthy, Needs water, Too cold, Not enough light, Needs fertiliser, Low battery, Unavailable.

```yaml
type: custom:appliance-plant-monitor-card
name: Schefflera
style: plant
plant_image: /local/plants/schefflera.gif
entity_moisture: sensor.ble_moisture
entity_temperature: sensor.ble_temperature
entity_conductivity: sensor.ble_conductivity
entity_brightness: sensor.ble_illuminance
entity_battery: sensor.ble_battery
entity_rssi: sensor.ble_rssi
min_moisture: 20
min_temperature: 12
min_temperature_unit: °C
```

**LG**: `model: lg_…` draws the LG tiiun and tiiun mini indoor gardens, with every state of LG ThinQ: see [LG water heaters, heat pump, water purifier, ceiling fan and plants](lg-home.md).

[← All cards](../../README.md#the-cards)
