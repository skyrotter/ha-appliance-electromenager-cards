# Brother HL monochrome network printers

Brother's [UK specifications](https://support.brother.com/g/s/id/htmldoc/printer/cv_hll2460dw/uke/html/GUID-54D4812C-41E7-4CC4-BC10-F386912482D0_1.html?c=gb&lang=en&prod=hll2445dw_eu_as) list these models, their 356 × 183 × 360 mm cabinet (width × height × depth) and IPP/IPPS network protocols. All three UK product pages use the same photograph. The original front drawing shows the charcoal housing, inset front flap and recessed lower grip.

| Brother UK model | Card model | Manufacturer image |
|---|---|---|
| [HL-L2400DWE](https://support.brother.com/g/b/producttop.aspx?c=gb&lang=en&prod=hll2400dwe_eu) | `brother_hll2400dwe_svg` | [Charcoal](https://support.brother.com/g/b/img/product/hll2400dwe_eu.jpg) |
| [HL-L2445DW](https://support.brother.com/g/b/producttop.aspx?c=gb&lang=en&prod=hll2445dw_eu_as) | `brother_hll2445dw_svg` | [Charcoal](https://support.brother.com/g/b/img/product/hll2445dw_eu_as.jpg) |
| [HL-L2447DW](https://support.brother.com/g/b/producttop.aspx?c=gb&lang=en&prod=hll2447dw_eu) | `brother_hll2447dw_svg` | [Charcoal](https://support.brother.com/g/b/img/product/hll2447dw_eu.jpg) |

## Connect the card

Set up [Home Assistant IPP](https://www.home-assistant.io/integrations/ipp/) and replace the example IDs with the printer state and its black toner sensor. Omit `ink_black` if the printer does not report a remaining-toner percentage.

```yaml
type: custom:appliance-printer-card
model: brother_hll2445dw_svg
entity: sensor.office_printer
ink_black: sensor.office_black_toner
```

The [IPP printer sensor](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/ipp/sensor.py#L58-L74) reports `idle`, `printing` or `stopped`. The existing printer card maps these to standby, printing and failed. Stopped alone provides no specific fault diagnosis. The three dots below the cabinet pulse during reported printing and stay still with reduced motion or `animations: false`. The printer artwork remains static. There are no printer commands.

[Marker sensors](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/ipp/sensor.py#L154-L177) depend on the printer and firmware. The card accepts values from 0 through 100 percent, independently of printer activity. Leave drum life and waste capacity unmapped.

## Synthetic browser previews

Standby, printing and unavailable with stacked titles. These examples use manually mapped synthetic sensors.

![320 px each](../brother-hl-mono-320.png)

![160 px each](../brother-hl-mono-160.png)
