# Bosch UK connected kitchen range

This is a UK-market, model-by-model addition for seven existing appliance card types. The linked ledgers document the exact Bosch manufacturer product pages, verified Home Connect connectivity and physical housing/finish evidence. It is not a claim of worldwide catalogue completeness or that every example is still sold. The cards use native Home Assistant entities or explicit manual entity mappings, not an assumed physical-device connection.

| Range | Verified models | Drawing and source ledger |
| --- | ---: | --- |
| Series 8 ovens, compact multifunction ovens and Series 6 double oven | 15 | [Series 8](bosch-series8-ovens.md), [MBA578BS7B](bosch-uk-double-oven.md) |
| 45/60 cm dishwashers | 28 | [Dishwashers](bosch-uk-dishwashers.md) |
| Built-in coffee machines | 2 | [Coffee](bosch-uk-coffee.md) |
| Connected induction hobs | 6 | [Hobs](bosch-uk-hobs.md) |
| Refrigerators and fridge-freezers | 13 | [Cooling](bosch-uk-cooling.md) |
| Extractor hoods | 7 | [Hoods](bosch-uk-hoods.md) |
| Upright freezer | 1 | [Freezer](bosch-uk-freezer.md) |
| **Total** | **72** | Exact models listed in each ledger. |

All additions feature the appliance's straight-on front elevation, or the hob's straight-on orthographic cooking surface. Cabinet-integrated appliances use neutral cabinetry because the kitchen door is customer-supplied. Previous generic illustration choices, angled/side views, existing model keys, manual entity choices and overrides remain available where previously supported. Home Connect connection, program selection, a setpoint or electrical power consumption does not establish that a heating element, compressor, extraction fan or coffee dispenser is active. The drawings use actual reported operation and explicitly mapped independent signals; they never issue a new unsupported remote-start command or infer per-zone heat, residual heat, dispensing, thermal output or physical door sides from overall operation.

Numeric sensor states are validated as actual finite decimal quantities before branded progress/per-zone/vent and temperature display. Unknown, malformed or unavailable measurements do not become guessed readings. The source ledgers specify exactly which symbols are illustrative status indicators rather than measured mechanical movement.

## Deliberate exclusions

Standalone UK Bosch microwave models checked in this audit did not have an affirmative OEM Home Connect connectivity flag. Existing manual/generic microwave choices are unchanged. The two current UK wine cooler SKUs are explicitly nonconnected; no independently verified connected UK kettle is claimed. No standalone microwave, wine cooler, kettle or additional non-connected SKU is claimed by this range. Other international/historical models, E-Nr sub-revisions and regional variants can be added only when their compatibility, geometry and finish are independently verified. A separate connected warming-drawer type requires its own genuine card and actual HA/API compatibility verification; it is not silently mapped to the oven or freezer. See the [current UK closure audit](bosch-uk-closure-audit.md).

Integration documentation: [Home Connect for Home Assistant](https://www.home-assistant.io/integrations/home_connect/) and [Home Connect API](https://api-docs.home-connect.com/). Use the named model and only the actual capabilities exposed by your Home Assistant integration.

## Actual card rendering evidence
The GIFs were captured from the built card distribution using synthetic Home Assistant states, not physical appliances or a user dashboard. All 72 exact selections were exercised in normal/split layout and actual reduced-motion contexts. The original oven/dishwasher captures show the exact fronts across their reported operation and door states; the additional model-family galleries show both normal and split cards at real card widths. Optional mapped sensors are explicitly synthetic, not a claim that every Home Connect model publishes those entities.

- Ovens: [full height](../roadmap-bosch-oven-full.gif), [compact](../roadmap-bosch-oven-compact.gif), [double cavity MBA578BS7B](../roadmap-bosch-double-oven.gif).
- Dishwashers: [freestanding 60 cm](../roadmap-bosch-dishwasher-freestanding60.gif), [freestanding 45 cm](../roadmap-bosch-dishwasher-freestanding45.gif), [integrated 60 cm](../roadmap-bosch-dishwasher-integrated60.gif), [integrated 45 cm](../roadmap-bosch-dishwasher-integrated45.gif).
- Coffee machines: [both exact fronts](../roadmap-bosch-coffee-maker-0.gif).
- Hobs: [models 1–4](../roadmap-bosch-hob-0.gif), [models 5–6](../roadmap-bosch-hob-1.gif).
- Refrigerators: [models 1–4](../roadmap-bosch-fridge-0.gif), [models 5–8](../roadmap-bosch-fridge-1.gif), [models 9–12](../roadmap-bosch-fridge-2.gif), [model 13](../roadmap-bosch-fridge-3.gif). Separate physical left/right door indications apply to four-door models only; an aggregate compartment door report remains a symbolic indication.
- Hoods: [models 1–4](../roadmap-bosch-range-hood-0.gif), [models 5–7](../roadmap-bosch-range-hood-1.gif).
- Upright freezer: [GSN36VWDGG](../roadmap-bosch-drawer-freezer-0.gif).
