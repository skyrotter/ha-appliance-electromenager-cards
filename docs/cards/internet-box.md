# Internet box

`custom:appliance-internet-box-card`

**Internet box** with a cut-out photo or a vector SVG drawing of your model (`model`): `freebox_pop` (Freebox Pop, default), `freebox_ultra` (Freebox Ultra, the light comes on around the round button), `freebox_delta` (Freebox Delta, the light comes on on the Wi-Fi symbol of the dome and its dot-matrix display shows the real time, in the Home Assistant time zone), `freebox_revolution` (Freebox Server Révolution, v6: its yellow display shows the real time on two lines, hours above minutes; aliases `revolution`, `freeboxv6`), `sfr_box` (SFR Box), `livebox` (Orange Livebox fibre, black fabric tower: the light comes on on the orange strip of its left edge; aliases `livebox6`, `livebox7`, `orange`), or a Wi-Fi router: `router` (generic router with four antennas, drawn), `asus_gt_be98` (ASUS ROG Rapture GT-BE98), `asus_rt_ac88u` (ASUS RT-AC88U), `asus_rt_be92u` (ASUS RT-BE92U), `asus_rt_ac68u` (ASUS RT-AC68U) and `xiaomi_ax3000` (Xiaomi Mesh System AX3000 NE, white tower) and `tplink_deco_m4` (TP-Link Deco M4 mesh unit, white cylinder with its black grille: the light ring on top comes on), `bt_whole_home` (BT Whole Home Wi-Fi white disc, 091073: the light under the disc is blue online and red offline, see below), or `fritzbox` (AVM FRITZ!Box 7590 / 7530: the green Power/DSL, WLAN and Fon/DECT LEDs come on when online, WLAN follows the Wi-Fi; offline, Power/DSL blinks and Info turns red). Without a main Wi-Fi switch (`entity_wifi`), the Wi-Fi counts as on as soon as one band switch is on. Choose the drawing with `illustration: svg` (default `photo`; `router` is always drawn, and the other routers use the generic drawing when `illustration: svg`).

<p align="center"><img src="../internet-box-deco-m4.png" width="560" alt="TP-Link Deco M4 mesh, online and offline"></p>

<p align="center"><img src="../internet-box-fritzbox.gif" width="700" alt="AVM FRITZ!Box: online, Wi-Fi off and offline"></p>

Animations: Wi-Fi waves leave the box, packets run towards the box (download, blue) and away from it (upload, orange) at a speed that follows your throughput, the box LED is white when online and blinks red when offline (the Wi-Fi tile of the SFR Box screen lights up too), the cloud is crossed out on an outage.

Buttons: Wi-Fi on/off (`entity_wifi`) and restart (`entity_reboot`, with confirmation).

## Options

`device`: choose the device (or several) and the card finds the entities by itself: `entity`, `entity_download`, `entity_upload`, `entity_devices`, `entity_ping`, `entity_wan_ip`, `entity_uptime`, `entity_cpu`, `entity_memory`, `entity_cpu_temp`, `entity_data_received`, `entity_data_sent`. Never filled by itself, because it can switch, open or restart something: `entity_wifi`, `entity_wifi_24` to `entity_wifi_6`, `entity_wifi_guest`, `entity_wifi_iot`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

- `entity`: connection state (binary_sensor, sensor, device_tracker…). Without it, the box is online as soon as a throughput is readable
- `entity_download`, `entity_upload` (sensors, Mb/s, kB/s, MB/s…), `entity_devices` (sensor), `entity_wifi` (switch), `entity_reboot` (button)
- `entity_ping` (sensor, ms), `entity_wan_ip` (sensor, text), `entity_uptime` (sensor in seconds, minutes, hours or days, or a `timestamp` sensor holding the last boot), `entity_cpu` and `entity_memory` (sensors, %), `entity_cpu_temp` (sensor, °C), `entity_data_received` and `entity_data_sent` (data totals, e.g. GB): extra tiles, shown only when the entity is set
- Wi-Fi switch per band, one round button each next to the main Wi-Fi button: `entity_wifi_24`, `entity_wifi_5`, `entity_wifi_6`, `entity_wifi_guest` (guest network), `entity_wifi_iot` (IoT network). Switches, lit when on
- `confirm_actions` (default `true`): turning the Wi-Fi or a band off asks for confirmation (Cancel / OK); turning it back on is one tap. `confirm_actions: false` turns the confirmation off
- `model`, `illustration` (`photo` | `svg`), `max_speed` (reference throughput in Mb/s for the packet speed, default 1000)
- `animations` (default true), `compact: true`, `transparent: true`, `illustration_size` (%)
- `show_status`, `show_controls`, `show_download`, `show_upload`, `show_devices`, `show_wifi`, `show_ping`, `show_wan_ip`, `show_uptime`, `show_cpu`, `show_memory`, `show_cpu_temp`, `show_data_received`, `show_data_sent`
- `language: fr|en|de|it|es|nb|nl|pl|ro|ru|sr|sr-Latn`

