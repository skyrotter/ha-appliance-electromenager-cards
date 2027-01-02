# Smart scale

`custom:appliance-scale-card`

<p align="center"><img src="../home-tech.gif" width="720" alt="Mini PC, NAS, TV box and smart scale cards"></p>

**Smart scale** (cut-out photo of the Withings WS-30, laid on the floor in 3D perspective), made for the **Withings** integration. On each new weigh-in, and when the card opens: two glowing footprints appear, the plate sinks, the digits roll up to the weight with a small wobble and blink once settled, impedance waves and a light scan cross the plate and a halo lights the floor. While the weigh-in is recent (`recent_minutes`), the display cycles weight → body fat → BMI. Click the scale to replay the weigh-in.

On the side: a BMI gauge with a needle (WHO zones: under, normal, over, obese) and the curve of the last `trend_days` days (one point per day) with the goal as a dashed line and the change over the period. A "Goal reached" line shows within 0.5 of the goal. The badge shows when the last weigh-in happened.

BMI comes from `entity_bmi`, or is computed from the weight and `height` (cm). The curve needs the recorder (history).

## Withings model-specific fronts (read-only profile reports)

<p align="center"><img src="../withings-native-scale-fronts.gif" width="720" alt="Actual card renders of Body+ White, Body Scan Black, BodyScan 2 Onyx Black and BodyFit Carbon Black: initial cloud report, changed report, unchanged, unavailable and assumed values"></p>

Select `model` to display an original flat, front/top operating surface drawing matching the exact Withings hardware and finish. The generic legacy WS-30 card (without `model`) retains its existing features and configuration. The new model-specific views display only the latest supplied Home Assistant values, without health assessment or a simulation of physical use. The hardware screen, glass surface, electrodes and handle stay still; one short outline cue **outside** the scale appears when a previously available mapped profile value changes (not on initial load, reconnect, an unchanged value, a device battery change, or the recovery of a missing reading). It is a cloud report update indicator, not a weigh-in, a live display, physical indicator, handle position, human presence, body scan, or treatment assessment.

| Model / marketed finish | Model keys |
| --- | --- |
| Body+ (WBS05), Black / White | `withings_body_plus_black`, `withings_body_plus_white` |
| Body Cardio (WBS04), Black / White | `withings_body_cardio_black`, `withings_body_cardio_white` |
| Body Smart (WBS13), Black / White | `withings_body_smart_black`, `withings_body_smart_white` |
| Body Comp (WBS12), Black / White | `withings_body_comp_black`, `withings_body_comp_white` |
| Body Scan (WBS08), Black / White | `withings_body_scan_black`, `withings_body_scan_white` |
| BodyScan 2 (WBS15), Onyx Black | `withings_body_scan_2_onyx_black` |
| BodyFit (WBS16), Carbon Black | `withings_body_fit_carbon_black` |

### What Home Assistant actually provides

