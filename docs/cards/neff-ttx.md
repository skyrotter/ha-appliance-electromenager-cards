# NEFF N90 Twist Pad induction hobs

Select the exact German model in the hob card. The illustrations face the glass straight on from above with the control edge at the bottom. The stainless steel side trim, black surface, printed markings and supplied removable dial follow the manufacturer photographs. The dial is drawn in place regardless of its actual position.

| NEFF specification and photograph | Model key | Width × depth | Surface |
|---|---|---|---|
| [T66TTX4L0](https://media3.bsh-group.com/Documents/specsheet/de-DE/T66TTX4L0.pdf) | `neff_t66ttx4l0` | 610 × 527 mm | Black glass, stainless steel, two banks |
| [T69TTX4L0](https://media3.bsh-group.com/Documents/specsheet/de-DE/T69TTX4L0.pdf) | `neff_t69ttx4l0` | 930 × 527 mm | Black glass, stainless steel, three banks |

## Home Connect mapping

Both sheets identify Home Connect monitoring. Check that your [Home Assistant integration](https://www.home-assistant.io/integrations/home_connect/) exposes the local control binary sensor. Availability can differ by appliance, region and firmware. Choose the correct device and roles manually, especially if registry metadata is missing.

```yaml
type: custom:appliance-hob-card
model: neff_t66ttx4l0
entity: binary_sensor.hob_local_control
online: binary_sensor.hob_connected
```

- Map `entity` to [Local Control Active](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/binary_sensor.py#L46-L49). A reported `on` shows a moving blue line below the glass. Reduced motion or `animations: false` keeps that line still. Offscreen animation pauses.
- An `off` report means local control is inactive. The hob may still be hot or cooking. No indicator represents zone power, heat, safety, pan detection or a physical dial movement. These profiles issue no commands.
- Map optional `online` to the same hob's [connection diagnostic](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/binary_sensor.py#L195-L203). Omit this field if unavailable. When mapped, it must report `on`. A missing local report, an assumed or restored reading or conflicting registry metadata leaves the card unavailable.
- Avoid mapping a remote start permission, temperature, smart plug or active zone in place of local control.

## Synthetic Chromium captures

The left card reports local control off and the right card reports it on. The animation also includes an unavailable report. No live hob was accessed.

![Local control changes](../neff-ttx.gif)

![Normal cards at 320 px](../neff-ttx-320.png)

![Reduced motion at 160 px](../neff-ttx-160.png)
