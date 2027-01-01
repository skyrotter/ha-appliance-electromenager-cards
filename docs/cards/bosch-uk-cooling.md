# Bosch connected UK refrigerators and fridge-freezers

Thirteen exact Bosch UK products have model-specific `Home Connect: Yes` in their specifications. The other 38 exact UK audit models explicitly report No. Straight-on fronts are original manufacturer-reference-based illustrations: two single-door refrigerators, seven bottom-freezer combis, one built-in cabinet-neutral bottom freezer and three four-door American-style bodies. KFD96APEAG and KFI96APEA share visible dispenser fascia; KFN96APEAG is plain. White, stainless and stainless-steel-look correspond to exact OEM finishes. Built-in N/A finish is a neutral cabinet panel, not a marketed refrigerator colour. No food inventory, actual liquid dispensing, ice production, or refrigerator lighting telemetry is depicted. Existing generic and LG front/side model choices remain; exact Bosch models use faithful front only instead of an unrelated generic side silhouette.

| `model` | Exact OEM | H×W×D (mm) | OEM finish | Front reference |
|---|---|---|---|---|
| `bosch_kbn96nse1g` | [KBN96NSE1G](https://www.bosch-home.co.uk/en/product/KBN96NSE1G) | 1935x691x548 | N/A | [OEM front](https://media3.bsh-group.com/Product_Shots/23070140_KBN96NSE0_STP_def.webp) |
| `bosch_kfd96apeag` | [KFD96APEAG](https://www.bosch-home.co.uk/en/product/KFD96APEAG) | 1830x905x731 | Stainless steel | [OEM front](https://media3.bsh-group.com/Product_Shots/28714066_KFD96APEAG_STP_def.webp) |
| `bosch_kfi96apea` | [KFI96APEA](https://www.bosch-home.co.uk/en/product/KFI96APEA) | 1830x905x731 | Stainless steel | [OEM front](https://media3.bsh-group.com/Product_Shots/21577663_KFI96APEA_STP_def.webp) |
| `bosch_kfn96apeag` | [KFN96APEAG](https://www.bosch-home.co.uk/en/product/KFN96APEAG) | 1830x905x731 | Stainless steel | [OEM front](https://media3.bsh-group.com/Product_Shots/17653301_KFN96APEA_STP_def.webp) |
| `bosch_kgn36vldkg` | [KGN36VLDKG](https://www.bosch-home.co.uk/en/product/KGN36VLDKG) | 1862x595x663 | Stainless steel look | [OEM front](https://media3.bsh-group.com/Product_Shots/28959474_KGN36VLDKG_STP_def.webp) |
| `bosch_kgn36vwdkg` | [KGN36VWDKG](https://www.bosch-home.co.uk/en/product/KGN36VWDKG) | 1862x595x663 | White | [OEM front](https://media3.bsh-group.com/Product_Shots/28959482_KGN36VWDKG_STP_def.webp) |
| `bosch_kgn39nlekg` | [KGN39NLEKG](https://www.bosch-home.co.uk/en/product/KGN39NLEKG) | 2032x595x663 | Stainless steel look | [OEM front](https://media3.bsh-group.com/Product_Shots/28959544_KGN39NLEKG_STP_def.webp) |
| `bosch_kgn39nwekg` | [KGN39NWEKG](https://www.bosch-home.co.uk/en/product/KGN39NWEKG) | 2032x595x663 | White | [OEM front](https://media3.bsh-group.com/Product_Shots/28959551_KGN39NWEKG_STP_def.webp) |
| `bosch_kgn39vlckg` | [KGN39VLCKG](https://www.bosch-home.co.uk/en/product/KGN39VLCKG) | 2032x595x663 | Stainless steel look | [OEM front](https://media3.bsh-group.com/Product_Shots/28959589_KGN39VLCKG_STP_def.webp) |
| `bosch_kgn39vldkg` | [KGN39VLDKG](https://www.bosch-home.co.uk/en/product/KGN39VLDKG) | 2032x595x663 | Stainless steel look | [OEM front](https://media3.bsh-group.com/Product_Shots/28959621_KGN39VLDKG_STP_def.webp) |
| `bosch_kgn39vwdkg` | [KGN39VWDKG](https://www.bosch-home.co.uk/en/product/KGN39VWDKG) | 2032x595x663 | White | [OEM front](https://media3.bsh-group.com/Product_Shots/28959629_KGN39VWDKG_STP_def.webp) |
| `bosch_ksn36vldgg` | [KSN36VLDGG](https://www.bosch-home.co.uk/en/product/KSN36VLDGG) | 1862x595x663 | Stainless steel look | [OEM front](https://media3.bsh-group.com/Product_Shots/28351552_KSN36VLDGG_STP_def.webp) |
| `bosch_ksn36vwdgg` | [KSN36VWDGG](https://www.bosch-home.co.uk/en/product/KSN36VWDGG) | 1862x595x663 | White | [OEM front](https://media3.bsh-group.com/Product_Shots/28351554_KSN36VWDGG_STP_def.webp) |

```yaml
type: custom:appliance-fridge-card
model: bosch_kfd96apeag
entity: switch.fridge_power # actual power, if the integration exposes one
# Native setpoint numbers are correctly labelled as targets, not measurements:
temperature: number.refrigerator_setpoint_temperature
freezer_temperature: number.freezer_setpoint_temperature
door: binary_sensor.refrigerator_door
freezer_door: binary_sensor.freezer_door
# Actual independent side reports, if exposed on this four-door device:
door_left: binary_sensor.left_chiller_door
door_right: binary_sensor.right_chiller_door
```

[Home Assistant Home Connect](https://www.home-assistant.io/integrations/home_connect/) supplies model-dependent power state, cooling appliance setpoint numbers, door enumeration/compartment binary sensors and mode settings. It does not establish actual compartment temperature or compressor activity for every appliance. Mapped `number`/setpoint entities are rendered as distinctly named *Fridge · Target* or *Freezer · Target* values, never in measured temperature pills or warm/cold warnings. An independently supplied measured `sensor` temperature can drive real thresholds. Actual explicit compressor/cooling state may show a symbolic blue pulse; power-on or overall watts do not mean the compressor is operating. No artificial airflow, refrigerant, mist or heat event. Door animations reflect supplied valid door reports only: actual left/right reports independently open upper doors on a four-door model; an aggregate fridge/freezer door report displays a symbolic alert without guessing which physical side opened. Single-door or combi compartment reports illustrate its corresponding door. Hinge direction is an illustrative frontal opening, not a claim about the installed reversible hinge. Unknown individual reports do not invent an opening. Independent valid door reports may still be displayed when the primary appliance state is unavailable; the card does not then infer cooling. Single-door refrigerators do not show freezer telemetry. Off, unknown or unavailable compressor status is still; reduced motion/disabled animations suppress all animation, while actual door state remains a still pose. No power, dispenser or door action is added; existing explicit switch controls remain subject to user's mapping and device capability. Physical appliances/live HA not tested.

Actual normal/split card render evidence: [connected kitchen gallery index](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/f757eccccaa73e9b6b3289134627a13486ebaf7c/docs/cards/bosch-kitchen.md#actual-card-rendering-evidence).
