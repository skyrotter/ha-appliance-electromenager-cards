# Verified Siemens and NEFF connected kitchen scope

The 1 January 2027 manufacturer evidence review is deliberately limited to the following connected, exact models. All model photographs were used as front-geometry references only; the cards are native SVG.

| Scope | Current UK catalogue count | Verified choices in this patch |
|---|---:|---|
| [Siemens built-in/compact/combination ovens](siemens-ovens.md) | 29 | 28 new exact native front selectors and one retained existing HB776 selector; includes the three additional exact sous-vide SKUs HS936GCB1, HS938GED2 and HS958KDB1 |
| [Siemens connected dishwashers](siemens-dishwashers.md) | 16 | 16 exact choices, four freestanding and 12 integrated; separate customer-supplied cabinet appearance |
| [Siemens connected cooling](siemens-cooling.md) | 11 | 11 exact choices, seven freestanding and four integrated; no invented cabinet finishes or temperature measurements |
| [NEFF connected built-in coffee machines](neff-coffee.md) | 2 | two current plus two exact legacy models, with four official changeable side trim colours on each Flex model |

All four current listing counts are independently checked against official UK product categories ([ovens](https://www.siemens-home.bsh-group.com/uk/en/mkt-category/cooking-and-baking/ovens?qfeatures=homeconnectable), [dishwashers](https://www.siemens-home.bsh-group.com/uk/en/mkt-category/dishwashers?qfeatures=homeconnectable), [cooling](https://www.siemens-home.bsh-group.com/uk/en/mkt-category/cooling?qfeatures=homeconnectable), [NEFF built-in coffee](https://www.neff-home.com/uk/en/mkt-category/built-in-coffee-machines)). For every named item the exact product page affirms Home Connect connectivity; oven regional product pages and shared photos are identified explicitly in their source ledger. These are 59 new exact selectors and 65 factory-model/finish combinations (not counting optional customer cabinetry appearance), plus the retained original Siemens HB776 selector. The count is not a promise of physical-device validation, a unique drawing for physically identical faces, or the complete global historical Siemens/NEFF catalogue.

**Not included:** Siemens coffee, hobs and hoods; NEFF ovens, hobs, hoods, dishwashers and cooling; other unrelated kitchen product families and manufacturers; standalone microwave models without verified Home Connect availability; unlisted historical and international variants. They need separately reconciled model, finish, hardware face and entity evidence. The official UK Siemens connected coffee landing page exposes 26 matches but only partial exact catalogue listings are available from the current accessible source; this patch does not fill the gap with assumed model aliases. Connected-only manufacturer-category counts do not establish actual Home Assistant API entities on an individual hardware/account/firmware combination.

All telemetry is read from explicit actual entity mappings/device-scoped supported discovery. The card uses its existing manually configured service controls, never assumes device availability is authorization to initiate cooking, cooling or beverage programs, and does not infer physical internal animations from watts or selected programs. No live Home Assistant/device checks performed.

## Real distribution evidence

All 65 new exact model/finish configurations were exercised in the actual browser-rendered normal/split cards and reduced-motion settings. The 11 focused suites report 8,705/8,705 assertions; 13 animated galleries linked from the four model ledgers contain actual captured simulated state changes, not reconstructed motion. Full baseline checks run against the combined final distribution as part of release verification. No physical-device validation claimed.
