# Mini PC

`custom:appliance-mini-pc-card`

<p align="center"><img src="../home-tech.gif" width="720" alt="Mini PC, NAS, TV box and smart scale cards"></p>
<p align="center"><img src="../mini-pc-lenovo.gif" width="640" alt="Mini PC card: Lenovo ThinkCentre M720s SFF and M920q Tiny models"></p>
<p align="center"><img src="../995-dell-optiplex.gif" width="636" alt="Mini PC card: Dell OptiPlex 7060 Micro, running and overheating"></p>

**Mini PC** (cut-out photo of the BMAX B9 Max): a home server running Home Assistant, Proxmox, Jellyfin… monitored with **Glances** or **System Monitor**. The power button breathes in blue, a light sweep runs across the case, warm air leaves the side vents (faster with the CPU load), heat rises above the lid when busy (red when overheating), network packets go up and down the cable to the globe (download in blue, upload in green, speed and brightness follow the throughput), and three neon gauges show CPU, RAM and disk.

States: off, idle (CPU below 8 %), running, busy (CPU above `cpu_busy`), overheating (CPU temperature above `temp_max`) and unavailable. `entity` is optional: a ping `binary_sensor`, a `switch` or a `device_tracker` gives on / off. Alerts: overheating, disk almost full (`disk_max`), memory saturated (`ram_max`).

![4U rack server: idle, running, busy, volume almost full](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/1087-rack-4u.gif)

![Used and free space below each volume](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/1087-storage-space.gif)

## Options

`device`: choose the device (or several) and the card finds the entities by itself: `entity_energy`, `entity_power`, `entity`, `entity_cpu`, `entity_cpu_temp`, `entity_ram`, `entity_disk`, `entity_net_down`, `entity_net_up`, `entity_uptime`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

