# Electric meter

`custom:appliance-electric-meter-card`: a generic disc electricity meter (for the French Linky, see the [Linky card](linky.md)). The red disc spins faster with the power, the pulse LED blinks and the odometer shows the index in kWh. Animations can be turned off with `animations: false`.

Every sensor is optional:

`device`: choose the device (or several) and the card finds the entities by itself: `entity_cost`, `entity_power`, `entity_index`, `entity_today`, `entity_tariff`, `entity_peak`, `entity_avg`, `entity_import_t1`, `entity_import_t2`, `entity_export_t1`, `entity_export_t2`, `entity_export`, `entity_voltage`, `entity_current`, `entity_battery`, `entity_power_l1` to `entity_power_l3`, `entity_voltage_l1` to `entity_voltage_l3`, `entity_current_l1` to `entity_current_l3`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

| Option | What it does |
|---|---|
| `entity_power` | power; `W`, `kW`, `MW` are converted. **Without it, the power is derived from the index changes** |
| `entity_index` | total energy index; `Wh`, `kWh`, `MWh` are converted |
| `entity_today` | today's consumption (kWh) |
| `entity_cost` | cost sensor (any currency) |
| `entity_tariff` | current tariff (text sensor, `select`, `input_select`) |
| `entity_power_l1`, `entity_power_l2`, `entity_power_l3` | power per phase (three tiles) |
| `subscribed_power` | subscribed power in kVA: above it the state becomes **Overload** (red alert). `0` = off |
| `power_threshold` | power below this counts as zero (5 W) |
| `illustration_position` | `center` (default), `left` or `right`: the meter sits on one side and all the tiles on the other, in two compact columns |
| `show_status`, `show_power`, `show_today`, `show_index`, `show_cost`, `show_tariff`, `show_phases`, `animations`, `labels`, `language` | |

States: **No consumption**, consuming (the badge shows the power), **Overload**.

```yaml
type: custom:appliance-electric-meter-card
entity_power: sensor.house_power
entity_index: sensor.house_energy_total
entity_tariff: sensor.current_tariff       # optional
entity_power_l1: sensor.power_l1           # optional
subscribed_power: 9                        # optional, kVA
```


## Belgian P1 meter (Landis+Gyr E360-3P)

`model: landis_gyr_e360_3p` shows the Landis+Gyr E360-3P (three-phase) smart meter as a cut-out photo, read through its P1 port. Same options and the same scrolling LCD as the Sagemcom XS212 below, plus:

- the **P+ / P-** indicators of the screen light up with the flow (P+ importing, P- exporting, from the sign of `entity_power`);
- **L1 / L2 / L3** light up for each phase that draws power (`entity_power_l1` to `l3`, otherwise all three while power flows);
- the **sun / moon** of the screen and the printed **active tariff** (1.8.1 / 1.8.2 import, 2.8.1 / 2.8.2 export when exporting) follow `entity_tariff` (`day` / `night`, `1` / `2`, `T1` / `T2`, `high` / `low`...).

```yaml
type: custom:appliance-electric-meter-card
model: landis_gyr_e360_3p
entity_power: sensor.p1_power
entity_index: sensor.p1_energy_import
entity_tariff: sensor.p1_tariff
```

## Belgian P1 meter (Sagemcom XS212)

`model: sagemcom_xs212` shows the Sagemcom / Siconia XS212 smart meter (P1 port) as a cut-out photo. Its LCD scrolls through the available values (OBIS code + value: `1.8.0` total import, `1.8.1` / `1.8.2` import tariff 1 / 2, `2.8.x` export, `1.7.0` power, `32.7` voltage, `31.7` current) and the pulse LED blinks while power flows. Feed it with the sensors of a P1 reader (e.g. HomeWizard):

| Option | Sensor |
|---|---|
| `entity_index` | total import (`1.8.0`) |
| `entity_import_t1`, `entity_import_t2` | import tariff 1 (full) / 2 (reduced) |
| `entity_export`, `entity_export_t1`, `entity_export_t2` | total export / export tariff 1 / 2 |
| `entity_peak`, `entity_avg` | monthly peak demand, average demand |
| `entity_voltage`, `entity_current` | voltage, current |
| `entity_voltage_l1` to `l3`, `entity_current_l1` to `l3` | voltage / current per phase (LCD screens `32.7` / `52.7` / `72.7` and `31.7` / `51.7` / `71.7`; a missing phase, e.g. L2 on a network without neutral, is skipped) |
| `entity_battery` | battery group power |
| `entity_power`, `entity_power_l1` to `l3` | power, power per phase |

