# Philips Google TV / Ambilight exact front models

These 30 actual /12 product references have OEM leaflets declaring Google TV, actual cabinet dimensions, finish/stand design and wall mounting. Choose the existing TV's mapped `media_player` in `custom:appliance-tv-card`, then the exact model. The [Android TV Remote integration](https://www.home-assistant.io/integrations/androidtv_remote/) supports compatible Android/Google TV devices and requires pairing with the TV; it supplies power, active app name and volume, **not actual playback status**. Its raw or explicitly assumed media state will therefore never animate playing/paused/buffering or advertise state-dependent play/pause controls. For actual playback use an existing, paired Cast or universal media player that genuinely exposes the state; Cast alone does not prove physical panel power. Optional `screen_switch` is a real mapped screen-state entity. User-selected sources only use the entity's advertised feature bits and actual source list. Explicitly choose an active `remote` entity registered to Android TV Remote or [Philips TV (JointSPACE)](https://www.home-assistant.io/integrations/philips_js/) if separately supported by your television; no network direct commands or hidden device detection. Exact current pairings are not asserted. Source icons are illustrative labels, not a screenshot of the active programme.

Actual case finish is fixed to the documented metal bezel or anthracite-gray finish. Satin-chrome EVO pedestal in smaller 808, satin-chrome octagonal central plate in smaller 809, pill/rounded central plate in smaller 810, silver 77-inch feet, black 909 sticks, grey 910/black 950 diamond feet, floor column of 959, and anthracite swivel/feet of PUS8808; actual grille is physical artwork only, not speaker/decoder activity. Dimensions in millimetres (width × height without stand, overall standard stand height and stand width or distance between feet), not implied depth. All front orthographic schematics; no OEM artwork embedded.

| `model` | OEM exact reference | Bare W × H | Total stand H / width | Physical shape / finish | Ambilight sides |
|---|---|---:|---:|---|---:|
| `philips_42oled808` | [42OLED808/12 (2023)](https://www.documents.philips.com/assets/20230802/18356e8b4bda4c73b23cb05200c34976.pdf) | 932 × 541 | 606 / 400 | Metal bezel, satin-chrome EVO pedestal | 3 |
| `philips_48oled808` | [48OLED808/12 (2023)](https://www.documents.philips.com/assets/20230802/ace221ca0e0a4bd4a703b05200c56416.pdf) | 1070 × 618 | 684 / 450 | Metal bezel, satin-chrome EVO pedestal | 3 |
| `philips_55oled808` | [55OLED808/12 (2023)](https://www.documents.philips.com/assets/20230727/c7ed662e8e2f4e11bc35b04c00fb62b8.pdf) | 1225 × 707 | 773 / 500 | Metal bezel, satin-chrome EVO pedestal | 3 |
| `philips_65oled808` | [65OLED808/12 (2023)](https://www.documents.philips.com/assets/20230802/2996af52aee54e9db3a8b05200c4c1e9.pdf) | 1444 × 831 | 896 / 550 | Metal bezel, satin-chrome EVO pedestal | 3 |
| `philips_77oled808` | [77OLED808/12 (2023)](https://www.documents.philips.com/assets/20230727/06f1855271444f5c9ab8b04c00f9ced9.pdf) | 1723 × 991 | 1011 or 1056 / 803 | Metal bezel, twin satin-chrome feet, standard or raised | 3 |
| `philips_42oled809` | [42OLED809/12 (2024)](https://www.documents.philips.com/assets/20240216/2e9262b1706d4701bf99b11800d00cc5.pdf) | 932 × 541 | 606 / 400 | Satin-chrome geometric pedestal | 3 |
| `philips_48oled809` | [48OLED809/12 (2024)](https://www.documents.philips.com/assets/20240216/2bf30a22c8064e158cc8b11800cf0b9e.pdf) | 1070 × 618 | 684 / 450 | Satin-chrome geometric pedestal | 3 |
| `philips_55oled809` | [55OLED809/12 (2024)](https://www.documents.philips.com/assets/20240216/8aec616927c5496f9c70b11800d03780.pdf) | 1225 × 701 | 773 / 500 | Satin-chrome geometric pedestal | 3 |
| `philips_65oled809` | [65OLED809/12 (2024)](https://www.documents.philips.com/assets/20240216/1e5c01f8aee54d7788f3b11800ceae3b.pdf) | 1444 × 831 | 900 / 550 | Satin-chrome geometric pedestal | 3 |
| `philips_77oled809` | [77OLED809/12 (2024)](https://www.documents.philips.com/assets/20240215/e11e537759544860b6ddb11700d0a00e.pdf) | 1723 × 991 | 1011 / 805; raised 1057 | Satin-chrome feet | 3 |
| `philips_42oled810` | [42OLED810/12 (2025)](https://www.documents.philips.com/assets/20250319/7bdacbd66d0a4807ae46b2a5009b01db.pdf) | 932 × 541 | 606 / 400 | Rounded satin-chrome central pedestal | 3 |
| `philips_48oled810` | [48OLED810/12 (2025)](https://www.documents.philips.com/assets/20250319/03cf765db9794b939876b2a5009bd899.pdf) | 1068 × 618 | 684 / 450 | Rounded satin-chrome central pedestal | 3 |
| `philips_55oled810` | [55OLED810/12 (2025)](https://www.documents.philips.com/assets/20250319/d8e46f2ad56a40a587a5b2a5009ab567.pdf) | 1226 × 708 | 773 / 500 | Rounded satin-chrome central pedestal | 3 |
| `philips_65oled810` | [65OLED810/12 (2025)](https://www.documents.philips.com/assets/20250319/9bc77c630a3f41a18b88b2a5009b0588.pdf) | 1444 × 831 | 896 / 550 | Rounded satin-chrome central pedestal | 3 |
| `philips_77oled810` | [77OLED810/12 (2025)](https://www.documents.philips.com/assets/20250319/860dda5c14054e4891c3b2a5009bce6f.pdf) | 1723 × 991 | 1059 / 801 | Satin-chrome feet | 3 |
| `philips_55oled909` | [55OLED909/12 (2024)](https://www.documents.philips.com/assets/20240416/6813a236502d4dca9fbcb154001e6dd1.pdf) | 1225 × 740 | 761 / 631 | Black stick feet, lower cloth grille | 4 |
| `philips_65oled909` | [65OLED909/12 (2024)](https://www.documents.philips.com/assets/20240324/7ad8092b264842c1b21cb13d011960e2.pdf) | 1444 × 863 | 885 / 801 | Black stick feet, lower cloth grille | 4 |
| `philips_77oled909` | [77OLED909/12 (2024)](https://www.documents.philips.com/assets/20240324/90d5d79863a8443eaa21b13d008242b7.pdf) | 1712 × 1017 | 1040 / 805 | Black stick feet, lower cloth grille | 4 |
| `philips_55oled910` | [55OLED910/12 (2025)](https://www.documents.philips.com/assets/20250411/578d96b6ea584da68744b2bc01377561.pdf) | 1225 × 740 | 762 / 625 | Grey diamond feet, lower cloth grille | 4 |
| `philips_65oled910` | [65OLED910/12 (2025)](https://www.documents.philips.com/assets/20250418/78bdd8809c9341589607b2c3012da6a4.pdf) | 1444 × 863 | 888 / 795 | Grey diamond feet, lower cloth grille | 4 |
| `philips_77oled910` | [77OLED910/12 (2025)](https://www.documents.philips.com/assets/20250418/a6bc1e8706644d658674b2c3012dbf68.pdf) | 1712 × 1017 | 1042 / 798 | Grey diamond feet, lower cloth grille | 4 |
| `philips_65oled950` | [65OLED950/12 (2025)](https://www.documents.philips.com/assets/20250418/47a90f1c664c42c79feab2c3012dc58e.pdf) | 1444 × 831 | 843 / 795 | Black diamond feet | 4 |
| `philips_77oled950` | [77OLED950/12 (2025)](https://www.documents.philips.com/assets/20250418/3ce6460b351b4fa38bdbb2c3012dbef5.pdf) | 1712 × 991 | 1011 / 798 | Black diamond feet | 4 |
| `philips_65oled959` | [65OLED959/12 (2024)](https://www.documents.philips.com/assets/20240713/01c104ce8f884d89a31ab1ac00d096ab.pdf) | 1444 × 863 | 1336 / 720 | Floor column / lower grille | 3 |
| `philips_43pus8808` | [43PUS8808/12 (2023)](https://www.documents.philips.com/assets/20230807/b61bebcea9fd4a9f91dfb057016ca00c.pdf) | 963 × 570 | 628 / 400 | Anthracite centre stand | 3 |
| `philips_50pus8808` | [50PUS8808/12 (2023)](https://www.documents.philips.com/assets/20230807/598cba948d5f4243b6edb057013cc491.pdf) | 1116 × 655 | 715 / 500 | Anthracite centre stand | 3 |
| `philips_55pus8808` | [55PUS8808/12 (2023)](https://www.documents.philips.com/assets/20230814/9ab452ccc492409c9894b05e0013a95e.pdf) | 1231 × 720 | 783 / 500 | Anthracite centre stand | 3 |
| `philips_65pus8808` | [65PUS8808/12 (2023)](https://www.documents.philips.com/assets/20230807/8f0647a535b4489d8911b057016fcb0f.pdf) | 1451 × 844 | 905 / 550 | Anthracite centre stand | 3 |
| `philips_75pus8808` | [75PUS8808/12 (2023)](https://www.documents.philips.com/assets/20230802/ff616a58a4154f8b9f4bb05200eb5a03.pdf) | 1671 × 970 | 1032 / 1450; inner 808 | Anthracite feet | 3 |
| `philips_85pus8808` | [85PUS8808/12 (2023)](https://static.elongroup.se/Document/Article/366286/faktablad-tv-philips-85pus880812.pdf) | 1894 × 1097 | 1158 / 1450; inner 811 | Anthracite feet | 3 |

The [77OLED809 quick-start diagrams](https://www.documents.philips.com/assets/20231115/6f8106f98ecf42fca4e0b0bb003ac7bb.pdf) and leaflet document the low/raised stand arrangement; `style: feet_soundbar` selects the raised stance, without implying a separate soundbar. Only the [75/85PUS8808 exact quick-start guide](https://www.documents.philips.com/assets/20230412/2a161554a163421ea0ecafe200fea330.pdf) and precise individual leaflets support `style: feet_narrow`. The 85-inch OEM leaflet is a retailer-hosted Swedish mirror. Floor stand width for OLED959 is corroborated by the [reviewed physical 720 mm base](https://www.digitalfernsehen.de/tests/philips-65oled959-mit-ambilight-plus-im-test-der-showmaster-unter-den-flachbild-tvs-df-tech-1125207/); use actual total 1336 mm height, not the conflicting stand-clearance field. The 809 77 low position height uses measured 991 bare + 20 low clearance; raised uses published 1057 overall. OEM stand dimensions and installed height are not always numerically identical, so use the exact complete assembly height. 65PUS8808 uses latest German leaflet 844 mm panel height. Unknown or invalid style falls back to the actual supported standard mount, and `wall` omits stand only.

**Ambilight:** physical LED arrangement is a three- or four-sided documented feature, but video-tracked colors and lounge effects are not available as actual telemetry from the raw Android TV Remote API. A fixed visual glow is shown only after the user explicitly maps a real `light` entity in `ambilight` and chooses `ambilight_mode: light`, and only for an actual `on` state carrying a valid RGB triple with no active effect. It uses current reported color; actual reported brightness modulates opacity if present, otherwise a fixed UI indication is used, not a reported brightness measurement. When the light is off, unknown, dynamic effect or lacks RGB, the card does not claim that physical Ambilight is off – it simply omits the color preview. Actual native video effects are never fabricated; no generic `ambilight: true` animation for these exact models. 959 uses documented 3-sided XL; 909/910/950 have four-sided Ambilight. No LED state or physical screen telemetry is inferred. Normalized media volume displayed only for finite numeric 0–1. No guessed channel navigation, playback, feature flag or app command.

Scope excludes 819/849/859/820 retail variants, older 807 and recent / regional product codes without separately verified exact front geometry and OS; shared or aliased SKU names are not invented. Titan OS television families (including many PUS/PML/MLED) are not presumed Android TV Remote-compatible. No live paired television was operated in fixture testing.

![Representative Philips OLED, OLED floor stand and The One frontal reported-state preview captured from actual Chromium fixtures with a true reported media player; not a physical device recording or raw assumed Android TV Remote playback](../philips-google-tv-reported-state-preview.gif)


## OLED808/12 reports and previews

Each 2023 leaflet above identifies Google TV, three-sided Ambilight, the dimensions and the supplied support. Select the exact model manually. The 77-inch set supports `feet` and `feet_soundbar`. All five also support `wall`.

```yaml
type: custom:appliance-tv-card
entity: media_player.lounge
model: philips_55oled808
show_source: true
show_volume: true
```

Use an existing paired Google TV entity and verify the features it exposes. [Android TV Remote in Core 2026.12.4](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/androidtv_remote/media_player.py#L41) marks its playback state assumed. For playback, use a media player reporting the session. [Cast](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/cast/media_player.py#L868-L905) can also report playing for a dashboard or an app with unreliable media information. These five profiles suppress the playing cue for the published [dashboard ID](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/const.py) and the Netflix fallback ID in that release. Other reports depend on the integration. A Cast session cannot verify physical panel power.

The animated line indicates reported playing and the rotating ring indicates buffering. Reduced motion keeps the symbols still. No programme images are generated. The fixtures below are synthetic and do not establish hardware pairing or firmware compatibility.

![Reported state transitions on the EVO pedestal and twin feet](../philips-oled808.gif)

[320 px cards](../philips-oled808-320.png) · [160 px compact cards](../philips-oled808-160.png)
