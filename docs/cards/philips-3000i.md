# Philips 3000i air purifiers

Choose the exact suffix on the product label and manually map its Home Assistant fan. These two choices bring the [air-care catalogue](air-care-verified-category.md) to 40 native configurations, including 30 air purifiers and twelve Philips designs.

| Philips Home listing | Factory finish | Front reference | Model key |
|---|---|---|---|
| [AC3033/10 · Germany](https://www.home-appliances.philips/de/de/p/AC3033_10) | White, Grey | [Grey textile and white perforated body](https://dam.versuni.com/transform/webp2048x2048/d89713f4-1079-4757-9ed3-b7068703b7b8/Standard-Product-Photo-Philips-Series-3000i-Air-Purifier.webp) | `philips_ac3033_10` |
| [AC3039/10 · France](https://www.home-appliances.philips/fr/fr/p/AC3039_10) | Dark Grey | [Dark textile and perforated body](https://dam.versuni.com/transform/webp2048x2048/443ff638-bd99-4d11-b4f1-9df3ce28544a/Standard-Product-Photo-Philips-Air-Purifier-3000i-Series-AC3039_10.webp) | `philips_ac3039_10` |

Both fronts follow the 290 × 645 mm body with an inset rectangular badge. The French listing calls the colour *Gris foncé* in its specifications and uses *noir* in the sales title. These refer to one SKU.

```yaml
type: custom:appliance-air-purifier-card
model: philips_ac3033_10
entity: fan.study_purifier
```

The original SVG faces forward by default. Set `view: angled` for a raised view or `layout: compact` for a smaller card.
[Raised view at 160 px](../philips-3000i-160-angled.png) · [Raised view at 320 px](../philips-3000i-320-angled.png)

## What the card reports

First configure the [community Philips AirPurifier CoAP integration](https://github.com/kongo09/philips-airpurifier-coap/tree/589e7abd917156d1a2af1f45b4e43dd70a606f3b) and confirm the purifier exposes a working `fan.*` entity. Select that entity directly. A smart plug or particulate sensor alone cannot supply the fan reports. The integration maps [both model families](https://github.com/kongo09/philips-airpurifier-coap/blob/589e7abd917156d1a2af1f45b4e43dd70a606f3b/custom_components/philips_airpurifier_coap/philips.py#L1066-L1138) to the same fan contract. The integration may report only the six-character model, so the finish stays a manual choice.

* The status dot pulses only for a reported `on` while visible with motion enabled. The enclosure stays still. Reduced motion and `animations: false` disable the pulse.
* The card shows a reported preset or [reported percentage](https://github.com/kongo09/philips-airpurifier-coap/blob/589e7abd917156d1a2af1f45b4e43dd70a606f3b/custom_components/philips_airpurifier_coap/philips.py#L351-L364). Simultaneous values must agree (sleep 25%, `speed_1` 50%, `speed_2` 75%, turbo 100%). Neither `auto` nor `sleep_allergy` has a fixed percentage. Neither field supplies the other.
* Off, unknown, unavailable, assumed or restored reports clear the readings. Conflicting platform, device or model metadata suppresses status reporting. No commands, airflow estimates, power readings, air-quality colours or filter estimates are added.

## Browser examples

The built card uses synthetic Home Assistant reports here. No physical purifier was tested.

![Both 3000i cards changing preset and losing reports](../philips-3000i.gif)

| Card width | Front | Reduced motion | Unknown and unavailable |
|---|---|---|---|
| 160 px | [Compact](../philips-3000i-160.png) | [Static](../philips-3000i-160-reduced.png) | [Missing reports](../philips-3000i-160-states.png) |
| 320 px | [Normal](../philips-3000i-320.png) | [Static](../philips-3000i-320-reduced.png) | [Missing reports](../philips-3000i-320-states.png) |
