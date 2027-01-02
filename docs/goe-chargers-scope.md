# go-e EV chargers — native telemetry front views

Use `custom:appliance-ev-charger-card`. The go-e options reuse the read-only individual-charger renderer introduced by the Easee batch, with brand-specific original vector illustrations and a go-e status decoder. This does not install or configure an integration, change charging settings, control a charger, or imply verified physical hardware.

## Verified model and appearance scope

All listed chargers are offered in 11 and 22 kW versions; the white bodies share an authentic front within each family, rather than inventing external differences from electrical rating or internal modem. Append `_11` or `_22` to each model key. The OEM product photos and published dimensions show white housings; no separately marketed other finish could be substantiated for these exact models. The original HOME body is 150 × 250 mm with rounded top corners, blue upper-right button, blue upper-left mark and centered lower black socket. Gemini is 155 × 260 mm with a pill-shaped white housing, black upper-left button and centered mark; 2.0 uses the same front. A flex model has a permanent supply lead with its red CEE plug illustrated; the stationary model shows just the cropped fixed supply lead. The drawings never alter that hardware or indicate its connection, vehicle cable, actual socket condition, or LED ring colour.

| Model key prefix | Exact verified ratings / finish | Primary OEM exterior |
|---|---|---|
| `goe_homefix` | HOMEfix hardware V3 (CM-03-), 11/22 kW, White | [OEM HOMEfix datasheet](https://go-e.com/fileadmin/Support/Anleitungen/go-e-charger-homefix-datasheet.pdf) and [HOME series flyer](https://go-e.com/fileadmin/Support/Anleitungen/go-e-charger-homefix-homeplus-flyer.pdf) |
| `goe_home_plus` | HOME+ hardware V3 (CM-03-), 11/22 kW, White | [HOME series flyer with actual HOME+ front](https://go-e.com/fileadmin/Support/Anleitungen/go-e-charger-homefix-homeplus-flyer.pdf) |
| `goe_gemini` | Gemini 11/22 kW, White | [OEM Gemini](https://go-e.com/en/products/go-e-charger-gemini), [11 kW front](https://go-e.com/fileadmin/_processed_/8/1/csm_go-e-charger-gemini-11-kw-front-view_2e0b6cd6c3.png), [22 kW front](https://go-e.com/fileadmin/_processed_/d/4/csm_go-e-charger-gemini-22-kw_front-view_1a016f5f10.png) |
| `goe_gemini_flex` | Gemini flex 11/22 kW, White | [OEM Gemini flex](https://go-e.com/en/products/go-e-charger-gemini-flex), [front](https://go-e.com/fileadmin/_processed_/4/9/csm_go-e-charger-gemini-flex-11-kw-front-view_2b9e63c44e.png), [shared Gemini/flex 2.0 manual](https://go-e.com/fileadmin/Support/Anleitungen/Englisch/go-e-charger-gemini-flex-installation-and-operating-manual.pdf) |
| `goe_gemini_2` | Gemini 2.0 11/22 kW, White | [OEM Gemini 2.0](https://go-e.com/en/products/go-e-charger-gemini-2-0), [11 kW front](https://go-e.com/fileadmin/_processed_/e/e/csm_wallbox-go-e-charger-gemini-2-0-11-kw-front-view_4d378083f9.png), [22 kW front](https://go-e.com/fileadmin/_processed_/4/7/csm_wallbox-go-e-charger-gemini-2-0-22-kw-front-view_96c097f84d.png) |
| `goe_gemini_flex_2` | Gemini flex 2.0 11/22 kW, White | [OEM Gemini flex 2.0](https://go-e.com/en/products/go-e-charger-gemini-flex-2-0), [11 kW front](https://go-e.com/fileadmin/_processed_/5/d/csm_mobile-wallbox-go-e-charger-gemini-flex-2-0-11-kw-front-view_4b715c68d4.png), [22 kW front](https://go-e.com/fileadmin/_processed_/7/2/csm_mobile-wallbox-go-e-charger-gemini-flex-2-0-22-kw-front-view_32f78d1aae.png) |

These twelve manual front choices are European-market models, not a claim of current stock or suitability for every regional installation. The manufacturer's [instructions page](https://go-e.com/en/support/instructions) explicitly documents API v2 for HOME V3 and Gemini series. HOME V1/V2 (different API), CORE/PRO and go-e Controller are held out of this bounded range. No generic accessory, RFID card, cellular SIM, enclosure colour modification or vehicle cable accessory is treated as a charger model. All art is original SVG; OEM images are references only.

## Genuine HA entity mapping

The OEM [smart-home guide](https://go-e.com/en/magazine/integrating-go-e-charger-into-smart-home) describes local HTTP API-v2 custom integration and MQTT. The [ha-goecharger-api2](https://github.com/marq24/ha-goecharger-api2/tree/e70bdc403a4785e22dda2d5a96aec88ab439c7bc) integration exposes the charger-specific `car` native state code and lookup, `nrg` indices 4–6 current per phase and index 11 total power, and `wh` energy since car connected, all in [pinned entity descriptions](https://github.com/marq24/ha-goecharger-api2/blob/e70bdc403a4785e22dda2d5a96aec88ab439c7bc/custom_components/goecharger_api2/const.py). The alternative [go-eCharger MQTT integration](https://github.com/syssi/homeassistant-goecharger-mqtt/tree/06653caa12f3b42a902beaae1a2e75a2c4429c3b) supports HOME+, HOMEfix and Gemini API v2, with the same [pinned native sensor descriptors](https://github.com/syssi/homeassistant-goecharger-mqtt/blob/06653caa12f3b42a902beaae1a2e75a2c4429c3b/custom_components/goecharger_mqtt/definitions/sensor.py). A [Gemini flex 2.0 owner using the API-v2 HA integration](https://github.com/evcc-io/evcc/discussions/34554) confirms that model integration use. No physical device was available for testing.

```yaml
type: custom:appliance-ev-charger-card
charger_model: goe_gemini_flex_2_22
entity_status: sensor.goe_123456_car_value
entity_power: sensor.goe_123456_nrg_11
entity_current_l1: sensor.goe_123456_nrg_4
entity_current_l2: sensor.goe_123456_nrg_5
entity_current_l3: sensor.goe_123456_nrg_6
entity_session_energy: sensor.goe_123456_wh
```

Replace the example entity IDs with actual entities of one charger. Map only available measured sensor entities, not the current limit, site aggregate, controller, power average, lifetime energy, grid/battery/PV attribution, or unrelated car. Power accepts W/kW, individual phase A, and the session Wh/kWh as actually reported (no guessed unit conversion). Zero is valid. Invalid values/units and missing entities remain unknown. No inferred sum of phase currents, no billing or flow geometry. Explicit internal unknown/error suppresses stale measurements.

The [pinned OEM state API description](https://github.com/goecharger/go-eCharger-API-v2/blob/1dc23f3039458d1e782b8a5460853c29828a7cf3/API_KEYS_FIRMWARE/apikeys-en.md) documents `car`: 0 unknown/error, 1 idle, 2 charging, 3 waiting for car, 4 complete, 5 error; newer firmwares add 6 initializing ([OEM 60.4](https://github.com/goecharger/go-eCharger-API-v2/blob/1dc23f3039458d1e782b8a5460853c29828a7cf3/API_KEYS_FIRMWARE/apikeys_Firmware_60.4_sorted.md)). The card accepts exact numeric states, API-v2 lookup strings and MQTT enum slugs. Actual charging alone pulses the **card signal overlay**, not the physical LED ring. Complete green and still, waiting/initializing amber and still, error red and still, idle/unknown gray and still. Reduced motion disables animation. Status text reports native state names; no cable/vehicle/charging-direction inference from power, no synthetic power/energy/current when status is absent, no remote controls. Explicit manual image override retains legacy behavior; native mode does not render arbitrary actuator controls or vehicle-scene actions.

## Staging and tests

Depends on [Easee exact fork stage aa8a3482](https://github.com/samdrake113/ha-appliance-electromenager-cards/tree/aa8a3482c1f7f989bfcdc1c0c93be8e3a3d1f26b), locally integrated with upstream `0c69b3cc2d515476c3d9c69da76bee1ee99d4ab4` (#1231) and tested as one stack. Merge the Easee prerequisite first, then integrate this incremental batch semantically with actual current upstream and run full hosted Validate. This is a fork-only staged tree, not proof of latest-main merge readiness. Focused repository EV checks include all prior Easee front/status tests and original wallbox scenes, actual Chromium normal/compact/reduced gallery, deterministic build, 20 locale files and Portuguese checks. All test entities are synthetic; no live HA or charger control.

![Actual native go-e card rendering](goe-charger-states.gif)