- `model`: `bmax_b9` (default, BMAX B9 Max), `pi4`, `pi5`, `pi3`, `pi3_plus`, `pi_zero_2w` ([Raspberry Pi](#raspberry-pi) boards), `dell_optiplex_7060_micro` (Dell OptiPlex 7060 Micro, 1-litre PC standing up, three-quarter photo, round power button at the top that glows white when on, drive LED below), `home_assistant_green`, `intel_nuc` (Intel NUC 7, square box seen from three quarters, square power button at the front that glows blue when on), `minisforum_x1` (Minisforum X1, photo with the blue power button at the front), `lenovo_m715q` (Lenovo ThinkCentre M715q Tiny, three-quarter photo, round power button at the top that glows blue when on), `lenovo_m720s` (Lenovo ThinkCentre M720s SFF, slim tower, round power button at the top of the front), `lenovo_m920q` (Lenovo ThinkCentre M920q Tiny, 1-litre PC), `hp_prodesk_600_g3` (HP ProDesk 600 G3 Desktop Mini, front view, power button at the right and drive LED next to it) `rack_4u` (4U rack server with 24 disk bays, whose LEDs blink faster with the CPU load) or `mac_mini` (Mac mini, front view: only the status LED, no button) (Home Assistant Green: translucent case on a finned heat sink, no button, a small LED at the front corner lights up when it runs). Same entities and tiles for both.

Every value tile can be hidden with its `show_…` option, and `language: fr|en|de|it|es|nb|nl|pl|ro|ru|sr|sr-Latn` forces the language.

- `entity` (optional on / off: ping, switch, device_tracker)
- `entity_cpu` (%), `entity_cpu_temp`, `entity_ram` (%), `entity_disk` (%)
- `entity_disk` also accepts **a list of volumes** (`sensor.x` or `{ entity, name }`): one bar per volume instead of the disk tile; the gauge and the `disk_max` alert follow the fullest one
- each volume also accepts `used`, `available` and `total` (size sensors, all optional): a line below the bar shows the space, e.g. "31.6 TiB used · 11 TiB free". Two of them are enough, the third is computed. Sizes are converted automatically and keep the family of the sensor (GiB → TiB, GB → TB). Without a working `entity` (%), the percentage is computed from the sizes
- `entity_temps`: a list of temperature probes (`sensor.x` or `{ entity, name, max }`), shown below the tiles with the hottest one outlined. `max` is optional: above it, the probe turns red and an alert is shown
- `entity_net_down`, `entity_net_up` (any unit: B/s, kB/s, MiB/s, Mbit/s…, shown with an automatic prefix)
- `entity_uptime` (a "Last boot" timestamp or a duration in s, min, h or d)
- `entity_power` (W, smart plug)
- `entity_energy` (kWh: energy used, e.g. today's counter of the smart plug; shown in the sensor's unit)
- `extra_tiles`: a list of `{ entity, name, icon }` shown as extra tiles after the others, in the same style. `name` and `icon` are optional (default: the friendly name and the icon of the entity); a plain entity id is also accepted. Tap opens the entity's more-info; a tile whose entity is missing or `unavailable` is hidden. A long number without a unit (load average) is rounded to 2 decimals, unless you set a display precision in Home Assistant. Example: `extra_tiles: [{ entity: sensor.proxmox_last_backup, name: Last backup, icon: mdi:backup-restore }]`
- `cpu_busy` (default 70 %), `temp_max` (default 85 °C; entered in the display unit, °C or °F from `temperature_unit` or Home Assistant, the default is converted), `ram_max` (default 90 %), `disk_max` (default 90 %), `temperature_unit`
- `animations` (default true)
- `compact: true` (small fixed slots: smaller title, tiles and buttons, the illustration takes the remaining height), `transparent: true` (no card background), `illustration_size` (%)
- One checkbox per tile in the visual editor: `show_status`, `show_cpu`, `show_temp`, `show_ram`, `show_disk`, `show_down`, `show_up`, `show_uptime`, `show_power`, `show_energy` (`show_network: false` hides both network tiles)

## Raspberry Pi

![Mini PC card with a Raspberry Pi 4, 5, 3 Model B, 3 Model B+ and Zero 2 W](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/1112-mini-pc-raspberry-pi.webp)

`model: pi4`, `pi5`, `pi3` (3 Model B), `pi3_plus` (3 Model B+) and `pi_zero_2w` (Zero 2 W) draw a Raspberry Pi board seen from above in place of the photo, with the same gauges, tiles and entities as the other models.

| State | On the board |
|---|---|
| idle, running | green activity light, faster with the CPU load; the processor turns bluer as it warms up |
| busy (`cpu_busy`) | orange processor, warm air rises |
| overheating (`temp_max`) | red processor, red warm air, red CPU gauge |
| disk almost full, memory saturated | red gauge |
| network traffic | lights of the Ethernet socket, packets on the cable to the globe. The Zero 2 W has no such socket: radio waves at its antenna, blue = received, green = sent |
| off | dark, lights out (Pi 5: red light) |
| unavailable, unknown | pale, without colour |

A bare board has no vents, no power button that glows and no drive bays: the lights on the board take their place, and the storage shows in the third gauge.

The [Raspberry Pi card](raspberry-pi.md) uses the same drawings and shows more of a Raspberry Pi: undervoltage, the Active Cooler and fan speed of the Pi 5, and the Home Assistant versions.

```yaml
type: custom:appliance-mini-pc-card
model: pi5
name: Media server
entity_cpu: sensor.media_pi_cpu_usage
entity_cpu_temp: sensor.media_pi_cpu_temperature
entity_ram: sensor.media_pi_memory_usage
entity_disk: sensor.media_pi_disk_usage
entity_net_down: sensor.media_pi_network_in
entity_net_up: sensor.media_pi_network_out
```

## Example (Proxmox VE, integration from HACS)

Number of VMs / containers and extra disks go in `extra_tiles`; the node sensors of the Proxmox VE integration feed the gauges.

```yaml
type: custom:appliance-mini-pc-card
model: lenovo_m715q
name: Proxmox server
entity: switch.proxmox_plug              # smart plug (on / off)
entity_power: sensor.proxmox_plug_power
entity_energy: sensor.proxmox_plug_energy
entity_cpu: sensor.node_pve_cpu_used
entity_ram: sensor.node_pve_memory_used_percentage
entity_disk: sensor.node_pve_disk_used_percentage
entity_cpu_temp: sensor.proxmox_cpu_temperature   # any temperature sensor (script, SSH, Glances…)
extra_tiles:
  - { entity: sensor.node_pve_running_vms, name: VM, icon: mdi:server }
  - { entity: sensor.node_pve_running_containers, name: LXC, icon: mdi:cube-outline }
  - { entity: sensor.proxmox_nvme_temperature, name: NVMe, icon: mdi:harddisk }
  - { entity: sensor.disk_pve_data_used_percentage, name: Data volume, icon: mdi:harddisk }
```

## Example (4U rack: Proxmox VE, IPMI, Glances)

```yaml
type: custom:appliance-mini-pc-card
model: rack_4u
name: Proxmox storage
entity_cpu: sensor.pve_cpu_used
entity_cpu_temp: sensor.ipmi_cpu_temp
entity_ram: sensor.pve_memory_used_percentage
entity_disk:
  - entity: sensor.homenas_data_used_percentage
    name: HomeNAS
    used: sensor.homenas_data_used_storage
    available: sensor.homenas_data_available_storage
  - { entity: sensor.ssd_data_used_percentage, name: SSD-DATA }
  - { entity: sensor.ssd_cache_used_percentage, name: SSD-CACHE }
entity_temps:
  - { entity: sensor.ipmi_system_temp, name: System }
  - { entity: sensor.ipmi_pch_temp, name: PCH, max: 80 }
  - { entity: sensor.ipmi_vrm_cpu_temp, name: VRM CPU, max: 90 }
extra_tiles:
  - { entity: sensor.ipmi_fan1, name: FAN1, icon: mdi:fan }
  - { entity: sensor.pve_load_average, name: Load avg, icon: mdi:gauge }
```

## Example (System Monitor)

```yaml
type: custom:appliance-mini-pc-card
name: BMAX B9 Max
entity: binary_sensor.minipc_ping
entity_cpu: sensor.system_monitor_processor_use
entity_cpu_temp: sensor.system_monitor_processor_temperature
entity_ram: sensor.system_monitor_memory_usage
entity_disk: sensor.system_monitor_disk_usage
entity_net_down: sensor.system_monitor_network_throughput_in_eth0
entity_net_up: sensor.system_monitor_network_throughput_out_eth0
entity_uptime: sensor.system_monitor_last_boot
```

With **Glances**: `sensor.<host>_cpu_usage`, `sensor.<host>_cpu_thermal_0_temperature`, `sensor.<host>_memory_usage`, `sensor.<host>_disk_usage`, `sensor.<host>_eth0_rx`, `sensor.<host>_eth0_tx`, `sensor.<host>_uptime`.


[← All cards](../../README.md#the-cards)

## Exact HP Desktop Mini fronts
[HP EliteDesk 800 G3/G4/G5/G6/G8 and verified ProDesk range: model evidence and measured-host configuration](hp-desktop-mini.md).

## Exact Dell OptiPlex Micro fronts
[Dell OptiPlex 3050/3060/3070/3080/3090/7000 Micro: verified front variants and true host reporting](dell-optiplex-micro.md).

## Exact Lenovo ThinkCentre Tiny fronts

Ten Lenovo model selections with independently verified front connector layouts and real manually mapped host telemetry. See [Lenovo ThinkCentre Tiny models](lenovo-thinkcentre-tiny.md).

## Apple Mac mini and Mac Studio (explicit telemetry)

![Mac mini and Mac Studio CPU telemetry animation](../apple-mac-native.gif)

These sixteen model choices have original, front-on illustrations derived from the UK Apple support model-identification photographs. Hardware finishes and front controls/ports are sourced from Apple. Chip variants with identical exterior geometry intentionally share artwork: a chip name, RAM or storage capacity does not change the outside of the case. Existing `mac_mini` remains unchanged.

| Model | Apple identifier | Finish | Model key |
|---|---|---|---|
| Mac mini Intel (2018) | Macmini8,1 | Space Grey | `apple_mini_intel_2018` |
| Mac mini M1 (2020) | Macmini9,1 | Silver | `apple_mini_m1_2020` |
| Mac mini M2 (2023) | Mac14,3 | Silver | `apple_mini_m2_2023` |
| Mac mini M2 Pro (2023) | Mac14,12 | Silver | `apple_mini_m2_pro_2023` |
| Mac mini M4 (2024) | Mac16,10 | Silver | `apple_mini_m4_2024` |
| Mac mini M4 Pro (2024) | Mac16,11 | Silver | `apple_mini_m4_pro_2024` |
| Mac mini M6 (2026) | Mac18,5 | Silver | `apple_mini_m6_2026` |
| Mac mini M5 Pro (2026) | Mac17,16 | Silver | `apple_mini_m5_pro_2026` |
| Mac Studio M1 Max (2022) | Mac13,1 | Silver | `apple_studio_m1_max_2022` |
| Mac Studio M1 Ultra (2022) | Mac13,2 | Silver | `apple_studio_m1_ultra_2022` |
| Mac Studio M2 Max (2023) | Mac14,13 | Silver | `apple_studio_m2_max_2023` |
| Mac Studio M2 Ultra (2023) | Mac14,14 | Silver | `apple_studio_m2_ultra_2023` |
| Mac Studio M4 Max (2025) | Mac16,9 | Silver | `apple_studio_m4_max_2025` |
| Mac Studio M3 Ultra (2025) | Mac15,14 | Silver | `apple_studio_m3_ultra_2025` |
| Mac Studio M5 Max (2026) | Mac17,14 | Silver | `apple_studio_m5_max_2026` |
| Mac Studio M5 Ultra (2026) | Mac17,15 | Silver | `apple_studio_m5_ultra_2026` |

Sources: Apple UK [Mac mini model identification](https://support.apple.com/en-gb/102852), [2018](https://support.apple.com/en-gb/111912), [M1](https://support.apple.com/en-gb/111894), [M2/M2 Pro](https://support.apple.com/en-gb/111837), [M4/M4 Pro](https://support.apple.com/en-gb/121555), [M6/M5 Pro](https://support.apple.com/en-gb/128108); [Mac Studio identification](https://support.apple.com/en-gb/102231), [2022](https://support.apple.com/en-gb/111900), [2023](https://support.apple.com/en-gb/111835), [2025](https://support.apple.com/en-gb/122211), [2026](https://support.apple.com/en-gb/128107). Older 2014 and earlier Intel hardware is excluded from this bounded set; current host telemetry agent/OS support was not established for those Macs.

Home Assistant does not have a native model-specific Mac hardware integration. Install a compatible host monitor such as [Glances](https://nicolargo.github.io/glances/) on macOS and use the [HA Glances integration](https://www.home-assistant.io/integrations/glances/) for CPU utilisation, with temperature only if that host actually supplies a CPU temperature sensor. [Ping](https://www.home-assistant.io/integrations/ping/) can optionally supply a `binary_sensor` whose device class is `connectivity`. The optional power measurement must be a dedicated input-power entity from a separate meter or metering plug, not an estimated package power. These are manual, explicitly bound entities; no other PC model, discovered device, person, device tracker, switch or inferred presence is used as the source. No model-specific physical Mac has been tested; browser tests validate the entity contract.

```yaml
type: custom:appliance-mini-pc-card
model: apple_mini_m4_2024
entity_apple_cpu: sensor.mac_cpu_usage
entity_apple_reachability: binary_sensor.mac_ping
entity_apple_temp: sensor.mac_cpu_temperature # optional, only when genuinely measured
entity_apple_power: sensor.mac_input_power # optional, measured W or kW
```

The horizontal CPU gauge shows valid 0–100% usage. A low/zero value gives a still bar, active utilisation (8% or above) gives a smooth pulse, and the configured `cpu_busy` threshold changes the gauge to amber. No pulse when the sensor is invalid or missing, when configured reachability is unknown/unreachable, or when animation or reduced-motion preference is disabled. A reachable Ping sensor reports only network reachability; it is not proof of physical power. Without Ping, valid host telemetry is labelled as telemetry available, not network reachable. The optional meter reading remains independent of network availability. The chassis, ports, and status LED are static; neither fan speed, physical LED, power, heat, storage activity nor remote start/shutdown is inferred. No new control/service call is provided. The existing generic Mac mini photo and behavior remain available for backwards compatibility.
