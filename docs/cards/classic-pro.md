# Blueair Classic Pro UK

Choose the exact model on the appliance label. Both illustrations have a white body, dark top display band and static front indicator. The wider CP7i has dark feet and the taller CP9i has grey feet. The optional angled view shows the side grille.

| UK reference | SKU | H × W × D in mm | Model key |
| --- | --- | --- | --- |
| [Classic Pro CP7i](https://blueair.co.uk/products/classic-pro-cp7i) | 111762 | 599 × 500 × 252 | `blueair_classic_pro_cp7i_white` |
| [Classic Pro CP9i](https://blueair.co.uk/products/classic-pro-cp9i) | 111763 | 900 × 500 × 250 | `blueair_classic_pro_cp9i_white` |

## Set up the card

Pair the purifier in the Blueair app. Install the [community Blueair integration](https://github.com/dahlb/ha_blueair/blob/aa1f349a3db774ee56035382244f0c813d2cb6c9/README.md#L39-L65) and sign in with your Blueair account and account region. Both models use its AWS cloud connection. Select the individual purifier's fan and model in the air purifier editor or replace the entity below.

```yaml
type: custom:appliance-air-purifier-card
model: blueair_classic_pro_cp7i_white
entity: fan.study
```

The front is the default. Add `view: angled` for the side detail, `layout: compact` for a small tile or `animations: false` for a static badge.

The [Blueair API map](https://github.com/dahlb/blueair_api/blob/7762f48d81223a288e764a8175baf8aa4266dbdd/src/blueair_api/sku_map.py#L106-L126) links both UK SKUs to their Classic Pro names. The card rejects conflicting device, platform, manufacturer and model metadata. Check the mapping yourself when registry details are incomplete.

## What the card reports

The fan's explicit on or off state comes from the integration's [standby handling](https://github.com/dahlb/ha_blueair/blob/aa1f349a3db774ee56035382244f0c813d2cb6c9/custom_components/ha_blueair/coordinator_device_aws.py#L54-L71). An on badge can pulse unless offscreen or reduced motion is active. Unknown, unavailable, assumed and restored states clear the readings.

While on, the card shows an advertised and active auto or night preset, or an integer [fan percentage](https://github.com/dahlb/ha_blueair/blob/aa1f349a3db774ee56035382244f0c813d2cb6c9/custom_components/ha_blueair/fan.py#L417-L429) from 1 to 100 when no preset is active. Unsupported features stay hidden. Night depends on integration settings. The display is read-only. No airflow, air quality, disinfection, filter condition, safety or physical LED state is inferred.

## Browser examples

These are actual card renders with synthetic fan reports. CP7i appears on the left and CP9i on the right.

![Compact front views](../classic-pro-160.png)

| Card width | Animation | Front | Angled | Reduced motion | Unknown and unavailable |
| --- | --- | --- | --- | --- | --- |
| 160 px | [GIF](../classic-pro-160.gif) | [PNG](../classic-pro-160.png) | [PNG](../classic-pro-160-angled.png) | [PNG](../classic-pro-160-reduced.png) | [PNG](../classic-pro-160-states.png) |
| 320 px | [GIF](../classic-pro-320.gif) | [PNG](../classic-pro-320.png) | [PNG](../classic-pro-320-angled.png) | [PNG](../classic-pro-320-reduced.png) | [PNG](../classic-pro-320-states.png) |
