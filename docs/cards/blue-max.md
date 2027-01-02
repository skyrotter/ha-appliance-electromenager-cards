# Blueair Blue Max UK

Choose the model printed on the appliance and the textile fitted to it. These three Wi-Fi purifiers have 12 combinations in the editor. The purifier picker now has 46 native and 12 legacy choices across brands.

| UK model and standard grey unit SKU | Optional pre-filter range | Limestone Beige | Moss Green | Seabed Blue |
| --- | --- | --- | --- | --- |
| [3250i](https://blueair.co.uk/products/blue-max-3250i) 110085 | [3250i textiles](https://blueair.co.uk/products/blue-max-3250i-pre-filter) | 110434 | 110443 | 110446 |
| [3350i](https://blueair.co.uk/products/blue-max-3350i) 110086 | [3350i textiles](https://blueair.co.uk/products/blue-max-3350i-pre-filter) | 110416 | 110444 | 110447 |
| [3450i](https://blueair.co.uk/products/blue-max-3450i) 110088 | [3450i textiles](https://blueair.co.uk/products/blue-max-3450i-pre-filter) | 110433 | 110445 | 110448 |

The last three columns identify separately sold covers. Grey describes the standard appearance in the UK product photos. The original illustrations follow the listed height-to-width proportions of 48.1 to 26.9, 19 to 12.5 and 55.3 to 31.8 respectively. Colours are approximate.

## Connect the fan

Pair the purifier in the Blueair app and set up the [community Blueair cloud integration](https://github.com/dahlb/ha_blueair/blob/aa1f349a3db774ee56035382244f0c813d2cb6c9/README.md#L39-L44) with your account. Select its individual fan in the air purifier editor. Replace the example entity with the one for that device.

```yaml
type: custom:appliance-air-purifier-card
model: blueair_max_3250i_grey
entity: fan.study
```

Use the key pattern `blueair_max_<model>_<cover>` with `3250i`, `3350i` or `3450i` and `grey`, `limestone`, `moss` or `seabed`. For example, `blueair_max_3450i_moss` selects the largest unit with Moss Green fabric. The front is standard. Set `view: angled` to see the grille from above, `layout: compact` for smaller tiles or `animations: false` for a static badge.

The [API SKU table](https://github.com/dahlb/blueair_api/blob/7762f48d81223a288e764a8175baf8aa4266dbdd/src/blueair_api/sku_map.py#L19-L38) maps these units to 411i, 311i and 311i+ Max respectively. The card rejects conflicting platform, device or model records. Verify the mapping manually when registry information is incomplete. The cover is always a manual choice.

## Reading the badge

The display follows the [integration's standby report](https://github.com/dahlb/ha_blueair/blob/aa1f349a3db774ee56035382244f0c813d2cb6c9/custom_components/ha_blueair/coordinator_device_aws.py#L54-L71) through the fan's on/off state. Unknown, unavailable, assumed and restored reports clear active readings. Only an on report can pulse the badge. Reduced motion and offscreen cards stop the pulse.

While on, the card shows an advertised, reported auto or night preset, or the [reported fan percentage](https://github.com/dahlb/ha_blueair/blob/aa1f349a3db774ee56035382244f0c813d2cb6c9/custom_components/ha_blueair/fan.py#L417-L429) from 1 to 100 as an integer when no preset is active. Explicitly unsupported features stay hidden. Night depends on integration settings. No controls are added. The card makes no claims about airflow, indicator lights, power, filter life or air quality.

## Browser examples

The built card renders synthetic fan reports here. Rows follow the table above, with grey first in each row.

![Blue Max examples](../blue-max-160.png)

| Card width | Animation | Front | Raised | Reduced motion | State changes |
| --- | --- | --- | --- | --- | --- |
| 160 px | [GIF](../blue-max-160.gif) | [PNG](../blue-max-160.png) | [PNG](../blue-max-160-angled.png) | [PNG](../blue-max-160-reduced.png) | [PNG](../blue-max-160-states.png) |
| 320 px | [GIF](../blue-max-320.gif) | [PNG](../blue-max-320.png) | [PNG](../blue-max-320-angled.png) | [PNG](../blue-max-320-reduced.png) | [PNG](../blue-max-320-states.png) |
