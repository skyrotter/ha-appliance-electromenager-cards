# Airthings connected radon and indoor air monitors

The exact named sensor fronts use the existing `custom:appliance-air-quality-card`. Eleven manufacturer-verified model/finish options cover the six supported local Bluetooth families, two Wave Plus marketed finishes, two regional Wave Enhance models and three View cloud monitors. The named drawings are neutral front illustrations, with fixed physical geometry and finish, not product photographs or replicas of the device's current screen. Their physical LEDs stay unlit and their display panels intentionally show no live hardware screen content: HA does not report what the physical screen/LED is showing. The separate blue sweep under the device is solely an indicator that mapped HA readings are available, not an alarm, clearance, occupancy detector, radon measurement event, or a physical light.

| Model config | Physical product, exact model or SKU | Finish and geometry | Source and HA data route |
|---|---|---|---|
| `airthings_wave_gen1` | Wave Gen 1 (2900) | White, 120 mm round front | [Original manual](https://www.airthings.com/hubfs/Website/Manuals/Wave/Wave%20Manual.pdf?hsLang=en), BLE only |
| `airthings_wave_radon` | Wave Radon Gen 2 (2950) | White, 120 mm round front | [OEM Gen2 sheet](https://www.airthings.com/hubfs/Website/Product%20Sheets/Wave/Wave-radon-product-sheet-DE.pdf?hsLang=de), BLE or cloud via actual account |
| `airthings_wave_mini` | Wave Mini (2920) | White, 80 mm rounded front | [OEM sheet](https://www.airthings.com/hubfs/Website/Product%20Sheets/Wave%20Mini/Wave%20Mini%20Product%20Sheet.pdf), BLE or cloud |
| `airthings_wave_plus_white` | Wave Plus 2930, SKU 2910 | White, 120 mm round perforated front | [OEM both finishes](https://cms.airthings.com/hubfs/Website/Product%20Sheets/Wave%20Plus%20-%20Limited/Airthings%20Wave%20Plus%20-%20Product%20Sheet%20-%20EN.pdf), BLE or cloud |
| `airthings_wave_plus_black` | Wave Plus 2930, SKU 2911 | Limited edition black, same housing as white | [OEM black edition](https://www.airthings.com/wave-plus-black), BLE or cloud |
| `airthings_wave_enhance_eu` | Wave Enhance EU 321, SKU 3210 | White, 80 mm round front | [OEM regional SKUs](https://www.airthings.com/hubfs/01_Website/Product%20Sheets/Wave%20Enhnance/Airthings%20Wave%20Enhance%20-%20Product%20Sheet%20-%20EN.pdf), BLE or cloud |
| `airthings_wave_enhance_us` | Wave Enhance NA 322, SKU 3220 | White, same physical housing | [OEM regional SKUs](https://www.airthings.com/hubfs/01_Website/Product%20Sheets/Wave%20Enhnance/Airthings%20Wave%20Enhance%20-%20Product%20Sheet%20-%20EN.pdf), BLE or cloud |
| `airthings_corentium_home2` | Corentium Home 2 model 325, SKU 3250 / 3253 region | Grey body/black display bezel, 61 × 113 mm | [OEM sheet](https://www.airthings.com/hubfs/01_Website/Product%20Sheets/CH2/Final%20-%20Corentium%20Home%202%20-%20Product%20Sheet%20-%20EN%20%282%29.pdf), BLE; cloud only if actual exposed data exists |
| `airthings_view_plus` | View Plus (2960) | White, 170 × 90 mm pill front | [OEM sheet](https://www.airthings.com/hubfs/Website/Manuals/view-plus/view-plus-product-sheet-EN.pdf?hsLang=en-us), consumer cloud only |
| `airthings_view_radon` | View Radon (2989) | White, same 170 × 90 mm pill housing | [OEM sheet](https://www.airthings.com/hubfs/Website/Product%20Sheets/view-radon/view-radon-product-sheet-EN-US.pdf?hsLang=en-us), consumer cloud only |
| `airthings_view_pollution` | View Pollution (2980) | White, same 170 × 90 mm pill housing | [OEM product and front](https://www.airthings.com/en-gb/view-pollution), consumer cloud only |

The [official HA Airthings BLE integration](https://www.home-assistant.io/integrations/airthings_ble/) and [pinned airthings-ble 1.3.1 device list](https://github.com/Airthings/airthings-ble/blob/1.3.1/airthings_ble/device_type.py) identify six local supported families plus regional Enhance IDs. BLE requires a supported device in range, configured for Bluetooth; SmartLink devices cannot simultaneously be presumed to provide continuous BLE sensor updates. The original 2900 Wave does not join SmartLink. The View models use BLE for onboarding/configuration only and cannot fetch sensor values through that BLE integration. The [official consumer cloud integration](https://www.home-assistant.io/integrations/airthings) retrieves actual available sensors via the [consumer API](https://help.airthings.com/en/articles/4510990-integrations-airthings-api); no fixed device-type filter is used. HA Core 2026.12.4 provides exact [View Plus](https://github.com/home-assistant/core/blob/2026.12.4/tests/components/airthings/fixtures/device_view_plus.json), [Wave Enhance](https://github.com/home-assistant/core/blob/2026.12.4/tests/components/airthings/fixtures/device_wave_enhance.json), and [Wave Plus](https://github.com/home-assistant/core/blob/2026.12.4/tests/components/airthings/fixtures/device_wave_plus.json) test fixtures. View Radon and Pollution cloud compatibility is based on their exact OEM cloud-capable specs and HA's actual supported API sensor types, not a physical pairing or per-model Core fixture. All sensor availability depends on the connected hardware, firmware and account.

## Actual reported data

Manually map each available native measurement of the named model. This model-specific path ignores generic automatic or unsupported sensor mappings, enforces the actual sensor domain, expected device class where provided, strict numeric state and supported unit, and rejects unavailable/unknown/invalid values. Negative concentrations and humidity outside 0–100% are invalid; zero is a real value. The badge shows the count of valid/selected measurements; missing readings are not healthy air. Per-tile colours reuse the existing card's threshold scale and conversions including Bq/m³ ↔ pCi/L and VOC units, which can be overridden with existing `thresholds`; these are dashboard bands, not the manufacturer's physical ring or a safety determination. No notifications or service actions are added.

- Wave Gen 1 / Radon: radon 1-day and long-term, temperature, humidity where reported.
- Wave Mini: VOC, temperature, humidity.
- Wave Plus: radon 1-day and long-term, CO₂, VOC, temperature, humidity, pressure.
- Wave Enhance: CO₂, VOC, temperature, humidity, pressure, ambient sound pressure (dB(A)) and illuminance in actual lux where available. Older relative-light percentage outputs are not mislabelled lux.
- Corentium Home 2: radon 1-day, optionally actual one-year average mapped to the existing long-term slot with explicit label, temperature, humidity. Map the actual 7-day/30-day averages separately using generic extra tiles where the entity exists; not a reconstruction or substituted average.
- View Plus: actual short-term radon, CO₂, VOC, PM1/PM2.5, temperature, humidity and pressure. View Radon: short-term radon, temperature, humidity. View Pollution: PM2.5, temperature, humidity; PM1 held pending exact model-specific confirmation.

Actual battery/enum radon levels, additional historical averages, connectivity mode or mold-risk data may be deliberately mapped as ordinary `extra_tiles` if the real entity exists. This drawing never invents a battery percentage, radon alarm, occupancy, mold presence, emitted sensor level or LED colour. In particular, Wave Gen 1 has no native app battery percentage and consumer View models do not report business-only noise. Radon startup or cloud syncing can leave actual readings unavailable; appearance never treats absence as zero.

```yaml
type: custom:appliance-air-quality-card
model: airthings_wave_plus_white
entity_radon: sensor.example_radon_1_day_average
entity_radon_long_term: sensor.example_radon_long_term_average
entity_co2: sensor.example_carbon_dioxide
entity_voc: sensor.example_volatile_organic_compounds
entity_temperature: sensor.example_temperature
entity_humidity: sensor.example_humidity
entity_pressure: sensor.example_pressure
```

Excluded: non-connected original Corentium Home, professional/business-only devices, Hub without sensor data, Renew purifier (different category), undocumented regional models and additional colours not confirmed by exact OEM evidence. No physical device or live HA installation was accessed.

Radon readings in pCi/L preserve up to two decimal places in the named model tiles and chart, while Bq/m³ retains the existing integer presentation. A real zero is displayed as zero. Lux is neutral unless a threshold is explicitly configured.

## Actual browser previews

The following real built-card browser captures display actual UI behaviour with simulated mapped HA sensor values, without hardware pairing. Frames dwell 750 ms per scene to illustrate complete, higher reported, partial, unavailable, invalid/unknown and reduced-motion states.

| Exact model groups | Regular 329 px | Compact 160 px |
|---|---|---|
| Wave Gen 1, Radon, Mini and Plus white | [Gallery](../roadmap-airthings-01-normal.gif) | [Gallery](../roadmap-airthings-01-split.gif) |
| Wave Plus black, Enhance EU/NA, Corentium Home 2 | [Gallery](../roadmap-airthings-02-normal.gif) | [Gallery](../roadmap-airthings-02-split.gif) |
| View Plus, View Radon, View Pollution | [Gallery](../roadmap-airthings-03-normal.gif) | [Gallery](../roadmap-airthings-03-split.gif) |

[Continuous symbolic availability cue](../roadmap-airthings-motion.gif) samples the real CSS animation at 25 fps (40 ms intervals), not a live physical device or a measurement event.
