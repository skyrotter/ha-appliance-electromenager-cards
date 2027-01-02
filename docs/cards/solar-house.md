# Solar house (energy flow)

See [Victron individual energy-component fronts](../victron-components-scope.md) for scoped GX, inverter/charger, MPPT and battery-monitor sensor telemetry.

<p align="center"><img src="../solar-house.gif" width="480" alt="Animated solar house: midday export, EV charger and water heater, night on battery and grid"></p>

`custom:appliance-solar-house-card`: an animated diagram of a photovoltaic installation: solar panels on the roof, the electrical panel / inverter in the house, a home battery, the grid (electricity poles) and, optionally, an EV charger, a water heater (solar diverter) and a heat pump (outdoor unit on the left wall, its fan spins while it runs).

- **Animated energy flows**: glowing dots move along the cables in the real direction of the energy, faster when the power is higher (`max_power`, 6000 W by default, is full speed). Colour = source of the energy: yellow (sun), green (battery), purple (grid).
  - panels → house; house → battery (charging) or battery → house (discharging); house → grid (export) or grid → house (import); house → EV charger; house → water heater; house → heat pump.
- **Live legends** on each element (production, battery level and power, import / export, house, EV, water heater, heat pump) and **tiles** below. The **Solar share** tile shows the part of the house consumption covered by the solar production (production ÷ consumption, at most 100 %), e.g. `47 %` and `782 W from solar` for 782 W of production and 1.65 kW consumed; it only shows while the panels produce.
- **Day / night** from `sun.sun` (or from the production): blue sky with sun, or night sky with moon and lit windows. The panels shine while producing, the battery level fills up (orange below 30 %, red below 15 %).
- Status badge: **Self-powered**, **Exporting** or **Drawing from grid**.
- Updates automatically whenever one of the entities changes.

| Option | Description |
| --- | --- |
| `entity_solar` | Solar production (W or kW) |
| `entity_home` | House consumption (optional: otherwise computed = production + import + discharge − export − charge − EV − water heater − heat pump). A negative value (for example a current clamp that swings around 0) is shown as 0, unless `show_negative: true` |
| `entity_battery_power` | Battery power, + = charging, − = discharging (`battery_invert: true` if your sensor is the other way round) |
| `entity_battery_charge`, `entity_battery_discharge` | Instead of `entity_battery_power`: two separate sensors, charge power and discharge power (both positive, many inverters give them like this). The card uses charge − discharge. Same for each battery with `entity_battery_2_charge` / `entity_battery_2_discharge`, `entity_battery_3_…` |
| `entity_battery_soc` | Battery level (%) |
| `entity_grid` | Grid power, + = import, − = export (`grid_invert: true` to invert); or `entity_grid_import` + `entity_grid_export` (two positive sensors) |
| `entity_ev`, `entity_water_heater`, `entity_heat_pump` | Optional: EV charger, water heater and heat pump power (shown only if set). If `entity_home` already includes them, the house figure stays as your sensor gives it |
| `battery_capacity` | Optional: **total capacity of the battery(ies) in kWh** (e.g. `10`). With it, a tile shows the **time left**: *Empty in* while discharging (down to `battery_min_soc`) or *Full in* while charging (up to 100 %), computed from the charge level, the capacity and the current battery power (`3 h 20`, `42 min`, `> 48 h`) |
| `battery_min_soc` | Optional (default 0): the **discharge floor in %** that the battery should not go below; the *Empty in* time counts down to this level |
| `entity_backup` | Optional: power (W) of the **backup / EPS output** of a hybrid inverter (Growatt, Deye, Huawei, Sungrow…). Adds a shield pill on the house (lit from 10 W) and a **Backup** tile |
| `entity_offgrid` | Optional: **off-grid status**, a `binary_sensor` (`on` / `true`) or an inverter text state (`off_grid`, `island`, `eps`, `backup`, `active`). While active, the status badge shows **Off-grid**, the backup pill gets an orange outline and the tile says *Off-grid* |
| `entity_car_soc` | Optional: the car's battery level (%), shown with the EV charger power in the legend (`74 % · 7.4 kW`) and in the EV tile; orange below 20 %, red below 10 % |
| `show_negative` | `true` shows negative values with their sign: the house consumption as it is (for example `-8 W`) and the grid with `+` import / `-` export (instead of the value without sign and the Import / Export label). Default `false` |
| `max_power` | Power at which the dots reach full speed (W, default 6000) |
| `show_tiles`, `show_status`, `animations`, `labels`, `illustration_size`, `transparent`, `language` | Usual options |

