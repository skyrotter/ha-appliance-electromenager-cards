# UPS

`custom:appliance-ups-card`

**UPS**: wall socket → tower UPS → protected internet box and NAS. On mains, current flows from the socket through the UPS to the devices. On battery, the socket goes dark with a crossed-out bolt, the screen turns orange, the UPS beeps and current flows from the battery only. The battery seen through the side panel follows `entity_charge`, the 5-LED bar follows `entity_load`, the screen shows the charge and the input voltage (runtime when on battery).

States: on mains, charging, on battery, low battery, off and unavailable. The state is read from the **NUT** integration status: the raw codes of `sensor.<ups>_status_data` (`OL`, `OB`, `LB`, `CHRG`, `DISCHRG`, `RB`, `OVER`, `OFF`…) or the plain text of `sensor.<ups>_status` (`Online`, `On Battery`…). A `binary_sensor` also works (on = mains present). Without either, the input voltage decides (below `mains_min` = on battery). Alerts: low battery (`LB` or charge below `battery_low`), overload (`OVER` or load above `load_max`), replace the battery (`RB`).

## Options

`device`: choose the device (or several) and the card finds the entities by itself: `entity_energy`, `entity`, `entity_charge`, `entity_runtime`, `entity_load`, `entity_power`, `entity_input_voltage`, `entity_output_voltage`, `entity_battery_voltage`, `entity_nominal_power`, `entity_beeper`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

Every value tile can be hidden with its `show_…` option, and `language: fr|en|de|it|es|nb|nl|pl|ro|ru|sr|sr-Latn` forces the language.

- `model` (optional, YAML only): the default drawing (socket → tower UPS → box and NAS), or a photo of the UPS instead of the drawn tower: `cyberpower_vp1000` (CyberPower VP1000ELCD: the charge is shown over its screen and the power button is the status light) `apc_bx950` (APC Back-UPS 950: the "On Line" light follows the state, no screen), `eaton_5sc` (Eaton 5SC tower: the charge is shown over its blue screen and the power button is the status light) or `eaton_3s` (Eaton 3S power strip UPS: its green light follows the state, no screen)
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

## Example

```yaml
type: custom:appliance-ups-card
entity: sensor.ups_status_data
entity_charge: sensor.ups_battery_charge
entity_runtime: sensor.ups_battery_runtime
entity_load: sensor.ups_load
entity_input_voltage: sensor.ups_input_voltage
entity_power: sensor.ups_current_apparent_power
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
