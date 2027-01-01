# Siemens UK connected built-in coffee machines

The [current Siemens UK built-in coffee catalogue](https://www.siemens-home.bsh-group.com/uk/en/mkt-category/coffee-machine/automated-built-in) lists three exact connected machines. Each is 455 × 594 × 385 mm and the manufacturer independently specifies Home Connect Yes. The three separate front references were visually inspected. They are evidence for the independent native SVG, not included photo assets.

| Style | Factory geometry and finish | Official model and front reference |
|---|---|---|
| `siemens_ct918l1d0` | Black studioLine, dark metallic separator, silver-dark recessed dispensing well, mains water connection (0 L tank) | [OEM product](https://www.siemens-home.bsh-group.com/gb/en/mkt-product/coffee-machine/fully-automatic-coffee-machine/CT918L1D0) · [OEM front](https://media3.bsh-group.com/Product_Shots/5120x/18052328_CT918L1B0_STP_def.webp) |
| `siemens_ct918l1m0` | Matte black studioLine, black separator and dark recess/logo, 2.4 L tank | [OEM product](https://www.siemens-home.bsh-group.com/gb/en/mkt-product/coffee-machine/fully-automatic-coffee-machine/CT918L1M0) · [OEM front](https://media3.bsh-group.com/Product_Shots/5120x/27135674_CT918L1M0_STP_def.webp) |
| `siemens_ct718l1b0` | Black, bright metallic separator and silver-dark recess, Siemens marking without studioLine, 2.4 L tank | [OEM product](https://www.siemens-home.bsh-group.com/uk/en/mkt-product/coffee-machine/automated-built-in/CT718L1B0) · [OEM front](https://media3.bsh-group.com/Product_Shots/5120x/18051948_CT718L1B0_STP_def.webp) |

Existing coffee-maker card with `style` from the table, actual operation-state `entity`, optional native `online`, `program` (active), `progress`, `remaining` and usual power/energy mappings. [HA Home Connect](https://www.home-assistant.io/integrations/home_connect/) exposes these conditionally according to API, device and account. The current cycle animation is external to the hardware art and runs only for explicit operation report. This does not assert that coffee is flowing, a cup is present, the grinder or heater is activated, or water/beans remain. Selected drinks, connectivity, and watts are not running evidence. No remote-start buttons, fake water tank, invented measurements or live hardware indicator. Actual valid progress and time are accepted only during running; stale/offline data cleared. Fixed factory finishes ignore unrelated NEFF trim configuration. Existing NEFF and generic models are unchanged.

This is the current UK **built-in subcategory only**, not the full UK countertop or historical/global Siemens range. Countertop models await individual source and entity reconciliation.

Actual browser testing uses simulated Home Assistant reports, not a paired physical unit. The official CT918L1D0 product page itself links the B0-named shared manufacturer front asset above; this is not a guess based on its filename.

## Actual built-card demonstrations

[Normal state gallery](../roadmap-siemens-coffee-normal.gif) · [Compact state gallery](../roadmap-siemens-coffee-compact.gif) · [Continuous cycle indicator sampled at 25 fps](../roadmap-siemens-coffee-motion.gif). The first two galleries step through separately reported states, including offline and reduced motion. The last shows the actual runtime symbolic activity cue, sampled at uniform 40 ms animation times, not physical dispensing. The power in these simulated scenes is illustrative, not normal consumption evidence.
