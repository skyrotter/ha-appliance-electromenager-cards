# SMA individual inverter models — bounded UK/EU WebConnect family

Twenty-one exact device choices in the existing individual inverter mode of the solar house card. The original front faces reflect actual OEM cabinet dimensions, red/blue/white-black finishes, visible physical branding, fasteners and static interface lenses. Identical OEM shell/finish variants deliberately share artwork and remain independently named exact SKUs. No physical LED, fan, screen, switch, battery, configuration or PV/grid-flow state is reconstructed.

![Actual rendered SMA device cards and measured-state animation](sma-inverter-states.gif)

## Manual individual entity binding (read-only)

```yaml
type: custom:appliance-solar-house-card
model: sma_sb3_6_1av_41
entity_inverter_ac_power: sensor.your_inverter_grid_power
entity_inverter_status: sensor.your_inverter_status
```

```yaml
type: custom:appliance-solar-house-card
model: sma_sbs5_0_10
entity_inverter_status: sensor.your_storage_operating_status_general
# Optional only if a separately measured individual AC power entity exists:
entity_inverter_ac_power: sensor.your_storage_individual_ac_power
```

Map **the specific device's** own actual AC power sensor (W/kW/MW); do not map metering power, total home/plant, combined battery, HVAC or grid-import/export sensors. Native SMA Solar's solar inverter grid_power is the inverter's measured total AC power, not whole-site consumption; pv_power may report AC-side panel production but this card does not infer its origin. For Storage map only a separately confirmed *individual inverter* AC active-power sensor where present (e.g. already provisioned read-only Modbus), not the battery inverter's Energy Meter mirrored registers/total charge/discharge or attached battery SoC. The card can display status alone. Signed measured values are retained as reported without any import/export/charge inference. Valid zero is zero; malformed, missing and wrong-unit/domain measurements are unknown.

The optional individually mapped status sensor displays the actual native raw state with a translated “Reported status” label (not a synthesized operating or grid status). The neutral AC sine marker animates only when a valid nonzero individual AC measurement and known normal reported state are present, or if no status sensor was mapped at all. Unknown, warning/error, standby, off or unavailable status never enables motion. No physical LED changes or direction indication. The default house/site diagram and all prior Fronius/SolarEdge options are unchanged. The SMA front modes ignore remote action/extra control mappings; clicking the portrait or tile only opens more-info. Reduced motion or animations: false stops repeated movement.

## Exact hardware and source ledger

