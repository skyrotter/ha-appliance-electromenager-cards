# 3D printer

An open-frame, bed-slinger style printer (Bambu Lab A1, Prusa MK, Ender…). The print head sweeps left and right, the gantry rises layer by layer and the part grows with `progress`. The spool turns while printing. While heating, the nozzle glows and heat rises from the bed. The display shows the progress, the nozzle temperature, PAUSE, DONE or ERROR.

- **With a printer integration** (Bambu Lab, OctoPrint, Moonraker/Klipper, PrusaLink…): use its status entity as `entity`. States such as `prepare`, `running`, `pause`, `finish`, `failed`, `idle`, `offline` or `Printing` are recognised. Add `progress`, `remaining`, nozzle and bed temperatures and the job name (`program`).
- **With a smart plug only**: above `threshold` (40 W) = Printing. The part then grows in a loop, since the real progress is unknown.
- **Multi-nozzle printers** (e.g. Snapmaker U1): list one sensor per nozzle in `nozzle_temperatures`; the card shows one chip per nozzle (T0, T1, T2, T3) instead of the single nozzle chip, and the display uses the hottest one. `temperature` is still used for single-nozzle printers.
- Set `filament_color` to match your spool (default orange).
- **Printer photo** (`model`, "Printer" in the visual editor): `neptune4pro` (Elegoo Neptune 4 Pro), `kobrax` (Anycubic Kobra X) or `a1` (Bambu Lab A1) shows a photo of that printer instead of the drawing, with the same states: the nozzle glows (red while heating, yellow while printing), heat rises from the bed, the part grows on the bed with `progress` and a bright dot sweeps its top layer, the screen goes dark when off and flashes red on error. Leave empty for the drawing.
![Bambu Lab X1 Carbon and H2D, photo and SVG versions](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/printer-3d-bambu-x1c-h2d.gif)

- **Prusa MK4 / MK4S and Prusa i3 MK3 / MK3S+** (`model: mk4` / `mk3`, photo): same layers as the A1 photo (nozzle glow, heat rising from the bed, the part growing with `progress`, a sweeping light, the screen going dark when off and red on error) and a progress bar on the printer screen, which also shows an hourglass on `busy` and a yellow warning triangle on `attention`. Works with PrusaLink (`entity` = the printer status sensor).
- **Bambu Lab X1 Carbon and H2D** (`model: x1c` / `h2d`, photo; `x1c_svg` / `h2d_svg`, drawing): the photo versions have the same layers as the A1 (nozzle glow, heat rising from the bed, the part growing with `progress`, a sweeping light on its top, chamber light beam, progress bar on the touchscreen). The drawn versions show the closed chamber with the AMS on top: the active spool (colour of `filament_color`) scrolls while printing, the gantry rises with the part, the chamber light turns on and the touchscreen shows the progress.
- **Bambu Lab A1 photo** extras: the toolhead ring spins while printing and glows by state (yellow, orange heating, green done, red error), the hotend block glows while heating, the screen shows a progress bar, and the toolhead light casts a beam on the bed. Set `light` to your light entity (e.g. `light.a1_chamber_light`); without it the light is on while heating and printing.

![Bambu Lab A1 card: off, heating, printing, done](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/printer-3d-a1.gif)

- If you set `switch:`, cutting power while printing or paused needs a second click.

```yaml
type: custom:appliance-printer-3d-card
entity: sensor.a1_print_status
progress: sensor.a1_print_progress
remaining: sensor.a1_remaining_time
temperature: sensor.a1_nozzle_temperature
bed_temperature: sensor.a1_bed_temperature
program: sensor.a1_task_name
power: sensor.printer_plug_power
filament_color: "#ff8a1f"
model: a1                   # optional: a1 / x1c / h2d / p1s / mk4 / mk3 / neptune4pro / kobrax (photo), x1c_svg / h2d_svg / k2pro_svg (drawing), other Bambu Lab, Prusa, Elegoo, Anycubic and Creality printers: see below
light: light.a1_chamber_light  # optional: toolhead light (A1 photo)
```

Multi-nozzle printer:

```yaml
type: custom:appliance-printer-3d-card
entity: sensor.u1_print_status
nozzle_temperatures:
  - sensor.u1_nozzle_0_temperature
  - sensor.u1_nozzle_1_temperature
  - sensor.u1_nozzle_2_temperature
  - sensor.u1_nozzle_3_temperature
```


## Bambu Lab P1S, layers, AMS spools and camera

`model: p1s` shows a photo of the Bambu Lab P1S with its AMS on top. The head sweeps at the top of the chamber while the bed goes down with `progress`, the chamber light follows `light`, and the four spools take the colours of your AMS.

![Bambu Lab P1S: ready, heating, printing, finished](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/1081-bambu-p1s.gif)

These options work with **every model**:

| Option | What it does |
|---|---|
| `current_layer`, `total_layers` | layer tile, e.g. `45/210` (`total_layers` is optional) |
| `ams` | list of AMS tray sensors: one chip per spool with its colour, material and % left. The active spool is outlined, and gives its colour to the printed part unless `filament_color` is set |
| `camera` | button that opens the camera |

With the Bambu Lab integration (ha-bambulab), the colour, the material, the empty state and the active spool are read from the attributes of each tray sensor. The sensor names follow the language of Home Assistant, e.g. `sensor.ams_emplacement_1` to `4` in French. **Unknown** is shown instead of the % for spools without a Bambu tag, whose remaining filament is not measured.

