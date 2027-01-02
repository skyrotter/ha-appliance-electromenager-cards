# Eleven additional IPP printer fronts

Select the exact model in **Printer / scanner** or copy its YAML key below. These eleven profiles require explicit sensor IDs. A device name, a power reading or a model choice alone cannot identify a job or a cartridge.

![Eleven printer cards rendered with synthetic states and reduced motion](../printer-ipp-fronts.png)

## Example with two cartridges

Replace the example IDs with the actual entities in Home Assistant. Omit any reading your printer does not expose.

```yaml
type: custom:appliance-printer-card
name: Study
model: canon_ts5352_svg
entity: sensor.study_printer
ink_black: sensor.study_black
ink_color: sensor.study_colour
```

- **PIXMA TS53 and TR46** use black and a single tri-colour cartridge. Use `ink_color` only for a reported combined percentage. The card ignores separate cyan, magenta and yellow mappings for these models.
- **MAXIFY GX and EcoTank** take separate `ink_black`, `ink_cyan`, `ink_magenta` and `ink_yellow` percentage sensors. Their illustrated windows do not represent measured fill.
- **HL-L2460DW and LaserJet Pro 4001** use `ink_black` for black toner only. They have no scanner.

[Home Assistant IPP](https://www.home-assistant.io/integrations/ipp/) exposes a printer state and can expose supply markers. The [sensor implementation](https://github.com/home-assistant/core/blob/dev/homeassistant/components/ipp/sensor.py) defines `idle`, `printing` and `stopped` and reads markers from the printer. Check the actual entity attributes and units before mapping. IPP support does not guarantee that a particular firmware reports marker levels. Map `counter` only to a separate measured page total if available.

The card shows reported activity with a separate dot that stays still under reduced motion. It never moves paper or interprets watts as printing on these models. An unavailable reading is distinct from power off. Tapping the drawing opens entity details. The profiles add no printer commands. Tests use simulated states in the built card. No physical printers were used.

## Manufacturer references

The first link identifies the exact product and finish. The second shows its front. Dimensions are closed width × depth × height in mm, except where marked. The illustrations are original SVGs. No vendor images are loaded by the card.

| Selector | Model and finish | Dimensions | Front details |
|---|---|---|---|
| `canon_ts5350_svg` | [PIXMA TS5350 black](https://www.canon.co.uk/store/canon-pixma-ts5350-multifunctional-inkjet-printer-black/3773C008/) · [front](https://i1.adis.ws/i/canon/3773C008_PIXMA-TS5350-BLACK_01?w=500) | 403 × 315 × 148 | Right OLED, button clusters and recessed cassette |
| `canon_ts5351_svg` | [PIXMA TS5351 white](https://www.canon.co.uk/store/canon-pixma-ts5351-wireless-colour-all-in-one-inkjet-photo-printer-white/3773C028/) · [front](https://i1.adis.ws/i/canon/3773C028_PIXMA-TS5351-WHITE_01?w=500) | 403 × 315 × 148 | Right OLED, button clusters and recessed cassette |
| `canon_ts5352_svg` | [PIXMA TS5352 pink](https://www.canon.co.uk/store/canon-pixma-ts5352-wireless-colour-all-in-one-inkjet-photo-printer-pink/3773C048/) · [front](https://i1.adis.ws/i/canon/3773C048_PIXMA-TS5352-PINK_01?w=500) | 403 × 315 × 148 | Pink fascia, right OLED and recessed cassette |
| `canon_tr4650_svg` | [PIXMA TR4650 black](https://www.canon.co.uk/store/canon-pixma-tr4650-wireless-colour-all-in-one-inkjet-photo-printer-black/5072C008/) · [front](https://i1.adis.ws/i/canon/5072C008_PIXMA-TR4650_01?w=500) | 435 × 295 × 189 | Left keypad, document feeder and closed central door |
| `canon_tr4651_svg` | [PIXMA TR4651 white](https://www.canon.co.uk/store/canon-pixma-tr4651-wireless-colour-all-in-one-inkjet-photo-printer-white/5072C028/) · [front](https://i1.adis.ws/i/canon/5072C028_PIXMA-TR4651_01?w=500) | 435 × 295 × 189 | Left keypad, document feeder and closed central door |
| `canon_gx1050_svg` | [MAXIFY GX1050 white](https://www.canon.co.uk/store/canon-maxify-gx1050-wireless-colour-3-in-1-refillable-megatank-inkjet-printer/6169C008/) · [front](https://i1.adis.ws/i/canon/6169C008_MAXIFY-GX1050-Wireless-Colour?w=500) | 374 × 380 × 186 | Flat lid, raised screen and right tank bank |
| `canon_gx2050_svg` | [MAXIFY GX2050 white](https://www.canon.co.uk/store/canon-maxify-gx2050-wireless-colour-all-in-one-refillable-megatank-inkjet-printer/6171C008/) · [front](https://i1.adis.ws/i/canon/6171C008_MAXIFY-GX2050_01?w=500) | 374 × 380 × 225 | Document feeder, raised screen and right tank bank |
| `epson_et2876_svg` | [EcoTank ET-2876 white](https://www.epson.co.uk/en_GB/products/printers/inkjet/consumer/ecotank-et-2876-a4-multifunction-wi-fi-ink-tank-printer%2C-with-up-to-3-years-of-ink-included/p/41770) · [front](https://i8.amplience.net/i/epsonemear/a18319-productpicture-hires-en-gb-et-2876_1_header_2000x2000_png?w=350) | 375 × 347 × 179 | Central LCD, flat lid and right tank windows |
| `brother_hll2460dw_svg` | [Brother HL-L2460DW charcoal](https://www.brother-usa.com/p/laser-printers/HLL2460DW) · [front](https://assets.brother.com/transform/4507e3c5-f42c-40fa-8222-ea80d1f14cc5/20525_HL-L2460DW_Spinners_1-jpg?io=transform:fit,width:350) | 14.0 × 14.2 × 7.2 in | Manual feed flap and deep lower grip |
| `hp_lj4001dn_svg` | [HP LaserJet Pro 4001dn white](https://www.hp.com/us-en/shop/pdp/hp-laserjet-pro-4001dn-printer) · [front](https://hp.widen.net/content/pl8axi5lpt/webp/pl8axi5lpt.png?w=573&h=430&dpi=72&color=ffffff00) | 381 × 357 × 216 | Top output, right controls and one lower cassette |
| `hp_lj4001dw_svg` | [HP LaserJet Pro 4001dw white](https://www.hp.com/us-en/shop/pdp/hp-laserjet-pro-4001dw-printer) · [front](https://hp.widen.net/content/qkjhkawfuv/webp/qkjhkawfuv.png?w=573&h=430&dpi=72&color=ffffff00) | 381 × 357 × 216 | Top output, right controls and one lower cassette |


## Network and dimensional evidence

- Canon [TS5300 model list](https://ij.manual.canon/ij/webmanual/Manual/All/TS5300%20series/EN/CNT/Top.html), [IPP settings](https://ij.manual.canon/ij/webmanual/Manual/All/TS5300%20series/EN/UG/ug-173.html), [dimensions](https://ij.manual.canon/ij/webmanual/Manual/All/TS5300%20series/EN/UG/ug-187.html).
- Canon [TR4600 model list](https://ij.manual.canon/ij/webmanual/Manual/All/TR4600%20series/EN/CNT/Top.html), [IPP settings](https://ij.manual.canon/ij/webmanual/Manual/All/TR4600%20series/EN/UG/ug-173.html), [dimensions](https://ij.manual.canon/ij/webmanual/Manual/All/TR4600%20series/EN/UG/ug-187.html).
- Canon [GX1000 model list](https://ij.manual.canon/ij/webmanual/Manual/All/GX1000%20series/EN/CNT/Top.html), [IPP settings](https://ij.manual.canon/ij/webmanual/Manual/All/GX1000%20series/EN/UG/ug-173.html), [dimensions](https://ij.manual.canon/ij/webmanual/Manual/All/GX1000%20series/EN/UG/ug-187.html).
- Canon [GX2000 model list](https://ij.manual.canon/ij/webmanual/Manual/All/GX2000%20series/EN/CNT/Top.html), [IPP settings](https://ij.manual.canon/ij/webmanual/Manual/All/GX2000%20series/EN/UG/ug-173.html), [dimensions](https://ij.manual.canon/ij/webmanual/Manual/All/GX2000%20series/EN/UG/ug-187.html).
- [Epson ET-2870 series network specifications, page 272](https://download4.epson.biz/sec_pubs/et-2870_series/useg/en/manual.pdf#page=272) covers IPP printing. The UK ET-2876 product page above identifies the white variant and lists AirPrint. [Apple documents AirPrint discovery over IPP](https://support.apple.com/en-gb/guide/deployment/dep3b4cf515/web).
- [Brother HL-L2460DW specifications](https://www.brother-usa.com/p/laser-printers/HLL2460DW) list IPP/IPPS and the unit dimensions.
- [HP 4001dn and 4001dw data sheet](https://www8.hp.com/h20195/v2/GetPDF.aspx/c08133207.pdf) lists IPP Print, the shared enclosure dimensions and different network options.

[All printer models](printer-category-models.md) · [Printer card](printer.md)
