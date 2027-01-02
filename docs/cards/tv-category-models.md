# Television card: exact manufacturer profiles

All television profiles use the existing `appliance-tv-card`. Select the actual model and an OEM-supported mount or finish. The classic drawing, LG TV models, generic projectors and all pre-existing configuration keys remain available. There is no new card type.

| Manufacturer | New selectable front profiles | Individual source guide |
|---|---:|---|
| Samsung | 38 | [Samsung exact TV range](samsung-tv.md) |
| Sony | 45 | [Sony BRAVIA](sony-tv.md), including [UK X90K](sony-x90k.md), [UK X95K](sony-x95k.md), [UK A90J](sony-a90j.md) and [UK XF9005](sony-xf9005.md) |
| TCL / Roku televisions | 24 | [TCL exact televisions, including regional models](tcl-tv.md) |
| Panasonic | 16 | [Panasonic VIERA](panasonic-viera.md), [UK DX650B](panasonic-dx650b.md) and [US ST50 plasma](panasonic-st50.md) |
| Philips | 30 | [Philips Google TV](philips-google-tv.md) |
| Hisense | 45 | [Hisense UK VIDAA TV](hisense-tv.md) |
| LG | 30 | [LG webOS exact televisions](lg-webos-exact.md), [UK C44LA](lg-c44la.md), [UK C54LA](lg-c54la.md), [US G4](lg-g4-us.md) and [UK NanoCell](lg-nano90a6b.md) |
| Epson (same existing TV card, projector fronts) | 18 model keys / 25 model-finish combinations | [Epson exact projector models](epson-projectors.md) |

Total: 246 new selectable front models plus 23 compatible Samsung historical model aliases documented in its guide. The aliases intentionally reuse an OEM-backed matching front without duplicating picker options. All prior brand model definitions and genuine finish/mount options are retained. Each guide distinguishes exact references, supported integrations, any held variants and native/manual entity mapping. Original GIF and visual references are retained.

![Actual television card state demo](../tv-category-native-states.gif)

## Reported-state behavior and safeguards

- A reported playback status controls a symbolic playback indicator. Android TV Remote and explicit assumed playback states are treated as on/unknown playback, not as real video activity. Source or app labels and media titles are metadata only, not a claim to display actual content or measure panel brightness.
- Native control buttons/actions are guarded by advertised feature flags, current state, the actual reported volume, and valid source list. Brand-specific navigation uses an explicitly mapped compatible available remote. Hisense and the eight exact LG webOS models are read-only. Their cards issue no remote or casting actions.
- Philips Ambilight shows only the explicitly mapped fixed RGB/brightness light report when available; the fixture does not synthesize video-following colours. It uses the real reported colour, not an inferred gradient. No other new physically measured backlight or content claim is made.
- Off, standby, unavailable and paused states are visibly differentiated without an invented active video feed. Where animation is present, reported playing/buffering drives a symbolic cue. Users can disable motion; reduced-motion is respected.
- Tested with the existing built card in mock Home Assistant state fixtures, not on physical hardware.

## Category release scope

The category contains 246 television and projector models plus [23 standalone streaming players](tv-box-consolidated.md) on the existing TV-box card, for 269 profiles across both cards. The original television and projector contributions came from #1173, #1177, #1186, #1192 and regional TCL/Roku and Hisense branches. The thirty exact LG webOS models complement the legacy LG family drawings. Standalone Roku players remain separate from Roku televisions.

### Native Epson projector behavior
The physical model is distinct from the reported projector power: no inferred playback or channel navigation, separate explicit blanking, and only actual advertised power/source/volume/mute controls on the mapped projector. A known casting-player or explicitly assumed state cannot itself establish native projector power; independent real measured power can drive a read-only symbolic glow. No fake measured lamp intensity, duration or warm-up. The optical cue has a short normal-state opacity transition, with a corrected reduced-motion specificity override that removes it entirely when motion is disabled. The corrected TV stage is the exact prerequisite; its halted door-open animation fix remains unchanged.

![Combined TV and projector category state demo](../tv-projector-category-states.gif)
