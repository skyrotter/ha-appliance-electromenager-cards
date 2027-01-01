# SwitchBot native humidifier models

## Humidifier

| `style` | OEM family |
|---|---|
| `switchbot_humidifier` | Smart Humidifier, white/smoke 3.5 L ultrasonic |
| `switchbot_evaporative_standalone` | W3902300 manual-fill 4.5 L |
| `switchbot_evaporative` | W3902310 Auto-refill geometry / Japan Plus package (same visual refill-port variant; see evidence caveat below) |

```yaml
type: custom:appliance-humidifier-card
style: switchbot_evaporative_standalone
entity: humidifier.evaporative
humidity: sensor.evaporative_humidity # optional actual humidity
low_water: binary_sensor.evaporative_low_water # optional genuine report
# water_level: sensor.actual_tank_percent # only true 0–100% water measurement
```

On without reported action means powered, not necessarily humidifying. Explicit `action: humidifying` drives the ultrasonic mist or evaporative airflow, while evaporative `action: drying` drives airflow only. `action: idle` is still and not asserted to mean target reached. Off, unavailable, unknown, invalid telemetry, and disabled/reduced animation remain still. Evaporation never draws a visible mist. The Auto-refill portrait has a static inlet cover and does not infer water delivery, robot connection, or refill action. Reported evaporative drying continues to animate airflow even with a low tank; the low-water flag does not disprove drying. A low-water binary flag is qualitative, not a fabricated tank percentage; no percent is drawn without a real mapped measurement. Unknown explicit controls cannot send a command; selecting a visual variant never sends a service.

## Evidence and limitations (catalogue and integrations)

Regional storefronts show physical finishes and package differences; UPCs below identify marketed versions, not promises of an entity in every installation. Bundled hubs/extra filters do not change device artwork.

| Catalogue | Verified versions / identifiers |
|---|---|
| [Smart ultrasonic Japan](https://www.switchbot.jp/products/switchbot-smart-humidifier.js) | 850007706043JP, single appearance; multi-pack not a different artwork. |
| [Manual-fill evaporative Japan](https://www.switchbot.jp/products/switchbot-evaporative-humidifier.js) | 850046603990JP; [OEM Japan store listing](https://store.shopping.yahoo.co.jp/switchbot/w3902300/) explicitly W3902300 / JAN 850046603990. |
| [Evaporative Plus Japan](https://www.switchbot.jp/products/switchbot-evaporative-humidifier-plus.js) | 810150540482JP (barcode 810150540482); [OEM Japanese manual](https://cdn.shopify.com/s/files/1/0522/2458/9999/files/Evaporative_Humidifier_Plus-JP.pdf?v=1723189690) 380×200×402.5 mm, 4.5 L, 6.1 kg; S10/S20 refill function and side port. Japan exact W3902310 regulatory cross-reference not provided: this is a supported visual alias, not an assertion of identical firmware. |
| [Global evaporative](https://www.switch-bot.com/products/switchbot-evaporative-humidifier.js) | Auto-refill US 810150548303; EU 810150548327; UK 810150541250. [Alternate UK Auto-refill listing](https://uk.switch-bot.com/products/switchbot-evaporative-humidifier-auto-refill.js) 810150540536. 380×200×400.5 mm 4.5 L, 6.1 kg. [Refill support](https://support.switch-bot.com/hc/en-us/articles/45597760363927-What-to-Do-If-My-Floor-Cleaning-Robot-S10-Cannot-Auto-refill-My-Evaporative-Humidifier-Auto-refill). |

Official [SwitchBot API model list](https://github.com/OpenWonderLabs/SwitchBotAPI/blob/main/README.md); [Home Assistant Bluetooth integration](https://www.home-assistant.io/integrations/switchbot/); [Home Assistant Cloud integration](https://www.home-assistant.io/integrations/switchbot_cloud/). HA [Bluetooth humidifier implementation](https://raw.githubusercontent.com/home-assistant/core/dev/homeassistant/components/switchbot/humidifier.py) maps actual evaporative OFF/HUMIDIFYING/DRYING state, whereas [cloud humidifier implementation](https://raw.githubusercontent.com/home-assistant/core/dev/homeassistant/components/switchbot_cloud/humidifier.py) and the original ultrasonic do not establish physical action from power alone. Not all optional entities or data are available in every integration, region and firmware. [CSA certification](https://csa-iot.org/csa_product/switchbot-evaporative-humidifier/) covers the named product but does not identify every regional SKU. Missing UK natural UPC, exact Japan Plus API code cross-link, individual Fan 2 Pro API model/finish mapping remain source limitations, not invented variants.

## Actual card render evidence

Original verified 288px browser fixture, simulated HA entities, no physical appliance test:
- [Front view](../roadmap-switchbot-humidifier.gif).
- [Retained angled view](../roadmap-switchbot-angled-humidifier.gif).

The consolidated category retains all source-specific options, reported state checks, and reduced/disabled motion.

[Actual consolidated 25 fps browser preview](../humidifier-verified-category.gif).
