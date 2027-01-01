# Shelly auxiliary source integration — HOLD

> Scope note: this source ledger describes the original complete manufacturer PR. Only the simple-switch card and its associated views are consolidated here. Evidence for other categories remains pinned to the original donor PR source and must be transferred by its own category.

Immutable base: 3b1235117ae627e325bb3d37d8353a315493ec5d. Source-only semantic merge of five independently verified auxiliary tranches; no Sonoff or native Shelly relay/sensor/climate tranche merged here. Rebuilt dist from semantic source, never took generated conflict chunks.

## Scope and exact counts

- Native Shelly lighting 29 selectors (22 bulb/controller + 7 Nolu kits); actual brightness, CCT/RGB and effect support only. Nolu RGBIC shows uniform actual reported foreground or neutral annotation, never an invented per-pixel gradient. Color control blocked when current effect lacks foreground RGB.
- LOQED original Touch/Pure 2 selector keys, 4 genuine silver/black SKU choices; optional indoor/outdoor front original Touch. Actual lock state and explicitly supported latch operation with existing confirmation; no inferred PIN, angle, automatic unlock or unsupported Go. Touch 2S two finishes held exact adapter/bridge proof.
- Wave 48 selector groups (7 plug, 23 relay, 2 meter, 4 cover, 5 dimmer, 4 input, 3 sensor), 49 model/finish combinations. 97 unique verified exact order codes: original 98-code audit 95 source candidates +3 held; two additional historic plug codes =100 exact observed rows. Regional/mesh/LR aliases not inflated into housings or firmware equivalence.
- **79 distinct selector groups**, 82 model/finish combinations (plus optional Touch exterior view). 84 authored integrated SVG front artifacts parse XML. These are not browser captures. Original five compiled static suites pass together, 1,425 checks; integrated cross-group checks 285/285; 1,710 static assertions. Five original browser focused blocks present exactly once, base suite retained. All 20 i18n files and Portuguese checks; 105 chunks and 71 assets build/check passed with exactly 9 dist chunks changed.

## Original exact component evidence

- Native lighting29: libfile_4647f582a8a881918d89f1ff446fe79c; OEM/HA evidence shelly-lighting.md.
- LOQED Touch/Pure four finish choices: libfile_76ca5bf710f48191aa726304eda382d2.
- Wave plugs seven codes/eight finish choices: libfile_5510bd365b1c819196380d664f79e83b.
- Wave relay/cover/meter 59 codes/29 labels: libfile_693293d5dcac819185d9b7e8cc481606.
- Wave input/dimmer/sensors 31 codes/12 groups; exact 100-code reconciliation: libfile_29fbce81e4a481919d0c99a0243aa20c.

Explicit holds: Duo GU10 white and Duo RGBW GU10 exact separate primary front/model evidence not established; do not reuse E27 art. Old SHBLB-1/SHCB-1/Dimmer 1 physical identities vs replacements not established. Original lighting archive Wave dimmer hold superseded by independently verified 13 exact Wave dimmer codes / five groups; no implication unidentified historical models are supported. QPSH-0A1P10EU, QPSH-0A1P10US, QPSH-0A1P10AU OEM photographed, exact driver fingerprint missing, no selector. Touch 2S exact adapter/bridge compatibility held. Complete worldwide/historical and entire Shelly manufacturer coverage NOT established. Actual browser tests normal/compact/narrow/reduced, GIF demos, full baseline, native combined integration and hardware testing remain undone.

## Native Shelly + Sonoff integration overlap map

Native standalone patch modifies simple-switch, electric-meter, shutters; later native sensors/climate/controls modify simple-switch, shutters, door-sensor, motion-sensor, room-climate, electric-meter plus unrelated cards. Merge semantically from base:

- simple-switch: retain native inputs/relay/meter dispatch and generic/Ring paths. Auxiliary mutually exclusive waveInput() early read-only build/render (actual separate binary/event input channels, no generic actions), waveRelay() selected explicit actual switch with PM-only measurements, wavePlug() actual switch/manual binary and separate valid W sensor. Union all dropdown choices and finishes; preserve scoped guards and manual aliases. Do not generalize any native action guard to Wave i4 or vice-versa.
- electric-meter: waveMeter() new read-only PM Mini early computation, real unit/class guard, no load estimate from cumulative energy. Existing native breakers stay read-only, exact phases/ratings preserved. Scoped Wave single-channel field exclusion must not affect native meter/breaker models.
- shutters: waveCover() exact capability guard _waveCoverTarget(), actual cover state and position/tilt, no assumed command-only state or travel. Native _shellyTarget() must remain. Dispatch mutually exclusive model-specific feature checks; generic unchanged. Preserve both scoped visual hooks and explicit entity mapping. Native Dual Cover and Wave module front separate.
- door-sensor/motion-sensor: Wave registries own strict binary and measured class/unit validation and front illustrations; no inferred angle, fake motion/display, unsupported temperature on Motion. Native BLU/DW/PIR models separate. Union editor choices with generic/UniFi/Ring state handling.
- room-climate: Wave H&T screenless sensor and external measured labels; waveHT() alias style and strict actual sensor; no climate/valve or physical LCD. Preserve native H&T display models and thermostat variants; never apply sensor-only restrictions to actual thermostats.
- lights/led-strip: already integrated native Shelly lighting and Wave dimmer prefixes shLit*, wvDim*, shNolu*. Later independent Sonoff lighting modifies same render/compute/brightness/color/actions/editor and browser insertion point; union exact model lists, dispatch scoped actual capability rules, preserve generic/manual overrides and native RGB/CCT, Wave brightness-only, Nolu reported RGB/effect restrictions and Sonoff models.
- smart-lock: original LOQED exact finish/model branch; retain lock-domain availability, explicit supported feature latch confirmation, unknown/jam/in-motion guard. No physical screen inference.

