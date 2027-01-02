# SwitchBot air-care portraits

These model selectors are visual choices, not a new device integration. Pair them with a discovered Home Assistant device or explicitly supplied entities, as appropriate. Model/finish/physical height is manually selected; no automatic SKU detection, physical movement of the stand, or command to refill is implied. State snapshots below are simulated HA entities, not tests with physical appliances. Every SwitchBot model defaults to a true straight-on front projection. Select `view: angled` for the retained earlier perspective: the tabletop charging pad, evaporative side refill port and depth become visible where physically accurate. Front views do not invent side-only features; the two evaporative models have matching front faces, distinguished by selector name and the angled side port. Both views use identical entity validation and animation/control behavior.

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

Regional storefronts show physical finishes and package differences; UPCs below identify marketed versions, not promises of an entity in every installation. Bundled hubs/extra filters do not change device artwork. `W9502500–W9502503` identify API Pro family variants, but individual code-to-finish mapping is not established, so choose finish manually.

| Catalogue | Verified versions / identifiers |
|---|---|
| [Standalone air purifier](https://www.switch-bot.com/products/switchbot-air-purifier.js) | US 810150541816; EU 810150541830; UK 810150541823; same white body. [Japan](https://www.switchbot.jp/products/switchbot-air-purifier.js) 810150541793JP. |
| [Purifier Table EU](https://eu.switch-bot.com/products/switchbot-air-purifier-table.js) | White 810150541892; Natural Wood 810150546668; Walnut 810150548679. [Global](https://www.switch-bot.com/products/switchbot-air-purifier-table.js) US white 810150541878, natural 810150546651; UK white 810150541885. [Japan](https://www.switchbot.jp/products/switchbot-air-purifier-table.js) 810150541854JP. UK natural UPC not supplied. |
| [Circulator US](https://us.switch-bot.com/products/switchbot-battery-circulator-fan.js) | Battery 850046603556; wired 810150541427; bundles with hub same physical fan. [UK](https://uk.switch-bot.com/products/switchbot-battery-circulator-fan.js) battery 810150544251. |
| [Fan 2 Pro catalogue](https://www.switch-bot.com/products/switchbot-battery-circulator-fan-2-pro.js) | White EU/US/UK 810150548617/810150548594/810150548600; black EU/US/UK 810224630392/810224630378/810224630385. |
| [Standing catalogue](https://www.switch-bot.com/products/switchbot-standing-circulator-fan.js) | US 810150546712; EU 810150546736; UK 810150546729, extended 335×290×1000 mm. [Japan product](https://www.switchbot.jp/products/switchbot-standing-circulator-fan) shows three assembly positions; no height telemetry. |
| [Smart ultrasonic Japan](https://www.switchbot.jp/products/switchbot-smart-humidifier.js) | 850007706043JP, single appearance; multi-pack not a different artwork. |
| [Manual-fill evaporative Japan](https://www.switchbot.jp/products/switchbot-evaporative-humidifier.js) | 850046603990JP; [OEM Japan store listing](https://store.shopping.yahoo.co.jp/switchbot/w3902300/) explicitly W3902300 / JAN 850046603990. |
| [Evaporative Plus Japan](https://www.switchbot.jp/products/switchbot-evaporative-humidifier-plus.js) | 810150540482JP (barcode 810150540482); [OEM Japanese manual](https://cdn.shopify.com/s/files/1/0522/2458/9999/files/Evaporative_Humidifier_Plus-JP.pdf?v=1723189690) 380×200×402.5 mm, 4.5 L, 6.1 kg; S10/S20 refill function and side port. Japan exact W3902310 regulatory cross-reference not provided: this is a supported visual alias, not an assertion of identical firmware. |
| [Global evaporative](https://www.switch-bot.com/products/switchbot-evaporative-humidifier.js) | Auto-refill US 810150548303; EU 810150548327; UK 810150541250. [Alternate UK Auto-refill listing](https://uk.switch-bot.com/products/switchbot-evaporative-humidifier-auto-refill.js) 810150540536. 380×200×400.5 mm 4.5 L, 6.1 kg. [Refill support](https://support.switch-bot.com/hc/en-us/articles/45597760363927-What-to-Do-If-My-Floor-Cleaning-Robot-S10-Cannot-Auto-refill-My-Evaporative-Humidifier-Auto-refill). |

Official [SwitchBot API model list](https://github.com/OpenWonderLabs/SwitchBotAPI/blob/main/README.md); [Home Assistant Bluetooth integration](https://www.home-assistant.io/integrations/switchbot/); [Home Assistant Cloud integration](https://www.home-assistant.io/integrations/switchbot_cloud/). HA [Bluetooth humidifier implementation](https://raw.githubusercontent.com/home-assistant/core/dev/homeassistant/components/switchbot/humidifier.py) maps actual evaporative OFF/HUMIDIFYING/DRYING state, whereas [cloud humidifier implementation](https://raw.githubusercontent.com/home-assistant/core/dev/homeassistant/components/switchbot_cloud/humidifier.py) and the original ultrasonic do not establish physical action from power alone. Not all optional entities or data are available in every integration, region and firmware. [CSA certification](https://csa-iot.org/csa_product/switchbot-evaporative-humidifier/) covers the named product but does not identify every regional SKU. Missing UK natural UPC, exact Japan Plus API code cross-link, individual Fan 2 Pro API model/finish mapping remain source limitations, not invented variants.

## Actual card render evidence

These silent GIFs were captured from the generated distribution at a 288-pixel card width, using simulated entities and no real HA instance.

- [Seven fan choices: reported activity, idle, power-only and unavailable](../roadmap-switchbot-fan.gif)
- [Four air purifier finishes and reported air/light states](../roadmap-switchbot-air-purifier.gif)
- [Three humidifier choices: ultrasonic mist, evaporative airflow and drying](../roadmap-switchbot-humidifier.gif)

Earlier optional angled portraits (retained): [fans](../roadmap-switchbot-angled-fan.gif), [purifiers](../roadmap-switchbot-angled-air-purifier.gif), [humidifiers](../roadmap-switchbot-angled-humidifier.gif). The three primary galleries above show the default front-facing portraits.

The captured running infinite-animation counts are 2 per fan, 13 per purifier, and 4/5/5 for ultrasonic/manual-fill/auto-refill humidifying. Reported evaporative drying gives 5 per model and 0 for ultrasonic. All models have zero infinite running animation in off, idle, power-only, unknown, unavailable and reduced-motion snapshots. Browser fixtures cover real split layouts for conventional fan/purifier cards and compact layouts for humidifier cards, distinct art, valid/missing telemetry, explicit override preservation, user-triggered target controls, editor choices, and disabled animation. Hardware/live HA remains untested.