```yaml
type: custom:appliance-solar-house-card
name: Solar house
entity_solar: sensor.solar_power
entity_battery_power: sensor.battery_power      # + = charging
entity_battery_soc: sensor.battery_level
entity_grid: sensor.grid_power                  # + = import, − = export
entity_ev: sensor.wallbox_power                 # optional
entity_car_soc: sensor.car_battery_level        # optional: car level next to the charger
entity_water_heater: sensor.water_heater_power  # optional
entity_heat_pump: sensor.heat_pump_power        # optional
entity_backup: sensor.inverter_eps_power          # optional (backup / EPS output)
entity_offgrid: binary_sensor.inverter_off_grid  # optional (off-grid status)
```

**Add it to a dashboard**: edit the dashboard → *Add card* → search for "Solar house" (or *Appliance – Single card* then pick the type), choose the entities in the visual editor. In YAML: *Add card* → *Manual*, paste the example above and replace the entity ids with yours.

## Several batteries

<p align="center"><img src="../solar-batteries.gif" width="460" alt="Solar house with two home batteries side by side"></p>

Up to **3 batteries** are drawn side by side:

- `battery_count` (1 to 3): with the combined sensors of `entity_battery_power` / `entity_battery_soc` (total power, average charge), every battery shows the same level.
- **One entity per battery** (optional): `entity_battery_2_power`, `entity_battery_2_soc`, and `entity_battery_3_power`, `entity_battery_3_soc`. `entity_battery_power` and `entity_battery_soc` are then battery 1. Each battery shows its own charge level (and its percentage) and its own charging bolt; the legend and the flow use the **sum of the powers** and the **average level**.

```yaml
type: custom:appliance-solar-house-card
entity_solar: sensor.pv_power
entity_battery_power: sensor.venus_1_battery_power
entity_battery_soc: sensor.venus_1_battery_soc
entity_battery_2_power: sensor.venus_2_battery_power
entity_battery_2_soc: sensor.venus_2_battery_soc
```

