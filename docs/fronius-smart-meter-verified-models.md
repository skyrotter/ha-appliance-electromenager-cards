# Fronius Smart Meter: verified individual-device fronts

Five white DIN-rail devices with the exact printed model families and face types. The three TS models have the black face and touch-display style; the original 63A-1 has a compact single-phase legacy face and selector, the original 63A-3 has a four-module face with two keys. The TS100A-1 is two DIN modules (35.8 × 91.5 mm); TS65A-3 and TS5kA-3 are three modules. The original 63A families have their documented two-/four-module fronts. The LCD is drawn as an unasserted dark display, without fabricated readings or physical animations. There are no other factory colours verified.

| Verified exact model | Card model | Individual model/integration evidence | OEM hardware reference |
|---|---|---|---|
| Smart Meter TS 65A-3 | `fronius_meter_ts_65a_3` | [Core GEN24 fixture: own model and serial, bidirectional counters and phase readings](https://github.com/home-assistant/core/blob/dev/tests/components/fronius/fixtures/gen24/GetMeterRealtimeData.json) and [GEN24 storage fixture](https://github.com/home-assistant/core/blob/dev/tests/components/fronius/fixtures/gen24_storage/GetMeterRealtimeData.json) | [OEM TS65A-3](https://www.fronius.com/en/help-center/solar-energy/products/monitoring-control/solutions/smart-meter/fronius-smart-meter-ts-65a-3) |
| Smart Meter 63A-3 (original) | `fronius_meter_63a_3` | [Core Symo fixture: model Smart Meter 63A, three measured phases](https://github.com/home-assistant/core/blob/dev/tests/components/fronius/fixtures/symo/GetMeterRealtimeData.json) | [OEM 63A-3](https://www.fronius.com/en/help-center/solar-energy/products/monitoring-control/solutions/smart-meter/fronius-smart-meter-63a-3) |
| Smart Meter 63A-1 (original) | `fronius_meter_63a_1` | [HA owner confirms exact model, reported consumption-path location and values](https://community.home-assistant.io/t/fronius-power-meter-and-inverter-help-with-configuration/327290/91) | [OEM 63A-1](https://www.fronius.com/en/help-center/solar-energy/products/monitoring-control/solutions/smart-meter/fronius-smart-meter-63a-1) |
| Smart Meter TS 100A-1 | `fronius_meter_ts_100a_1` | [HA Core issue #103348 owner identifies exact meter and reports resolution](https://github.com/home-assistant/core/issues/103348) | [OEM TS100A-1](https://www.fronius.com/en-gb/uk/solar-energy/installers-partners/technical-data/all-products/system-monitoring/hardware/fronius-smart-meter/fronius-smart-meter-ts-100a-1) |
| Smart Meter TS 5kA-3 | `fronius_meter_ts_5ka_3` | [OpenEMS owner confirms exact meter and real Solar API meter endpoint with signed PowerReal_P_Sum](https://community.openems.io/t/fronius-symo-liefert-keine-daten/2356/9) | [Fronius manufacturer UK datasheet, distributed by Midsummer](https://midsummerwholesale.co.uk/pdfs/se-ds-fronius-smartmeter-en-uk-uk.pdf#page=3) |

Other named Smart Meter IP, WR, 50kA-3 and S0 variants are held pending exact matching model-level telemetry evidence, as are external/integrated Datamanager/Datalogger hardware illustrations (the inverter API endpoint is not proof of separate physical Datamanager telemetry). These cards do not overlap the Fronius inverter illustration range.

## Actual Home Assistant meter data

[Official Fronius integration](https://www.home-assistant.io/integrations/fronius/) · [Core meter sensor source and individual meter device identity](https://github.com/home-assistant/core/blob/dev/homeassistant/components/fronius/sensor.py). Home Assistant attaches each supported meter's observations to its **own serial-numbered meter device**. Map those entities explicitly, not sensors from the inverter, an entire site's energy flow, aggregate solar production, battery, or a similarly named meter on another branch. Native `power_real` is signed W; `energy_real_consumed` and `energy_real_produced` are meter-specific Wh counters. Labels deliberately say consumed/produced rather than grid import/export, because a meter can be installed on a feed-in, consumption or other branch. Exact installation position is not inferred. Measured `power_real_phase_1/2/3`, `voltage_ac_phase_1/2/3`, `current_ac_phase_1/2/3` may be disabled by default and are optional.

```yaml
type: custom:appliance-electric-meter-card
model: fronius_meter_ts_65a_3
entity_power: sensor.smart_meter_power_real
entity_index: sensor.smart_meter_energy_real_consumed
entity_export: sensor.smart_meter_energy_real_produced
entity_power_l1: sensor.smart_meter_power_real_phase_1
entity_current_l1: sensor.smart_meter_current_ac_phase_1
entity_voltage_l1: sensor.smart_meter_voltage_ac_phase_1
# Optionally map actual phases 2 and 3 on three-phase fixtures.
```

Names are examples, select the actual meter entities. Single-phase models only show phase 1 if explicitly mapped. The external card marker (not a hardware LED) pulses amber for positive and blue for negative measured active power; it remains static for zero, invalid, missing or unavailable input, with actual signed numeric power reported. No direction toward grid, home, battery or PV is claimed by the marker. No power is inferred from the energy counters, summed phases, apparent power, cost, limit or site measurements. No commands, extra controls, simulated front-screen page or relay/actuation is provided. Missing invalid units display a dash, not zero. Existing disc and P1 meter options are unchanged.

## Actual preview

![Fronius meter real card preview](fronius-smart-meter-native-preview.gif)

Actual simulated Home Assistant card renders at 25 fps: positive/negative reported meter power, zero and unavailable. All five variants verified in normal, compact and reduced-motion layouts; not tested on live meter hardware.

## Controls candidate

Use `compact: true` for a smaller front. The marker respects reduced motion and `animations: false`. Restored or stale observations and explicit `last_reported` timestamps older than five minutes are suppressed on refresh. The card checks every 20 seconds. Without a report timestamp, unchanged values alone cannot establish age. Where registry device IDs exist, the first identified mapping (power, then counters, then phases) anchors the device. Conflicting IDs are suppressed. Select the correct sensor and phase manually even when registry data is present.

Local Chromium checks used the built entry point. All five fronts passed at 160px with reduced motion. Separate replays of the linked Core GEN24 and Symo fixtures checked all 12 displayed fields per device, including 653.1 W and 5,592.57 W meter totals, their separate Wh counters, and individual phase W, V and A. The four sequential browser shards passed 9,027, 17,156, 5,359 and 16,380 assertions. No live installation was used.
