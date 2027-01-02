# Eaton 5SC rack models

These black 2U models share a perforated central grille, a right-hand display and three buttons. The default drawing shows the front. Set `view: side` for an angled rack view. Both IR models use the same manufacturer image and silver chassis. The two convertible IRT models have dark chassis and are shown in rack orientation only.

| Eaton UK specification | Selector | Depth × width × height in mm | Manufacturer view |
|---|---|---|---|
| [5SC1000IR](https://www.eaton.com/gb/en-gb/skuPage.5SC1000IR.html) | `eaton_5sc1000ir` | 405 × 440 × 86.2 | [Rack](https://www.eaton.com/mdmfiles/PDM23853487/5SC-1000-RACK_R/1000x1000_300dpi) |
| [5SC1500IR](https://www.eaton.com/gb/en-gb/skuPage.5SC1500IR.html) | `eaton_5sc1500ir` | 405 × 440 × 86.2 | [Rack](https://www.eaton.com/mdmfiles/PDM23853487/5SC-1000-RACK_R/1000x1000_300dpi) |
| [5SC2200IRT](https://www.eaton.com/gb/en-gb/skuPage.5SC2200IRT.html) | `eaton_5sc2200irt` | 522 × 441 × 86.2 | [Rack](https://www.eaton.com/mdmfiles/PDM37008321/5SC-2200-RACK_R/1000x1000_300dpi) |
| [5SC3000IRT](https://www.eaton.com/gb/en-gb/skuPage.5SC3000IRT.html) | `eaton_5sc3000irt` | 647 × 441 × 86.2 | [Rack](https://www.eaton.com/mdmfiles/PDM37008341/5SC-3000-RACK_R/1000x1000_300dpi) |

Eaton's [5SC data sheet](https://www.eaton.com/content/dam/eaton/products/backup-power-ups-surge-it-power-distribution/backup-power-ups/eaton-5sc-ups/eaton-5sc-ups-500-3000va-datasheet.pdf) lists the same dimensions and model numbers. Each UK specification lists USB HID and serial communication.

## Connect Home Assistant

NUT 2.8.5 lists the 5SC family for [USB with usbhid-ups](https://github.com/networkupstools/nut/blob/v2.8.5/data/driver.list.in#L407) and [serial with mge-shut](https://github.com/networkupstools/nut/blob/v2.8.5/data/driver.list.in#L424). Verify support for the actual hardware and firmware on your NUT server. These are family-level entries.

Configure [Home Assistant NUT](https://www.home-assistant.io/integrations/nut/) and replace the sample IDs with sensors from one UPS. Map the [raw ups.status sensor](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/nut/sensor.py#L971-L978). Add [battery charge](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/nut/sensor.py#L116-L122) and [load](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/nut/sensor.py#L901-L907) only if reported in percent.

```yaml
type: custom:appliance-ups-card
model: eaton_5sc2200irt
view: front
entity: sensor.ups_status_data
entity_charge: sensor.ups_battery_charge
entity_load: sensor.ups_load
```

The [tower and rack profiles](eaton-5sc.md) share the same read-only NUT mapping. The dashed line moves right during `OL CHRG` and left during `OB`. Reduced motion or `animations: false` keeps it still. Conflicting or missing source flags suppress the cue. The upper bar shows charge and the lower bar shows load. Only explicit `LB`, `RB` and `OVER` flags generate corresponding alerts. The display and buttons are static. The card sends no UPS commands.

## Synthetic previews

Mains, charging, battery and unavailable from left to right. These use simulated reports in the built card. No physical UPS was tested.

![160 px front views](../eaton-5sc-rack-160.png)

![320 px angled rack views](../eaton-5sc-rack-320.png)

[Charging and battery status animation](../eaton-5sc-rack-motion.gif)
