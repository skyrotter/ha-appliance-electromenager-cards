# Zigbee coordinator

`custom:appliance-zigbee-coordinator-card`

**Zigbee coordinator** with a cut-out photo (model: `slzb06`, SMLIGHT SLZB-06): animated LEDs for the Zigbee2MQTT bridge connection and the Ethernet link, "allow pairing" and restart buttons (with confirmation), temperatures, RAM and uptime tiles.

- **Online / Offline**: from `entity_connection` (the Zigbee2MQTT bridge connection, falls back to `entity_ethernet` when absent).
- **Zigbee LED**: green when the bridge is connected; amber, blinking, while `entity_permit_join` is on; red, blinking, if `entity_restart_required` is on.
- **Ethernet LEDs**: lit (green link + amber activity) while `entity_ethernet` is on.
- **Allow pairing** button toggles `entity_permit_join` (confirmation before opening the network). **Restart core** / **Restart Zigbee** press `entity_restart_core` / `entity_restart_zigbee` (confirmation, devices become briefly unavailable).

`device`: choose the device (or several) and the card finds the entities by itself: `entity_ethernet`, `entity_temp_core`, `entity_temp_zigbee`, `entity_ram`, `entity_uptime`. Never filled by itself, because it can switch, open or restart something: `entity_permit_join`, `entity_restart_core`, `entity_restart_zigbee`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

| Option | What it does |
|---|---|
| `entity_connection` | Zigbee2MQTT bridge connection (`binary_sensor.zigbee2mqtt_bridge_connection_state`) |
| `entity_restart_required` | bridge restart required (`binary_sensor.zigbee2mqtt_bridge_restart_required`), optional |
| `entity_ethernet` | Ethernet link (e.g. `binary_sensor.slzb_06_ethernet`) |
| `entity_permit_join` | permit join switch (`switch.zigbee2mqtt_bridge_permit_join`) |
| `entity_restart_core`, `entity_restart_zigbee` | restart buttons (e.g. SMLIGHT's `button.slzb_06_*`) |
| `entity_temp_core`, `entity_temp_zigbee` | core / Zigbee chip temperature sensors |
| `entity_ram` | RAM usage sensor (%) |
| `entity_uptime` | Zigbee uptime: a sensor in seconds, minutes, hours or days, or a `timestamp` sensor |
| `entity_version` | Zigbee2MQTT bridge version sensor |
| `entity_devices` | paired devices count sensor, optional |
| `model`, `illustration_size`, `transparent`, `compact`, `animations`, `show_status`, `show_controls`, `language` | |

```yaml
type: custom:appliance-zigbee-coordinator-card
name: Coordinador Zigbee
model: slzb06
entity_connection: binary_sensor.zigbee2mqtt_bridge_connection_state
entity_restart_required: binary_sensor.zigbee2mqtt_bridge_restart_required
entity_ethernet: binary_sensor.slzb_06_ethernet
entity_permit_join: switch.zigbee2mqtt_bridge_permit_join
entity_restart_core: button.slzb_06_reinicio_del_nucleo
entity_restart_zigbee: button.slzb_06_reinicio_de_zigbee
entity_temp_core: sensor.slzb_06_temperatura_del_chip_del_nucleo
entity_temp_zigbee: sensor.slzb_06_temperatura_del_chip_zigbee
entity_ram: sensor.slzb_06_uso_de_ram
entity_uptime: sensor.slzb_06_tiempo_de_actividad_de_zigbee
entity_version: sensor.zigbee2mqtt_bridge_version
```

[← All cards](../../README.md#the-cards)

### SONOFF USB bridge status

Use `sonoff_zbdongle_e` (EFR32MG21) or `sonoff_zbdongle_p` (CC2652P). The upper illustration shows the housing with the antenna folded at the hinge, the lower inset shows the USB-A connector end. The underline follows only the explicitly mapped HA connectivity binary sensor.

```yaml
type: custom:appliance-zigbee-coordinator-card
model: sonoff_zbdongle_e
entity_connection: binary_sensor.zigbee2mqtt_bridge_connection_state
compact: true
```

Replace the example ID with the correct bridge sensor. [Zigbee2MQTT bridge state](https://www.zigbee2mqtt.io/guide/usage/mqtt_topics_and_messages.html) describes the software bridge. It cannot confirm radio health, availability of a particular device or LED activity. [ZHA hardware support](https://www.home-assistant.io/integrations/zha/) does not guarantee an equivalent sensor. Without one, status remains unavailable. These profiles omit Ethernet, device counts, pairing and restart actions.

### SONOFF mappings

Dongle-MP10, PP10, LMG21, M and PMG24 have a static front view. Supply an explicit connectivity binary sensor for that coordinator instance. A Zigbee2MQTT bridge status indicates service availability only. It cannot prove hardware power, radio activity or router status. No join or restart actions.

ZBBridge-P shows only its own optional SonoffLAN RSSI sensor (entity_rssi, negative dBm, disabled by default). Never use a child signal. Signal samples do not prove current availability. No pairing commands or synthetic status. ZBBridge-U and SPM-Main expose LED settings that do not represent connection state.


[Home Assistant and SMLIGHT exact coordinator fronts](coordinator-exact.md).
