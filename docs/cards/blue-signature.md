# Blueair Blue Signature UK

Match the appliance label and finish in the air purifier editor. The table links each UK SKU to its manufacturer photos. The default front shows the fabric body and horizontal grille. The raised view reveals the tabletop. The drawings use the listed height and diameter, with approximate textile colours and the standard base.

| Model | Height × diameter (cm) | Nordic Fog SKU | Midnight SKU |
| --- | --- | --- | --- |
| Small SP1i | 34.8 × 23.88 | [114954](https://blueair.co.uk/products/blue-signature-small-nordic-fog) | [114953](https://blueair.co.uk/products/blue-signature-small-midnight) |
| Medium SP3i | 49 × 30 | [113861](https://blueair.co.uk/products/blue-signature-sp3i-nordic-fog) | [113859](https://blueair.co.uk/products/blue-signature-sp3i-midnight) |
| Large SP4i | 44 × 40 | [112931](https://blueair.co.uk/products/blue-signature) | [112932](https://blueair.co.uk/products/blue-signature-midnight) |

## Connect a device

Pair the unit in the Blueair app. Install the [community Blueair integration](https://github.com/dahlb/ha_blueair/blob/aa1f349a3db774ee56035382244f0c813d2cb6c9/README.md#L39-L65) and sign in with your account and region. This requires cloud access. Choose the individual device's fan in the editor or replace the example entity below.

```yaml
type: custom:appliance-air-purifier-card
model: blueair_signature_sp3i_fog
entity: fan.study
```

Model keys follow `blueair_signature_<size>_<finish>`. Use `sp1i`, `sp3i` or `sp4i` and either `fog` or `midnight`. Add `view: angled` for the raised view or `layout: compact` for a small tile.

The [API model table](https://github.com/dahlb/blueair_api/blob/7762f48d81223a288e764a8175baf8aa4266dbdd/src/blueair_api/sku_map.py#L52-L105) associates both finishes with the same registry name for each size. Select the fabric manually. The card rejects conflicting platform, manufacturer, device, model and SKU records when supplied. Check the mapping yourself where registry details are missing.

## Reading the card

The badge follows the fan's reported on/off state. Unknown, unavailable, assumed and restored reports clear active readings. Only an on report can pulse. Reduced motion, offscreen cards and `animations: false` stop that pulse.

The [Signature fan integration](https://github.com/dahlb/ha_blueair/blob/aa1f349a3db774ee56035382244f0c813d2cb6c9/custom_components/ha_blueair/fan.py#L335-L347) exposes [four mode labels](https://github.com/dahlb/blueair_api/blob/7762f48d81223a288e764a8175baf8aa4266dbdd/src/blueair_api/device_aws.py#L176-L181). While on, the card shows the current mode only if advertised in `preset_modes`. Only `manual_fan` can also show an explicit integer percentage from 1 to 100. Auto, night, eco and an unconfirmed mode suppress speed. Explicitly unsupported features stay hidden.

This card sends no commands. It makes no claims about airflow, health, safety, filter condition, air quality or the device's physical indicators.

## Examples

These browser captures use the built card with synthetic fan reports. Rows follow the size table with Nordic Fog on the left.

![Compact front views](../blue-signature-160.png)

| Card width | Animation | Front | Raised | Reduced motion | Unknown and unavailable |
| --- | --- | --- | --- | --- | --- |
| 160 px | [GIF](../blue-signature-160.gif) | [PNG](../blue-signature-160.png) | [PNG](../blue-signature-160-angled.png) | [PNG](../blue-signature-160-reduced.png) | [PNG](../blue-signature-160-states.png) |
| 320 px | [GIF](../blue-signature-320.gif) | [PNG](../blue-signature-320.png) | [PNG](../blue-signature-320-angled.png) | [PNG](../blue-signature-320-reduced.png) | [PNG](../blue-signature-320-states.png) |
