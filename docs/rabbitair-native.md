# Rabbit Air SPA-780N (MinusA2 second generation) and SPA-1000N (A3)

Four manually selected original front-on cabinet drawings within the existing air purifier card. Exact physical control surfaces and mood-light lenses are static, unlit neutral shapes: the separate animated card marker denotes the **reported fan state**, not the device's LED, UV/ioniser, motor speed, airflow, clean-air performance, filter condition or health protection.

![Actual rendered card states](rabbitair-native.gif)

## Configuration

```yaml
type: custom:appliance-air-purifier-card
model: rabbitair_spa780n_white
entity: fan.rabbit_air
rabbit_quality: sensor.rabbit_air_air_quality # optional; HA enum sensor
```

```yaml
type: custom:appliance-air-purifier-card
model: rabbitair_spa1000n_black
entity: fan.rabbit_air
rabbit_quality: sensor.rabbit_air_air_quality # optional
pm25: sensor.rabbit_air_pm25 # optional A3 only, community integration, actual µg/m³
```

No default or configurable actuator controls for these model options. Pressing the art opens the user's Home Assistant more-info panel; no direct power or mode service calls. Existing generic and LG purifier model choices remain unchanged. The ordinary visual options include compact, illustration-only, show_tiles, animations and reduced motion. An unavailable/wrong-domain source hides stale values.

## Verified model / finish choices

| Model key | Exact manufacturer hardware and factory finish | Original front reference |
| --- | --- | --- |
| rabbitair_spa780n_white | MinusA2 SPA-780N second generation, white | [OEM Wi-Fi SKU](https://www.rabbitair.com/products/minusa2-air-purifier?variant=29446108446743), [OEM finish selection](https://www.rabbitair.com/pages/choose-your-air-purifier), [OEM front panel dimensions](https://www.rabbitair.com/products/minusa2-front-panel) |
| rabbitair_spa780n_black | MinusA2 SPA-780N second generation, black | [OEM black reference](https://www.rabbitair.com/products/minusa2-air-purifier?variant=29446108577815), [OEM classic colours](https://www.rabbitair.com/pages/wall-mounted-air-purifiers) |
| rabbitair_spa1000n_white | A3 SPA-1000N, white | [OEM product](https://www.rabbitair.com/products/a3-air-purifier), [OEM front panel](https://www.rabbitair.com/products/a3-front-panel), [OEM front photo](https://www.rabbitair.co.jp/products/a3-air-purifier) |
| rabbitair_spa1000n_black | A3 SPA-1000N, black | [OEM product](https://www.rabbitair.com/products/a3-air-purifier), [OEM classic colours](https://www.rabbitair.com/pages/choose-your-air-purifier) |

MinusA2 has broad front plate, a right-hand controls column and a horizontal mood-light lens; its removable floor stand is represented statically. A3 has a near-square shell, upper black interface and top mood strip, with a central narrow vertical slot. No installed wall/stand detection or dynamic physical lights. The independent decorative/Artist Series front panels (Peanuts, Hello Kitty, other artworks), mixed replacement fronts and non-standard bespoke finishes are held; artwork ownership/licensing and actual installed panel are not inferred. First-generation MinusA2, SPA-780A non-Wi-Fi, SPA-700A and BioGS are not covered by the official HA integration's documented supported models.

## Actual Home Assistant capabilities

[Official Rabbit Air integration](https://www.home-assistant.io/integrations/rabbitair/) supports second-generation MinusA2 and A3, locally, on a configured fan entity. [Core fan source](https://github.com/home-assistant/core/blob/dev/homeassistant/components/rabbitair/fan.py) reports actual on/off, percentage and preset (Auto, Manual, Pollen for MinusA2; Auto and Manual for A3). Only valid percentage is shown; the card status pulse subtly changes cadence with reported percentage, never depicts literal fan rotation, runtime or air cleaning.

[Core sensor source](https://github.com/home-assistant/core/blob/dev/homeassistant/components/rabbitair/sensor.py) creates the enum air-quality sensor only if the device reports quality. Explicitly map its actual enum sensor: lowest, low, medium, high, highest. These are raw vendor categories, not measured PM, AQI or a health claim; no colour/physical LED or health threshold is inferred. Optional A3-only PM2.5 mapping is supported if an existing real sensor has device_class pm25 and actual µg/m³, as documented by [HA community Rabbit Air PM integration](https://github.com/VikingWithAnAxe/ha-rabbitair-pm) (owner-tested A3). No native filter-life sensor is exposed by current Core; no filter, ion, mood-light, UV, or health claim is shown or guessed. No hardware was physically connected or tested. Standard regional cabinet finishes are the bounded verified range, not global accessory completeness.
