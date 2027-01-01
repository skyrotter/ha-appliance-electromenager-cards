# Canon PIXMA/MAXIFY network printer front range

Seven exact UK marketed models, current and discontinued (installed devices remain useful), original straight-on vector enclosures. Actual manufacturer model imagery was inspected, with measurements taken for retracted trays; a stationary card intentionally does not reproduce photographed paper or open trays.

| Key | Manufacturer product + exact photograph | W×D×H mm | Front |
|---|---|---|---|
| canon_ts6350_svg | [TS6350 black](https://www.canon.co.uk/store/canon-pixma-ts6350-wireless-colour-all-in-one-inkjet-photo-printer-black/3774C008/), [photo](https://i1.adis.ws/i/canon/3774C008_PIXMA-TS6350-BLACK_01) | 376×359×141 | asymmetric black flatbed, right OLED and keys, left output |
| canon_ts6351_svg | [TS6351 white](https://www.canon.co.uk/store/canon-pixma-ts6351-multifunctional-inkjet-printer-white/3774C028/), [photo](https://i1.adis.ws/i/canon/3774C028_PIXMA-TS6351-WHITE_01) | 376×359×141 | same asymmetric casing, genuine white finish |
| canon_tr7650_svg | [TR7650](https://www.canon.co.uk/store/canon-pixma-tr7650-all-in-one-inkjet-printer/4452C028/), [photo](https://i1.adis.ws/i/canon/4452C028_PIXMA-TR7650_01) | 438×350×190 | black rounded ADF, centre touch screen, control keys |
| canon_gx3050_svg | [GX3050](https://www.canon.co.uk/store/canon-maxify-gx3050-wireless-3-in-1-refillable-megatank-inkjet-printer/5777C008/), [photo](https://i1.adis.ws/i/canon/5777C008_%20MAXIFY-GX3050_v1) | 399×417×216 | white flatbed, small centre LCD and keys, black left and three right neutral tank windows |
| canon_gx4050_svg | [GX4050](https://www.canon.co.uk/store/canon-maxify-gx4050-wireless-colour-all-in-one-refillable-megatank-inkjet-printer/5779C008/), [photo](https://i1.adis.ws/i/canon/5779C008_MAXIFY-GX4050_v1) | 399×417×251 | white ADF, larger centre touchscreen, same tank layout |
| canon_gx6050_svg | [GX6050](https://www.canon.co.uk/store/canon-maxify-gx6050-wireless-3-in-1-refillable-megatank-inkjet-printer/4470C008/), [photo](https://i1.adis.ws/i/canon/4470C008_MAXIFY-GX6050_v1) | 399×410×254 | white ADF, left asymmetric touch panel, taller separated tank windows, one cassette |
| canon_gx7050_svg | [GX7050](https://www.canon.co.uk/store/canon-maxify-gx7050-wireless-colour-all-in-one-refillable-megatank-inkjet-printer/4471C008/), [photo](https://i1.adis.ws/i/canon/4471C008_MAXIFY-GX7050_v1) | 399×410×314 | white ADF, left touch panel, separated windows and two cassettes |

Canon's exact model lists and LAN settings explicitly document network IPP:
- [TS6300 model list incl TS6350/6351](https://ij.manual.canon/ij/webmanual/Manual/All/TS6300%20series/EN/CNT/Top.html), [LAN settings](https://ij.manual.canon/ij/webmanual/Manual/All/TS6300%20series/EN/UG/ug-173.html).
- [TR7600 model list incl TR7650](https://ij.manual.canon/ij/webmanual/Manual/All/TR7600%20series/EN/CNT/Top.html), [LAN settings](https://ij.manual.canon/ij/webmanual/Manual/All/TR7600%20series/EN/UG/ug-173.html).
- [GX3000 model list](https://ij.manual.canon/ij/webmanual/Manual/All/GX3000%20series/EN/CNT/Top.html), [LAN settings](https://ij.manual.canon/ij/webmanual/Manual/All/GX3000%20series/EN/UG/ug-173.html), [front](https://ij.manual.canon/ij/webmanual/Manual/All/GX3000%20series/EN/UG/ug-157.html).
- [GX4000 model list](https://ij.manual.canon/ij/webmanual/Manual/All/GX4000%20series/EN/CNT/Top.html), [LAN settings](https://ij.manual.canon/ij/webmanual/Manual/All/GX4000%20series/EN/UG/ug-173.html), [front](https://ij.manual.canon/ij/webmanual/Manual/All/GX4000%20series/EN/UG/ug-157.html).
- [GX6000 model list](https://ij.manual.canon/ij/webmanual/Manual/All/GX6000%20series/EN/CNT/Top.html), [LAN settings](https://ij.manual.canon/ij/webmanual/Manual/All/GX6000%20series/EN/UG/ug-173.html), [front](https://ij.manual.canon/ij/webmanual/Manual/All/GX6000%20series/EN/UG/ug-157.html).
- [GX7000 model list](https://ij.manual.canon/ij/webmanual/Manual/All/GX7000%20series/EN/CNT/Top.html), [LAN settings](https://ij.manual.canon/ij/webmanual/Manual/All/GX7000%20series/EN/UG/ug-173.html), [front](https://ij.manual.canon/ij/webmanual/Manual/All/GX7000%20series/EN/UG/ug-157.html).

[HA IPP integration](https://www.home-assistant.io/integrations/ipp/) and actual [sensor source](https://github.com/home-assistant/core/blob/dev/homeassistant/components/ipp/sensor.py) define native printer idle/printing/stopped, supply marker level where reported, and state_message/state_reason. This is protocol compatibility evidence, not a guarantee of every model's marker telemetry or physical device verification. Never synthesize missing ink, page count, watts, LEDs or paper movement. Printer-reported % only (may be estimates), invalid or unsupported data remains unknown, separate actual offline is never on/off. For TS/TR five cartridges, the current card supports four labelled CMYK sensors: choose one actual appropriate black sensor explicitly (e.g. pigment black; secondary photo black is not displayed and never averaged or substituted). GX four channels may be mapped independently. No service calls; only more-info. Actual reported printing or manually mapped scanning pulses a detached status dot; reported stopped/fatal reason shows red still; idle/unknown/unavailable/offline still. No inference of scan, fax or heat from generic activity. All earlier photo/generic models unaffected.

Scope intentionally excludes TS5350/5351 two-cartridge family because independently reported CMY channels must not be inferred from a shared tri-colour cartridge; other TS/TR regional successors and GX6150/GX6550/GX7150 require separate exact model, front and IPP-route proof. No complete Canon catalogue claim. Canon range has no duplicate in 3b123511 upstream nor 35 open PR titles checked 1 Jan 2027 (Brother #1190/Epson #1195/3D printer #1188 distinct). Common printer-core changes overlap those PRs and require semantic integration if main advances.

Verified local gate: 469 compiled assertions, build/distribution and 20 locales + Portuguese; 924 actual focused normal/split browser assertions each in normal and reduced-motion modes. All 69 logical upstream partitions: 9,113/9,113 unique (103 physical partitions; 9,119 executions including six repeated Ring global assertions). Lazy startup/forms/stale-helper probes passed. Actual gallery 63 scenes, 147 model observations, verified read-only taps and no inferred motion, offline and invalid marker readings. No physical printer or live HA tested; hosted CI pending.

Actual rendered examples (simulated HA reports, not device telemetry):
- [Pixma normal](../roadmap-canon-pixma-normal.gif)
- [Pixma compact](../roadmap-canon-pixma-compact.gif)
- [Gxsmall normal](../roadmap-canon-gxsmall-normal.gif)
- [Gxsmall compact](../roadmap-canon-gxsmall-compact.gif)
- [Gxbusiness normal](../roadmap-canon-gxbusiness-normal.gif)
- [Gxbusiness compact](../roadmap-canon-gxbusiness-compact.gif)

