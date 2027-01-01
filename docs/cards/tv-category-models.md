# Television card: exact manufacturer profiles

All television profiles use the existing `appliance-tv-card`. Select the actual model and an OEM-supported mount or finish. The classic drawing, LG TV models, generic projectors and all pre-existing configuration keys remain available. There is no new card type.

| Manufacturer | New selectable front profiles | Individual source guide |
|---|---:|---|
| Samsung | 38 | [Samsung exact TV range](samsung-tv.md) |
| Sony | 27 | [Sony BRAVIA](sony-tv.md) |
| TCL / Roku televisions | 24 | [TCL exact televisions, including regional models](tcl-tv.md) |
| Panasonic | 12 | [Panasonic VIERA](panasonic-viera.md) |
| Philips | 25 | [Philips Google TV](philips-google-tv.md) |
| Hisense | 45 | [Hisense UK VIDAA TV](hisense-tv.md) |

Total: 171 new selectable front models plus 23 compatible Samsung historical model aliases documented in its guide. The aliases intentionally reuse an OEM-backed matching front without duplicating picker options. All prior brand model definitions and genuine finish/mount options are retained. Each guide distinguishes exact references, supported integrations, any held variants and native/manual entity mapping. Original GIF and visual references are retained.

![Actual television card state demo](../tv-category-native-states.gif)

## Reported-state behavior and safeguards

- A reported playback status controls a symbolic playback indicator. Android TV Remote and explicit assumed playback states are treated as on/unknown playback, not as real video activity. Source or app labels and media titles are metadata only, not a claim to display actual content or measure panel brightness.
- Native control buttons/actions are guarded by advertised feature flags, current state, the actual reported volume, and valid source list. Brand-specific navigation uses an explicitly mapped compatible available remote. Hisense is deliberately read-only; no native controls or inferred casting/remote actions.
- Philips Ambilight shows only the explicitly mapped fixed RGB/brightness light report when available; the fixture does not synthesize video-following colours. It uses the real reported colour, not an inferred gradient. No other new physically measured backlight or content claim is made.
- Off, standby, unavailable and paused states are visibly differentiated without an invented active video feed. Where animation is present, reported playing/buffering drives a symbolic cue. Users can disable motion; reduced-motion is respected.
- Tested with the existing built card in mock Home Assistant state fixtures, not on physical hardware.

## Category release scope

This fork-only category candidate combines the TV portion of existing #1173 (Samsung), #1177 (Sony/TCL AV), #1186 (Panasonic), #1192 (Philips), plus the separate staged regional TCL/Roku television and Hisense work. Do not merge duplicate implementations from those branches. If an overlapping PR merges first, reconcile the exact merged content and rerun the integrated regression before submitting the category PR. The mixed #1177 Epson projector and Roku standalone streaming-player work is intentionally not in this television category; those remain distinct existing category work and must not be lost. No changes to original open PRs or other staged branches.
