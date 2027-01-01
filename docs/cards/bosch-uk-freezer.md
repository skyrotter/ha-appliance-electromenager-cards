# Bosch GSN36VWDGG connected upright freezer

Only one of seven exact checked UK standalone freezer products declares Home Connect Yes in model-specific OEM metadata: **[GSN36VWDGG](https://www.bosch-home.co.uk/en/product/GSN36VWDGG)**, white, 1862 × 595 × 663 mm (H×W×D), right-hinged reversible door with left exterior handle, five internal drawers/baskets. [OEM straight-on front photo](https://media3.bsh-group.com/Product_Shots/28351550_GSN36VWDGG_STP_def.webp). GIN81VEE0G, GIV21AFE0, GUN21VFE0G, GSN29VWEVG, GSN33VWEPG and GTV15NWEBG report Home Connect No. No invented steel finish for this exact model; refrigerator sibling KSN36VLDGG is a separate appliance.

```yaml
type: custom:appliance-drawer-freezer-card
model: bosch_gsn36vwdgg
entity: switch.freezer_power
# Native number labelled as target, never as actual measured temperature:
temperature: number.freezer_setpoint_temperature
door: sensor.freezer_door_state
```

True frontal closed/in-open illustrations conceal or reveal the verified five empty drawers, not real groceries. Right hinge follows OEM default; installed reversible hinge may differ. Existing generic upright/chest freezer and generic side options remain; exact new Bosch model uses its true front instead of unrelated generic side. [Home Assistant Home Connect](https://www.home-assistant.io/integrations/home_connect/) exposes freezer target setting, power, freezer door state/compartment contact and other model-dependent modes. Target number is distinctly labelled Target; real independently mapped measured temperature alone drives actual warm/cold warning. Plain power-on/whole watts do not mean compressor running. Only an actual explicit `cooling` report animates a symbolic cooling marker. A genuinely reported open door changes the pictured pose; no remote action, drawer opening, fan RPM, compressor watt inference or actual hardware test. Off/idle/unknown/unavailable and disabled/reduced motion stay still, independently valid door report remains represented without fan/compressor animation.

Actual normal/split card render evidence: [connected kitchen gallery index](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/f757eccccaa73e9b6b3289134627a13486ebaf7c/docs/cards/bosch-kitchen.md#actual-card-rendering-evidence).