**Rebuild dist from final combined source; never take generated conflict chunks.** docs/tests.html append all individual actual browser blocks exactly once before window.RESULTS=R and preserve upstream baseline. Run all compiled static tests, actual normal/compact/narrow/reduced models, exact full baseline and framed GIFs, then publish only under separately verified user-approved scope. No remote, no browser in this source integration.

## Combined native and auxiliary source checkpoint

The source integration above was subsequently merged into the native Shelly candidate. This combined scope has 183 native selector choices / 184 finish configurations and 79 auxiliary selector groups / 82 finish configurations, for 262 selector keys / 266 configurations, including 97 exact Wave order-code aliases. Alias keys, repeated regional packaging and alternate mapped output profiles are not distinct hardware counts. All native and auxiliary selectors, manual mappings and individual focused browser fixtures are retained. Generated distribution was rebuilt from semantic source. The exact combined compilation checks include all six original compiled auxiliary suites (1,710 assertions), an independent 953-check cross-group suite covering all 369 native SVG generator calls, exclusive native/Wave lookups and the complete original fixture insertions. These are source/compiled tests, not actual browser or hardware validation.

The whole brand remains held: native historical exact face and integration-route gaps, 5 legacy lighting identities/fronts, 3 exact Wave driver fingerprint holds and LOQED Touch 2S compatibility remain explicitly unresolved. Native camera states require actual mapped RTSP/HA entities; no guessed camera recording, sensor state or remote action. Pro CB drawings remain read-only. The Shelly BLU Distance is a real distance measurement device but does not fit the existing card categories without a new truthful distance representation. Passive accessories and unrelated manufacturers are not standalone Shelly device cards. No Sonoff source, PR, remote write or live HA change is included. Complete worldwide/historical catalogue and browser normal/compact/narrow/reduced, full regression and demo evidence have not yet been established.

### Later exact historical evidence update

Three native lighting profiles (Duo GU10, RGBW GU10, original ribbed SHBLB-1) and four additional historical native device families (original Shelly 2 relay and cover profiles, Door/Window 1, Smoke SHSM-01, Plug CN Gen3) supersede the corresponding earlier source holds. Combined source scope is now 188 native choices / 189 configurations and 82 auxiliary choices / 85 configurations, totaling **270 selector keys / 274 configurations**. SHCB-1 and SHBDUO-1 submodel 1 (E27) and 2 (GU10) use the explicit exact selectors; bare shared model code is ambiguous, not a third chassis or automatic alias. The distinct Dimmer 1 physical form remains held. All 97 verified Wave radio-code aliases now resolve directly, including seven plug codes; actual code alias fixtures supplement the unchanged prior fixtures. Exact uppercase and lowercase code lookups are tested. This remains a source-only candidate with no physical/live HA or browser full-release validation.

### Actual runtime and front gallery

The frozen source was tested against simulated Home Assistant reports. Compact fixed-height layouts now preserve the actual input event, measured readings and action controls; cover, TRV and lock controls may scroll independently when a small tile requires more room. The real entity validation and action guards are unchanged. 55 normal and 55 reduced-motion focused browser slices passed (15,238 + 15,456 assertions). All 32 front galleries in normal, compact and reduced mode passed: 277 configurations including 274 approved finish/model combinations, retained original TRV front and two optional LOQED exterior views. This represents 831 model/layout combinations and 2,520 settled states with zero recorded page errors. The following GIFs are assembled only from real distribution screenshots for simulated idle, active, unavailable and relevant fault/privacy states; no physical hardware or live Home Assistant was tested.

