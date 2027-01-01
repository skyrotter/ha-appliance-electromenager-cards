# DiniTech NRGkick Gen2: verified charging-unit front views

Five current manufacturer configurations share the white controller housing, black grip strips, blue cable and 216 × 90 × 64 mm enclosure. The 16A and 32A devices have different printed amperage scales; the SIM module is internal, so the matching front intentionally remains identical. The native card shows only short, fixed cable stubs, not a route or connector position. Neither the physical amperage LEDs nor touch surfaces are activated by the drawing.

| Model / verified factory configuration | Card model | Evidence |
|---|---|---|
| Gen2 NRGkick 16A (11 kW), Wi-Fi/BLE | `nrgkick_gen2_16a` | [OEM model](https://nrgkick.com/en/products/nrgkick/16a/), [shop](https://nrgkick.com/en/shop/charging-units/16a/) |
| Gen2 NRGkick 16A (11 kW), optional GSM/GPS/SIM | `nrgkick_gen2_16a_sim` | [OEM 16A options](https://nrgkick.com/en/products/nrgkick/16a/), [official HA supported SIM models](https://www.home-assistant.io/integrations/nrgkick/) |
| Gen2 NRGkick 32A (22 kW), Wi-Fi/BLE | `nrgkick_gen2_32a` | [OEM model](https://nrgkick.com/en/products/nrgkick/32a/), [shop](https://nrgkick.com/en/shop/charging-units/32a/) |
| Gen2 NRGkick 32A (22 kW), optional GSM/GPS/SIM | `nrgkick_gen2_32a_sim` | [OEM 32A options](https://nrgkick.com/en/products/nrgkick/32a/), [official HA supported SIM models](https://www.home-assistant.io/integrations/nrgkick/) |
| Gen2 NRGkick 16A Light, **only with the smart/local API software upgrade already enabled** | `nrgkick_gen2_16a_light_upgraded` | [OEM comparison table, Local API requires software upgrade](https://nrgkick.com/en/products/nrgkick/16a-light/) |

[OEM technical datasheet](https://nrgkick.com/wp-content/uploads/Data-sheet-NRGkick-16A-32A-V2.pdf) · [OEM operating manual](https://nrgkick.com/wp-content/uploads/Bedienungsanleitung-DE-EN-FR-NL-TR.pdf) · [UK smart attachment set](https://nrgkick.com/en/shop/smart-attachment/set-standard-uk/) · [FIX Select set](https://nrgkick.com/en/shop/fix/select/).

The OEM offers 5, 7.5 and 10 m cable lengths and region-specific attachments. These are fixed hardware configuration options, not alternate front colours; none is depicted or inferred from charging status. FIX Select contains the same 32A unit; sets and connector accessories do not produce extra charger models. The first-generation NRGkick Classic / old external Connect hardware, base 16A Light with no Wi-Fi/API, and unverified firmware/finishes are held. An upgraded Light is conditional on an actual compatible API and existing reported entities. No module, firmware, feature purchases or live charger configuration changes are implied.

## Actual Home Assistant entity mapping

[Home Assistant NRGkick integration](https://www.home-assistant.io/integrations/nrgkick/) supports Gen2, including 16A, 32A and SIM models, with **SmartModule firmware 4.0.0.0 or newer** and local REST JSON API enabled. [Core sensor source](https://github.com/home-assistant/core/blob/dev/homeassistant/components/nrgkick/sensor.py) and [enum translations](https://github.com/home-assistant/core/blob/dev/homeassistant/components/nrgkick/strings.json) establish the actual sensor fields. [OEM API information](https://nrgkick.com/en/products/nrgkick/api/) confirms individual local telemetry.

```yaml
type: custom:appliance-ev-charger-card
charger_model: nrgkick_gen2_32a
entity_nr_status: sensor.nrgkick_status
entity_power: sensor.nrgkick_total_active_power
entity_session_energy: sensor.nrgkick_charged_energy
entity_nr_current_l1: sensor.nrgkick_l1_current
entity_nr_current_l2: sensor.nrgkick_l2_current
entity_nr_current_l3: sensor.nrgkick_l3_current
```

Entity names are examples only. Bind individual-device reported status (exact enum `charging`, `connected`, `standby`, `wakeup`, `error`), total active power W/kW, charged energy Wh/kWh for the current session, and measured current A/mA of each actual phase. The Core `charging_current` sensor is **offered charging current**, not measurement; maximum, rated, available, connector current or user setpoints must not be substituted. Phases are never summed or invented. A connected state is reported as connected, not an inferred car/cable position. An explicit charging state pulses the exterior **card** indicator when mapped individual active power is positive. If power is intentionally unmapped, at least one mapped measured phase must be positive (or the explicit charging state alone if no measurement is mapped). Missing/invalid/unavailable measured values stay blank, and standby/wakeup/error/unknown/unavailable states never show a charging pulse. No error code is inferred, no physical LED illuminated, no extra generic control, action, live command, GPS or vehicle state is executed or derived.

## Actual preview

![NRGkick front views, actual card preview](nrgkick-native-preview.gif)

Genuine 25 fps capture of the real browser-rendered cards with simulated HA inputs: charging, connected, standby and unavailable. All five options verified separately in normal, compact and reduced-motion layouts. Physical devices have not been tested.
