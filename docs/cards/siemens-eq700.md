# Siemens EQ700 Classic and Integral

Choose the full model number in the coffee maker style picker. Each row links to the German manufacturer sheet. Page 1 identifies the finish, dimensions and product photograph. The Home Connect section on page 2 describes remote access. The two Classic machines measure 380 × 309 × 467 mm (height × width × depth). The five Integral machines measure 380 × 352 × 467 mm including the side milk container.

| Siemens Germany | Series | Finish | Style |
|---|---|---|---|
| [TP705D01](https://media3.bsh-group.com/Documents/specsheet/de-DE/TP705D01.pdf) | Classic | Grau | `siemens_tp705d01` |
| [TP707D06](https://media3.bsh-group.com/Documents/specsheet/de-DE/TP707D06.pdf) | Classic | Silber | `siemens_tp707d06` |
| [TQ703D07](https://media3.bsh-group.com/Documents/specsheet/de-DE/TQ703D07.pdf) | Integral | Inox silver metallic | `siemens_tq703d07` |
| [TQ707D03](https://media3.bsh-group.com/Documents/specsheet/de-DE/TQ707D03.pdf) | Integral | Edelstahl | `siemens_tq707d03` |
| [TQ713D03](https://media3.bsh-group.com/Documents/specsheet/de-DE/TQ713D03.pdf) | Integral | Edelstahl | `siemens_tq713d03` |
| [TQ715D03](https://media3.bsh-group.com/Documents/specsheet/de-DE/TQ715D03.pdf) | Integral | Edelstahl, Weiß | `siemens_tq715d03` |
| [TQ717D03](https://media3.bsh-group.com/Documents/specsheet/de-DE/TQ717D03.pdf) | Integral | Edelstahl | `siemens_tq717d03` |

The original drawings share geometry where the fronts match. The angled view shows the top and left side, including the white housing on TQ715D03. Use `view: side` in YAML for this view. The default is `front`.

## Sensor mapping

Set up [Home Connect](https://www.home-assistant.io/integrations/home_connect/) and replace the example IDs with actual entities from one coffee machine. Use the Operation State sensor as `entity`. Omit `online` or `progress` if the corresponding sensor is absent.

```yaml
type: custom:appliance-coffee-maker-card
style: siemens_tq715d03
entity: sensor.eq700_operation_state
online: binary_sensor.eq700_connected
progress: sensor.eq700_program_progress
view: front
```

Home Assistant includes [coffee makers among program-capable appliances](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/const.py#L28-L37). The [operation and percentage definitions](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/sensor.py#L100-L124) and [connectivity sensor](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/binary_sensor.py#L195-L203) define the inputs. Individual program and firmware support can vary.

Only a reported `run` displays the dashed activity line and permits a mapped percentage from 0 to 100. A mapped connection must report `on`. Missing or unsupported operation reports and lost connections suppress activity and progress. Reduced motion or `animations: false` makes the line static.

A running program may include maintenance. The card keeps the display, spouts and containers static and provides no machine commands. It makes no claims about heating, brewing, dispensing or container levels.

## Synthetic browser previews

The 160 px examples show all seven fronts. The 320 px examples show four angled views. These renders use the compiled card and synthetic sensors. No physical machine or live Home Assistant instance was accessed.

![Seven compact fronts](../siemens-eq700-160.png)

![Four normal angled views](../siemens-eq700-320.png)

[Reported activity animation](../siemens-eq700-motion.gif)
