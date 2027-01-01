# Battery card category consolidation

This category-only candidate combines nine verified native model choices into `custom:appliance-battery-card`. It preserves the five existing generic, Marstek, Zendure and IZYPOWER model choices and their settings, drawings and legacy behavior. The separate EV charger, Solarbank, Deye Pro-B, UPS and solar-house cards are not modified. No new integration is installed and no physical appliance is controlled.

## Exact provenance and scope

| Current original PR and exact source | Battery-card portion |
|---|---|
| #1181 — b9ab386abf439b4569af9bababe41b7c4159f3a2 | X1-H three-phase A5103 + A5220 physical modules only |
| #1191 — bb91ed5985f6a7d198c31197792920635184f637 | Four exact UK Anker SOLIX portable models |
| #1194 — 75669987c6e0f685b968f1b4f1492de951cf4db9 | Powerwall 2 and 3 |
| #1203 — 090b41fefbf6d81ecab68b6e7702018ca67cf2ae | SolarEdge Home Battery 400V and 48V |

The independent candidate starts at actual upstream `bb33a53b6a5d91c4eeb1e01039094c4a86b93262`. All original source PRs retain their history. The battery-only PRs can be consolidated once exact coverage and hosted CI are verified. Mixed #1181 has separate V1 socket/cable EV charger and Solarbank card scopes, so do not close or drop those other ranges merely because X1 overlaps the category survivor. Reconcile duplicate battery source changes against the real merge order. The test-only browser timing fix remains on its original PR where it belongs and is not copied into this category.

## Nine verified choices, physical scope and actual reports

| Model option | Verified physical identity / report scope |
|---|---|
| `anker_solix_x1_h3` | X1-H A5103 three-phase graphite/silver, A5220 1–6 verified modules (above 3 second stack). One mapped aggregate SOC; no fake per-module telemetry. |
| `anker_solix_c300x` | UK A1723 C300X, independent reported battery status/power and actual input/output channels |
| `anker_solix_c1000_gen2` | UK A1763 C1000 Gen 2, same actual mapped channel restrictions |
| `anker_solix_c2000_gen2` | UK A1783 C2000 Gen 2, same restrictions |
| `anker_solix_f3000` | UK A1782 F3000, same restrictions |
| `tesla_powerwall_2` | Powerwall 2 white OEM front, site aggregate default or explicitly available independently reported unit |
| `tesla_powerwall_3` | Powerwall 3 white OEM front, site aggregate only with explicit scope label; no unsupported per-unit attribution |
| `solaredge_home_battery_400v` | Exact individual 400V Energy Bank/Home Battery unit, explicitly chosen unit scope only |
| `solaredge_home_battery_48v` | Exact 48V stack, first tower 1–3 modules, optional second 0–3, total at most 5. Eleven valid tower layouts, explicitly counted. Stack aggregate only. |

The [battery guide](battery.md), [Anker portable guide](../anker-portable-scope.md), [Tesla guide](tesla-powerwall.md), [SolarEdge guide](../solaredge-batteries-scope.md) retain the exact individual manufacturer, finishes, OEM sources, actual entity scope evidence and unsupported variants. No universal compatibility claim is made. The original X1-H evidence remains linked in the battery guide; its mixed V1 charger footage is not part of the category implementation.

## Native state safeguards

New named profiles accept only valid finite, correctly unit-labelled SOC/power and real explicitly mapped scope and channels. A signed sensor requires the supported convention for its integration; a lone or ambiguous directional sensor must not be treated as actual net flow. Portable inputs/outputs are independently displayed, never subtracted to infer battery charging or passthrough. SolarEdge scope errors and invalid tower layouts remain unknown, not generic fallback. Site and stack reports are labelled as such and not shown as individual module values. No default inferred capacity, energy, time to empty/full, real hardware LED or commanded output. The X1-H separately mapped complete PV group and backup values remain independently reported. The new native profiles disable actuator commands, custom toggle actions and writable extra controls; generic legacy card configurations remain unchanged.

## Actual rendered category evidence

Simulated native state entities, not paired hardware. All artwork is front-facing; normal, compact and reduced-motion views are checked. Representative actual GIF frames are collected from rendered runtime, not simulated movement independent of real card logic.

![Combined motion capture](../roadmap-battery-category-motion.gif)

[Normal state gallery](../roadmap-battery-category-normal.gif) · [Compact state gallery](../roadmap-battery-category-compact.gif)

Native compact layouts below 220px content width now stack the actual front above readable telemetry (without changing generic/legacy or wider split layout), preventing a postage-stamp device drawing. Final actual 185px card gallery minimum SVG width 161px and physical portrait width 48px; no overflow. Final 56 browser-rendered scenes, 168 model/layout observations, no page errors or service calls, idle/unknown/offline and reduced motion remain still. Actual motion capture: 30 × 40ms frames, 29 distinct (one repeated real sample retained).

Validation: **768/768** exact focused official native + legacy battery and locale browser assertions on final source, all 20 locale files and Portuguese checks passed, deterministic build and whitespace checks passed. The earlier broad 58-section keyword match included unrelated heavy Ring/UniFi/lock/vehicle suites and reached its bounded local timeout; no result claimed for that run. Full hosted CI is pending future category PR validation, not claimed here.