- [relay-0](../roadmap-shelly-relay-0.gif) — 12 configurations, 9 decoded frames.
- [relay-1](../roadmap-shelly-relay-1.gif) — 12 configurations, 9 decoded frames.
- [relay-2](../roadmap-shelly-relay-2.gif) — 12 configurations, 9 decoded frames.
- [relay-3](../roadmap-shelly-relay-3.gif) — 12 configurations, 9 decoded frames.
- [relay-4](../roadmap-shelly-relay-4.gif) — 12 configurations, 9 decoded frames.
- [relay-5](../roadmap-shelly-relay-5.gif) — 12 configurations, 10 decoded frames.
- [relay-6](../roadmap-shelly-relay-6.gif) — 12 configurations, 9 decoded frames.
- [relay-7](../roadmap-shelly-relay-7.gif) — 7 configurations, 10 decoded frames.
- [input-0](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/08f49ab273201a4a05d96b73e0108333604ced54/docs/roadmap-shelly-input-0.gif) — 12 configurations, 10 decoded frames.
- [input-1](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/08f49ab273201a4a05d96b73e0108333604ced54/docs/roadmap-shelly-input-1.gif) — 12 configurations, 10 decoded frames.
- [breaker-0](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/08f49ab273201a4a05d96b73e0108333604ced54/docs/roadmap-shelly-breaker-0.gif) — 12 configurations, 9 decoded frames.
- [breaker-1](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/08f49ab273201a4a05d96b73e0108333604ced54/docs/roadmap-shelly-breaker-1.gif) — 12 configurations, 9 decoded frames.
- [meter-0](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/08f49ab273201a4a05d96b73e0108333604ced54/docs/roadmap-shelly-meter-0.gif) — 12 configurations, 9 decoded frames.
- [meter-1](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/08f49ab273201a4a05d96b73e0108333604ced54/docs/roadmap-shelly-meter-1.gif) — 5 configurations, 10 decoded frames.
- [cover-0](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/08f49ab273201a4a05d96b73e0108333604ced54/docs/roadmap-shelly-cover-0.gif) — 12 configurations, 10 decoded frames.
- [door-0](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/08f49ab273201a4a05d96b73e0108333604ced54/docs/roadmap-shelly-door-0.gif) — 12 configurations, 10 decoded frames.
- [door-1](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/08f49ab273201a4a05d96b73e0108333604ced54/docs/roadmap-shelly-door-1.gif) — 2 configurations, 10 decoded frames.
- [motion-0](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/08f49ab273201a4a05d96b73e0108333604ced54/docs/roadmap-shelly-motion-0.gif) — 7 configurations, 10 decoded frames.
- [climate-0](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/08f49ab273201a4a05d96b73e0108333604ced54/docs/roadmap-shelly-climate-0.gif) — 12 configurations, 7 decoded frames.
- [climate-1](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/08f49ab273201a4a05d96b73e0108333604ced54/docs/roadmap-shelly-climate-1.gif) — 4 configurations, 7 decoded frames.
- [leak-0](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/08f49ab273201a4a05d96b73e0108333604ced54/docs/roadmap-shelly-leak-0.gif) — 3 configurations, 10 decoded frames.
- [display-0](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/08f49ab273201a4a05d96b73e0108333604ced54/docs/roadmap-shelly-display-0.gif) — 10 configurations, 10 decoded frames.
- [gateway-0](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/08f49ab273201a4a05d96b73e0108333604ced54/docs/roadmap-shelly-gateway-0.gif) — 3 configurations, 10 decoded frames.
- [alarm-0](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/08f49ab273201a4a05d96b73e0108333604ced54/docs/roadmap-shelly-alarm-0.gif) — 4 configurations, 10 decoded frames.
- [camera-0](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/08f49ab273201a4a05d96b73e0108333604ced54/docs/roadmap-shelly-camera-0.gif) — 3 configurations, 11 decoded frames.
- [trv-0](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/08f49ab273201a4a05d96b73e0108333604ced54/docs/roadmap-shelly-trv-0.gif) — 2 configurations, 10 decoded frames.
- [light-0](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/08f49ab273201a4a05d96b73e0108333604ced54/docs/roadmap-shelly-light-0.gif) — 12 configurations, 9 decoded frames.
- [light-1](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/08f49ab273201a4a05d96b73e0108333604ced54/docs/roadmap-shelly-light-1.gif) — 12 configurations, 9 decoded frames.
- [light-2](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/08f49ab273201a4a05d96b73e0108333604ced54/docs/roadmap-shelly-light-2.gif) — 6 configurations, 10 decoded frames.
- [nolu-0](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/08f49ab273201a4a05d96b73e0108333604ced54/docs/roadmap-shelly-nolu-0.gif) — 7 configurations, 10 decoded frames.
- [lock-0](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/08f49ab273201a4a05d96b73e0108333604ced54/docs/roadmap-shelly-lock-0.gif) — 6 configurations, 11 decoded frames.
- [wave-input-0](../roadmap-shelly-wave-input-0.gif) — 4 configurations, 8 decoded frames.
