# Shelly Wave relay, PM Mini and shutter exact scope — SOURCE HOLD

Scope: initial audit 98 regional Wave order codes, of which 95 exact driver fingerprints and 3 held. This tranche covers 62 examined exact relay/meter/cover codes (62/62 manufacturer product image receipts, 34 distinct image-byte hashes), 59 matched codes mapped to 29 illustrative model-selection groups: 23 relay, 2 read-only PM Mini, 4 cover. 3 QPSH Pro Shutter codes are HELD even though product photos exist. They lack exact verified driver fingerprint, and no known sibling is substituted. Do not claim 29 physically unique housings: some separate marketed regional/radio labels intentionally share the same evidenced front geometry. Exact code can be used as model alias, normal selector labels group compatible physical variants. A photo match does not mean firmware/radio interchangeability. Compare actual product ordering code, regional current rating and radio before any physical changes (none are made here). Front elevation panels use manufacturer shape/color/screw placement reference, omit detailed wiring diagrams and unreported physical LED state; no electrical instruction or synthetic physical relay action.

[HA Shelly Z-Wave](https://www.home-assistant.io/integrations/shelly_zwave/) and [HA Z-Wave JS](https://www.home-assistant.io/integrations/zwave_js/). Actual available switch entity explicitly mapped: one card per selected channel. Dual/triple outputs are NOT inferred to switch together; per-channel measured power requires explicitly mapped real sensor and a PM-capable product. No synthetic energy/voltage, relay click, physical LED or automatic discovered control. Non-PM models have no PM tile. PM Mini is meter-only, read-only in electric-meter; use actual numeric W/kW, Wh/kWh/MWh, V/mV and A/mA sensors only. Actual cumulative energy does not estimate load. No simulation of physical watt reading, load or relay state, no power-as-on inference. Cover models in roller-shutter / Venetian blind show the front module and external annotation of actual native reported percentage only; no simulated window travel, no stale last position when state unknown, no inferred door/cover. Tilt shown only when reported; service requires exact bit and actual known supported domain/state, no scripts/other control or automatic command. Current reported positions must be 0–100 actual numbers; assumed state is ignored. Manual selection of actual output/cover sensor is mandatory; auto-discovery unverified. Existing generic cards/configs preserved except intentionally new Wave model-specific exclusions of unsupported action methods. User-configured extra tiles unaffected.

## Exact selector and code coverage

### shelly_wave_1_au — Wave 1 AU (relay)
- [QNSW-001X16AU](https://kb.shelly.cloud/knowledge-base/wave-1-au) — OEM 37x42x16 ±0.5 mm; 0x0460/0x0002/0x0083 [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qnsw-001X16.json).

### shelly_wave_1_eu — Wave 1 EU (mesh/LR) (relay)
- [QLSW-001X16EU](https://kb.shelly.cloud/knowledge-base/shelly-wave-1-eu-lr) — OEM 37x42x16 ±0.5 mm; 0x0460/0x0002/0x0083 [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qnsw-001X16.json).
- [QNSW-001X16EU](https://kb.shelly.cloud/knowledge-base/wave-1) — OEM 37x42x16 ±0.5 mm; 0x0460/0x0002/0x0083 [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qnsw-001X16.json).

### shelly_wave_1_mini — Wave 1 Mini (relay)
- [QMSW-0A1X8EU](https://kb.shelly.cloud/knowledge-base/wave-1-mini) — OEM 29x35x16 ±0.5 mm; 0x0460/0x0002/0x008E [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qmsw-0A1X8.json).
- [QMSW-0A1X8US](https://kb.shelly.cloud/knowledge-base/wave-1-mini-us) — OEM 29x35x16 ± 0.5 mm; 0x0460/0x0002/0x008E [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qmsw-0A1X8.json).
- [QMSW-0A1X8AU](https://kb.shelly.cloud/knowledge-base/wave-1-mini-au) — OEM 29x35x16 ± 0.5 mm; 0x0460/0x0002/0x008E [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qmsw-0A1X8.json).

### shelly_wave_1_mini_lr — Wave 1 Mini LR (relay)
- [QTSW-0A1X8US](https://kb.shelly.cloud/knowledge-base/shelly-wave-1-mini-us-lr) — OEM 29x35x16 ± 0.5 mm; 0x0460/0x0002/0x008E [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qmsw-0A1X8.json).
- [QTSW-0A1X8EU](https://kb.shelly.cloud/knowledge-base/shelly-wave-1-mini-eu-lr) — OEM 29x35x16 ± 0.5 mm; 0x0460/0x0002/0x008E [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qmsw-0A1X8.json).

### shelly_wave_1_us — Wave 1 US (mesh/LR) (relay)
- [QNSW-001X15US](https://kb.shelly.cloud/knowledge-base/shelly-wave-1-us) — OEM 37x42x16 ± 0.5 mm; 0x0460/0x0002/0x0083 [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qnsw-001X16.json).
- [QLSW-001X15US](https://kb.shelly.cloud/knowledge-base/shelly-wave-1-us-lr) — OEM 37x42x16 ± 0.5 mm; 0x0460/0x0002/0x0083 [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qnsw-001X16.json).

### shelly_wave_1pm_au — Wave 1PM AU (relay)
- [QNSW-001P16AU](https://kb.shelly.cloud/knowledge-base/wave-1pm-au) — OEM 37x42x16 ±0.5 mm; 0x0460/0x0002/0x0084 [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qnsw-001P16.json).

### shelly_wave_1pm_eu — Wave 1PM EU (mesh/LR) (relay)
- [QLSW-001P16EU](https://kb.shelly.cloud/knowledge-base/shelly-wave-1pm-eu-lr) — OEM 37x42x16 ± 0.5 mm; 0x0460/0x0002/0x0084 [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qnsw-001P16.json).
- [QNSW-001P16EU](https://kb.shelly.cloud/knowledge-base/wave-1pm) — OEM 37x42x16 ±0.5 mm; 0x0460/0x0002/0x0084 [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qnsw-001P16.json).

### shelly_wave_1pm_mini — Wave 1PM Mini (relay)
- [QMSW-0A1P8EU](https://kb.shelly.cloud/knowledge-base/wave-1pm-mini) — OEM 29x35x16 ±0.5 mm; 0x0460/0x0002/0x008F [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qmsw-0A1P8.json).
- [QMSW-0A1P8US](https://kb.shelly.cloud/knowledge-base/wave-1pm-mini-us) — OEM 29x35x16 ± 0.5 mm; 0x0460/0x0002/0x008F [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qmsw-0A1P8.json).
- [QMSW-0A1P8AU](https://kb.shelly.cloud/knowledge-base/wave-1pm-mini-au) — OEM 29x35x16 ± 0.5 mm; 0x0460/0x0002/0x008F [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qmsw-0A1P8.json).

### shelly_wave_1pm_mini_lr — Wave 1PM Mini LR (relay)
- [QTSW-0A1P8EU](https://kb.shelly.cloud/knowledge-base/shelly-wave-1pm-mini-eu-lr) — OEM 29x35x16 ± 0.5 mm; 0x0460/0x0002/0x008F [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qmsw-0A1P8.json).
- [QTSW-0A1P8US](https://kb.shelly.cloud/knowledge-base/shelly-wave-1pm-mini-us-lr) — OEM 29x35x16 ± 0.5 mm; 0x0460/0x0002/0x008F [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qmsw-0A1P8.json).

### shelly_wave_1pm_us — Wave 1PM US (mesh/LR) (relay)
- [QNSW-001P15US](https://kb.shelly.cloud/knowledge-base/wave-1pm-us) — OEM 37x42x16 ± 0.5 mm; 0x0460/0x0002/0x0084 [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qnsw-001P16.json).
- [QLSW-001P15US](https://kb.shelly.cloud/knowledge-base/shelly-wave-1pm-us-lr) — OEM 37x42x16 ± 0.5 mm; 0x0460/0x0002/0x0084 [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qnsw-001P16.json).

### shelly_wave_2pm_au — Wave 2PM AU (relay)
- [QNSW-002P16AU](https://kb.shelly.cloud/knowledge-base/wave-2pm-au) — OEM 37 x 42 x 16 ± 0.5 mm; 0x0460/0x0002/0x0081 [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/wave_2pm.json).

### shelly_wave_2pm_eu — Wave 2PM EU (mesh/LR) (relay)
- [QLSW-002P16EU](https://kb.shelly.cloud/knowledge-base/shelly-wave-2pm-eu-lr) — OEM 37x42x16 ± 0.5 mm; 0x0460/0x0002/0x0081 [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/wave_2pm.json).
- [QNSW-002P16EU](https://kb.shelly.cloud/knowledge-base/wave-2pm) — OEM 37 x 42 x 16 ± 0.5 mm; 0x0460/0x0002/0x0081 [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/wave_2pm.json).

### shelly_wave_2pm_us — Wave 2PM US (mesh/LR) (relay)
- [QNSW-002P14US](https://kb.shelly.cloud/knowledge-base/wave-2pm-us) — OEM 37x42x16 ± 0.5 mm; 0x0460/0x0002/0x0081 [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/wave_2pm.json).
- [QLSW-002P14US](https://kb.shelly.cloud/knowledge-base/shelly-wave-2pm-us-lr) — OEM 37x42x16 ± 0.5 mm; 0x0460/0x0002/0x0081 [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/wave_2pm.json).

### shelly_wave_pm_mini — Wave PM Mini (meter)
- [QMEM-0A1PC16EU](https://kb.shelly.cloud/knowledge-base/wave-pm-mini) — OEM 29x35x16 ±0.5 mm; 0x0460/0x0007/0x0081 [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qmem-0A1PC16.json).
- [QMEM-0A1PC16US](https://kb.shelly.cloud/knowledge-base/wave-pm-mini-us) — OEM 29x35x16 ± 0.5 mm; 0x0460/0x0007/0x0081 [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qmem-0A1PC16.json).
- [QMEM-0A1PC16AU](https://kb.shelly.cloud/knowledge-base/wave-pm-mini-au) — OEM 29x35x16 ± 0.5 mm; 0x0460/0x0007/0x0081 [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qmem-0A1PC16.json).

### shelly_wave_pm_mini_lr — Wave PM Mini LR (meter)
- [QTEM-0A1PC16EU](https://kb.shelly.cloud/knowledge-base/shelly-wave-pm-mini-eu-lr) — OEM 29x35x16 ± 0.5 mm; 0x0460/0x0007/0x0081 [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qmem-0A1PC16.json).
- [QTEM-0A1PC16US](https://kb.shelly.cloud/knowledge-base/shelly-wave-pm-mini-us-lr) — OEM 29x35x16 ± 0.5 mm; 0x0460/0x0007/0x0081 [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qmem-0A1PC16.json).

### shelly_wave_pro_1 — Wave Pro 1 (relay)
- [QPSW-0A1X16EU](https://kb.shelly.cloud/knowledge-base/wave-pro-1) — OEM 94x19x69 ±0.5 mm; 0x0460/0x0002/0x008A [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qpsw-0A1X16.json).
- [QPSW-0A1X16US](https://kb.shelly.cloud/knowledge-base/wave-pro-1-us) — OEM 94x19x69 ± 0.5 mm; 0x0460/0x0002/0x008A [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qpsw-0A1X16.json).
- [QPSW-0A1X16AU](https://kb.shelly.cloud/knowledge-base/wave-pro-1-au) — OEM 94x19x69 ± 0.5 mm; 0x0460/0x0002/0x008A [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qpsw-0A1X16.json).

### shelly_wave_pro_1_lr — Wave Pro 1 LR (relay)
- [QUSW-0A1X15US](https://kb.shelly.cloud/knowledge-base/shelly-wave-pro-1-us-lr) — OEM 94x19x69 ± 0.5 mm; 0x0460/0x0002/0x008A [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qpsw-0A1X16.json).

### shelly_wave_pro_1pm — Wave Pro 1PM (relay)
- [QPSW-0A1P16EU](https://kb.shelly.cloud/knowledge-base/wave-pro-1pm) — OEM 94x19x69 ±0.5 mm; 0x0460/0x0002/0x008B [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qpsw-0A1P16.json).
- [QPSW-0A1P16US](https://kb.shelly.cloud/knowledge-base/wave-pro-1pm-us) — OEM 94x19x69 ± 0.5 mm; 0x0460/0x0002/0x008B [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qpsw-0A1P16.json).
- [QPSW-0A1P16AU](https://kb.shelly.cloud/knowledge-base/wave-pro-1pm-au) — OEM 94x19x69 ± 0.5 mm; 0x0460/0x0002/0x008B [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qpsw-0A1P16.json).

### shelly_wave_pro_1pm_lr — Wave Pro 1PM LR (relay)
- [QUSW-0A1P15US](https://kb.shelly.cloud/knowledge-base/copy-of-shelly-wave-pro-1pm-us-lr) — OEM 94x19x69 ± 0.5 mm; 0x0460/0x0002/0x008B [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qpsw-0A1P16.json).

### shelly_wave_pro_2 — Wave Pro 2 (relay)
- [QPSW-0A2X16EU](https://kb.shelly.cloud/knowledge-base/wave-pro-2) — OEM 94x19x69 ±0.5 mm; 0x0460/0x0002/0x008C [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qpsw-0A2X16.json).
- [QPSW-0A2X16US](https://kb.shelly.cloud/knowledge-base/wave-pro-2-us) — OEM 94x19x69 ± 0.5 mm; 0x0460/0x0002/0x008C [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qpsw-0A2X16.json).
- [QPSW-0A2X16AU](https://kb.shelly.cloud/knowledge-base/wave-pro-2-au) — OEM 94x19x69 ± 0.5 mm; 0x0460/0x0002/0x008C [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qpsw-0A2X16.json).

### shelly_wave_pro_2_lr — Wave Pro 2 LR (relay)
- [QUSW-0A2X25US](https://kb.shelly.cloud/knowledge-base/shelly-wave-pro-2-us-lr) — OEM 94x19x69 ± 0.5 mm; 0x0460/0x0002/0x008C [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qpsw-0A2X16.json).

### shelly_wave_pro_2pm — Wave Pro 2PM (relay)
- [QPSW-0A2P16EU](https://kb.shelly.cloud/knowledge-base/wave-pro-2pm) — OEM 94x19x69 ±0.5 mm; 0x0460/0x0002/0x008D [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qpsw-0A2P16.json).
- [QPSW-0A2P16US](https://kb.shelly.cloud/knowledge-base/wave-pro-2pm-us) — OEM 94x19x69 ± 0.5 mm; 0x0460/0x0002/0x008D [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qpsw-0A2P16.json).
- [QPSW-0A2P16AU](https://kb.shelly.cloud/knowledge-base/wave-pro-2pm-au) — OEM 94x19x69 ± 0.5 mm; 0x0460/0x0002/0x008D [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qpsw-0A2P16.json).

### shelly_wave_pro_2pm_lr — Wave Pro 2PM LR (relay)
- [QUSW-0A2P16EU](https://kb.shelly.cloud/knowledge-base/shelly-wave-pro-2pm-eu-lr) — OEM 94x19x69 ± 0.5 mm; 0x0460/0x0002/0x008D [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qpsw-0A2P16.json).
- [QUSW-0A2P25US](https://kb.shelly.cloud/knowledge-base/shelly-wave-pro-2pm-us-lr) — OEM 94x19x69 ± 0.5 mm; 0x0460/0x0002/0x008D [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qpsw-0A2P16.json).

### shelly_wave_pro_3 — Wave Pro 3 (relay)
- [QPSW-0A3X16EU](https://kb.shelly.cloud/knowledge-base/wave-pro-3-eu) — OEM 96x53x59 ± 0.5 mm; 0x0460/0x0002/0x0091 [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qpsw-0A3X16.json).
- [QPSW-0A3X16US](https://kb.shelly.cloud/knowledge-base/wave-pro-3-us) — OEM 96x53x59 ± 0.5 mm; 0x0460/0x0002/0x0091 [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qpsw-0A3X16.json).
- [QPSW-0A3X16AU](https://kb.shelly.cloud/knowledge-base/wave-pro-3-au) — OEM 96x53x59 ± 0.5 mm; 0x0460/0x0002/0x0091 [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qpsw-0A3X16.json).

### shelly_wave_pro_3_lr — Wave Pro 3 LR (relay)
- [QUSW-0A3X16US](https://kb.shelly.cloud/knowledge-base/shelly-wave-pro-3-us-lr) — OEM 96x53x59 ± 0.5 mm; 0x0460/0x0002/0x0091 [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qpsw-0A3X16.json).
- [QUSW-0A3X16EU](https://kb.shelly.cloud/knowledge-base/shelly-wave-pro-3-eu-lr) — OEM 96x53x59 ± 0.5 mm; 0x0460/0x0002/0x0091 [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qpsw-0A3X16.json).

### shelly_wave_pro_shutter_lr — Wave Pro Shutter LR (cover)
- [QUSH-0A1P10US](https://kb.shelly.cloud/knowledge-base/shelly-wave-pro-shutter-us-lr) — OEM 94x19x69 ± 0.5 mm; 0x0460/0x0003/0x0085 [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qnsh-001P10.json).
- [QUSH-0A1P10EU](https://kb.shelly.cloud/knowledge-base/shelly-wave-pro-shutter-eu-lr) — OEM 94x19x69 ± 0.5 mm; 0x0460/0x0003/0x0085 [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qnsh-001P10.json).

### shelly_wave_shutter_eu_au — Wave Shutter EU/AU (cover)
- [QNSH-001P10EU](https://kb.shelly.cloud/knowledge-base/wave-shutter) — OEM 37 x 42 x 16 ± 0.5 mm; 0x0460/0x0003/0x0082 [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qnsh-001P10.json).
- [QNSH-001P10AU](https://kb.shelly.cloud/knowledge-base/wave-shutter-au) — OEM 37 x 42 x 16 ± 0.5 mm; 0x0460/0x0003/0x0082 [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qnsh-001P10.json).

### shelly_wave_shutter_eu_lr — Wave Shutter EU LR (cover)
- [QLSH-001P10EU](https://kb.shelly.cloud/knowledge-base/shelly-wave-shutter-eu-lr) — OEM 37x 42x16 ± 0.5 mm; 0x0460/0x0003/0x0083 [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qlsh-001P10.json).

### shelly_wave_shutter_us — Wave Shutter US (mesh/LR) (cover)
- [QNSH-001P07US](https://kb.shelly.cloud/knowledge-base/wave-shutter-us) — OEM 37x 42x16 ± 0.5 mm; 0x0460/0x0003/0x0082 [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qnsh-001P10.json).
- [QLSH-001P07US](https://kb.shelly.cloud/knowledge-base/shelly-wave-shutter-us-lr) — OEM 37x 42x16 ± 0.5 mm; 0x0460/0x0003/0x0083 [driver match](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qlsh-001P10.json).

## Held (no driver match; no selector)
- [QPSH-0A1P10EU](https://kb.shelly.cloud/knowledge-base/wave-pro-shutter-eu) — OEM photographed; 0x0460/0x0003/0x0084 exact driver unverified.
- [QPSH-0A1P10US](https://kb.shelly.cloud/knowledge-base/wave-pro-shutter-us) — OEM photographed; 0x0460/0x0003/0x0084 exact driver unverified.
- [QPSH-0A1P10AU](https://kb.shelly.cloud/knowledge-base/wave-pro-shutter-au) — OEM photographed; 0x0460/0x0003/0x0084 exact driver unverified.

Source-only candidate. Real Chromium normal/compact/narrow/reduced, GIFs and full baseline not run here; exact harness provided. This patch shares simple-switch, electric-meter, shutters and docs/tests insertion points with other independent manufacturer tranches and must be semantically reconciled rather than overwrite their models. Other Wave plugs, lighting dimmers, inputs/i4 and sensors are separately tracked. No remote or live HA changed.
