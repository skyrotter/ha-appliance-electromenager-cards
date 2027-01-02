# Brother UK colour LED multifunction printers

Nine exact models use the existing [printer card](printer.md). Select the front by model number. Map the printer state and only the toner sensors supplied by your own [Home Assistant IPP integration](https://www.home-assistant.io/integrations/ipp/). Device selection alone cannot determine the cartridge order.

```yaml
type: custom:appliance-printer-card
model: brother_dcpl3520cdw_svg
name: DCP-L3520CDW
entity: sensor.example_printer
ink_black: sensor.example_black_toner
ink_cyan: sensor.example_cyan_toner
ink_magenta: sensor.example_magenta_toner
ink_yellow: sensor.example_yellow_toner
```

Replace the example IDs. Omit unavailable channels. The existing `ink_*` fields hold measured toner percentages for these laser-class LED printers.

![Nine built cards with simulated IPP states and measured-value examples](../brother-led-mfp.gif)

[160 px examples with reduced motion](../brother-led-mfp-160.png). The previews use synthetic data and explicit model names. The animation highlights reported printing with dots below the cabinet. Paper, scanner, display and other hardware remain still. Reduced motion and `animations: false` stop the dots, and the card pauses animation offscreen.

## Exact UK models

Brother's [UK specifications](https://support.brother.com/g/s/id/htmldoc/mfc/cv_dcpl3520cdw/uke/html/GUID-F119590A-C4FB-4CB7-A6D1-FC0E8724BF3F_1.html?c=gb&lang=en&prod=dcpl3520cdw_eu_as) list all nine identifiers, their cabinet dimensions, display types and IPP/IPPS support in both network protocol tables. UK support pages group the two E editions with their respective standard models. They share factory artwork. The existing DCP-L3560CDW and MFC-L3760CDW retain their original entries.

| UK product | Model key | Width × height × depth in mm | Cabinet reference |
|---|---|---|---|
| [DCP-L3515CDW](https://support.brother.com/g/b/producttop.aspx?c=gb&lang=en&prod=dcpl3515cdw_eu) | `brother_dcpl3515cdw_svg` | 410 × 355 × 444 | [White and black, flat lid](https://support.brother.com/g/b/img/product/dcpl3515cdw_eu.jpg) |
| [DCP-L3520CDW](https://support.brother.com/g/b/producttop.aspx?c=gb&lang=en&prod=dcpl3520cdw_eu_as) | `brother_dcpl3520cdw_svg` | 410 × 355 × 444 | [White and black, flat lid](https://support.brother.com/g/b/img/product/dcpl3520cdw_eu_as.jpg) |
| [DCP-L3520CDWE](https://support.brother.com/g/b/producttop.aspx?c=gb&lang=en&prod=dcpl3520cdw_eu_as) | `brother_dcpl3520cdwe_svg` | 410 × 355 × 444 | [White and black, flat lid](https://support.brother.com/g/b/img/product/dcpl3520cdw_eu_as.jpg) |
| [DCP-L3527CDW](https://support.brother.com/g/b/producttop.aspx?c=gb&lang=en&prod=dcpl3527cdw_eu) | `brother_dcpl3527cdw_svg` | 410 × 355 × 444 | [White and black, flat lid](https://support.brother.com/g/b/img/product/dcpl3527cdw_eu.jpg) |
| [DCP-L3555CDW](https://support.brother.com/g/b/producttop.aspx?c=gb&lang=en&prod=dcpl3555cdw_eu) | `brother_dcpl3555cdw_svg` | 410 × 401 × 444 | [White and black, feeder](https://support.brother.com/g/b/img/product/dcpl3555cdw_eu.jpg) |
| [MFC-L3740CDW](https://support.brother.com/g/b/producttop.aspx?c=gb&lang=en&prod=mfcl3740cdw_eu) | `brother_mfcl3740cdw_svg` | 410 × 401 × 444 | [White and black, feeder](https://support.brother.com/g/b/img/product/mfcl3740cdw_eu.jpg) |
| [MFC-L3740CDWE](https://support.brother.com/g/b/producttop.aspx?c=gb&lang=en&prod=mfcl3740cdw_eu) | `brother_mfcl3740cdwe_svg` | 410 × 401 × 444 | [White and black, feeder](https://support.brother.com/g/b/img/product/mfcl3740cdw_eu.jpg) |
| [MFC-L8340CDW](https://support.brother.com/g/b/producttop.aspx?c=gb&lang=en&prod=mfcl8340cdw_eu_as) | `brother_mfcl8340cdw_svg` | 410 × 401 × 462 | [White and gray, feeder](https://support.brother.com/g/b/img/product/mfcl8340cdw_eu_as.jpg) |
| [MFC-L8390CDW](https://support.brother.com/g/b/producttop.aspx?c=gb&lang=en&prod=mfcl8390cdw_eu_as) | `brother_mfcl8390cdw_svg` | 410 × 401 × 462 | [White and gray, feeder](https://support.brother.com/g/b/img/product/mfcl8390cdw_eu_as.jpg) |

The flat lids have a two-line control panel. The feeder models have a 3.5-inch touchscreen. The deeper MFC-L8 cabinets have a lighter front panel. Finish descriptions refer to the photographed factory surfaces. No other regional suffix, aftermarket finish or additional paper tray is assumed.

## What Home Assistant can report

The pinned [IPP printer sensor](https://github.com/home-assistant/core/blob/519d9d22e6aeb8830f12d45400016d280f2170b1/homeassistant/components/ipp/sensor.py#L59-L74) exposes idle, printing and stopped. The card shows standby, printing and failed respectively. A stopped report alone cannot identify a jam. The existing monitor can also show scanning when another explicitly mapped sensor reports it. IPP does not promise that state. Neither power nor low toner initiates a job indication.

The [marker sensors](https://github.com/home-assistant/core/blob/519d9d22e6aeb8830f12d45400016d280f2170b1/homeassistant/components/ipp/sensor.py#L154-L177) depend on the printer's response. Supply percentages must be numeric, in range and mapped individually. A missing measurement never becomes zero. An independently measured toner value can remain visible when the job sensor is unavailable. The card adds no printer commands.

Manufacturer protocol support does not guarantee successful discovery or four toner readings on every firmware. Browser checks used synthetic entities. No physical printer or live Home Assistant instance was tested.
