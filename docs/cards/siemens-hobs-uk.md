# Siemens UK 60 cm induction hobs

Select the exact model in the hob card. The illustrations look straight down at the cooking surface with the touch controls facing the viewer. All zone markings remain static.

| UK manufacturer specification and photograph | Model key | Width × depth | Finish and layout |
|---|---|---|---|
| [iQ500 ED651HSB1E](https://media3.bsh-group.com/Documents/specsheet/en-GB/ED651HSB1E.pdf) | `siemens_ed651hsb1e` | 592 × 522 mm | Black frameless glass, three bevelled edges, left combiZone and two right-hand crosses |
| [iQ700 EX675HXC1E](https://media3.bsh-group.com/Documents/specsheet/en-GB/EX675HXC1E.pdf) | `siemens_ex675hxc1e` | 602 × 520 mm | Black glass with stainless steel side trim and bevelled front, two flexInduction banks |

For the iQ700, Siemens describes the surface colour as “Black, Alu, brushed” and specifies stainless steel side trim in the design section.

## Home Connect mapping

Both sheets identify Home Connect monitoring. Check that your [Home Assistant integration](https://www.home-assistant.io/integrations/home_connect/) exposes the local control binary sensor. Availability can differ by appliance, region and firmware. Choose the correct device and roles manually, especially if registry metadata is missing.

```yaml
type: custom:appliance-hob-card
model: siemens_ed651hsb1e
entity: binary_sensor.hob_local_control
online: binary_sensor.hob_connected
```

- Map `entity` to [Local Control Active](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/binary_sensor.py#L46-L49). A reported `on` shows a moving blue line below the glass. Reduced motion or `animations: false` keeps that line still. Offscreen animation pauses.
- An `off` report means local control is inactive. The hob may still be hot or cooking. No indicator represents zone power, heat, safety, or pan detection. These profiles issue no commands.
- Map optional `online` to the same hob's [connection diagnostic](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/binary_sensor.py#L195-L203). Omit this field if unavailable. When mapped, it must report `on`. A missing local report, an assumed or restored reading or conflicting registry metadata leaves the card unavailable.
- Avoid mapping a remote start permission, temperature, smart plug or active zone in place of local control.

## Synthetic Chromium captures

The left card reports local control off and the right card reports it on. The animation also includes an unavailable report. No live hob was accessed.

![Local control changes](../siemens-hobs-uk.gif)

![Normal cards at 320 px](../siemens-hobs-uk-320.png)

![Reduced motion at 160 px](../siemens-hobs-uk-160.png)
