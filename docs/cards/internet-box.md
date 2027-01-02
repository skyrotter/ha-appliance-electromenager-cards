# Internet box

`custom:appliance-internet-box-card`

[MikroTik RouterOS](mikrotik.md) adds fifteen front views. Select the CPU load and memory usage sensors explicitly. These profiles show only measured percentages and offer no controls.

See [NETGEAR Traffic Meter](netgear.md) for the original R6300 and WNDR4500 daily data counters.

See [TP-Link Deco mesh nodes](deco-mesh.md) for the 14 read-only node profiles. The existing M4 and its aliases retain their original behaviour.

**Internet box** with a cut-out photo or a vector SVG drawing of your model (`model`): `freebox_pop` (Freebox Pop, default), `freebox_ultra` (Freebox Ultra, the light comes on around the round button), `freebox_delta` (Freebox Delta, the light comes on on the Wi-Fi symbol of the dome and its dot-matrix display shows the real time, in the Home Assistant time zone), `freebox_revolution` (Freebox Server Révolution, v6: its yellow display shows the real time on two lines, hours above minutes; aliases `revolution`, `freeboxv6`), `sfr_box` (SFR Box), `livebox` (Orange Livebox fibre, black fabric tower: the light comes on on the orange strip of its left edge; aliases `livebox6`, `livebox7`, `orange`), or a Wi-Fi router: `router` (generic router with four antennas, drawn), `asus_gt_be98` (ASUS ROG Rapture GT-BE98), `asus_rt_ac88u` (ASUS RT-AC88U), `asus_rt_be92u` (ASUS RT-BE92U), `asus_rt_ac68u` (ASUS RT-AC68U) and `xiaomi_ax3000` (Xiaomi Mesh System AX3000 NE, white tower) and `tplink_deco_m4` (TP-Link Deco M4 mesh unit, white cylinder with its black grille: the light ring on top comes on), `bt_whole_home` (BT Whole Home Wi-Fi white disc, 091073: the light under the disc is blue online and red offline, see below), or `fritzbox` (AVM FRITZ!Box 7590 / 7530: the green Power/DSL, WLAN and Fon/DECT LEDs come on when online, WLAN follows the Wi-Fi; offline, Power/DSL blinks and Info turns red), or a Ubiquiti [airMAX radio](#airmax-radios), or UniFi equipment, always drawn: `unifi_udr7` (Dream Router 7), `unifi_u7_pro`, `unifi_u7_pro_max` and `unifi_u7_iw` (access points), see [UniFi](#unifi). UniFi bridges and point-to-point links are drawn too: `unifi_udb`, `unifi_ubb` and `unifi_ubb_link`, see [below](#unifi-bridges-and-point-to-point-links). Without a main Wi-Fi switch (`entity_wifi`), the Wi-Fi counts as on as soon as one band switch is on. Choose the drawing with `illustration: svg` (default `photo`; `router` is always drawn, and the other routers use the generic drawing when `illustration: svg`).

<p align="center"><img src="../internet-box-deco-m4.png" width="560" alt="TP-Link Deco M4 mesh, online and offline"></p>

<p align="center"><img src="../internet-box-fritzbox.gif" width="700" alt="AVM FRITZ!Box: online, Wi-Fi off and offline"></p>

Animations: Wi-Fi waves leave the box, packets run towards the box (download, blue) and away from it (upload, orange) at a speed that follows your throughput, the box LED is white when online and blinks red when offline (the Wi-Fi tile of the SFR Box screen lights up too), the cloud is crossed out on an outage.

Buttons: Wi-Fi on/off (`entity_wifi`) and restart (`entity_reboot`, with confirmation).

## Options

`device`: choose the device (or several) and the card finds the entities by itself: `entity`, `entity_download`, `entity_upload`, `entity_devices`, `entity_ping`, `entity_wan_ip`, `entity_uptime`, `entity_cpu`, `entity_memory`, `entity_cpu_temp`, `entity_data_received`, `entity_data_sent`. Never filled by itself, because it can switch, open or restart something: `entity_wifi`, `entity_wifi_24` to `entity_wifi_6`, `entity_wifi_guest`, `entity_wifi_iot`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

- `entity`: connection state (binary_sensor, sensor, device_tracker…). Without it, the box is online as soon as a throughput is readable
- `entity_download`, `entity_upload` (sensors, Mb/s, kB/s, MB/s…), `entity_devices` (sensor), `entity_wifi` (switch), `entity_reboot` (button)
- `entity_ping` (sensor, ms), `entity_wan_ip` (sensor, text), `entity_uptime` (sensor in seconds, minutes, hours or days, or a `timestamp` sensor holding the last boot), `entity_cpu` and `entity_memory` (sensors, %), `entity_cpu_temp` (sensor, °C), `entity_signal` (sensor, dBm or %), `entity_data_received` and `entity_data_sent` (data totals, e.g. GB): extra tiles, shown only when the entity is set
- Wi-Fi switch per band, one round button each next to the main Wi-Fi button: `entity_wifi_24`, `entity_wifi_5`, `entity_wifi_6`, `entity_wifi_guest` (guest network), `entity_wifi_iot` (IoT network). Switches, lit when on
- `confirm_actions` (default `true`): turning the Wi-Fi or a band off asks for confirmation (Cancel / OK); turning it back on is one tap. `confirm_actions: false` turns the confirmation off
- `model`, `illustration` (`photo` | `svg`), `max_speed` (reference throughput in Mb/s for the packet speed, default 1000)
- `animations` (default true), `compact: true`, `transparent: true`, `illustration_size` (%)
- `show_status`, `show_controls`, `show_download`, `show_upload`, `show_devices`, `show_wifi`, `show_ping`, `show_wan_ip`, `show_uptime`, `show_cpu`, `show_memory`, `show_cpu_temp`, `show_signal`, `show_data_received`, `show_data_sent`, `show_disk_used`, `show_capacity`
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

## UniFi

The whole range, with the other cards, is on [Ubiquiti devices](../unifi.md). Each model is drawn with its own shape, proportions and light. `model` also takes the name of the product (`U7 Pro XG`, `UDM-SE`, `UAP-AC-Lite`…).

| Access points | `model` |
|---|---|
| Ceiling, Wi-Fi 7 | `unifi_u7_lite` U7 Lite, `unifi_u7_lr` U7 Long-Range, `unifi_u7_pro` U7 Pro, `unifi_u7_pro_max` U7 Pro Max, `unifi_u7_pro_xg` U7 Pro XG, `unifi_u7_pro_xg_black` U7 Pro XG (black), `unifi_u7_pro_xgs` U7 Pro XGS, `unifi_u7_pro_xgs_black` U7 Pro XGS (black), `unifi_e7` E7, `unifi_e7_campus` E7 Campus, `unifi_e7_audience` E7 Audience |
| Ceiling, Wi-Fi 6 | `unifi_u6_plus` U6+, `unifi_u6_lite` U6 Lite, `unifi_u6_lr` U6 Long-Range, `unifi_u6_pro` U6 Pro, `unifi_u6_enterprise` U6 Enterprise |
| Ceiling, Wi-Fi 5 | `unifi_ac_lite` AC Lite, `unifi_ac_lr` AC Long-Range, `unifi_ac_pro` AC Pro, `unifi_ac_hd` AC HD, `unifi_nanohd` nanoHD, `unifi_xg` AP XG |
| Wall and socket | `unifi_u7_iw` U7 In-Wall, `unifi_u7_pro_wall` U7 Pro Wall, `unifi_u7_pro_xg_wall` U7 Pro XG Wall, `unifi_u7_mesh_wall` U7 Mesh Wall, `unifi_u6_iw` U6 In-Wall, `unifi_u6_enterprise_iw` U6 Enterprise In-Wall, `unifi_u6_extender` U6 Extender, `unifi_ac_iw` AC In-Wall, `unifi_iw_hd` In-Wall HD, `unifi_beaconhd` BeaconHD |
| Mesh and outdoor | `unifi_u7_mesh` U7 Mesh, `unifi_u7_outdoor` U7 Outdoor, `unifi_u7_pro_outdoor` U7 Pro Outdoor, `unifi_u7_industrial` U7 Industrial, `unifi_u6_mesh` U6 Mesh, `unifi_u6_mesh_pro` U6 Mesh Pro, `unifi_flexhd` FlexHD, `unifi_ac_mesh` AC Mesh, `unifi_ac_mesh_pro` AC Mesh Pro, `unifi_swiss_army_knife` Swiss Army Knife, `unifi_basestation_xg` WiFi BaseStation XG, `unifi_basestation_xg_black` WiFi BaseStation XG (black) |

| Gateways | `model` |
|---|---|
| With Wi-Fi | `unifi_udr7` Dream Router 7, `unifi_udr` Dream Router, `unifi_udr_5g_max` Dream Router 5G Max, `unifi_udm` Dream Machine, `unifi_udw` Dream Wall, `unifi_ux7` Express 7, `unifi_ux` Express, `unifi_ucg_industrial` Cloud Gateway Industrial |
| Desk, wired | `unifi_usg` Security Gateway (USG), `unifi_ucg_ultra` Cloud Gateway Ultra, `unifi_ucg_max` Cloud Gateway Max, `unifi_ucg_fiber` Cloud Gateway Fiber, `unifi_uxg_lite` Gateway Lite, `unifi_uxg_max` Gateway Max, `unifi_uxg_fiber` Gateway Fiber |
| Rack, wired | `unifi_udm_pro` Dream Machine Pro, `unifi_udm_se` Dream Machine SE, `unifi_udm_pro_max` Dream Machine Pro Max, `unifi_udm_beast` Dream Machine Beast, `unifi_efg` Enterprise Firewall, `unifi_ef_core` Enterprise Firewall Core, `unifi_uxg_pro` Gateway Pro, `unifi_uxg_enterprise` Gateway Enterprise, `unifi_usg_pro_4` Security Gateway Pro (USG-PRO-4), `unifi_usg_xg_8` Security Gateway XG (USG-XG-8) |

The AC SHD looks like the AC HD: use `unifi_ac_hd`. On the E7 models, the U7 Mesh Wall, the U6 Extender, the BeaconHD, the AC Mesh and the Dream Wall the real light is on the side or at the back, out of sight from the front or only seen on the wall: the drawing lights the edge instead. The wired gateways are drawn without Wi-Fi waves, unless you set a Wi-Fi entity. The ports of the Cloud Gateway Industrial are on its lower edge, out of sight: choose them from the list of the [devices on its ports](#unifi-connected-devices).

The light, the symbol on the device, the internet cloud and the connected devices change with each state of the [UniFi Network integration](https://www.home-assistant.io/integrations/unifi/):

| State | Drawing |
|---|---|
| `connected` | steady blue light |
| `provisioning` | blue light, fast blinking, gear |
| `firmware_mismatch` | orange light, "not equal" sign |
| `upgrading` | white and blue in turn, download arrow |
| `adopting` | white light, breathing, plus sign |
| `pending` | steady white light, clock |
| `deleting` | grey light, fading, bin |
| `disconnected` | case dark, lights and screen out, red cross; a black case gets a thin pale edge |
| `heartbeat_missed` | orange light with a gap, broken pulse |
| `isolated` | blue light with a gap, broken chain |
| `inform_error` | orange light, double blink, warning triangle |
| `adoption_failed` | steady red light, cross next to a plus sign |
| `unavailable` / `unknown` | grey device; barred circle / question mark |

Four more states exist only on the [mobile routers](#unifi-mobile-routers-and-5g-backup): `adopting_timeout` (steady orange light, hourglass), `downloading` (blue light, slow blinking, cloud with an arrow), `factory_reset` (white light, fast blinking, arrow turning back) and `restoring` (blue light, breathing, arrow out of a tray).

Two more looks come from other entities of the device: restarting (white light, slow blinking, round arrow) for ten minutes after its restart button was pressed, as long as it is `disconnected`; and a green arrow when `entity_firmware` has a newer version. While that version is being installed, the device is drawn as `upgrading`. The names of the UniFi API (`GETTING_READY`, `UPDATING`, `PENDING_ADOPTION`, `CONNECTION_INTERRUPTED`) are understood too.

With `animations: false` or reduced motion, the lights stop blinking; colour and symbol still tell the states apart.

The integration gives the state, clients, CPU, memory, temperature, uptime, firmware, light and restart button of a device; some of these entities are disabled by default: enable them on the page of the device. When `entity_devices` is 0, the connected devices go dark. More options for these models:

- `entity_firmware` (update): the version installed, and the newer one waiting
- `entity_led` (light, or a switch): its colour and brightness are those of the drawn light; off, the light is dark. A round button turns it on and off
- `entity_link_speed` (sensor, Mbit/s): link speed of the port, as a tile
- `prefix` and `ports`, the same as for the [UniFi switches](poe-switch.md#unifi-switches): on the rack gateways, lights and plugs of the ports drawn on the front; on every UniFi model, the [devices on its ports](#unifi-connected-devices)

There is no throughput of the internet connection in the integration, only that of each port: use the receive and send rates of the WAN port as `entity_download` and `entity_upload`. The WAN latency sensors fit `entity_ping`. The small screen of the Dream Routers and of the rack models shows the connected devices, else the download rate, else a tick (a white disc on the rack models). In every state but `connected` it goes dark, and the rack models show the symbol of the state there. The tall screens of the Dream Router 5G Max and of the Dream Wall show the devices and both rates.

```yaml
type: custom:appliance-internet-box-card
model: unifi_udr7
name: Dream Router
entity: sensor.dream_router_state
entity_devices: sensor.dream_router_clients
entity_cpu: sensor.dream_router_cpu_utilization
entity_memory: sensor.dream_router_memory_utilization
entity_uptime: sensor.dream_router_uptime
entity_reboot: button.dream_router_restart
entity_firmware: update.dream_router
entity_led: light.dream_router_led
```

## UniFi rack gateways

The ten rack gateways are drawn straight from the front, in the proportions of the real case, with their own ports, lettering and drive bays. Above the case stand the load of the gateway, the connected devices, the internet and the lines that lead to it; each line ends at its own port.

| What | Options | Drawing |
|---|---|---|
| Internet lines | `entity_wan`, `entity_wan2`, `entity_wan3` (connected or not; a number counts as connected above 0) | in use: blue, moving · ready: green · down: red, with a cross · unavailable: a dash · unknown: a question mark |
| Line in use | `entity_active_wan` (`WAN1`, `WAN2`, a number, `primary`, `failover`…; a word with "balanc" = all lines at once) | a line other than the first one: orange, and the badge says "Backup line". Without it, the first line that is up is the one in use |
| Latency | `entity_ping`, `entity_ping2`, `entity_ping3` (ms) | on the line; orange from 60 ms, red from 150 ms |
| No line up | | red cloud, crossed out, and the badge says "No internet" |
| Load | `entity_cpu`, `entity_memory`, `entity_cpu_temp` | rings; orange from 60 %, 75 %, 65 °C, red from 85 %, 90 %, 80 °C |
| Uptime | `entity_uptime` | clock, full after a day; blue during the first hour |
| Ports | `prefix`, `ports` | link, speed, traffic and PoE at each port, as on the [switches](poe-switch.md#unifi-switches) |
| Disks (Pro, SE, Pro Max, Beast) | `disks` (list; on = problem), or `entity_disk_problem` for all | white light in the bay, or a red bay with a warning sign and "Disk problem". The number at the end of the name is the bay |
| Storage used, recording time left | `entity_disk_used` (%), `entity_capacity` (a duration) | bar and time on the door of the bay. A high percentage is normal on a recorder and gives no warning |

- A tap on a ring, a line or a bay opens its entity, a tap on a port its details, a tap elsewhere the gateway.
- `wan_ports`: the ports of the lines, in order, for example `[10]` or `[9, 10]`. Without it, the card takes 9 and 10 (Pro, SE, Pro Max), 9 and 13 (Beast), 1 and 5 (Enterprise Firewall, Gateway Enterprise), 1 and 3 (Gateway Pro) 9 and 13 (Enterprise Firewall Core), 3 and 4 (USG-PRO-4) or 1 and 2 (USG-XG-8), and for a third line 8, 3, 4 or 17 in that order (8 on the Pro, SE, Pro Max and Beast), 2 on the USG-PRO-4 and 3 on the USG-XG-8. Only 9 and 10 on the Dream Machine Pro, 3 and 4 on the USG-PRO-4 and 1 on the USG-XG-8 are confirmed by Ubiquiti's guide; the others are read from the front, so check yours.
- Changed from the first drawings of these models: without `wan_ports` the internet line now ends at the first port in this list (Dream Machine Pro: 9, was 10), a ring or a line opens its own entity, and the card is a little lower; state, tiles, buttons and other taps work as before.
- The UniFi Network integration of Home Assistant gives the state, the load, the ports and the latency of each line (off by default), but **not whether a line is up, nor which one is in use**. The custom integration [UniFi Insights](https://github.com/tinkerologie/ha-unifi-insights) has entities for both. With latency sensors alone, a line without a value is drawn as unknown; a single line follows the gateway and shows a question mark for the latency.
- The disks belong to UniFi Protect, on a gateway that runs it. The options are named as on the recorders of the [camera card](camera.md).
- The ports of the USG-PRO-4 are 1 and 2 for LAN1 and LAN2, 3 and 4 for WAN1 and WAN2; SFP1 and SFP2 belong to ports 3 and 4 and stay empty in the drawing, as Home Assistant does not say which of the two sockets is in use. On the USG-XG-8, port 9 is the socket with the number 0. Its SFP+ sockets have no light on the front: the link of each port shows on its field of the screen (crossed out: no link, orange: below 1 Gbit/s, teal: 1 Gbit/s, blue: faster), next to the number of connected devices.
- The green light for PoE on the Dream Machine SE is an addition: the real sockets show only link and traffic.
- Offline, the case goes dark with its screen and lights out, and the rings turn grey (their last values); isolated, the case and screen stay lit.

```yaml
type: custom:appliance-internet-box-card
model: unifi_udm_pro
name: Gateway
entity: sensor.gateway_state
prefix: gateway
entity_devices: sensor.gateway_clients
entity_cpu: sensor.gateway_cpu_utilization
entity_memory: sensor.gateway_memory_utilization
entity_cpu_temp: sensor.gateway_cpu_temperature
entity_uptime: sensor.gateway_uptime
entity_firmware: update.gateway
entity_wan: binary_sensor.gateway_wan_1
entity_wan2: binary_sensor.gateway_wan_2
entity_active_wan: sensor.gateway_active_wan
entity_ping: sensor.gateway_cloudflare_wan_latency
entity_ping2: sensor.gateway_cloudflare_wan2_latency
disks:
  - binary_sensor.gateway_disk_1
entity_disk_used: sensor.gateway_storage_utilization
entity_capacity: sensor.gateway_recording_capacity
```

## UniFi: connected devices

**Wi-Fi.** A tap on an access point, or on a router with Wi-Fi of its own, lists the devices on its Wi-Fi now: name, IP address, band and Wi-Fi generation. A device without a name shows its manufacturer and the end of its MAC address, at the end of the list. A tap on a device opens its usual window; a second tap on the drawing, or the cross, closes the list. There is nothing to set up: the card compares the access point named by the trackers of the UniFi Network integration (`ap_mac`) with the address of the device that `entity` belongs to. So `entity` (or `entity_devices`, `entity_uptime`…) must be an entity of the access point itself, not a template sensor.

A device is listed only when it has a tracker in Home Assistant. **The UniFi Network integration creates the client trackers disabled**, so the list is short, or empty, until you enable them: Settings > Devices & services > UniFi Network > entities, filter on disabled, and enable the ones you want. Clients that you left out in the options of the integration (tracking, SSIDs) have no tracker at all. With `entity_devices`, the clients sensor of the same device, the list says how many are missing: `2 of 11`. That sensor counts all clients of the device, the ones on its Wi-Fi and the ones wired to it, so on a router or an in-wall access point a part of the difference is devices on a cable. The sensor is disabled by default too.

**Ports.** Routers, gateways and bridges show the device on a port in the same way as the [UniFi switches](poe-switch.md#the-device-on-a-port): with `ports` and `device`. A row of buttons appears under the drawing, one for each port, with a green dot when the port is in use; on the rack gateways, the ports of the drawing can be tapped too.

**You have to say which device is on which port.** The UniFi Network integration does not report it. The Wi-Fi list is automatic, the ports are not.

```yaml
type: custom:appliance-internet-box-card
model: unifi_udr7
name: Dream Router
entity: sensor.dream_router_state
prefix: dream_router          # link speed and rates of the ports (optional)
ports:
  1:
    name: Lounge
    device: device_tracker.living_room_tv
  2:
    device: device_tracker.office_pc
```

A `tap_action` of your own replaces the tap on the drawing; the buttons of the ports stay. The mobile routers and the bridges have no Wi-Fi list. With `compact: true`, what opens is laid over the card.

## UniFi bridges and point-to-point links

- `unifi_udb`: UniFi Device Bridge, which joins one wired device to the Wi-Fi. Home Assistant reports its model as `UACCMPOEAF`; this name works too
- `unifi_udb_pro`: Device Bridge Pro, a round dish
- `unifi_udb_pro_sector`: Device Bridge Pro Sector, a tall panel. Its photos show no light on the front: the state is drawn as a light at its foot
- `unifi_udb_iot`: Device Bridge IoT, a small socket for one device
- `unifi_airwire`: AirWire, a black Wi-Fi 7 receiver with a small screen
- the Device Bridge Switch has eight sockets on its front: it is `udb_switch` in the [PoE switch card](poe-switch.md#unifi-models)
- `unifi_ubb`: one UniFi Building Bridge (UBB; the front of the UBB-XG is the same)
- `unifi_ubb_link`: two Building Bridges facing each other, with the link between them. Any other pair of bridges can be shown this way

For the link, `entity` is the state of the near end and `entity_far_end` that of the far end. Each end is lit in blue by its own state; the link is up when both are online. When one end is lost, its light shows why and the link goes dark. The packets run both ways at the speed of `entity_download` (towards the near end) and `entity_upload`. The value above the link is `entity_signal` (dBm, %…), else `entity_download`.

The [UniFi Network integration](https://www.home-assistant.io/integrations/unifi/) gives the state of each bridge, but no signal and no throughput: these need entities from another source. The states, `entity_firmware` and `entity_led` work as [above](#unifi); on a link, each end has its own light and the symbol of the end in trouble stands on the link. The wired device behind a bridge can be shown with [`ports`](#unifi-connected-devices).

```yaml
type: custom:appliance-internet-box-card
model: unifi_ubb_link
name: House to workshop
entity: sensor.bridge_house_state
entity_far_end: sensor.bridge_workshop_state
entity_uptime: sensor.bridge_workshop_uptime
```

## EdgeRouters

The EdgeRouters of Ubiquiti, straight from the front, with the drawing and the options of the [UniFi rack gateways](#unifi-rack-gateways): internet lines, load, uptime and ports. `model` also takes the product name (`ER-X`, `ERLite-3`, `EdgeRouter 12P`…).

| `model` | Router | Ports |
|---|---|---|
| `edgerouter_x` | EdgeRouter X (ER-X) | eth0 to eth4 |
| `edgerouter_x_sfp` | EdgeRouter X SFP (ER-X-SFP) | eth0 to eth4, SFP eth5 |
| `edgerouter_4` | EdgeRouter 4 (ER-4) | eth0 to eth2, SFP eth3 |
| `edgerouter_6p` | EdgeRouter 6P (ER-6P) | eth0 to eth4, SFP eth5 |
| `edgerouter_10x` | EdgeRouter 10X (ER-10X) | eth0 to eth9 |
| `edgerouter_12`, `edgerouter_12p` | EdgeRouter 12, 12P (ER-12, ER-12P) | eth0 to eth9, SFP eth10 and eth11 |
| `edgerouter_lite` | EdgeRouter Lite (ERLite-3) | eth0 to eth2 |
| `edgerouter_poe` | EdgeRouter PoE (ERPoe-5) | eth0 to eth4 |
| `edgerouter_8` | EdgeRouter 8 (ER-8) | eth0 to eth7 |
| `edgerouter_infinity` | EdgeRouter Infinity (ER-8-XG) | eth0, SFP+ eth1 to eth8 |

Home Assistant itself has no integration for EdgeOS. The entities below are those of the community integration [jonny550993/ha-edgeos](https://github.com/jonny550993/ha-edgeos), which its author adapted to EdgeOS 3. **We have read its source (2.4.1), but not tried it on a router**: check the names of your entities.

| Entity | Used for |
|---|---|
| `binary_sensor.<prefix>_interface_eth<n>_connected` | plug and link light of the port |
| `switch.<prefix>_interface_eth<n>_status`, or `binary_sensor…` for a user without admin rights | the port itself, on / off: switched off, it is barred. Shown only, the card does not switch it |
| `sensor.<prefix>_interface_eth<n>_received_rate`, `…_sent_rate` | traffic: the link light blinks, and the rates are in the box of the port |

```yaml
type: custom:appliance-internet-box-card
model: edgerouter_x
name: Workshop router
entity: binary_sensor.workshop_router_ping           # online or not, see below
prefix: workshop_router
entity_wan: binary_sensor.workshop_router_interface_eth0_connected
entity_cpu: sensor.workshop_router_cpu_usage
entity_memory: sensor.workshop_router_ram_usage
entity_uptime: sensor.workshop_router_last_restart
entity_firmware: binary_sensor.workshop_router_firmware_upgrade
ports:
  1:
    name: Desk
    device: device_tracker.office_pc
```

- **Online or not:** in this integration, a router that is lost keeps its last values. Give a sensor of the [Ping integration](https://www.home-assistant.io/integrations/ping/) as `entity`, or the card cannot show it as offline.
- The rates exist only for the interfaces whose "Monitored" switch is on.
- `wan_ports`: the ports of the internet lines, counted from 0. Without it, the first line is eth0, the second eth1 and the third eth2 (eth3 on the Infinity). The router lets you choose, so check yours.
- One port of its own: `ports` takes `link`, `port`, `rx` and `tx`.
- The speed in this integration is the one that was set, not the one in use, so the card does not read it: a link is green (white on the SFP+ ports of the Infinity), also where the real light would be amber for 10 or 100 Mbit/s. PoE is not reported: the PoE lights stay dark.
- The lights of the EdgeRouter X and X SFP are on top of the case: the card lights the upper edge above the place where they are. The status light of the ER-4, 6P, 10X, 12, 12P and Infinity turns blue on the real router when it is managed by UISP; Home Assistant does not know that, so it stays white.
- On a phone, a port is 41 px wide or more on the X, X SFP and Lite, 33 on the PoE, 23 on the 4 and 6P, 18 or 19 on the 10X, 12, 12P and 8, and 15 on the Infinity, whose SFP+ ports are 20 px wide and 15 high. A tap beside a port picks the nearest one, and the arrows go to the next.

## airMAX radios

Ubiquiti's airMAX radios, with the entities of the [airOS integration](https://www.home-assistant.io/integrations/airos/) of Home Assistant (airOS 6 and 8).

| `model` | Radio (its part number works too) | airOS |
|---|---|---|
| `airmax_litebeam_5ac` | LiteBeam 5AC (LBE-5AC-Gen2) | 8 |
| `airmax_nanobeam_5ac` | NanoBeam 5AC (NBE-5AC-Gen2) | 8 |
| `airmax_powerbeam_5ac` | PowerBeam 5AC, 420 mm dish (PBE-5AC-Gen2) | 8 |
| `airmax_powerbeam_5ac_620` | PowerBeam 5AC, 620 mm dish (PBE-5AC-620) | 8 |
| `airmax_nanostation_5ac`, `airmax_nanostation_5ac_loco` | NanoStation 5AC, NanoStation 5AC Loco (NS-5AC, Loco5AC) | 8 |
| `airmax_liteap_gps` | LiteAP GPS (LAP-GPS) | 8 |
| `airmax_nanostation_m5`, `airmax_nanostation_m5_loco` | NanoStation M5 and M5 loco; the M2 and M2 loco have the same case (NSM5, NSM2, LocoM5, LocoM2) | 6 |

Every radio is drawn straight from the front. The two PowerBeam, the LiteBeam and the NanoBeam can be shown from the side with `view: side`, as they look on their mast.

Give any one entity of the radio as `entity`: the card finds the others of the same device by itself, whatever their names. An `entity_…` of your own replaces the one it would find.

```yaml
type: custom:appliance-internet-box-card
model: airmax_litebeam_5ac
view: side                                  # front (default) or side
name: House to barn
entity: sensor.barn_radio_wireless_distance # any entity of the radio
```

What the entities change in the drawing:

| Reported by the integration | Option | In the drawing |
|---|---|---|
| Throughput receive and transmit (airOS 8) | `entity_download`, `entity_upload` | packets in both directions, faster with more traffic; what the link can carry counts as full speed |
| Download and upload capacity | `entity_capacity_down`, `entity_capacity_up` | both at 0: *No link*, red cross on the link, no packets |
| Wireless role | `entity_radio_role` | waves from the radio (access point) or from the far end (station) |
| Wireless mode | `entity_radio_mode` | one far end, or several (point to multipoint) |
| Network role | `entity_network_role` | on the wired side: bridge, router or unknown |
| Distance, frequency | `entity_distance`, `entity_frequency` | written beside the far end |
| DHCP client, DHCP server, DHCPv6 server, PPPoE, port forwarding | `entity_dhcp_client`, `entity_dhcp_server`, `entity_dhcp6_server`, `entity_pppoe`, `entity_port_forwarding` | one tag each: filled (on), crossed out (off), dashed (no value) |
| Firmware | `entity_firmware` | green arrow (newer version), *Updating* while it is installed |
| SSID, antenna gain, uptime, CPU load | `entity_ssid`, `entity_antenna_gain`, `entity_uptime`, `entity_cpu` | tile only |
| Restart button | `entity_reboot` | button, with a confirmation |

Several of these entities are switched off in Home Assistant at first (roles, DHCP server, PPPoE, uptime, CPU load, restart button): the card shows those you switch on.

- The integration gives **no signal strength and no link state** for airOS 6 and 8. The card concludes *No link* from both capacities at 0. If you have a signal or a link entity from another source, give it as `entity_signal` (dBm or %) or `entity_link` (on = linked)
- A radio that does not answer has only unavailable entities, so it shows as *Unavailable*. To see it as *Offline*, give a connectivity entity (a ping sensor, for example) as `entity` and one entity of the radio as `entity_distance`
- No light of these radios faces forwards. On the front view, the card lights the part of the edge nearest to the real lights; on the NanoBeam from the side, its six lights are in their place. airOS reports nothing about the lights themselves
- Tiles can be hidden with `show_capacity_down`, `show_capacity_up`, `show_distance`, `show_frequency`, `show_ssid` and `show_antenna_gain: false`

## UniFi mobile routers and 5G backup

| `model` | Device | Integration |
|---|---|---|
| `unifi_umr`, `unifi_umr_industrial` | Mobile Router, Mobile Router Industrial | [UniFi Insights](https://github.com/tinkerologie/ha-unifi-insights) or [UniFi Mobility](https://github.com/xiaxiaxiamagic/unifi-mobility-ha), both community |
| `unifi_umr_ultra` | Mobile Router Ultra | UniFi Insights |
| `unifi_u5g_max`, `unifi_u5g_max_outdoor`, `unifi_u5g`, `unifi_u_lte`, `unifi_u_lte_pro` | 5G Max, 5G Max Outdoor, 5G Backup, LTE Backup, LTE Backup Pro | [UniFi Network integration](https://www.home-assistant.io/integrations/unifi/): state, clients, uptime, firmware, light and restart button, nothing about the mobile network |

The Mobile Router Ultra and Industrial and both 5G Max are drawn straight from the front, on a somewhat smaller scale than the other devices, because they are tall. The small screen of the 5G Max is drawn larger beside it. Status lights are a little larger than the real ones, so that a phone still shows them.

What the mobile entities change in the drawing:

- On the Mobile Router (`unifi_umr`), the 5G Backup and the LTE Backup (Pro), all this is on their screen, drawn larger beside them, with the connected devices and the rates; the bar at the bottom of the screen (the edge of the screen on the LTE Backup) is the state light. Without `entity_signal` the 5G Backup and the LTE Backup show a mast instead of the bars
- `entity_signal`: the bars over the device. It takes the words of the integrations (`no_signal`, `poor`, `fair`, `good`, `strong` or `excellent`), dBm (RSRP) or %
- `entity_wan_source`: `lte` shows a mast, `wan` a cloud with a plug, `wifiwan` a cloud with Wi-Fi waves (the plug or the waves alone on a screen)
- `entity_network_type`: `5G`, `LTE`… written next to the bars
- `entity_vpn`: shield with a tick (`connected`), three dots (`connecting`), a dash (`disconnected`) or a cross (`failed`)
- `entity_sim` (on = present), `entity_sim_lock` (on = locked by its PIN), `entity_sim_active` (`active`, `inactive`, `pending`, `failed`, or on / off): the SIM card
- `entity_poe` (PoE passthrough) and `entity_locate` (locate light)

```yaml
type: custom:appliance-internet-box-card
model: unifi_umr
name: Site office
entity: sensor.site_office_state
entity_signal: sensor.site_office_lte_signal
entity_wan_source: sensor.site_office_wan_source
entity_vpn: sensor.site_office_vpn_status
entity_sim_active: sensor.site_office_subscription_status
entity_devices: sensor.site_office_clients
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


## Exact native router / network equipment ranges

- [FRITZ!Box](fritzbox-exact.md)
- [TP-Link Omada](omada-exact.md)
- [ASUS](asus-exact.md)
- [Combined native internet-box category](internet-box-native-category-scope.md)
