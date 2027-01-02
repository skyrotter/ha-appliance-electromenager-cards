# Home battery

`custom:appliance-battery-card`

<p align="center"><img src="../battery.gif" width="300" alt="Home battery card"></p>

**Home battery**: three modules wired with orange cables, no background. The charge level rises in the modules (green → orange → red), energy flows along the cables in one direction when charging and the other when discharging, with time to full / empty.

## Marstek Venus E 3.0 (photo)

<p align="center"><img src="../battery-marstek.gif" width="420" alt="Two Marstek Venus E 3.0 batteries: charging then discharging"></p>

## Zendure SolarFlow 2400 AC+ (photo)

`model: zendure_ac2400`: cut-out photo of the **Zendure SolarFlow 2400 AC+**. The battery icon of its screen is redrawn with 4 segments that follow the state of charge (green / orange / red, the last lit segment blinks while charging), the charge in % and the flow arrow are drawn on the front. `count` places several units side by side.

```yaml
type: custom:appliance-battery-card
model: zendure_ac2400
entity_soc: sensor.solarflow_2400_ac_plus_electric_level
entity_power: sensor.solarflow_2400_ac_plus_power
entity_soc_min: number.solarflow_2400_ac_plus_min_soc
entity_soc_max: number.solarflow_2400_ac_plus_soc_set
entity_mode: select.zendure_manager_operation
capacity_kwh: 2.4
max_power: 2400
```

## Zendure SolarFlow 800 Plus (photo)

`model: zendure_sf800_plus`: cut-out photo of the **Zendure SolarFlow 800 Plus**. Same principle as the 2400 AC+: the battery icon of its small screen is redrawn with 4 segments that follow the state of charge (green / orange / red, the last lit segment blinks while charging), and the charge in %, the state and the flow arrow are drawn on the front. `count` places several units side by side.

The Zendure integration gives the power to the battery and from the battery as two separate sensors: use `entity_charge_power` and `entity_discharge_power` (the card shows charge − discharge).

```yaml
type: custom:appliance-battery-card
model: zendure_sf800_plus
entity_soc: sensor.solarflow_800_plus_electric_level
entity_charge_power: sensor.solarflow_800_plus_output_pack_power      # power to the battery
entity_discharge_power: sensor.solarflow_800_plus_pack_input_power    # power from the battery
entity_temperature: sensor.solarflow_800_plus_battery_temperature
capacity_kwh: 1.92
max_power: 800
```

The entity names above are examples: use the ones of your integration.

## IZYPOWER Titan (drawing)

<p align="center"><img src="../1031-battery-izypower-titan.gif" width="420" alt="IZYPOWER Titan with two Link modules: charging then discharging"></p>

`model: izypower_titan`: drawing of the **IZYPOWER Titan**, a black box whose green vertical strip fills with the state of charge (green / orange / red, it pulses while charging), and under it one bar per **Link** extension module with its own charge. A **Solar** tile adds the solar inputs (PV1 to PV4).

With the community integration « izypower titan », the card finds the entities by their name (`entity_id` or displayed name) when you leave them empty:

| Option | Entity found |
|---|---|
| `entity_soc` | `TITAN - Pile Average` |
| `entity_discharge_power` | `TITAN - Discharging Power` (a negative value means charging) |
| `entity_pv` | `TITAN - DC Input Power 1` to `4` (sum in the Solar tile) |
| `entity_links` | every `LINK - SOC` (one Link module drawn per sensor, up to 4) |
| `entity_temperature` | `TITAN - Inverter Temperature` |
| `entity_mode` | `TITAN - Working Mode` |
| `capacity_kwh` | `TITAN - Rated Capacity` (Wh or kWh) |

Any entity chosen in the editor wins over the one found. If the direction is reversed (power shown as charge while the battery discharges), turn on `invert_power`.

```yaml
type: custom:appliance-battery-card
model: izypower_titan
```

## Options