## Examples

```yaml
type: custom:appliance-internet-box-card
model: freebox_pop
entity: binary_sensor.freebox_connectivity
entity_download: sensor.freebox_download_speed
entity_upload: sensor.freebox_upload_speed
entity_wifi: switch.freebox_wifi
```

```yaml
type: custom:appliance-internet-box-card
model: fritzbox
entity: binary_sensor.fritz_box_7590_verbindung
entity_download: sensor.fritz_box_7590_download_durchsatz
entity_upload: sensor.fritz_box_7590_upload_durchsatz
entity_wan_ip: sensor.fritz_box_7590_externe_ip
entity_uptime: sensor.fritz_box_7590_betriebszeit
entity_cpu_temp: sensor.fritz_box_7590_cpu_temperatur
entity_data_received: sensor.fritz_box_7590_gb_empfangen
entity_data_sent: sensor.fritz_box_7590_gb_gesendet
entity_wifi_24: switch.fritz_box_7590_wlan_haupt_2_4_ghz
entity_wifi_5: switch.fritz_box_7590_wlan_haupt_5_ghz
entity_wifi_guest: switch.fritz_box_7590_wlan_gast
entity_reboot: button.fritz_box_7590_neu_starten
```

The entity ids above follow a German FRITZ!Box Tools install: check yours in Settings → Devices & services → FRITZ!Box Tools.

```yaml
type: custom:appliance-internet-box-card
model: sfr_box
illustration: svg
entity: binary_sensor.sfr_box_wan
entity_download: sensor.sfr_box_download
entity_upload: sensor.sfr_box_upload
```

## BT Whole Home Wi-Fi discs

<p align="center"><img src="../1042-bt-whole-home.gif" width="600" alt="Two BT Whole Home Wi-Fi discs, one goes offline"></p>

Use one card per disc. We found no Home Assistant integration for these discs: the [Ping integration](https://www.home-assistant.io/integrations/ping/) gives an online / offline `binary_sensor` for the IP address of each disc (reserve these addresses in your router). Its round-trip time sensor, disabled by default, can go in `entity_ping`. Throughput and connected devices need entities from your router.

```yaml
type: horizontal-stack
cards:
  - type: custom:appliance-internet-box-card
    model: bt_whole_home
    name: Living room
    entity: binary_sensor.disc_living_room
    compact: true
  - type: custom:appliance-internet-box-card
    model: bt_whole_home
    name: Landing
    entity: binary_sensor.disc_landing
    compact: true
  - type: custom:appliance-internet-box-card
    model: bt_whole_home
    name: Bedroom
    entity: binary_sensor.disc_bedroom
    compact: true
```

## Extra tiles

`extra_tiles`: a list of `{ entity, name, icon }` shown as extra tiles after the others, in the same style (`name` and `icon` are optional; a plain entity id also works). Unavailable entities are hidden, and a tap opens the entity. Example for a Freebox Server (Delta) with the Freebox integration:

```yaml
extra_tiles:
  - { entity: sensor.freebox_server_temperature_cpu_m, name: CPU temp., icon: mdi:thermometer }
  - { entity: sensor.freebox_server_ventilateur_1, name: Fan, icon: mdi:fan }
  - { entity: sensor.freebox_disque_dur_utilisation, name: Disk, icon: mdi:harddisk }
```
