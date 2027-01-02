# Water leak detector

`custom:appliance-leak-detector-card`: a leak sensor puck on the floor, under a pipe. On a leak, a puddle spreads with ripples, drops fall from the fitting and the LED turns red. The card gets a red outline.

`device`: choose the device (or several) and the card finds the entities by itself: `entity_temperature`, `entity_humidity`, `entity_leak`, `entity_battery`. Never filled by itself, because it can switch, open or restart something: `entity_valve`, `entity_siren`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

| Option | What it does |
|---|---|
| `model` | drawing of the detector: `puck` (default, generic puck), `ikea` (IKEA BADRING E2202, photo) or `sonoff` (Sonoff SNZB-05P, photo), `unifi_environmental` or `unifi_sense`, see [UniFi sensors](#unifi-sensors). With a photo model, the device sits in the puddle on a leak, a red warning triangle blinks and the status LED turns red |
| `entity_leak` | leak sensor: `binary_sensor` (device class moisture) or a text sensor (`wet`, `leak`, `fuite`… / `dry`, `sec`…). **A list works too**: the alert names the wet probes and a tile shows how many are wet (`1/4`) |
| `entity_valve` | shut-off valve (`valve`, `switch`, `input_boolean`): **Close / Open valve** button; the handle turns red and the drops stop when it is closed |
| `confirm_actions` | asks for confirmation (Cancel / OK) before opening or closing the water valve (`true` by default; `confirm_actions: false` acts on the first tap) |
| `entity_siren` | siren (`siren`, `switch`, `input_boolean`, `button`, `script`): **Silence siren** button during a leak |
| `entity_battery` | battery in % or a battery `binary_sensor`; a list works too, the lowest one is shown. Low below `battery_low` (20 %) |
| `indicators` | UniFi models: the other entities of the sensor, each with its mark in the picture |
| `entity_temperature` | temperature tile; **freezing risk** below `freeze_temp` (3 °C): frost on the pipe |
| `entity_humidity` | humidity tile |
| `show_offline_time` | how long the detector has been offline, in the warning banner (`true` by default) |
| `show_status`, `show_since`, `show_probes`, `show_battery`, `show_temperature`, `show_humidity`, `show_buttons`, `animations`, `labels`, `language`, `illustration_size`, `transparent`, `temperature_unit` | |

States, by priority: **Leak!** (or **Leak, valve closed**), **Freezing risk**, **Low battery**, **Dry**, **Unavailable**.

![Smoke and leak detectors: normal, offline, alarm](../982-detector-offline.gif)

**Offline detector**: when a probe is `unavailable`, the card gets a dashed orange outline, a solid orange **Unavailable** badge and a banner with a disconnected icon, such as *Offline for 5 days*. With several probes, the banner names the ones that are offline. An active alarm always comes first and keeps its solid, glowing red outline. The normal look comes back on its own with the connection. The duration is counted from the last state change known to Home Assistant, so it starts again after a Home Assistant restart. The detector may still sound its local alarm: only its monitoring is lost. Set the colour with `--appliance-warn-color`.

```yaml
type: custom:appliance-leak-detector-card
name: Under the sink
entity_leak: binary_sensor.sink_leak
entity_valve: valve.main_water          # optional
entity_battery: sensor.sink_leak_battery
```

Several probes in one card:

```yaml
type: custom:appliance-leak-detector-card
name: Leaks
entity_leak:
  - binary_sensor.sink_leak
  - binary_sensor.washer_leak
  - binary_sensor.water_heater_leak
entity_battery:
  - sensor.sink_leak_battery
  - sensor.washer_leak_battery
  - sensor.water_heater_leak_battery
entity_valve: valve.main_water
```

## UniFi sensors

All UniFi devices with a drawing: [UniFi](../unifi.md).

`unifi_environmental` is the Environmental Sensor with its outer probe on a cable, `unifi_sense` the All-In-One Sensor.

These are animated drawings, not photos, in the only colour the products are sold in. The device never changes shape, size or place: only its lights, its moving part and the marks around it change. List the other entities of the device in `indicators`: the card finds out by itself what each one is, a click on a mark opens it, and the marks are larger when there are only a few. Works with [UniFi Protect](https://www.home-assistant.io/integrations/unifiprotect/) (checked against Home Assistant 2026.12) and with the community integrations [ha-unifi-sensors](https://github.com/simplytoast1/ha-unifi-sensors) and [ha-unifi-insights](https://github.com/tinkerologie/ha-unifi-insights); the last one reports the outer probe on its own.

| Home Assistant | Option | What changes in the picture |
|---|---|---|
| Leak | `entity_leak` | grey drop, or blue drop and a puddle under the sensor |
| External leak (ha-unifi-insights) | `entity_leak` (list) | the drop at the outer probe, grey or blue |
| Battery (%) | `entity_battery` | battery with its level and figure, orange when low |
| Battery low | `indicators` | full green battery, or orange with an exclamation mark |
| Tampering | `indicators` | shield with a tick, or red and broken |
| Status light | `indicators` | light of the device and lamp mark blue, or light out and mark struck out |
| Temperature, humidity, illuminance | `indicators` | their sign with the value |
| any of them: unavailable | | grey dashed box with a cross; the device itself turns dark when its main entity is unavailable |
| any of them: unknown | | yellow dotted box with a question mark |

```yaml
type: custom:appliance-leak-detector-card
model: unifi_environmental
entity_leak: binary_sensor.cellar_leak
entity_battery: sensor.cellar_sensor_battery
indicators:
  - sensor.cellar_sensor_temperature
  - sensor.cellar_sensor_humidity
```

[← All cards](../../README.md#the-cards)

## Ring Alarm Flood & Freeze Sensor

This sensor has two alarms, which can be on together: `entity_leak` and `entity_freeze` (a cold `binary_sensor`, any brand), with the states of [ring-mqtt](https://github.com/tsightler/ring-mqtt).

| `model` | Ring product |
|---|---|
| `ring_flood_freeze` | Alarm Flood & Freeze Sensor (1st Gen) |

```yaml
type: custom:appliance-leak-detector-card
model: ring_flood_freeze
entity_leak: binary_sensor.boiler_room_flood
entity_freeze: binary_sensor.boiler_room_freeze
entity_battery: sensor.boiler_room_battery
entity_tamper: binary_sensor.boiler_room_tamper
entity_info: sensor.boiler_room_info
```

| State | On the drawing |
|---|---|
| `entity_leak` | puddle with ripples round the sensor, light ring flashing in blue |
| `entity_freeze` | ice round the sensor, frost on its rim, snowflakes, light ring flashing in blue |
| both | water and ice together |
| `entity_battery` | battery filled to its level: green, orange below 50 %, red and blinking when low, with a bolt while it charges (`batteryStatus` of `entity_info`) |
| `entity_tamper` | closed case in green, open case in red and blinking when the device was opened or removed |
| `entity_info` | *Info* sensor of ring-mqtt: radio waves in green, red and crossed out when the connection is lost |

The light ring is off at rest, as on the real one. An entity that is `unknown` shows its sign with a question mark, an `unavailable` one with a red cross, and the device turns grey when its main entity gives nothing. The signs only show for the entities you set. The device never moves or changes size with a state.

## Exact native manufacturer water detector fronts

| Model | Actual mapped source |
|---|---|
| `shelly_flood`, `shelly_flood_gen4`, `shelly_flood_s_gen4` | Actual typed Shelly moisture binary sensor (optional real temperature on legacy Flood) |
| `fibaro_fgfs_101` | White FGFS-101, Z-Wave JS moisture binary and optional genuine measured temperature |
| `simplisafe_sswt3` | White V3 SSWT3 actual moisture binary, native battery-low flag |

Named native models render actual reports only. An actual wet probe can be displayed even with another mapped probe unavailable; partial missing reports cannot imply dry. Registry-backed mappings must be from the same physical device for a named model. Explicit false overrides are retained. Numeric temperature does not itself imply water leakage or freeze detection. No remote valve, siren, custom action or alarm control for named models. Optional Shelly side views are retained; all model types have primary front artwork. Legacy generic, IKEA, SONOFF, Ring and UniFi mappings and controls remain unchanged.

[Source and native compatibility evidence](../leak-detector-native-category-sources.md)

![Actual built named leak detector states, mock HA reports](../leak-detector-native-category.gif)
