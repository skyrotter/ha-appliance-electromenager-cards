# Laser engraver

`custom:appliance-laser-engraver-card`

<p align="center"><img src="../1080-laser-engraver.gif" width="720" alt="Laser engraver card: lid open, framing, engraving, finished, fire alert; xTool M2 photo and drawn version"></p>

**Laser engraver / cutter**, with an animated photo of the xTool M2 (`model: xtool_m2`) or a drawing for any other machine. The orange lid opens and closes, the head sweeps the bed while the engraving appears line by line, and it goes round the work area while framing. A fire alert makes the whole card blink red.

With the [xTool](https://github.com/thecodingdad/ha-xtool) integration (HACS), adding the card fills in the entities it recognises; check them in the editor.

## Options

`device`: choose the device (or several) and the card finds the entities by itself: `entity_power`, `entity_energy`, `entity_status`, `entity_cover`, `entity_alarm`, `entity_fire`, `entity_progress`, `entity_task_time`, `entity_last_job`, `entity_hours`, `entity_sessions`, `entity_ink_cyan`, `entity_ink_magenta`, `entity_ink_yellow`, `entity_ink_black`, `entity_light`, `entity_camera`. Never filled by itself, because it can switch, open or restart something: `entity_pause`, `entity_resume`, `entity_cancel`, `entity_fan`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

All entities are optional, but the card needs at least `entity_status` or `entity_power`.

- `model`: `xtool_m2` for the photo; leave empty for the drawing
- `entity_status`: text sensor with the state. Idle, framing, ready, processing, paused, finished, off and error are recognised. A state that mentions fire (such as `error_fire_warning`) shows the fire alert
- `entity_power` and `threshold` (default `15` W): power tile. Without a usable state, the machine is working above the threshold
- `entity_cover`: `binary_sensor`, `on` = lid open. Without it, the lid stays closed
- `entity_fire`: `event` entity (alert from `triggered` until `cleared`) or `binary_sensor`
- `entity_alarm`: `binary_sensor`, `on` = red frame and warning
- `entity_progress`: sensor in %. Adds a bar, and the engraving follows it. Without it, the engraving is a looping animation and does not show the real progress
- `entity_task_time`, `entity_last_job`, `entity_hours`: durations (the unit of the sensor is used, seconds by default). `entity_sessions`: number of sessions. `entity_energy`: energy
- `entity_ink_cyan`, `entity_ink_magenta`, `entity_ink_yellow`, `entity_ink_black`: ink levels in %. `ink_alert` (default `10`): warning at or below this value
- `entity_pause`, `entity_resume`, `entity_cancel`: `button` or `script`. Each one appears when it is useful; cancelling asks for confirmation
- `entity_fan` (extraction), `entity_light`: `switch`, `light` or `fan`
- `entity_camera`: one camera or a list. One button each, which opens the image
- `state_labels`: your own texts for `idle`, `sleep`, `frame`, `ready`, `work`, `pause`, `done`, `error`, `fire`
- `show_status`, `show_controls`, `show_task_time`, `show_last_job`, `show_hours`, `show_sessions`, `show_power`, `show_energy`, `show_ink`
- `compact`, `language`, `labels`, `tiles_position`, `extra_tiles`, `extra_controls`, `illustration_size`, `transparent`, `animations`, `tap_action`, `hold_action`

The alert on the card is only visible while a dashboard is open: keep a Home Assistant notification for the fire warning, and never leave a laser running unattended.

```yaml
type: custom:appliance-laser-engraver-card
name: xTool M2
model: xtool_m2
entity_status: sensor.xtool_m2_status
entity_cover: binary_sensor.xtool_m2_cover_open
entity_alarm: binary_sensor.xtool_m2_alarm
entity_fire: event.xtool_m2_fire_warning
entity_task_time: sensor.xtool_m2_task_time
entity_last_job: sensor.xtool_m2_last_job_time
entity_hours: sensor.xtool_m2_working_seconds
entity_sessions: sensor.xtool_m2_session_count
entity_ink_cyan: sensor.xtool_m2_ink_cyan
entity_ink_magenta: sensor.xtool_m2_ink_magenta
entity_ink_yellow: sensor.xtool_m2_ink_yellow
entity_ink_black: sensor.xtool_m2_ink_black
entity_pause: button.xtool_m2_pause_job
entity_resume: button.xtool_m2_resume_job
entity_cancel: button.xtool_m2_cancel_job
entity_fan: switch.xtool_m2_smoking_fan
entity_light: light.xtool_m2_fill_light
entity_camera:
  - camera.xtool_m2_overview
  - camera.xtool_m2_close_up
```

[← All cards](../../README.md#the-cards)
