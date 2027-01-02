# Printer / scanner

For a network printer, see the [59 read-only profiles](printer-category-models.md), [nine Brother colour LED multifunction printers](brother-led-mfp.md), [three Brother HL mono printers](brother-hl-mono.md), [six Brother HL colour printers](brother-hl-colour.md) and [eleven additional fronts with explicit sensor mapping](office-printer-ipp-fronts.md). The smart-plug examples below apply to the legacy options.

<p align="center"><img src="../printer.gif" width="600" alt="Animated printer / scanner card: off, standby, printing, scanning"></p>

**Printer / scanner** (`custom:appliance-printer-card`): an office laser printer or multifunction printer (e.g. Samsung Xpress C480W) on a smart plug. No printer integration is needed: the state comes from the plug's `power`.

- **Printing**: power above `print_threshold` (100 W; falls back to `threshold`). A sheet slides out, the screen glows and the blue LED blinks.
- **Scanning**: power above `scan_threshold` (45 W). A beam of light sweeps along the scanner lid.
- **Standby**: power above `standby_threshold` (1 W), screen and LED on.
- **Off**: plug off or power below `standby_threshold`, the screen is dark.
- Without a power sensor, `switch` on means standby. An `entity` whose state contains `print`, `scan` or `error` (e.g. an IPP printer sensor) takes priority over the power.
- `model`: empty for the SVG drawing, `samsung_c480` for the photo of the Samsung Xpress C480W, `brother_hl3270cdw` for the photo of the Brother HL-L3270CDW (laser colour printer, touchscreen, no scanner). The same animated layers are used for all.
- The power button toggles the plug; `power`, `energy` and `cost` give the usual tiles.

`device`: choose the device (or several) and the card finds the entities by itself: `power`, `energy`, `cost`, `entity`, `counter`, `ink_black`, `ink_cyan`, `ink_magenta`, `ink_yellow`, `ink_color`. Never filled by itself, because it can switch, open or restart something: `switch`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

```yaml
type: custom:appliance-printer-card
switch: switch.printer_plug
power: sensor.printer_plug_power
model: samsung_c480   # remove for the SVG drawing
print_threshold: 100  # printing (W)
scan_threshold: 45    # scanning (W)
```


## Brother MFC-J5955DW: ink levels, status and message

`model: brother_mfcj5955dw` shows a cut-out photo of the Brother MFC-J5955DW (A3 inkjet multifunction) with the same animated layers (screen, green LED, scanner beam, sheet in the output tray). The **ink bars work with every model** (drawing, Samsung, Brother); `status_message` works with the Brother and the Epson ET-2850.

![Brother MFC-J5955DW: standby, printing, scanning, low ink and message, paper jam](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/printer-brother.gif)

| Option | What it does |
|---|---|
| `entity` | printer **status** sensor (`idle`, `waiting`, `sleep`, `printing`, `scanning`, `paper jam`…). It drives the animation without any smart plug |
| `ink_black`, `ink_cyan`, `ink_magenta`, `ink_yellow` | remaining ink in %, one bar per colour (tap a bar for the history) |
| `ink_color` | remaining ink of a **tri-colour cartridge** (cyan + magenta + yellow in one), as a single gradient bar. If `ink_cyan`, `ink_magenta` and `ink_yellow` all point to the same sensor, they are merged into this one bar too |
| `ink_low` | a bar turns red and blinks, and the card shows **Low ink**, below this level (default 15 %) |
| `status_message` | the printer message (e.g. `Paper tray1 low`), shown as an alert line. Neutral values (`Ready`, `OK`, `Idle`…) are ignored |

Status mapping: `idle`, `ready`, `waiting`, `sleep`, `standby`, `warming up`, `cooling` = standby; `deep sleep`, `power off` = off; `print…` = printing; `scan…` = scanning; `error`, `jam`, `fault` = failed. The `power` and `switch` options still work and take priority over the text when present.

```yaml
type: custom:appliance-printer-card
name: Brother MFC-J5955DW
model: brother_mfcj5955dw
entity: sensor.office_mfc_j5955dw_printer_status
status_message: sensor.mfc_j5955dw_status
ink_black: sensor.mfc_j5955dw_black_ink_remaining
ink_cyan: sensor.mfc_j5955dw_cyan_ink_remaining
ink_magenta: sensor.mfc_j5955dw_magenta_ink_remaining
ink_yellow: sensor.mfc_j5955dw_yellow_ink_remaining
ink_low: 15
```

## Epson EcoTank ET-2850: ink tanks

`model: epson_et2850` shows a cut-out photo of the white Epson EcoTank ET-2850 (sold as ET-2856 in some countries). The four tanks on the front follow the ink sensors and blink when the ink is low, the printed sheet comes out on the tray, and the power button ring, the screen and the scanner beam follow the state.

![Epson EcoTank ET-2850: standby, printing, scanning, low ink, stopped](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/1081-epson-et2850.gif)

With the Internet Printing Protocol (IPP) integration, use the printer sensor as `entity` and the four ink sensors. The IPP state `stopped` means that the printer needs attention (paper, ink, cover…) and is shown as an error, with every model.

```yaml
type: custom:appliance-printer-card
name: Epson ET-2850
model: epson_et2850
entity: sensor.epson_et_2850_series
ink_black: sensor.epson_et_2850_series_black_ink
ink_cyan: sensor.epson_et_2850_series_cyan_ink
ink_magenta: sensor.epson_et_2850_series_magenta_ink
ink_yellow: sensor.epson_et_2850_series_yellow_ink
ink_low: 15
```

## HP Color LaserJet Pro 3202dw

`model: hp_3202dw` shows a cut-out photo of the HP Color LaserJet Pro 3202dw (print only). The printed sheet comes out on the top tray, the small screen shows the print in progress or an error, and the power button lights up. `model: hp_3201dw` shows the 3201dw: same case, with a grey tray and logo instead of blue ones.

![HP Color LaserJet Pro 3202dw: standby, printing, low toner, stopped](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/1088-hp-3202dw.gif)

```yaml
type: custom:appliance-printer-card
name: HP Color LaserJet Pro 3202dw
model: hp_3202dw
entity: sensor.hp_color_laserjet_pro_3202
counter: sensor.hp_color_laserjet_pro_3202_impressions_completed
ink_black: sensor.hp_color_laserjet_pro_3202_black_cartridge
ink_cyan: sensor.hp_color_laserjet_pro_3202_cyan_cartridge
ink_magenta: sensor.hp_color_laserjet_pro_3202_magenta_cartridge
ink_yellow: sensor.hp_color_laserjet_pro_3202_yellow_cartridge
```

## Page counter

`counter` (every model): a sensor with the number of printed pages, shown in a **Pages** tile.

[← All cards](../../README.md#the-cards)
