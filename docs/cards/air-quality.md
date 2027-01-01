# Air quality

`custom:appliance-air-quality-card`

<p align="center"><img src="../air-quality.gif" width="360" alt="Air quality card"></p>

An air quality monitor in one card. Every sensor is optional: only the ones you configure are shown.

- **Central indicator**: a face in a ring that goes from **Good** to **Bad** following the worst pollutant (CO₂, particulates, VOC, NOx, formaldehyde, gases, radon). Humidity, temperature, pressure, noise and oxygen are coloured but do not count in the indicator. When the air degrades, dust particles float around the face; when it is good, sparkles twinkle.
- **One tile per measurement**: value coloured by thresholds and a mini 24 h curve.
- **24 h curve**: click a tile to show its curve, with the threshold bands in colour and a tooltip (value and time) when you hover or touch the curve. The history comes from the Home Assistant recorder, completed by the values seen live.

| Measurement | Good | Moderate | Poor | Bad |
|---|---|---|---|---|
| CO₂ (ppm) | < 800 | 800 – 1000 | 1000 – 1500 | ≥ 1500 |
| PM2.5 (µg/m³) | < 12 | 12 – 35 | 35 – 55 | ≥ 55 |
| PM10 (µg/m³) | < 20 | 20 – 50 | 50 – 100 | ≥ 100 |
| VOC (ppb) | < 220 | 220 – 660 | 660 – 2200 | ≥ 2200 |
| Formaldehyde (µg/m³) | < 30 | 30 – 60 | 60 – 100 | ≥ 100 |
| PM0.3 (#/cm³) | < 500 | 500 – 1500 | 1500 – 3000 | ≥ 3000 |
| PM1 (µg/m³) | < 10 | 10 – 25 | 25 – 40 | ≥ 40 |
| PM4 (µg/m³) | < 15 | 15 – 40 | 40 – 75 | ≥ 75 |
| NOx (index) | < 20 | 20 – 150 | 150 – 300 | ≥ 300 |
| CO (ppm) | < 9 | 9 – 25 | 25 – 50 | ≥ 50 |
| NO₂ (µg/m³) | < 40 | 40 – 100 | 100 – 200 | ≥ 200 |
| O₃ (µg/m³) | < 60 | 60 – 100 | 100 – 180 | ≥ 180 |
| Radon, radon long term (Bq/m³) | < 100 | 100 – 150 | 150 – 300 | ≥ 300 |
| Propane (%LEL) | < 5 | 5 – 10 | 10 – 20 | ≥ 20 |
| Noise (dB) *(tile only)* | < 45 | 45 – 65 | 65 – 80 | ≥ 80 |
| Humidity (%) | 40 – 60 | 30 – 70 | else | far out of range |
| Temperature (°C) | 19 – 24 | 17 – 26 | else | far out of range |
| Oxygen (%) *(tile only)* | 19.5 – 23.5 | 18 – 25 | else | far out of range |
| Pressure (hPa) *(tile only)* | 1000 – 1026 | 985 – 1040 | else | far out of range |
| Illuminance (lx) *(tile only)* | neutral (no default threshold) | — | — | — |

For VOC, the thresholds adapt to the unit of the entity (ppb, µg/m³, mg/m³, ppm or index). CO (ppb), NO₂ / O₃ (ppb), radon (pCi/L), propane (ppm) and pressure (inHg, mmHg, kPa…) are converted too. Override any of them with `thresholds`.

`device`: choose the device (or several) and the card finds the entities by itself: `entity_humidity`, `entity_co2`, `entity_pm1` to `entity_pm10`, `entity_voc`, `entity_temperature`, `entity_nox`, `entity_co`, `entity_no2`, `entity_o3`, `entity_radon`, `entity_radon_long_term`, `entity_pressure`, `entity_noise`, `entity_illuminance`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

```yaml
type: custom:appliance-air-quality-card
entity_co2: sensor.living_room_co2
entity_pm25: sensor.living_room_pm25
entity_pm10: sensor.living_room_pm10
entity_voc: sensor.living_room_tvoc
entity_hcho: sensor.living_room_formaldehyde      # optional
# also optional: entity_pm03, entity_pm1, entity_pm4, entity_nox, entity_co, entity_no2, entity_o3,
#   entity_radon, entity_radon_long_term, entity_propane, entity_o2, entity_pressure, entity_noise, entity_illuminance
entity_humidity: sensor.living_room_humidity
entity_temperature: sensor.living_room_temperature
thresholds:                                       # optional: [good→moderate, moderate→poor, poor→bad]
  co2: [700, 1000, 1400]
```

## UniFi Air Quality Sensor

All UniFi devices with a drawing: [UniFi](../unifi.md).

`model: unifi_air_quality` draws the sensor (UP-AirQuality) instead of the face. Its ring takes the colour of the overall level of the card. That is the card's own scale, not the colour Ubiquiti gives the real ring.

These are animated drawings, not photos, in the only colour the products are sold in. The device never changes shape, size or place: only its lights, its moving part and the marks around it change. List the other entities of the device in `indicators`: the card finds out by itself what each one is, a click on a mark opens it, and the marks are larger when there are only a few. Home Assistant's own integration does not cover this sensor: it needs the community integration [ha-unifi-air-quality](https://github.com/mvs90/ha-unifi-air-quality) (checked against 0.6.3).

| Home Assistant | Option | What changes in the picture |
|---|---|---|
| Measurements: good, moderate, poor, bad | `entity_co2`, `entity_pm25`… | ring green, yellow, red, violet |
| Air quality index, vape index and any other measurement | `indicators` | its name with the value |
| Alarm of each measurement (12) | `indicators` | its name in a grey circle, or in a red triangle |
| Alerts of each measurement (12 switches) | `indicators` | green bell, or struck out, with its name |
| Alarm event: started, ended | `indicators` | red bell, or bell struck out, with the measurement; grey after five minutes |
| Status light | `indicators` | light on the top and lamp mark blue, or out and struck out |
| Light ring | `indicators` | ring lit, or only a thin line, and its switch |
| Touch feedback, night mode, vape detection | `indicators` | their sign over a green or grey switch |
| Ring shows: air quality, CO₂ | `indicators` | ring sign with *AQI*, or molecule with *CO₂* |
| any of them: unavailable | | grey dashed box with a cross; the device itself turns dark when its main entity is unavailable |
| any of them: unknown | | yellow dotted box with a question mark |

```yaml
type: custom:appliance-air-quality-card
model: unifi_air_quality
entity_co2: sensor.classroom_co2
entity_pm25: sensor.classroom_pm25
indicators:
  - binary_sensor.classroom_vape_alarm
  - switch.classroom_night_mode
```

Options: `model`, `indicators`, `name`, `thresholds`, `labels`, `illustration_size`, `transparent`, `tap_action` / `hold_action`, `language`, `show_status`, `show_sparklines`, `show_chart`, `animations`.

[← All cards](../../README.md#the-cards)

[Exact Airthings connected radon and air quality monitors](airthings.md) use the existing card with explicitly mapped native measurements, a neutral data-availability cue and fixed front finishes.

### AirGradient connected monitors

<p align="center"><img src="../roadmap-airgradient-motion.gif" width="600" alt="AirGradient ONE, Open Air and Go with an animated Home Assistant data-availability cue"></p>

The following manual model options use original front-view illustrations and the native [AirGradient integration](https://www.home-assistant.io/integrations/airgradient/). The visible hardware display and indicator lights remain neutral: the moving line below the device is a **card-only data availability cue**, not the physical LED, power, measured air safety, occupancy or charging status. The badge counts valid mapped measurements; individual tiles retain the existing configurable air-quality thresholds. The artwork and cue are compatible with reduced motion and the card's animation toggle.

| Model option | Device and physical finish |
| --- | --- |
| `airgradient_one_i9psl_de` | ONE I-9PSL-DE, display-equipped white case |
| `airgradient_open_air_o1pst` | Open Air O-1PST, white cover and blue base |
| `airgradient_open_air_o1ppt` | Open Air O-1PPT, same external case, two PM modules instead of CO₂ |
| `airgradient_go_p1psg` | Go P-1PSG, translucent upper shell and blue base as in the specification |

Select the appropriate physical model manually and map only sensors actually created by your integration. Do not map raw gas ticks, raw PM25, particle counts or unrelated sensors. CO₂ is ppm; PM1/2.5/10 are µg/m³; TVOC and NOx are unitless **indexes** (not concentrations); humidity is percent; temperature is °C/°F. The O-1PPT configuration does not expose CO₂. Open Air's reported temperature/humidity can differ from ambient conditions; Go likewise has internal heat limitations. No measurements are synthesized, and no control is added. AirGradient's native particle-count entity uses particles/dL and is intentionally excluded from the generic PM0.3 thresholds; Go battery, pressure and GPS are not represented in this card. Exact physical device testing is not claimed.

```yaml
type: custom:appliance-air-quality-card
model: airgradient_one_i9psl_de
entity_co2: sensor.my_airgradient_carbon_dioxide
entity_pm1: sensor.my_airgradient_pm1
entity_pm25: sensor.my_airgradient_pm25
entity_pm10: sensor.my_airgradient_pm10
entity_voc: sensor.my_airgradient_voc_index
entity_nox: sensor.my_airgradient_nox_index
entity_temperature: sensor.my_airgradient_temperature
entity_humidity: sensor.my_airgradient_humidity
```

Replace the example entity IDs with your actual entities. Missing, unknown, incompatible units or invalid values remain unavailable. Additional source-backed models are held until their physical finish and actual HA entity support can be verified. See the [OEM model list](https://www.airgradient.com/documentation/kb/kb-diy-airgradient-models/), [ONE specification](https://www.airgradient.com/documents/spec-sheets/Spec_Sheet_AirGradient_ONE_I-9PSL.pdf), [Open Air specification](https://www.airgradient.com/documents/spec-sheets/Spec_Sheet_AirGradient_Open_Air_O-1PST.pdf), [OEM comparison of both Open Air configurations](https://www.airgradient.com/blog/airgradient-vs-purple-air/), and [Go specification](https://www.airgradient.com/documents/manuals/Spec_Sheet_AirGradient_Go.pdf). These are references only; no OEM artwork is embedded.

### Awair and uHoo connected monitors

<p align="center"><img src="../roadmap-awair-uhoo-motion.gif" width="600" alt="Awair and uHoo monitors with a separate animated Home Assistant data cue"></p>

Select one of these original front illustrations and manually map actual native sensor entities. The moving line below the device shows card data availability and is not the physical LED, screen, connectivity, occupancy, alarm or safety state. The badge counts valid mapped sensor readings; the tiles use the existing configurable thresholds. Reduced-motion preferences and the animations switch stop movement.

| Model option | Physical finish and compatibility |
| --- | --- |
| `awair_2nd_edition` | Awair 2nd Edition (Rev2), North American walnut with white front. Existing, correctly configured native Local API installations only; OEM says firmware updating and re-onboarding after resetting are no longer available. |
| `awair_element` | Awair Element, white plastic case; native Awair Local API. |
| `uhoo_smart_air_monitor` | uHoo Smart Air Monitor, white; native uHoo cloud integration, Premium API access needed. |
| `uhoo_caeli` | uHoo Caeli, white front/grey back; native uHoo cloud integration, Stacked or Command membership and API access needed. |

Awair V1 (1st Edition), Baby, Glow and Glow C are **not** included: Awair ended integrations/cloud access and their models never supported the Local API. Do not reset legacy hardware. Select the exact artwork manually: uHoo integration may label different physical monitors with a common model designation. No actual hardware or subscription testing is claimed.

Supported measured entities from [Awair](https://www.home-assistant.io/integrations/awair/) and [uHoo](https://www.home-assistant.io/integrations/uhoo/): CO₂ (ppm), PM2.5 (µg/m³), VOC (ppb), temperature (°C/°F), humidity (%), plus uHoo CO (ppm), NO₂ and ozone (ppb), pressure (hPa or supported converted pressure units). NO₂ and ozone are actual concentration values, not a NOx index; the existing card converts its default mass-density thresholds to ppb. Invalid units, unparseable or missing states display unavailable rather than being invented. Awair scores, uHoo health indices, legacy dust aliases, dew point, diagnostics, physical LEDs and fan motion are not represented. The card is not a safety monitor.

```yaml
type: custom:appliance-air-quality-card
model: uhoo_caeli
entity_co2: sensor.my_uhoo_carbon_dioxide
entity_pm25: sensor.my_uhoo_pm25
entity_voc: sensor.my_uhoo_volatile_organic_compounds
entity_temperature: sensor.my_uhoo_temperature
entity_humidity: sensor.my_uhoo_humidity
entity_co: sensor.my_uhoo_carbon_monoxide
entity_no2: sensor.my_uhoo_nitrogen_dioxide
entity_o3: sensor.my_uhoo_ozone
entity_pressure: sensor.my_uhoo_pressure
```

Replace example IDs with your own reported entities. For Awair, choose the Awair model and map the applicable five sensors only. See OEM [Awair model comparison](https://support.getawair.com/hc/en-us/articles/360039240233-Awair-Element-vs-Awair-2nd-Edition), [legacy model status](https://support.getawair.com/hc/en-us/articles/9948422782999-How-to-identify-device-models-and-features-that-will-close-by-Nov-30-2022), [Awair Element](https://www.getawair.com/products/element), [uHoo Smart Air Monitor specification](https://getuhoo.com/wp-content/themes/new-woocommerce-theme/assets/pdf/uHoo_SAM_Tech_Specs.pdf) and [Caeli manual](https://getuhoo.com/wp-content/themes/new-woocommerce-theme/assets/pdf/uHoo_Caeli_User_Manual.pdf). No OEM images are embedded.

## Qingping native air and atmospheric sensor fronts

See the combined category gallery below for the actual Qingping card states.

| Model key | Exact device | Real entity types supported by this model |
|---|---|---|
| `qingping_air_monitor_lite_cgdn1_white` | [Air Monitor Lite CGDN1](https://shop.qingping.co/products/qingping-air-monitor-lite), white with black OLED face, 63.6 × 54.6 mm front | CO₂ ppm, PM2.5/PM10 µg/m³, temperature, humidity, battery |
| `qingping_co2_temp_rh_cgp22c_white` | [CO₂ Temp & RH Monitor CGP22C](https://shop.qingping.co/products/qingping-co2-temp-rh-monitor), white 77 × 77 mm, 61 × 49 mm display | CO₂ ppm, temperature, humidity, battery |
| `qingping_baro_pro_s_cgp23w_white` | [Temp & RH Barometer Pro S CGP23W](https://qingping.cleargrass.com/en-US/temp-rh-monitor-pro-s/specifications/), white 77.2 × 77.2 mm, 61.21 × 48.72 mm display | Temperature, humidity, atmospheric pressure, battery |

The [native Home Assistant Qingping integration](https://www.home-assistant.io/integrations/qingping/) is passive read-only, and its [pinned Qingping BLE 1.3.1 parser](https://github.com/Bluetooth-Devices/qingping-ble/blob/v1.3.1/src/qingping_ble/parser.py) recognizes all three. The exact CGP23W Barometer Pro S pressure path is independently covered by the library's two [real CGP23W advertisement tests](https://github.com/Bluetooth-Devices/qingping-ble/blob/v1.3.1/tests/test_parser.py), including pressure in mbar (1009.8 and 965.9 in the fixtures), despite the official integration's shorter model summary only naming CGP1W for pressure. This model represents the verified Barometer Pro S, not a similar non-barometer Pro S or other radio variant. CGP22C has genuine CO₂ TLV readings; no PM/VOC/pressure is invented, and CGP23W has no inferred CO₂. A reported zero for PM2.5/PM10 is displayed as zero; missing PM/CO₂ remain distinctly unknown.

```yaml
type: custom:appliance-air-quality-card
model: qingping_air_monitor_lite_cgdn1_white
entity_co2: sensor.air_monitor_carbon_dioxide
entity_pm25: sensor.air_monitor_pm25
entity_pm10: sensor.air_monitor_pm10
entity_temperature: sensor.air_monitor_temperature
entity_humidity: sensor.air_monitor_humidity
entity_battery: sensor.air_monitor_battery
```

For CGP22C omit both PM fields. For exact CGP23W use `entity_pressure` instead of `entity_co2` and omit both PM fields. Pressure tiles retain the actual HA displayed unit (including hPa/mbar/kPa); the Barometer's small front reading converts that same value to kPa to fit the documented display layout. No guessed CO₂ level. Choose one exact device or manually override the real entities with appropriate sensor units. The stationary original screen illustrates a fixed front dashboard view of known measurements, not the current physical page, setting, light or alarm state. A symbolic update bar fades when a reported environmental reading changes, and an external battery symbol pulses only for a valid reading below `battery_low` (default 20). Reduced motion or `animations: false` stops these animations; unknown/dropped readings do not animate. No VOC/changing alarm colour, fan, controls, charging or occupancy inference; charts/extra controls and generated aggregate air-quality face are absent from these exact read-only variants. Click a tile to open the relevant HA entity details.

Battery/USB-powered Wi-Fi devices may only broadcast periodically and HA can retain the last value (especially on battery). The integration can represent externally powered status as 100% battery; this card shows the reported number, not proof of charging or autonomy. No live hardware or firmware changes were made. Focused tests and actual normal/compact/reduced-motion renders use real model-specific entity-shaped mock readings. Existing generic and UniFi variants remain unchanged.

Other exact Qingping variants (e.g. CGP1W, CGF1W and clock-first products) and other Xiaomi climate/clock devices are intentionally deferred until their separate hardware geometry, variant identity and telemetry are checked. This is a bounded verified batch rather than a claim of every worldwide Xiaomi/Qingping model.

[← All cards](../../README.md#the-cards)

## INKBIRD IAM-T1 and IAM-T2

Select inkbird_iam_t1 or inkbird_iam_t2 and explicitly map native Home Assistant CO₂, temperature, humidity and (IAM-T1 only) pressure. [HA INKBIRD integration](https://www.home-assistant.io/integrations/inkbird/). White/grey IAM-T1 and white IAM-T2 are genuine front views; no guessed alarm or controls. Model-specific readings display actual values, and a finite readout cue marks changed measured values. The IAM-T2 non-Bluetooth lookalike is excluded; its native battery encoding is not confirmed. IAM-T1 may require a refresh. [IAM-T1 OEM](https://uk.inkbird.com/products/smart-indoor-air-quality-monitor-iam-t1) and [IAM-T2 Bluetooth OEM](https://uk.inkbird.com/products/bluetooth-3-in-1-indoor-air-quality-monitor-iam-t2), [Core sensor descriptions](https://github.com/home-assistant/core/blob/dev/homeassistant/components/inkbird/sensor.py), [native parser](https://github.com/Bluetooth-Devices/inkbird-ble/blob/main/src/inkbird_ble/parser.py). The full multi-category manufacturer ledger remains in the independent original branch.

## Combined category gallery

![Actual combined air-quality card front gallery and measured-state cue](../air-quality-native-category.gif)

One category, 24 exact new model/finish choices across Airthings (11), AirGradient (4), Awair/uHoo (4), INKBIRD (2) and Qingping (3); the old generic and UniFi model remain available. Select an exact model and map one device or its explicitly chosen native sensors. Manual mappings override discovery; multiple selected devices are never silently combined. Readout badges, threshold bands and symbolic cues are dashboard information only, not physical alarms or a safety assessment. Airthings/AirGradient/Awair/uHoo retain the existing configurable per-metric threshold bands and recorder charts, while INKBIRD and Qingping retain their measured-value-only layouts. No new device controls, alert services, physical alarm light, inferred occupancy or safety clearance. Fixture tests exercise actual integration-shaped states, not physical hardware. Room climate and BBQ model choices are retained in their independent source branches for the corresponding separate category PRs; the shared INKBIRD helper is reusable but only IAM-T1/T2 are exposed by this card.


### SONOFF environmental monitors

Select the model and explicitly map each reading from its own device. Device suggestions should be checked when several devices are selected. Front is the default, with `view: side` as an option. Sensor-only housings show values on the tiles. LCD and e-ink drawings show the mapped Home Assistant values, which can differ from firmware rounding and refresh times. No battery, time, wireless, forecast or comfort icon is inferred. Unknown readings clear independently. Charts and sparklines default off for these profiles.

```yaml
type: custom:appliance-air-quality-card
model: snzb_02d
entity_temperature: sensor.study_temperature
entity_humidity: sensor.study_humidity
```

Use °C or °F, percent relative humidity, pressure in Pa, hPa, kPa, mbar or inHg, CO₂ in ppm and particulate mass in µg/m³. The probe model takes only temperature. SAWF-07P prioritizes PM2.5 and can display PM10 when explicitly reported. Check actual Matter endpoints and installed Zigbee converter support before mapping.

| Model | Key | Metrics |
|---|---|---|
| [SNZB-02UL](https://sonoff.tech/products/sonoff-airguard-series-e-ink-zigbee-temperature-humidity-sensor-snzb-02ul) | `snzb_02ul` | temperature, humidity |
| [SNZB-02M](https://sonoff.tech/products/sonoff-airguard-th-pressure-zigbee-temperature-humidity-air-pressure-sensor-snzb-02m) | `snzb_02m` | temperature, humidity, pressure |
| [SNZB-02B](https://sonoff.tech/products/sonoff-airguard-th-lite-zigbee-temperature-humidity-sensor-snzb-02b) | `snzb_02b` | temperature, humidity |
| [SNZB-02DR2](https://sonoff.tech/products/sonoff-airguard-th-3-6-lcd-zigbee-temperature-and-humidity-sensor-snzb-02dr2) | `snzb_02dr2` | temperature, humidity |
| [SNZB-02LD](https://sonoff.tech/products/sonoff-snzb-02ld-ip65-zigbee-lcd-smart-thermometer-probe-version) | `snzb_02ld` | temperature |
| [SNZB-02P](https://sonoff.tech/products/sonoff-zigbee-temperature-and-humidity-sensor-snzb-02p) | `snzb_02p` | temperature, humidity |
| [SNZB-02D](https://sonoff.tech/products/sonoff-snzb-02d-zigbee-lcd-smart-temperature-humidity-sensor) | `snzb_02d` | temperature, humidity |
| [SNZB-02WD](https://sonoff.tech/products/snzb-02wd-ip65-zigbee-lcd-smart-temperature-humidity-sensor) | `snzb_02wd` | temperature, humidity |
| [SAWF-07P](https://sonoff.tech/products/sonoff-airguard-pm2-5-pm10-matter-over-wi-fi-air-quality-monitor-sawf-07p) | `sawf_07p` | temperature, humidity, pm25, pm10 |
| [SAWF-08P](https://sonoff.tech/products/sonoff-airguard-co2-matter-over-wi-fi-air-quality-monitor-sawf-08p) | `sawf_08p` | temperature, humidity, co2 |

[SONOFF SNZB-02D reported temperature and humidity](../snzb-02d.gif) — simulated Home Assistant states, including loss of data and recovery.

## Consolidated exact air-quality category (34 profiles)

The 24 previously verified native Airthings, AirGradient, Awair/uHoo, INKBIRD and Qingping fronts are retained byte-for-byte in their source geometry and model registries. Ten SONOFF AirGuard/environment models add their genuine model-specific screen/no-screen fronts and optional side views. The original generic and UniFi model remain available (36 total picker choices). Explicit mapped sensor values and valid units only; invalid or assumed measurements are not treated as actual values. The named model filters unsupported sensors, prevents multi-device automatic mixing and exposes no new commands. The shared INKBIRD front stays block-level auto-height at narrow card widths; neither hardware art nor original actual-measurement semantics changed.

![Actual consolidated air-quality data cues and SONOFF state transitions](../air-quality-sonoff-consolidated.gif)

Original Qingping evidence: [native sensor GIF](../xiaomi-qingping-native.gif). Original Airthings and prior category gallery remain above. Source scope: exact existing category stage eaca8aa2a9bb87593a4aabba38fd194cb587f6cf, SONOFF #1182 exact donor 9d6b3c7dfdd44cef079c22e00fbee525265a5dec (air-quality only). Other SONOFF/INKBIRD categories remain separate. Actual browser fixture, not live hardware: 34 native models/476 actual observations across 329 and 160px auto-height, reduced motion, measured changes, partial/unavailable/unknown and wrong units; 30 distinct actual GIF frames; zero page errors. All 20 locales and Portuguese pass.
