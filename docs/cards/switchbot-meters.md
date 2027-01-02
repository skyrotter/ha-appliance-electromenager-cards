# SwitchBot Meter and Meter Plus

Choose the front that matches your device on the [room climate card](room-climate.md). The picker includes 62 styles, with 42 native choices. The SKUs below identify single packs on the international SwitchBot store.

| Product | Single-pack SKU | Finish and front reference | Bluetooth model | `variant` |
|---|---|---|---|---|
| [Meter](https://www.switch-bot.com/products/switchbot-meter) | 860038001772 | [White, 55 × 55 mm, inset square LCD](https://www.switch-bot.com/cdn/shop/files/switchbot-meter-141326_1200x1200.jpg?v=1721717541) | `WoSensorTH` | `switchbot_meter_white` |
| [Meter Plus](https://www.switch-bot.com/products/switchbot-meter-plus) | 850007706944 | [White, 64.5 × 79 mm, rounded LCD](https://www.switch-bot.com/cdn/shop/files/switchbot-meter-plus-372590_1200x1200.jpg?v=1720774317) | `WoMeterPlus` | `switchbot_meter_plus_white` |

## Setup

Configure [SwitchBot Bluetooth](https://www.home-assistant.io/integrations/switchbot/) with a Bluetooth adapter or proxy in range. Verify that Home Assistant receives updates. Select one device in the editor to find sensors by class, or supply explicit IDs from the same meter.

```yaml
type: custom:appliance-room-climate-card
variant: switchbot_meter_plus_white
entity_temperature: sensor.study_temperature
entity_humidity: sensor.study_humidity
entity_battery: sensor.study_battery
```

Explicit fields take priority. Set `entity_battery: false` to skip battery discovery. SwitchBot Cloud entities, Meter Pro and the outdoor sensor are outside this mapping.

## How reports appear

- The upper row displays temperature to one decimal and the lower row displays whole percent humidity. Use `temperature_unit: F` for Fahrenheit. Battery appears below the drawing when mapped. The low-battery threshold defaults to 20%.
- Each absent, unknown, unavailable, assumed, restored or invalid measurement clears independently. The card checks device classes and units. It rejects mismatched platform, manufacturer or model metadata and prevents readings from different registered devices being combined. Verify manual mappings when registry details are absent.
- A short blue cue under the case marks a changed reading. Reduced motion and `animations: false` disable it. The physical comfort icon and radio indicators are omitted. Tapping the drawing opens more information. The card sends no commands.

Home Assistant Core 2026.12.4 lists [both device types](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/switchbot/const.py#L158-L160), [registry fields](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/switchbot/entity.py#L50-L55) and [sensor roles and units](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/switchbot/sensor.py#L67-L103). Its [pinned PySwitchbot version](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/switchbot/manifest.json) supplies the [model names](https://github.com/Danielhiversen/pySwitchbot/blob/ec86aa058909d2e4f60233e0271ff0fb5e2f5e28/switchbot/const/__init__.py#L74-L75) and [Bluetooth advertisement decoder](https://github.com/Danielhiversen/pySwitchbot/blob/ec86aa058909d2e4f60233e0271ff0fb5e2f5e28/switchbot/adv_parser.py#L169-L192).

## Browser examples

These captures use the built card and synthetic Home Assistant reports. No physical meter was tested.

![Meter and Meter Plus changing readings and availability](../switchbot-meters.gif)

| Width | Reported readings | Reduced motion | Missing readings |
|---|---|---|---|
| 160 px | [Compact](../switchbot-meters-160.png) | [Static](../switchbot-meters-160-reduced.png) | [Unavailable](../switchbot-meters-160-states.png) |
| 320 px | [Normal](../switchbot-meters-320.png) | [Static](../switchbot-meters-320-reduced.png) | [Unavailable](../switchbot-meters-320-states.png) |
