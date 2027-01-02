# NEFF N90 wall hoods

Select the fitted front in the range hood card. Two appliances have five visual configurations. The four Flex Design choices identify the installed pair of side strips. Home Connect cannot identify their colour for the card.

| Hood | Trim | Front | Model key |
|---|---|---|---|
| D98IPT2S0 | Standard | Black-printed clear glass with light edges | `neff_d98ipt2s0` |
| D98IPT2Y5 | Z91BIE9AY0 | Black glass, grey strips | `neff_d98ipt2y5_z91bie9ay0` |
| D98IPT2Y5 | Z91BIE9BY0 | Black glass, bronze strips | `neff_d98ipt2y5_z91bie9by0` |
| D98IPT2Y5 | Z91BIE9DY0 | Black glass, black strips | `neff_d98ipt2y5_z91bie9dy0` |
| D98IPT2Y5 | Z91BIE9MY0 | Black glass, silver strips | `neff_d98ipt2y5_z91bie9my0` |

The German NEFF sheets for [D98IPT2S0](https://media3.bsh-group.com/Documents/specsheet/de-DE/D98IPT2S0.pdf) and [D98IPT2Y5](https://media3.bsh-group.com/Documents/specsheet/de-DE/D98IPT2Y5.pdf) show the fronts, trim references, lighting, Home Connect support and installation drawings. The front view uses the 890 mm width and 450 mm projected height. Chimney extension varies by installation. Colours are illustrative.

## Map the reports

In [Home Connect](https://www.home-assistant.io/integrations/home_connect/), find the hood's Operation State sensor and optional Cooking Lighting entity. Use entities from the same hood. Check the roles manually if Home Assistant omits registry metadata. Entity availability depends on the installed appliance and account. Replace the example IDs with the actual reports.

```yaml
type: custom:appliance-range-hood-card
model: neff_d98ipt2y5_z91bie9by0
entity: sensor.hood_operation_state
light: light.hood_cooking_lighting
```

- Only [operation state](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/sensor.py#L109-L125) `run` moves the blue line below the hood. Reduced motion keeps the line still. Missing or invalid reports leave operation unavailable.
- The amber marks represent a separately reported [cooking light](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/light.py#L56-L61). Omit `light` if only ambient lighting is available. The light can be on while operation is idle.
- These profiles send no commands. A selected stage or wattage cannot establish operation. The card makes no claims about rotor speed, air movement or filter condition.

Restored or assumed reports are ignored. Where registry information is available, the card checks the integration, role and shared device identity. The example uses the bronze kit. Changing the artwork never changes which entities are mapped.

## Synthetic previews

The stills follow the table order. Grey shows running with cooking lights, bronze shows running without lights and silver shows idle with lights. The animation also demonstrates pause and loss of operation data.

![Operation and lighting changes in Chromium](../neff-n90.gif)

![320 px cards](../neff-n90-320.png)

![160 px cards with reduced motion](../neff-n90-160.png)
