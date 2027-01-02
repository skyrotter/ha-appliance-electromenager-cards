# Category evidence: samsung-laundry

## Samsung UK connected laundry (native SmartThings)

<p align="center"><img src="../samsung-uk-laundry.gif" width="640" alt="Actual native Samsung washer and Bespoke AI Combo cards playing reported cycle states"></p>

These exact model fronts use the native [SmartThings integration](https://www.home-assistant.io/integrations/smartthings) rather than the generic wattage-based cycle detection. They require manual selection of the machine-state and job-state sensors from your own HA device. OEM-connected model support and HA's capability mapping do not imply that every optional entity is present on every firmware.

| UK model / finish | Card type | `model` |
|---|---|---|
| [WW90DG6U85LBU1](https://www.samsung.com/uk/support/model/WW90DG6U85LBU1/) black | washer | `samsung_ww90dg6u85lbu1` |
| [WW90DG6U85LEU1](https://www.samsung.com/uk/support/model/WW90DG6U85LEU1/) white | washer | `samsung_ww90dg6u85leu1` |
| [WW90DG6U25LBU1](https://www.samsung.com/uk/support/model/WW90DG6U25LBU1/) black | washer | `samsung_ww90dg6u25lbu1` |
| [WW90DG6U25LEU1](https://www.samsung.com/uk/support/model/WW90DG6U25LEU1/) white | washer | `samsung_ww90dg6u25leu1` |
| [WW90DB8U95GBU1](https://www.samsung.com/uk/support/model/WW90DB8U95GBU1/) black | washer | `samsung_ww90db8u95gbu1` |
| [WW90DB8U95GHU1](https://www.samsung.com/uk/support/model/WW90DB8U95GHU1/) white | washer | `samsung_ww90db8u95ghu1` |
| [WW90T534DAN/S1](https://www.samsung.com/uk/support/model/WW90T534DAN/S1/) inox | washer | `samsung_ww90t534dan_s1` |
| [WW90T534DAW/S1](https://www.samsung.com/uk/support/model/WW90T534DAW/S1/) white | washer | `samsung_ww90t534daw_s1` |
| [WW90T554DAN/S1](https://www.samsung.com/uk/support/model/WW90T554DAN/S1/) inox AddWash | washer | `samsung_ww90t554dan_s1` |
| [WW90T554DAW/S1](https://www.samsung.com/uk/support/model/WW90T554DAW/S1/) white AddWash | washer | `samsung_ww90t554daw_s1` |
| [WW90T684DLH/S1](https://www.samsung.com/uk/support/model/WW90T684DLH/S1/) white AddWash | washer | `samsung_ww90t684dlh_s1` |
| [WD18DB8995BZT1](https://www.samsung.com/uk/support/model/WD18DB8995BZT1/) Dark Steel Bespoke AI Combo | washer-dryer | `samsung_wd18db8995bzt1` |
| [DV90BB9445GBS1](https://www.samsung.com/uk/support/model/DV90BB9445GBS1/) black | dryer | `samsung_dv90bb9445gbs1` |
| [DV90BB9445GHS1](https://www.samsung.com/uk/support/model/DV90BB9445GHS1/) white | dryer | `samsung_dv90bb9445ghs1` |
| [DV90BB9545GBS1](https://www.samsung.com/uk/support/model/DV90BB9545GBS1/) black | dryer | `samsung_dv90bb9545gbs1` |

The 6U85 and 6U25 cabinet fronts share the same drawing per finish, and the two black DV9400B dryers share the same drawing as shown in the manufacturer’s frontal gallery. The finishes and model IDs remain distinct in the picker. Series labels can change between Samsung retail and support pages; the exact SKU is authoritative.

```yaml
type: custom:appliance-washer-card
model: samsung_ww90dg6u85leu1
entity: sensor.washer_machine_state # SmartThings Machine state: run / pause / stop
phase: sensor.washer_job_state     # SmartThings Job state
remaining: sensor.washer_completion_time # optional timestamp, not an estimate
progress: sensor.washer_progress  # optional actual percent sensor, only if available
power: sensor.washer_power         # optional metered power; never infers a phase
```

Use the exact entity IDs from your device. For the Combo, use the washer machine and job state reporting both wash and dry stages if exposed by the integration; a separate dryer device must use the dryer state pair. The [HA Core sensor schema](https://github.com/home-assistant/core/blob/dev/homeassistant/components/smartthings/sensor.py) defines the enum and timestamp capabilities. The card shows distinct wash/rinse/spin/dry/cooling movements only with an explicit `run` and matching reported job; the rotation is illustrative rather than measured RPM. Other reported jobs remain still; pause, stop and unavailable suppress stale movement. Unknown or absent job state never animates on watts alone. Finish is shown only when reported and the machine is stopped. Stale completion timestamps and progress disappear when not running; no countdown is inferred for delay or pause. The cyan/amber/blue phase ring is a dashboard cue, not a physical machine lamp. No physical water level, heat, load, door state, motor speed, course or program is inferred.

These model selections always retain a front view. Generic switch buttons, unload switching, extra control buttons/tile dropdowns and direct service/toggle actions are disabled for these model selections; use Home Assistant's native UI for any appliance control. No physical hardware was operated in development; the card was tested with simulated native state reports. Other exact models and regional finishes remain outside this verified UK slice.
