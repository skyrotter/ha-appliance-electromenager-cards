# Haier and Hoover hOn exact oven models

The oven hOn source [On binary sensor](https://github.com/poweredbycoffee/hon/blob/bbbe0b6919b5262e3ea2a8dc551926fb09310533/custom_components/hon/binary_sensor.py#L108-L125) is `attributes.parameters.onOffStatus` class running; this means actually on, **not independently reported active heating, preheat, fan or cooking**. The rendering pulses a symbolic on-status line only. No actual heat/fan/element/steam animation. Actual OFF, unavailable, unknown and unmapped still. [Oven sensor source](https://github.com/poweredbycoffee/hon/blob/bbbe0b6919b5262e3ea2a8dc551926fb09310533/custom_components/hon/sensor.py#L285-L315) has separate temp/tempSel/remainingTimeMM; explicit measured input must be a temperature-class sensor with genuine units, target input number with genuine units. If integration's native temp has no unit/class, use an actual verified temperature-class/unit HA sensor or omit; never invent units. Time and program alone do not imply running. No generated start/stop/power action or second cavity; stale side/cavities config retains exact verified front.

| Exact model | OEM and frontal source | Appearance |
|---|---|---|
| `haier_hwo60sm2f3xh` | [OEM connected exact 33703247](https://www.haier-europe.com/es_ES/products/33703247-hwo60sm2f3xh), [OEM straight-on photo](https://cdn.shopify.com/s/files/1/0950/6750/4919/files/28_33703247_16_01_f_hwo60sm2f3xh-L.jpg?v=1798712162) | 595×595 full-height single cavity; stainless upper/lower framing, central recessed touch display and rotary, long silver handle marked Haier, black glass. |
| `hoover_hsot3161wg_wifi` | [33703404 HSOT3161WG WIFI](https://docgenerator.candy.it/docgenerator/productdetails?lan=EN&mkt=it&sku=33703404) · [supplier EPREL identity](https://eprel.ec.europa.eu/fiches/ovens/Fiche_974916_ES.pdf) | White full-height single cavity, white glass surround, two bluish-grey knobs, centre black display, metal handle. |

The hOn running-class on/off binary reports enablement, not heat, fan or program. Explicit actual temperature and target sensors only; not cycle completion or power-based heating. No commands.

[Haier runtime example](../roadmap-haier-02-oven.gif) · [Hoover runtime example](../roadmap-candy-hoover-01-oven.gif).
