# Siemens LC wall hoods

Select the exact appliance in the range hood card. The links below are the manufacturer's German specification sheets, including Home Connect support, product photographs and installation dimensions. The front illustrations use the actual body widths. Chimney extensions vary with the installation.

| Siemens model | Model key | Width | Factory finish and front |
|---|---|---:|---|
| [LC67KFN60](https://media3.bsh-group.com/Documents/specsheet/de-DE/LC67KFN60.pdf) | `siemens_lc67kfn60` | 590 mm | Black-printed clear glass and black, inset panel |
| [LC87KFN60](https://media3.bsh-group.com/Documents/specsheet/de-DE/LC87KFN60.pdf) | `siemens_lc87kfn60` | 790 mm | Black-printed clear glass and black, inset panel |
| [LC91BUR50](https://media3.bsh-group.com/Documents/specsheet/de-DE/LC91BUR50.pdf) | `siemens_lc91bur50` | 898 mm | Stainless steel, flat canopy and dark leading edge |
| [LC91KLT60](https://media3.bsh-group.com/Documents/specsheet/de-DE/LC91KLT60.pdf) | `siemens_lc91klt60` | 890 mm | Black-printed clear glass and black, angled face |
| [LC97FVW60](https://media3.bsh-group.com/Documents/specsheet/de-DE/LC97FVW60.pdf) | `siemens_lc97fvw60` | 890 mm | Black-printed clear glass, vertical face with lower trim |
| [LC98KLV60](https://media3.bsh-group.com/Documents/specsheet/de-DE/LC98KLV60.pdf) | `siemens_lc98klv60` | 890 mm | Black-printed clear glass, inset lower face |

## Map the reports

In [Home Connect](https://www.home-assistant.io/integrations/home_connect/), find the hood's Operation State sensor and optional Cooking Lighting entity. Use entities from the same hood. Check the roles manually if Home Assistant omits registry metadata. Entity availability depends on the installed appliance and account. Replace the example IDs with the actual reports.

```yaml
type: custom:appliance-range-hood-card
model: siemens_lc87kfn60
entity: sensor.hood_operation_state
light: light.hood_cooking_lighting
```

- Only [operation state](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/sensor.py#L109-L125) `run` moves the blue line below the hood. Reduced motion keeps the line still. Missing or invalid reports leave operation unavailable.
- The amber strip represents a separately reported [cooking light](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/light.py#L56-L61). Omit `light` if only ambient lighting is available. The light can be on while operation is idle.
- These profiles send no commands. A selected stage or wattage cannot establish operation. The card makes no claims about rotor speed, air movement or filter condition.

## Preview

Chromium renders with synthetic reports. The stills show ready, running with light, running without light, paused, idle with light and unavailable.

![Independent operation and light transitions](../siemens-lc.gif)

![Six 320 px cards](../siemens-lc-320.png)

![Six 160 px cards with reduced motion](../siemens-lc-160.png)
