# Samsung Galaxy Tab A9 and A9+ · UK Wi-Fi 64 GB

Select the model and finish in the phone charger card. Each row links to Samsung UK's specifications, selected factory colour and front photograph. Cellular, other storage capacities and other regional variants are outside this set.

| Tablet | UK SKU | Factory finish | Model key | View |
|---|---|---|---|---|
| Tab A9 | [SM-X110NZAAEUA](https://www.samsung.com/uk/business/tablets/galaxy-tab-a/galaxy-tab-a9-wifi-graphite-64gb-sm-x110nzaaeua/) | [Graphite](https://www.samsung.com/uk/business/tablets/galaxy-tab-a/galaxy-tab-a9-wifi-graphite-64gb-sm-x110nzaaeua/buy/) | `galaxy_tab_a9_graphite` | [Front](https://images.samsung.com/is/image/samsung/p6pim/uk/sm-x110nzaaeua/gallery/uk-galaxy-tab-a9-sm-x110-558241-sm-x110nzaaeua-547891027?wid=780) |
| Tab A9 | [SM-X110NZSAEUA](https://www.samsung.com/uk/business/tablets/galaxy-tab-a/galaxy-tab-a9-wifi-mystic-silver-64gb-sm-x110nzsaeua/) | [Mystic Silver](https://www.samsung.com/uk/business/tablets/galaxy-tab-a/galaxy-tab-a9-wifi-mystic-silver-64gb-sm-x110nzsaeua/buy/) | `galaxy_tab_a9_mystic_silver` | [Front](https://images.samsung.com/is/image/samsung/p6pim/uk/sm-x110nzsaeua/gallery/uk-galaxy-tab-a9-sm-x110-558241-558241-sm-x110nzsaeua-548090544?wid=780) |
| Tab A9 | [SM-X110NDBAEUA](https://www.samsung.com/uk/business/tablets/galaxy-tab-a/galaxy-tab-a9-wifi-mystic-navy-64gb-sm-x110ndbaeua/) | [Mystic Navy](https://www.samsung.com/uk/business/tablets/galaxy-tab-a/galaxy-tab-a9-wifi-mystic-navy-64gb-sm-x110ndbaeua/buy/) | `galaxy_tab_a9_mystic_navy` | [Front](https://images.samsung.com/is/image/samsung/p6pim/uk/sm-x110ndbaeua/gallery/uk-galaxy-tab-a9-sm-x110-558241-558241-sm-x110ndbaeua-548090480?wid=780) |
| Tab A9+ | [SM-X210NZAAEUA](https://www.samsung.com/uk/business/tablets/galaxy-tab-a/galaxy-tab-a9-plus-wifi-graphite-64gb-sm-x210nzaaeua/) | [Graphite](https://www.samsung.com/uk/business/tablets/galaxy-tab-a/galaxy-tab-a9-plus-wifi-graphite-64gb-sm-x210nzaaeua/buy/) | `galaxy_tab_a9_plus_graphite` | [Front](https://images.samsung.com/is/image/samsung/p6pim/uk/sm-x210nzaaeua/gallery/uk-galaxy-tab-a9-plus-sm-x210-557987-sm-x210nzaaeua-547873804?wid=780) |
| Tab A9+ | [SM-X210NZSAEUA](https://www.samsung.com/uk/business/tablets/galaxy-tab-a/galaxy-tab-a9-plus-wifi-mystic-silver-64gb-sm-x210nzsaeua/) | [Mystic Silver](https://www.samsung.com/uk/business/tablets/galaxy-tab-a/galaxy-tab-a9-plus-wifi-mystic-silver-64gb-sm-x210nzsaeua/buy/) | `galaxy_tab_a9_plus_mystic_silver` | [Front](https://images.samsung.com/is/image/samsung/p6pim/uk/sm-x210nzsaeua/gallery/uk-galaxy-tab-a9-plus-sm-x210-557987-sm-x210nzsaeua-547873820?wid=780) |
| Tab A9+ | [SM-X210NDBAEUA](https://www.samsung.com/uk/business/tablets/galaxy-tab-a/galaxy-tab-a9-plus-wifi-mystic-navy-64gb-sm-x210ndbaeua/) | [Mystic Navy](https://www.samsung.com/uk/business/tablets/galaxy-tab-a/galaxy-tab-a9-plus-wifi-mystic-navy-64gb-sm-x210ndbaeua/buy/) | `galaxy_tab_a9_plus_mystic_navy` | [Front](https://images.samsung.com/is/image/samsung/p6pim/uk/sm-x210ndbaeua/gallery/uk-galaxy-tab-a9-plus-sm-x210-557987-sm-x210ndbaeua-547873787?wid=780) |

The original drawings follow the UK front views. The 8.7-inch A9 measures 124.7 × 211 mm in portrait, with deeper top and bottom borders, a short-edge camera and keys on the right. The 11-inch A9+ measures 257.1 × 168.7 mm in landscape, with a long-edge camera and keys above the left side. Colour appears on the rim and keys. The orientation is fixed by the drawing.

## Companion sensors

Install the [Android Companion app](https://companion.home-assistant.io/docs/core/sensors/#battery-sensors) on the tablet. Map its Battery State and Battery Level sensors, or select its single mobile app device. Replace these IDs with yours.

```yaml
type: custom:appliance-phone-charger-card
model: galaxy_tab_a9_plus_mystic_silver
entity: sensor.tablet_battery_state
battery_level: sensor.tablet_battery_level
title_layout: stacked
```

Android Companion defines [the two sensors](https://github.com/home-assistant/android/blob/5436c6dd977ccb0ea7a57bbfb9331304abb0c56f/common/src/main/kotlin/io/homeassistant/companion/android/common/sensors/BatterySensorManager.kt#L51-L76) and [the battery state mapping](https://github.com/home-assistant/android/blob/5436c6dd977ccb0ea7a57bbfb9331304abb0c56f/common/src/main/kotlin/io/homeassistant/companion/android/common/sensors/BatterySensorManager.kt#L457-L466). Only `charging` activates the symbolic bolt. Reduced motion and `animations: false` keep it still. Only `full` reports charged. The shared Galaxy standby label covers `discharging` and `not_charging` and says nothing about screen activity.

The [percentage](https://github.com/home-assistant/android/blob/5436c6dd977ccb0ea7a57bbfb9331304abb0c56f/common/src/main/kotlin/io/homeassistant/companion/android/common/sensors/BatterySensorManager.kt#L250-L277) requires a whole number from 0 through 100 and a percent unit. Invalid readings clear independently. The card rejects assumed or restored reports, conflicting platform or sensor metadata and mismatched device IDs when supplied. The artwork does not read screen content, lock state, location or charger hardware. It adds no commands.

## Browser previews

These captures use synthetic Companion reports in the compiled card. The first row shows charging, discharging and full. The second shows not charging at zero percent, charging and unavailable. No live hardware was tested.

![320 px stacked cards](../galaxy-tab-a9-320.png)

![160 px stacked cards with reduced motion](../galaxy-tab-a9-160.png)
