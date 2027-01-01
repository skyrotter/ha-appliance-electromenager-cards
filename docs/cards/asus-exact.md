# ASUS router frontal model references

`custom:appliance-internet-box-card` — select the exact hardware model manually. The eight selectors below depict seven OEM hardware names with one genuine finish choice. All illustrations are straight-on; no angles or rear ports are invented. XT12 and ET12 share the sourced cabinet shape. The front indicator apertures are neutral illustrations, never telemetry. The RT-AX88U antenna length is an illustrative manual-based proportion, not an OEM-published overall dimension.

| `model` | Finish / reference | Official cabinet and source |
|---|---|---|
| `asus_zenwifi_xt8_white`, `asus_zenwifi_xt8_black` | XT8 white and black | 160 × 75 × 161.5 mm; [OEM specs](https://www.asus.com/networking-iot-servers/whole-home-mesh-systems/asus-zenwifi/asus-zenwifi-ax-xt8/techspec/), [OEM guide](https://dlcdnets.asus.com/pub/ASUS/wireless/ZenWiFi_XT8/EU150200226501MAS_R02.pdf#page=4) |
| `asus_zenwifi_pro_xt12` | XT12 black | 115 × 115 × 241 mm; [OEM specs](https://www.asus.com/uk/networking-iot-servers/whole-home-mesh-systems/asus-zenwifi/asus-zenwifi-pro-xt12/techspec/), transparent upper cap and vertical ventilation |
| `asus_zenwifi_pro_et12` | ET12 black | 115 × 115 × 241 mm; [OEM specs](https://www.asus.com/us/networking-iot-servers/whole-home-mesh-systems/asus-zenwifi/asus-zenwifi-pro-et12/techspec/), [OEM guide](https://dlcdnets.asus.com/pub/ASUS/wireless/ZenWiFi_ET12/E19128_ZenWiFi_Pro_ET12_one-page_2PK_QSG_WEB.pdf) |
| `asus_zenwifi_bq16` | BQ16 white | 174.2 mm width × 214 mm height × 72 mm depth; [OEM specs](https://www.asus.com/uk/networking-iot-servers/whole-home-mesh-wifi-system/zenwifi-wifi-systems/asus-zenwifi-bq16/techspec/), [OEM manual](https://dlcdnets.asus.com/pub/ASUS/wireless/ZenWiFi_BQ16/E23764_ZenWiFi_BQ16_UM_0423.pdf) |
| `asus_rt_ax58u` | Original RT-AX58U black, 4 external antennas | 224 × 129 × 160 mm with antennas; [OEM specs](https://www.asus.com/networking-iot-servers/whole-home-mesh-systems/aimesh-wifi-routers-and-systems/rt-ax58u/techspec/), [OEM QSG front](https://dlcdnets.asus.com/pub/ASUS/wireless/RT-AX58U/Q17109_RT-AX58U_QSG_v2_WEB.pdf#page=3) |
| `asus_rt_ax86u` | Original RT-AX86U black, upright, 3 external antennas | 242 × 100 × 325 mm with antennas; [OEM specs](https://www.asus.com/networking-iot-servers/wifi-routers/asus-gaming-routers/rt-ax86u/techspec/), [OEM QSG](https://dlcdnets.asus.com/pub/ASUS/wireless/RT-AX86U/Q16249a_RT-AX86U_QSG_WEB.pdf#page=1) |
| `asus_rt_ax88u` | Original RT-AX88U black, 4 external antennas, front USB and physical buttons | 300 × 188 × 60.5 mm body; [OEM specs](https://www.asus.com/networking-iot-servers/wifi-routers/asus-gaming-routers/rt-ax88u/techspec/), [OEM QSG](https://dlcdnets.asus.com/pub/ASUS/wireless/RT-AX88U/A16190_RT-AX88U_QSG_V6_WEB.pdf#page=3) |

[HA ASUSWRT integration](https://www.home-assistant.io/integrations/asuswrt/) supports ASUSWRT firmware with model/protocol-dependent sensors. Its [AsusRouter dependency](https://github.com/Vaskivskyi/asusrouter) lists each of these seven model names as user-confirmed compatible; this is not a guarantee of every firmware/region or every optional sensor. Its [HA sensor source](https://github.com/home-assistant/core/blob/dev/homeassistant/components/asuswrt/sensor.py) distinguishes measured rates, increasing totals, count and diagnostics. Firmware versions and AiMesh role affect available entities. Use only entities supplied by your actual installation.

```yaml
type: custom:appliance-internet-box-card
model: asus_zenwifi_pro_et12
entity_download: sensor.router_download_speed
entity_upload: sensor.router_upload_speed
entity_devices: sensor.router_devices_connected
# Optional, independently verified connectivity sensor, not inferred from traffic:
entity: binary_sensor.router_connectivity
```

Positive, finite, correctly typed measured RX/TX rates animate external abstract packet marks: no synthetic Wi-Fi broadcasts, WAN link inference, individual port activity or physical LED changes. No connectivity badge without explicit mapping; only a `binary_sensor` with `connectivity` device class reports online/offline. Zero, unknown, total bytes, wrong direction native translations, or malformed rates never animate. An explicit offline state suppresses traffic motion. `animations: false` and reduced motion suppress packet animation. Count, totals, CPU temperature, CPU and memory use, last boot/uptime are optional actual typed data. No native commands, Wi-Fi switches, restart or LED controls are advertised or executed by these exact models. Extra tiles are explicitly mapped user data, not invented hardware details. XT8 revisions, AX58U V2, AX86U Pro/S, AX88U Pro, BQ16 Pro and other regional/revision variants remain separately unclaimed. No live hardware or unbounded catalogue claim.

## Actual fixture preview

![Actual measured traffic fixture](../asus-router-reported-traffic.gif)

Nine actual browser-capture frames of mapped fixture states. RX/TX motion is separate from the stationary physical casing. These are simulated Home Assistant entity states, not live-device measurements.
