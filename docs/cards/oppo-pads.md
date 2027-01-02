# OPPO Pad · UK and Italian models

The [phone charger card](phone-tablet-consolidated.md) now has **918 exact choices and three legacy entries**, including 61 OPPO phone choices and six OPPO tablets. Choose the model printed on the tablet or shown in its settings. The network label distinguishes hardware variants and stays fixed when a connection changes.

![Six OPPO tablets in the compiled card cycling through synthetic charging, full, discharging, not charging and unavailable reports](../oppo-pads.gif)

## Models and finishes

The model numbers link to the regional OPPO specifications. The final column links to OPPO's reference photographs.

| Tablet | Region | Model | Finish | Picker key | Front |
|---|---|---|---|---|---|
| Pad Neo Wi-Fi | IT | [OPD2302](https://www.oppo.com/it/accessories/oppo-pad-neo/specs/) | Space Grey | `oppo_pad_neo_wifi_space_grey` | [Photo](https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/pad-neo-en/specs/pad-neo-860_720.png) |
| Pad Neo LTE | IT | [OPD2303](https://www.oppo.com/it/accessories/oppo-pad-neo/specs/) | Space Grey | `oppo_pad_neo_lte_space_grey` | [Photo](https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/pad-neo-en/specs/pad-neo-860_720.png) |
| Pad 3 Pro | UK | [OPD2402](https://www.oppo.com/uk/accessories/oppo-pad-3-pro/specs/) | Starlit Blue | `oppo_pad_3_pro_starlit_blue` | [Photo](https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/oppo-pad3-pro/space/860_720_blue_v1.png) |
| Pad SE Wi-Fi | UK | [OPD2419](https://www.oppo.com/uk/accessories/oppo-pad-se/specs-wifi/) | Twilight Blue | `oppo_pad_se_wifi_twilight_blue` | [Photo](https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/oppo-pad-se-en/specs/blue.png) |
| Pad SE LTE | UK | [OPD2420](https://www.oppo.com/uk/accessories/oppo-pad-se/specs-lte/) | Twilight Blue | `oppo_pad_se_lte_twilight_blue` | [Photo](https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/oppo-pad-se-en/specs/blue.png) |
| Pad 5 Wi-Fi | UK | [OPD2502](https://www.oppo.com/uk/accessories/oppo-pad-5/specs-wifi/) | Starlight Black | `oppo_pad_5_wifi_starlight_black` | [Photo](https://www.oppo.com/content/dam/oppo_com/common/mkt/v2-2/oppo-pad-5-en/product/black.png) |

The front drawings use a common landscape scale. Chassis width × height in millimetres is 255.12 × 188.04 for Neo, 268.66 × 195.06 for 3 Pro, 254.91 × 166.46 for SE and 266.01 × 192.77 for Pad 5. Panel proportions follow OPPO's diagonal and resolution. The long-edge camera sits above the panel. The frame colours are illustrative. Wi-Fi and LTE versions with the same front deliberately share artwork.

The selection covers only the listed variants. No Pad Air was included because its UK specification page did not identify the model number. Matte glass, storage capacity, cases and accessories have no separate drawing.

## Companion sensors

Install the [Android Companion app](https://companion.home-assistant.io/docs/core/sensors/#battery-sensors) on the tablet. Map its Battery State and Battery Level sensors, or select its single mobile app device. Replace these IDs with yours.

```yaml
type: custom:appliance-phone-charger-card
model: oppo_pad_se_wifi_twilight_blue
entity: sensor.tablet_battery_state
battery_level: sensor.tablet_battery_level
title_layout: stacked
```

Android Companion defines [the two sensors](https://github.com/home-assistant/android/blob/5436c6dd977ccb0ea7a57bbfb9331304abb0c56f/common/src/main/kotlin/io/homeassistant/companion/android/common/sensors/BatterySensorManager.kt#L51-L76) and [the battery state mapping](https://github.com/home-assistant/android/blob/5436c6dd977ccb0ea7a57bbfb9331304abb0c56f/common/src/main/kotlin/io/homeassistant/companion/android/common/sensors/BatterySensorManager.kt#L457-L466). Only `charging` activates the symbolic bolt. Reduced motion and `animations: false` keep it still. Only `full` reports charged. The OPPO standby label covers `discharging` and `not_charging` and says nothing about screen activity.

The [percentage](https://github.com/home-assistant/android/blob/5436c6dd977ccb0ea7a57bbfb9331304abb0c56f/common/src/main/kotlin/io/homeassistant/companion/android/common/sensors/BatterySensorManager.kt#L250-L277) requires a whole number from 0 through 100 and a percent unit. Invalid readings clear independently. The card rejects assumed or restored reports, conflicting platform or sensor metadata and mismatched device IDs when supplied. The artwork does not read screen content, lock state, location or charger hardware. No power, presence, network activity, screen lock or charger state is inferred. It adds no commands.

## Browser previews

These captures use synthetic Companion reports in the compiled card. In the still examples the first row shows charging, discharging and full. The second shows not charging at zero percent, charging and unavailable. No live hardware was tested.

![320 px stacked cards](../oppo-pads-320.png)

![160 px stacked cards with reduced motion](../oppo-pads-160.png)
