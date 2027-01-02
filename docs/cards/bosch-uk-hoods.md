# Bosch connected UK extractor hood fronts

Seven exact UK product specifications explicitly report `Home Connect: Yes`; the other 32 exact checked OEM catalogue hoods report No. Real frontal silhouettes of the built-in fascia, flat-chimney and angled-glass shapes retain the OEM width and black/matt-black finish. The physical glass panel is angled, but the illustration is a straight-on projection, not a side/perspective-only rendering. Chimney installation height varies; drawn height is representative and not a measurement. The generic range hood retains its old angled rendering and gains optional `view: front`. New Bosch models always use their exact frontal design.

| `model` | OEM exact source | Width × body height × depth mm | Finish | Source photo |
|---|---|---|---|---|
| `bosch_dbb67dp60b` | [DBB67DP60B](https://www.bosch-home.co.uk/en/product/DBB67DP60B) | 598 × 60 × 298 | Matt black | [OEM reference](https://media3.bsh-group.com/Product_Shots/26634348_DBB67DP60_STP_def.webp) |
| `bosch_dbb97dp60b` | [DBB97DP60B](https://www.bosch-home.co.uk/en/product/DBB97DP60B) | 898 × 60 × 298 | Matt black | [OEM reference](https://media3.bsh-group.com/Product_Shots/27634259_DBB97DP60B_STP_def.webp) |
| `bosch_dwb67dn60b` | [DWB67DN60B](https://www.bosch-home.co.uk/en/product/DWB67DN60B) | 598 × 60 × 500 | Matt black | [OEM reference](https://media3.bsh-group.com/Product_Shots/26634258_DWB67DN60_STP_def.webp) |
| `bosch_dwb97dn60b` | [DWB97DN60B](https://www.bosch-home.co.uk/en/product/DWB97DN60B) | 898 × 60 × 500 | Matt black | [OEM reference](https://media3.bsh-group.com/Product_Shots/26634271_DWB97DN60_STP_def.webp) |
| `bosch_dwk67pn61b` | [DWK67PN61B](https://www.bosch-home.co.uk/en/product/DWK67PN61B) | 590 × 320 × 433 | Black | [OEM reference](https://media3.bsh-group.com/Product_Shots/28552845_DWK67PN61B_STP_def.webp) |
| `bosch_dwk87pn61b` | [DWK87PN61B](https://www.bosch-home.co.uk/en/product/DWK87PN61B) | 790 × 320 × 433 | Black | [OEM reference](https://media3.bsh-group.com/Product_Shots/28552843_DWK87PN61B_STP_def.webp) |
| `bosch_dwk91lt60b` | [DWK91LT60B](https://www.bosch-home.co.uk/en/product/DWK91LT60B) | 890 × 450 × 447 | Black | [OEM reference](https://media3.bsh-group.com/Product_Shots/21582365_DWK91LT60_STP_def.webp) |

```yaml
type: custom:appliance-range-hood-card
model: bosch_dwk87pn61b
entity: sensor.hood_operation_state
speed: select.hood_venting_level
light: light.hood_functional_light
```

[Home Connect HA](https://www.home-assistant.io/integrations/home_connect/) documents native hood operation state, active program, required venting level/intensive setting, functional light and ambient light, depending on model/API permissions. The native hood integration does not document a live fan RPM entity. Only actual `run`/`running` (or separately supplied live fan percentage on an actual `fan`) animates a symbolic extraction marker; a power-on report, whole watts or selected venting stage alone never implies extraction. A mapped valid level is shown as a requested stage during actual running, not a measured speed. Unknown level with true run displays RUN, explicit off level suppresses animation. Only an actual independent functional-light report lights the bottom edge, including light-only mode; brightness zero/off/unavailable is dark, no RGB or ambient zone assumed. The drawing does not infer grease filter life, fan blade speed, steam, cooking vessel or airflow quantity. Existing explicit switch controls are preserved, new pictured controls are decorative. No actual HA/physical devices tested. [Official states API](https://api-docs.home-connect.com/states/).

Actual normal/split card render evidence: [connected kitchen gallery index](bosch-kitchen.md#actual-card-rendering-evidence).
