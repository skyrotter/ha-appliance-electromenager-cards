# Eaton 5SC towers

These exact black towers default to a straight-on front. Set `view: side` for an angled view. The existing `eaton_5sc` photo remains available separately.

| Eaton UK product | Model selector | Depth × width × height |
|---|---|---|
| [5SC500I](https://www.eaton.com/gb/en-gb/skuPage.5SC500I.html) | `eaton_5sc500i` | 240 × 150 × 210 mm |
| [5SC750I](https://www.eaton.com/gb/en-gb/skuPage.5SC750I.html) | `eaton_5sc750i` | 340 × 150 × 210 mm |
| [5SC1000I](https://www.eaton.com/gb/en-gb/skuPage.5SC1000I.html) | `eaton_5sc1000i` | 340 × 150 × 210 mm |
| [5SC1500I](https://www.eaton.com/gb/en-gb/skuPage.5SC1500I.html) | `eaton_5sc1500i` | 410 × 150 × 210 mm |

Eaton's [tower installation manual](https://www.eaton.com/content/dam/eaton/products/backup-power-ups-surge-it-power-distribution/backup-power-ups/eaton-5sc-ups/eaton-5sc-ups-500i-750i-1000i-1500i-installation-and-user-manual.pdf) and [series data sheet](https://www.eaton.com/content/dam/eaton/products/backup-power-ups-surge-it-power-distribution/backup-power-ups/eaton-5sc-ups/eaton-5sc-ups-500-3000va-datasheet.pdf) agree on the dimensions above. The UK 750 and 1000 product pages transpose width and depth. The drawings use the manual dimensions and the [manufacturer's front](https://www.eaton.com/mdmfiles/PDM22630115/Eaton-5SC-UPS_FM/1000x1000_300dpi) with its upper-right LCD, three buttons and perforated centre grille.

## Mapping NUT sensors

NUT 2.8.5 lists the Eaton 5SC family for [USB via usbhid-ups](https://github.com/networkupstools/nut/blob/v2.8.5/data/driver.list.in#L407) and [serial via mge-shut](https://github.com/networkupstools/nut/blob/v2.8.5/data/driver.list.in#L424). Verify the driver and values on your own NUT server. These are family listings. Individual hardware and firmware revisions may expose different sensors.

Configure [Home Assistant NUT](https://www.home-assistant.io/integrations/nut/). Replace these example entity IDs with sensors from the same UPS. Select the [raw ups.status](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/nut/sensor.py#L971-L978) sensor. Map [battery.charge](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/nut/sensor.py#L116-L122) and [ups.load](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/nut/sensor.py#L901-L907) only if reported as percentages.

```yaml
type: custom:appliance-ups-card
model: eaton_5sc750i
entity: sensor.ups_status_data
entity_charge: sensor.ups_battery_charge
entity_load: sensor.ups_load
```

The cabinet stays static. A separate line below it moves right for `OL CHRG` and left for `OB`. Reduced motion or `animations: false` keeps it still. Plain `OL` shows mains without implying charging. `OFF` indicates offline. Missing, unsupported or conflicting source flags suppress activity. Low battery, battery replacement and overload alerts require explicit `LB`, `RB` and `OVER` reports. The upper bar shows charge and the lower bar shows load. The load tile retains values above 100%. No commands are provided.

## Synthetic browser examples

Mains, charging, battery and unavailable. The preview uses synthetic Home Assistant entities. No physical UPS was tested.

![160 px fronts](../eaton-5sc-160.png)

![320 px angled views](../eaton-5sc-320.png)

[Animated status example](../eaton-5sc-motion.gif)
