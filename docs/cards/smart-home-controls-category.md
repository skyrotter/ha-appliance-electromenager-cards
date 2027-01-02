# Consolidated smart-home controls

The [combined candidate](home-controls-irrigation-survivor.md) adds [five individual Fronius meters](../fronius-smart-meter-verified-models.md) to the original category scope below. It has 50 new meter choices in total.

Four existing card categories are coordinated in a single candidate. The original card tags and selected model/finish/configuration keys remain unchanged. No new hardware integration or additional actuator is introduced.

| Card group | Existing verified category scope | Exact new manual model/finish choices |
| --- | --- | ---: |
| [Simple switch](simple-switch-category-models.md) | Shelly/Wave and SONOFF; 256 model keys, 258 front finish choices, retained side options | 258 |
| [Shutters and shades](shutters-category-scope.md) | Shelly/Wave, SONOFF, Eve Motionblinds and IKEA; 71 unique profiles, 83 actual roller/Venetian card contexts | 71 |
| [Wall tablet](wall-tablet-category-models.md) | 10 Shelly native wall panels, 6 SONOFF NSPanel Pro variants | 16 |
| [Electric meter](electric-meter-category-scope.md) | 41 Shelly/Wave metering/diagnostic choices and 4 SONOFF choices | 45 |

Totals are 390 model/finish/profile choices and 402 actual card contexts. These are manually selected visual profiles and regional/finish options, not unique physical enclosures or a claim of worldwide integration support. Original source compatibility, alias and manual entity mapping instructions are in the linked guides.

Native cards depict only their actual mapped reported entities. The switch output marker is not inferred from wattage, input/event, light or fan state. Named cover controller casing does not indicate manual movement unless the mapped cover reports valid position; feature-gated original explicit controls are preserved. A wall panel configuration brightness value is not a live screen brightness measurement. Named meter and breaker profiles are diagnostics, never breaker/power/relay control. Existing generic control behavior is preserved. No physical hardware was connected to these simulated Home Assistant runtime checks.

## Original actual-runtime previews

- [Simple switch](../simple-switch-category-native-states.gif)
- [Shutters](../shutters-category-native-states.gif)
- [Wall tablet](../wall-tablet-category-native-states.gif)
- [Electric meter](../electric-meter-category-native-states.gif)

All original model guide, exact code alias, legacy fixture and media blobs from the constituent category stages are preserved. The original manufacturer-wide PRs are unaffected by this fork-only consolidation; other card categories remain separate.

## Integrated actual visual checks

[160px auto-height representative gallery](../smart-home-controls-compact-160.png). The exact combined runtime was checked across all 258 switch model/finish choices, 83 shutter/roller/Venetian contexts, 16 tablet choices and 45 meters. 5,464 actual normal/compact/reduced-motion observations passed with positive artwork dimensions and zero unexpected commands. Compact closure and telemetry states remained in bounds. Existing generic choices were checked by focused legacy browser assertions.

## Restored original donor evidence

The two original Shelly input preview GIFs are restored byte-for-byte: [input group 0](../roadmap-shelly-input-0.gif) and [input group 1](../roadmap-shelly-input-1.gif). The [historical archive](../donor-archive/1176/README.md) retains the original mixed-category guide and original static checks that depend on separate card categories. The complete original relay/cover/meter static test runs here, alongside a donor-parity test for the 40 Wave controls selectors and 76 exact order codes. No original source or existing fixture was removed.
