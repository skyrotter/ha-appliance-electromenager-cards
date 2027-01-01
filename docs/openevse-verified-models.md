# OpenEVSE Advanced Series front views

These four choices depict only known OpenEVSE manufactured clear polycarbonate enclosures, with teal patterned front and original screen geometry. The 48A separate J1772 and NACS labels intentionally share the same cabinet silhouette; their cable standards are not visible from this front. The standard kit choice must be built in the matching OEM case with the 3.5-inch screen. A custom-built station using the same controller, but a different housing, does not match these illustrations.

| Exact verified marketed option | Card model | Evidence |
|---|---|---|
| Advanced Series 48A Level 2 SAE J1772 assembled / matching kit bundle | `openevse_advanced_48a_j1772` | [Assembled station](https://store.openevse.com/products/advanced-station), [bundle and front](https://store.openevse.com/products/advanced-bundle) |
| Advanced Series 48A Level 2 NACS assembled / matching kit bundle | `openevse_advanced_48a_nacs` | [Assembled station](https://store.openevse.com/products/advanced-series-48a-level-2-nacs-assembled), [bundle and front](https://store.openevse.com/products/advanced-series-48a-level-2-nacs-kit-bundle) |
| Advanced Series kit with OEM 3.5-inch screen / clear teal enclosure (including suitable Type 2 builds) | `openevse_advanced_kit_35` | [OEM kit and connector compatibility](https://store.openevse.com/products/advanced-kit), [8 × 5 × 3 inch standard enclosure](https://store.openevse.com/collections/accessories/products/custom-enclosure-poly-carbonate-standard), [2024 display revision](https://store.openevse.com/blogs/news/openevse-releases-new-3-5-lcd-display-with-wifi) |
| Advanced 40A original-format LCD manufacturer station, only with compatible modern local Wi-Fi firmware | `openevse_advanced_40a_legacy` | [OEM station page](https://www.openevse.com/stations.html), [supplier-listed original front](https://www.energy-xprt.com/products/openevse-model-advanced-series-charging-stations-48a-40a-indoor-outdoor-939748) |

The OEM does not list additional factory face colours for these verified choices. The assembled 48A J1772/NACS versions are North American-market products; the standard compatible kit can be used with regional connector types (OEM lists IEC Type 2, SAE J1772, NACS and GB/T). No claim of regional electrical certification, installed compatibility, or charger hardware validation is made. Unknown enclosures, kits without a Wi-Fi module, older firmware lacking the modern HTTP API, and customised display/housing variants are not represented.

## Home Assistant mapping

[Official OpenEVSE integration](https://www.home-assistant.io/integrations/openevse/) specifically identifies Advanced Series as supported with its modern local HTTP API on ESP8266/ESP32 Wi-Fi. [Core sensor source](https://github.com/home-assistant/core/blob/dev/homeassistant/components/openevse/sensor.py) defines the exact enum and measurements: `status`, `charging_power` (mW, suggested W), `charging_current` (mA, suggested A), and `usage_session` (Wh, suggested kWh). These fields are manually mapped to actual individual charger entities, never the similarly named maximum, capacity, shaper, charge rate control or whole-house values.

```yaml
type: custom:appliance-ev-charger-card
charger_model: openevse_advanced_48a_j1772
entity_oe_status: sensor.openevse_charging_status
entity_power: sensor.openevse_charging_power
entity_oe_current: sensor.openevse_charging_current
entity_session_energy: sensor.openevse_usage_this_session
```

The names above are examples only. The status enum reports `charging`, `connected`, `not_connected`, `sleeping`, `disabled` and explicit faults (`diode_check_failed`, `gfci_fault`, `gfci_self_test_failure`, `no_ground`, `over_temperature`, `stuck_relay`, `vent_required`). The outside card status indicator pulses only for explicitly reported charging with any mapped measured power/current positive and valid. Unknown, unavailable, negative, invalid units, zero measurements and fault states do not pulse. Explicit faults use a static fault indicator, with the exact reported fault code or Home Assistant's localized rendering. This is an external card indicator only, not a reproduction of the physical LCD graphics or active status colour. The physical display is illustrated unlit because its contents and screen power are not exposed. The image does not infer cable, car, flow direction, plug state or power from other sensors. Read-only path excludes extra generic controls, actions, manual overrides, vehicle features and other commands.

## Actual browser preview

![OpenEVSE actual card preview](openevse-native-preview.gif)

Real simulated HA card rendering captured at 25 fps, switching between explicit charging, connected, disconnected and unavailable reports. All four fronts are included, with separate normal, compact and reduced-motion observations. No live device validation.
