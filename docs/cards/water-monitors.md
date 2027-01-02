# Flume and HomeWizard water monitors

Choose the matching hardware in the [water meter card](water-meter.md). Each profile shows only the mapped sensor values, in their reported units. Zero is a reading. A dash means that the value or its identity could not be verified. No commands, valve state, leak or health assessment is provided. The pictures remain static. A reading briefly highlights when its value changes. Reduced motion, offscreen visibility or `animations: false` suppresses that highlight.

## Flume 1 and Flume 2

| Selection | Sensor reference | Visible face |
|---|---|---|
| `flume_1_f1100` | [Flume 1 specifications and sensor photo](https://help.flumewater.com/en/articles/8589207-flume-1-product-specifications) · [F1100 identification](https://help.flumewater.com/en/articles/1753151-changing-batteries-in-your-flume-1) | Black rectangular F1100, label face. Identifying codes omitted. |
| `flume_2` | [Flume 2 installation](https://help.flumewater.com/en/articles/4534642-the-complete-guide-to-installing-your-flume-device) · [Sensor and bridge photos](https://help.flumewater.com/en/articles/2159429-flume-product-specifications) · [Grey sensor](https://help.flumewater.com/en/articles/4517006-changing-the-batteries-in-your-flume) | Grey bevelled sensor with the logo facing out. |

Select the generation manually. Home Assistant gives the sensor and bridge a [shared model string](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/flume/entity.py#L40-L52). The [sensor setup](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/flume/sensor.py#L121-L156) creates usage entities only for [type 2 water sensors](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/flume/const.py#L24-L25). A bridge connection alone supplies neither reading. Confirm that your installed generation exposes the actual usage sensors. This does not establish cloud support for every legacy unit.

```yaml
type: custom:appliance-water-meter-card
model: flume_2
entity_flow: sensor.example_current_interval
entity_today: sensor.example_today
compact: true
```

Replace the example IDs with the **same Flume sensor's** [Current interval and Today](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/flume/sensor.py#L32-L64) entities. Omit either if absent. Current interval is a cloud report for a one-minute bucket and can lag physical usage. Today is the accumulated daily volume. No rate is derived from this total. The [integration dependency](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/flume/manifest.json) defines the [minute and day queries](https://github.com/ChrisMandich/PyFlume/blob/7821f8302f6622bbdbd2e418ae6dde8e074917c4/pyflume/__init__.py#L40-L58). Weekly totals and rolling averages cannot substitute for these roles.

## HomeWizard Watermeter

The [white HWE-WTR](https://www.homewizard.com/watermeter/) is depicted from its exposed [button face](https://www.homewizard.com/wp-content/uploads/2026/07/og_watermeter_1x.webp). HomeWizard specifies USB power for local API operation. Map the two optional sensors from a single HomeWizard Watermeter with that API already available.

```yaml
type: custom:appliance-water-meter-card
model: homewizard_hwe_wtr
entity_flow: sensor.example_water_usage
entity_index: sensor.example_total_water_usage
```

Home Assistant [tests both entities on HWE-WTR](https://github.com/home-assistant/core/blob/2026.12.4/tests/components/homewizard/test_sensor.py#L218-L226). It reads [active_liter_lpm and total_liter_m3](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/homewizard/sensor.py#L605-L622) independently. The [device model ID](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/homewizard/entity.py#L14-L19) must be HWE-WTR. A P1 meter can expose similar readings, so the entity name alone is insufficient. The illustration identifies the reader and makes no claim about the underlying utility meter.

## Validation and previews

The dashboard must expose sensor registry platform, translation key and device ID. Values require the expected device class, state class and unit. Missing identity, conflicting device assignments, duplicate bindings, assumed or restored values and unavailable reports cannot produce a positive reading. Use a single manual mapping if only one sensor exists.

All examples below use synthetic reports through the built card. No physical devices or live installations were used.

| Width | Reports | Unavailable | Reduced motion |
|---|---|---|---|
| 160 px | [Compact](../water-monitors-160-reports.png) | [Missing data](../water-monitors-160-unavailable.png) | [Static](../water-monitors-160-reduced.png) |
| 320 px | [Normal](../water-monitors-320-reports.png) | [Missing data](../water-monitors-320-unavailable.png) | [Static](../water-monitors-320-reduced.png) |
