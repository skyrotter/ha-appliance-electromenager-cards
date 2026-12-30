# Raspberry Pi

`custom:appliance-raspberry-pi-card`

A **Raspberry Pi 4 drawn in SVG** (top view), fed by the **System Monitor** integration (or Glances). The green ACT LED blinks faster with the CPU load, the processor glows from blue to red with the temperature, the Ethernet port blinks and packets run down / up the cable with the network rate. Heat rises above the board when it is busy or hot, and a bolt flashes on **undervoltage**. Tiles with a progress bar: CPU, temperature, RAM, disk.

`device`: choose the device (or several) and the card finds the entities by itself: `entity_cpu`, `entity_cpu_temp`, `entity_ram`, `entity_ram_free`, `entity_disk`, `entity_net_down`, `entity_net_up`, `entity_data_down`, `entity_data_up`, `entity_uptime`, `entity_power_status`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

```yaml
type: custom:appliance-raspberry-pi-card
name: RPi4
entity_cpu: sensor.rpi_processor_use
entity_cpu_temp: sensor.rpi_processor_temperature
entity_ram: sensor.rpi_memory_use_percent
entity_ram_free: sensor.rpi_memory_free
entity_disk: sensor.rpi_disk_use_percent
entity_net_down: sensor.rpi_network_throughput_in_eth0
entity_net_up: sensor.rpi_network_throughput_out_eth0
entity_data_down: sensor.rpi_network_in_eth0
entity_data_up: sensor.rpi_network_out_eth0
entity_uptime: sensor.rpi_last_boot
entity_power_status: binary_sensor.rpi_power_status
```

### Raspberry Pi 5

![Raspberry Pi 5, bare and with the Active Cooler: idle, busy, overheating](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/1111-raspberry-pi-5.gif)

`model: pi5` draws the **Raspberry Pi 5** to scale: USB ports above the Ethernet port (the reverse of the Pi 4), metal lid on the processor, RP1 chip, power button, and one status LED, green and blinking when it runs, red when it is off. Same tiles and entities as the Pi 4. `active_cooler: true` adds the official **Active Cooler**. Its fan follows `entity_fan`; without it, the speed is simulated from `entity_cpu_temp` (stopped below 50 °C, then faster at 60, 67.5 and 75 °C).

```yaml
type: custom:appliance-raspberry-pi-card
model: pi5
active_cooler: true
entity_cpu: sensor.system_monitor_processor_use
entity_cpu_temp: sensor.system_monitor_processor_temperature
entity_ram: sensor.system_monitor_memory_usage
entity_disk: sensor.system_monitor_disk_usage
```

### Home Assistant server

<p align="center"><img src="../1004-home-assistant.gif" width="900" alt="Raspberry Pi with Home Assistant OS, Home Assistant Green and Home Assistant Yellow"></p>

The card can also show the machine Home Assistant runs on: a Raspberry Pi with Home Assistant OS (`home_assistant: true`), or the **Home Assistant Green** (black box, white power LED) and **Home Assistant Yellow** (yellow box, red / green / yellow LEDs) boxes (`model`). The same animations apply (activity LED, heat, network, undervoltage), with the Home Assistant logo and tiles for the Core, OS and Supervisor versions, found automatically from the Supervisor integration.

```yaml
type: custom:appliance-raspberry-pi-card
model: ha_green
entity_cpu: sensor.system_monitor_processor_use
entity_cpu_temp: sensor.system_monitor_processor_temperature
entity_ram: sensor.system_monitor_memory_usage
entity_disk: sensor.system_monitor_disk_usage
```

### Raspberry Pi 500 / 500+

<p align="center"><img src="../1040-raspberry-pi-500.gif" width="740" alt="Raspberry Pi 500+ and Raspberry Pi 500: idle, busy, overheating"></p>

`model: pi500_plus` draws the **Raspberry Pi 500+**, the computer built into a mechanical keyboard: white case, white mechanical keys and a per-key RGB backlight shining between and under the keys. The backlight wave runs faster with the CPU load, and its colour goes from blue to orange to red with the temperature. `model: pi500` draws the **Raspberry Pi 500**: white keyboard on its red base, without backlight. On both, the ports are at the back: the Ethernet LEDs blink and packets run along the cable with the traffic, and the power and activity LEDs sit at the top right. `home_assistant: true` adds the Home Assistant logo and the version tiles.

```yaml
type: custom:appliance-raspberry-pi-card
model: pi500_plus
entity_cpu: sensor.system_monitor_processor_use
entity_cpu_temp: sensor.system_monitor_processor_temperature
entity_ram: sensor.system_monitor_memory_usage
entity_disk: sensor.system_monitor_disk_usage
```

| Option | What it does |
|---|---|
| `entity` | optional on/off or connectivity entity (otherwise the card is « unavailable » when the CPU sensor is) |
| `entity_cpu`, `entity_cpu_temp`, `entity_ram`, `entity_ram_free`, `entity_disk` | load (%), temperature, RAM used (%), RAM free, disk used (% or a size such as GB) |
| `entity_disk_total` | total disk size, when `entity_disk` is a size (GB…): the card then shows the percentage. Same unit as `entity_disk`. If not set, a sensor named `…_total` (or `…_free`) next to a `…_used` one is used, such as `sensor.home_assistant_host_disk_total`. Without any of them the tile shows the size, with no bar and no « Disk almost full » alert |
| `entity_net_down`, `entity_net_up` | network rates, any unit (B/s, kB/s, Mbit/s…) |
| `entity_data_down`, `entity_data_up` | total data received / sent |
| `entity_uptime` | « Last boot » timestamp sensor or a duration |
| `entity_power_status` | `binary_sensor` of the **Raspberry Pi Power Supply Checker** (on = undervoltage) |
| `active_cooler` | Raspberry Pi 5: `true` draws the official Active Cooler |
| `entity_fan` | fan speed (%, rpm, or a `fan`): **Fan** tile, and speed of the drawn fan (8000 rpm = full speed). `show_fan: false` hides the tile |
| `model` | `pi4` (default), `pi5` (Raspberry Pi 5), `pi500` (Raspberry Pi 500), `pi500_plus` (Raspberry Pi 500+), `ha_green` (Home Assistant Green), `ha_yellow` (Home Assistant Yellow) |
| `home_assistant` | `true`: Home Assistant logo on the Pi and the version tiles below. On by default with `ha_green` and `ha_yellow` |
| `entity_update_core`, `entity_update_os`, `entity_update_supervisor` | `update` entities of the **Supervisor** integration. In Home Assistant mode, `update.home_assistant_core_update`, `update.home_assistant_operating_system_update` and `update.home_assistant_supervisor_update` are used when they exist |
| `show_versions`, `update_alert` | version tiles (installed version, then `→ new version` in orange when an update is available) and the « Home Assistant update available » alert; both on by default |
| `cpu_busy`, `temp_max`, `ram_max`, `disk_max` | thresholds: busy (70 %), overheating (80 °C), memory saturated (90 %), disk almost full (90 %). `temp_max` is entered in the display unit (°C or °F, from `temperature_unit` or Home Assistant); the default is converted |
| `show_cpu`, `show_temp`, `show_ram`, `show_ram_free`, `show_disk`, `show_down`, `show_up`, `show_data_down`, `show_data_up`, `show_uptime`, `show_power`, `show_status`, `compact`, `animations`, `extra_tiles`, `labels`, `language`, `illustration_size`, `transparent`, `tile_background`, `tile_order` | |