`device`: choose the device (or several) and the card finds the entities by itself: `entity_temperature`, `entity_soc`, `entity_power`, `entity_charge_power`, `entity_discharge_power`, `entity_soc_min`, `entity_soc_max`, `entity_mode`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

Every value tile can be hidden with its `show_…` option, and `language: fr|en|de|it|es|nb|nl|pl|ro|ru|sr|sr-Latn` forces the language. Temperatures follow `temperature_unit: C|F`, otherwise the unit of Home Assistant: each sensor is converted from its own unit, and temperature thresholds are entered in that unit (the defaults below are in °C and are converted, e.g. 40 °C → 104 °F).

- `model`: `default` (the three drawn modules), `zendure_ac2400` (Zendure SolarFlow 2400 AC+, see below), `zendure_sf800_plus` (Zendure SolarFlow 800 Plus, see below), `izypower_titan` (IZYPOWER Titan drawing, see below) or `marstek_venus_e3` (cut-out photo of the **Marstek Venus E 3.0**: its light strip fills with the state of charge, in green / orange / red, and runs in the direction of the energy flow when charging or discharging; the percentage and state are shown on the black front)
- `entity_links`: list of charge sensors (in %) of the extension modules, one Link module drawn per sensor with `model: izypower_titan`
- `entity_pv`: list of solar input power sensors, added up in a **Solar** tile (`show_pv: false` hides it)
- `count` (1 to 4, default 1): number of units drawn side by side with `model: marstek_venus_e3`, e.g. `2` for two batteries combined in a single charge sensor
<p align="center"><img src="../battery-backup.png" width="560" alt="Marstek Venus E 3.0: backup socket lit at 185 W, off at 0 W"></p>

- `entity_backup`: power of the **backup (off-grid) output** in W (e.g. Marstek Venus E 3.0 AC off-grid power), shown in a **Backup** tile; with `model: marstek_venus_e3` the backup socket of the unit lights up on the picture while it supplies 10 W or more
- `show_backup` (default true): hides the Backup tile
<p align="center"><img src="../battery-backup-color.png" width="700" alt="Marstek: default orange, backup_color red, flip, flip with two units in blue"></p>

- `backup_color`: colour of the Backup tile value and of the backup socket on the picture: a CSS name (`orange`, `red`…), `#hex` or `rgb()` (default orange)
- `flip` (`true` / `false`, default false): mirrors the Marstek photo (the side panel with the backup socket is on the right by default, as on the real device; the MARSTEK logo and labels are mirrored too)
- `entity_soc` (%)
- `entity_power` (positive = charging, `invert_power: true` if yours is reversed)
- `entity_charge_power` / `entity_discharge_power`: two separate power sensors (in W) when your battery has no single signed sensor, e.g. Zendure (power to the battery and from the battery). The card shows charge − discharge (positive = charging). Ignored when `entity_power` is set. If the card says "Discharging" while the battery charges (or the reverse), swap the two sensors or set `invert_power: true`.
- `entity_energy`
- `entity_temperature`
- `entity_soc_min` / `entity_soc_max`: minimum and maximum charge limits (a `number`, `input_number` or `sensor`, in %), shown in **Min charge** / **Max charge** tiles (`show_soc_min`, `show_soc_max`: default true)
- `entity_mode`: operating mode (a `select`, `input_select` or `sensor`), shown in a **Mode** tile (`show_mode`: default true)
- `entity_calibration`: date of the next calibration (e.g. Zendure batteries), from a `sensor` (date or timestamp) or an `input_datetime`; shown in a tile
- `show_calibration` (default true)
- `capacity_kwh` (default 10)
- `max_power`
- `low_threshold` (default 15 %)
- `show_power`
- `show_energy`
- `show_temperature`
- `show_time`
- `layout`: `default` or `split` (illustration on the left, name, status and values on the right; useful in narrow or 2-column grids)
- `status_position`: `auto` (default, status moves below the illustration on narrow cards), `inside` or `below`

