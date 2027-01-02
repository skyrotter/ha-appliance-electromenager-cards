# Philips 2000i air purifiers

Choose the exact suffix on the product label and manually map its Home Assistant fan. These two choices bring the [air-care catalogue](air-care-verified-category.md) to 38 native configurations, including 28 air purifiers and ten Philips designs.

| Philips Home listing | Factory finish | Front reference | Model key |
|---|---|---|---|
| [AC2936/33 · UK](https://www.home-appliances.philips/gb/en/p/AC2936_33) | White, Grey | [Grey cap and perforated white barrel](https://dam.versuni.com/transform/webp2048x2048/d77f6b5f-2872-49c6-be54-b902cbaada54/Standard-Product-Photo-Philips-Air-Purifier-2000i-Series-AC2936_33.webp) | `philips_ac2936_33` |
| [AC2959/53 · Hungary](https://www.home-appliances.philips/hu/hu/p/AC2959_53) | Medium Grey, Dark Grey | [Recessed dark centre and perforated sides](https://dam.versuni.com/transform/webp2048x2048/1df4f14c-9ce7-4311-a472-e34ea8948a92/Standard-Product-Photo-Philips-Air-Purifier-2000i-Series.webp) | `philips_ac2959_53` |

```yaml
type: custom:appliance-air-purifier-card
model: philips_ac2936_33
entity: fan.study_purifier
```

The original SVG faces forward by default. Set `view: angled` for a raised view or `layout: compact` for a smaller card.

## What the card reports

The community Philips AirPurifier CoAP integration maps [both model families](https://github.com/kongo09/philips-airpurifier-coap/blob/589e7abd917156d1a2af1f45b4e43dd70a606f3b/custom_components/philips_airpurifier_coap/philips.py#L1032-L1063) to the same fan contract. The integration may report only the six-character model, so the finish stays a manual choice.

* The status dot pulses only for a reported `on` while visible with motion enabled. The enclosure stays still. Reduced motion and `animations: false` disable the pulse.
* The card shows a reported preset or [reported percentage](https://github.com/kongo09/philips-airpurifier-coap/blob/589e7abd917156d1a2af1f45b4e43dd70a606f3b/custom_components/philips_airpurifier_coap/philips.py#L351-L364). Simultaneous values must agree (sleep 33%, gentle 66%, turbo 100%). Auto has no fixed percentage. Neither field supplies the other.
* Off, unknown, unavailable, assumed or restored reports clear the readings. Conflicting platform, device or model metadata suppresses status reporting. No commands, airflow estimates, power readings, air-quality colours or filter estimates are added.

## Browser examples

The built card uses synthetic Home Assistant reports here. No physical purifier was tested.

![Both 2000i cards changing preset and losing reports](../philips-2000i.gif)

| Card width | Front | Reduced motion | Unknown and unavailable |
|---|---|---|---|
| 160 px | [Compact](../philips-2000i-160.png) | [Static](../philips-2000i-160-reduced.png) | [Missing reports](../philips-2000i-160-states.png) |
| 320 px | [Normal](../philips-2000i-320.png) | [Static](../philips-2000i-320-reduced.png) | [Missing reports](../philips-2000i-320-states.png) |
