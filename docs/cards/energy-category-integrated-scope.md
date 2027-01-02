# Integrated energy generation, storage and charging candidate

This fork-only candidate is the complete combined scope of the existing energy-related cards. It does not change the independent source PRs or create a new card/integration. The existing card kinds and their user-selectable configuration semantics stay separate; this is an optional shared review/merge grouping of their source.

| Existing card scope | Exact verified source head | Native model/appearance choices |
|---|---|---:|
| Battery | #1191 `3dba695a556747c6a9e1c33ded1b65eace59f2ca` | 9 new profiles (Anker X1-H and portable, Tesla Powerwall, SolarEdge storage) |
| Solar house / individual energy component | #1198 `9cecc49b4057149b024ec9ec7214b8140243233b` | 90 new profiles (Fronius 5, SolarEdge 3, GoodWe 12, SMA 21, SolaX 9, Victron 40) |
| Solar house extension | [KOSTAL PLENTICORE plus G1](solar-house.md#kostal-plenticore-plus-g1) | 6 ratings, bringing the native solar component total to 96 |
| Solar house extension | [GoodWe GW5K-ET and GW8K-ET](../goodwe-inverters-scope.md#gw5k-et-and-gw8k-et) | 2 white fronts, bringing the native solar component total to 98 |
| Solar house extension | [Enphase IQ8](solar-house.md#enphase-iq8-microinverters) | 3 black microinverters, bringing the native solar component total to 101 |
| Solar house extension | [Hoymiles HMS-2T](solar-house.md#hoymiles-hms-2t-microinverters) | 5 silver and black microinverters, bringing the native solar component total to 106 |
| EV charger | verified transfer stage `c316ca8b0cdee940f8fa21c1d64c3a01f7f0f734` | 65 new options (Easee 34, go-e 12, V2C 8, OpenEVSE 4, NRGkick 5, Anker V1 2) |
| EV charger extension | [Hypervolt Home 3 Pro](ev-charger.md#hypervolt-home-3-pro) | 3 finish choices, bringing the native charger total to 68 |
| EV charger extension | [Zaptec Go](ev-charger.md#zaptec-go) | 6 cover choices, bringing the native charger total to 74 |
| Solarbank | verified archival stage `41fcd481da162571025b8e5a27c0efd783912eb4` | 10 exact frontal options, six new and four existing corrected |

**199 new or revised native choices (195 additions plus four revised Solarbank front choices).** The existing generic, photo, legacy scenes and established controls are retained. Exact old guides and actual GIF evidence for the four source categories remain intact: [battery](battery-category-consolidation.md), [solar house](solar-house.md), [EV charger](../ev-native-category-scope.md), [Solarbank](solarbank.md). Original mixed Anker scope and actual V1/X1 capture are archived unchanged: [historical scope](../anker-energy-combined-scope.md), [original mixed evidence](../anker-v1-x1-states.gif). Those historic artifacts describe the old mixed submission, not new physical or integration support.

One exact independent model/telemetry scope is maintained per card. Inverter and component measurements are explicitly mapped and do not infer site/grid origin, battery charging, per-module data, or hidden channels. Battery scopes distinguish site, individual, physical module layouts and explicit aggregate stack without guessing capacity or flow. Native EV charger profiles are read-only and do not infer vehicle, cable or physical LED state. Native Solarbank fronts use validated actual signed/directional reports and complete actual aggregate measurements; the existing legacy photos/illustration retain their historical behavior. No new remote heating/charging, switching, safety, or other actuator commands; no physical hardware testing.

All 70 independent source/document/media files are initially exact donor blobs. Shared sources (`build.js`, `docs/tests.html`, locale files) are semantically merged: all 407 original fixture insertion lines and 127 distinct locale additions/changes per locale retained. Deterministic build generated once. Any narrow-only correction found during the integrated compact visual verification is documented separately below.

Original #1191 and #1198 hosted CI were green at the preserved source heads; #1181 remains mixed and no source PR was changed by the candidate. This grouping should only replace corresponding open source PR scopes after explicit maintainer/user sequencing, exact current upstream rebase and hosted full Validate. Separate smart-home electric-meter work is not included.

## Original integrated validation before Hypervolt

Current upstream 9838668c44fc2aeaab934764758b5053ac833c82 (1.308.0). Actual combined browser run passed **4,085/4,085** scoped native and legacy checks. **1,290 actual 160px normal/reduced render observations** passed: 546 solar-house (90 native components and one legacy profile), 520 EV charger (all 65), 84 battery (all 9 native models, 12 representative stack/scope configs), 140 Solarbank (all 10). SVG and physical-art dimensions measured in actual Chromium, not just node existence. Minimum observed physical front width × height: solar house 28.37 × 41.78 px, EV 117.33 × 170.31 px, battery 40 × 56 px, Solarbank 32.54 × 24.24 px (short E1600 front inside complete system schematic). Source runtime files remain byte-identical to the independent tested predecessors; no new compact regression found. No overflow or automatic actuator calls in these native probes. All 20 locale and Portuguese checks and deterministic build passed.

![Actual 160px integrated energy card front examples](../energy-160px-verified-fronts.png)
