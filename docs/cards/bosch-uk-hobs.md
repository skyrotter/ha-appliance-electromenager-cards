# Bosch connected UK induction and venting hobs

These exact six UK product specifications explicitly report `Home Connect: Yes`; the other 11 checked UK catalogue electric/induction products report No. A horizontal appliance's useful straight-on front view is the orthographic cooking surface, not an angled view of its thickness. All new portraits are straight down with actual round/flex/center-zone layouts, matte or glossy black, and static center vent grille only on products with integrated extraction. The PXX875D67E has its actual metal frame. No pots, flames, glowing physical coils, food contents or extraction RPM are invented. The generic hob now has optional `view: top` (front-on surface) and preserves its previous `view: angled` default and legacy wattage estimates; branded exact Bosch models always use their verified surface geometry.

| `model` | Exact source | H×W×D (mm) | OEM finish | Image |
|---|---|---|---|---|
| `bosch_piv831hb1e` | [PIV831HB1E](https://www.bosch-home.co.uk/en/product/PIV831HB1E) | 51x802x522 | Black | [OEM cooking surface](https://media3.bsh-group.com/Product_Shots/22076109_PIV831HB1E_STP_def.webp) |
| `bosch_pix631hc1e` | [PIX631HC1E](https://www.bosch-home.co.uk/en/product/PIX631HC1E) | 51x592x522 | Black | [OEM cooking surface](https://media3.bsh-group.com/Product_Shots/22076126_PIX631HC1E_STP_def.webp) |
| `bosch_pvq731h26e` | [PVQ731H26E](https://www.bosch-home.co.uk/en/product/PVQ731H26E) | 223x710x522 | Black | [OEM cooking surface](https://media3.bsh-group.com/Product_Shots/22213728_PVQ731H26E_STP_def.webp) |
| `bosch_pvq81ah26e` | [PVQ81AH26E](https://www.bosch-home.co.uk/en/product/PVQ81AH26E) | 223x802x522 | Matt black | [OEM cooking surface](https://media3.bsh-group.com/Product_Shots/28055687_PVQ81AH26E_STP_def.webp) |
| `bosch_pxv831hc1e` | [PXV831HC1E](https://www.bosch-home.co.uk/en/product/PXV831HC1E) | 51x802x522 | Black | [OEM cooking surface](https://media3.bsh-group.com/Product_Shots/21574636_PXV831HC1E_STP_def.webp) |
| `bosch_pxx875d67e` | [PXX875D67E](https://www.bosch-home.co.uk/en/product/PXX875D67E) | 223x816x527 | Black | [OEM cooking surface](https://media3.bsh-group.com/Product_Shots/MCSA03296464_PXX875D67E_U_ElectricHob_Bosch_STP_def.webp) |

```yaml
type: custom:appliance-hob-card
model: bosch_piv831hb1e
entity: switch.hob_power # actual power report, read by the card
# Only map genuine independently supplied current zone data if available:
zone_1: sensor.actual_left_front_level
zone_2: sensor.actual_right_front_level
zone_3: sensor.actual_left_rear_level
zone_4: sensor.actual_right_rear_level
zone_5: sensor.actual_center_level # 5-zone models only
# zone_state_2: sensor.actual_right_front_state # optional explicit actual state takes priority
```

[Home Assistant's Home Connect integration](https://www.home-assistant.io/integrations/home_connect/) exposes model-dependent whole-device power, child lock, remote/local control and alarm settings; it does not document native per-zone power values for these devices. Do not map a remote/local-control permission as a heating report. Power-on, whole appliance watts or an unavailable zone sensor never establish active cooking zones. A symbolic zone outline animates only upon supplied actual valid zone activity, numerical level 0–9, percent 0–100, W/kW or a recognized active/boost report. The number shown retains its reported unit; active-state-only shows ON/P, not a guessed level. Explicit unknown zone-state override masks stale level, unknown/missing displays `—`, and residual outline requires actual reported `hot`/`residual` state. No invented 10 minute residual timer. Unavailable primary stops all zone animation, off suppresses stale active-zone reports while preserving a valid reported residual state. No heating, start, zone or ventilation controls are added. Reduced motion and animations disabled still show actual report statically. No physical HA device was connected.

Actual normal/split card render evidence: [connected kitchen gallery index](bosch-kitchen.md#actual-card-rendering-evidence).
