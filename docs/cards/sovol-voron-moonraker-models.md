# Sovol and Voron Design 3D printers (Moonraker)

Nine manually selectable original front elevations of six Sovol configurations and three clearly labelled Voron reference builds, using the existing [3D printer card](printer-3d.md). The mechanical parts remain static. Reported print state and percentage have an animated telemetry cue, not fabricated nozzle, gantry or print movement.

<p align="center"><img src="../sovol-moonraker-states.gif" width="900" alt="Actual Sovol SV06 ACE, SV08 and SV08 Max built cards showing reported print states and measurements"></p>
<p align="center"><img src="../voron-moonraker-states.gif" width="900" alt="Actual Voron reference builds showing measured print progress and different reported states"></p>

## Model selection

Sovol finishes and fronts follow official product photos; black/Cyan ACE, silver/blue SV08 chassis and OEM optional panels. For the open-frame variants, a back wall is not implied. No spool or accessory state is shown. Illustrations are representative, not engineering CAD. Exact product dimensions below are listed only where published.

| Model or configuration | Model key | Finish | OEM evidence |
|---|---|---|---|
| SV06 ACE | `sovol_sv06_ace_svg` | Black/cyan open frame | [Sovol model photos](https://www.sovol.tech/products/sovol-new-sv06ace-plus-larger-klipper-fdm-3d-printer), [official Klipper/Moonraker source](https://github.com/Sovol3d/SV06-ACE) |
| SV06 Plus ACE | `sovol_sv06_plus_ace_svg` | Black/cyan open frame | [Sovol product photos](https://sovol.tech/products/sovol-new-sv06plusace-plus-larger-klipper-fdm-3d-printer), [official firmware including Moonraker configurations](https://github.com/Sovol3d/SV06-ACE-PLUS) |
| SV08 | `sovol_sv08_svg` | Silver/blue open frame, 550 × 537 × 575 mm | [Sovol specification and photos](https://www.sovol3d.com/products/sovol-sv08-3d-printer), [Moonraker source](https://github.com/Sovol3d/SV08) |
| SV08, fitted OEM glass enclosure | `sovol_sv08_enclosed_svg` | Silver/blue, glass | [Official glass enclosure](https://www.sovol3d.com/products/sv08-transparent-plexiglass-open-enclosure) |
| SV08 Max | `sovol_sv08_max_svg` | Silver/blue open frame, 700 × 710 × 750 mm excluding spool holder | [Sovol specifications and product photos](https://www.sovol3d.com/products/sovol-sv08-max-3d-printer), [Moonraker source](https://github.com/Sovol3d/SV08MAX) |
| SV08 Max, fitted enclosure | `sovol_sv08_max_enclosed_svg` | Silver/blue, fitted panels | [OEM enclosure selection and imagery](https://www.sovol3d.com/products/sovol-sv08-max-3d-printer) |

The two SV08 enclosure selections are static fitted-configuration appearances, not runtime door positions. Optional upgraded touchscreen and spool holder positions can differ.

## Voron Design DIY reference configurations

A Voron is an open project, not a single OEM SKU or factory colour. These representative black-frame/red-printed-parts builds follow the linked official manuals/CAD and project configurator. Builders choose their frame, toolhead, panels, accents and display; dimensions and colours of individual kits can differ. The view is manually selected, never assumed from a discovered Moonraker device.

| Project configuration | Model key | Geometric reference |
|---|---|---|
| Voron 0.2r1 120 mm reference | `voron_zero_02r1_svg` | [Project model and manual](https://vorondesign.com/voron0.2), [official V0.2r1 release](https://github.com/VoronDesign/Voron-0) |
| Voron 2.4r2 250 mm reference | `voron_24r2_250_svg` | [Configurator](https://vorondesign.com/voron2.4), [official assembly manual and CAD](https://github.com/VoronDesign/Voron-2/tree/Voron2.4) |
| Voron Trident 250 mm reference | `voron_trident_250_svg` | [Configurator](https://vorondesign.com/voron_trident), [official manual and CAD](https://github.com/VoronDesign/Voron-Trident) |

Voron Design explicitly documents stock Klipper and recommends Mainsail or Fluidd in its [software guide](https://docs.vorondesign.com/build/software/). The 2.4 has a flying gantry while Trident has fixed gantry and a Z-moving bed, as documented in the [hardware guide](https://docs.vorondesign.com/hardware.html). Their depiction is a fixed illustrative geometry, not actual positions.

Legacy SV06/SV06 Plus, separately modified Marlin units, SV07, Zero, M1D, other Voron sizes, aftermarket enclosures and arbitrary custom kit colours are not included in this bounded batch. The presence of Klipper by itself does not demonstrate that a particular installed firmware exposes local Moonraker to HA. No firmware modification is needed or suggested by the card.

## Strict read-only mapping

Use the [Moonraker community integration](https://github.com/marcolivierarsenault/moonraker-home-assistant) where installed printer firmware exposes its supported local API. The actual HA [sensor code](https://github.com/marcolivierarsenault/moonraker-home-assistant/blob/main/custom_components/moonraker/sensor.py) reads the print job state, progress percentage and measured extruder/bed temperatures. [Enum definitions](https://github.com/marcolivierarsenault/moonraker-home-assistant/blob/main/custom_components/moonraker/const.py) distinguish print state from firmware readiness. No actual hardware was connected during development.

```yaml
type: custom:appliance-printer-3d-card
model: sovol_sv08_svg
entity: sensor.sovol_print_state
progress: sensor.sovol_print_progress
temperature: sensor.sovol_extruder_temperature
bed_temperature: sensor.sovol_bed_temperature
```

Choose a single registered Moonraker device to auto-fill unambiguous sensor keys (`print_state`, `progress`, `heater_temperature`, `bed_temperature`), or explicitly map the correct native sensor IDs. Manual choices override auto-fill. Do not use the separate firmware state (`printer.info.state`), plug state, target temperature or estimated progress as the primary signal.

| Reported job state | Card state |
|---|---|
| `standby` | Standby; stale percentage hidden |
| `printing` | Printing; actual valid percentage transitions and status pulse |
| `paused` | Paused; valid separately reported percentage |
| `complete` | Finished; no invented 100% |
| `cancelled` | Stopped; valid separately reported percentage |
| `error` | Failed; valid separately reported percentage |
| Other/malformed | Unknown |
| Missing / `unavailable` | Unavailable |

A progress sensor must genuinely report 0–100 with percent units; invalid values display a dash. Measured nozzle/bed temperatures accept Celsius or Fahrenheit (normalized to Celsius) and remain independently visible if available, even when the job state is unavailable. The stylized progress screen does not indicate real hardware display power or UI. Reduced motion and animation-disabled configuration suppress transitions/animation.

No actual toolhead, gantry, build plate, part, accessory, filament, door, chamber light, radiator, fan, readiness, heater status, power, elapsed time or remote machine action is inferred. Start, pause, cancel, resume, switching, G-code and heat controls are not offered by these specific read-only selections. Legacy 3D printer modes retain their existing behavior.
