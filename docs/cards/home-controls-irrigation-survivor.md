# Home controls and watering systems — coordinated candidate

This prospective five-card group combines the exact [verified smart-home controls](smart-home-controls-category.md) category with [verified irrigation](irrigation.md). It retains all original control, shutter, wall panel, metering and watering modes, plus their exact original manufacturer model IDs, regional aliases, front artwork, optional side artwork, source-backed compatibility guides, original previews, locale entries and existing fixtures.

| Card scope | New choices | Exact verified staged parent |
| --- | ---: | --- |
| Simple switch | 258 model/finish choices | `3b5b40d8ac8eb96c005f96170c6c9eda85caf85c` |
| Shutters / shades | 71 unique profiles, 83 roller / Venetian contexts | same |
| Wall tablet | 16 | same |
| Electric meter | 45 existing + 5 [Fronius Smart Meters](../fronius-smart-meter-verified-models.md) | same + `09d09d3956bc1438fb2953e968d4749f2dad4b46` |
| Irrigation | 13 (8 SONOFF Hydro/SWV and 5 RainMachine fronts) | `297445dd74ffc3e0bcc0eeaba3d05d642579dfda` |

The previous stage (`b1593c7ed0684095654371abe15f7cf35a7665bd`) retains all 403 choices and 415 contexts. With the five white Fronius fronts the candidate totals 408 choices and 420 contexts. These are manually selected visual choices, not unique physical housings or universal regional integration support.

The named irrigation hardware is read-only: actual mapped valve/zone/program and measured flow/volume only. A RainMachine enabled switch is not assumed to be watering. A queued program is not a running zone. SONOFF valve state and each separately mapped channel remain independent; assumed/missing/incompatible readings are neutral. No new automatic pump, valve or schedule control is introduced. Generic irrigation controls and existing custom map remain unchanged.

[Original combined irrigation preview](../irrigation-consolidated.gif), [exact RainMachine original preview](../rainmachine-native-states.gif), [front/side and actual entity mapping guide](irrigation.md). Original controls media and historical cross-category compatibility archive are retained in their previous locations.

## Manufacturer-donor transfer readiness

Original mixed manufacturer histories are explicitly retained as ancestry: Shelly #1176 `08f49ab273201a4a05d96b73e0108333604ced54` (first parent of stage `b1593c7`) and SONOFF #1182 `9d6b3c7dfdd44cef079c22e00fbee525265a5dec`, actual upstream `9838668c44fc2aeaab934764758b5053ac833c82`, and both exact category source parents above.

This is a **fork-only candidate**, not an alteration to either original public pull request. The original model/finish transfer audit found 286 Shelly and 221 SONOFF actual card contexts and every explicit Wave/order-code and saved/pack alias match at the named destination. This tree implements only the home-controls/watering slice: 194 Shelly and 161 SONOFF contexts, together with separately verified non-donor models. Other manufacturer slices must retain exact model, original media, locale and fixture coverage in their independently tested survivor candidates; no other appliance source is removed from an existing public PR here.

| Original mixed scope | Shelly contexts | SONOFF contexts | Intended independent destination at audit |
| --- | ---: | ---: | --- |
| Included controls + irrigation | 194 | 161 | this candidate |
| Light bulbs/colour/filament + LED strips | 37 | 24 | separate verified lighting candidate |
| Camera, contact, motion, leak and smoke | 31 | 15 | existing #1174 security, evidence repair in progress |
| Room climate | 16 | 1 | existing #1167 room-climate/ambient thermostat card group, evidence repair in progress |
| Gateway / Zigbee coordinator | 3 | 8 | integrated coordinator/gateway stage |
| Smart lock | 4 | 0 | existing #1202 lock/access |
| TRV | 1 | 0 | verified TRV stage |
| Air quality | 0 | 10 | verified air-quality stage |
| BBQ | 0 | 1 | verified thermometer stage |
| Siren | 0 | 1 | verified read-only siren stage |
| Total | 286 | 221 | all original card contexts accounted for |

External card scopes are intentionally not included here; their staging/public status must be checked independently and their complete hosted CI and original evidence transfer confirmed before either original manufacturer PR is repurposed or retired. Existing source and original donor refs remain retained. No physical hardware was exercised.

## Original integrated validation at `b1593c7`

- 1,589 focused browser assertions on the exact combined source, including all 13 irrigation variants, generic irrigation and selected control/cover/meter/tablet legacy and native regressions.
- 1,347 compiled compatibility assertions, including original Wave tests.
- 329 actual irrigation normal/160px auto-height/reduced-motion/side observations across all 13 choices; minimum actual 160px SVG viewport 136×108, visible physical geometry 60.59×94.83; no control overflow or commands.
- 120 actual observations with five card kinds mounted simultaneously in the same dashboard: 10 representative native models, four states and normal/160px/reduced-motion; all positive visible width and height, controls in bounds, no commands. Existing 5,464 control-category observations remain applicable to byte-identical category source.
- Deterministic build and build check, 20 source locales and Portuguese validation.

[Actual integrated five-kind 160px dashboard](../home-controls-irrigation-compact-160.png) · [all 13 actual irrigation fronts at 160px](../irrigation-native-compact-160.png).
