# Irrigation

`custom:appliance-irrigation-card`

<p align="center"><img src="../irrigation.gif" width="376" alt="Irrigation card: zones, pump, rain"></p>

A garden watering card with **generic entities** (no brand): 1 to 8 zones, a well pump, a rain sensor, soil moisture. A sprinkler head is drawn per zone and sprays when its zone is on; a cloud and raindrops appear when it rains; the pump LED blinks when the pump runs.

- One **button per zone** (tap = on / off): `valve` (open / close), `switch`, `input_boolean`.
- **Stop all** (when there are several zones) and an optional **Auto** button (a switch / input_boolean enabling your watering automations).
- With `block_on_rain: true`, a zone can no longer be started from the card while the rain sensor is on (stopping stays possible). This only blocks the card: keep a rain condition in your automations too.

`device`: choose the device (or several) and the card finds the entities by itself: `entity_power`, `entity_rain`, `entity_flow`, `entity_soil`, `entity_today`, `entity_next`, `entity_pressure`. Never filled by itself, because it can switch, open or restart something: `entity_master`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

| Option | What it does |
|---|---|
| `zones` | list of entities (`valve`, `switch`, `input_boolean`), up to 8. Each can also be `{entity, name, icon, x, y}`: `name` renames the button (long names wrap on two lines), `icon` is any `mdi:` icon, `x` / `y` place the zone on your image (see `image`). The visual editor lists them one by one (Home Assistant 2024.12 or later; older versions show the YAML) |
| `image` | your own picture or plan (`/local/garden.jpg`, `/api/image/...` or a URL) shown **instead of the drawing**. A zone with `x` and `y` becomes a round button placed on the image (lit and pulsing while it waters); the other zones stay as buttons below |
| `marker_names` | with `image`: shows the name of each zone next to its marker (default `false`, the name is then the tooltip) |
| `entity_pump` | well pump (switch, input_boolean or binary_sensor) |
| `pump_x`, `pump_y`, `pump_icon` | with `image` and `entity_pump`: places a round pump button on the image (`x` / `y` in %, `pump_icon` defaults to `mdi:pump`); lit while the pump runs. Tap = on / off for a `switch` / `input_boolean`, otherwise opens the entity |
| `entity_master` | « Auto watering » switch (on = enabled), shown as a button |
| `entity_rain` | rain sensor: `binary_sensor` (on = rain) or `sensor` (rate above 0) |
| `block_on_rain` | blocks starting a zone from the card while it rains (default `false`) |
| `entity_flow`, `entity_soil`, `entity_today`, `entity_next`, `entity_pressure`, `entity_power` | tiles: flow, soil moisture, water today, next run (timestamp or text), pressure, power |
| `labels` | rename texts, e.g. `labels: { pump: "Well", stop: "Stop", auto: "Auto" }` shortens the pump, stop and auto button names. With `marker_names`, a marker near the edge of the image keeps its name inside the image |
| `compact`, `show_buttons`, `show_flow`, `show_soil`, `show_today`, `show_next`, `show_pressure`, `show_pump`, `show_power`, `show_rain`, `animations`, `language`, `illustration_size`, `transparent`, `tap_action`, `hold_action` | |

```yaml
type: custom:appliance-irrigation-card
name: Garden
zones:
  - valve.lawn
  - valve.vegetable_garden
  - valve.hedge
  - entity: switch.drip_line
    name: Drip
entity_pump: switch.well_pump
entity_rain: binary_sensor.rain_detector
entity_master: input_boolean.auto_watering
block_on_rain: true
entity_soil: sensor.garden_soil_moisture
```

**Your own image with the valves placed on it**: `x` is the distance from the left edge and `y` from the top edge of the image, in % (0 to 100). Start with a guess (the middle is `x: 50`, `y: 50`) and adjust.

```yaml
type: custom:appliance-irrigation-card
name: Garden
image: /local/garden-plan.jpg
marker_names: true
zones:
  - entity: valve.lawn
    name: Lawn
    icon: mdi:grass
    x: 28
    y: 64
  - entity: valve.pool_edge
    name: Pool
    icon: mdi:pool
    x: 62
    y: 22
  - entity: switch.drip_line      # without x / y: button below the image
    name: Drip
```