`show_tariffs`, `show_peak`, `show_electrics`, `show_battery` hide each group of tiles.

```yaml
type: custom:appliance-electric-meter-card
model: sagemcom_xs212
entity_power: sensor.p1_power
entity_index: sensor.p1_energy_import
entity_import_t1: sensor.p1_energy_import_tariff_1
entity_import_t2: sensor.p1_energy_import_tariff_2
entity_export: sensor.p1_energy_export
entity_peak: sensor.p1_monthly_peak
entity_voltage: sensor.p1_voltage_phase_1
entity_current: sensor.p1_current
```

[← All cards](../../README.md#the-cards)

### Shelly read-only instruments

Select `shelly_plug_pm_gen3_white`, `shelly_plug_pm_gen3_black`, `shelly_em_gen3`, `shelly_pro_em_50` or `shelly_pro_3em`. The Plug PM has no relay. Auxiliary contactors are outside this view. Front is the default. Set `view: side` for an angled view.

```yaml
type: custom:appliance-electric-meter-card
model: shelly_pro_em_50
entity_power: sensor.channel_a_power
entity_index: sensor.channel_a_energy
entity_voltage: sensor.channel_a_voltage
entity_current: sensor.channel_a_current
```

Replace the example IDs with actual [Shelly](https://www.home-assistant.io/integrations/shelly/) or manually mapped sensors. Omit missing channels. Use one measurement point per card, including a single phase or an explicitly reported aggregate on Pro 3EM. Confirm availability in the selected device profile and firmware. Power requires W or kW, energy Wh or kWh, voltage V and current A or mA. No phase totals, power from energy deltas, connectivity, relay position or LED states are inferred. The badge tint responds to a valid nonzero power reading. Zero is a measurement and does not imply disconnection.

### Shelly Pro DIN meters

| Profile | Meter | Measurement point |
|---|---|---|
| `shelly_pro_em_50` | [Pro EM-50](https://kb.shelly.cloud/knowledge-base/shelly-pro-em-50) | One of two single-phase CT channels |
| `shelly_pro_3em` | [Pro 3EM](https://kb.shelly.cloud/knowledge-base/shelly-pro-3em) including [v2](https://www.shelly.com/products/shelly-pro-3em-v2) | Explicit phase, independent channel or reported total |
| `shelly_pro_3em_400` | [Pro 3EM-400](https://kb.shelly.cloud/knowledge-base/shelly-pro-3em-400) | Same mapping with the 400 A kit |
| `shelly_pro_3em_3ct_63` | [Pro 3EM-3CT63](https://kb.shelly.cloud/knowledge-base/shelly-pro-3em-3ct63) | Same mapping with the 63 A assembly |

The front shows the meter. Set `view: side` for an angled view. All three Pro 3EM kits share the meter housing. External transformers are omitted. Kit names do not scale readings. The earlier `shelly_pro_em` and `shelly_pro_3em_v2` keys select EM-50 and 3EM respectively.

```yaml
type: custom:appliance-electric-meter-card
model: shelly_pro_3em_400
entity_power: sensor.phase_a_active_power
entity_index: sensor.phase_a_energy
entity_voltage: sensor.phase_a_voltage
entity_current: sensor.phase_a_current
```

Use real [Home Assistant Shelly](https://www.home-assistant.io/integrations/shelly/) sensor IDs for one measurement point. Available entities depend on the firmware, device profile and enabled diagnostics. Only map reported readings. Omit missing channels. Power accepts W or kW, energy Wh or kWh, voltage V and current A or mA. Use exact unit case. Negative power retains its sign. Zero watts does not imply a disconnected device. A dashboard highlight follows nonzero measured power. Enclosure indicators remain static. No energy deltas, phase totals or relay states are calculated. This view has no built-in contactor, add-on or reset commands.

### Additional Shelly read-only profiles

Use the exact model and explicitly select actual matching sensors through the native [Shelly integration](https://www.home-assistant.io/integrations/shelly/). The card never creates a reading from another measurement or operates a relay.

- `shelly_plus_pm_mini`, `shelly_pm_mini_gen3`, `shelly_em_mini_gen4`: miniature always-on metering cases (not relay controls).
- `shelly_em_gen4`: white EM Gen4 instrument; use one verified channel or total, never an inferred aggregate.
- `shelly_3em_63w_gen3`, `shelly_3em_63t_gen3`: same S3EM-003CXCEU63 model family with the respective wire or flat-terminal physical variants. A separately reported point/phase/total must be mapped; no CT rating scaling or aggregation.
- `shelly_pro_1cb_c10` through `shelly_pro_4cb_c63`: [Shelly Pro CB OEM](https://kb.shelly.cloud/knowledge-base/shelly-pro-cbs) one-, two-, three- and four-pole cases with C10, C16, C25, C32, C40 and C63 printed rating identities. The illustration's orange lever is static, not a reported contact or mechanical trip position. `entity_voltage` accepts only an actual voltage sensor. For diagnostic output use optional `entity_breaker_output` mapping to the actual native Shelly **binary sensor** (POWER class, `cb_output`); on/off indicates reported output, not proof of safety, isolation, trip cause or protection status. Unavailable and unknown remain explicit. No switch-domain mapping, toggle, reset, reclose, custom illustration action, or protection control. Nondiagnostic channels are suppressed. Do not rely on this dashboard for electrical safety.

All profiles default to front and retain an optional `view: side`. Cases, markings, colours and accessories are illustrations. Physical firmware support, sensor enablement, calibration and operation need real-device verification. See [OEM API model documentation](https://shelly-api-docs.shelly.cloud/gen2/Devices/).

### Legacy Shelly EM and 3EM
`shelly_em_gen1` (legacy Shelly EM) and `shelly_3em_gen1` (legacy Shelly 3EM) supplement the prior Gen3/4 and Pro choices. Map explicit real native sensor readings from the intended measurement point/phase or directly reported total. Front default and optional angled case. No relay operation, power from energy inference, aggregation, scaling by clamp rating or physical indicator claims. Earlier Pro CB display-only protection is unchanged.

### Shelly Wave exact device ranges

See [Shelly Wave relay, meter and shutter exact scope](shelly-wave-relays.md) for supported selectors, all explicit model-code aliases, actual entity capabilities, source photos and held variants.

## SONOFF MINI PM and PRO CT

Use individually mapped sensor readings. Confirm the phase or total in Home Assistant. No sums, switch actions, contactor commands or inferred output states are provided. MINI PM is meter-only. The PRO CT dry-contact output is outside this view. Optional index, voltage and current require compatible units and actual exposed entities.

```yaml
type: custom:appliance-electric-meter-card
model: sonoff_mini_1gp
entity_power: sensor.line_power
entity_index: sensor.line_energy
```

Check the actual Matter firmware, Zigbee converter or Modbus sensor mapping before selecting entities.

Front is the default. Set `view: side` for the alternate angle. Model selection only changes the presentation. Hardware support depends on the connected integration.

| Model | Selector | Sales SKU |
|---|---|---|
| [SONOFF MINI-1GP](https://sonoff.tech/products/sonoff-mini-pm-matter-over-wifi-power-meter-non-switch-mini-1gp) | `sonoff_mini_1gp` | 6979033600546 |
| [SONOFF MINI-ZB1GP](https://sonoff.tech/products/sonoff-mini-pm-zigbee-power-meter-mini-zb1gp) | `sonoff_mini_zb1gp` | 6979033600522 |
| [SONOFF PRO-3PCT120](https://sonoff.tech/products/sonoff-pro-ct-3-phase-wi-fi-smart-power-meter-pro-3pct120) | `sonoff_pro_3pct120` | 6979033600997 |

### SONOFF POW Ring

Use `model: sonoff_pow_ring` for the POWCT front view. Set `view: side` for the optional angle. The meter is read-only. Map `entity_power` explicitly to a current power sensor. Optional `entity_index`, `entity_current` and `entity_voltage` must refer to actual measurements from the intended circuit. The clamp direction, contact output and other circuits cannot be inferred from the sign or magnitude of a reading. No retained cloud value proves connectivity. See [SonoffLAN's UIID 190 definition](https://github.com/AlexxIT/SonoffLAN/blob/master/custom_components/sonoff/core/devices.py).

[SONOFF POWCT measured power](../sonoff-pow-ring.gif) — simulated Home Assistant states, including loss of data and recovery.

[Exact consolidated Shelly and SONOFF electric-meter category](electric-meter-category-scope.md): 45 verified selector choices, legacy mapping preserved. The separate mixed manufacturer card categories are not part of this change.
