# UPS

`custom:appliance-ups-card`

**Legacy schematic**: wall socket → tower UPS → protected internet box and NAS. On mains, current flows from the socket through the UPS to the devices. On battery, the socket goes dark with a crossed-out bolt, the screen turns orange, the UPS beeps and current flows from the battery only. The battery seen through the side panel follows `entity_charge`, the 5-LED bar follows `entity_load`, the screen shows the charge and the input voltage (runtime when on battery).

States: on mains, charging, on battery, low battery, off and unavailable. The state is read from the **NUT** integration status: the raw codes of `sensor.<ups>_status_data` (`OL`, `OB`, `LB`, `CHRG`, `DISCHRG`, `RB`, `OVER`, `OFF`…) or the plain text of `sensor.<ups>_status` (`Online`, `On Battery`…). A `binary_sensor` also works (on = mains present). For legacy models without either, input voltage decides (below `mains_min` = on battery). Alerts: low battery (`LB` or charge below `battery_low`), overload (`OVER` or load above `load_max`), replace the battery (`RB`).

## Options

`device`: choose the device (or several) and the card finds the entities by itself: `entity_energy`, `entity`, `entity_charge`, `entity_runtime`, `entity_load`, `entity_power`, `entity_input_voltage`, `entity_output_voltage`, `entity_battery_voltage`, `entity_nominal_power`, `entity_beeper`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

Every value tile can be hidden with its `show_…` option, and `language: fr|en|de|it|es|nb|nl|pl|ro|ru|sr|sr-Latn` forces the language.

