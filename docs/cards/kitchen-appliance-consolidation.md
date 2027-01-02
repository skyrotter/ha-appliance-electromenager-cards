# Verified kitchen and laundry appliance cards

This single kitchen-appliance contribution integrates connected ovens, refrigerators, upright freezers, coffee machines, washers/washer-dryers/dryers/dishwashers, hobs and extractor hoods into their existing card kinds. No new unrelated card kind, generic/legacy model removal, or live Home Assistant operation is introduced. Model selection remains manual/explicit; original verified physical fronts and exact finish/model options remain, with actual entity-driven state reporting, compact and reduced-motion support.

## Model-specific ledgers

- [Oven models](oven-category-consolidation.md)
- [Laundry and dishwasher models](laundry-category-consolidation.md)
- [Bosch Serie 4 SMI4 semi-integrated dishwashers](bosch-smi4.md)
- [Bosch Serie 6 SMI6 semi-integrated dishwashers](bosch-smi6.md)
- [Bosch SPI slimline semi-integrated dishwashers](bosch-spi.md)
- [Siemens iQ300 SN53 semi-integrated dishwashers](siemens-sn53.md)
- [NEFF S145 semi-integrated dishwashers](neff-s145.md)
- [Refrigerator models](fridge-category-models.md)
- [Drawer freezer models](drawer-freezer-category-models.md)
- [Coffee machines](coffee-maker.md)
- [Hob models](hob-category-consolidation.md)
- [Extractor hoods](hood-category-consolidation.md)

Original mixed brand-specific guides, model evidence and all original media are preserved, including the bounded manufacturer catalogues and held/unverified model caveats. [Original source provenance archive](../kitchen-history/README.md) contains exact historical documentation bytes and hashes, with original static fixtures retained in `tests/historical-kitchen`; runnable model-specific and combined static tests remain in `tests`.

The original current five mixed donor PRs #1172, #1175, #1179, #1184, #1185 contain 197 model keys (plus six additional exact NEFF Flex trim configurations). This integrated contribution also preserves the previously independent exact kitchen/laundry stage additions and existing generic/legacy profiles. No inferred heating, physical fan movement, airflow, remote start, or compartment data unsupported by the integration. Simulated HA entities verify state semantics, not live paired devices.

## Exact selector inventory

556 total picker keys across ten actual card kinds, including 489 verified native keys and 67 retained generic/legacy choices. The two NEFF Flex models each have four exact trim colours, contributing six additional selectable configurations (495 verified native configurations total). Independent stage inventories and original 197 donor model keys were checked against the combined compiled picker with no missing or duplicate keys.

[Model ledger](../kitchen-history/original-model-ledger.json) · [Integrated model inventory](../kitchen-history/integrated-model-inventory.json) · [Original localized labels parity](../kitchen-history/original-locale-parity.json).

The separate BBQ thermometer picker retains nine keys, including six native additions (four INKBIRD finishes, SONOFF BMT01 and Ninja OG901UK). Including those six brings the combined native model and finish count to 501. See the [coffee styles](coffee-maker.md) and [BBQ models](bbq-thermometer.md).
