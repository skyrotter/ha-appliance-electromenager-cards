# SwitchBot native fan models

## Fan

| `model` | OEM family / finish |
|---|---|
| `switchbot_circulator_fan` | W3800511 wired, white/black grille |
| `switchbot_battery_circulator_fan` | W3800510 cordless, white/black grille |
| `switchbot_circulator_fan_pro_white` | Circulator Fan 2 Pro, white with natural-tone grille |
| `switchbot_circulator_fan_pro_black` | Circulator Fan 2 Pro, black |
| `switchbot_standing_circulator_fan` | W3800520 Standing, ivory/warm grille, full height |
| `switchbot_standing_circulator_fan_middle` | Same device, middle assembly |
| `switchbot_standing_circulator_fan_tabletop` | Same device, tabletop assembly |

```yaml
type: custom:appliance-fan-card
model: switchbot_standing_circulator_fan
entity: fan.standing_circulator
light: light.standing_circulator_nightlight # optional, only if supplied by your integration
```

Only actual percentage or explicit current-speed report animates rotation; missing/invalid speed or an automatic preset on its own does not. Explicit mapped speed overrides native percentage; 0 means no movement. Oscillation requires reported `oscillating: true` and a moving fan; no guessed angle. An independent mapped light is indicated only when actually lit and brightness is not zero. Non-RGB fan light remains neutral. Static assembly-height choices aren't a sensor. The original fan's light sits behind the control panel, shown in the [OEM night-light photograph](https://cdn.shopify.com/s/files/1/0522/2458/9999/files/4_3_3_1.webp?v=1695367079); the [wired](https://github.com/OpenWonderLabs/SwitchBotAPI/blob/main/devices/climate-control/circulator-fan.md) and [cordless](https://github.com/OpenWonderLabs/SwitchBotAPI/blob/main/devices/climate-control/battery-circulator-fan.md) reports both document nightlight. Battery runtime/charge is not fabricated; the wired/cordless cases are distinct, not different estimated batteries.


## Evidence and limitations (catalogue and integrations)

Regional storefronts show physical finishes and package differences; UPCs below identify marketed versions, not promises of an entity in every installation. Bundled hubs/extra filters do not change device artwork. `W9502500–W9502503` identify API Pro family variants, but individual code-to-finish mapping is not established, so choose finish manually.

| Catalogue | Verified versions / identifiers |
|---|---|
| [Circulator US](https://us.switch-bot.com/products/switchbot-battery-circulator-fan.js) | Battery 850046603556; wired 810150541427; bundles with hub same physical fan. [UK](https://uk.switch-bot.com/products/switchbot-battery-circulator-fan.js) battery 810150544251. |
| [Fan 2 Pro catalogue](https://www.switch-bot.com/products/switchbot-battery-circulator-fan-2-pro.js) | White EU/US/UK 810150548617/810150548594/810150548600; black EU/US/UK 810224630392/810224630378/810224630385. |
| [Standing catalogue](https://www.switch-bot.com/products/switchbot-standing-circulator-fan.js) | US 810150546712; EU 810150546736; UK 810150546729, extended 335×290×1000 mm. [Japan product](https://www.switchbot.jp/products/switchbot-standing-circulator-fan) shows three assembly positions; no height telemetry. |

Official [SwitchBot API model list](https://github.com/OpenWonderLabs/SwitchBotAPI/blob/main/README.md); [Home Assistant Bluetooth integration](https://www.home-assistant.io/integrations/switchbot/); [Home Assistant Cloud integration](https://www.home-assistant.io/integrations/switchbot_cloud/). Not all optional entities or data are available in every integration, region and firmware. Individual Fan 2 Pro API model/finish mapping is not established.

## Actual card render evidence

Original verified 288px browser fixture, simulated HA entities, no physical appliance test:
- [Front view](../roadmap-switchbot-fan.gif).
- [Retained angled view](../roadmap-switchbot-angled-fan.gif).

The consolidated category retains all source-specific options, reported state checks, and reduced/disabled motion.

[Actual consolidated 25 fps browser preview](../fan-verified-category.gif).
