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
model: a1                   # optional: a1 / x1c / h2d / p1s / mk4 / mk3 / neptune4pro / kobrax (photo), x1c_svg / h2d_svg (drawing)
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

[← All cards](../../README.md#the-cards)
