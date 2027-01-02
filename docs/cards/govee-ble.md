# Govee Bluetooth room thermometers

The [room climate card](room-climate.md) has 60 styles including 40 native choices. Select one of these three front views using the model on the back of your thermometer and its physical finish. Bluetooth identifies the model. Choose the colour manually.

| Govee product reference | Front and finish | `variant` |
|---|---|---|
| [H5075 · EU](https://eu.govee.com/products/govee-bluetooth-hygrometer-thermometer-h5075) | [Black face, white case, green-grey LCD](https://cdn.shopify.com/s/files/1/0558/4712/5176/files/1pack.jpg?v=1693301843) | `govee_h5075_white` |
| [GoveeLife H5104 · UK white](https://uk.govee.com/products/refurbished-bluetooth-hygrometer-thermometer-white) | [White surround and lower lip](https://cdn.shopify.com/s/files/1/0560/4730/4877/files/H5104_W_1_d2715486-693f-42e3-90fe-b7f1404971a2.jpg?v=1704435740) | `govee_h5104_white` |
| [GoveeLife H5104 · UK black](https://uk.govee.com/products/refurbished-bluetooth-hygrometer-thermometer-black) | [Black surround and lower lip](https://cdn.shopify.com/s/files/1/0560/4730/4877/files/H5104_B_1_cb818aac-9e22-4309-9f9e-c0ae10034364.jpg?v=1704436338) | `govee_h5104_black` |

## Setup

Configure [Govee Bluetooth](https://www.home-assistant.io/integrations/govee_ble/) with a Bluetooth adapter or proxy in range. The H5075 requires [active scanning](https://github.com/bluetooth-devices/govee-ble/blob/9760ff0f5b2a7964c950264499b3d666f3dff858/src/govee_ble/parser.py#L165). Verify the model and the measurements in Home Assistant before choosing a variant. Replace these example IDs with sensors from the same thermometer.

```yaml
type: custom:appliance-room-climate-card
variant: govee_h5104_white
entity_temperature: sensor.study_temperature
entity_humidity: sensor.study_humidity
entity_battery: sensor.study_battery
```

Alternatively, select a single device in the editor and let the card find each sensor by class. Explicit mappings take priority. Set `entity_battery: false` to omit battery discovery. The sensor illustration opens more information and sends no device commands.

## What is displayed

[Home Assistant Core](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/govee_ble/sensor.py#L37-L55) supplies temperature, relative humidity and battery. Its [pinned decoder](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/govee_ble/manifest.json) includes advertisement tests for [H5075](https://github.com/bluetooth-devices/govee-ble/blob/9760ff0f5b2a7964c950264499b3d666f3dff858/tests/test_parser.py#L1886-L1989) and [H5104](https://github.com/bluetooth-devices/govee-ble/blob/9760ff0f5b2a7964c950264499b3d666f3dff858/tests/test_parser.py#L1345-L1403).

- The original front shows current temperature to one decimal and humidity to the nearest percent. Set `temperature_unit: F` for Fahrenheit. Battery appears below the device. The low-battery threshold defaults to 20%.
- Missing, assumed, restored, incompatible or unavailable values show dashes. The card checks sensor classes and units and rejects conflicting device, model and integration metadata. Verify manual assignments when the registry is absent. An ambiguous multi-model registry string cannot identify an exact H5104.
- The blue mark beneath the illustration briefly brightens on a new reading. Reduced motion and `animations: false` disable this cue. The display omits historical extremes, comfort labels, connection indicators and HVAC status.

## Examples

The built card uses synthetic Home Assistant readings here. No physical device was tested.

![Three Govee fronts updating and losing individual reports](../govee-ble.gif)

| Width | Reported readings | Reduced motion | Missing readings |
|---|---|---|---|
| 160 px | [Compact](../govee-ble-160.png) | [Static](../govee-ble-160-reduced.png) | [Unavailable](../govee-ble-160-states.png) |
| 320 px | [Normal](../govee-ble-320.png) | [Static](../govee-ble-320-reduced.png) | [Unavailable](../govee-ble-320-states.png) |
