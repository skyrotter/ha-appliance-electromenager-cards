# Philips PureProtect 3200 and PureProtect Pro 4200

Choose the exact model and finish in the [air purifier card](air-purifier.md). These four cylindrical purifiers measure **285 × 285 × 520 mm** (width × depth × height). The default front drawing shows the ribbed intake, badge, upper rim and base. The angled view reveals the top panel.

| Philips Home model and specifications | Factory finish | Model selector |
| --- | --- | --- |
| [3200 AC3220/10, UK](https://www.home-appliances.philips/gb/en/p/AC3220_10) | Silver and Arctic White | `philips_ac3220_10` |
| [3200 AC3221/13, Germany](https://www.home-appliances.philips/de/de/p/AC3221_13) | Dark Grey | `philips_ac3221_13` |
| [Pro 4200 AC4220/12, Netherlands](https://www.home-appliances.philips/nl/nl/p/AC4220_12) | Supernova Silver | `philips_ac4220_12` |
| [Pro 4200 AC4221/11, Germany](https://www.home-appliances.philips/de/de/p/AC4221_11) | Metallic Black | `philips_ac4221_11` |

![Actual cards using synthetic fan reports at 320 pixels each](../philips-pureprotect.gif)

## Configuration

Map the fan entity from the community [Philips AirPurifier CoAP integration](https://github.com/kongo09/philips-airpurifier-coap/blob/589e7abd917156d1a2af1f45b4e43dd70a606f3b/README.md#L82-L109). Replace the example ID with your own. Check the full product number on the purifier if the integration supplies only the six-character family code.

```yaml
type: custom:appliance-air-purifier-card
model: philips_ac3220_10
entity: fan.example_pureprotect
view: front
```

Use `view: angled` for the upper panel, `layout: compact` for smaller tiles or `animations: false` to disable the status pulse. Reduced motion also keeps the badge still.

![Compact cards with simulated auto, medium, turbo and sleep reports at 160 pixels each](../philips-pureprotect-160.png)

## What the reports mean

- The badge follows the [reported power state](https://github.com/kongo09/philips-airpurifier-coap/blob/589e7abd917156d1a2af1f45b4e43dd70a606f3b/custom_components/philips_airpurifier_coap/philips.py#L242-L245). Only the dashboard dot pulses when on. Airflow, motor rotation, air quality, physical lighting and filter life cannot be determined from that report.
- The [3200 models](https://github.com/kongo09/philips-airpurifier-coap/blob/589e7abd917156d1a2af1f45b4e43dd70a606f3b/custom_components/philips_airpurifier_coap/philips.py#L1153-L1163) and [4200 models](https://github.com/kongo09/philips-airpurifier-coap/blob/589e7abd917156d1a2af1f45b4e43dd70a606f3b/custom_components/philips_airpurifier_coap/philips.py#L1678-L1690) inherit the same [mode definitions](https://github.com/kongo09/philips-airpurifier-coap/blob/589e7abd917156d1a2af1f45b4e43dd70a606f3b/custom_components/philips_airpurifier_coap/philips.py#L827-L869). A single mode field identifies either a preset (auto, medium, turbo or sleep) or a manual speed. The [percentage conversion](https://github.com/kongo09/philips-airpurifier-coap/blob/589e7abd917156d1a2af1f45b4e43dd70a606f3b/custom_components/philips_airpurifier_coap/philips.py#L351-L363) gives 20, 40, 60, 80 or 100 percent for the five manual settings.
- When present, [Home Assistant fan capabilities](https://github.com/home-assistant/core/blob/519d9d22e6aeb8830f12d45400016d280f2170b1/homeassistant/components/fan/const.py#L44-L50) and the advertised preset list must agree. Conflicting or unsupported readings leave the tiles blank. Off, unknown, restored and unavailable reports clear previous values. Explicit platform or model mismatches show unavailable.
- These profiles are read-only. They send no fan commands. The illustrations and previews use synthetic Home Assistant states.