[← All cards](../../README.md#the-cards)

## RainMachine

See the [RainMachine read-only model guide](rainmachine-irrigation-models.md) for native zone/program run-state front models, actual reported timers and limitations.


### SONOFF Hydro read-only profiles

Map the physical outlets in order in `zones`. Use switch or valve entities. For DUO, assign the first and second endpoints separately and supply a single shared `entity_flow` only if exposed. For ONE use `entity_volume` for the current irrigation volume in litres, gallons or cubic metres. ONE Lite ignores both sensors. A reported open outlet cannot establish that water is flowing. These views have no start or stop actions. The EU and US fittings have distinct sales codes with shared housing art. The drawings are not installation guides.

```yaml
type: custom:appliance-irrigation-card
model: sonoff_swv_zf2e
zones: [switch.garden_a, switch.garden_b]
entity_flow: sensor.garden_shared_flow
```

- [SWV-ZF2E](https://sonoff.tech/products/sonoff-hydro-duo-dual-channel-zigbee-smart-water-valve-swv-zf2e-swv-zf2u) — `sonoff_swv_zf2e`

- [SWV-ZFE](https://sonoff.tech/products/sonoff-hydro-series-hydro-one-zigbee-smart-water-valve-swv-zfu-swv-zfe) — `sonoff_swv_zfe`

- [SWV-ZNE](https://sonoff.tech/products/sonoff-hydro-series-hydro-one-lite-zigbee-smart-water-valve-swv-znu-swv-zne) — `sonoff_swv_zne`

- [SWV-ZF2U](https://sonoff.tech/products/sonoff-hydro-duo-dual-channel-zigbee-smart-water-valve-swv-zf2e-swv-zf2u) — `sonoff_swv_zf2u`

- [SWV-ZFU](https://sonoff.tech/products/sonoff-hydro-series-hydro-one-zigbee-smart-water-valve-swv-zfu-swv-zfe) — `sonoff_swv_zfu`

- [SWV-ZNU](https://sonoff.tech/products/sonoff-hydro-series-hydro-one-lite-zigbee-smart-water-valve-swv-znu-swv-zne) — `sonoff_swv_znu`

### Original SONOFF SWV

Select `sonoff_swv_bsp` or `sonoff_swv_nh` by the physical fitting. The two share a front housing. The two-pack uses the same selector for each individual valve. The [SWV converter](https://www.zigbee2mqtt.io/devices/SWV.html) exposes a single output and instantaneous flow in m³/h. Bind the actual switch in `zones` and, optionally, a flow sensor in `entity_flow`. This read-only view does not estimate consumption or operate a valve.

```yaml
type: custom:appliance-irrigation-card
model: sonoff_swv_bsp
zones:
  - switch.garden_valve
entity_flow: sensor.garden_flow
```

## Consolidated irrigation category

Thirteen exact named model choices: eight verified SONOFF Hydro/SWV model variants and five RainMachine hardware fronts. Original generic irrigation drawing, existing manual action controls and custom map remain available. Every named model is a read-only report: no new valve, pump, schedule or control command. SONOFF reads the explicitly mapped zone switch/valve, the second independent outlet only when separately mapped, and actual flow or volume via correct units. Assumed/invalid values are neutral. RainMachine retains exact native Running/Queued/Idle program and zone observations, and its existing read-only single-device discovery. The original closed cover front and SONOFF front/optional side vectors are preserved.

![Actual consolidated irrigation readout fixtures](../irrigation-consolidated.gif)

Original RainMachine source at 90c27d724732b785b302ca20f46083da8ae07947 and SONOFF #1182 irrigation slice at 9d6b3c7dfdd44cef079c22e00fbee525265a5dec; no Shelly irrigation-specific card source in #1176. Actual fixture test results: 991 focused browser assertions, 329 actual gallery observations in 329/160px auto-height, reduced motion and optional SONOFF side; 22 GIF frames (19 distinct), build/20 locales/Portuguese pass. Not live hardware.