```yaml
type: custom:appliance-printer-3d-card
name: Bambu Lab P1S
model: p1s
entity: sensor.p1s_print_status
progress: sensor.p1s_print_progress
remaining: sensor.p1s_remaining_time
current_layer: sensor.p1s_current_layer
total_layers: sensor.p1s_total_layer_count
temperature: sensor.p1s_nozzle_temperature
bed_temperature: sensor.p1s_bed_temperature
light: light.p1s_chamber_light
camera: camera.p1s_camera
ams:
  - sensor.p1s_ams_1_tray_1
  - sensor.p1s_ams_1_tray_2
  - sensor.p1s_ams_1_tray_3
  - sensor.p1s_ams_1_tray_4
```

## Other Bambu Lab printers

Fifteen more drawings, seen from the front to the proportions of the real ones, with their AMS. They follow the [Bambu Lab integration](https://github.com/greghesp/ha-bambulab) (ha-bambulab). Four of them are front views of models the card already has: X1 Carbon, P1S, A1 and H2D. The older drawings keep their names (`x1c_svg`, `p1s_svg`, `a1_svg`, `h2d_svg`...) and do not change. On the enclosed printers the bed goes down as the part grows. On the A1 mini, the A1 and the A2L the arm goes up.

![Bambu Lab range, printing](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/bambu-range.webp)

| Printer | `model` | AMS drawn when `ams` is set |
|---|---|---|
| P1P, P1S | `p1p_svg`, `p1s_front_svg` | AMS |
| P2S | `p2s_svg` | AMS 2 Pro |
| P3C | `p3c_svg` | AMS 3P (7 spools) |
| X1 Carbon, X1E | `x1c_front_svg`, `x1e_svg` | AMS |
| X2D | `x2d_svg` | AMS 2 Pro |
| H2S, H2C, H2D | `h2s_svg`, `h2c_svg`, `h2d_front_svg` | AMS 2 Pro |
| H2D Pro | `h2dpro_svg` | AMS 2 Pro and AMS HT (the fifth spool) |
| H3C | `h3c_svg` | AMS 3H (9 spools) |
| A1 mini, A1, A2L | `a1mini_svg`, `a1_front_svg`, `a2l_svg` | AMS lite |

`ams_model` chooses another unit: `ams`, `ams2pro`, `ams2pro_ht`, `ams_ht`, `ams_lite`, `ams3p`, `ams3h`, or `none` for the printer alone.

These options work with **every model**. A printer without a place for one of them shows a small round mark in a corner instead.

| Option | Entity of the integration | In the drawing |
|---|---|---|
| `light`, `bed_light` | chamber light, heatbed light | the chamber, the bar below the bed (H models) |
| `door`, `top_cover` | door, top cover | the door swings open, the cover lifts (H2 models) |
| `fans` | part, auxiliary, chamber and heatbreak fans | each fan that runs blows air at its own place |
| `stage` | current stage | what the printer is doing: levelling, scanning, homing, cleaning the nozzle... or why it paused |
| `filament_status` | filament change status | loading, unloading or changing filament |
| `print_error`, `hms` | print error, HMS errors | red or orange mark |
| `online` | online | dark, with a crossed-out signal |
| `ams_humidity` | humidity index or humidity | a drop on the AMS that fills up, green to red. It is an addition: the real units have no such light |
| `ams_drying` | drying | the inside of the AMS glows and warm air rises |
| `ams_temperature`, `ams_drying_time` | AMS temperature, drying time left | tile only |

```yaml
type: custom:appliance-printer-3d-card
name: Bambu Lab P2S
model: p2s_svg
entity: sensor.p2s_print_status
progress: sensor.p2s_print_progress
remaining: sensor.p2s_remaining_time
stage: sensor.p2s_current_stage
light: light.p2s_chamber_light
door: binary_sensor.p2s_door
hms: binary_sensor.p2s_hms_errors
fans:
  - fan.p2s_part_cooling_fan
  - fan.p2s_auxiliary_fan
  - fan.p2s_chamber_fan
ams_humidity: sensor.p2s_ams_1_humidity_index
ams_drying: binary_sensor.p2s_ams_1_drying
ams:
  - sensor.p2s_ams_1_tray_1
  - sensor.p2s_ams_1_tray_2
  - sensor.p2s_ams_1_tray_3
  - sensor.p2s_ams_1_tray_4
```

The entity names above are examples: yours follow the name of your printer and the language of Home Assistant.

### Bambu Lab: what each state looks like

![Bambu Lab P2S: ready, heating, printing, paused, finished, failed, door open and drying, off](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/bambu-states.webp)

| State | Drawing |
|---|---|
| `idle` | READY in blue on the screen, nothing on the bed |
| `prepare`, `init` | Orange: HEAT on the screen, the nozzle glows red, heat rises from the bed |
| `running`, `slicing` | Cyan: progress on the screen, the head moves, the nozzle glows, the part grows |
| `pause` | Amber: PAUSE on the screen, everything stops where it is |
| `finish` | Green: DONE on the screen, whole part, head out of the way |
| `failed` | Red: ERROR on the screen, the part has come loose, the chamber turns red on the enclosed printers |
| `offline` | Dark, screen off, crossed-out signal |
| `off` | Dark, screen off |
| `unknown` | Grey and faded, with a question mark |
| `unavailable` | Grey and faded, with a crossed-out signal |

States on the same line look the same. The printer never changes its size or place. The card keeps its height too, except for the line of text that an alert adds under the name (door open, print error, damp spools).

On the P3C and H3C the tool of the active spool leaves its rack and sits in the head.

Some details are estimates: how deep the chamber of the H2S, H2C and X2D is, the sizes of the P3C, H3C and their AMS (measured on photos), and which spool belongs to which tool.

## Prusa printers, drawn

Seen from the front, to the proportions of the real ones. The photo models `mk4` and `mk3` are still there.

![Prusa range, printing](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/prusa-range.webp)

| Printer | `model` |
|---|---|
| MK4S, MK3.9S, MK3.9 | `mk4s_svg`, `mk39s_svg`, `mk39_svg` |
| MK3.5S | `mk35s_svg` |
| MINI+ | `mini_svg` |
| CORE One, CORE One+ (Gen 2), CORE One L+ | `coreone_svg`, `coreoneplus_svg`, `coreonelplus_svg` |
| CORE One+ (Gen 2) with INDX, eight or four tools | `coreoneplus_indx_svg`, `coreoneplus_indx4_svg` (`ams` with one to eight entries sets the number of tools) |
| CORE One L+ with INDX, eight or four tools | `coreonelplus_indx_svg`, `coreonelplus_indx4_svg` (same) |
| XL with one, two or five toolheads | `xl_svg`, `xl2_svg`, `xl5_svg` (`ams` with one to five entries sets the number of tools) |
| XL+ with one, two or five toolheads | `xlplus_svg`, `xlplus2_svg`, `xlplus5_svg` (same) |

They follow [PrusaLink](https://www.home-assistant.io/integrations/prusalink/), which is part of Home Assistant, and the [Prusa Connect integration](https://github.com/prusa3d/prusa-connect-homeassistant) by Prusa, a custom repository in HACS for on-premise Prusa Connect. Both report the same nine states:

![Prusa CORE One: idle, ready, busy, printing, paused, finished, stopped, error, attention](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/prusa-states.webp)

| State | Screen | Printer | Light bar of the CORE One models |
|---|---|---|---|
| `idle` | IDLE and the menu | empty bed | off |
| `ready` | READY with a tick, green | empty bed | off |
| `busy` | BUSY with an hourglass, pale blue | the head moves, nothing is printed | off |
| `printing` | progress, cyan | the head moves, the nozzle glows, the part grows | blue |
| `paused` | PAUSE, amber | everything stops where it is | yellow, pulsing |
| `finished` | DONE, green | whole part, head at the side | green |
| `stopped` | STOP, white | unfinished part, head at the side | off |
| `error` | ERROR on the red screen | the part has come loose | red, fast |
| `attention` | CHECK with a yellow triangle | unfinished part, head at the side | yellow, pulsing |

The colours of the light bar are those of the printer's own firmware.

| Option | Entity | In the drawing |
|---|---|---|
| `temperature`, `bed_temperature` | nozzle and bed temperature | the nozzle glows above 50 °C, the bed above 40 °C |
| `fans` | hotend fan, print fan (RPM) | air at the head, tiles in RPM |
| `online` | Prusa Connect: connected | dark, with a crossed-out signal |
| `stage` | Prusa Connect: MMU command in progress | a mark in a corner, the command in the status line |
| `ams` | Prusa Connect: material of each tool or MMU slot, in order | the spools of the XL and of the INDX versions, the tubes of the MMU3; `---` is an empty slot |
| `ams_active` | Prusa Connect: active sensor of each tool or slot, in the same order | XL and INDX: the tool leaves its dock and hangs on the head. MMU3: the selector stands above the slot |
| `ams_model` | none | `mmu3` draws the MMU3 on an MK model; it is also drawn when `ams` lists more than one slot. `none` leaves it out |

Prusa printers do not report the colour of a spool. `filament_color` takes one colour, or a list with one colour for each entry of `ams`. Without a list the spools are grey.

The CORE One is sold in black with orange only; the oak Signature edition is not drawn, because no straight front photo of it was found. The XL with two toolheads has both spools on the left, as on the photo of the maker. With three or four toolheads the XL and XL+ keep the spacing of the five toolhead version, because no photo of those was found. Which spool feeds which tool is a choice of the drawing.

```yaml
type: custom:appliance-printer-3d-card
name: Prusa XL
model: xl5_svg
entity: sensor.workshop_xl_state
progress: sensor.workshop_xl_progress
bed_temperature: sensor.workshop_xl_bed_temperature
filament_color: "#fa6831, #2f7fd6, #33a852, #e8e8e4, #8a3fb8"
ams:
  - sensor.workshop_xl_tool_1_material
  - sensor.workshop_xl_tool_2_material
  - sensor.workshop_xl_tool_3_material
  - sensor.workshop_xl_tool_4_material
  - sensor.workshop_xl_tool_5_material
ams_active:
  - binary_sensor.workshop_xl_tool_1_active
  - binary_sensor.workshop_xl_tool_2_active
  - binary_sensor.workshop_xl_tool_3_active
  - binary_sensor.workshop_xl_tool_4_active
  - binary_sensor.workshop_xl_tool_5_active
```

The entity names above are examples: pick yours in the visual editor.

## Elegoo printers, drawn

Seen from the front, to the proportions of the real ones. `neptune4pro` is still the photo of that printer; its drawing is `neptune4pro_svg`.

![Elegoo Centauri Carbon and Centauri Carbon 2, with one spool and with CANVAS](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/elegoo-range.webp)

| Printer | `model` |
|---|---|
| Centauri Carbon | `centauricarbon_svg` |
| Centauri Carbon with CANVAS | `centauricarbon_canvas_svg` |
| Centauri Carbon 2 | `centauricarbon2_svg` |
| Centauri Carbon 2 Combo (CANVAS and hood) | `centauricarbon2_combo_svg` |
| Neptune 4 | `neptune4_svg` |
| Neptune 4 Pro | `neptune4pro_svg` |
| Neptune 4 Plus | `neptune4plus_svg` |
| Mars 5, Mars 5 Ultra, Saturn 4, Saturn 4 Ultra, Saturn 4 Ultra 16K and seven other resin printers | see [below](#resin-printers-mars-saturn-and-jupiter) |

The card keeps its height in every state. While a print waits, the progress bar stays at its value in a calm colour.

### Centauri Carbon and Centauri Carbon 2

They follow the [Elegoo printers integration](https://github.com/danielcherubini/elegoo-homeassistant), a custom repository in HACS. It has two sensors, print status and current status. Set one as `entity` and the other as `stage`, in any order: the one that says more is shown. With print status alone the card works too.

![Elegoo Centauri Carbon 2: idle, homing, leveling, printing, pausing, paused, resonance testing, filament unloading, unload fault, stopped, complete, error](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/elegoo-states.webp)

| Print status | Screen | Drawing |
|---|---|---|
| `idle` | READY | empty bed, dark chamber |
| `printing`, `print_started` | progress | the head moves, the nozzle glows, the part grows |
| `homing_completed`, `auto_leveling_completed`, `preheating_completed`, `resonance_testing_completed` | progress | the same: the printer keeps one of these for the rest of the print |
| `preheating` | HEAT | hot nozzle, warm bed |
| `homing`, `leveling`, `printers_checking`, `file_checking` | HOME, LEVEL, CHECK, FILE | a mark for each; the bed is probed, the head travels or waits |
| `loading`, `auto_feeding`, `filament_unloading` | LOAD, UNLOAD | filament goes in or out at the head |
| `resonance_testing` | SHAKE | the head shakes |
| `pausing`, `paused`, `resuming` | PAUSE, RESUME | marks for the two passages, the print waits |
| `stopping`, `stopped`, `complete`, `error` | STOP, DONE, ERROR | unfinished part, finished part, loose part and red screen |
| `recovery`, `printing_recovery` | RESUME | a circular arrow |
| `filament_unload_paused`, `filament_unload_abnormal` | UNLOAD, JAM | paused; or a fault, in red |
| `dropping`, `lifting` | progress | resin printers: see [below](#resin-printers-mars-saturn-and-jupiter) |
| `unrecognized` | progress or ? | printing when there is progress, else a question mark |

| Current status | Screen | Drawing |
|---|---|---|
| `idle`, `printing`, `homing`, `leveling`, `stopping`, `stopped`, `recovery` | as above | as above |
| `file_transferring` | FILE | a sheet with an arrow |
| `loading_unloading` | SWAP | two arrows |
| `input_shaping`, `pid_tuning`, `devices_testing` | SHAKE, PID, CHECK | the head shakes; nozzle and bed heat in turns; a tick |
| `exposure_testing` | UV | light under the head |

The status line uses the words of the integration, in your language. When one sensor says complete or stopped and the other says printing with progress between 1 and 99 %, the card shows a print. These rules are used only for an Elegoo model or an entity of this integration.

| Option | Entity | In the drawing |
|---|---|---|
| `temperature`, `bed_temperature` | nozzle and bed temperature | the nozzle glows above 50 °C, the bed above 40 °C |
| `light` | chamber light | the light bar and the chamber |
| `fans` | model fan, auxiliary fan, enclosure fan | air at the nozzle, from the left wall and at the rear grille |
| `print_error` | print error, or the reason of the error | a warning sign, the reason under the name |
| `ams` | CANVAS: material of the four slots, in order | the four spools and their tubes; empty when the integration says so |
| `ams_colors` | CANVAS: colour of the four slots, same order | their colours |
| `ams_active` | CANVAS: active slot (one sensor, `00` to `03`) | a frame around the spool, its colour for the print |
| `ams_connected` | CANVAS: connected | spools dimmed, a pulled plug |
| `ams_model` | none | CANVAS is also drawn when `ams` lists more than one slot; `none` leaves it out |

No straight front photo of a Centauri Carbon with CANVAS was found: it is put together from the front photos of the printer and of the Centauri Carbon 2 Combo, and the way of the tubes from a photo at an angle.

```yaml
type: custom:appliance-printer-3d-card
name: Centauri Carbon 2
model: centauricarbon2_combo_svg
entity: sensor.workshop_centauri_print_status
stage: sensor.workshop_centauri_current_status
progress: sensor.workshop_centauri_percent_complete
temperature: sensor.workshop_centauri_nozzle_temperature
bed_temperature: sensor.workshop_centauri_bed_temperature
light: light.workshop_centauri_chamber_light
print_error: sensor.workshop_centauri_print_error
fans:
  - fan.workshop_centauri_model_fan
  - fan.workshop_centauri_auxiliary_fan
  - fan.workshop_centauri_enclosure_fan
ams:
  - sensor.workshop_centauri_slot_1_material
  - sensor.workshop_centauri_slot_2_material
  - sensor.workshop_centauri_slot_3_material
  - sensor.workshop_centauri_slot_4_material
ams_colors:
  - sensor.workshop_centauri_slot_1_color
  - sensor.workshop_centauri_slot_2_color
  - sensor.workshop_centauri_slot_3_color
  - sensor.workshop_centauri_slot_4_color
ams_active:
  - sensor.workshop_centauri_active_slot
ams_connected: binary_sensor.workshop_centauri_canvas_connected
```

### Neptune 4, Neptune 4 Pro and Neptune 4 Plus

![Elegoo Neptune 4, Neptune 4 Pro and Neptune 4 Plus while printing; Neptune 4 Pro paused, complete and with an error](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/elegoo-neptune.webp)

They run Klipper: use the [Moonraker integration](https://github.com/marcolivierarsenault/moonraker-home-assistant). Set its print state as `entity`.

The frame and the base of the plain Neptune 4 are taken from the Neptune 4 Pro: no sharp straight front photo of the plain one was found.

| Print state | Screen | Drawing |
|---|---|---|
| `standby` | READY and the four keys | the printer at rest |
| `printing` | progress | the head moves, the nozzle glows, the part grows |
| `paused` | PAUSE | the print waits, nothing moves |
| `complete` | DONE, green | finished part, head at the side |
| `cancelled` | STOP | unfinished part, head at the side |
| `error` | ERROR on a red screen | the part has come loose |

| Option | Entity | In the drawing |
|---|---|---|
| `temperature`, `bed_temperature` | nozzle and bed temperature | the nozzle glows above 50 °C, the bed above 40 °C |
| `fans` | fan at the nozzle, then the four fans behind the beam, in this order | air at the nozzle, and from the bar behind the beam |
| `light` | a light of the printer | a lamp under the top beam, drawn only with this option |

```yaml
type: custom:appliance-printer-3d-card
name: Neptune 4 Pro
model: neptune4pro_svg
entity: sensor.workshop_neptune_current_print_state
progress: sensor.workshop_neptune_progress
temperature: sensor.workshop_neptune_extruder_temperature
bed_temperature: sensor.workshop_neptune_bed_temperature
fans:
  - sensor.workshop_neptune_fan_speed
```

The entity names above are examples: pick yours in the visual editor.

### Resin printers: Mars, Saturn and Jupiter

![Twelve Elegoo resin printers while printing](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/elegoo-resin.webp)

They follow the [Elegoo printers integration](https://github.com/danielcherubini/elegoo-homeassistant) too. How well it supports each printer is its own statement:

| Printer | `model` | In the integration |
|---|---|---|
| Mars 5 | `mars5_svg` | supported |
| Mars 5 Ultra | `mars5ultra_svg` | supported |
| Saturn 4 | `saturn4_svg` | supported |
| Saturn 4 Ultra | `saturn4ultra_svg` | supported |
| Saturn 4 Ultra 16K | `saturn4ultra16k_svg` | supported, with the vat heater |
| Mars 3 | `mars3_svg` | beta |
| Mars 4 Ultra | `mars4ultra_svg` | beta |
| Saturn 2 | `saturn2_svg` | beta |
| Saturn 3 Ultra | `saturn3ultra_svg` | beta |
| Jupiter | `jupiter_svg` | beta |
| Jupiter SE | `jupiterse_svg` | beta |
| Jupiter 2 | `jupiter2_svg` | limited, see below |

![Elegoo Saturn 4 Ultra: idle, printing, lifting, dropping, exposure testing, file checking, paused, stopped, complete, recovery, error, unavailable](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/elegoo-resin-states.webp)

The lid is see-through on all of them, so the plate and the part that hangs from it move behind it. The outline never changes.

| Print status or current status | Screen | Drawing |
|---|---|---|
| `idle` | menu | plate at the top, no part |
| `printing` | progress | a layer cures: UV light under the plate, higher with the progress |
| `lifting` | progress | the plate goes up, resin drips |
| `dropping` | progress | the plate goes down to the film |
| `homing`, `leveling` | HOME, LEVEL | the plate travels down; it meets the film |
| `file_checking`, `file_transferring` | FILE | a sheet with a tick, or with an arrow |
| `loading`, `preheating` | LOAD, HEAT | an arrow; warm air above the vat |
| `devices_testing`, `exposure_testing` | CHECK, UV | the plate moves a little at the top; UV light with the plate away |
| `pausing`, `paused` | PAUSE | the plate goes up, then waits above the vat |
| `stopping`, `stopped` | STOP | the same, then an unfinished part at the top |
| `recovery`, `printing_recovery` | RESUME | the plate goes back down |
| `complete` | DONE, green | finished part at the top |
| `error` | ERROR, red | the part has come off, red lid, a warning sign |
| `unavailable` | none | dimmed, no connection |

| Option | Entity | In the card |
|---|---|---|
| `temperature` | UV LED temperature | tile "UV LED"; above 50 °C a warm glow under the vat |
| `release_film`, `release_film_max` | release film use and its limit | tile with both numbers; a line on the film, orange from 80 %, red with an alert at the limit |
| `bed_temperature`, `vat_target` | vat temperature and target (Saturn 4 Ultra 16K, Jupiter 2) | tile "Vat" with both |
| `vat_heating` | vat heating (same two) | warm air above the vat |
| `current_layer`, `total_layers`, `remaining`, `progress` | layer, time and progress | tiles, and the height of the plate |
| `print_error` | print error, or its reason | a warning sign, the reason under the name |
| `light` | chamber light (Jupiter 2 only, a binary sensor) | the lamp behind the window |
| `camera` | camera | the video of the printer, as for the other printers |
| `filament_color` | none | colour of the resin |

These printers have no nozzle, no heated bed and no fan sensors, and only the Jupiter 2 reports a light: without that sensor the drawing leaves it off.

Jupiter 2: the integration reads it over Wi-Fi only. It gives no error codes, and its light can be read but not switched. Some firmware versions stop answering when a print is started, paused or stopped from Home Assistant; read the notes of the integration before you use its buttons.

```yaml
type: custom:appliance-printer-3d-card
name: Saturn 4 Ultra 16K
model: saturn4ultra16k_svg
entity: sensor.workshop_saturn_print_status
stage: sensor.workshop_saturn_current_status
progress: sensor.workshop_saturn_percent_complete
remaining: sensor.workshop_saturn_remaining_print_time
current_layer: sensor.workshop_saturn_current_layer
total_layers: sensor.workshop_saturn_total_layers
temperature: sensor.workshop_saturn_uv_led_temperature
release_film: sensor.workshop_saturn_release_film
release_film_max: sensor.workshop_saturn_release_film_max
bed_temperature: sensor.workshop_saturn_vat_temperature
vat_target: sensor.workshop_saturn_vat_target_temperature
vat_heating: binary_sensor.workshop_saturn_vat_heating
print_error: sensor.workshop_saturn_print_error
filament_color: "#c9ced4"
```

The entity names above are examples: pick yours in the visual editor.

## Anycubic printers, drawn

Seen from the front, to the proportions of the real ones. `kobrax` is still the photo of the Kobra X; its drawing is `kobrax_svg`.

![Sixteen drawings of the Anycubic Kobra range while printing](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/anycubic-range.webp)

| Printer | `model` | With its multi-colour unit |
|---|---|---|
| Kobra S1 | `kobras1_svg` | `kobras1_combo_svg` (ACE Pro) |
| Kobra S1 Max | `kobras1max_svg` | `kobras1max_combo_svg` (ACE 2 Pro) |
| Kobra 3 | `kobra3_svg` | `kobra3_combo_svg` (ACE Pro) |
| Kobra 3 V2 | `kobra3v2_svg` | `kobra3v2_combo_svg` (ACE Pro) |
| Kobra 3 Max | `kobra3max_svg` | `kobra3max_combo_svg` (ACE Pro) |
| Kobra 4 | `kobra4_svg` | `kobra4_combo_svg` (ACE 2 Pro) |
| Kobra X | `kobrax_svg` | four spools of its own on top |
| Kobra 2 Pro, Kobra 2 Plus, Kobra 2 Max | `kobra2pro_svg`, `kobra2plus_svg`, `kobra2max_svg` | |

### Integrations

All are custom repositories; the first two are in the default list of HACS.

| Integration | Printers, by its own statement | Set as `entity` |
|---|---|---|
| [Anycubic local](https://github.com/chrisfore/anycubic_ha_local) | all of the above; Kobra 2 Pro, Plus and Max as experimental | the status sensor |
| [Anycubic cloud](https://github.com/Nino6689/hass-anycubic) (cloud or local) | Kobra S1, S1 Max, 4 and X; Kobra 3 Combo, 2 Pro and 2 Max as reported by users | the job state; the current status as `stage` |
| [Kobra X LAN](https://github.com/grunna/ha-anycubic-kobra-x-lan) | Kobra X | the print status |
| [Moonraker](https://github.com/marcolivierarsenault/moonraker-home-assistant), with Rinkhals on the printer | the printers Rinkhals supports | the print state |

### What each state looks like

![Anycubic Kobra 3 Combo in every state](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/anycubic-states.webp)

| State | Screen | Drawing |
|---|---|---|
| `idle`, `available`, `free` | IDLE | the printer at rest |
| `busy`, `init` | BUSY, INIT | a cog; a start sign |
| `moving` | MOVE | the head travels to the side, a house |
| `drying` | DRY | warm air in the ACE |
| `unknown` | ? | a question mark |
| `downloading`, `slicing`, `checking` | FILE, SLICE, CHECK | a sheet with an arrow, a cog, a tick |
| `preheating` | HEAT | hot nozzle, warm bed |
| `auto_leveling`, `levelling` | LEVEL | the bed is probed |
| `vibrating` | SHAKE | the head shakes |
| `flow_calibrating` | FLOW | test lines on the bed |
| `printing` | progress | the head moves, the nozzle glows, the part grows |
| `pausing`, `paused` | PAUSE | the head goes aside; the print waits |
| `resuming`, `resumed` | RESUME | the head comes back |
| `stopping`, `stopped`, `cancelled` | STOP | the head goes aside; an unfinished part |
| `finished` | DONE, green | finished part, head at the side |
| `failed` | ERROR, red | the part has come loose |
| `unavailable` | none | dimmed, no connection |

The device keeps its size and place in all of them. These rules are used only for an Anycubic model or an entity of these integrations.

| Option | Entity | In the drawing |
|---|---|---|
| `temperature`, `bed_temperature` | nozzle and bed temperature | the nozzle glows above 50 °C, the bed above 40 °C |
| `light` | chamber light, or camera light | the chamber (S1, S1 Max), the camera at the left of the beam (4, X), else a lamp under the top bar, drawn only with this option |
| `fans` | part fan, auxiliary fan, chamber fan (`number`, `sensor` or `fan`) | air at the nozzle, from the side, at the rear |
| `print_error` | pause reason, or last error | a warning sign, the reason under the name; "Paused by user" is no fault |
| `online` | printer online | dimmed when off |
| `ams` | the slots, in order | the spools and tubes, with the colour the integration gives; "Unknown" is a spool without a tag, "Empty" an empty slot |
| `ams_active` | loaded slot, one sensor per unit | a frame around the spool, its colour for the print |
| `ams_humidity`, `ams_temperature`, `ams_drying`, `ams_drying_time` | the same readings of the ACE | a drop from 40 % on; warm air while it dries, also during a print |
| `ams_model` | none | `ace_pro` or `ace_2_pro` for the other unit, `none` to leave it out |

One unit is drawn. The slots of a second one are listed under the picture. On an Anycubic the tiles and the visual editor call the unit ACE; other makes keep AMS.

```yaml
type: custom:appliance-printer-3d-card
name: Kobra 3
model: kobra3_combo_svg
entity: sensor.workshop_kobra_status
progress: sensor.workshop_kobra_progress
remaining: sensor.workshop_kobra_time_remaining
temperature: sensor.workshop_kobra_nozzle_temperature
bed_temperature: sensor.workshop_kobra_bed_temperature
print_error: sensor.workshop_kobra_pause_reason
fans:
  - number.workshop_kobra_fan_speed
ams:
  - sensor.workshop_ace_slot_1
  - sensor.workshop_ace_slot_2
  - sensor.workshop_ace_slot_3
  - sensor.workshop_ace_slot_4
ams_active:
  - sensor.workshop_ace_loaded_slot
ams_humidity:
  - sensor.workshop_ace_humidity
ams_drying:
  - switch.workshop_ace_drying
```

The entity names above are examples: pick yours in the visual editor.

### Resin printers: Photon

![Eight Anycubic Photon resin printers while printing](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/anycubic-photon.webp)

| Printer | `model` | Integration, by its own statement or a report of its users |
|---|---|---|
| Photon P1 | `photonp1_svg` | [Photon P1](https://github.com/modrzew/hass-anycubic-photon-p1) (local) |
| Photon P1 Max | `photonp1max_svg` | [Anycubic cloud](https://github.com/Nino6689/hass-anycubic), 2.9.13 or later, in local mode |
| Photon Mono M7 Pro | `photonmonom7pro_svg` | [Anycubic cloud](https://github.com/Nino6689/hass-anycubic) (basic), [M7 Pro](https://github.com/phongnguyen14786/Anycubic-M7-Pro) (cloud, read only) |
| Photon Mono M5s | `photonmonom5s_svg` | [Anycubic cloud](https://github.com/Nino6689/hass-anycubic) (basic) |
| Photon Mono X, Photon Mono X 6K | `photonmonox_svg`, `photonmonox6k_svg` | [Anycubic Wi-Fi](https://github.com/adamoutler/anycubic-homeassistant) (local) |
| Photon Mono SE | `photonmonose_svg` | [Anycubic Wi-Fi](https://github.com/adamoutler/anycubic-homeassistant) (local) |
| Photon M3 Premium | `photonm3premium_svg` | [Anycubic Photon](https://github.com/An-nym-us/ha-anycubic-photon) (local or cloud) |

Seen from the front with the lid closed. The lid is see-through, so the plate and the part that hangs from it move behind it. The outline never changes.

![Anycubic Photon P1 in every state](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/anycubic-photon-states.webp)

| State | Screen | Drawing |
|---|---|---|
| `idle`, `free`, `available`, `stop` | menu | plate at the top, no part |
| `online` | ONLINE | the same, blue screen, a radio sign |
| `busy`, `unknown` | BUSY, ? | a cog; a question mark |
| `downloading`, `slicing` | FILE, SLICE | a sheet with an arrow; a cog |
| `checking`, `monitoring` | CHECK | a sheet with a tick |
| `preheating` | HEAT | warm air above the vat |
| `levelling` | LEVEL | the plate meets the film |
| `printing`, `print` | progress | light on under the plate for a layer, then the plate peels it off and comes back; higher with the progress |
| `pausing`, `paused`, `pause` | PAUSE | the plate goes up, then waits above the vat |
| `resuming`, `resumed` | RESUME | the plate goes back down |
| `stopping`, `stopped`, `cancelled` | STOP | an unfinished part at the top |
| `complete`, `finished`, `finish` | DONE, green | finished part at the top |
| `error`, `failed` | ERROR, red | the part has come off, red lid, a warning sign |
| `offline`, `unavailable` | none | dimmed, no connection |

None of these integrations says whether a layer cures or the plate moves, so `printing` shows the whole cycle, not the real moment.

| Option | Entity | In the card |
|---|---|---|
| `bed_temperature` | resin temperature (P1, P1 Max) | tile "Vat" |
| `fans` | air purifier, a `switch` (P1) | air from the grille at the rear (P1, P1 Max), a fan sign on the others; tile "Air purifier" |
| `light` | light (P1, P1 Max) | the room behind the lid; drawn only with this option |
| `release_film` | layers printed on the release film | tile |
| `release_film_max` | a number helper of your own: no integration gives the limit | a line on the film, orange from 80 %, red with an alert at the limit |
| `current_layer`, `total_layers`, `remaining`, `progress` | layer, time and progress | tiles, and the height of the plate |
| `print_error` | problem | a warning sign |
| `online` | printer online | dimmed when off |
| `filament_color` | none | colour of the resin |

No integration reports the wash and cure machines, so there is no drawing of them.

```yaml
type: custom:appliance-printer-3d-card
name: Photon P1
model: photonp1_svg
entity: sensor.workshop_photon_printer_state
progress: sensor.workshop_photon_print_progress
remaining: sensor.workshop_photon_time_remaining
current_layer: sensor.workshop_photon_current_layer
total_layers: sensor.workshop_photon_total_layers
bed_temperature: sensor.workshop_photon_resin_temperature
release_film: sensor.workshop_photon_release_film_layers
light: light.workshop_photon_light
fans:
  - switch.workshop_photon_air_purifier
camera: camera.workshop_photon_camera
filament_color: "#8f9499"
```

The entity names above are examples: pick yours in the visual editor.

## Creality K2 Pro and CFS

`model: k2pro_svg` draws the Creality K2 Pro with its CFS on top. The head stays at the top and sweeps while the bed goes down with `progress`, the nozzle glows, the chamber light follows `light`, the screen shows the progress in a frame that takes the colour of the state, and the four spools take the colours of your CFS. An empty slot has no spool. The display of the CFS shows the number of the slot in use, and the light of that slot turns white.

![Creality K2 Pro: ready, heating, self-test, printing, paused, stopped, finished, failed](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/creality-k2-pro.webp)

`ams` also takes the CFS slots of the [Creality WebSocket integration](https://github.com/3dg1luk43/ha_creality_ws): use the `…_slot_N_filament` sensors. The colour, the material and the selected slot are read from their attributes. The filament left is not one of them, so the card shows **Unknown**.

```yaml
type: custom:appliance-printer-3d-card
name: Creality K2 Pro
model: k2pro_svg
entity: sensor.workshop_printer_print_status
progress: sensor.workshop_printer_print_progress
remaining: sensor.workshop_printer_print_time_left
current_layer: sensor.workshop_printer_working_layer
total_layers: sensor.workshop_printer_total_layers
temperature: sensor.workshop_printer_nozzle_temperature
bed_temperature: sensor.workshop_printer_bed_temperature
light: light.workshop_printer_light
camera: camera.workshop_printer_printer_camera
ams:
  - sensor.workshop_printer_cfs_box_1_slot_1_filament
  - sensor.workshop_printer_cfs_box_1_slot_2_filament
  - sensor.workshop_printer_cfs_box_1_slot_3_filament
  - sensor.workshop_printer_cfs_box_1_slot_4_filament
```

## Other Creality printers

Each of these is drawn to the proportions of the real printer. The enclosed ones lower the bed as the part grows. The open ones move the bed front to back, sweep the head and raise the gantry.

![Creality range, printing](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/creality-range.webp)

![Creality range: heating, printing, finished](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/1092-creality-printers.gif)

| Printer | `model` | Home Assistant integration |
|---|---|---|
| K2 | `k2_svg` (with CFS), `k2_solo_svg` | Creality WebSocket |
| K2 Pro | `k2pro_svg` (with CFS), `k2pro_solo_svg` | Creality WebSocket |
| K2 Plus | `k2plus_svg` (with CFS), `k2plus_solo_svg` | Creality WebSocket |
| Ender-3 V3, V3 Plus, V3 KE | `ender3v3_svg`, `ender3v3plus_svg`, `ender3v3ke_svg` | Creality WebSocket |

The [Moonraker integration](https://github.com/marcolivierarsenault/moonraker-home-assistant) names no Creality printer. It works with any printer whose Moonraker it can reach.

Models with a multi-colour unit take the colours of `ams`; the others use `filament_color`. The Ender printers have no lamp of their own, so one is drawn only when `light` is set.

The card keeps its height in every state: the progress line, the end time and the tiles of the sensors you set stay in place, and a sensor without a value shows a dash.

### What each state looks like

| State | Drawing |
|---|---|
| `idle`, `standby`, `ready` | Blue screen frame, nothing on the bed, lamp off |
| `processing`, `startup` | Orange: head parked, nozzle glows red, heat rises from the bed |
| `self-testing` | Violet: head sweeps slowly from side to side, nothing is hot; on the Ender printers the nozzle also comes down to the plate |
| `printing` | Cyan: head and bed move, nozzle glows, the part grows |
| `paused` | Amber: everything stops where it is, nozzle glow off |
| `stopped`, `cancelled` | Grey: head parked, the unfinished part stays on the bed |
| `completed`, `complete` | Green: whole part, head out of the way |
| `error`, `shutdown` | Red: the part has come loose; the chamber turns red on the enclosed printers |
| `off` | Dark, screen off |
| `unknown` | Grey and faded, with a question mark |
| `unavailable` | Grey and faded, with a crossed-out signal |

States on the same line mean the same thing for the printer. The display of the CFS follows the state too: green while the printer works, red on an error.

[← All cards](../../README.md#the-cards)
