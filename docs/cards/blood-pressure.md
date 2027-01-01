# Blood pressure monitor

`custom:appliance-blood-pressure-card`

<p align="center"><img src="../910-tensiometre.gif" width="760" alt="Blood pressure monitor card: photo, all-in-one cuff and classic monitor"></p>

A blood pressure monitor (Checkme BP2 / BP2A / BP2W, Withings BPM Connect, Omron Evolv, classic upper-arm monitors…) with its last measurement on the screen of the illustration:

- **Three illustrations** (`style`): `photo` (Checkme BP2 Connect, default), `cuff` (drawing of an all-in-one wireless cuff) or `classic` (drawing of a monitor with a separate cuff and hose). The drawings come in `finish: black` or `white`.
- **Measurement**: at each new measurement, or while `entity_measuring` is on, the cuff inflates, the pressure rises above the systolic value then goes down, the heart beats, then the result blinks.
- **Classification**: the colour of the badge, of the halo and of the scale under the illustration follows the **ESH** classification (optimal, normal, high normal, hypertension grade 1 / 2 / 3) or, with `guideline: aha`, the **AHA** one (normal, elevated, stage 1 / 2, crisis). The category is the highest of the systolic and diastolic ones. For information only, not a medical diagnosis.
- **History**: systolic and diastolic curves over `trend_days` (30) from the Home Assistant history, with the 120 / 80 mmHg marks.
- **Device switched off**: monitors are usually off or disconnected between two measurements. The card keeps showing the last known measurement (remembered in the browser and read from the history), marked "last known".

Only `entity_systolic` and `entity_diastolic` are needed; everything else is optional, so the card works with any integration (for example [viatom_bp2_ha](https://github.com/chalimov/viatom_bp2_ha), Withings, Omron).

```yaml
type: custom:appliance-blood-pressure-card
name: Blood pressure
style: photo                 # photo | cuff | classic
entity_systolic: sensor.bp2_systolic
entity_diastolic: sensor.bp2_diastolic
entity_pulse: sensor.bp2_pulse
entity_battery: sensor.bp2_battery
entity_irregular: binary_sensor.bp2_irregular_heartbeat
```

## Options

| Option | Default | Description |
|---|---|---|
| `entity_systolic` / `entity_diastolic` | | Systolic / diastolic pressure (mmHg) |
| `entity_pulse` | | Pulse (bpm), on the screen and in a tile |
| `entity_measuring` | | Measurement in progress (`binary_sensor`, or a sensor reading `measuring`…): the measurement animation loops while it is on |
| `entity_irregular` | | Irregular heartbeat (`binary_sensor` or sensor `on` / `detected`…): warning under the title and tile |
| `entity_map` / `entity_pulse_pressure` | | Mean arterial pressure / pulse pressure; otherwise computed (diastolic + (systolic − diastolic) / 3, systolic − diastolic) |
| `entity_battery` / `entity_rssi` | | Battery (%) and Bluetooth signal (dBm) tiles |
| `entity_last_measurement` | | Timestamp of the last measurement (otherwise the last change of the values). Recommended: without it, a new measurement with exactly the same values as the previous one cannot be told from a reconnection, so it keeps the previous time |
| `style` | `photo` | `photo`, `cuff` or `classic` |
| `finish` | `black` | `black` or `white` (drawings) |
| `guideline` | `esh` | `esh` or `aha` |
| `trend_days` | `30` | Days of history in the chart |
| `recent_minutes` | `10` | A measurement younger than this lights the halo |
| `show_trend` / `show_scale` / `show_status` | `true` | History chart, classification scale, badge |
| `show_pulse`, `show_map`, `show_pulse_pressure`, `show_irregular`, `show_battery`, `show_rssi`, `show_last` | `true` | Tiles |
| `compact`, `animations`, `labels`, `illustration_size`, `transparent`, actions | | As on the other cards, see [configuration](../configuration.md) |

The Checkme BP2 Connect photo belongs to Viatom; it is only used to illustrate the device in the card.
