# Gaggenau 200 series wall hoods

These original front views show the sloping anthracite glass panel in the supplied recirculating configuration. The optional exhaust chimney is omitted. Choose the full product code from the rating plate. Both fronts project 452 mm vertically in the manufacturer's installation drawings.

| Gaggenau specification and installation drawing | Model key | Actual front width | Finish |
|---|---|---:|---|
| [AW250172](https://media3.bsh-group.com/Documents/specsheet/de-DE/AW250172.pdf) | `gaggenau_aw250172` | 690 mm | Clear glass printed in Gaggenau anthracite |
| [AW250192](https://media3.bsh-group.com/Documents/specsheet/de-DE/AW250192.pdf) | `gaggenau_aw250192` | 890 mm | Gaggenau anthracite glass |

Both data sheets document Wi-Fi Home Connect and separate direct and indirect lighting. Available reports depend on the Home Connect account, region and appliance. Choose only the cooking light for the optional light field. The illustration uses a symbolic line below the panel and does not reproduce ambient illumination or its colour.

## Map the reports

In [Home Connect](https://www.home-assistant.io/integrations/home_connect/), find the hood's Operation State sensor and optional Cooking Lighting entity. Use entities from the same hood. Check the roles manually if Home Assistant omits registry metadata. Entity availability depends on the installed appliance and account. Replace the example IDs with the actual reports.

```yaml
type: custom:appliance-range-hood-card
model: gaggenau_aw250172
entity: sensor.hood_operation_state
light: light.hood_cooking_lighting
```

- Only [operation state](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/sensor.py#L109-L125) `run` moves the blue line below the hood. Reduced motion keeps the line still. Missing or invalid reports leave operation unavailable.
- The amber strip represents a separately reported [cooking light](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/light.py#L56-L61). Omit `light` if only ambient lighting is available. The light can be on while operation is idle.
- These profiles send no commands. A selected stage or wattage cannot establish operation. The card makes no claims about rotor speed, air movement or filter condition.

Assumed and restored readings are ignored. A conflicting platform or role invalidates the affected report. When the registry identifies both devices, the light must belong to the same hood. Offscreen animation pauses.

## Synthetic Chromium captures

The 70 cm model reports ready and the 90 cm model reports running with cooking lighting on. The animation also shows independent lighting while idle, pause and an unavailable operation sensor. The captures use simulated reports without physical appliance access.

![Independent state and lighting changes](../gaggenau-aw.gif)

![320 px normal cards](../gaggenau-aw-320.png)

![160 px cards with reduced motion](../gaggenau-aw-160.png)
