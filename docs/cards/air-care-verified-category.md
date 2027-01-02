# Verified air-care category

66 manufacturer model/finish/physical assembly choices across existing `fan`, `air_purifier` and `humidifier` card types. The original 14 SwitchBot choices are unchanged, and four Rabbit Air, four Levoit Core, two Levoit Vital, eight Philips PureProtect, two Philips 2000i, two Philips 3000i, two Xiaomi, two WINIX, 22 Blueair and four IKEA STARKVIND options add read-only native reporting. Existing generic and LG illustrations remain unchanged.

| Card | New native choices | Default and optional view |
| --- | ---: | --- |
| [Fan](switchbot-fan-models.md) | 7 SwitchBot | Actual front; optional retained perspective |
| [Air purifier](switchbot-purifier-models.md) | 4 SwitchBot | Actual front; optional retained perspective |
| [Rabbit Air purifier](../rabbitair-native.md) | 4 Rabbit Air | Actual front |
| [Levoit Core purifier](levoit-core.md) | 4 Levoit | White front, reported VeSync fan state |
| [Levoit Vital purifier](levoit-vital.md) | 2 Levoit | White front, reported VeSync fan state |
| [Philips PureProtect](philips-pureprotect.md) | 4 Philips | Front and angled, reported CoAP fan state |
| [Philips PureProtect Mini and Quiet](philips-mini-quiet.md) | 4 Philips | Front and angled, reported CoAP fan state |
| [Philips 2000i](philips-2000i.md) | 2 Philips | Front and angled, read-only CoAP fan reports |
| [Philips 3000i](philips-3000i.md) | 2 Philips | Front and angled, four reported CoAP speed steps |
| [Xiaomi Smart Air Purifier 4 and 4 Lite](xiaomi-air-4.md) | 2 Xiaomi | Front and raised views, read-only Xiaomi Miio reports |
| [WINIX T500 and T800 WiFi](winix-towers.md) | 2 WINIX | European fronts and raised views, read-only fan reports |
| [Blue Max UK](blue-max.md) | 12 Blueair | Front and raised views, manually selected textile and read-only fan reports |
| [Classic Pro UK](classic-pro.md) | 2 Blueair | White fronts and angled grille views, read-only cloud fan reports |
| [Blue Signature UK](blue-signature.md) | 6 Blueair | Nordic Fog and Midnight, front and raised views, reported fan mode and manual speed |
| [DustMagnet UK](dustmagnet.md) | 1 Blueair | Grey fabric front and angled side detail, read-only fan reports |
| [IKEA STARKVIND](ikea-starkvind.md) | 4 IKEA | Floor and table fronts, manually mapped ZHA fan |
| [Humidifier](switchbot-humidifier-models.md) | 3 SwitchBot | Actual front; optional retained perspective |
| [Blueair H35i](h35i.md) | 1 Blueair | White front and raised top detail, read-only humidifier reports |

The [original SwitchBot range guide](switchbot-aircare.md) and all six original front/perspective previews are preserved. Individual source-backed guides above describe exact model/finish and integration capabilities. SwitchBot airflow or mist follows validated native reported speed/action and stays still when data are absent, incompatible or stale. A mapped light reflects its actual reported state; SwitchBot purifier RGB is only depicted when a compatible light actually reports colour. The Rabbit Air option uses manually mapped actual compatible fan and air-quality signals only; no guessed air quality, filter life or new service controls.

## Actual card previews

* [Fan state transitions](../fan-verified-category.gif)
* [Purifier state transitions](../purifier-verified-category.gif)
* [Rabbit Air state transitions](../rabbitair-native.gif)
* [Humidifier state transitions](../humidifier-verified-category.gif)

All previews use simulated Home Assistant entities in the actual card runtime; they do not represent physical-device tests.

[Actual 160px compact gallery](../air-care-native-compact-160.png), with the original front and perspective choices. The integrated runtime checks covered 525 observations (480 native and 45 legacy) at normal/160px compact/reduced motion; all native artwork and visible controls stayed within their card, with nonzero visible width and height. The generic legacy split transform remains unchanged.