The [official Withings integration](https://www.home-assistant.io/integrations/withings/) uses cloud profile data. [HA sensor implementation](https://github.com/home-assistant/core/blob/0711578d64602bae329ea2f99713f9348ad742b2/homeassistant/components/withings/sensor.py) and [entity registration](https://github.com/home-assistant/core/blob/0711578d64602bae329ea2f99713f9348ad742b2/homeassistant/components/withings/entity.py) show that measurement entities are attached to an account/profile, not to a particular scale. The same profile can contain measurements from multiple devices or manually entered values. HA does not expose each report's source device or the current physical scale display. The model is a **manual cosmetic selection**; choosing a model or physical device does not select or prove the source of a profile measurement. Map only the intended person's profile sensors, and separately map the physical scale's battery entity if present.

- `entity_weight`: reported weight, in its supplied mass unit (kg, lb, g, oz or st).
- `entity_fat_ratio` (%), `entity_fat_mass`, `entity_muscle_mass`, `entity_bone_mass`, `entity_hydration` (mass units): optional reported profile data. The Withings API supplies composition only on applicable devices/configurations; HA's hydration sensor may be disabled by default.
- `entity_battery`: optional separately mapped physical scale battery. The current HA device battery sensor is an **enum: low / medium / high**, and is shown verbatim (localized using HA when available). A separately mapped actual percentage sensor is also accepted when it explicitly reports %. No percentage is inferred from an enum, and no charging status is inferred from the battery.
- Assumed, unknown, unavailable or invalid values show `--`; invalid units or percentages are rejected. A known physical battery does not imply that a profile report is available. The neutral Reported badge means at least one selected profile reading is available, not that it is fresh or tied to that exact scale.
- No BMI interpretation, historical trend guess, inferred composition, ECG, pulse, vascular/nerve/heart health, medical suggestions, outcome assessment, or automatic controls are added to these fronts. The artwork does not promise a physical device screen mode or a specific regulatory feature. `animations: false` or reduced motion disables the external update cue.

[HA manifest](https://github.com/home-assistant/core/blob/0711578d64602bae329ea2f99713f9348ad742b2/homeassistant/components/withings/manifest.json) pins [aiowithings 4.0.1](https://github.com/joostlek/python-withings/blob/9428038eb23ccb6cc57b22f3b178b97d678c9a27/src/aiowithings/models.py). The following evidence concerns device recognition or owner experience. It does not guarantee every measurement, finish or firmware. The measurement sensor exposes a value without a source measurement timestamp. The card does not treat HA update time as measurement time.

| Scale | API model ID | Native integration evidence |
| --- | --- | --- |
| Body+ | 5 | [HA fixture with enum battery](https://github.com/home-assistant/core/blob/0711578d64602bae329ea2f99713f9348ad742b2/tests/components/withings/fixtures/devices.json) |
| Body Cardio and Body Smart | 6 and 16 | [Owner reports involving both scales](https://github.com/joostlek/python-withings/issues/86) |
| Body Scan | 10 | [HA device and battery entity report](https://github.com/home-assistant/core/issues/196527) |
| Body Comp | 18, also 15 | [Model 18](https://github.com/joostlek/python-withings/issues/500) and [model 15](https://github.com/joostlek/python-withings/issues/534) owner reports |
| BodyScan 2 | 19 | [Earlier library limitation](https://github.com/joostlek/python-withings/issues/864) and [subsequent recognition](https://github.com/joostlek/python-withings/issues/883) |
| BodyFit | 20 | [Owner model report](https://github.com/joostlek/python-withings/issues/894) |

The original Body (ID 7, WBS06 / WBS06S) has an OEM front and library enum, but no matching integration fixture or owner report was established here. Its black and white variants are omitted. No live validation was performed.

```yaml
type: custom:appliance-scale-card
model: withings_body_smart_black
# Replace these examples with the intended profile and physical-device entities:
entity_weight: sensor.my_withings_weight
entity_fat_ratio: sensor.my_withings_fat_ratio
entity_battery: sensor.my_body_smart_battery
```

Model-specific options: `model`, `name`, `labels`, `illustration_size`, `transparent`, `compact`, `show_status`, `show_weight`, `show_battery`, `show_fat`, `show_fat_mass`, `show_muscle`, `show_bone`, `show_hydration`, `show_composition`, `animations`, `language`. Explicit entity mappings are required; click a mapped metric for Home Assistant's more-info dialog. No custom actuator actions/extra controls or automatically discovered medical fields are enabled in this mode.

### Appearance and compatibility sources

- OEM [Body product sheet](https://media.withings.com/press/product-sheets/Withings_Product-Sheet_Body_EN.pdf), [Body+ product sheet](https://media.withings.com/press/product-sheets/Withings_Productsheet_BodyPlus_EN.pdf), [Body Cardio product sheet](https://media.withings.com/press/product-sheets/Withings_Product-Sheet_BodyCardio_EN.pdf) document both black and white finishes and front designs; [Body compliance document](https://media.withings.com/legal/compliance/2021/EC_DoC_WBS06_EN.pdf), [Body WBS06S compliance document](https://media.withings.com/legal/compliance/2022/WBS06s_DoC.pdf), [Body+ guide WBS05](https://media.withings.com/kits/guides/WBS05/QIG_WBS05_Body%2B_EN_FR_DE_ES_IT.pdf).
- OEM Body Smart [Black](https://www.withings.com/en-uk/products/body-smart-black) / [White](https://www.withings.com/en-uk/products/body-smart-white); Body Comp [Black](https://www.withings.com/en-uk/products/body-comp-black) / [White](https://www.withings.com/en-uk/products/body-comp-white); [Body Comp screen-generation update](https://support.withings.com/hc/en-us/articles/14612028898065-Body-Comp-Color-Update-FAQ) confirms unchanged physical specs, so the static dormant display covers both screen generations.
- OEM Body Scan [Black](https://www.withings.com/en-uk/products/body-scan-black) / [White](https://www.withings.com/en-uk/products/body-scan-white), [BodyScan 2 Onyx Black](https://www.withings.com/en-uk/products/bodyscan-2-black), and [BodyFit Carbon Black](https://www.withings.com/en-uk/products/bodyfit-black). BodyScan 2 has a distinct taller platform and a display in its handle, while BodyFit has a round central disc and paired handle contacts. The static illustration shows the stowed hardware design, not that the handle is currently in that position.
- OEM [supported scale metrics](https://support.withings.com/hc/en-us/articles/48036485965585-Scales-Comparing-Metrics-and-Features) and [available Withings cloud health data](https://developer.withings.com/developer-guide/v3/data-api/all-available-health-data/) support the scoped profile readings. Regional or hardware-specific medical metrics are deliberately omitted.
- Verified UK/European and historical manufactured finishes only; Body Pro/Pro 2, older WS hardware and other variants remain out of this scoped batch. Sleep / Sleep Analyzer and ScanWatch have no suitable existing device-card category for these data; blood-pressure-monitor artwork is not included here (separate category/work). No new medical device domain has been created.

## Generic card options

`device`: choose the device (or several) and the card finds the entities by itself: `entity_battery`, `entity_weight`, `entity_fat_ratio`, `entity_fat_mass`, `entity_muscle_mass`, `entity_bone_mass`, `entity_hydration`, `entity_visceral_fat`, `entity_heart_pulse`, `entity_weight_goal`, `entity_bmi`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

- `entity_weight` (kg or lb)
- `entity_fat_ratio` (%), `entity_fat_mass`, `entity_muscle_mass`, `entity_bone_mass`, `entity_hydration`, `entity_visceral_fat`, `entity_heart_pulse`
- `entity_weight_goal`, `entity_bmi`, `height` (cm)
- `entity_battery`: battery level of the scale (sensor in %), shown as a tile
- `recent_minutes` (default 5), `trend_days` (default 30)
- `animations` (default true)
- `compact: true` (small fixed slots: smaller title, tiles and buttons, the illustration takes the remaining height), `transparent: true` (no card background), `illustration_size` (%)
- `show_status`, `show_bmi` (gauge and tile), `show_trend`
- One checkbox per tile: `show_weight`, `show_fat`, `show_fat_mass`, `show_muscle`, `show_bone`, `show_hydration`, `show_visceral`, `show_pulse`, `show_goal`, `show_battery` (`show_composition: false` hides all body composition tiles)
- `language: fr|en|de|it|es|nb|nl|pl|ro|ru|sr|sr-Latn`

## Example

```yaml
type: custom:appliance-scale-card
entity_weight: sensor.withings_weight
entity_fat_ratio: sensor.withings_fat_ratio
entity_fat_mass: sensor.withings_fat_mass
entity_muscle_mass: sensor.withings_muscle_mass
entity_bone_mass: sensor.withings_bone_mass
entity_hydration: sensor.withings_hydration
entity_heart_pulse: sensor.withings_heart_pulse
entity_weight_goal: sensor.withings_weight_goal
entity_battery: sensor.withings_battery
height: 178
```


[← All cards](../../README.md#the-cards)
