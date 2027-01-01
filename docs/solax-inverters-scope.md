# SolaX individual inverter fronts

Original white OEM front artwork for manual model selection, verified against the native Home Assistant [SolaX Power integration](https://www.home-assistant.io/integrations/solax/) and its pinned [solax 3.2.4](https://pypi.org/project/solax/3.2.4/) decoder/fixture package in HA 2026.12.4. Only the exact generation and power ratings below have suitable fixture and OEM evidence. The decoder identifies a family/protocol, not the complete hardware suffix, so choose the matching physical cabinet yourself. Model choices are not proof of installation, hardware revision or firmware compatibility. Original vector artwork, no OEM photos embedded.

| Model key | OEM model and rating | Front W×H mm | Exact rating / decoder fixture |
|---|---|---:|---|
| solax_x1_hybrid_g3_3_0t | X1-HYBRID-3.0T G3 (C/E share exterior) | 476×464 | X1_HYBRID_G3_2X_MPPT_RESPONSE |
| solax_x1_hybrid_g4_3_7d | X1-HYBRID-3.7-D G4 | 482×417 | X1_HYBRID_G4_V_3_018_RESPONSE (3.68kW OEM rating) |
| solax_x1_hybrid_g4_5_0d | X1-HYBRID-5.0-D G4 | 482×417 | X1_HYBRID_G4_RESPONSE |
| solax_x3_hybrid_g3_8_0t | X3-HYBRID-8.0T G3 (matching 457×654mm cabinet) | 457×654 | X3_HYBRID_G3_2X_MPPT_RESPONSE, V34 |
| solax_x3_hybrid_g4_10_0d | X3-HYBRID-10.0-D G4 | 503×503 | X3_HYBRID_G4_RESPONSE |
| solax_x1_boost_g3_3_0 | X1-3.0-T-D(L)/N(L), Boost G3 | 341.5×430 | X1_BOOST_RESPONSE_V3 |
| solax_x1_boost_g3_3_6 | X1-3.6-T-D(L)/N(L), Boost G3 | 341.5×430 | X1_BOOST_RESPONSE_OVERFLOWN (3.68kW OEM rating) |
| solax_x1_boost_g3_5_0 | X1-5.0-T-D(L)/N(L), Boost G3 | 341.5×430 | X1_BOOST_RESPONSE |
| solax_x1_boost_g4_3k | X1-BOOST-3K-G4 | 404×274 | X1_BOOST_RESPONSE_G4_V3 |

Each option only represents the pictured physical series/rating; C/E or D(L)/N(L) variants share the verified front, not separate unverified internal port/dongle details. X3 G3 older literature describes different casing dimensions; use the model option only for the matching newer portrait shown in the OEM sheet. Other hardware revisions, suffixes, ratings and newer generations remain held unless exact protocol and artwork evidence is available.

## Map native measured entities manually

| Model family | AC field | PV fields | Native run mode field |
|---|---|---|---|
| X1 Hybrid G3 / G4, X3 Hybrid G3 | AC Power | PV1 Power, PV2 Power | Not exposed in these native decoder profiles |
| X1 Boost G3 / G4 | AC Output Power | PV1 Power, PV2 Power | Not exposed in these native decoder profiles |
| X3 Hybrid G4 | Grid 1 Power, Grid 2 Power, Grid 3 Power (individual inverter phase readings, not meter or external grid balance) | PV1 Power, PV2 Power | Run mode text |

X3 G4 intentionally has **separate AC phase tiles**, never an inferred total. The native integration's separately named `Grid Power` is not individual AC and must never be mapped as a phase. PV1 and PV2 readings remain separate; neither can create an AC reading. Use the actual inverter's entities, not site measurements. Wrong units (W/kW/MW only), non-sensor entities, incompatible device classes, malformed/unavailable values, negative PV or negative unsigned Boost AC stay missing. Real signed hybrid power remains as reported; sign does not imply grid import/export or battery direction.

The physical display, panel LEDs and controls remain neutral, with an abstract AC glyph below the device. Its only animation is a pulse when a mapped nonzero AC measurement is present (X3 G4 with an explicit status must also be in Normal; otherwise it stays still). If a profile has no native status, the badge stays unknown rather than claiming the inverter is running. Explicit native recognized X3 G4 run modes are shown verbatim. Fault, Checking, EPS Mode, Waiting, Updating, Idle etc. cannot imply AC activity. No physical commands or control logic is added, no live hardware tested. Reduced motion and card animations toggle stop animation.

```yaml
type: custom:appliance-solar-house-card
model: solax_x1_hybrid_g4_5_0d
entity_inverter_ac_power: sensor.my_solax_ac_power
entity_inverter_pv1_power: sensor.my_solax_pv1_power
entity_inverter_pv2_power: sensor.my_solax_pv2_power
```

```yaml
type: custom:appliance-solar-house-card
model: solax_x3_hybrid_g4_10_0d
entity_inverter_ac_l1: sensor.my_solax_grid_1_power
entity_inverter_ac_l2: sensor.my_solax_grid_2_power
entity_inverter_ac_l3: sensor.my_solax_grid_3_power
entity_inverter_pv1_power: sensor.my_solax_pv1_power
entity_inverter_pv2_power: sensor.my_solax_pv2_power
entity_inverter_status: sensor.my_solax_run_mode_text
```

Use your own actual entity IDs; no PV input is shown until mapped. Unknown status with measured AC is deliberate for profiles lacking run mode. If native auto-detection identifies multiple incompatible decoders, confirm the exact decoder variant (HA 2026.7 issue [#175394](https://github.com/home-assistant/core/issues/175394) describes incorrect decoded measurements).

## Triple Power battery scope

OEM [battery compatibility](https://kb.solaxpower.com/solution/detail/8af1ce789f67f13d01a0cca7df4037b9) lists many possible T30/T58/other battery configurations and parallel boxes. Native SolaX decoder exposes aggregate inverter-connected battery power/SoC; it does not identify exact per-module T-BAT model/finish/installation scope. Standalone Triple Power cards are held until exact per-unit telemetry is evidenced; no aggregate is assigned to a physical battery module.

## OEM source references

- [X1-Hybrid G3 manufacturer datasheet](https://es.solaxpower.com/uploads/file/x1-hybrid-g3-datasheet-en.pdf).
- [X1-Hybrid G4 UK](https://uk.solaxpower.com/products/x1-hybrid-g4.html), [front product artwork](https://uk.solaxpower.com/uploadfile/4/202507/bcf8461737.webp).
- [X3-Hybrid G3 manufacturer-authored datasheet (archived mirror)](https://cdn.enfsolar.com/z/pp/obu60d5f87a840af/32.-SOLAX-X3-HYBRID.pdf), [X3-Hybrid G4 datasheet](https://www.solaxpower.com/uploads/file/solax-x3-hybrid-g4-datasheet-en.pdf).
- [X1-Boost G3 manufacturer datasheet](https://hu.solaxpower.com/uploads/file/x1-boost-g3-datasheet-en.pdf), [X1-Boost G4 UK](https://uk.solaxpower.com/products/x1-boost-g4.html), [front product artwork](https://uk.solaxpower.com/uploadfile/4/202505/941872ee6a.png).

Actual browser state galleries: [X1 Hybrid group normal](roadmap-solax-01-normal.gif), [compact](roadmap-solax-01-split.gif); [X3/Boost group normal](roadmap-solax-02-normal.gif), [compact](roadmap-solax-02-split.gif); [Boost group normal](roadmap-solax-03-normal.gif), [compact](roadmap-solax-03-split.gif). [25fps AC pulse](roadmap-solax-motion.gif).
