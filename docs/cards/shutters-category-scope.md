# Consolidated shutters and shades category

The repository implements roller-shutter and Venetian-blind cards through the shared existing `src/cards/shutters.js` module. This coordinated category-only candidate combines 71 new unique manual model/finish/size profiles, 83 actual model/card-kind combinations. All previous generic windows, shutter, Somfy, awning, curtain and other legacy behavior stays intact. No new card tag or integration is added.

| Range | Exact donor | Unique new profiles | Actual card contexts |
|---|---|---:|---:|
| Shelly native cover controllers | #1176 `08f49ab273201a4a05d96b73e0108333604ced54` | 8 | 16 (roller + Venetian) |
| Shelly Wave cover controllers | same | 4 | 8 (roller + Venetian) |
| SONOFF MINI / Orb shutter controllers | #1182 `9d6b3c7dfdd44cef079c22e00fbee525265a5dec` | 4 | 4 (roller only) |
| Eve Motionblinds and IKEA shade styles | verified prior `884a44b479334b3741fcc011ce4a40cd3d464197`, previous fork stage | 55 | 55 (52 roller/cellular/TDBU, 3 Venetian) |

See [original controller and shade mapping guide](shutters.md), [Eve/IKEA exact OEM size and model ledger](../native-shades-scope.md), [historical Shelly Wave exact source ledger](shelly-wave-relays.md) and retained [Shelly front and actual states](../roadmap-shelly-cover-0.gif), [Eve/IKEA real runtime shade states](../native-shade-states.gif). The Wave guide also covers separate card categories; only the cover slice is implemented here. Seven exact Wave radio order codes refer to the four physical cover choices, not extra duplicated selectors.

Native Shelly/Wave controllers retain actual original physical front art, optional side views where supported, actual cover position/tilt and manual controls only when an actual compatible selected cover advertises the relevant feature and is currently valid. SONOFF exact fronts retain the original manual feature-gated actions; an assumed position is not a physical rail measurement. All three manufacturer controller implementations remove unsupported generic action/relay routes. The displayed window and slats disappear rather than retain a stale/inferred position or tilt when an actual report is unavailable. Motion cues are driven by actual `opening`/`closing` reports, not estimated travel-time, open/closed labels or a selected model's appearance. Reduced motion and explicitly disabled animations suppress named-controller scene transitions and animation; immediate recovery from missing telemetry does not animate from an invented starting position.

Eve/IKEA shade models remain read-only, including optionally and independently mapped calibrated top-down/bottom-up rails. Assumed positions and missing/invalid data do not produce fabric geometry. Select only actual known dimensions/fabric; manufacturer-specific motor identity does not determine bespoke fabric. The read-only shade editor hides unsupported control/action/slider fields. Existing legacy scene mappings and user-managed controls remain preserved, not retroactively reinterpreted.

No live physical testing, installation, calibration, automatic commands or unsupported device features are claimed.

![Combined controller and shade runtime transitions](../shutters-category-native-states.gif)

Exact scoped current-upstream validation: 1,503 browser assertions, including legacy controls and same-height/window scene fixtures; 1,328 actual normal/compact/reduced model-card observations across all 83 contexts, no overflow, unsafe automatic actions or continuous inactive animations. Actual 25 fps runtime captures use simulated Home Assistant entities, not a physical appliance or separate fabricated animation. Deterministic build and all 20 locales/Portuguese passed.

**Narrow compact layout refinement:** named Shelly/Wave controllers at ≤220px stack the real front scene over telemetry instead of compressing artwork into a side column. Actual 160px auto-height all 83 contexts checked for visible physical art width/height and containment within the SVG, not merely node presence. Minimum measured SVG 128×92 px and physical controller footprint 24×38 px across 664 narrow observations; thin Pro 2PM retained exact aspect ratio at 24×87 px and is fully inside the viewBox. Larger layouts and established generic/Somfy modes are preserved. Final tested source: 1,586/1,586 native+legacy+compact browser assertions, 1,328 actual 329/160px normal/reduced scenes, no overflow or automatic calls.

![Actual compact controller examples at 160px](../shutters-160px-fronts.png)
