# Brother HL colour printers

These six single-function UK/EU printers use the existing printer card with explicit sensor mappings. The front views depict the stock white and grey cabinets. Brother's [UK specifications](https://support.brother.com/g/s/id/htmldoc/printer/cv_hll3220cw/uke/html/GUID-2E7A7E59-10C1-4182-864D-7D1C021BC548_1.html) list all six models, their dimensions, controls and IPP/IPPS network support.

| UK support page | Selector | OEM photo and front width × height |
|---|---|---|
| [HL-L3215CW](https://support.brother.com/g/b/producttop.aspx?c=gb&lang=en&prod=hll3215cw_eu) | `brother_hll3215cw_svg` | [399 × 239 mm](https://support.brother.com/g/b/img/product/hll3215cw_eu.jpg) |
| [HL-L3220CW](https://support.brother.com/g/b/producttop.aspx?c=gb&lang=en&prod=hll3220cw_eu_as) | `brother_hll3220cw_svg` | [399 × 239 mm](https://support.brother.com/g/b/img/product/hll3220cw_eu_as.jpg) |
| [HL-L3220CWE](https://support.brother.com/g/b/producttop.aspx?c=gb&lang=en&prod=hll3220cw_eu_as) | `brother_hll3220cwe_svg` | [399 × 239 mm](https://support.brother.com/g/b/img/product/hll3220cw_eu_as.jpg) |
| [HL-L3240CDW](https://support.brother.com/g/b/producttop.aspx?c=gb&lang=en&prod=hll3240cdw_us_eu_as) | `brother_hll3240cdw_svg` | [399 × 239 mm](https://support.brother.com/g/b/img/product/hll3240cdw_us_eu_as.jpg) |
| [HL-L8230CDW](https://support.brother.com/g/b/producttop.aspx?c=gb&lang=en&prod=hll8230cdw_eu) | `brother_hll8230cdw_svg` | [399 × 274 mm](https://support.brother.com/g/b/img/product/hll8230cdw_eu.jpg) |
| [HL-L8240CDW](https://support.brother.com/g/b/producttop.aspx?c=gb&lang=en&prod=hll8240cdw_eu_as) | `brother_hll8240cdw_svg` | [399 × 274 mm](https://support.brother.com/g/b/img/product/hll8240cdw_eu_as.jpg) |

Brother groups the HL-L3220CW and HL-L3220CWE under HL-L3220CW(E). The four shorter models share a one-line panel. Both taller fronts have a raised touchscreen, with the front USB opening on the HL-L8240CDW.

## Home Assistant

Use the [IPP integration](https://www.home-assistant.io/integrations/ipp/) on a reachable printer. Replace the example sensor IDs. Omit any marker that the device does not report.

```yaml
type: custom:appliance-printer-card
model: brother_hll8240cdw_svg
entity: sensor.office_printer
ink_black: sensor.office_black_toner
ink_cyan: sensor.office_cyan_toner
ink_magenta: sensor.office_magenta_toner
ink_yellow: sensor.office_yellow_toner
```

[Core 2026.12.4 IPP state](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/ipp/sensor.py#L60-L74) exposes idle, printing and stopped with reason and message attributes. The shared card shows standby, printing and failed respectively. Stopped alone identifies no specific cause. Unknown and unavailable suppress activity. The dot under the cabinet pulses only when printing and motion is enabled. The hardware drawing stays fixed. There are no scanner actions or printer commands.

[Marker percentages](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/ipp/sensor.py#L152-L177) are independent of job status. Only map genuine remaining-toner readings. Firmware, printer configuration and network access determine what is available.

## Synthetic browser previews

![Six 320 px printer cards](../brother-hl-colour-320.png)

![Six 160 px split cards](../brother-hl-colour-160.png)
