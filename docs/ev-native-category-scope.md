# EV charger category consolidation

One category-only change on tested upstream `bb33a53b6a5d91c4eeb1e01039094c4a86b93262`. Source-only semantic reconciliation, not a merge of other appliance categories. Before any upstream submission, check the maintainer's current main, mixed #1181 and other outstanding EV-related commits: if they have changed, semantically reconcile and rerun regression. Do not apply these independently staged branches again to the consolidated category.

| Scope | Exact previously staged head | Added model choices |
|---|---|---:|
| [Easee](easee-chargers-scope.md) | aa8a3482c1f7f989bfcdc1c0c93be8e3a3d1f26b | 34 |
| [go-e](goe-chargers-scope.md) | 93e3cda63f21f2f6f0f4c8ebf3b5aa643c33de8f | 12 |
| [V2C](v2c-verified-models.md) | 865bb51ef2e1f03efafa1701dfb4d73b6d0eaafd | 8 |
| [OpenEVSE](openevse-verified-models.md) | 7e45d59227c0b4fd76f9bfed1b80125b6f9bc77e | 4 |
| [NRGkick](nrgkick-verified-models.md) | 3a7f39dd57139ab5d9442af0bbf32cbb9fd80f82 | 5 |
| [Anker SOLIX V1, EV-only portion of #1181](anker-v1-ev-scope.md) | b9ab386abf439b4569af9bababe41b7c4159f3a2 | 2 |

65 new model/finish/rating choices, all manual selection of exact source-validated fronts. Previous model registries, conventional vehicle scene, and #1229 Legrand Green'up Home behaviour remain unchanged. Exact guide and original manufacturer animations retained from each staged source. The Anker mixed PR also contains battery X1 work, which is deliberately excluded here and must remain in the battery category. The mixed original PR remains untouched; do not separately merge its obsolete V1 charger scene implementation after the category PR.

The native mode uses one explicit registry, card shell, visibility observer, read-only action guard and strict sensor parser with vendor-specific telemetry/status adapters. Select only genuine entities for each exact charger, not a different device's sensors. Vendor enum status or explicit binary status may animate an exterior card marker when actually reporting charging, not physical LED, cable or grid-flow inference. No new remote charging/actuator actions. Physical LED surfaces are unlit decorative artwork in native fronts. Original generic and legacy options preserve their established functionality.

The A5191 V1 native front adapts the original OEM geometry, replacing the former simulated connected cable and vehicle scene with a stationary physical housing and independent indicator. Explicit optional session/distance/cost/SOC/limit mappings remain read-only; no derived quantities from defaults.

![Real browser capture of combined native charger states](ev-native-combined.gif)

Tests simulate Home Assistant entity states in Chromium; no physical charger testing or installation. Hosted full Validate must run during eventual category PR.
