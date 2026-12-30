# 3D printer

An open-frame, bed-slinger style printer (Bambu Lab A1, Prusa MK, Ender…). The print head sweeps left and right, the gantry rises layer by layer and the part grows with `progress`. The spool turns while printing. While heating, the nozzle glows and heat rises from the bed. The display shows the progress, the nozzle temperature, PAUSE, DONE or ERROR.

- **With a printer integration** (Bambu Lab, OctoPrint, Moonraker/Klipper, PrusaLink…): use its status entity as `entity`. States such as `prepare`, `running`, `pause`, `finish`, `failed`, `idle`, `offline` or `Printing` are recognised. Add `progress`, `remaining`, nozzle and bed temperatures and the job name (`program`).
- **With a smart plug only**: above `threshold` (40 W) = Printing. The part then grows in a loop, since the real progress is unknown.
- **Multi-nozzle printers** (e.g. Snapmaker U1): list one sensor per nozzle in `nozzle_temperatures`; the card shows one chip per nozzle (T0, T1, T2, T3) instead of the single nozzle chip, and the display uses the hottest one. `temperature` is still used for single-nozzle printers.
- Set `filament_color` to match your spool (default orange).
- **Printer photo** (`model`, "Printer" in the visual editor): `neptune4pro` (Elegoo Neptune 4 Pro), `kobrax` (Anycubic Kobra X) or `a1` (Bambu Lab A1) shows a photo of that printer instead of the drawing, with the same states: the nozzle glows (red while heating, yellow while printing), heat rises from the bed, the part grows on the bed with `progress` and a bright dot sweeps its top layer, the screen goes dark when off and flashes red on error. Leave empty for the drawing.
![Bambu Lab X1 Carbon and H2D, photo and SVG versions](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/printer-3d-bambu-x1c-h2d.gif)

- **Prusa MK4 / MK4S and Prusa i3 MK3 / MK3S+** (`model: mk4` / `mk3`, photo): same layers as the A1 photo (nozzle glow, heat rising from the bed, the part growing with `progress`, a sweeping light, the screen going dark when off and red on error) and a progress bar on the printer screen. Works with PrusaLink (`entity` = the printer status sensor).
- **Bambu Lab X1 Carbon and H2D** (`model: x1c` / `h2d`, photo; `x1c_svg` / `h2d_svg`, drawing): the photo versions have the same layers as the A1 (nozzle glow, heat rising from the bed, the part growing with `progress`, a sweeping light on its top, chamber light beam, progress bar on the touchscreen). The drawn versions show the closed chamber with the AMS on top: the active spool (colour of `filament_color`) scrolls while printing, the gantry rises with the part, the chamber light turns on and the touchscreen shows the progress.
- **Bambu Lab A1 photo** extras: the toolhead ring spins while printing and glows by state (yellow, orange heating, green done, red error), the hotend block glows while heating, the screen shows a progress bar, and the toolhead light casts a beam on the bed. Set `light` to your light entity (e.g. `light.a1_chamber_light`); without it the light is on while heating and printing.

![Bambu Lab A1 card: off, heating, printing, done](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/printer-3d-a1.gif)

- If you set `switch:`, cutting power while printing or paused needs a second click.

`device`: choose the device (or several) and the card finds the entities by itself: `power`, `energy`, `cost`, `temperature`, `entity`, `progress`, `remaining`, `program` (the current stage, never the name of the print), `current_layer`, `total_layers`, `bed_temperature`, `light`, `nozzle_temperatures`, `ams`, `camera`. Never filled by itself, because it can switch, open or restart something: `switch`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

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
model: a1                   # optional: a1 / x1c / h2d / p1s / mk4 / mk3 / neptune4pro / kobrax (photo), x1c_svg / h2d_svg / k2pro_svg (drawing), other Creality printers: see below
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
