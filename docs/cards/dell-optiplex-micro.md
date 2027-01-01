# Verified Dell OptiPlex Micro model fronts
All six approved physical references have exact Dell-authored documentation; use compatible Glances or actual System Monitor host exactly as HP #1200, not Dell-native or power-state inference. This incremental model range shares the previously verified HP Mini PC read-only telemetry implementation instead of duplicating its rules. Existing OptiPlex 7060 Micro photo key and all earlier models remain unchanged.

| SKU | OEM face/physical details | Primary OEM doc |
|---|---|---|
| 3050 Micro | Black upright narrow face, diamond grille right + lower, circular power with neutral integrated stripe, printed model immediately under button, tiny drive light, headset then line-out, 2 vertically oriented USB-A blue, Dell wordmark inside round mark in solid lower control strip | [Dell quickstart p2](https://dl.dell.com/manuals/all-products/esuprt_desktop/esuprt_optiplex_desktop/optiplex-3050-desktop_Setup_Guide5_en-us.pdf#page=2), [Dell actual face image](https://supportkb.dell.com/img/ka06P000000YHcOQAW/ka06P000000YHcOQAW_en_US_5.jpeg) |
| 3060 Micro | Exact same diamond layout, model print changes, 2 USB-A, 2 audio | [Dell guide p9 / inspected front](https://dl.dell.com/topicspdf/optiplex-3060-desktop_Specifications3_en-us.pdf#page=9) |
| 3070 Micro | Exact same diamond layout, model print changes, 2 USB-A, 2 audio | [Dell guide p7](https://dl.dell.com/topicspdf/optiplex-3070-desktop_owners-manual5_en-us.pdf#page=7), [Dell actual face](https://supportkb.dell.com/img/ka0Do0000001qcDIAQ/ka0Do0000001qcDIAQ_en_US_5.jpeg) |
| 3080 Micro | Black upright narrow face, diagonal (not crossed diamond) slatted right/lower grille, power/drive light/2 audio, 2 vertically aligned USB A blue, printed model near bottom of control strip, circular Dell logo on lower grille | [Dell visual guide fig5](https://www.dell.com/support/kbdoc/en-bf/000180604/dell-optiplex-3080-visual-guide), [Dell-authored setup guide p10 mirror](https://www.bhphotovideo.com/lit_files/676698.pdf#page=10) |
| 3090 Micro | Same newer diagonal grille with model below ports, **upper port position blank dummy slot** (do not draw USB), one lower USB-A blue; two audio; Dell mark on lower grille | [Dell-authored setup and specs p9 mirror / inspected actual front](https://doi-product-assets.s3.amazonaws.com/pub/User-Manual/1070946891.pdf#page=9), [Dell support 3D front bezel](https://www.dell.com/support/resources/en-gb/3dviewer/ca0600m3090003401b/how-to-replace-the-front-bezel-on-a-optiplex-micro-3090) |
| 7000 Micro | Similar diagonal grille, upper line-out then lower combo audio (reverse order vs 3000), upper USB-A blue and lower vertical USB-C, distinctive light gray/silver model plate at bottom of control strip, logo lower grille | [Dell-authored setup and specs p9 mirror / inspected actual front](https://inquirecontent2.ingrammicro.com/User-Manual/1082485727.pdf#page=9) |

OEM primary docs reproduced by distributors for 3090/7000; actual Dell-authored screenshots inspected, not generic seller guesses. 3050/3060/3070 diagrams exactly confirm shared legacy face geometry; 3080/3090/7000 separate modern port variants. 3090's blank slot must remain physically absent, no fictional indicator. Optional rear connections/antenna/stands and all other generations held. No fake animated hardware LEDs, temperature by CPU, fan or port activity. Use same read-only externally animated measured CPU/strict no stale/unknown telemetry as HP with generic host implementation (dependent minimal patch after #1200).

## Configuration

Select `model: dell_optiplex_3050_micro | dell_optiplex_3060_micro | dell_optiplex_3070_micro | dell_optiplex_3080_micro | dell_optiplex_3090_micro | dell_optiplex_7000_micro` in the existing Mini PC card. `front_orientation: upright | horizontal` controls the genuine straight-on face rotated with the unit; default upright in normal layout and horizontal in compact layout. This is a face orientation, not an invented side view or assumed mounting accessory. Model keys remain separate even where OEM evidence confirms shared face designs.

The 7000 and 3090 documentation confirms actual 182 × 36 mm front proportions; all six OEM front photographs show essentially the same narrow proportions. Native SVGs implement the verified black front, differing grille/port geometry and neutral physical markings. Front controls are drawn only as fixed appearance and are not actionable.

Use manually mapped, genuine host state and percentage sensors via [Glances](https://www.home-assistant.io/integrations/glances/) on the actual compatible monitored OS, or [System Monitor](https://www.home-assistant.io/integrations/systemmonitor/) only if the data genuinely corresponds to that physical host, not a guest VM. See [shared HP telemetry behavior](hp-desktop-mini.md) for mapped CPU, RAM, disk, temperature and connectivity semantics. A reported unreachable host is not evidence the unit is switched off. External animated CPU cue responds only to actual measured CPU usage of at least 8% and never moves at idle or unknown/offline. Valid gauges transition without fake jitter, and reduced-motion/explicit no-animation is supported. No generic registry guess, remote power/wake controls, invented lamp/fan/port activity, temperatures or unsupported telemetry.

```yaml
type: custom:appliance-mini-pc-card
model: dell_optiplex_3090_micro
front_orientation: upright
entity: binary_sensor.example_host_reachable
entity_cpu: sensor.example_cpu_usage
entity_ram: sensor.example_memory_usage
entity_disk: sensor.example_disk_usage_percent
entity_cpu_temp: sensor.example_cpu_temperature
```

This is the six requested verified models, not all Dell Micro worldwide variants. Actual browser checks use simulated HA; no live device tested.


## Verified runtime previews

[3050 / 3060 / 3070 normal states](../roadmap-dell-optiplex-0-normal-states.gif) · [compact states](../roadmap-dell-optiplex-0-compact-states.gif)

[3080 / 3090 / 7000 normal states](../roadmap-dell-optiplex-1-normal-states.gif) · [compact states](../roadmap-dell-optiplex-1-compact-states.gif)

[Continuous measured-activity animation, normal](../roadmap-dell-optiplex-normal-motion.gif) · [compact](../roadmap-dell-optiplex-compact-motion.gif)

The four stepped state galleries each contain 15 distinct screenshots of actual reported-state scenarios. The continuous motion demonstrations each contain 35 distinct runtime frames at 25 fps; they depict the external measured-CPU cue, not inferred physical motion or LEDs.

Local verification of the combined HP prerequisite and Dell range: 1,697 official browser assertions; 1,697 normal and 1,697 reduced-motion focused assertions (overlapping checks, not additive unique cases); 192 actual model/layout/state observations across both frontal orientations and both card widths; 532 compiled Dell and 734 HP compatibility checks; build, distribution and all 20 locales/Portuguese checks passed. Whole-repository native run was cancelled during serialization, and full hosted CI is pending an eventual PR. No physical devices or live Home Assistant instance were tested.
