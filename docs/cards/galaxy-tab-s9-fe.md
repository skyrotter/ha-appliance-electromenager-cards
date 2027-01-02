# Samsung Galaxy Tab S9 FE and FE+ · UK Wi-Fi 128 GB

Choose Grey, Silver or Mint for either tablet in the phone charger card. The six additions bring the [catalogue](phone-tablet-consolidated.md) to **912 exact choices and three legacy entries**. Select the model manually and use the tablet’s own Companion reports.

![Compiled cards with synthetic charging, full, discharging, not charging and unavailable states](../galaxy-tab-s9-fe.gif)

## Models and finishes

Each SKU links to Samsung UK specifications. Select the finish to check the factory swatch or open the photograph to compare the front.

| Model | UK SKU | Finish | Picker key | Reference |
|---|---|---|---|---|
| Tab S9 FE | [SM-X510NZAAEUB](https://www.samsung.com/uk/business/tablets/galaxy-tab-s/galaxy-tab-s9-fe-wifi-gray-128gb-sm-x510nzaaeub/) | [Grey](https://www.samsung.com/uk/business/tablets/galaxy-tab-s/galaxy-tab-s9-fe-wifi-gray-128gb-sm-x510nzaaeub/buy/) | `galaxy_tab_s9_fe_grey` | [Front](https://images.samsung.com/is/image/samsung/p6pim/uk/sm-x510nzaaeub/gallery/uk-galaxy-tab-s9-fe-sm-x510-sm-x510nzaaeub-538518556?wid=720) |
| Tab S9 FE | [SM-X510NZSAEUB](https://www.samsung.com/uk/business/tablets/galaxy-tab-s/galaxy-tab-s9-fe-wifi-silver-128gb-sm-x510nzsaeub/) | [Silver](https://www.samsung.com/uk/business/tablets/galaxy-tab-s/galaxy-tab-s9-fe-wifi-silver-128gb-sm-x510nzsaeub/buy/) | `galaxy_tab_s9_fe_silver` | [Front](https://images.samsung.com/is/image/samsung/p6pim/uk/sm-x510nzsaeub/gallery/uk-galaxy-tab-s9-fe-sm-x510-sm-x510nzsaeub-538518602?wid=720) |
| Tab S9 FE | [SM-X510NLGAEUB](https://www.samsung.com/uk/business/tablets/galaxy-tab-s/galaxy-tab-s9-fe-wifi-light-green-128gb-sm-x510nlgaeub/) | [Mint](https://www.samsung.com/uk/business/tablets/galaxy-tab-s/galaxy-tab-s9-fe-wifi-light-green-128gb-sm-x510nlgaeub/buy/) | `galaxy_tab_s9_fe_mint` | [Front](https://images.samsung.com/is/image/samsung/p6pim/uk/sm-x510nlgaeub/gallery/uk-galaxy-tab-s9-fe-sm-x510-sm-x510nlgaeub-538518440?wid=720) |
| Tab S9 FE+ | [SM-X610NZAAEUB](https://www.samsung.com/uk/business/tablets/galaxy-tab-s/galaxy-tab-s9-fe-plus-wifi-gray-128gb-sm-x610nzaaeub/) | [Grey](https://www.samsung.com/uk/business/tablets/galaxy-tab-s/galaxy-tab-s9-fe-plus-wifi-gray-128gb-sm-x610nzaaeub/buy/) | `galaxy_tab_s9_fe_plus_grey` | [Front](https://images.samsung.com/is/image/samsung/p6pim/uk/sm-x610nzaaeub/gallery/uk-galaxy-tab-s9-fe-plus-sm-x610-sm-x610nzaaeub-538519679?wid=720) |
| Tab S9 FE+ | [SM-X610NZSAEUB](https://www.samsung.com/uk/business/tablets/galaxy-tab-s/galaxy-tab-s9-fe-plus-wifi-silver-128gb-sm-x610nzsaeub/) | [Silver](https://www.samsung.com/uk/business/tablets/galaxy-tab-s/galaxy-tab-s9-fe-plus-wifi-silver-128gb-sm-x610nzsaeub/buy/) | `galaxy_tab_s9_fe_plus_silver` | [Front](https://images.samsung.com/is/image/samsung/p6pim/uk/sm-x610nzsaeub/gallery/uk-galaxy-tab-s9-fe-plus-sm-x610-sm-x610nzsaeub-538519730?wid=720) |
| Tab S9 FE+ | [SM-X610NLGAEUB](https://www.samsung.com/uk/business/tablets/galaxy-tab-s/galaxy-tab-s9-fe-plus-wifi-light-green-128gb-sm-x610nlgaeub/) | [Mint](https://www.samsung.com/uk/business/tablets/galaxy-tab-s/galaxy-tab-s9-fe-plus-wifi-light-green-128gb-sm-x610nlgaeub/buy/) | `galaxy_tab_s9_fe_plus_mint` | [Front](https://images.samsung.com/is/image/samsung/p6pim/uk/sm-x610nlgaeub/gallery/uk-galaxy-tab-s9-fe-plus-sm-x610-sm-x610nlgaeub-538519582?wid=720) |

The front drawings share a physical scale. The 10.9-inch FE measures 254.3 × 165.8 mm and the 12.4-inch FE+ measures 285.4 × 185.4 mm. Both have a single camera in the long upper border. The bezel widths and key positions follow the front photographs. The frame and keys use the UK selector swatches, including the two different Mint swatches.

Samsung’s FE+ browser title mentions 10.9 inches and 5G. The selected SM-X610 product heading identifies 12.4 inches and Wi-Fi, consistent with the listed chassis dimensions. The table follows the selected product and model code. Lavender is omitted because the UK pages checked resolved to Grey model codes. Other capacities, markets and cellular variants are outside this set.

The battery display is symbolic. It does not reflect the screen, device location, lock state, pen attachment or charger type.

## Companion sensors

Install the [Android Companion app](https://companion.home-assistant.io/docs/core/sensors/#battery-sensors) on the tablet. Map its Battery State and Battery Level sensors, or select its single mobile app device. Replace these IDs with yours.

```yaml
type: custom:appliance-phone-charger-card
model: galaxy_tab_s9_fe_plus_mint
entity: sensor.tablet_battery_state
battery_level: sensor.tablet_battery_level
title_layout: stacked
```

Android Companion defines [the two sensors](https://github.com/home-assistant/android/blob/5436c6dd977ccb0ea7a57bbfb9331304abb0c56f/common/src/main/kotlin/io/homeassistant/companion/android/common/sensors/BatterySensorManager.kt#L51-L76) and [the battery state mapping](https://github.com/home-assistant/android/blob/5436c6dd977ccb0ea7a57bbfb9331304abb0c56f/common/src/main/kotlin/io/homeassistant/companion/android/common/sensors/BatterySensorManager.kt#L457-L466). Only `charging` activates the symbolic bolt. Reduced motion and `animations: false` keep it still. Only `full` reports charged. The shared Galaxy standby label covers `discharging` and `not_charging` and says nothing about screen activity.

The [percentage](https://github.com/home-assistant/android/blob/5436c6dd977ccb0ea7a57bbfb9331304abb0c56f/common/src/main/kotlin/io/homeassistant/companion/android/common/sensors/BatterySensorManager.kt#L250-L277) requires a whole number from 0 through 100 and a percent unit. Invalid readings clear independently. The card rejects assumed or restored reports, conflicting platform or sensor metadata and mismatched device IDs when supplied. The artwork does not read screen content, lock state, location or charger hardware. It adds no commands.

## Browser previews

These captures use synthetic Companion reports in the compiled card. In the still examples the first row shows charging, discharging and full. The second shows not charging at zero percent, charging and unavailable. No live hardware was tested.

![320 px stacked cards](../galaxy-tab-s9-fe-320.png)

![160 px stacked cards with reduced motion](../galaxy-tab-s9-fe-160.png)
