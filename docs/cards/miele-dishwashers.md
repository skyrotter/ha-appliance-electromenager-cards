# Miele G7000 exact connected dishwasher model choices

Eight manual model choices, independent of other brands. Real OEM front geometry and material numbers, no manufacturer photos bundled. For pre-finished and freestanding appliances, only actual marketed finishes are represented. For fully integrated panel-ready appliances the neutral cabinet is an example of **customer furniture**, not an OEM exposed stainless/black finish. The example cabinet grab on the non-Knock2Open models is furniture-specific, not a supplied handle. Hidden controls and materials are identified but not exposed through a closed door. Actual browser regression passed 9,113 unique baseline checks and 562 model-focused checks in normal and reduced-motion modes; two rendered GIFs contain 48 distinct frames. No live HA or physical units tested.

| Model key | Exact OEM material and true front | Home Assistant compatibility evidence |
|---|---|---|
| `miele_g7410_sc_bw` | [G 7410 SC AutoDos 11870240 Brilliant White](https://media.miele.com/downloads/n-/gb/FS_11870240_GBE_GB-en-GB.pdf); 598×845mm freestanding, pale fascia with black centre display and recessed handle | [G7410 owner report](https://github.com/home-assistant/core/issues/154327), [UK OEM confirms two marketed SC finishes](https://www.miele.co.uk/m/mieles-updated-g-7000-dishwasher-1156.htm). Finish independently OEM verified, exact owner finish not known. |
| `miele_g7410_sc_clst` | [11870250 CleanSteel](https://media.miele.com/downloads/n-/gb/FS_11870250_GBE_GB-en-GB.pdf); same exterior dimensions, stainless door and black straight fascia | Same G7410 owner family; distinct official model finish, not claim of separate live variant testing. |
| `miele_g7196_scvi_sf` | [12496710 G 7196 SCVi SF](https://us.mieleusa.com/MieleMedia/docs/products/specs/pdf/Dishwashers/G7196SCViSF_Miele%20Specification%20Sheet.pdf); 598×855 (min) prefinished Clean Touch Steel, actual PureLine grab | [Owner diagnostic issue #173658](https://github.com/home-assistant/core/issues/173658), exact techType G7196 / matNumber 12496710. |
| `miele_g7596_scvi` | [11388280 G 7596 SCVi](https://us.mieleusa.com/MieleMedia/docs/products/specs/pdf/dishwashers/G7596SCVi_Spec_Final.pdf); 598×855 (min) panel-ready Knock2Open and black hidden controls | [Exact model owner report #171168](https://github.com/home-assistant/core/issues/171168); independent material number not supplied by owner. |
| `miele_g7771_scvi_gala` | [12472510 G 7771 SCVi AD 125 Gala Ed](https://media.miele.com/downloads/r-/be/FS_12472510_BEF_BE-fr-BE.pdf); 598×805 panel-ready standard height, hidden obsidian top panel | [Owner diagnostic #185703](https://github.com/home-assistant/core/issues/185703), exact G7771 / 12472510. |
| `miele_g7695_scvi_xxl` | [11886930 G 7695 SCVi XXL AutoDos K2O](https://media.miele.com/downloads/z-/cs/FS_11886930_CZC_CZ-cs.pdf); 598×845 panel-ready handleless, hidden CleanSteel/obsidian | [Public owner diagnostic attachment #154327](https://github.com/home-assistant/core/issues/154327), G7695 / 11886930. |
| `miele_g7966_scvi_xxl` | [11388300 G 7966 SCVi XXL AutoDos](https://media.miele.com/downloads/n-/us/FS_11388300_USE_US-en-US.pdf); 598×855 (min), panel-ready handleless and hidden M Touch Vi | [Public owner diagnostic #148159](https://github.com/home-assistant/core/issues/148159), G7966 / 11388300. |
| `miele_g7658_scvi_xxl` | [12912190 G 7658 SCVi XXL AutoDos](https://media.miele.com/downloads/e-/de/FS_12912190_DED_DE-de-DE.pdf); 598×845 panel-ready, hidden obsidian control strip | [Public owner diagnostic #167532](https://github.com/home-assistant/core/issues/167532), G7658 / 12912190. |

## Actual entities
Using [official Miele integration](https://www.home-assistant.io/integrations/miele/) with appliances paired through Miele@home. Source pinned at [HA Core 2026.12.0 state enums](https://github.com/home-assistant/core/blob/2026.12.0/homeassistant/components/miele/const.py#L106-L127), [dishwasher phase codes](https://github.com/home-assistant/core/blob/2026.12.0/homeassistant/components/miele/const.py#L257-L268), [sensors](https://github.com/home-assistant/core/blob/2026.12.0/homeassistant/components/miele/sensor.py#L210-L425) and [binary door and failure contacts](https://github.com/home-assistant/core/blob/2026.12.0/homeassistant/components/miele/binary_sensor.py#L71-L147).

```yaml
type: custom:appliance-dishwasher-card
model: miele_g7196_scvi_sf
entity: sensor.example_dishwasher
phase: sensor.example_dishwasher_program_phase
remaining: sensor.example_dishwasher_remaining_time
door: binary_sensor.example_dishwasher_door
miele_failure: binary_sensor.example_dishwasher_failure
```

Map actual enum-class status and optional program phase, duration-class remaining minutes, door-class contact and problem-class failure. Only actual status `in_use` pulses a symbolic separate badge; actual open door or failure stops the pulse. Actual program selection, waiting-to-start, power, paused/interrupted, finished, unknown/unavailable and service never assert an active wash. Phase alone does not start a cycle. No simulated physical spray, door opening, heater, AutoDos level or program/start action. Duration only from actual minute sensor while in use; no fabricated countdown. Actual failure alert is generic and does not identify an unsupported error cause. No generated remote control; manually configured generic extra controls still respect existing behavior. Reduced-motion and explicit animation off remain still.

## Scope boundary
These eight are exact sourced manual choices from a bounded owner-supported G7000 subset, not the complete Miele world catalogue. Legacy fixture `G6865-W` in [official test data](https://github.com/home-assistant/core/blob/2026.12.0/tests/components/miele/fixtures/5_devices.json) has no unredacted material or retail fascia suffix, so is held. G7191 family owner report has no material number or exact fascia identity and is held. Models with different panels/finishes must have separate OEM identity and verified integration route. Owner issue reports prove pairing/reporting, not complete control support; especially #185703 demonstrates that accepted API start is not necessarily delivered.

## Actual card-render evidence

[Four freestanding/prefinished/panel-ready fronts](../roadmap-miele-dishwashers-1.gif) · [Four fully integrated fronts](../roadmap-miele-dishwashers-2.gif). Both captures use synthetic, explicit HA operation/phase, door and failure reports (not connected devices), with normal, split and reduced-motion layouts.