```yaml
type: custom:appliance-battery-card
name: Marstek batteries
model: marstek_venus_e3
count: 2
entity_soc: sensor.soc_batteries
entity_power: sensor.batteries_power
capacity_kwh: 10.24
max_power: 5000
```

[← All cards](../../README.md#the-cards)


## Anker SOLIX X1-H three-phase (A5103 + A5220)

`model: anker_solix_x1_h3`: graphite/silver straight frontal drawing of the X1-H (5/8/10/12 kW three-phase power
module) with A5220 battery modules. `x1_modules: 1..6` specifies the actual installed battery-module count, not a
count inferred from SOC; above three modules a second stack appears, as in the
[OEM A5220 installation dimensions](https://support.ankersolix.com/s/article/Anker-SOLIX-X1-Battery-Module-X1-B5-H-X1-B5-H0-User-Guide).
The central display and readable charge tile show the actual mapped aggregate SOC only; individual battery modules do not invent separate
charge levels or displayed PV/home readings. The direction cue appears adjacent to the unit only while valid measured
power indicates charge or discharge. Unknown or unavailable power is not considered idle, and no nominal default capacity,
estimated energy or time remaining is invented.

```yaml
type: custom:appliance-battery-card
model: anker_solix_x1_h3
x1_modules: 3
entity_soc: sensor.my_x1_soc
entity_power: sensor.my_x1_battery_power
invert_power: true # only if the actual sensor is positive for discharge; set false explicitly if positive for charge
```

Use your actual local HA Modbus or community-integration sensor names. Alternatively map both nonnegative
`entity_charge_power` and `entity_discharge_power` (W, kW or MW); one missing, duplicate, invalid or simultaneous
opposite flow is ambiguous, so no direction is displayed. With a signed sensor, explicitly choose its sign convention.
No automatic device actuation or inferred inverter-only states. The optional energy and solar tiles require real sensor
values; an incomplete solar group is not summed as if its absent readings were zero.

References: [OEM X1 three-phase support](https://support.ankersolix.com/s/product/a08J1000000XoMBIA0/anker-solix-x1-hybrid-energy-storage-system-three-phase),
[OEM three-phase front photo](https://support.ankersolix.com/sfc/servlet.shepherd/version/renditionDownload?contentId=05TJ1000003FnCS&operationContext=CHATTER&rendition=ORIGINAL_Png&versionId=068J1000000X5J9),
[UK system catalogue](https://www.ankersolix.com/uk/x1-energy-storage-system-hes), [real HA Modbus owner report #438](https://github.com/thomluther/ha-anker-solix/discussions/438),
[actual X1 community integration #5066](https://github.com/springfall2008/batpred/issues/5066), and
[community support/model list](https://github.com/thomluther/ha-anker-solix) (A5103 system export confirmed in
[`SolixSiteType`](https://github.com/thomluther/ha-anker-solix/blob/main/custom_components/anker_solix/solixapi/apitypes.py)).
Current cloud MQTT support is partial and Modbus owner reports warn of scaling/sign differences. This artwork is not
a claim of direct device transport, full inverter functionality, or per-module telemetry. A5101/A5102 and AE113 exact
variants remain held pending corresponding real owner/entity evidence; no separate inverter card is introduced.

[Original X1-H actual state capture (mixed V1/X1 evidence)](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/b9ab386abf439b4569af9bababe41b7c4159f3a2/docs/anker-v1-x1-states.gif). The separate V1 charger and Solarbank ranges are not included in this battery-card consolidation.

## Other verified native battery fronts

- [Anker SOLIX portable power stations](../anker-portable-scope.md): C300X, C1000 Gen 2, C2000 Gen 2 and F3000, exact UK socket geometry and labelled independent ports. No passthrough inference.
- [Tesla Powerwall 2 / 3](tesla-powerwall.md): explicit site or supported independent unit scope.
- [SolarEdge Home Battery 400V / 48V](../solaredge-batteries-scope.md): actual individual 400V or explicitly configured 48V stack scope, no aggregate-to-unit attribution.

[Combined category scope and validation](battery-category-consolidation.md).
