# Philips PureProtect Mini 900 and Quiet 2200

Use the [air purifier card](air-purifier.md) with the fan from the community [Philips AirPurifier CoAP integration](https://github.com/kongo09/philips-airpurifier-coap/blob/589e7abd917156d1a2af1f45b4e43dd70a606f3b/README.md#L82-L109). Select the exact printed model and substitute your own fan entity.

```yaml
type: custom:appliance-air-purifier-card
model: philips_ac0951_13
entity: fan.example_purifier
view: front
layout: compact
```

| Philips Home listing | Factory finish | Model key |
|---|---|---|
| [Mini AC0950/10 UK](https://www.home-appliances.philips/gb/en/p/AC0950_10) · [German specifications](https://www.home-appliances.philips/de/de/p/AC0950_10) | Arctic White | `philips_ac0950_10` |
| [Mini AC0951/13 UK](https://www.home-appliances.philips/gb/en/p/AC0951_13) | Charcoal Grey | `philips_ac0951_13` |
| [Quiet AC2210/10 Germany](https://www.home-appliances.philips/de/de/p/AC2210_10) | Arctic White | `philips_ac2210_10` |
| [Quiet AC2220/10 UK](https://www.home-appliances.philips/gb/en/p/AC2220_10) | Arctic White | `philips_ac2220_10` |

The Mini measures 24 × 23.8 × 36.4 cm. Philips lists the Quiet dimensions as 48.6 × 28 × 28 cm. The illustrations follow the upright product photos, with the longest dimension vertical. The German AC2210 listing uses an AC2220 product image. Both Quiet codes share one white enclosure drawing. No additional hardware or colour difference is assumed.

## Read-only reports

The integration lists all four base model codes. Check that the installed firmware supports local encrypted CoAP and that a working fan entity exists. The community compatibility list does not establish physical testing of every regional suffix.

- The badge follows [reported power](https://github.com/kongo09/philips-airpurifier-coap/blob/589e7abd917156d1a2af1f45b4e43dd70a606f3b/custom_components/philips_airpurifier_coap/philips.py#L242-L245). Only the dashboard dot pulses. Reduced motion, offscreen visibility and `animations: false` suppress the pulse. The drawing stays still. No physical airflow, illumination or air quality is inferred.
- [Mini profiles](https://github.com/kongo09/philips-airpurifier-coap/blob/589e7abd917156d1a2af1f45b4e43dd70a606f3b/custom_components/philips_airpurifier_coap/philips.py#L588-L664) may report both preset and speed. The compatible pairs are sleep with 33%, medium with 66% and turbo with 100%. Auto can appear without a percentage. Each tile requires its own reported value. See the [integration percentage conversion](https://github.com/kongo09/philips-airpurifier-coap/blob/589e7abd917156d1a2af1f45b4e43dd70a606f3b/custom_components/philips_airpurifier_coap/philips.py#L351-L364) and [Home Assistant rounding](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/util/percentage.py#L11-L31).
- [Quiet profiles](https://github.com/kongo09/philips-airpurifier-coap/blob/589e7abd917156d1a2af1f45b4e43dd70a606f3b/custom_components/philips_airpurifier_coap/philips.py#L827-L893) report a preset or one of 20%, 40%, 60%, 80% and 100%. Conflicting combinations leave the tiles blank.
- Explicit feature flags and advertised presets must agree. Off, unknown, unavailable, assumed or restored reports clear the tiles. Conflicting device, model or platform metadata prevents a positive report. There are no fan commands.

## Synthetic browser previews

These examples use simulated reports through the built card. No physical device or live installation was accessed. Use `view: angled` to show the upper grille.

| Width | Front | Angled and availability states | Reduced motion |
|---|---|---|---|
| 160 px | [Compact](../philips-compact-160-front.png) | [Angled](../philips-compact-160-angled.png) | [Static](../philips-compact-160-reduced.png) |
| 320 px | [Normal](../philips-compact-320-front.png) | [Angled](../philips-compact-320-angled.png) | [Static](../philips-compact-320-reduced.png) |
