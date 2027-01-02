# TempPro Bluetooth room thermometers

Home Assistant calls the integration **ThermoPro**. Choose the exact model printed on the meter in the [room climate card](room-climate.md). Its 65 styles include 45 native choices.

| Manufacturer listing | Finish and front reference | Display order | `variant` |
|---|---|---|---|
| [TP357](https://temppro.com/products/tp357-bluetooth-hygrometer-thermometer) | [White, square inset screen](https://cdn.shopify.com/s/files/1/0702/6589/6996/files/TP357_-5.jpg?v=1792397016) | Temperature above humidity | `thermopro_tp357_white` |
| [TP358](https://temppro.com/products/tp358-bluetooth-indoor-thermometer-hygrometer) | [White case with black bezel](https://cdn.shopify.com/s/files/1/0702/6589/6996/files/tp358-1.webp?v=1780278104) | Humidity above temperature | `thermopro_tp358_white_black` |
| [TP359](https://temppro.com/products/tp359-bluetooth-indoor-hygrometer-thermometer) | [White rounded case with lower touch strip](https://cdn.shopify.com/s/files/1/0702/6589/6996/files/TP359_-2.jpg?v=1792397820) | Humidity above temperature | `thermopro_tp359_white` |

## Setup

Configure [ThermoPro](https://www.home-assistant.io/integrations/thermopro/) with Bluetooth coverage. The integration lists all three models. Verify your sensor values in Home Assistant, then replace the example IDs below with entities from one device. Alternatively, select one device in the editor to discover its sensors by class.

```yaml
type: custom:appliance-room-climate-card
variant: thermopro_tp358_white_black
entity_temperature: sensor.study_temperature
entity_humidity: sensor.study_humidity
entity_battery: sensor.study_battery
```

Manual assignments take priority. Use `entity_battery: false` to omit battery discovery, `temperature_unit: F` for Fahrenheit or `animations: false` to disable the brief blue cue below the case. Reduced motion also disables the cue. Tap the drawing for more information.

## Reading limits

- The card uses Home Assistant's [temperature, humidity and battery sensors](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/thermopro/sensor.py#L37-L71). It shows temperature to one decimal and whole percent humidity. Battery appears separately below the illustration.
- The [pinned decoder](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/thermopro/manifest.json) reads [the Bluetooth model name](https://github.com/bluetooth-devices/thermopro-ble/blob/4e418b002eeb7c3b72e65a5738170579bbe151f6/src/thermopro_ble/parser.py#L126-L139) and [TP3 measurements](https://github.com/bluetooth-devices/thermopro-ble/blob/4e418b002eeb7c3b72e65a5738170579bbe151f6/src/thermopro_ble/parser.py#L208-L228). Its battery percentage is a [coarse level of 1%, 50% or 100%](https://github.com/bluetooth-devices/thermopro-ble/blob/4e418b002eeb7c3b72e65a5738170579bbe151f6/src/thermopro_ble/parser.py#L25-L29). The card displays the supplied value without estimating charge.
- Missing, assumed, restored or incompatible readings clear independently. The card checks sensor class and units and rejects conflicting integration, manufacturer, model or device metadata. Verify assignments manually when registry data is absent. TP357S is a different model.
- The fronts use neutral LCD colours. They omit clock, historical extremes, backlight state and comfort labels. The drawings send no device commands.

## Examples

The actual card renders synthetic Home Assistant reports. No physical meter was tested.

![Three TempPro fronts with changing and unavailable readings](../thermopro-ble-320.gif)

| Width | Changes | Front | Reduced motion | Missing readings |
|---|---|---|---|---|
| 160 px | [GIF](../thermopro-ble-160.gif) | [Compact](../thermopro-ble-160.png) | [Static](../thermopro-ble-160-reduced.png) | [Unavailable](../thermopro-ble-160-states.png) |
| 320 px | [GIF](../thermopro-ble-320.gif) | [Normal](../thermopro-ble-320.png) | [Static](../thermopro-ble-320-reduced.png) | [Unavailable](../thermopro-ble-320-states.png) |
