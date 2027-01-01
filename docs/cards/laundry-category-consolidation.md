# Laundry and dishwasher category consolidation

This independent category candidate combines 173 exact model/finish selectors from previously tested manufacturer batches: **51 washers, 13 washer-dryers, 31 dryers, 78 dishwashers**. It starts at actual upstream `bb33a53b6a5d91c4eeb1e01039094c4a86b93262`; all legacy and current upstream model selectors, generic controls, cycle/phase and paused/ending door handling remain available. The new profiles themselves are read-only and use explicitly mapped integration reports. No new upstream PR, upstream merge or existing PR branch modification is part of this staging.

## Exact source provenance and overlap

| Source | Exact tested / current remote head | Category scope |
|---|---|---|
| Bosch laundry | 47c9ebc83f75a961e4d2f8f32a20344840ad224f | 12 |
| Samsung laundry | 884ca0b73b44822d4bab07677e4410d08e5e75a8 | 15 |
| Siemens laundry | 2d62a06e2165da2684922707e3e5228742fcd836 | 13 |
| Miele laundry | 3a19dae5ad8dd5ecc4e17322123454dda6eacffa | 27 |
| AEG/Electrolux laundry | 7d781157c9d034c21e183e1c28882aa8f9237f3a | 24 |
| Whirlpool laundry subset | c6ee58be177603b092912a8b64511c255b8abbe6 | 4 (washer/dryer only) |
| Bosch kitchen #1172 | f757eccccaa73e9b6b3289134627a13486ebaf7c | 28 dishwashers only |
| Siemens/NEFF kitchen #1175 | 762d29068dfc46fceaa168d8e128f8b3d85a13f7 | 16 dishwashers only |
| AEG/Electrolux kitchen #1179 | fb2f45bf8252eb3091cb7307f66f5631660f1cda | 13 dishwashers only |
| Haier #1185 + staged Candy/Hoover | 3ac22b3f1f94d30a8c607c4dcfe81d81fbd2b03d + 73c715e208d9756aae7d3817c09b1950a10e4756 | 2 Haier + 4 Candy/Hoover |
| Miele dishwasher #1193 | 0b536159599bbff57d4866250143772e55caec3b | 8 |
| Gaggenau dishwasher subset | 54a546b25d7f6eed6608f497fcb949cd82796bcb | 7 |

The model-specific drawings and manufacturer documentation are retained in the [category guide](washer-dryer-dishwasher.md). This branch includes no new oven, hob, refrigerator, coffee maker or air conditioner model key. Existing category-independent shared utility calls are preserved, with native model runtime dispatch gated by kind and exact SKU. The hOn dishwasher renderer is included once, combining Haier and Candy/Hoover. Its old mixed kitchen PR and staged branch remain untouched. The corresponding mixed-category PRs must be reconciled against maintainer's exact chosen upstream head before any future category PR; do not open duplicate proposals or add the other categories back into this one. If original multi-category proposals merge first, retain already merged source/art/selector content, remove only duplicate deltas from the new PR and rerun integrated checks.

Motion and status use actual mapped HA integration reports, not assumed physical drum/water/heater/fan telemetry. For Samsung, an illustrative phase-specific motion cue is driven only by reported supported job stage, not inferred from power. Most other models use an abstract symbolic activity cue. An explicit open door/contact suppresses motion, even if `show_door_alert: false`. Missing or unsupported native reports remain unavailable/neutral or explicitly powered-only without inventing a cycle. No appliance service commands or inferred real load, water, or safety conditions. Finishes and cabinet placeholders are exact bounded source evidence, not a worldwide catalogue; each original guide records compatibility tiers and exclusions.

## Actual combined runtime evidence

A representative cross-manufacturer browser-rendered gallery (normal, compact, active, inactive, paused, finished, unavailable, open contact, reduced motion) uses simulated native Home Assistant entity reports. Existing per-brand media captures remain with their verified guides. The actual combined captures do not prove a physical hardware pairing or imply all optional entities are exported on every variant.

![Combined representative motion capture](../roadmap-laundry-category-motion.gif)

[Normal state gallery](../roadmap-laundry-category-normal.gif) · [Compact state gallery](../roadmap-laundry-category-compact.gif)

Local acceptance: 13,249/13,249 related official browser assertions passed, all 20 i18n and Portuguese validation passed, deterministic build current and no whitespace errors. Final representative gallery: 70 scenes, 210 model/layout observations, explicit contact suppresses motion even with hidden alerts, 30 sampled runtime motion frames at 40 ms; no page errors or service calls. These are simulated fixtures, not a hardware or hosted CI guarantee.
