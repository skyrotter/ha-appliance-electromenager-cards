# Blueair DustMagnet 5240i

| UK model | SKU | Appearance | Model key |
| --- | --- | --- | --- |
| [DustMagnet 5240i](https://blueair.co.uk/products/dustmagnet-5240i) | 105924 | Grey fabric, white frame and tabletop, grey legs | `blueair_dustmagnet_5240i_grey` |

The finish description follows the UK product photos. The illustration uses the listed 22 × 12 × 12 proportions. The default view faces the fabric panel. Set `view: angled` to show the ribbed side. The [API SKU table](https://github.com/dahlb/blueair_api/blob/7762f48d81223a288e764a8175baf8aa4266dbdd/src/blueair_api/sku_map.py#L183-L195) maps 105924 to Blueair DustMagnet 5240i. Other DustMagnet models have separate identities.

## Setup

Pair the purifier in the Blueair app. Install the [community Blueair cloud integration](https://github.com/dahlb/ha_blueair/blob/aa1f349a3db774ee56035382244f0c813d2cb6c9/README.md#L39-L65) and sign in with your Blueair account and region. Select the 5240i and its individual fan entity in the air purifier editor. For YAML, replace the example fan with the one on your device.

```yaml
type: custom:appliance-air-purifier-card
model: blueair_dustmagnet_5240i_grey
entity: fan.study
```

Use `layout: compact` for smaller cards. Check the device label and entity manually if registry information is incomplete. Conflicting integration platform, device, manufacturer and model records suppress the report.

## What appears

The card follows the reported fan on/off state. While on, it can show [auto or night](https://github.com/dahlb/ha_blueair/blob/aa1f349a3db774ee56035382244f0c813d2cb6c9/custom_components/ha_blueair/fan.py#L152-L192) only when the fan advertises and reports that preset. Without an active preset, an explicit [integer fan percentage](https://github.com/dahlb/ha_blueair/blob/aa1f349a3db774ee56035382244f0c813d2cb6c9/custom_components/ha_blueair/fan.py#L651-L661) from 1 to 100 can appear. Unsupported features stay hidden. Unknown, unavailable, assumed and restored reports clear active readings.

Only the on badge pulses. Reduced motion, offscreen cards and `animations: false` stop the pulse. The illustration stays static. The card issues no commands and makes no claims about airflow, filter condition, air quality, health or safety.

## Examples

These captures use the built card with synthetic fan reports. The GIFs cycle through speed, off, unavailable, unknown, night and auto.

![DustMagnet compact example](../dustmagnet-160.gif)

| Card width | Animation | Front | Angled | Reduced motion | Unavailable |
| --- | --- | --- | --- | --- | --- |
| 160 px | [GIF](../dustmagnet-160.gif) | [PNG](../dustmagnet-160.png) | [PNG](../dustmagnet-160-angled.png) | [PNG](../dustmagnet-160-reduced.png) | [PNG](../dustmagnet-160-states.png) |
| 320 px | [GIF](../dustmagnet-320.gif) | [PNG](../dustmagnet-320.png) | [PNG](../dustmagnet-320-angled.png) | [PNG](../dustmagnet-320-reduced.png) | [PNG](../dustmagnet-320-states.png) |
