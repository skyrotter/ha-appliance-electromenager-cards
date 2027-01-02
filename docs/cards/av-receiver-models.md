# AV receiver scope and exact front evidence (read-only research)

## Overlap and branch limits

- [Upstream #1140](https://github.com/skyrotter/ha-appliance-electromenager-cards/pull/1140) is actually merged (84365791cb883f642e5e224416207cdd8612ff48). The current [compiled source shape list](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/src/core/svg/av_receiver.js) only renders these three Denon model keys: AVR-X1800H, AVR-X2800H and AVR-X3800H. Preserve those exact choices, defaults and controls. Do not duplicate them in the new receiver tranche.
- [#1165](https://github.com/skyrotter/ha-appliance-electromenager-cards/pull/1165) is still open and mergeable and handles Sonos. It is not the task for a Yamaha, Onkyo or Denon receiver.
- Earlier local AV draft 2d5187a / 9c6b21b is preserved and gives candidate IDs; do not transplant its array heights. Independent OEM dimensions contradict the draft's artificial V4A vs V6A and A4A vs A8A heights. Shared front geometry is legitimate where panels really match; models can use exact titles or sourced aliases instead of invented shape variants.

## Yamaha MusicCast (UK model references)

| Models | Manufacturer evidence | Front consequence |
|---|---|---|
| RX-V4A, RX-V6A | [V4A specs](https://uk.yamaha.com/en/audio/home-audio/products/av-receivers-amps/rx-v4a/specs.html), [V6A specs](https://uk.yamaha.com/en/audio/home-audio/products/av-receivers-amps/rx-v6a/specs.html), [V6A exact front-panel guide](https://manual.yamaha.com/av/20/rxv6a/en-US/5506560267.html) | Both 435×171×377 mm. Treat the modern glossy fascia as a shared geometry unless differences are visible in the exact front diagrams. Show central volume, true secondary SELECT/ENTER, display and the safe closed face. Do not manufacture a taller RX-V6A. |
| RX-A2A | [UK specs](https://uk.yamaha.com/en/audio/home-audio/products/av-receivers-amps/rx-a2a/specs.html) | 435×171×372 mm; rear depth is not a new front shape. Verify its AVENTAGE external details on the product front; don't invent an open door. |
| RX-A4A, RX-A6A, RX-A8A | [A4A front panel guide](https://manual.yamaha.com/av/20/rxa4a/en-US/5640080267.html), [A4A specs](https://uk.yamaha.com/en/audio/home-audio/products/av-receivers-amps/rx-a4a/specs.html), [A6A specs](https://uk.yamaha.com/en/audio/home-audio/products/av-receivers-amps/rx-a6a/specs.html), [A8A specs](https://uk.yamaha.com/en/audio/home-audio/products/av-receivers-amps/rx-a8a/specs.html) | 435 mm wide and 191–192 mm high; A8A's 477 mm depth vs 442 mm on A4A/A6A isn't visible from the front. Shared front, model-specific details only where the diagrams genuinely show them. |
| RX-A1080/A2080/A3080 and RX-V485/V585 | [Yamaha's official MusicCast model catalogue](https://faq.yamaha.com/uk/s/article/000001618) | Genuine older cases with a different alignment of display and knobs; exact front/control and region finish still need model-level source checks before drafting. |

Use the [Home Assistant MusicCast](https://www.home-assistant.io/integrations/yamaha_musiccast/) media entity for the actual chosen zone. Optional equalizer/tone/dialogue/decoder controls depend on the physical device and assigned zone; the UI must not synthesize these values. Do not treat an input name or the receiver's graphical playback icon as sound activity. The six modern RX-V/A references remain black only; the verified older AVENTAGE titanium variants below are distinct real finishes.

## Onkyo (network AVRs)

| Models | Manufacturer evidence | Front consequence |
|---|---|---|
| TX-NR5100 | [Onkyo exact 5100](https://onkyo.com/emea/home-cinema-2/tx-nr5100), [435×160×328 mm exact specs](https://onkyo.com/receivers/tx-nr5100) | Shorter dark case; conventional central display with a large side volume dial. Don't draw the later deeper face by generic attribution. |
| TX-NR6100, TX-NR7100 | [NR6100](https://onkyo.com/emea/home-cinema-2/tx-nr6100), [NR7100](https://onkyo.com/emea/home-cinema-2/tx-nr7100) | Both 435×173.5×379.5 mm. A drawn front distinction must follow per-model front controls/trim, not channel-count or a fake taller shell. |
| TX-RZ30, TX-RZ50, TX-RZ70 | [RZ30](https://onkyo.com/emea/home-cinema-2/av-receivers/tx-rz30-2), [Onkyo EMEA RZ series links](https://onkyo.com/emea/home-cinema-2/av-receivers) | Current exact RZ30 was absent from old draft. Use OEM standard closed frontal profiles; represent a model-specific front door only if visible in that model's actual front evidence. |
| Older receiver catalogue | [Onkyo AV family index](https://onkyo.com/receivers/av-receivers) | Only advance additional TX-NR/TX-RZ variants after individual visual specs and compatibility caveats. Keep black only where exact OEM evidence has not proved another regional finish (see the verified silver variants below). |

The [official Home Assistant Onkyo integration](https://www.home-assistant.io/integrations/onkyo/) supports compatible network models and requires Network Standby. Main and extra zones should target the mapped player. It handles model differences in volume resolution (50/80/100/200) and user max-volume limits; the card must use the already-normalized HA value and published supported features, never guess the hardware volume or make a direct eISCP connection. Home Assistant explicitly warns that TX-RZ30 can close the existing same-host eISCP client; no side-channel probe.

## New Denon families (not duplicate #1140)

| Models | Manufacturer evidence | Front/compatibility consequence |
|---|---|---|
| AVC-X4800H (UK), AVR-X4800H tuner-market variant | [UK silver](https://www.denon.com/en-gb/product/av-receivers/avc-x4800h/AVCX4800HSPE2GB.html), [UK black](https://www.denon.com/en-gb/product/av-receivers/avc-x4800h/AVCX4800HGB.html?dwvar_AVCX4800HGB_color=Black), [exact front and door](https://manuals.denon.com/Avcx4800H/eu/en/GFNFSYpztnjoik.php) | Black/silver; central rectangular display, symmetrical side knobs and hinged front door. UK AVC and US AVR denote tuner/market, not a promise of identical integration support. HA names the AVC-X4800H. |
| AVC-X6800H | [Official black reference](https://www.denon.com/en-gb/product/av-receivers/avc-x6800h/AVCX6800HGB.html?dwvar_AVCX6800HGB_color=Black), [front-door manual](https://manuals.denon.com/AVCX6800H/EU/en/GFNFSYmvilpgwy.php) | Black and [genuine Premium Silver](https://www.denon.com/en-gb/product/av-receivers/avc-x6800h/AVCX6800HGB.html?dwvar_AVCX6800HGB_color=Silver), substantial front door. Not individually named in the current core HA known list; no claims of exact device pairing from a product page. |
| AVC-S670H / AVR-S670H, AVR-S770H, AVR-S970H | [UK AVC-S670H](https://www.denon.com/en-gb/product/av-receivers/avc-s670h/AVCS670HGB.html), [UK AVR-S770H](https://www.denon.com/en-gb/product/av-receivers/avr-s770h/AVRS770HGB.html), [UK AVR-S970H](https://www.denon.com/en-gb/product/av-receivers/avr-s970h/AVRS970HGB.html) | Actual UK S670H title is AVC, not AVR. Verify hardware tuner/market naming independently. Black source references only; Home Assistant explicitly names AVR-S770H and AVR-S970H, not AVC-S670H. |
| Further real range gaps | [Denon AVC-A10H Silver](https://www.denon.com/en-gb/product/av-receivers/avc-a10h/AVCA10HGB.html?dwvar_AVCA10HGB_color=Silver), [Denon known HA devices](https://www.home-assistant.io/integrations/denonavr/) | AVC-A10H/A1H and older AVR-X8500H are separate physical families; verify exact front before adding. The A10H needs a separate source/compatibility audit, not a recolour of X6800H. |

Use [Denon AVR](https://www.home-assistant.io/integrations/denonavr/) for compatible receiver/zone power and source. [HEOS](https://www.home-assistant.io/integrations/heos/) is a separate media player; don't infer power or zone commands from a HEOS app session.

## Implementation and QA gate

Orthographic front for every exact reference; no invented open flap, knob position, title, sound mode, per-channel meter, wattage or waveform. The playback illustration is only allowed with real reported playback, and input/volume only with corresponding observed HA attributes. If a volume dial follows total 0–100% HA volume, label it as the HA entity's normalized percentage, not guaranteed physical dB. Buttons need the matching supported action and available entity. Check 220px/normal card sizing, both motion preferences, real unknown/unavailable, standby, plain on, idle, playing/paused/buffering when reported, mute and measured volume fallback, per-card SVG IDs and unchanged Denon generic/three existing models. Full independent browser baseline before any remote action.

Exact additional chassis cross-checks: [Denon X4800H](https://www.denon.com/en-gb/product/av-receivers/avc-x4800h/AVCX4800HBKE2GB.html) and [X6800H](https://www.denon.com/en-gb/product/av-receivers/avc-x6800h/AVCX6800HGB.html) both publish 434×389×167 mm without raised antennas. [S670H](https://www.denon.com/en-gb/product/av-receivers/avc-s670h/AVCS670HBKE2GB.html) and [S770H](https://www.denon.com/en-gb/product/av-receivers/avr-s770h/AVRS770HBKE2GB.html) share a 434×339×151 mm case; [S970H](https://www.denon.com/on/demandware.static/-/Library-Sites-denon_europe_shared/default/dw0e26d6e0/downloads/Denon_AVR-S970H_InfoSheet_EU.pdf#page=2) is 434×341×167 mm. [Onkyo TX-RZ30](https://onkyo.com/emea/press/new-onkyo-tx-rz30-is-technology-packed) is 435×177.5×382.5 mm, distinct in visual height from the [TX-RZ50](https://onkyo.com/receivers/tx-rz50) 435×201.5×398 mm. Same dimensions do not, on their own, establish identical front controls.

## Exact candidate and configuration

Original 17 front references: Yamaha RX-V4A, V6A, A2A, A4A, A6A, A8A; Onkyo NR5100, NR6100, NR7100, RZ30, RZ50 and RZ70; Denon AVC-X4800H, AVC-X6800H, AVC-S670H, AVR-S770H, AVR-S970H. The [RZ70 front sheet](https://assets.onkyo-av.com/spec-sheets/TX-RZ70_Spec-Sheet_v01.pdf) and [Canadian official 435 × 201.5 × 480 mm data](https://www.onkyo.ca/products/tx-rz70) confirm the same front dimensions as RZ50; RZ30 [front sheet](https://assets.onkyo-av.com/spec-sheets/EMEA-Onkyo-TX-RZ30-Spec-sheet-EN.pdf) shows exposed connectors and no large flap. Black is the default; verified silver and titanium options below are model-specific. Similar families intentionally share schematic front geometry instead of manufacturing spurious differences.

```yaml
type: custom:appliance-av-receiver-card
entity: media_player.living_room_receiver
model: denon_avr_x4800h
finish: silver
show_controls: true
```

Choose the actual zone entity manually. No inferred programme or decoder/channel indicators; the external playback symbols indicate only the entity's reported playing/paused/buffering state. The exact portraits do not infer playback or power from wattage or input names. Physical knobs do not rotate to a fictitious position from normalized HA volume. Existing generic receiver and three original Denon drawings are unchanged.

These are schematic cabinet fronts and simulated-card checks, not device pairing or a claim that the named integration has been exercised on each physical receiver. Related speaker and bar models are in the [Denon Home, HEOS and Yamaha MusicCast ledger](denon-yamaha-speakers.md).


## Additional verified receiver references and regional finishes

| Key | Exact case and finish evidence |
|---|---|
| `yamaha_rx_v485`, `yamaha_rx_v585` | [V485 UK 435 × 161 mm](https://uk.yamaha.com/en/audio/home-audio/products/av-receivers-amps/rx-v485/specs.html), [V585 UK 435 × 161 mm](https://uk.yamaha.com/en/audio/home-audio/products/av-receivers-amps/rx-v585/specs.html), [V485 OEM front](https://jp.yamaha.com/products/audio_visual/av_receivers_amps/rx-v485/index.html), [V585 OEM front](https://ca.yamaha.com/en/products/audio_visual/av_receivers_amps/rx-v585_u/index.html). Same actual black two-tier fascia with volume at the right, four scene buttons and upper display. |
| `yamaha_rx_a1080`, `yamaha_rx_a2080`, `yamaha_rx_a3080` | [A1080 OEM 435 × 182](https://europe.yamaha.com/en/audio/home-audio/products/av-receivers-amps/rx-a1080/specs.html), [A2080 435 × 192](https://europe.yamaha.com/en/audio/home-audio/products/av-receivers-amps/rx-a2080/specs.html), [A3080 435 × 192](https://europe.yamaha.com/en/audio/home-audio/products/av-receivers-amps/rx-a3080/specs.html). [A1080 titanium photographed in actual review](https://www.whathifi.com/reviews/yamaha-rx-a1080), [A2080 exact titanium regional SKU](https://www.euronics.de/tv-und-audio/hifi-und-audio/hifi-bausteine/hifi-receiver/rx-a2080-av-receiver-titan-4061856008677), [A3080 exact titanium](https://www.ldlc.com/es-es/ficha/PB00260572.html). Real shared black-glass top, twin knobs, closed lower flap, fifth foot. Finish `titanium` is the genuine regional lower fascia, not pure silver. |
| `onkyo_tx_nr676e` | [OEM 2017–18 EU catalogue exact model and black/silver](https://intl.onkyo.ru/downloads/catalogs/pdf/2017-2018_general_eu.pdf#page=7), [NR676 OEM 435 × 173.5 mm](https://onkyo.com/tx-nr676), [exact silver front](https://www.homecinesolutions.fr/p/16448-onkyo-tx-nr676e-argent). |
| `onkyo_tx_nr696` | [OEM front and dimensions 435 × 173.5](https://onkyo.com/receivers/tx-nr696), [OEM EU sheet black/silver](https://www.realaudio.eu/sites/default/files/downloads/onkyo-tx-nr696-datasheet-en.pdf#page=1), [exact silver photograph](https://teufel.de/onkyo-tx-nr696-106025000). Both NR classics have a right volume and display-side tuning dial, left tone/listening knobs and front input strip. |
| `onkyo_tx_nr6100`, `onkyo_tx_rz50` finishes | OEM launch sheets [TX-NR6100](https://www.henleyaudio.co.uk/Media/downloads/products/ONKRSTXNR6100/ONKRSTXNR6100_Product%20Info%20Sheet.pdf#page=1), [TX-RZ50 EMEA/APAC](https://www.cptpraha.cz/soubory/web/-tx-rz50-sheet-for-emea-apac-20210305.pdf#page=1), both show actual silver cases, corroborated exact SKUs [NR6100 Silver](https://www.fnac.com/TX-NR6100-SILVER/a15900382/w-4), [RZ50 Silver](https://www.fnac.com/TX-RZ50-SILVER/a15900383/w-4). |
| `denon_avc_x2850h` | [OEM UK model](https://www.denon.com/en-gb/product/avc-x2850h/AVCX2850HGB.html), [actual front manual](https://manuals.denon.com/AVCX2850H/EU/en/download.php?filename=%2FAVCX2850H%2FEU%2FEN%2Fpdf%2FAVCX2850H_EU_EN.pdf#page=17), [434 × 167 mm](https://manuals.denon.com/AVCX2850H/JP/JA/download.php?filename=%2FAVCX2850H%2FJP%2FJA%2Fpdf%2FAVCX2850H_JP_JA.pdf#page=276). Exact black open-control face; existing X2800H remains untouched; HA explicitly names AVC-X2850H. |
| `denon_avc_x3900h` | [OEM UK black product front and published 17.1 × 6.6 inch cabinet](https://www.denon.com/en-gb/product/av-receivers/avc-x3900h/AVCX3900HGB.html), approximately 434.3 × 167.6 mm converted from manufacturer inches. Shared open-control face family; OEM HEOS built-in, individual denonavr pairing not tested. |
| `denon_avc_a10h`, `denon_avc_a1h` | [A10H black](https://www.denon.com/en-gb/product/av-receivers/avc-a10h/AVCA10HBKE2GB.html), [A10H silver](https://www.denon.com/en-gb/product/av-receivers/avc-a10h/AVCA10HSPE2GB.html), [A1H black](https://www.denon.com/en-gb/product/av-receivers/avc-a1h/AVCA1HBKE2GB.html), [A1H silver](https://www.denon.com/en-gb/product/av-receivers/avc-a1h/AVCA1HSPE2GB.html). Actual 434 × 195 mm wide central display and closed front panel, black/premium silver. OEM HEOS built-in; individual denonavr pairing is not asserted. |
| `denon_avr_x8500h`, `denon_avc_x8500ha` | [X8500H UK 434 × 195, premium silver/black](https://www.denon.com/en-gb/product/archive-av-receivers/avrx8500h/AVRX8500H.html), [X8500HA UK exact dimensions and finishes](https://www.denon.com/en-gb/product/archive-av-receivers/avc-x8500ha/AVCX8500HAGB.html), [OEM silver closed face](https://www.denon.com/en/product/archive-av-receivers/avc-x8500ha/AVCX8500HA.html). Exact shared flagship cabinet; HA explicitly lists AVR-X8500H, not every regional/upgraded SKU. |

30 exact receiver selectors overall, sharing actual cabinet geometry where appropriate. Manufacturer's exact [Yamaha MusicCast Sub100 compatibility](https://faq.yamaha.com/uk/s/article/000001521) independently names these Yamaha generations; it does not establish subwoofer presence or telemetry. Do not infer model support from a generic AV API: use a real available HA media player and its reported capabilities. No unsupported silver option on NR5100, NR7100, RZ30 or RZ70 is claimed; other worldwide/historical hardware, including older variants not independently sourced, stays out of scope.

![Combined exact receiver reported-state preview from actual local Chromium fixture; not a physical device recording](../av-receiver-verified-category.gif)

## NAD BluOS streaming amplifiers

Choose the model manually and map its Home Assistant Bluesound player. The two original front drawings use the dark factory chassis pictured in NAD's galleries. The finish picker does not recolour them.

| Model and OEM reference | Model key | Overall W × H × D | Front |
|---|---|---|---|
| [M10 V3](https://nadelectronics.com/products/m10-v3-bluos-streaming-amplifier) | `nad_m10_v3` | 215 × 100 × 260 mm | Dark surround and wide glass touchscreen |
| [C 700 V2](https://nadelectronics.com/products/c-700-v2-bluos-streaming-amplifier) | `nad_c700_v2` | 218 × 96 × 266 mm | Dark case, inset screen, right dial and two buttons |

```yaml
type: custom:appliance-av-receiver-card
entity: media_player.listening_room
model: nad_m10_v3
layout: stack
show_controls: false
```

[Home Assistant Bluesound](https://www.home-assistant.io/integrations/bluesound/) supports third-party BluOS players. The [Core 2025.12.0 player implementation](https://github.com/home-assistant/core/blob/2025.12.0/homeassistant/components/bluesound/media_player.py) maps play and stream to playing, pause to paused and grouped followers to idle. Grouping can affect volume reporting. A displayed percentage represents the reported player level. It cannot establish amplifier power, speaker output or physical dial position.

The separate badge pulses only during reported playback. Reduced motion leaves it static. Unknown, restored, assumed and unavailable reports clear the level, as does a conflicting registry platform. With no platform metadata the explicit player mapping is trusted. Existing controls require advertised features. No additional commands are introduced.

Synthetic Home Assistant states in Chromium, 320 and 160 px. No physical device testing.

![Playing and paused BluOS cards](nad-bluos.gif)

[Reduced-motion screenshot](nad-bluos.png)
