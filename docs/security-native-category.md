# Security category consolidation
This single contribution retains exact native front models and state/feature gates from the earlier individually verified category branches, preserving legacy artwork and manual entity choices. It combines camera, video doorbell, door sensor, motion sensor, smoke detector, leak detector, alarm-device, alarm-keypad and passive siren classification. All named safety/access models read mapped telemetry only; existing generic feature gates remain unchanged. Neither fixture checks nor demo recordings constitute testing on physical devices.

The earlier Eufy source and demo files are retained for provenance. The current category source documents and demos supersede earlier catalogue counts or examples. No unrelated Shelly/Sonoff lighting, relay or climate scope is included; their other original contributions remain separate.

## Current native profiles and demonstrations

- [Tapo T110 door contact](cards/tapo-t110.md) · [Compact states](tapo-t110-160.png) · [Normal states](tapo-t110-320.png)
- [Tapo and Reolink front views, sources and entity mapping](camera-reported-fronts.md) · [Synthetic preview](camera-reported-fronts.png)
- **camera**: [camera-native-category-sources.md](camera-native-category-sources.md), [camera-native-category.gif](camera-native-category.gif)
- **video-doorbell**: [eufy-video-doorbell-native-category.gif](eufy-video-doorbell-native-category.gif), [video-doorbell-native-category-sources.md](video-doorbell-native-category-sources.md)
- [Aqara contact fronts and HA reports](cards/aqara-contacts.md) · [Synthetic demo](aqara-contacts.gif)
- **door-sensor**: [door-sensor-native-category-sources.md](door-sensor-native-category-sources.md), [door-sensor-native-category.gif](door-sensor-native-category.gif)
- **motion-sensor**: [motion-sensor-native-category-sources.md](motion-sensor-native-category-sources.md), [motion-sensor-native-category.gif](motion-sensor-native-category.gif)
- **smoke-detector**: [smoke-detector-native-category-sources.md](smoke-detector-native-category-sources.md), [smoke-detector-native-category.gif](smoke-detector-native-category.gif)
- **leak-detector**: [leak-detector-native-category-sources.md](leak-detector-native-category-sources.md), [leak-detector-native-category.gif](leak-detector-native-category.gif)
- **alarm-device**: [alarm-device-readonly-category.gif](alarm-device-readonly-category.gif)
- **alarm-keypad**: [eufy-keypad-readonly-category.gif](eufy-keypad-readonly-category.gif), [eufy-keypad-readonly-sources.md](eufy-keypad-readonly-sources.md)

## Original mixed-donor source evidence (retained verbatim)

These original guide snapshots and demos preserve earlier product-specific OEM references and state examples. Current category guides above supersede historical counts/configuration examples.

- Shelly #1176: [camera](cards/camera-shelly-original.md), [door sensor](cards/door-sensor-shelly-original.md), [motion sensor](cards/motion-sensor-shelly-original.md), [smoke/hazard](cards/smoke-detector-shelly-original.md), [leak sensor](cards/leak-detector-shelly-original.md). Original demos: [camera](roadmap-shelly-camera-0.gif), [door 1](roadmap-shelly-door-0.gif), [door 2](roadmap-shelly-door-1.gif), [motion](roadmap-shelly-motion-0.gif), [alarm/hazard](roadmap-shelly-alarm-0.gif), [leak](roadmap-shelly-leak-0.gif).
- SONOFF #1182: [camera](cards/camera-sonoff-original.md), [door sensor](cards/door-sensor-sonoff-original.md), [motion sensor](cards/motion-sensor-sonoff-original.md), [original contact demo](sonoff-snzb-04p.gif). The original generic SNZB-05P leak fixture is retained alongside the newer named-model tests.

- **siren (SONOFF SNZB-09P)**: [Passive alarm type, exact mapping](cards/siren.md), [actual reported-state demo](siren-consolidated.gif). Only explicit mapped alarm-type sensor values; no siren actuation, physical sound or automatic selection. Original generic and UniFi models remain unchanged.
