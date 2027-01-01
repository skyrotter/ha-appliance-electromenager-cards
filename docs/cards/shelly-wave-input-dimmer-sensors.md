# Shelly Wave input, dimmer and sensor closure — SOURCE HOLD

All 31 remaining exact original regional-leaf codes from the 98-code Wave audit have verified OEM photo and Z-Wave JS fingerprint matches. 12 front-selection groups: 5 dimmer, 4 i4, 3 sensors. Manufacturer photographs: 31/31, 12 distinct image-byte groups. Shared regional and Mesh/LR pictures are physical-art aliases only, not firmware equivalence. Manual exact order code alias accepted as model (H&T variant/style/model). All new front drawings are orthographic; device shape and shell color verified, electrical printed schematic details omitted. No actual hardware, no live HA or remote changes. Other source-only Wave tranches: 5 original plug codes + 2 newly identified historic plug codes, 59 relay/meter/cover codes, three QPSH Pro Shutter codes held due driver fingerprint unverified. Combined source candidates account for all 95 original exact driver-matched codes, plus two historic additional exact plug codes; 3 of 100 observed codes remain driver-held. This is not a claim of runtime, historical-worldwide or entire Shelly manufacturer release completeness.

[Home Assistant Z-Wave JS](https://www.home-assistant.io/integrations/zwave_js/), [Shelly Wave integration](https://www.home-assistant.io/integrations/shelly_zwave/). Device options:
- Wave dimmers: light-bulb card, actual explicitly mapped available native light entity. Brightness only if real brightness support/report. No fabricated CCT/RGB, no physical indicator or connected fixture assumption. The external level bar shows actual reported brightness and remains empty when missing. One actual light output per Pro channel; no paired output assumption.
- Wave i4 AC/DC: simple-switch card with dedicated read-only branch; 4 independently manually mapped entity_input_1…4 (binary_sensor), optional entity_event_1…4 (event entity). Central Scene value notifications: [HA docs](https://www.home-assistant.io/integrations/zwave_js/#scene-events-value-notification), [OEM i4](https://kb.shelly.cloud/knowledge-base/wave-i4), [OEM DC](https://kb.shelly.cloud/knowledge-base/wave-i4-dc). Last event type and timestamp are shown from actual event entity. An event does not imply a latched switch; only a newly reported recent event pulses once. No event available means unknown, not quiet/off. No command, no association, no inferred scene/actuation or unrelated switch. Binary report availability/central scene depends on gateway interview and device configuration.
- Wave Door/Window: door-sensor card with actual binary_sensor contact, optional real separately mapped battery %, illuminance lx and reported angle ° only. Main sensor and magnet remain static true fronts, generic abstract gap annotation reacts to actual state. No physical separation distance/door angle inferred from Boolean. No invented tamper, light or battery; unknown neutral. Wave Motion: motion-sensor actual binary motion, optional measured lux/battery; no guessed person, motion distance, temperature, recent motion if no actual current state. H&T: room-climate variant shelly_wave_ht, white vented spherical device with no physical display; actual validated temperature, humidity, battery readings are labelled outside sensor shell; no climate control, synthetic sensor display, or inferred window/heat activity. Optional derived comfort thresholds are app-side and not device telemetry.

## Exact scope and sources

### shelly_wave_dimmer_anz — Wave Dimmer ANZ (dimmer)
- [QNDM-0A101AUL](https://kb.shelly.cloud/knowledge-base/shelly-wave-dimmer-anz) — 37x42x16 ±0.5 mm; 0x0460/0x0001/0x0083 [exact matching driver config](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qldm-0A101.json).

### shelly_wave_dimmer_eu_lr — Wave Dimmer EU LR (dimmer)
- [QLDM-0A101EUL](https://kb.shelly.cloud/knowledge-base/shelly-wave-dimmer-eu-lr) — 37x42x16 ±0.5 mm; 0x0460/0x0001/0x0083 [exact matching driver config](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qldm-0A101.json).

### shelly_wave_dimmer_us_lr — Wave Dimmer US LR (dimmer)
- [QNDM-0A101USL](https://kb.shelly.cloud/knowledge-base/shelly-wave-dimmer-us-lr) — 37x42x16 ±0.5 mm; 0x0460/0x0001/0x0083 [exact matching driver config](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qldm-0A101.json).

### shelly_wave_door_window — Wave Door/Window (door)
- [QNDW-002CEU](https://kb.shelly.cloud/knowledge-base/shelly-wave-door-window-eu) — 35x35x7 mm; 0x0460/0x0100/0x0081 [exact matching driver config](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qndw-002C.json).
- [QLDW-002CUS](https://kb.shelly.cloud/knowledge-base/shelly-wave-door-window-us-lr) — 35x35x7 mm; 0x0460/0x0100/0x0081 [exact matching driver config](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qndw-002C.json).
- [QLDW-002CEU](https://kb.shelly.cloud/knowledge-base/shelly-wave-door-window-eu-lr) — 35x35x7 mm; 0x0460/0x0100/0x0081 [exact matching driver config](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qndw-002C.json).

### shelly_wave_ht — Wave H&T (ht)
- [QLHT-0U2ZEU](https://kb.shelly.cloud/knowledge-base/shelly-wave-h-t-eu-lr) — 35x46 mm; 0x0460/0x0100/0x0083 [exact matching driver config](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qlht-OU2Z.json).
- [QLHT-0U2ZUS](https://kb.shelly.cloud/knowledge-base/shelly-wave-h-t-us-lr) — 35x46 mm; 0x0460/0x0100/0x0083 [exact matching driver config](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qlht-OU2Z.json).
- [QNHT-0U2ZAU](https://kb.shelly.cloud/knowledge-base/shelly-wave-h-t-anz) — 35x46 mm; 0x0460/0x0100/0x0083 [exact matching driver config](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qlht-OU2Z.json).

### shelly_wave_i4 — Wave i4 (input)
- [QNSN-0A24XEU](https://kb.shelly.cloud/knowledge-base/wave-i4) — 37x42x16 ±0.5 mm; 0x0460/0x0009/0x0081 [exact matching driver config](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qnsn-0A24X.json).
- [QNSN-0A24XUS](https://kb.shelly.cloud/knowledge-base/wave-i4-us) — 37x42x16 ± 0.5 mm; 0x0460/0x0009/0x0081 [exact matching driver config](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qnsn-0A24X.json).
- [QNSN-0A24XAU](https://kb.shelly.cloud/knowledge-base/wave-i4-au) — 37x42x16 ± 0.5 mm; 0x0460/0x0009/0x0081 [exact matching driver config](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qnsn-0A24X.json).

### shelly_wave_i4_dc — Wave i4 DC (input)
- [QNSN-0D24XEU](https://kb.shelly.cloud/knowledge-base/wave-i4-dc) — 37x42x16 ±0.5 mm; 0x0460/0x0009/0x0082 [exact matching driver config](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qnsn-0D24X.json).
- [QNSN-0D24XUS](https://kb.shelly.cloud/knowledge-base/wave-i4-dc-us) — 37x42x16 ± 0.5 mm; 0x0460/0x0009/0x0082 [exact matching driver config](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qnsn-0D24X.json).
- [QNSN-0D24XAU](https://kb.shelly.cloud/knowledge-base/wave-i4-dc-au) — 37x42x16 ± 0.5 mm; 0x0460/0x0009/0x0082 [exact matching driver config](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qnsn-0D24X.json).

### shelly_wave_i4_dc_lr — Wave i4 DC LR (input)
- [QLSN-0D24XEU](https://kb.shelly.cloud/knowledge-base/shelly-wave-i4-dc-eu-lr) — 37x42x16 ± 0.5 mm; 0x0460/0x0009/0x0082 [exact matching driver config](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qnsn-0D24X.json).
- [QLSN-0D24XUS](https://kb.shelly.cloud/knowledge-base/shelly-wave-i4-dc-us-lr) — 37x42x16 ± 0.5 mm; 0x0460/0x0009/0x0082 [exact matching driver config](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qnsn-0D24X.json).

### shelly_wave_i4_lr — Wave I4 LR (input)
- [QLSN-0A24XEU](https://kb.shelly.cloud/knowledge-base/shelly-wave-i4-eu-lr) — 37x42x16 ± 0.5 mm; 0x0460/0x0009/0x0081 [exact matching driver config](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qnsn-0A24X.json).
- [QLSN-0A24XUS](https://kb.shelly.cloud/knowledge-base/shelly-wave-i4-us-lr) — 37x42x16 ± 0.5 mm; 0x0460/0x0009/0x0081 [exact matching driver config](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qnsn-0A24X.json).

### shelly_wave_motion — Wave Motion (motion)
- [QLMO-003FUS](https://kb.shelly.cloud/knowledge-base/shelly-wave-motion-us-lr) — 32x42x27 ±0.5 mm; 0x0460/0x0100/0x0082 [exact matching driver config](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qlmo-003F.json).
- [QLMO-003FEU](https://kb.shelly.cloud/knowledge-base/duplicate-of-shelly-wave-motion-eu-lr) — 32x42x27 ±0.5 mm; 0x0460/0x0100/0x0082 [exact matching driver config](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qlmo-003F.json).

### shelly_wave_pro_dimmer_1pm — Wave PRO Dimmer 1PM (dimmer)
- [QPDM-0A1P01EU](https://kb.shelly.cloud/knowledge-base/shelly-wave-pro-dimmer-1pm-eu) — 94x19x69 ± 0.5 mm; 0x0460/0x0001/0x0081 [exact matching driver config](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qpdm-0A1P01.json).
- [QPDM-0A1P01US](https://kb.shelly.cloud/knowledge-base/shelly-wave-pro-dimmer-1pm-us) — 94x19x69 ± 0.5 mm; 0x0460/0x0001/0x0081 [exact matching driver config](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qpdm-0A1P01.json).
- [QPDM-0A1P01AU](https://kb.shelly.cloud/knowledge-base/shelly-wave-pro-dimmer-1pm-au) — 94x19x69 ± 0.5 mm; 0x0460/0x0001/0x0081 [exact matching driver config](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qpdm-0A1P01.json).
- [QUDM-0A1P01EU](https://kb.shelly.cloud/knowledge-base/shelly-wave-pro-dimmer-1pm-eu-lr) — 94x19x69 ± 0.5 mm; 0x0460/0x0001/0x0081 [exact matching driver config](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qpdm-0A1P01.json).
- [QUDM-0A1P01US](https://kb.shelly.cloud/knowledge-base/shelly-wave-pro-dimmer-1pm-us-lr) — 94x19x69 ± 0.5 mm; 0x0460/0x0001/0x0081 [exact matching driver config](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qpdm-0A1P01.json).

### shelly_wave_pro_dimmer_2pm — Wave PRO Dimmer 2PM (dimmer)
- [QPDM-0A2P01EU](https://kb.shelly.cloud/knowledge-base/shelly-wave-pro-dimmer-2pm-eu) — 94x19x69 ± 0.5 mm; 0x0460/0x0001/0x0082 [exact matching driver config](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qpdm-0A2P01.json).
- [QPDM-0A2P01US](https://kb.shelly.cloud/knowledge-base/shelly-wave-pro-dimmer-2pm-us) — 94x19x69 ± 0.5 mm; 0x0460/0x0001/0x0082 [exact matching driver config](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qpdm-0A2P01.json).
- [QPDM-0A2P01AU](https://kb.shelly.cloud/knowledge-base/shelly-wave-pro-dimmer-2pm-au) — 94x19x69 ± 0.5 mm; 0x0460/0x0001/0x0082 [exact matching driver config](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qpdm-0A2P01.json).
- [QUDM-0A2P01EU](https://kb.shelly.cloud/knowledge-base/shelly-wave-pro-dimmer-2pm-eu-lr) — 94x19x69 ± 0.5 mm; 0x0460/0x0001/0x0082 [exact matching driver config](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qpdm-0A2P01.json).
- [QUDM-0A2P01US](https://kb.shelly.cloud/knowledge-base/shelly-wave-pro-dimmer-2pm-us-lr) — 94x19x69 ± 0.5 mm; 0x0460/0x0001/0x0082 [exact matching driver config](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qpdm-0A2P01.json).

Source-only HOLD. Exact compiled static and authored XML sources; normal/compact/narrow/reduced actual browser suite and GIF capture/full regression not run here. Five independent source paths and docs/tests insertion points overlap Sonoff/Shelly prior patches. Reconcile semantic model lists and state guards; regenerate distro and rerun entire combined suite. No push, PR, live HA or hardware.
