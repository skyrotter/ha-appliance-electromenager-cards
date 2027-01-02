# Bosch Serie 6 PIV HC1E induction hobs

Select the complete German model code. In particular, PIV831HC1E and PIV831HB1E are separate choices. The drawings look directly onto the black cooking surface, with the bevelled front edge and touch strip facing the viewer. Both models have five zones. All ring markings remain static.

| Bosch specification and photograph | Model key | Width × depth | Factory finish and markings |
|---|---|---|---|
| [PIV831HC1E](https://media3.bsh-group.com/Documents/specsheet/de-DE/PIV831HC1E.pdf) | `bosch_piv831hc1e` | 802 × 522 mm | Schwarz (black), front bevel, 145 mm left rear ring and 240 mm centre ring |
| [PIV931HC1E](https://media3.bsh-group.com/Documents/specsheet/de-DE/PIV931HC1E.pdf) | `bosch_piv931hc1e` | 918 × 522 mm | Schwarz (black), front bevel, 180 mm left rear ring and 210/260/320 mm concentric centre markings |

## Home Connect mapping

Both sheets identify Home Connect monitoring. Check that your [Home Assistant integration](https://www.home-assistant.io/integrations/home_connect/) exposes the local control binary sensor. Availability can differ by appliance, region and firmware. Choose the correct device and roles manually, especially if registry metadata is missing.

```yaml
type: custom:appliance-hob-card
model: bosch_piv831hc1e
entity: binary_sensor.hob_local_control
online: binary_sensor.hob_connected
```

- Map `entity` to [Local Control Active](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/binary_sensor.py#L46-L49). A reported `on` shows a moving blue line below the glass. Reduced motion or `animations: false` keeps that line still. Offscreen animation pauses.
- An `off` report means local control is inactive. The hob may still be hot or cooking. No indicator represents zone power, heat, safety, or pan detection. These profiles issue no commands.
- Map optional `online` to the same hob's [connection diagnostic](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/binary_sensor.py#L195-L203). Omit this field if unavailable. When mapped, it must report `on`. A missing local report, an assumed or restored reading or conflicting registry metadata leaves the card unavailable.
- Avoid mapping a remote start permission, temperature, smart plug or active zone in place of local control.

## Synthetic Chromium captures

The left card reports local control off and the right card reports it on. The animation also includes an unavailable report. No live hob was accessed.

![Local control changes](../bosch-piv-hc.gif)

![Normal cards at 320 px](../bosch-piv-hc-320.png)

![Reduced motion at 160 px](../bosch-piv-hc-160.png)
