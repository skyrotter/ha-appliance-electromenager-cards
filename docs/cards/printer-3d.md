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

`device`: choose the device (or several) and the card finds the entities by itself: `power`, `energy`, `cost`, `temperature`, `entity`, `progress`, `remaining`, `program` (the current stage, never the name of the print), `current_layer`, `total_layers`, `bed_temperature`, `light`, `nozzle_temperatures`, `ams`, `camera`, and for Bambu Lab `stage`, `filament_status`, `door`, `top_cover`, `print_error`, `hms`, `online`, `bed_light`, `fans`, `ams_humidity`, `ams_temperature`, `ams_drying`, `ams_drying_time`. Never filled by itself, because it can switch, open or restart something: `switch`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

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
model: a1                   # optional: a1 / x1c / h2d / p1s / mk4 / mk3 / neptune4pro / kobrax (photo), x1c_svg / h2d_svg / k2pro_svg (drawing), other Bambu Lab, Prusa and Creality printers: see below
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
