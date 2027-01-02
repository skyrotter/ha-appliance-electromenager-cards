# Consolidated verified native 3D printer category

This category includes upstream `e3a83f37ff78ea543f4287653eff3a5fc6f17ffa` and preserves [#1188 at 6591f2e4](https://github.com/skyrotter/ha-appliance-electromenager-cards/pull/1188). The original consolidation began on `bb33a53b6a5d91c4eeb1e01039094c4a86b93262`.

| Source | Exact head | New exact front selections |
|---|---|---:|
| [Anycubic Kobra and Elegoo Neptune 4 Max (#1188)](anycubic-neptune-verified-fronts.md) | 2571976957ec601879b0c17e5ec578abc861446e | 8 |
| [QIDI X 3 series](qidi-x3-moonraker.md) | Added on top of `43dff4b9d14ea72cac451aa9bed8730ad67cedf5` | 3 |
| [QIDI](qidi-moonraker-models.md) | 9ab86de6f84cdc03c424fbd7e8e7c01e21907001 | 5 |
| [Anycubic donor recovery](anycubic-recovered-fronts.md) | a0654402215510fabb1c5244e271a571f11e9591 | 15 |
| [Sovol and Voron reference builds](sovol-voron-moonraker-models.md) | b36405620a450d821c2ff706d438cb77ee7572a8 | 9 |
| [Creality K1, K1C and K1 Max](creality-k1-moonraker.md) | Added on top of `7bfccb6cb124275799bdff5844da6194e11fd6bb` | 3 |
| [Creality K1 SE](creality-k1-moonraker.md) | Added after `9ed27c439691636a9716a984baa798154953bfd2` | 1 |

**44 native choices and 72 legacy entries give 116 distinct picker options** including the generic drawing. All 22 earlier native profiles remain. The [Anycubic guide](anycubic-recovered-fronts.md) accounts for the 24 selectors from closed #1122, including seven compatibility aliases and two held models.

The original consolidation included 22 new choices and 72 upstream entries. The upstream Bambu Lab #1113, Elegoo #1116 and Prusa #1115 ranges are already merged and retained, together with the Creality, existing Anycubic Kobra X and legacy printer cards. The older Anycubic range PR #1122 closed without merge; its unverified ACE accessory / Photon / remaining Kobra variants are **not** reintroduced here. Its original branch remains intact. Unsupported models remain out of scope pending exact OEM and HA entity evidence.

The read-only category dispatcher covers the 44 native choices. Creality K1, QIDI, Sovol and Voron share the same strict Moonraker actual print-job state/progress/temperature adapter and single-device discovery rule; all model/finish/reference-kit art differences remain. Anycubic/Neptune use their original verified job-state mappings, with genuine explicit online/error inputs and individual temperature units. Their separately mapped measured power readout, when configured, does not contribute to print-state classification; no power-based state fallback. No synthetic 100%, motion of nozzle/gantry/bed, heater status, physical LCD or filament inferred from a job. Report independent native measured sensor states only. Home Assistant controls, remote heat, G-code, starting, pausing, cancelling and other actuation are not enabled by these new modes; no generic extra-controls or action-service tile. Legacy features are unchanged.
The combined capture below shows the earlier 22 additions. The [15 recovered fronts](../anycubic-recovered-fronts.png) were also captured in Chromium using simulated HA entities. Only reported activity, progress and mapped slot indicators animate. Reduced motion disables these effects.
Original source guides and manufacturer GIFs remain in the branch. This combined actual Chromium capture uses simulated HA entity data, not physical printer or live HA testing. Motion is the status marker or actual reported progress, and reduced motion suppresses it.

![Actual combined native front states](../printer-3d-native-combined.gif)