- `model` (optional): the default drawing (socket → tower UPS → box and NAS), or a photo of the UPS instead of the drawn tower: `cyberpower_vp1000` (CyberPower VP1000ELCD: the charge is shown over its screen and the power button is the status light) `apc_bx950` (APC Back-UPS 950: the "On Line" light follows the state, no screen), `eaton_5sc` (Eaton 5SC tower: the charge is shown over its blue screen and the power button is the status light) or `eaton_3s` (Eaton 3S power strip UPS: its green light follows the state, no screen)
- `model` also has the [UniFi UPS](#unifi-ups): `unifi_ups_tower`, `unifi_ups_2u`, `unifi_ups_2u_pro`, and the [UniFi USP PDU Pro](#unifi-usp-pdu-pro), `unifi_usp_pdu_pro`. The visual editor lists all models
- `entity` (NUT status sensor or binary_sensor)
- `entity_charge` (battery %)
- `entity_runtime` (s, min or h)
- `entity_load` (%)
- `entity_power` (W)
- `entity_input_voltage`
- `entity_output_voltage`
- `entity_energy`
- `entity_battery_voltage` (V: NUT `battery.voltage`), `entity_nominal_power` (W: NUT `ups.realpower.nominal`), `entity_beeper` (the buzzer state as text, e.g. NUT `ups.beeper.status`: shown as is)
- `extra_tiles`: a list of `{ entity, name, icon }` shown as extra tiles after the others, in the same style. `name` and `icon` are optional (default: the friendly name and the icon of the entity); a plain entity id is also accepted. Tap opens the entity's more-info; a tile whose entity is missing or `unavailable` is hidden. Example: `extra_tiles: [{ entity: sensor.proxmox_last_backup, name: Last backup, icon: mdi:backup-restore }]`
- `battery_low` (default 20 %)
- `load_max` (default 90 %)
- `mains_min` (default 100 V)
- `animations` (default true)
- `show_status`, `show_charge`, `show_runtime`, `show_load`, `show_power`, `show_voltage`, `show_energy`, `show_battery_voltage`, `show_nominal_power`, `show_beeper`

## APC, CyberPower and Eaton portraits

This local UPS catalogue represents 241 exact SKU choices (106 APC, 52 CyberPower, 83 Eaton), with verified shared housings for regional/rear-only and rating variants; it is not the complete global or historical catalogue. The first 17 choices were independently tested before the APC expansion; the four [Eaton 5SC towers](eaton-5sc.md) and four [5SC rack models](eaton-5sc-rack.md) use manual NUT status, charge and load mappings. See the [model coverage and remaining catalogue](../ups-model-coverage.md). The original BX950, VP1000ELCD, Eaton 3S/5SC and UniFi/PDU selectors remain available. The [Eaton model evidence ledger](../ups-eaton-exact-model-evidence.csv) identifies each exact source-supported model: 5SC towers and rack models, regional 3S sockets, both 5E USB generations, 5PX and 9PX rack depths/heights, including supported exact model/Netpack/marine/Li-ion identifiers. No USB communications are invented for the non-USB 3S/5E models. The 3S sockets are physical static art, never powered-outlet controls. Each reviewed reference has its fixed OEM finish (white/black Eaton 3S; other models black/charcoal), including silver/black SMT rack hardware, silver-face/black-body CyberPower PRL lithium rack units and black/silver Eaton rack units; regional plugs, ratings, colours and hardware revisions are not assumed to be interchangeable. Exact model keys, OEM product names and raw SKU names are accepted for the new portraits. The older `apc_bx950` remains the original photo, not the modern BX950MI. The older `cyberpower_vp1000` photo is preserved, distinct from the exact original-SVG `cyberpower_vp1000elcd` choice. A complete [CyberPower exact SKU evidence ledger](../ups-cyberpower-exact-model-evidence.csv) records 47 reviewed UK/EU/global-market models, including the retained VP1200ELCD; C variants are not assumed to expose their cloud service or NMC through HA.

Choose a drawing in the editor or set `model`. The [5SC towers](eaton-5sc.md) and [5SC rack models](eaton-5sc-rack.md) default to front and use their own raw NUT mapping. The following general mapping guidance applies to the previous 233 portraits. All 241 exact original-SVG choices provide a **straight-on front** and optional angled view. Set `view: front` to show the documented physical front/control face (for APC BE strip and Eaton 3S variants, a straight-on view of the actual top connector face). Select `view: side` for the established three-quarter/perspective view; omitted or unrecognized `view` preserves the established angled view for existing configurations. On the front rendition, visible controls, grille, casing and regional outlet geometry are shared with the verified original drawing. Top/side/disconnected sockets or connectors that cannot be seen head-on are omitted; a different depth alone does not imply a different front face. The mapped card indicators and measurements remain unchanged. UniFi's existing UPS and PDU drawings already face front. Original legacy photo keys retain their existing photographs and behavior; the precise SVG options now provide front views for their verified modern equivalents only. Map an existing [NUT](https://www.home-assistant.io/integrations/nut/) status sensor, an [APC UPS Daemon](https://www.home-assistant.io/integrations/apcupsd/) status sensor where supported, or a binary source sensor explicitly verified to mean on = line and off = battery. Do not map a mere online/power-present binary signal if off can also mean the UPS is shut down. Explicit entity mappings take precedence over device discovery. Prefer raw `ups.status` codes. `OL` indicates mains and `OB` indicates battery. Conflicting codes, bypass, alarm, forced shutdown (`FSD`) without an actual OFF flag, and missing source data show unavailable. `FSD` is a shutdown flag, not proof the UPS has switched off. Reported FSD/ALARM/BYPASS and LB warnings remain visible; contradictory charging/discharging flags do not imply charging. Use APC's actual ONLINE/ONBATT status or an explicitly normalized source sensor. A voltage, charging flag or low charge alone cannot establish the source. Legacy drawings keep their existing behaviour.

On the new portraits the upper bar shows battery charge and the blue lower bar shows load. Supply percentage sensors. Load above 100% fills the bar and the tile retains the reading. The BR1500GI uses a standalone portrait with a simplified real-charge readout. No fictional connected modem, NAS, wall-power cut or powered outlet is drawn. The hardware displays and ports are illustrative. No downstream device or powered outlet is inferred. Use non-negative real power in W or kW, never apparent power in VA. Numeric values must be finite and malformed/contradictory units are withheld; zero is valid and missing meter data is not an assumed zero. Explicit unitless mappings use the documented field units (charge/load %, runtime seconds, voltage V, power W). Voltage mV/kV and current mA are converted; runtime recognizes seconds/minutes/hours. No new controls are added.

Check the [NUT hardware list](https://networkupstools.org/historic/v2.8.5/stable-hcl.html) and the actual driver, firmware and exposed sensors. For [SNMP](https://www.home-assistant.io/integrations/snmp/) use a separately configured HA sensor with verified units and normalized status. The card does not query a network card or accept credentials. A model listing does not guarantee telemetry. New choices do not issue service calls or contact a UPS, network card, or NUT server directly. The data belongs to the configured HA entity, not an inferred hardware screen. Browser fixtures simulate state only; physical-device or live HA validation has not been performed.

| Model | Housing reference | Mapping |
|---|---|---|
| `apc_bx1200mi` | [BX1200MI](https://www.se.com/uk/en/product/BX1200MI/) | Verify actual entity and adapter |
| `apc_be850g2_uk` | [BE850G2-UK](https://www.se.com/uk/en/product/BE850G2-UK/) | Verify actual entity and adapter |
| `apc_smt1500i` | [SMT1500I](https://www.se.com/au/en/product/SMT1500I/) | Verify actual entity and adapter |
| `apc_smt1500rmi2u` | [SMT1500RMI2U](https://www.se.com/au/en/product/SMT1500RMI2U/) | Verify actual entity and adapter |
| `apc_smx1500rmi2u` | [SMX1500RMI2U](https://www.se.com/uk/en/product/SMX1500RMI2U/) | Verify actual entity and adapter |
| `apc_srt2200xli` | [SRT2200XLI](https://www.se.com/uk/en/product/SRT2200XLI/) | Verify actual entity and adapter |
| `apc_br1500gi` | [BR1500GI](https://www.se.com/uk/en/product/BR1500GI/) | Verify actual entity and adapter |
| `cyberpower_cp850pfclcd` | [CP850PFCLCD](https://www.cyberpowersystems.com/product/ups/pfc-sinewave/cp850pfclcd/) · NEMA 5-15P → 10 NEMA 5-15R | NUT 2.8.5 USB listing |
| `cyberpower_cp1000pfclcd` | [CP1000PFCLCD](https://www.cyberpowersystems.com/product/ups/pfc-sinewave/cp1000pfclcd/) · NEMA 5-15P → 10 NEMA 5-15R | NUT 2.8.5 USB listing |
| `cyberpower_cp1350pfclcd` | [CP1350PFCLCD](https://www.cyberpowersystems.com/product/ups/pfc-sinewave/cp1350pfclcd/) · NEMA 5-15P → 12 NEMA 5-15R | NUT 2.8.5 USB listing |
| `cyberpower_cp1500pfclcd` | [CP1500PFCLCD](https://www.cyberpowersystems.com/product/ups/pfc-sinewave/cp1500pfclcd/) · NEMA 5-15P → 12 NEMA 5-15R | NUT 2.8.5 USB listing |
| `cyberpower_vp1200elcd` | [VP1200ELCD](https://www.cyberpower.com/eu/en/product/sku/vp1200elcd) · Schuko → 5 Schuko | NUT 2.8.5 USB listing |
| `cyberpower_pr1500rt2u` | [PR1500RT2U](https://www.cyberpowersystems.com/product/ups/smart-app-sinewave/pr1500rt2u/) · NEMA 5-15P → 8 NEMA 5-15R | NUT 2.8.5 USB listing |
| `eaton_5e650iusb` | [5E650IUSB](https://www.eaton.com/content/dam/eaton/products/backup-power-ups-surge-it-power-distribution/backup-power-ups/eaton_5e_ups/Eaton%205E%20UPS%20-%20%20Datasheet.pdf) · C14 → 4 C13 | NUT 2.8.5 USB listing |
| `eaton_5px1500irt` | [5PX1500IRT](https://www.eaton.com/ie/en-gb/skuPage.5PX1500IRT.html) · C14 → 8 C13 | NUT 5 PX family USB/serial; exact SKU/firmware untested, manual mapping |
| `eaton_9px1500irt2u` | [9PX1500IRT2U](https://www.eaton.com/us/en-us/skuPage.9PX1500IRT2U.html) · C14 → 8 C13 | NUT 9PX family, USB/serial and optional network card |
| `apc_srt2200rmxli` | [SRT2200RMXLI](https://www.se.com/uk/en/product/SRT2200RMXLI/) · C20 → 8 C13 + 2 C19 | Manual only, verify driver or mapped network card |

The extended APC model groups and source URLs are listed in the [model coverage ledger](../ups-model-coverage.md#apc-expanded-candidate). The BE G2 drawings show the physical socket type and USB charging ports by variant, never whether an individual socket supplies power. The SRT rack uses the single front illustration on the [Australian product page](https://www.se.com/au/en/product/SRT2200RMXLI/) and the [shared 2200/3000 manual](https://download.se.com/files?p_Doc_Ref=SPD_JGNY-9LPDQJ_EN&p_enDocType=User+guide). No external battery pack is assumed. The [European VP1200ELCD](https://www.cyberpower.com/eu/en/product/sku/vp1200elcd) has Schuko outlets. The 5E portrait represents the [IEC edition](https://www.eaton.com/content/dam/eaton/products/backup-power-ups-surge-it-power-distribution/backup-power-ups/eaton_5e_ups/Eaton%205E%20UPS%20-%20%20Datasheet.pdf). Regional variants may differ. The [Eaton 5PX1500IRT catalogue](https://www.eaton.com/ie/en-gb/skuPage.5PX1500IRT.html) specifies 19-inch rack construction and 86.2 mm/2U but ambiguously lists the width/depth axes as 522/441 mm. The drawing follows the OEM front reference with the right-side LCD, central silver grille, and blank left fascia, with no precise depth or scale claim.

The expanded APC galleries cover all 36 additional or refreshed distinct visible front/top chassis groups; the unchanged BR1500GI is in the first-tranche gallery below. Model aliases with verified shared casing do not imply visible rear-socket differences. All readings in these demonstrations are simulated mapped HA entities; no equipment was controlled.

![APC BX and BR variant transitions](../ups-apc-bx-br.gif)
![BE G2 socket-region and USB layout transitions](../ups-apc-be-regions.gif)
![SMT tower and rack form-factor transitions](../ups-apc-smt.gif)
![SMX and SRT 2U transitions](../ups-apc-smx-srt-2u.gif)
![SRT high-capacity tower and rack transitions](../ups-apc-srt-high.gif)

The following galleries are from the independently validated first tranche, before the APC catalogue expansion.

![APC tower and wall-mount UPS state transitions](../ups-review-apc-tower.gif)
![APC rack and CyberPower tower state transitions](../ups-review-apc-rack.gif)
![CyberPower mini-tower and rack UPS state transitions](../ups-review-cyberpower.gif)

The expanded UK/EU/global CyberPower models reuse the same explicitly mapped status, battery, runtime and load sensors. These demos use simulated reported HA/NUT entities, not fabricated UPS screen hardware readouts.

![CyberPower PFC and Value Pro](../ups-cyberpower-tower-pfc-value.gif)
![CyberPower Professional towers](../ups-cyberpower-professional-tower.gif)
![CyberPower Professional rack and silver lithium face](../ups-cyberpower-professional-rack.gif)

![Eaton 3S 550 region variants](../ups-eaton-3s-550-regional.gif)
![Eaton 3S 700/850 region variants](../ups-eaton-3s-700-850-regional.gif)
![Eaton 5E two generations and size groups](../ups-eaton-5e-legacy-and-gen2.gif)
![Eaton 5PX legacy and Gen2 rack groups](../ups-eaton-5px-racks.gif)
![Eaton 9PX 2U/3U/4U rack groups](../ups-eaton-9px-racks.gif)
![Eaton UPS state transitions](../ups-review-eaton.gif)

## Example

```yaml
type: custom:appliance-ups-card
entity: sensor.ups_status_data
entity_charge: sensor.ups_battery_charge
entity_runtime: sensor.ups_battery_runtime
entity_load: sensor.ups_load
entity_input_voltage: sensor.ups_input_voltage
entity_power: sensor.ups_real_power
```

## UniFi UPS

`unifi_ups_tower` (UPS Tower), `unifi_ups_2u` (UPS 2U) and `unifi_ups_2u_pro` (UPS 2U Pro, with its screen) are drawn for the [UniFi Network integration](https://www.home-assistant.io/integrations/unifi/). `entity` is then the state sensor of the device; its light and symbol change with each state as described for the [other UniFi devices](internet-box.md#unifi).

All three are drawn straight from the front. On the UPS 2U the battery, the outlets and the devices it feeds stand above the case. The UPS 2U Pro shows them on its screen, which is drawn larger above the case: a field for each outlet (blue: on, grey: off, outline only: unavailable, amber dot: in use), charge, input voltage or runtime, power and `entity_load` as a bar. The real screen has more pages; the card shows the readings of Home Assistant. Offline (`disconnected`), the case goes dark with lights and screen out; `isolated` leaves it lit.

The integration has no "on battery" entity. The card concludes it from `entity_input_voltage` (below `mains_min`), and "low battery" from `entity_charge` (below `battery_low`). The five lights of the UPS Tower follow the charge, one per 20 %, as on the device.

- `entity_firmware` (update), `entity_led` (light), `entity_reboot` (button: a restart shows for ten minutes)
- `entity_bypass_voltage`, `entity_output_current`, `entity_power_factor`: extra tiles
- `outlets`: list of switches, up to 14: each outlet is drawn on, off or unavailable; a tap opens its switch
- `outlets_power`: list of power sensors in the same order: a dot shows the outlets in use

```yaml
type: custom:appliance-ups-card
model: unifi_ups_2u_pro
entity: sensor.rack_ups_state
entity_charge: sensor.rack_ups_battery_level
entity_runtime: sensor.rack_ups_battery_runtime
entity_input_voltage: sensor.rack_ups_input_voltage
entity_power: sensor.rack_ups_output_power
outlets:
  - switch.rack_ups_outlet_1
  - switch.rack_ups_outlet_2
outlets_power:
  - sensor.rack_ups_outlet_1_power
  - sensor.rack_ups_outlet_2_power
```

## UniFi USP PDU Pro

`unifi_usp_pdu_pro` is the rack power distribution USP-PDU-Pro, for the same integration: no battery, 20 switched outlets. It is drawn from the front with its American outlets.

Above the case stand all outlets again, large enough to press on a phone: blue is on, amber is on and in use with its power, grey is off, a dashed outline is unavailable. The outlets on the case show the same. A tap on either opens the switch. Outlets 1 to 4 are USB-C and report no power, 5 to 16 are the row, 17 to 20 stand below it.

- `outlets`: up to 20 switches. Entities that end in `outlet_` and a number keep that number; renamed ones get the free numbers in the order of the list
- `outlets_power`: the power sensors, in any order as long as their names start like those of the switches (`switch.rack_pdu_outlet_5`, `sensor.rack_pdu_outlet_5_outlet_power`), otherwise in the order of `outlets`
- `entity_power`, `entity_nominal_power`: power of the whole unit and its limit. The bar between them turns red above `load_max` (90 %)
- `entity_firmware`, `entity_led`, `entity_reboot`: as above

```yaml
type: custom:appliance-ups-card
model: unifi_usp_pdu_pro
entity: sensor.rack_pdu_state
entity_power: sensor.rack_pdu_ac_power_consumption
entity_nominal_power: sensor.rack_pdu_ac_power_budget
outlets:
  - switch.rack_pdu_outlet_5
  - switch.rack_pdu_outlet_6
  - switch.rack_pdu_usb_outlet_1
outlets_power:
  - sensor.rack_pdu_outlet_5_outlet_power
  - sensor.rack_pdu_outlet_6_outlet_power
```

[← All cards](../../README.md#the-cards)