[← All cards](../../README.md#the-cards)

## Individual Fronius inverter (optional)

Select an exact Fronius `model` instead of the default site-wide diagram and map that individual inverter's own AC power and optional status sensor. The view shows only reported AC measurements and status, not grid/battery/PV direction. See the [exact models, entity mapping and support boundaries](../fronius-inverters-scope.md).

SolarEdge individual-inverter model choices are also available in the same opt-in model mode; see the [exact SolarEdge models and local entity mapping](../solaredge-inverters-scope.md). Use individual AC power/status only, not cloud/site totals.

### GoodWe individual inverter models

The GoodWe model range uses the same individual-inverter artwork mode as Fronius and SolarEdge, separate from the default house/site flow scene. See [GoodWe exact scope and entity mappings](../goodwe-inverters-scope.md).

<p align="center"><img src="../roadmap-goodwe-motion.gif" width="600" alt="GoodWe individual inverter measured AC activity"></p>
SMA Sunny Boy, Sunny Tripower and Sunny Boy Storage exact regional cabinet choices also use the opt-in individual inverter display. See [SMA native measurement scope, model ledger and actual animation](../sma-inverters-scope.md). They are read-only, not a site diagram or inverter configuration tool.

### SolaX individual inverter models

The following native SolaX local API models reuse the individual inverter artwork mode, separate from the site scene. See [exact models and native entity mapping](../solax-inverters-scope.md).

<p align="center"><img src="../roadmap-solax-motion.gif" width="600" alt="SolaX individual inverter measured AC activity"></p>

## Consolidated verified individual inverter and component category

<p align="center"><img src="../solar-house-verified-category.gif" width="840" alt="Actual six-brand solar-house individual-inverter and component card renderings with reported measurement cues"></p>

The model selector includes **106 new exact physical model options** across the Fronius (5), SolarEdge (3), GoodWe (14), SMA (21), SolaX (9), Victron (40), KOSTAL (6), Enphase (3) and Hoymiles (5) ranges. The original default site-wide diagram, flows, optional site batteries and other legacy features remain unchanged. For an individual portrait, map actual per-device entities only; never assign a system/site total to a physical component. No charge, export, grid direction, PV generation or appliance control is inferred from a device state or nonzero AC reading. Native portrait modes accept explicit compatible sensor mappings and read-only entity details; they do not reuse old site action configuration or expose actuator commands. Different integrations retain their exact distinct supported report modes, native AC/PV channels and model-specific fields.

These are exact source-backed scopes; regional and integration exclusions are in the manufacturer guides. Victron's GX, VE.Bus/RS, solar charger and DC monitor components remain in this card because their individually scoped implementation was already part of the solar-house staged branch; no standalone battery, meter or gateway card is added or replaced. The earlier Fronius #1198 and separate staged branches remain unchanged. When submitting this category, reconcile overlapping existing PRs and remove duplicate changes by exact model key, preserving all independently merged source. All preview media are rendered from the tested card using synthetic reported states, not live appliance validation.

### Hoymiles HMS-2T microinverters

Choose the rating printed on the inverter. Check the [Hoymiles model list](https://www.hoymiles.com/product/microinverter/hms-600-700-800-900-1000-2t/) and the [EU data sheet, pages 1 and 2](https://www.choicell.de/wp-content/uploads/2023/11/Datasheet_HMS-6007008009001000_EU_EN_V202302-1.pdf). These models share a silver face, black mounting bracket and two input pairs. The drawing represents the 261 × 180 mm housing with shortened leads. The Wi-Fi W variants and other input counts are outside this range.

| EU model | Model key |
|---|---|
| HMS-600-2T | `hoymiles_hms_600_2t` |
| HMS-700-2T | `hoymiles_hms_700_2t` |
| HMS-800-2T | `hoymiles_hms_800_2t` |
| HMS-900-2T | `hoymiles_hms_900_2t` |
| HMS-1000-2T | `hoymiles_hms_1000_2t` |

Use [OpenDTU's two-input HMS driver](https://github.com/tbnobody/OpenDTU/blob/9ea7f065dc5eced56b066d19b45057d354ad255b/lib/Hoymiles/src/inverters/HMS_2CH.cpp#L24-L54) and Home Assistant MQTT discovery. Under **OpenDTU · Power (AC, W)** select the individual inverter's **Power** sensor. Confirm the serial number on the label. The example entity ID is a placeholder.

```yaml
type: custom:appliance-solar-house-card
model: hoymiles_hms_800_2t
entity_opendtu_inverter_power: sensor.my_hms_800_power
```

[OpenDTU discovery](https://github.com/tbnobody/OpenDTU/blob/9ea7f065dc5eced56b066d19b45057d354ad255b/src/MqttHandleHass.cpp#L142-L186) assigns the AC reading the unique ID `<inverter serial>_ch0_Power`. CH1 and CH2 report DC inputs. The DTU's own AC Power sensor combines multiple inverters. Leave the mapping empty if only the total is available. Where Home Assistant exposes registry metadata, the card checks the MQTT platform and the serial prefix and channel in the unique ID. Without that metadata, verify the sensor manually.

The AC symbol pulses only for positive measured power. A steady blue symbol preserves this indication under reduced motion. Zero displays as 0 W. Negative, malformed, missing and unavailable readings show a dash. Only an explicit unavailable report adds an unavailable badge. MQTT can retain an old reading, so the display cannot establish connectivity, production mode or physical LED state. No OpenDTU buttons or settings are exposed.

![Five Hoymiles fronts rendered with synthetic readings at 320 px and unavailable at 160 px under reduced motion](../hoymiles-hms-fronts.png)

[Watch the built HMS-800-2T and Enphase IQ8AC cards with synthetic reports of zero, two power levels and unavailable (GIF)](../hoymiles-enphase-motion.gif)

### Enphase IQ8 microinverters

Choose the code on your microinverter. These UK models share a black housing with a curved left side, four mounting tabs and right-hand connectors. Each drawing carries the matching model label.

| Enphase UK product and front reference | Model key |
|---|---|
| [IQ8MC-72-M-INT](https://enphase.com/en-gb/store/microinverters/iq8-series/iq8mc-microinverter) | `enphase_iq8mc_72_m_int` |
| [IQ8AC-72-M-INT](https://enphase.com/en-gb/store/microinverters/iq8-series/iq8ac-microinverter) | `enphase_iq8ac_72_m_int` |
| [IQ8HC-72-M-INT](https://enphase.com/en-gb/store/microinverters/iq8-series/iq8hc-microinverter) | `enphase_iq8hc_72_m_int` |

In the visual editor select **Enphase · Power (AC, W)** and choose the **Inverter SN** sensor whose serial matches your label. Replace the example ID below with that entity.

```yaml
type: custom:appliance-solar-house-card
model: enphase_iq8ac_72_m_int
entity_envoy_inverter_power: sensor.inverter_123456789012
```

[Home Assistant's Envoy guide](https://github.com/home-assistant/home-assistant.io/blob/f2e2a0defcf1bb7b1594f73d175e965550cfdd60/source/_integrations/enphase_envoy.markdown#L147-L169) distinguishes this individual sensor from gateway production. The latter sums multiple inverters. Leave the mapping empty if only the total is available. Avoid lifetime maximum, DC and energy sensors. The card ignores inherited site and status fields. When available, it checks the integration platform and [bare serial identifier](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/enphase_envoy/sensor.py#L1569-L1586). Without registry metadata the owner must verify the sensor manually. Envoy identifies the device generically as an inverter, so confirm the exact SKU separately.

The AC symbol pulses for positive [last reported power](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/enphase_envoy/sensor.py#L90-L98) and stays still with reduced motion. A report may lag physical output. Zero remains 0 W. Missing, negative, invalid or unavailable readings show a dash. Only an explicit unavailable report adds a status badge. The card makes no claim about current operating mode, gateway connectivity, grid flow or physical LEDs.

![Built card in Chromium with synthetic 245 W readings at 320 px and unavailable sensors at 160 px, reduced motion](../enphase-iq8-fronts.png)

### KOSTAL PLENTICORE plus G1

Choose the rating printed on your inverter. The [manufacturer's G1 data sheet](https://www.kostal-solar-electric.com/fileadmin/downloadcenter/kse/DB/PLENTICORE-G1/DB_PLENTICORE-plus_en.pdf) shows the graphite and lime cabinet on page 1 and six power classes on pages 2–3. All share the same 405 × 563 mm front. G2, G3, BI and PIKO variants are outside this profile.

| Rating in kW | Model |
|---|---|
| 3.0 | `kostal_plenticore_plus_g1_3_0` |
| 4.2 | `kostal_plenticore_plus_g1_4_2` |
| 5.5 | `kostal_plenticore_plus_g1_5_5` |
| 7.0 | `kostal_plenticore_plus_g1_7_0` |
| 8.5 | `kostal_plenticore_plus_g1_8_5` |
| 10 | `kostal_plenticore_plus_g1_10` |

```yaml
type: custom:appliance-solar-house-card
model: kostal_plenticore_plus_g1_4_2
entity_inverter_ac_power: sensor.example_ac_power
entity_inverter_status: sensor.example_inverter_state
```

Replace both examples with sensors from one [Home Assistant KOSTAL PLENTICORE integration](https://www.home-assistant.io/integrations/kostal_plenticore/) device. Use [AC Power](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/kostal_plenticore/sensor.py#L116-L124) (`devices:local:ac`, `P`) and [Inverter State](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/kostal_plenticore/sensor.py#L43-L52) (`devices:local`, `Inverter:State`). The card checks available [registry identifiers](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/kostal_plenticore/sensor.py#L862-L870). Confirm the rating and device manually.

The AC tile preserves the measurement sign and converts W, kW or MW to watts. A separate AC symbol pulses only with nonzero measured power and an explicit [feed_in or throttled state](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/kostal_plenticore/helper.py#L10-L30). Reduced motion keeps it still. Missing readings remain blank or unknown. No site, PV, export or battery flow is calculated. The physical screen stays neutral and the card sends no commands.

Chromium captures use synthetic reports for measured AC, standby and unavailable.

![360 pixel cards](../kostal-g1-360.png)
![160 pixel cards](../kostal-g1-160.png)
