# Siemens iQ300 SN53 semi-integrated dishwashers

Select the exact appliance in the dishwasher card. All ten German specification sheets list Wi-Fi Home Connect and a cabinet size of 815 × 598 × 573 mm (H × W × D). The original straight-on drawings show the black upper panel, centred display, recessed grip and brushed steel strip. The lower furniture panel and plinth are illustrative. The factory finish applies to the fascia only.

| Siemens Germany specification | Model key | Fascia | Legends |
|---|---|---|---|
| [SN53ES02AE](https://media3.bsh-group.com/Documents/specsheet/de-DE/SN53ES02AE.pdf) | `siemens_sn53es02ae` | Gebürsteter Stahl | Icons |
| [SN53ES06VE](https://media3.bsh-group.com/Documents/specsheet/de-DE/SN53ES06VE.pdf) | `siemens_sn53es06ve` | Gebürsteter Stahl | Icons |
| [SN53ES14VE](https://media3.bsh-group.com/Documents/specsheet/de-DE/SN53ES14VE.pdf) | `siemens_sn53es14ve` | Gebürsteter Stahl | Icons |
| [SN53ES22CE](https://media3.bsh-group.com/Documents/specsheet/de-DE/SN53ES22CE.pdf) | `siemens_sn53es22ce` | Gebürsteter Stahl | Icons |
| [SN53HS00BD](https://media3.bsh-group.com/Documents/specsheet/de-DE/SN53HS00BD.pdf) | `siemens_sn53hs00bd` | Gebürsteter Stahl | Text and extraKlasse badge |
| [SN53HS01AE](https://media3.bsh-group.com/Documents/specsheet/de-DE/SN53HS01AE.pdf) | `siemens_sn53hs01ae` | Gebürsteter Stahl | Icons |
| [SN53HS10TE](https://media3.bsh-group.com/Documents/specsheet/de-DE/SN53HS10TE.pdf) | `siemens_sn53hs10te` | Gebürsteter Stahl | Icons |
| [SN53HS41TE](https://media3.bsh-group.com/Documents/specsheet/de-DE/SN53HS41TE.pdf) | `siemens_sn53hs41te` | Gebürsteter Stahl | Icons |
| [SN53HS60AE](https://media3.bsh-group.com/Documents/specsheet/de-DE/SN53HS60AE.pdf) | `siemens_sn53hs60ae` | Gebürsteter Stahl | Icons |
| [SN53HS60CE](https://media3.bsh-group.com/Documents/specsheet/de-DE/SN53HS60CE.pdf) | `siemens_sn53hs60ce` | Gebürsteter Stahl | Icons |

## Home Assistant setup

Use [Home Connect](https://www.home-assistant.io/integrations/home_connect/). Map the operation state sensor first. Replace the example IDs with the actual entities of one appliance. Omit any optional mappings that are absent.

```yaml
type: custom:appliance-dishwasher-card
model: siemens_sn53es02ae
entity: sensor.dishwasher_operation_state
door: sensor.dishwasher_door
progress: sensor.dishwasher_program_progress
online: binary_sensor.dishwasher_connectivity
```

The card reads the [operation, door and progress entities](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/sensor.py#L100-L135) and optional [connectivity diagnostic](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/binary_sensor.py#L195-L207). Verify the entity roles manually if registry information is absent. The integration determines which entities the installed appliance exposes.

Only a reported `run` can animate the blue line below the appliance. A reported open door suspends the cue and hides progress. A reported lock shows a separate lock symbol. Progress requires an explicit 0–100% report. A disconnected appliance or missing operation state leaves the card unavailable. The display on the drawing stays dark. No heating, spraying, water use, programme completion time or physical movement is inferred. The profiles send no commands.

## Chromium previews

These examples use synthetic reports. The two animated cards demonstrate the shared icon panel and the SN53HS00BD text panel. The stills show ready, running with reported lock and 42% progress, paused, finished and unavailable.

![SN53 reported state changes](../siemens-sn53.gif)

![First five models at 320 px](../siemens-sn53-320.png)

![Remaining five models at 160 px with reduced motion](../siemens-sn53-160.png)
