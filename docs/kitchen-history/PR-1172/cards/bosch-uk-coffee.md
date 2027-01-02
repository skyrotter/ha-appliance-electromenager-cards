# Bosch built-in connected coffee makers (UK)

| `style` | Exact OEM | Dimensions (H×W×D) mm | Finish and actual front |
|---|---|---|---|
| `bosch_ctl7181b0` | [CTL7181B0](https://www.bosch-home.co.uk/en/product/CTL7181B0) | 455×594×385 | black, central TFT; [front photo](https://media3.bsh-group.com/Product_Shots/19924515_CTL7181B0_STP_def.webp) |
| `bosch_ctl636es6` | [CTL636ES6](https://www.bosch-home.co.uk/en/product/CTL636ES6) | 455×594×375 | stainless top fascia, central control ring and black lower face; [front photo](https://media3.bsh-group.com/Product_Shots/13011596_CTL636ES6_def.webp) |

Both exact UK product specifications report Home Connect Yes. CTL7181B0 is the current UK catalogue E-Nr; CTL636ES6 is historical but documented and connected. CTL636ES1 and TIG20119 explicitly report Home Connect No. The tested PFG401B3/PFG401C3/PFG403B3/PFG403C3/TKA2M113GB pages supply no Home Connect Yes; CTL636EB6/CTL636EB1/CTL7182B0/CTL7181B0B were not verified on the UK store. No guessed models/finishes. Both new illustrations are true straight-on fronts; existing filter, pod, expresso, E61, LatteGo and Eletta style choices are untouched.

```yaml
type: custom:appliance-coffee-maker-card
style: bosch_ctl7181b0
entity: sensor.coffee_operation_state
progress: sensor.coffee_program_progress
remaining: sensor.coffee_finish_time
program: select.coffee_active_program
```

[Home Assistant Home Connect](https://www.home-assistant.io/integrations/home_connect/) reports operation state, actual program progress and finish time while running, beverage counters and other model-specific entities; [official state API](https://api-docs.home-connect.com/states/). A selected beverage or power report does not establish a running dispensing cycle; even `run` could be preheating, grinding or rinsing. The front has no fabricated cup, liquid stream, water temperature/level or steam. `run` has a symbolic control-screen pulse, off/ready/delayed/paused/done/attention/error/aborting/unknown/unavailable remain still. Only real 0–100% reported program progress is shown. The depicted nozzle/control panel is noninteractive; no new remote start, hot-water dispense or program service is enabled. Explicit generic switch behavior is retained; do not map permission or program selection as a power switch. Actual hardware and live HA remain untested.

Actual normal/split card render evidence: [connected kitchen gallery index](bosch-kitchen.md#actual-card-rendering-evidence).