| Model key suffix | Verified marketed SMA SKU/finish | OEM reference |
| --- | --- | --- |
| sb1_5_1vl_40 | SB1.5-1VL-40 red | [Small Sunny Boy operating manual](https://files.sma.de/downloads/SBxx-1VL-40-BE-en-19.pdf), [WebConnect and type designations](https://files.sma.de/downloads/SBxx-1VL-40-DS-de-52.pdf#page=3) |
| sb2_0_1vl_40 | SB2.0-1VL-40 red | Same exact small-family datasheet; 460 × 357 mm front |
| sb2_5_1vl_40 | SB2.5-1VL-40 red | Same exact small-family datasheet |
| sb3_0_1av_40 | SB3.0-1AV-40 red | [2017 OEM datasheet](https://files.sma.de/downloads/SB30-50-DEN1721-V24web.pdf), [OEM front guide](https://files.sma.de/downloads/SBxx-1AV-40-IS-xx-15.pdf#page=1) |
| sb3_6_1av_40 | SB3.6-1AV-40 red | Same exact 435 × 470 mm family |
| sb4_0_1av_40 | SB4.0-1AV-40 red | Same exact family |
| sb5_0_1av_40 | SB5.0-1AV-40 red | Same exact family |
| sb3_0_1av_41 | SB3.0-1AV-41 red | [2025 exact Sunny Boy datasheet](https://files.sma.de/assets/278585.pdf), [OEM product](https://www.sma.de/en/products/solarinverters/sunny-boy-30-36-40-50-60) |
| sb3_6_1av_41 | SB3.6-1AV-41 red | Same exact 435 × 470 mm family |
| sb4_0_1av_41 | SB4.0-1AV-41 red | Same exact family |
| sb5_0_1av_41 | SB5.0-1AV-41 red | Same exact family |
| sb6_0_1av_41 | SB6.0-1AV-41 red | Same exact family |
| stp3_0_3av_40 | STP3.0-3AV-40 blue | [2025 exact 3–6 kW datasheet](https://files.sma.de/assets/278599.pdf), [OEM product](https://www.sma.de/en/products/solarinverters/sunny-tripower-30-40-50-60) |
| stp4_0_3av_40 | STP4.0-3AV-40 blue | Same exact 435 × 470 mm family |
| stp5_0_3av_40 | STP5.0-3AV-40 blue | Same exact family |
| stp6_0_3av_40 | STP6.0-3AV-40 blue | Same exact family |
| stp8_0_3av_40 | STP8.0-3AV-40 blue | [Exact 8–10 kW OEM manual](https://files.sma.de/downloads/STP8-10-3AV-40-BE-en-19.pdf), [OEM WebConnect datasheet](https://files.sma.de/downloads/STP8-10-3AV-40_Delta-IT-DS-en-40.pdf) |
| stp10_0_3av_40 | STP10.0-3AV-40 blue | Same exact 460 × 497 mm family |
| sbs3_7_10 | SBS3.7-10 white/black | [OEM exact cabinet/front](https://files.sma.de/downloads/SBSxx-10-IS-xx-19.pdf#page=1), [535 × 730 mm datasheet](https://files.sma.de/downloads/SBSxx-10-DS-en-31.pdf#page=3), [OEM WebConnect manual](https://files.sma.de/downloads/SBSxx-10-BE-en-18.pdf) |
| sbs5_0_10 | SBS5.0-10 white/black | Same exact Storage 3.7/5.0/6.0 family |
| sbs6_0_10 | SBS6.0-10 white/black | Same exact family |

All model keys begin sma_. These are UK/EU 230 V model designations, not US/AU suffix substitutions. [SMA UK G100 manufacturer declaration](https://files.sma.de/downloads/HK_ENA_EREC_G100_en_14.pdf#page=5) confirms exact small Sunny Boy, -40 and -41 Sunny Boy, and 3–10 kW Tripower WebConnect families. [SMA functionality matrix](https://files.sma.de/assets/280219.pdf#page=1) lists WebConnect version/firmware distinctions. Use only already configured provisioned local entities; no firmware, configuration or security changes are requested.

## Home Assistant capability evidence

- [Official SMA Solar](https://www.home-assistant.io/integrations/sma/) supports locally polled WebConnect solar and battery inverters with sensor-only telemetry; official [Core sensor implementation](https://github.com/home-assistant/core/blob/dev/homeassistant/components/sma/sensor.py) and [pysma WebConnect map](https://github.com/kellerza/pysma/blob/main/src/pysma/definitions/webconnect.py) define status and individual AC readings. [Core's test fixture](https://github.com/home-assistant/core/blob/dev/tests/components/sma/__init__.py) identifies Sunny Boy 3.6. Older [pysma release](https://pypi.org/project/pysma/0.6.6/) explicitly tested Sunny Boy 1.5.
- Owners report native integration for exact SB3.6-1AV-40 ([Core issue #186687](https://github.com/home-assistant/core/issues/186687); stale reporting limitation), exact SB3.0-1AV-41 ([Core issue #109919](https://github.com/home-assistant/core/issues/109919)), and SB6.0-1AV-41 ([owner report](https://community.home-assistant.io/t/list-of-most-mature-solar-inverter-integrations/686328)). The other exact OEM-certified WebConnect members are documented protocol-family support, not separately physically tested.
- Exact STP6.0-3AV-40 and SBS5.0-10 owner-confirmed local integration use ([HA community report](https://community.home-assistant.io/t/how-to-integrate-sma-homemanager-2/511128/10)); the [SBS3.7-10 Core report](https://github.com/home-assistant/core/issues/109919) verifies prior integration and cautions about intermittent firmware/login support. Exact SBS6.0 owner reports individual inverter active-power readout using existing HA Modbus ([owner thread](https://community.home-assistant.io/t/modbus-write-register-settings-sma-battery-invertor-using-service-modbus-write-register/325668?page=2)); this card only uses observed/read values and does not guide or perform any writes.
- Excluded/held: Sunny Boy Storage 2.5 (OEM WebConnect but no exact verified successful HA sensor binding in this pass); Sunny Island (owner Modbus reports vary by hardware and exact successful per-device evidence is insufficient); older TL inverters without local WebConnect, Tripower X and Sunny Boy Smart Energy ennexOS families (not supported by native integration), CORE1/large commercial SKUs (not assessed for exact compatible firmware/front), Energy Meter/Sunny Home Manager (not individual inverters). No claim of blanket hardware or firmware compatibility. No live appliance was contacted.

## Prerequisite and scope

The SMA incremental branch starts from the exact existing shared individual Fronius/SolarEdge inverter prerequisite merge, remote commit 2179cbab36e83b6d3d3c36e57616c2dc8096ae2c, tree 947eefdb58407816dce829373db7b08cdd5cdd54 (SolarEdge inverter stage 9a0dc457 plus upstream 81a16e04). No GoodWe incremental models or code are included. The existing shared prerequisite must be reconciled/merged before the SMA incremental changes are integrated upstream.
