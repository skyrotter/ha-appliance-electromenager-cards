# Bosch UK connected kitchen range

This is a UK-market, model-by-model addition for seven existing appliance card types. The linked ledgers document the exact Bosch manufacturer product pages, verified Home Connect connectivity and physical housing/finish evidence. It is not a claim of worldwide catalogue completeness or that every example is still sold. The cards use native Home Assistant entities or explicit manual entity mappings, not an assumed physical-device connection.

| Range | Verified models | Drawing and source ledger |
| --- | ---: | --- |
| Series 8 ovens and compact multifunction ovens | 14 | [Ovens](bosch-series8-ovens.md) |
| 45/60 cm dishwashers | 28 | [Dishwashers](bosch-uk-dishwashers.md) |
| Built-in coffee machines | 2 | [Coffee](bosch-uk-coffee.md) |
| Connected induction hobs | 6 | [Hobs](bosch-uk-hobs.md) |
| Refrigerators and fridge-freezers | 13 | [Cooling](bosch-uk-cooling.md) |
| Extractor hoods | 7 | [Hoods](bosch-uk-hoods.md) |
| Upright freezer | 1 | [Freezer](bosch-uk-freezer.md) |
| **Total** | **71** | Exact models listed in each ledger. |

All additions feature the appliance's straight-on front elevation, or the hob's straight-on orthographic cooking surface. Cabinet-integrated appliances use neutral cabinetry because the kitchen door is customer-supplied. Previous generic illustration choices, angled/side views, existing model keys, manual entity choices and overrides remain available where previously supported. Home Connect connection, program selection, a setpoint or electrical power consumption does not establish that a heating element, compressor, extraction fan or coffee dispenser is active. The drawings use actual reported operation and explicitly mapped independent signals; they never issue a new unsupported remote-start command or infer per-zone heat, residual heat, dispensing, thermal output or physical door sides from overall operation.

Numeric sensor states are validated as actual finite decimal quantities before branded progress/per-zone/vent and temperature display. Unknown, malformed or unavailable measurements do not become guessed readings. The source ledgers specify exactly which symbols are illustrative status indicators rather than measured mechanical movement.

## Deliberate exclusions

Standalone UK Bosch microwave models checked in this audit did not have an affirmative OEM Home Connect connectivity flag. Existing manual/generic microwave choices are unchanged. No unverified standalone microwave, wine cooler, kettle or additional non-connected SKU is claimed by this range. Other UK or international model numbers and regional variants can be added when their compatibility, geometry and finish are independently verified.

Integration documentation: [Home Connect for Home Assistant](https://www.home-assistant.io/integrations/home_connect/) and [Home Connect API](https://api-docs.home-connect.com/). Use the named model and only the actual capabilities exposed by your Home Assistant integration.
