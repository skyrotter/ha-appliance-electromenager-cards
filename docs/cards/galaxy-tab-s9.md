# Samsung Galaxy Tab S9 series · UK Wi-Fi 256 GB

The [phone charger catalogue](phone-tablet-consolidated.md) includes six Wi-Fi 256 GB choices for this series. All six use the same two Android Companion sensors. Select the illustration manually.

![Actual compiled cards showing synthetic charging, full, discharging and unavailable reports](../galaxy-tab-s9.gif)

## Models and finishes

Select the SKU for Samsung UK specifications, the finish for the matching colour swatch, or the front for Samsung's reference photograph.

| Model | UK SKU | Finish | Picker key | Reference |
|---|---|---|---|---|
| Tab S9 | [SM-X710NZAEEUB](https://www.samsung.com/uk/business/tablets/galaxy-tab-s/galaxy-tab-s9-wi-fi-graphite-256gb-sm-x710nzaeeub/) | [Graphite](https://www.samsung.com/uk/business/tablets/galaxy-tab-s/galaxy-tab-s9-wi-fi-graphite-256gb-sm-x710nzaeeub/buy/) | `galaxy_tab_s9_graphite` | [Front](https://images.samsung.com/is/image/samsung/p6pim/uk/sm-x710nzaeeub/gallery/uk-galaxy-tab-s9-wifi-x710-sm-x710nzaeeub-537809097?wid=720) |
| Tab S9 | [SM-X710NZEEEUB](https://www.samsung.com/uk/business/tablets/galaxy-tab-s/galaxy-tab-s9-wi-fi-beige-256gb-sm-x710nzeeeub/) | [Beige](https://www.samsung.com/uk/business/tablets/galaxy-tab-s/galaxy-tab-s9-wi-fi-beige-256gb-sm-x710nzeeeub/buy/) | `galaxy_tab_s9_beige` | [Front](https://images.samsung.com/is/image/samsung/p6pim/uk/sm-x710nzeeeub/gallery/uk-galaxy-tab-s9-wifi-x710-sm-x710nzeeeub-537809153?wid=720) |
| Tab S9+ | [SM-X810NZAAEUB](https://www.samsung.com/uk/business/tablets/galaxy-tab-s/galaxy-tab-s9-plus-wi-fi-graphite-256gb-sm-x810nzaaeub/) | [Graphite](https://www.samsung.com/uk/business/tablets/galaxy-tab-s/galaxy-tab-s9-plus-wi-fi-graphite-256gb-sm-x810nzaaeub/buy/) | `galaxy_tab_s9_plus_graphite` | [Front](https://images.samsung.com/is/image/samsung/p6pim/uk/sm-x810nzaaeub/gallery/uk-galaxy-tab-s9-plus-wifi-x810-sm-x810nzaaeub-537811455?wid=720) |
| Tab S9+ | [SM-X810NZEAEUB](https://www.samsung.com/uk/business/tablets/galaxy-tab-s/galaxy-tab-s9-plus-wi-fi-beige-256gb-sm-x810nzeaeub/) | [Beige](https://www.samsung.com/uk/business/tablets/galaxy-tab-s/galaxy-tab-s9-plus-wi-fi-beige-256gb-sm-x810nzeaeub/buy/) | `galaxy_tab_s9_plus_beige` | [Front](https://images.samsung.com/is/image/samsung/p6pim/uk/sm-x810nzeaeub/gallery/uk-galaxy-tab-s9-plus-wifi-x810-sm-x810nzeaeub-537811499?wid=720) |
| Tab S9 Ultra | [SM-X910NZAAEUB](https://www.samsung.com/uk/business/tablets/galaxy-tab-s/galaxy-tab-s9-ultra-wi-fi-graphite-256gb-sm-x910nzaaeub/) | [Graphite](https://www.samsung.com/uk/business/tablets/galaxy-tab-s/galaxy-tab-s9-ultra-wi-fi-graphite-256gb-sm-x910nzaaeub/buy/) | `galaxy_tab_s9_ultra_graphite` | [Front](https://images.samsung.com/is/image/samsung/p6pim/uk/sm-x910nzaaeub/gallery/uk-galaxy-tab-s9-ultra-wifi-x910-sm-x910nzaaeub-537811785?wid=720) |
| Tab S9 Ultra | [SM-X910NZEAEUB](https://www.samsung.com/uk/business/tablets/galaxy-tab-s/galaxy-tab-s9-ultra-wi-fi-beige-256gb-sm-x910nzeaeub/) | [Beige](https://www.samsung.com/uk/business/tablets/galaxy-tab-s/galaxy-tab-s9-ultra-wi-fi-beige-256gb-sm-x910nzeaeub/buy/) | `galaxy_tab_s9_ultra_beige` | [Front](https://images.samsung.com/is/image/samsung/p6pim/uk/sm-x910nzeaeub/gallery/uk-galaxy-tab-s9-ultra-wifi-x910-sm-x910nzeaeub-537811883?wid=720) |

The landscape drawings use the same scale across the three chassis sizes. The 11-inch S9 (254.3 × 165.8 mm) and 12.4-inch S9+ (285.4 × 185.4 mm) have a centred camera in the top border. The 14.6-inch Ultra (326.4 × 208.6 mm) has a narrower border and a dual-camera notch. Samsung's Graphite and Beige swatches colour the frame and top keys. The screen shows a symbolic battery readout.

This set covers the listed UK Wi-Fi 256 GB models only. See the [FE and FE+ guide](galaxy-tab-s9-fe.md) for Wi-Fi 128 GB options. Cellular, other storage and regional variants are excluded. No pen, keyboard, lock state, screen content, location or physical charging source is inferred.

## Companion sensors

Install the [Android Companion app](https://companion.home-assistant.io/docs/core/sensors/#battery-sensors) on the tablet. Map its Battery State and Battery Level sensors, or select its single mobile app device. Replace these IDs with yours.

```yaml
type: custom:appliance-phone-charger-card
model: galaxy_tab_s9_ultra_beige
entity: sensor.tablet_battery_state
battery_level: sensor.tablet_battery_level
title_layout: stacked
```

Android Companion defines [the two sensors](https://github.com/home-assistant/android/blob/5436c6dd977ccb0ea7a57bbfb9331304abb0c56f/common/src/main/kotlin/io/homeassistant/companion/android/common/sensors/BatterySensorManager.kt#L51-L76) and [the battery state mapping](https://github.com/home-assistant/android/blob/5436c6dd977ccb0ea7a57bbfb9331304abb0c56f/common/src/main/kotlin/io/homeassistant/companion/android/common/sensors/BatterySensorManager.kt#L457-L466). Only `charging` activates the symbolic bolt. Reduced motion and `animations: false` keep it still. Only `full` reports charged. The shared Galaxy standby label covers `discharging` and `not_charging` and says nothing about screen activity.

The [percentage](https://github.com/home-assistant/android/blob/5436c6dd977ccb0ea7a57bbfb9331304abb0c56f/common/src/main/kotlin/io/homeassistant/companion/android/common/sensors/BatterySensorManager.kt#L250-L277) requires a whole number from 0 through 100 and a percent unit. Invalid readings clear independently. The card rejects assumed or restored reports, conflicting platform or sensor metadata and mismatched device IDs when supplied. The artwork does not read screen content, lock state, location or charger hardware. It adds no commands.

## Browser previews

These captures use synthetic Companion reports in the compiled card. In the still examples the first row shows charging, discharging and full. The second shows not charging at zero percent, charging and unavailable. No live hardware was tested.

![320 px stacked cards](../galaxy-tab-s9-320.png)

![160 px stacked cards with reduced motion](../galaxy-tab-s9-160.png)
