# NAS

[Six DiskStation front views](diskstation-usage.md) use manual DSM CPU and memory mappings only. The drive, power, status and action options described below apply to other profiles.

`custom:appliance-nas-card`

<p align="center"><img src="../home-tech.gif" width="720" alt="Mini PC, NAS, TV box and smart scale cards"></p>

<p align="center"><img src="../nas-models.gif" width="376" alt="NAS card: Synology DS423+, DS925+, TerraMaster F4-423 and F4-425"></p>

<p align="center"><img src="../terramaster-f6-424.gif" width="376" alt="NAS card: TerraMaster F6-424, idle, very active, disk 4 failing"></p>

<p align="center"><img src="../1148-nas-12-bays.gif" width="640" alt="NAS card with 12 bays: Synology DS2419+II photo and generic drawing, idle, very active, disk 10 failing"></p>

<p align="center"><img src="../1054-ugreen-dxp2800.gif" width="376" alt="NAS card: UGREEN NASync DXP2800, idle, very active, disk 2 failing"></p>

**NAS** (cut-out photos, 2, 4, 5, 6, 8 or 12 bays, or a **generic** drawing of 1, 2, 4, 5, 6, 8 or 12 bays), made for the **Synology DSM**, **TerraMaster TNAS (TOS)** and **Unraid** (UGREEN NASync) integrations. Models with `model`: `synology_ds423` (default, DS423+), `synology_ds925` (DS925+), `terramaster_f4_423`, `terramaster_f4_425`, `terramaster_f6_424` (TerraMaster F6-424, 6 bays, `entity_drive_5` and `entity_drive_6` available), `ugreen_dxp4800_plus` (UGREEN DXP4800 Plus, 4 bays) and `ugreen_idx6011_pro` (UGREEN iDX6011 Pro, 6 bays, `entity_drive_5` and `entity_drive_6` available), `ugreen_idx6011` (UGREEN iDX6011 without the screen, 6 bays), `qnap_ts251` (QNAP TS-251+, 2 bays) and `qnap_ts253` (QNAP TS-253, 2 bays; only `entity_drive_1` and `entity_drive_2`), `qnap_ts453b` (QNAP TS-453B, 4 bays under the magnetic cover; disk LEDs under the OLED screen), `synology_ds223` (Synology DS223, 2 bays behind the front cover; only `entity_drive_1` and `entity_drive_2`), `synology_ds218j` (Synology DS218j, white, same case as the DS216j / DS215j / DS220j / DS223j, 2 bays behind the front cover; only `entity_drive_1` and `entity_drive_2`; `synology_ds215j`, `synology_ds216j`, `synology_ds220j` and `synology_ds223j` are accepted too and show the same picture), `synology_ds211j` (Synology DS211j, white, 2 internal bays, light-bar LEDs; only `entity_drive_1` and `entity_drive_2`), `ugreen_dh2300` (UGREEN NASync DH2300, 2 bays under the lid; only `entity_drive_1` and `entity_drive_2`), `ugreen_dxp2800` (UGREEN NASync DXP2800, 2 bays; only `entity_drive_1` and `entity_drive_2`, plus `entity_nvme_1` and `entity_nvme_2` for the internal SSDs), `synology_ds224` (Synology DS224+, 2 bays; only `entity_drive_1` and `entity_drive_2`), `synology_ds1525` (Synology DS1525+, 5 bays, `entity_drive_1` to `entity_drive_5`; the STATUS and DISK 1 to 5 LEDs of the photo come alive), `wd_ex2_ultra` (WD My Cloud EX2 Ultra, 2 bays behind the front; only `entity_drive_1` and `entity_drive_2`; its blue power and disk LEDs come alive). `synology_ds1812` (Synology DS1812+, 8 bays, `entity_drive_1` to `entity_drive_8` available), `synology_ds2419` (Synology DS2419+II, 12 horizontal bays in 2 columns, `entity_drive_1` to `entity_drive_12`, numbered as on the front: 1-2 on the top row, 11-12 on the bottom row; the STATUS, ALERT, LAN and disk LEDs come alive), `asustor_2bay`, `asustor_4bay` and `asustor_6bay` (Asustor NAS, cut-out photos with the green disk LEDs and the blue front LEDs; `entity_drive_1` is the first disk, the one the Asustor integration calls `disk0`). On the UGREEN models the power button LED is the STATUS LED, and the white LED strip follows the disks. The STATUS and DISK LEDs of the photo come alive: the disk LEDs blink faster with the activity, a read beam sweeps across the bays, data packets fly to the volume ring (upload) or leave it (download), a failing disk blinks orange and its bay pulses red, the STATUS LED blinks orange on any alert, the power button breathes in blue and heat rises above the case when too hot. On the side: a volume ring (red above `volume_max`), download / upload bars and a temperature bar.

