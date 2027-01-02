# Printer card: exact Brother, Epson, Canon and HP fronts

All four ranges use the existing `appliance-printer-card`. There are 59 native models and seven unchanged legacy options (66 choices total). The [nine Brother colour LED multifunction printers](brother-led-mfp.md), [three Brother HL mono printers](brother-hl-mono.md), [six Brother HL colour printers](brother-hl-colour.md) and [eleven additional IPP fronts](office-printer-ipp-fronts.md) require explicit sensor mappings. The guides below cover the original 30 native models.

| Manufacturer | Original native models | Individual model and source guide |
|---|---:|---|
| Brother | 8 | [Brother office laser models](brother-office-verified-fronts.md) |
| Epson | 8 | [Epson EcoTank](epson-office-verified-fronts.md) |
| Canon | 7 | [Canon PIXMA and MAXIFY](canon-office-verified-fronts.md) |
| HP | 7 | [HP OfficeJet and LaserJet](hp-office-printer-verified-fronts.md) |

Every original front and documented hardware finish is preserved, including genuine white/charcoal cabinet variants. The four original brand guides and state demonstrations remain available. The legacy drawing and existing photo variants are unchanged.

![Actual printer state demonstration](../printer-category-native-states.gif)

## Actual entities and behavior

The verified office models share a read-only reported-state renderer. Map the actual Home Assistant IPP or Brother printer-status sensor; more detailed manual status inputs are accepted only when they report the state. Actual printing/scanning drives the detached status cue, not an invented printer LED, paper movement or physical progress. Warm-up, paused/unknown/unavailable, stopped and genuine reported faults do not create inferred print jobs. Verified Brother HL-L2400DW/2865DW and HP LaserJet 4002 single-function models reject impossible scanning reports. Reduced motion and disabled animations stop the symbolic cue.

- Individual ink, tri-colour cartridge or toner percentages are actual measurements, never inferred from consumable capacity, page counts or watts. Mono models have only black. Missing/wrong-unit/out-of-range or wrong supply marker data is unknown; duplicate entity mappings are not counted as independent channels. Waste, maintenance, drum, fuser, transfer and mismatched ink/toner markers are excluded.
- Page counts require non-negative integer measured values (pages or unitless counter), and watts/kW must be genuine measurements. Power readings do not imply a job, on/off state, or readiness.
- Recognized actual status-message and IPP fault reasons drive fault status. No arbitrary power switches, control actions, remote jobs or physical hardware commands are added or automatically selected. Manual model and entity mapping still available; the picker respects genuine printer-specific integration and marker mappings, not unrelated registry devices.
- Source-backed fronts and the actual built component were tested with mock Home Assistant states; physical hardware was not tested. Coverage and integration constraints are in the manufacturer guides.

## Category release

Combines the verified printer-card-only #1190 Brother, #1195 Epson, #1201 Canon and #1205 HP candidates. Preserve the separate branch history and do not merge duplicate implementations. Reconcile any already-merged work and rerun integrated tests before release. This candidate has no unrelated 3D-printer category changes.
