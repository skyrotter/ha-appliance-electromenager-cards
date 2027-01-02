# Consolidated electric-meter category

The [combined candidate](home-controls-irrigation-survivor.md) adds [five individual Fronius meters](../fronius-smart-meter-verified-models.md) to the original category scope below. It has 50 new meter choices in total.

This category-only candidate combines the **45 exact existing electric-meter model choices** from mixed #1176 and #1182 while preserving the existing disc, P1 and Landis+Gyr E360 modes and saved aliases. It does not implement the other appliance cards from those manufacturer-wide branches.

| Scope | Exact donor commit | Choices |
|---|---|---:|
| Shelly standalone PM, EM, 3EM, DIN and kits | `08f49ab273201a4a05d96b73e0108333604ced54` (#1176) | 15 |
| Shelly Pro CB diagnostics (4 physical pole counts × 6 printed C ratings) | same | 24 |
| Shelly Wave PM Mini and PM Mini LR | same | 2 |
| SONOFF POWCT, MINI-1GP, MINI-ZB1GP, PRO-3PCT120 | `9d6b3c7dfdd44cef079c22e00fbee525265a5dec` (#1182) | 4 |

All source-backed standalone instruments retain the original front SVG and optional side view. Wave Mini has its original straight-on front. Two Shelly legacy native aliases and five specific Wave radio-order codes resolve to existing model choices, not duplicated appearances. See [original device guides and supported entity mappings](electric-meter.md), and [historical Wave manufacturer source guide](shelly-wave-relays.md). The latter covers other card categories, which are not part of this electric-meter candidate.

New named instruments use actual explicitly mapped sensor states. Power accepts finite signed W/kW measurements; energy, voltage and current reject incompatible units, malformed/non-finite or impossible negative unsigned values. There is no estimation from a cumulative index, phantom phase/total, inferred battery state or generic relay. One card models one actual mapped point. A Shelly Pro CB is a **diagnostic display only**: the output binary sensor and voltage are independently measured; the printed rated current and physical lever do not indicate a live breaker position, current or trip reason. Never infer that equipment is safe or issue reset, reclose, relay, breaker or remote commands. Named instruments block unsupported custom actuator actions; old established generic modes retain their historical behavior.

Original donor visuals: [Shelly meters group 1](../roadmap-shelly-meter-0.gif), [group 2](../roadmap-shelly-meter-1.gif), [Shelly breaker cases group 1](../roadmap-shelly-breaker-0.gif), [group 2](../roadmap-shelly-breaker-1.gif), [SONOFF POWCT](../sonoff-pow-ring.gif). All are original retained source evidence. A new combined category GIF will show actual dashboard fixture transitions, not physical-meter LED telemetry or a live hardware test.

![Actual combined electric-meter runtime states](../electric-meter-category-native-states.gif)

Local validation on 1.308.0: 3,941 scoped native tests, six legacy meter checks, and 720 actual normal/compact/reduced visual observations over all 45 front models; no service calls, overflows or idle continuous animation. Reversible state transitions are sampled at 25 fps; readings are simulated Home Assistant entity states, not paired equipment. The original mixed PRs remain independently preserved until a maintainer-approved category replacement passes hosted CI.

**Narrow compact layout refinement:** at ≤220px, the exact named compact modes stack the real front above readable telemetry rather than compressing the drawing in a side column. At an actual 160px width and auto-height, all 45 model footprints were measured, not merely tested for presence. Representative single-pole breaker physical artwork grew from 16×38 to 39×91 px, POWCT from 21×39 to 50×93 px, Wave PM Mini SVG from 57×54 to 136×130 px. Existing generic and larger layouts retain their prior behavior. The final source passed 3,992/3,992 scoped native/legacy/compact tests, 720 actual 329/160px normal/reduced observations, and build/20 locale/Portuguese checks.

![Measured 160px compact front examples](../electric-meter-160px-fronts.png)
