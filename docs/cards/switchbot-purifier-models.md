# SwitchBot native purifier models

## Purifier

| `model` | OEM family/finish |
|---|---|
| `switchbot_air_purifier` | W5302300 white |
| `switchbot_air_purifier_table_white` | W5302310 white |
| `switchbot_air_purifier_table_wood` | W5302310 Natural Wood |
| `switchbot_air_purifier_table_walnut` | W5302310 Walnut |

```yaml
type: custom:appliance-air-purifier-card
model: switchbot_air_purifier_table_walnut
entity: fan.air_purifier
light: light.air_purifier_light # optional
pm25: sensor.air_purifier_pm25 # actual particulate report only
filter: binary_sensor.air_purifier_replace_filter # optional confirmed replacement flag
```

Airflow indicates a positive actual speed report, not estimated watts. A manually mapped valid speed level/percentage takes precedence and invalid/unknown mapping does not fall back. Light is independent, and RGB is shown only when the entity reports colour mode and RGB. The official Bluetooth integration [only creates PM2.5 for the US model identifiers](https://github.com/home-assistant/core/blob/dev/homeassistant/components/switchbot/const.py); verify your regional entity rather than assuming it. Its filter-use sensor counts hours, not life percentage: it is not rendered as a percent/replacement warning. `filter` requires genuine life percentage or a replacement flag. Japan reports VOC instead of PM2.5 for these devices; known incompatible device classes and units are rejected. An unclassified/unitless sensor may be explicitly mapped only when it really measures PM2.5. The card follows HA entity updates and availability rather than polling the device or inferring fresh physical telemetry from command success.

## Evidence and limitations (catalogue and integrations)

Regional storefronts show physical finishes and package differences; UPCs below identify marketed versions, not promises of an entity in every installation. Bundled hubs/extra filters do not change device artwork.

| Catalogue | Verified versions / identifiers |
|---|---|
| [Standalone air purifier](https://www.switch-bot.com/products/switchbot-air-purifier.js) | US 810150541816; EU 810150541830; UK 810150541823; same white body. [Japan](https://www.switchbot.jp/products/switchbot-air-purifier.js) 810150541793JP. |
| [Purifier Table EU](https://eu.switch-bot.com/products/switchbot-air-purifier-table.js) | White 810150541892; Natural Wood 810150546668; Walnut 810150548679. [Global](https://www.switch-bot.com/products/switchbot-air-purifier-table.js) US white 810150541878, natural 810150546651; UK white 810150541885. [Japan](https://www.switchbot.jp/products/switchbot-air-purifier-table.js) 810150541854JP. UK natural UPC not supplied. |

Official [SwitchBot API model list](https://github.com/OpenWonderLabs/SwitchBotAPI/blob/main/README.md); [Home Assistant Bluetooth integration](https://www.home-assistant.io/integrations/switchbot/); [Home Assistant Cloud integration](https://www.home-assistant.io/integrations/switchbot_cloud/). Not all optional entities or data are available in every integration, region and firmware. UK Natural Wood UPC is unverified; no regional entity is inferred.

## Actual card render evidence

Original verified 288px browser fixture, simulated HA entities, no physical appliance test:
- [Front view](../roadmap-switchbot-air-purifier.gif).
- [Retained angled view](../roadmap-switchbot-angled-air-purifier.gif).

The consolidated category retains all source-specific options, reported state checks, and reduced/disabled motion.

[Actual consolidated 25 fps browser preview](../purifier-verified-category.gif).