States: off, idle, running, very active (CPU above `cpu_busy` or high throughput), warning and unavailable. Alerts: volume degraded or crashed, disk N problem (DSM status or temperature above `disk_temp_max`), overheating, volume almost full, security warning. A "DSM update available" line shows when `entity_update` is on. Click a bay to open its disk.

### Synology RackStation Plus

Choose the model printed on the chassis. Each model has one dark factory finish. The default view is straight on. Choose `view: side` for a raised three-quarter view. The RP variants share the front layout of their standard counterparts and have their own model markings.

| Model and manufacturer support | Selector | OEM front panel |
|---|---|---|
| [RS422+](https://www.synology.com/en-us/support/download/RS422%2B) | `synology_rs422_plus` | [1U, four bays](https://www.synology.com/img/products/detail/RS422plus/backpanel_01.png) |
| [RS822+](https://www.synology.com/en-us/support/download/RS822%2B) | `synology_rs822_plus` | [1U, four bays](https://www.synology.com/img/products/detail/RS822plus/backpanel_01.png) |
| [RS822RP+](https://www.synology.com/en-us/support/download/RS822RP%2B) | `synology_rs822rp_plus` | [1U, four bays](https://www.synology.com/img/products/detail/RS822RPplus/backpanel_01.png) |
| [RS1221+](https://www.synology.com/en-us/support/download/RS1221%2B) | `synology_rs1221_plus` | [2U, eight bays](https://www.synology.com/img/products/detail/RS1221plus/backpanel_01.png) |
| [RS1221RP+](https://www.synology.com/en-us/support/download/RS1221RP%2B) | `synology_rs1221rp_plus` | [2U, eight bays](https://www.synology.com/img/products/detail/RS1221RPplus/backpanel_01.png) |

Use the [Home Assistant Synology DSM integration](https://www.home-assistant.io/integrations/synology_dsm/). Replace these illustrative entity IDs with the sensors your NAS exposes.

```yaml
type: custom:appliance-nas-card
model: synology_rs1221_plus
entity_cpu: sensor.example_cpu_total_load
entity_ram: sensor.example_memory_real_usage
entity_volume_used: sensor.example_volume_percentage_used
entity_net_down: sensor.example_network_down
entity_net_up: sensor.example_network_up
entity_drive_1: sensor.example_drive_1_status
entity_drive_1_temp: sensor.example_drive_1_temperature
```

Check each disk mapping against Storage Manager. The [DSM sensor definitions](https://github.com/home-assistant/core/blob/519d9d22e6aeb8830f12d45400016d280f2170b1/homeassistant/components/synology_dsm/sensor.py) distinguish `disk_status` from SMART and temperature. Use **Status** for each mapped drive. A temperature alone never establishes disk health. The disk tile counts known states only. A blank indicator means no recognized status. Markers show dashboard data and do not reproduce hardware activity LEDs. The QNAP integration exposes a different drive SMART sensor.

The activity badge summarizes reported metrics. Network animation follows positive upload or download rates. A reported drive fault highlights its bay. Enable reduced motion or set `animations: false` for a static display. Leave power unmapped unless you have a separate measured power sensor in W or kW.

![Synthetic DSM readings on RackStation fronts, including a reported disk fault and unavailable sensors](../synology-rackstation.gif)

### Synology Plus front views

Use `synology_ds220_plus` (covered bays), `synology_ds720_plus`, `synology_ds920_plus`, `synology_ds923_plus`, `synology_ds1621_plus` or `synology_ds1821_plus`. These drawings use the standard NAS editor. The older DS220j selection is a different model. All six are the standard black/charcoal finish; DS920+ and DS923+ share the same physical front geometry and differ by model label, not a claimed color option. Refurbished/drives-included bundles do not create distinct physical finishes. Original drawings represent the measured front proportions and documented controls. The six Synology and four QNAP additions default to a true straight-on `view: front`, without side panel projection. Set `view: side` for the preserved original angled view. Both orientations share exactly the same measured state, drive mapping, controls and animations; the visible tray hit targets track their artwork. Existing older NAS photos and models keep their own appearance.

<p align="center"><img src="../1168-nas-front-views.gif" width="850" alt="All ten Synology and QNAP models from straight in front and the optional original angled view, normal and compact with simulated HA states"></p>

<p align="center"><img src="../roadmap-synology-plus.gif" width="800" alt="Synology Plus NAS original angled-view runtime demo: six chassis, idle, transfer, disk fault and unavailable, normal and compact"></p>

OEM front panel and dimensions: [DS220+](https://global.download.synology.com/download/Document/Hardware/HIG/DiskStation/20-year/DS220%2B/enu/Syno_HIG_DS220_Plus_enu.pdf), [DS720+](https://global.download.synology.com/download/Document/Hardware/DataSheet/DiskStation/20-year/DS720%2B/enu/Synology_DS720_Plus_Data_Sheet_enu.pdf), [DS920+](https://global.download.synology.com/download/Document/Hardware/HIG/DiskStation/20-year/DS920%2B/enu/Syno_HIG_DS920_Plus_enu.pdf), [DS923+](https://kb.synology.com/en-ph/HIGs/DS923p_HIG/1), [DS1621+](https://global.download.synology.com/download/Document/Hardware/DataSheet/DiskStation/21-year/DS1621%2B/enu/Synology_DS1621_Plus_Data_Sheet_enu.pdf) and [DS1821+](https://global.download.synology.com/download/Document/Hardware/HIG/DiskStation/21-year/DS1821%2B/enu/Syno_HIG_DS1821%2B_enu.pdf). Future model candidates are listed in the [manufacturer's catalog](https://www.synology.com/en-uk/products?product_line=ds_plus%2Cds_xs); the six additions here are not an exhaustive Synology range.

Select your [Synology DSM](https://www.home-assistant.io/integrations/synology_dsm/) device or assign sensors directly. Verify the drive numbers against Storage Manager. Some diagnostic entities may need enabling. Example entity IDs are placeholders. The [integration source](https://github.com/home-assistant/core/blob/dev/homeassistant/components/synology_dsm/sensor.py) exposes CPU and memory usage, network rates, volume and drive status/temperatures; there is no electrical power sensor or physical LED state from DSM.

```yaml
type: custom:appliance-nas-card
model: synology_ds720_plus
view: front # default; side selects the original angled view
entity_cpu: sensor.nas_cpu_total_load
entity_volume_used: sensor.nas_volume_1_volume_used
entity_net_down: sensor.nas_download
entity_drive_1: sensor.nas_drive_1_status
entity_drive_2: sensor.nas_drive_2_status
```

Use percentage readings for CPU and volume usage. The flow overlay represents reported network transfer. Steady green marks a recognized healthy drive reading, amber a mapped fault or temperature alert. Unknown or unassigned positions stay dark. The disk count summarizes known readings only. No spindle movement, physical LED pattern or disk I/O is inferred. The activity badge estimates workload from available CPU or transfer rates.

An optional primary `entity` can be a separately configured connectivity sensor. A missing primary, lost connectivity (including disconnected/unreachable) or unknown state makes readings unavailable. Only an explicit power switch reporting off shows power off. Without a primary the card relies on available DSM measurements, which may be delayed. It cannot determine electrical power from reachability.

### QNAP TS-433 and TS-464U

| Manufacturer hardware | Model selector | Front and factory finish |
|---|---|---|
| [TS-433-4G](https://www.qnap.com/en/product/ts-433/specs/hardware) | `qnap_ts433` | [White desktop, dark left strip and four vertical trays](https://www.qnap.com/i/_attach_file/product/photo/1000_625@2x/617_1769999234_TS-433_front.png) |
| [TS-464U-4G and TS-464U-8G](https://www.qnap.com/en/product/ts-464u/specs/hardware) | `qnap_rack_ts464u` | [Black 1U front, silver chassis and four horizontal trays](https://www.qnap.com/i/_attach_file/product/photo/1000_625@2x/621_1639020787_TS-464U-SP_front.png) |

The memory variants share one front. Choose the default straight-on view or set `view: side` for an angled drawing. These choices cover the listed models only. The TS-464 desktop has a separate selector. The RP rack variant is outside this set.

Use the [native QNAP integration](https://www.home-assistant.io/integrations/qnap/). Enable the per-drive and per-interface diagnostic sensors you need. [Home Assistant’s sensor definitions](https://github.com/home-assistant/core/blob/519d9d22e6aeb8830f12d45400016d280f2170b1/homeassistant/components/qnap/sensor.py#L130-L184) disable these by default. Replace these sample IDs with entities from your own NAS.

```yaml
type: custom:appliance-nas-card
model: qnap_ts433
entity_cpu: sensor.example_cpu_usage
entity_net_down: sensor.example_adapter_1_rx
entity_net_up: sensor.example_adapter_1_tx
entity_drive_1: sensor.example_drive_1_smart_status
entity_drive_1_temp: sensor.example_drive_1_temperature
```

- Map each `entity_drive_N` to **Drive SMART status**. The [QNAP sensor](https://github.com/home-assistant/core/blob/519d9d22e6aeb8830f12d45400016d280f2170b1/homeassistant/components/qnap/sensor.py#L436-L460) passes through SMART health and supplies a `Drive` attribute. The number must match N. The [Home Assistant fixture](https://github.com/home-assistant/core/blob/519d9d22e6aeb8830f12d45400016d280f2170b1/tests/components/qnap/conftest.py#L114-L121) reports `OK` for a drive and `good` for the system.
- Only matching `OK` reports light a static dashboard marker and count toward the disk tile. For example, 2/2 means two recognized readings. Missing, unrecognized and mismatched readings stay neutral. Check QTS directly for warnings. No activity, installed disk count or health is inferred from temperature. The integration's missing-temperature fallback of 0 °C is ignored.
- Map download and upload to separate RX and TX rate sensors. Positive measured rates drive the network animation. Reduced motion and `animations: false` keep it still. Leave power blank unless you have a measured W or kW sensor.

![Synthetic QNAP readings rendered by the NAS card in both views, including unknown SMART and unavailable data](../qnap-ts433-ts464u.gif)

### QNAP TS-x64 and TS-873A

| Model | Selector | Front | Manufacturer configurations |
|---|---|---|---|
| [TS-264](https://www.qnap.com/en/product/ts-264/specs/hardware) | `qnap_ts264` | Covered, two bays | 8G |
| [TS-464](https://www.qnap.com/en/product/ts-464/specs/hardware) | `qnap_ts464` | Covered, four bays | 4G and 8G |
| [TS-664](https://www.qnap.com/en/product/ts-664/specs/hardware) | `qnap_ts664` | Covered, six bays | 4G and 8G |
| [TS-873A](https://www.qnap.com/en/product/ts-873a/specs/hardware) | `qnap_ts873a` | Eight exposed trays | 8G |

<p align="center"><img src="../roadmap-qnap-nas.gif" width="800" alt="QNAP NAS original angled-view runtime demo: four chassis, idle, transfer, drive warning and unavailable, normal and compact"></p>

The 4G and 8G suffixes refer to RAM capacity, not additional finishes; one selector per chassis avoids duplicate artwork. The TS-x64 series has black and champagne trim, while the TS-873A has graphite and black exposed trays. Only these four chassis are added. See the [QNAP product catalog](https://www.qnap.com/en/product/) for other models.

The [QNAP integration](https://www.home-assistant.io/integrations/qnap/) and its [sensor source](https://github.com/home-assistant/core/blob/dev/homeassistant/components/qnap/sensor.py) can provide CPU and memory percentages, system temperature, per-interface RX/TX rates, volume percentage used and individual SMART health and temperature. Availability varies with the NAS and account. Check the interface, volume and drive numbers on your device. Use the standard NAS picker and verify its suggested entities; manually map the correct QNAP SMART/temperature sensors per drive and RX/TX sensors per interface if they are not selected. These example IDs are placeholders.

```yaml
type: custom:appliance-nas-card
model: qnap_ts264
view: front # default; side selects the original angled view
entity_cpu: sensor.nas_cpu_usage
entity_ram: sensor.nas_memory_percent_used
entity_temp: sensor.nas_system_temp
entity_volume_used: sensor.nas_volume_1_percentage_used
entity_net_down: sensor.nas_ethernet_1_rx
entity_net_up: sensor.nas_ethernet_1_tx
entity_drive_1: sensor.nas_drive_1_smart_status
entity_drive_1_temp: sensor.nas_drive_1_temperature
entity_drive_2: sensor.nas_drive_2_smart_status
```

Without a primary entity, usable readings establish availability. Optionally map a separate connectivity binary sensor to `entity`. A missing or disconnected primary hides readings. Only a mapped power switch reporting off displays power off. A disconnected NIC alone cannot establish electrical power. Map system health to a separate diagnostic view if needed. The primary field is for availability.

Activity uses measured CPU and network rates. Network flow does not imply disk access. Drive lights summarize mapped health or threshold alerts. Missing and unrecognized health readings stay dark and do not count as healthy drives. Use SMART text such as Good or Warning, or a problem binary sensor with on meaning fault. HA Core may use 0 °C for missing QNAP drive temperatures, so that value is suppressed even if genuine. No drive or power commands are added.

## Options

`device`: choose the device (or several) and the card finds the entities by itself: `entity_volume`, `entity_volume_used`, `entity_volume_free`, `entity_cpu`, `entity_ram`, `entity_temp`, `entity_net_down`, `entity_net_up`, `entity_uptime`, `entity_security`, `entity_update`, `entity_drive_1` to `entity_drive_8`, `entity_drive_1_temp` to `entity_drive_8_temp`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

Every value tile can be hidden with its `show_…` option, and `language: fr|en|de|it|es|nb|nl|pl|ro|ru|sr|sr-Latn` forces the language.

- `entity` (optional on / off: ping, switch)
- `entity_volume` (volume status), `entity_volume_used` (%). **Both accept a list for several volumes**: the ring and the alert follow the fullest one (`volume_max`)
- `entity_volume_free` (free space of the volume, e.g. `sensor.nas_free_space_volume_1`, in B, kB, MB, GB, TB, KiB, MiB, GiB or TiB: shown in GB or TB next to the percentage; **a list of several volumes** shows the total free space)
- `entity_uptime` (uptime: a timestamp sensor « last boot », or a duration in s, min, h or d)
- `entity_cpu` (%), `entity_ram` (%), `entity_temp` (system temperature)
- `entity_net_down`, `entity_net_up` (DSM gives kB/s, shown as kB/s or MB/s)
- `entity_drive_1` … `entity_drive_4` (`entity_drive_6` on the 6-bay iDX6011 Pro) (disk status: a text sensor for DSM, or the `binary_sensor` « problem » of TerraMaster, on = fault), `entity_drive_1_temp` … `entity_drive_4_temp` (up to `entity_drive_12` and `entity_drive_12_temp` on the 12-bay models)
- `entity_nvme_1`, `entity_nvme_2` (SSD NVMe status or `binary_sensor` « problem »), `entity_nvme_1_temp`, `entity_nvme_2_temp`: counted in the disks tile and in the alerts (« SSD N: problem »), they have no bay on the photo
  All four disks, and each temperature, are optional: fill in only the entities your integration provides (DSM does not always report every disk temperature). The disks tile counts only the disks you set (`OK / known`) and shows the highest temperature among those that have one.
- `entity_parity` (binary_sensor, **off = invalid**: « Parity invalid » alert) and `entity_flash` (binary_sensor, on = problem: USB flash boot device alert), for Unraid. Each alert can be unchecked in the visual editor (`show_parity`, `show_flash`)
- `entity_security` (binary_sensor, on = problem), `entity_update` (update entity), `entity_power` (W)
- `cpu_busy` (default 60 %), `volume_max` (default 85 %), `temp_max` (default 60 °C), `disk_temp_max` (default 50 °C), `temperature_unit`. Temperature thresholds are entered in the display unit (°C or °F, from `temperature_unit` or Home Assistant); the defaults are converted
- `animations` (default true)
- `compact: true` (small fixed slots: smaller title, tiles and buttons, the illustration takes the remaining height), `transparent: true` (no card background), `illustration_size` (%)
- One checkbox per tile in the visual editor: `show_status`, `show_volume`, `show_free`, `show_cpu`, `show_ram`, `show_temp`, `show_disks`, `show_down`, `show_up`, `show_uptime`, `show_power` (`show_network: false` hides both network tiles)

## TerraMaster example (TNAS integration)

```yaml
type: custom:appliance-nas-card
model: terramaster_f4_423
entity_cpu: sensor.cpu_usage
entity_ram: sensor.memory_usage
entity_temp: sensor.system_temperature
entity_volume_used:            # one or several volumes
  - sensor.volume_1_usage
  - sensor.volume_2_usage
entity_drive_1: binary_sensor.hdd_1_problem
entity_drive_1_temp: sensor.hdd_1_temperature
entity_drive_2: binary_sensor.hdd_2_problem
entity_drive_2_temp: sensor.hdd_2_temperature
entity_nvme_1: binary_sensor.nvme_1_problem
entity_nvme_1_temp: sensor.nvme_1_temperature
```

## UGREEN example (Unraid integration)

Unraid names disks by pool, not by slot: map each bay to the pool it holds. The health `binary_sensor` is on when there is a problem.

```yaml
type: custom:appliance-nas-card
model: ugreen_idx6011_pro
entity_volume: sensor.controlroom_unraid_idx_array_state
entity_volume_used:              # the ring follows the fullest one
  - sensor.controlroom_unraid_idx_array_usage
  - sensor.controlroom_unraid_idx_disk_daten_usage
  - sensor.controlroom_unraid_idx_disk_sicherung_usage
entity_drive_1: binary_sensor.controlroom_unraid_idx_disk_daten_health
entity_drive_1_temp: sensor.unraid_disk_daten_temperature
entity_drive_2: binary_sensor.controlroom_unraid_idx_disk_daten2_health
entity_drive_2_temp: sensor.unraid_disk_daten2_temperature
entity_drive_3: binary_sensor.controlroom_unraid_idx_disk_daten3_health
entity_drive_3_temp: sensor.unraid_disk_daten3_temperature
entity_drive_4: binary_sensor.controlroom_unraid_idx_disk_sicherung_health
entity_drive_4_temp: sensor.unraid_disk_sicherung_temperature
entity_nvme_1: binary_sensor.controlroom_unraid_idx_disk_apps_health
entity_nvme_1_temp: sensor.unraid_disk_apps_temperature
entity_nvme_2: binary_sensor.controlroom_unraid_idx_disk_vms_health
entity_nvme_2_temp: sensor.unraid_disk_vms_temperature
entity_parity: binary_sensor.controlroom_unraid_idx_parity_valid
entity_flash: binary_sensor.controlroom_unraid_idx_disk_flash_health
```

## Synology example

```yaml
type: custom:appliance-nas-card
name: DS423+
entity_volume: sensor.ds423_volume_1_status
entity_volume_used: sensor.ds423_volume_1_volume_used
entity_cpu: sensor.ds423_cpu_utilization_total
entity_ram: sensor.ds423_memory_usage_real
entity_temp: sensor.ds423_temperature
entity_net_down: sensor.ds423_download_throughput
entity_net_up: sensor.ds423_upload_throughput
entity_drive_1: sensor.ds423_drive_1_status
entity_drive_1_temp: sensor.ds423_drive_1_temperature
entity_drive_2: sensor.ds423_drive_2_status
entity_drive_2_temp: sensor.ds423_drive_2_temperature
entity_drive_3: sensor.ds423_drive_3_status
entity_drive_3_temp: sensor.ds423_drive_3_temperature
entity_drive_4: sensor.ds423_drive_4_status
entity_drive_4_temp: sensor.ds423_drive_4_temperature
entity_security: binary_sensor.ds423_security_status
entity_update: update.ds423_dsm_update
```



## Generic NAS (any number of bays)

No photo of your model? `model: generic_1`, `generic_2`, `generic_4`, `generic_5`, `generic_6`, `generic_8` or `generic_12` (6 columns × 2 rows, disks 1 to 6 on top) draws a plain NAS with that many bays, with the same animations as the photo models (blinking drive LEDs, reading beam, red bay when a disk fails, status LED, volume ring, network flow). The visual editor shows one `entity_drive_N` / `entity_drive_N_temp` pair per bay (up to 8).

```yaml
type: custom:appliance-nas-card
model: generic_8
entity_drive_1: sensor.ds3018_drive_1_status
entity_drive_2: sensor.ds3018_drive_2_status
# … up to entity_drive_8
```

## Synology DS1525+

<p align="center"><img src="../nas-ds1525.gif" width="400" alt="Synology DS1525+, 5 bays"></p>

`model: synology_ds1525`: photo of the 5-bay DS1525+ with its STATUS and DISK 1 to 5 LEDs. Same options as the other Synology models.

## UniFi UNAS

`unifi_unas_2` and `unifi_unas_4` (also `unifi_unas_2_black`, `unifi_unas_4_black`), `unifi_unas_pro` (7 bays), `unifi_unas_pro_4` and `unifi_unas_pro_8`: drawings, for the community integrations [unifi-unas](https://github.com/cardouken/homeassistant-unifi-unas), [ha-unifi-drive](https://github.com/memphi2/ha-unifi-drive), [unifi-unas-ha](https://github.com/LayerTM/unifi-unas-ha) and [unifi-unas](https://github.com/SH1FT-W/unifi-unas). All are drawn straight from the front. Offline, the case goes dark with lights and screen out; `isolated` leaves the case and its light on. On the UNAS Pro, the lines on the small screen are the status light, with the space used in the middle, as a number and a bar; the UNAS Pro 4 and Pro 8 have a light bar and no screen, so `entity_display` changes nothing there. The UNAS 2 has no visible bays: its screen, drawn larger beside it, shows the pool, the space used, the two drives, the backup, the fans and the transfer rates. Fill in what yours provides:

- `entity`: `online`, `offline`, `setup`, `update_available`, a connectivity sensor, or the state sensor of the [UniFi Network integration](https://www.home-assistant.io/integrations/unifi/)
- `entity_volume`: state of the pool, as text or as a problem sensor. Each one has its own colour and symbol on the ring (on the screen for the UNAS 2 and UNAS 4): healthy, not protected yet, degraded, at risk, file system problem, bad blocks (found, or a risk), error, checking, check paused, synchronising, expanding, replacing, repairing, preparing, maintenance
- `entity_scrub`: disk check, when it has its own sensor. `entity_pool_progress`: progress of the work, in %
- `entity_drive_N`: `optimal`, `at_risk` / `Warning`, `degraded` or a problem sensor, empty
- `entity_backup_status`: idle, running, done, failed, cancelled
- `entity_fan_fault`: `overheat`, `cpu_floor`, `cpu_overheat`, `no_temperature_data`
- `entity_led` (status light), `entity_display` (front screen), `entity_reboot` (button)
- `entity_update`: one update entity or a list (UniFi OS and Drive)

```yaml
type: custom:appliance-nas-card
model: unifi_unas_pro
entity: binary_sensor.unas_device_online
entity_volume: sensor.unas_pool_1_status
entity_volume_used: sensor.unas_pool_1_usage
entity_pool_progress: sensor.unas_pool_rebuild_progress
entity_cpu: sensor.unas_cpu_usage
entity_drive_1: sensor.unas_drive_1_status
entity_drive_2: sensor.unas_drive_2_status
entity_update:
  - update.unas_unifi_os
  - update.unas_drive
```

## Asustor

<p align="center"><img src="../nas-asustor.gif" width="760" alt="Asustor NAS, 6, 4 and 2 bays"></p>

Works with the [ha-asustor](https://github.com/aubierr/ha-asustor) integration. Example (4 bays), with the entity names it creates:

```yaml
type: custom:appliance-nas-card
model: asustor_4bay
entity_cpu: sensor.nasasustor_utilisation_cpu
entity_ram: sensor.nasasustor_utilisation_memoire
entity_temp: sensor.nasasustor_temperature_systeme
entity_volume: sensor.nasasustor_volume_1_etat
entity_volume_used: sensor.nasasustor_volume_1_utilisation
entity_net_down: sensor.nasasustor_eth0_debit_en_reception
entity_net_up: sensor.nasasustor_eth0_debit_en_emission
entity_drive_1: binary_sensor.nasasustor_disk0_probleme
entity_drive_1_temp: sensor.nasasustor_disk0_temperature
entity_drive_2: binary_sensor.nasasustor_disk1_probleme
entity_drive_2_temp: sensor.nasasustor_disk1_temperature
```

The visual editor fills these in automatically when the entities exist.

[← All cards](../../README.md#the-cards)
