# INKBIRD Bluetooth sensor fronts

Twelve models from the official [Home Assistant INKBIRD integration](https://www.home-assistant.io/integrations/inkbird/) are available as thirteen manual front choices (IBT-6XS black and red). These are original vector interpretations of the UK/EU product housings; the drawings are not OEM photographs and no physical testing is claimed. The retained generic room-climate, air-quality, barbecue and MEATER choices behave as before.

![Rendered actual simulated HA sensor changes](../inkbird-sensors.gif)

## Read-only data mapping

Enable Home Assistant's Bluetooth integration and the INKBIRD integration. Most models need an active BLE scanner for discovery; battery may also need active scans. The card is entirely local and does not connect to, calibrate or send commands to the sensor. Choose the exact model and manually map its own HA sensor entities. Explicit entity IDs take precedence over device lookup. Sensor units are taken from the reported entity (°C, °F, K; %; ppm; or recognized pressure units); missing, unknown, unavailable, invalid or wrong-domain values show an em dash. An unavailable channel does not imply a physically unplugged probe or an offline device.

For models with displays, the rendered digits are a symbolic dashboard snapshot, not a mirror of the physical screen, Bluetooth icon, clock, device alarm, min/max history, comfort or status LED. Display-less sensor fronts have separate dashboard readings, no invented physical display. Humidity/battery bars use only the actual reported percentage. New valid readings briefly fade in, then remain still; unreported readings remain unknown. The front body is stationary. Reduced-motion or `animations: false` disables transitions.

### Room climate: temperature and humidity (or water temperature)

```yaml
type: custom:appliance-room-climate-card
variant: inkbird_ith_13_b
entity_temperature: sensor.inkbird_temperature
entity_humidity: sensor.inkbird_humidity
entity_battery: sensor.inkbird_battery
```

IBS-P01B is a **water temperature** sensor (no humidity); use its own temperature and, if exposed, battery sensor. IBS-TH2 has also been sold temperature-only; don't map an unrelated humidity sensor. No thermostat, window state, comfort classification, inferred threshold or condensation advice is displayed in exact Inkbird mode.

### Air quality

```yaml
type: custom:appliance-air-quality-card
model: inkbird_iam_t1
entity_co2: sensor.inkbird_carbon_dioxide
entity_temperature: sensor.inkbird_temperature
entity_humidity: sensor.inkbird_humidity
entity_pressure: sensor.inkbird_pressure
```

IAM-T2 reports temperature, humidity and carbon dioxide but not pressure. Its native battery encoding is not confirmed by the integration parser, so this view does not display a battery. IAM-T1's native notifications report temperature, relative humidity, CO₂ and pressure; the Home Assistant integration notes that the unit may need refreshing. The cards do not classify air as safe or unsafe or imply physical alarm illumination. Numeric CO₂ remains a measured value, not a health determination.

### Wired barbecue thermometer

```yaml
type: custom:appliance-bbq-thermometer-card
model: inkbird_ibt_6xs_black
probes:
  - entity: sensor.inkbird_temperature_probe_1
  - entity: sensor.inkbird_temperature_probe_2
  - entity: sensor.inkbird_temperature_probe_3
  - entity: sensor.inkbird_temperature_probe_4
  - entity: sensor.inkbird_temperature_probe_5
  - entity: sensor.inkbird_temperature_probe_6
```

IBT-2X has two, IBT-4XS four and IBT-6XS six numbered probe-temperature inputs. Supply a list in physical channel order, with an empty mapping for unused slots. The single `entity` field is also accepted as probe 1. The face shows the first available mapped reading as a symbolic dashboard display; all channel readings are below the device. No probe state is inferred from another channel. No actual cooking/food/flame, heater, meat doneness, physical multiplexing, battery, target or alarm state is inferred; these models do not use the generic BBQ scene. There are no target writes or remote actions in this exact mode. Readout buttons open more-info for the mapped sensor.

## Verified front ledger

| Model / choice | Native reported fields displayed | UK/EU OEM evidence |
| --- | --- | --- |
| `inkbird_ibs_th1` — white | temperature, humidity, battery | [UK product](https://uk.inkbird.com/products/bluetooth-thermometer-ibs-th1) |
| `inkbird_ibs_th2` — white | temperature, optional humidity, battery | [UK temperature / thermo-hygrometer variants](https://uk.inkbird.com/products/ibs-th2-temp) |
| `inkbird_ibs_p01b` — white | water temperature, battery | [UK product](https://uk.inkbird.com/products/bluetooth-pool-thermometer-ibs-p01b) |
| `inkbird_ith_12s` — white | temperature, humidity, battery when available | [EU discontinued product front](https://eu.inkbird.com/products/bluetooth-smart-sensor-ith-12s), [archived OEM photo](https://cdn.shopifycdn.net/s/files/1/0067/6950/8415/files/ITH-12S.jpg?v=1651829781), [German manual page](https://www.inkbird.com/de/pages/ith-12s-manual) |
| `inkbird_ith_11_b` — white | temperature, humidity, battery | [UK product](https://uk.inkbird.com/products/bluetooth-hygrometer-thermometer-ith-11-b) |
| `inkbird_ith_13_b` — white | temperature, humidity, battery | [UK product](https://uk.inkbird.com/products/bluetooth-hygrometer-thermometer-ith-13-b) |
| `inkbird_ith_21_b` — white | temperature, humidity, battery | [UK product](https://uk.inkbird.com/products/bluetooth-hygrometer-thermometer-ith-21-b) |
| `inkbird_iam_t1` — white/grey | CO₂, temperature, humidity, pressure | [UK product](https://uk.inkbird.com/products/smart-indoor-air-quality-monitor-iam-t1) |
| `inkbird_iam_t2` — white | CO₂, temperature, humidity | [UK Bluetooth variant](https://uk.inkbird.com/products/bluetooth-3-in-1-indoor-air-quality-monitor-iam-t2) (non-Bluetooth version is excluded) |
| `inkbird_ibt_2x` — black | two mapped probe temperatures | [UK product](https://uk.inkbird.com/products/bluetooth-grill-thermometer-ibt-2x) |
| `inkbird_ibt_4xs` — black/orange | four mapped probe temperatures | [UK product](https://uk.inkbird.com/products/bluetooth-grill-thermometer-ibt-4xs) (silver/coloured probe bundles do not change the hub's front) |
| `inkbird_ibt_6xs_black`, `inkbird_ibt_6xs_red` — black, black/red | six mapped probe temperatures | [OEM black/red model selector](https://au.inkbird.com/products/bluetooth-bbq-thermometer-ibt-6xs), [UK replacement probes](https://uk.inkbird.com/products/ibt-6xs-probes), [EU catalogue with red trim](https://www.intermax.si/cache/download/5a52656c777d220618f92387/Katalog_Kamado_BONO_in_dodatki.pdf#page=29), [UK black hub model](https://kamadokings.co.uk/ibt-6xs-6-probe-digital-thermometer/) |

Native units/entities are supported by [Home Assistant Core sensor descriptions](https://github.com/home-assistant/core/blob/dev/homeassistant/components/inkbird/sensor.py) and [inkbird-ble model parser](https://github.com/Bluetooth-Devices/inkbird-ble/blob/main/src/inkbird_ble/parser.py). No use of unofficial app APIs or credentials is necessary. This bounded model range deliberately excludes lookalike Plus/Wi-Fi/non-Bluetooth models and unverified variants.
