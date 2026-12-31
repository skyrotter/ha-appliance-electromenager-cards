# PoE switch

`custom:appliance-poe-switch-card`

Cloud-managed PoE switches (SSCPOE / Steamemo): the **front panel is drawn** with its ports. Each port has a **link LED** (green, blinking with the traffic) and a **PoE LED** (orange, breathing when the port powers a device). Models: `gps208` (8 PoE + 2 LAN), `gps204v` (4 PoE + 2 LAN), `gps105s` (4 PoE + 1 LAN), and the [UniFi switches](#unifi-switches), from the Flex Mini to the 48-port racks and the fiber aggregation models.

**Tap a port** to see its details (link speed, PoE state, power, rx / tx rates) and two buttons: **PoE** (asks for a confirmation before cutting the power) and **Extend**.

`device`: choose the device (or several) and the card finds the entities by itself: `entity_voltage`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

| Option | What it does |
|---|---|
| `model` | `gps208` (default), `gps204v`, `gps105s`, or one of the [UniFi models](#unifi-models) |
| `prefix` | prefix of your entities, without domain, e.g. `gps208xxxxxxxxxxxxarubg3l`. The card finds all the entities by itself (see below) |
| `entity` | optional: state of the switch. When it is `disconnected`, `off`… the card shows the switch offline and its ports down |
| `ports` | optional, UniFi models: entities of each port, see [UniFi switches](#unifi-switches) |
| `entity_total_power`, `entity_voltage` | optional: use these entities instead of `<prefix>_total_power` and `<prefix>_voltage` |
| `show_total`, `show_voltage`, `show_poe`, `show_links`, `show_status`, `compact`, `animations`, `labels`, `language`, `illustration_size`, `transparent`, `tile_background`, `tile_order` | |

Entities found from `prefix` (`n` = port number, `lanN` = LAN port):

| Entity | Used for |
|---|---|
| `switch.<prefix>_<n>_poe` | PoE on / off of the port |
| `switch.<prefix>_<n>_extend`, `switch.<prefix>_lan<N>_extend` | Extend mode |
| `sensor.<prefix>_<n>_link`, `sensor.<prefix>_lan<N>_link` | link: a speed in Mbit/s (`1000` shows `1 G`), or a text (`up` / `down`) |
| `sensor.<prefix>_<n>_power` | power of the port (W) |
| `sensor.<prefix>_<n>_rx` / `_tx`, `sensor.<prefix>_lan<N>_rx` / `_tx` | receive / send rate (shown with their own unit) |
| `sensor.<prefix>_total_power`, `sensor.<prefix>_voltage` | total power and voltage tiles |

```yaml
type: custom:appliance-poe-switch-card
name: Cameras switch
model: gps208
prefix: gps208xxxxxxxxxxxxarubg3l
```

## UniFi switches

The front is drawn to scale with the two lights in the corners of each socket (left: PoE, right: link) and a plug in the ports in use. The small screen of the models that have one shows the number of ports up, or the symbol of the state. On the desk models a port can be tapped over the whole height of the case, its number included. The Flex has its lights on top: they are drawn above each socket, and the state light on the upper edge. The US-8 and US-8-60W have their port lights on top too: they are drawn in the corners of the sockets. On the Flex 2.5G 8, both link lights of port 9 light up, whichever of its two sockets is used. The entities come from the [UniFi Network integration](https://www.home-assistant.io/integrations/unifi/); those of the ports are disabled by default: enable the ones you want. With `prefix`, the card looks for (`n` = port number):

| Entity | Used for |
|---|---|
| `sensor.<prefix>_port_<n>_link_speed` | link and speed; `0` is down |
| `sensor.<prefix>_port_<n>_poe_power` | power of the port (W). The total power tile adds them up, unless `entity_total_power` is set |
| `switch.<prefix>_port_<n>_poe` | PoE on / off of the port |
| `switch.<prefix>_port_<n>` | the port itself, on / off: switched off, it is barred and its link is down. Shown only, the card does not switch it |
| `button.<prefix>_port_<n>_power_cycle` | "Restart" button of the port (asks for a confirmation) |
| `sensor.<prefix>_port_<n>_rx` / `_tx` | rates, for the speed of the link light |

The more ports side by side, the narrower each one is: on a phone, about 27 px on the Flex XG and US-XG-6POE, 21 on the Flex 2.5G 8, Pro XG 8, LR 8, Device Bridge Switch and US-8-150W, 18 on the Pro 8 and Enterprise 8, 14 on the Pro Max 16, Aggregation and ECS Core, 12 on the WAN and WAN RJ45, 11 on the Pro XG 10, 16 PoE, US-16-150W, Pro Aggregation and Mission Critical, 9 on the US-24-500W, US-48-500W, US-48-750W and US-L2-48-POE, whose case is wider by its rack ears, and 10 on the 24 and 48 port models, US-16-XG, USW-Leaf, Pro XG Aggregation, ECS Aggregation and EAV Fiber. Where the ports are in two rows, each row of a rack switch is 14 or 15 px high; the single row of the Pro Max 24, Enterprise 24, Pro HD 24, Pro XG 24, ECS 24, ECS 24S, EAV XG 24 and EAV Fiber can be tapped over the whole height. A tap beside a port picks the nearest one, and the arrows in the box of the port go to the one before or after, by number, the SFP ports last. The cross closes the box, and so does a second tap on the port. On a card wider than 560 px, a larger `illustration_size` makes the drawing, and so the ports, larger and easier to tap; on a phone the drawing already fills the card, and this option does not enlarge it.

The SFP and QSFP ports are read as `sfp_<n>` in place of `port_<n>` (`sensor.<prefix>_sfp_1_link_speed`), counted from 1 on each switch. UniFi may name the faster ones otherwise: if they stay dark, give them in `ports`, with the number printed on the front (17, 25, 49…).

Each port shows:

| Port | Drawing |
|---|---|
| no link | empty socket, lights dark |
| link below 1 Gbit/s | plug, orange link light |
| link at 1 Gbit/s | plug, green link light |
| link above 1 Gbit/s | plug, blue link light |
| traffic | the link light blinks, faster with the rate |
| PoE on, nothing powered | dim orange PoE light |
| PoE on, device powered | bright orange PoE light |
| port switched off | barred circle on the socket |

An SFP port has a cage, its module and an arrow or a square instead of the two lights. On the Aggregation and Pro Aggregation, an SFP port without a link wears the grey dust cover the switch comes with. The Pro 8 PoE and Enterprise 8 PoE have only a link light: the bolt printed beside the number lights up in place of the PoE light. The Enterprise 24 and 48 PoE have only a link light too; as their printed bolts are too small to read on a phone, the card adds an amber light in the left corner of the socket while the port delivers power. The real switch has no light there. The US models carry the printed key of the real port lights; the card keeps its own colours, the same on every switch, so a link above 1 Gbit/s is blue where the US-XG-6POE lights white. The SFP ports of the US-24, US-24-500W, US-48, US-48-750W, US-L2-24-POE and US-L2-48-POE are lettered SFP 1, SFP 2 and SFP+ 1, SFP+ 2, as on the real ones; the box of the port gives both, such as `Port 49 (SFP+ 1)`. The US-16-XG has the lights of its SFP+ ports in a row of their own on the left, as on the real one. Its SFP+ ports are 1 to 12 and its sockets 13 to 16, as printed: the card reads `sfp_1` to `sfp_12` and `port_13` to `port_16`. We have not seen the entity names of a real one; if a port stays dark, give it in `ports`. On the WAN and WAN RJ45, the bar above ports 1 and 2 is their link light, as on the device.

The sockets of the Pro Max, Pro HD, Pro XG, ECS and EAV models are lit from inside. The UniFi integration of Home Assistant reports nothing about these coloured lights (Etherlighting), neither the colour nor the mode, so the card does not imitate them: the socket turns white while the link is up, and the usual link and PoE lights are drawn in its corners. The real Pro Max 16, 24 and 48, Pro HD 24, Pro XG and EAV XG 24 models have no lights there; the ECS 24 and 48 models do. The Pro XG 48, ECS 48 PoE and ECS 48S have one line of numbers for both rows, as printed: `1/2` stands for port 1 above and port 2 below. A tap on a paired number opens the lower port. The ECS Aggregation has the numbers of both QSFP rows above them, each with a small arrow; a tap on one opens that port.

### UniFi models

| `model` | Ports |
|---|---|
| `usw_flex_mini`, `usw_flex_2_5g_5`, `usw_flex_xg` | 5 |
| `usw_flex` | 5, PoE on ports 2 to 5 |
| `usw_flex_2_5g_8`, `usw_flex_2_5g_8_poe` | 8 (PoE) + port 9, a socket and an SFP+ cage for one port |
| `udb_switch` | 8 PoE: Device Bridge Switch, joined to the network by Wi-Fi; its small screen shows the ports in use |
| `usw_ultra` | 7 PoE + the uplink at the back; also the 60W and 210W kits |
| `usw_lite_8_poe` | 4 PoE + 4 |
| `usw_lite_16_poe` | 8 PoE + 8 |
| `usw_16_poe` | 8 PoE + 8 + 2 SFP |
| `usw_24`, `usw_24_poe` | 24 (16 PoE) + 2 SFP |
| `usw_48`, `usw_48_poe` | 48 (32 PoE) + 4 SFP |
| `usw_pro_8_poe`, `usw_enterprise_8_poe`, `usw_pro_xg_8_poe` | 8 PoE + 2 SFP |
| `usw_pro_xg_10_poe` | 10 PoE + 2 SFP |
| `usw_pro_max_16`, `usw_pro_max_16_poe` | 16 (PoE) + 2 SFP |
| `usw_pro_24`, `usw_pro_max_24`, `usw_pro_xg_24`, each also with `_poe`; `usw_enterprise_24_poe`, `ecs_24_poe` | 24 (PoE) + 2 SFP |
| `usw_pro_hd_24`, `ecs_24s`, each also with `_poe` | 24 (PoE) + 4 SFP |
| `usw_pro_48`, `usw_pro_max_48`, `usw_pro_xg_48`, `ecs_48s`, each also with `_poe`; `usw_enterprise_48_poe`, `ecs_48_poe` | 48 (PoE) + 4 SFP |
| `usw_aggregation` | 8 SFP |
| `usw_pro_aggregation`, `usw_pro_xg_aggregation` | 32 SFP |
| `ecs_aggregation` | 48 SFP + 6 QSFP |
| `ecs_core` | 32 QSFP |
| `eav_xg_24_poe`, `eav_fiber` | 24 PoE + 4 QSFP; 20 SFP + 2 QSFP |
| `usw_mission_critical` | 8 PoE + 1; battery and two outlets, see below |
| `usw_wan`, `usw_wan_rj45` | 3 SFP; 3 |
| `usw_lr_8_poe` | 8 PoE + port 9, a socket and an SFP cage for one port |
| `usw_industrial` | 8 PoE + 2, one above the other |
| `usw_industrial_din_8`, `usw_industrial_din_8_poe`, `usw_industrial_din_2_5g_8_poe` | 8 (PoE) + 2 SFP; upright, sockets on their side, with the clip for the rail |
| `us_8`, `us_8_60w` | 8, PoE on port 8; 8, PoE on ports 5 to 8 |
| `us_8_150w` | 8 PoE + 2 SFP |
| `us_xg_6_poe` | 4 PoE + 2 SFP |
| `us_16_150w` | 16 PoE + 2 SFP |
| `us_24`, `us_24_250w`, `us_24_500w` | 24 (PoE) + 2 SFP |
| `us_48`, `us_48_500w`, `us_48_750w` | 48 (PoE) + 4 SFP |
| `us_l2_24_poe`, `us_l2_48_poe` | 24 PoE + 2 SFP; 48 PoE + 4 SFP |
| `us_16_xg` | 12 SFP + 4 |
| `usw_leaf` | 48 SFP + 6 QSFP |

Management, console and stacking ports, and those at the back of the ECS and WAN models, are not drawn. The whole range is on [Ubiquiti devices](../unifi.md).

### States of the switch

The light and the symbol on the device or on its screen change with each state of the [UniFi Network integration](https://www.home-assistant.io/integrations/unifi/):

| State | Drawing |
|---|---|
| `connected` | steady blue light |
| `provisioning` | blue light, fast blinking, gear |
| `firmware_mismatch` | orange light, "not equal" sign |
| `upgrading` | white and blue in turn, download arrow |
| `adopting` | white light, breathing, plus sign |
| `pending` | steady white light, clock |
| `deleting` | grey light, fading, bin |
| `disconnected` | red cross; the whole switch dark, its screen and lights out |
| `heartbeat_missed` | orange light with a gap, broken pulse |
| `isolated` | blue light with a gap, broken chain; the switch and its screen stay lit |
| `inform_error` | orange light, double blink, warning triangle |
| `adoption_failed` | steady red light, cross next to a plus sign |
| `unavailable` / `unknown` | grey device; barred circle / question mark |

The power inputs and the relay of the Industrial models are not drawn: the integration has no entity for them.

Two more looks come from other entities of the device: restarting (white light, slow blinking, round arrow) for ten minutes after its restart button was pressed, as long as it is `disconnected`; and a green arrow when `entity_firmware` has a newer version. While that version is being installed, the device is drawn as `upgrading`. The names of the UniFi API (`GETTING_READY`, `UPDATING`, `PENDING_ADOPTION`, `CONNECTION_INTERRUPTED`) are understood too.

With `animations: false` or reduced motion, the lights stop blinking; colour and symbol still tell the states apart.

More options for the UniFi models:

- the "Total power" tile stays, with `--`, while the switch is offline
- `entity_devices`, `entity_cpu`, `entity_memory`, `entity_cpu_temp`, `entity_uptime`: tiles, shown only when the entity is set
- `entity_reboot` (button): restart button, with a confirmation
- `entity_firmware` (update): the version installed, and the newer one waiting
- `entity_led` (light, or a switch): its colour and brightness are those of the drawn light; off, the light is dark. A round button turns it on and off

Everything is optional. Without a link speed, a port that delivers power counts as up; without a PoE switch, it counts as on; without rates, the light of a port in use blinks slowly.

If you renamed your ports, their entity ids no longer follow this pattern: give them in `ports`, by port number (`link`, `power`, `poe`, `power_cycle`, `port`, `rx`, `tx`, `name`, shown with the details of the port, and `device`, see below). They take precedence over `prefix`.

```yaml
type: custom:appliance-poe-switch-card
name: Switch Ultra
model: usw_ultra
entity: sensor.switch_ultra_state
prefix: switch_ultra
ports:
  3:
    name: Garden camera
    link: sensor.garden_camera_port_link_speed
    power: sensor.garden_camera_port_poe_power
    power_cycle: button.garden_camera_port_power_cycle
entity_uptime: sensor.switch_ultra_uptime
entity_reboot: button.switch_ultra_restart
entity_firmware: update.switch_ultra
entity_led: light.switch_ultra_led
```

### Battery and outlets of the Mission Critical

The UniFi integration makes battery, voltage and outlet entities for any UniFi device that reports them. Whether the Mission Critical does has not been checked on a real one: see which entities its device has in Home Assistant, and give those. With at least one of them, the card also draws the back of the switch, with its outlets, its two inputs and the charge of the battery; without any, the front only.

- `entity_charge` (battery %), `entity_runtime`
- `entity_input_voltage`: the integration has no "on battery" entity, so the card concludes it from this voltage, below `mains_min` (default 80). `battery_low` (default 20) is the charge from which the battery counts as low
- `entity_power`, `entity_output_voltage`, `entity_bypass_voltage`, `entity_output_current`, `entity_power_factor`: tiles
- `outlets`: list of the outlet switches, in order; `outlets_power`: their power sensors, in the same order. A tap on an outlet opens its entity

| Reading | Drawing |
|---|---|
| on mains | green frame around the mains input, green battery and green ring on the screen |
| on battery | amber frame around the battery input, barred circle on the mains input, amber battery and ring |
| battery low | red battery and ring; on battery, it pulses |
| charge unknown | empty, dimmed battery with `--` |
| outlet on, in use, off | blue light; plug with a bolt; light out and a barred circle |
| outlet unavailable | outlet dimmed, light out |

```yaml
type: custom:appliance-poe-switch-card
name: Study switch
model: usw_mission_critical
entity: sensor.study_switch_state
prefix: study_switch
entity_charge: sensor.study_switch_battery_level
entity_runtime: sensor.study_switch_battery_runtime
entity_input_voltage: sensor.study_switch_input_voltage
outlets:
  - switch.study_switch_outlet_1
  - switch.study_switch_outlet_2
```

### The device on a port

Give a port its `device` and a tap on the port shows what Home Assistant knows of that device, above the readings of the port: name, connected or not, IP address, MAC address, manufacturer, model, firmware, link speed and uptime. Only the lines that exist are shown. A tap on the name opens the usual window of the entity.

```yaml
type: custom:appliance-poe-switch-card
model: usw_pro_8_poe
prefix: study_switch
ports:
  2:
    device: device_tracker.office_pc
  5:
    name: Printer
    device: sensor.printer_status
```

- **You have to say which device is on which port.** The UniFi Network integration does not report it, so the card cannot find it by itself. After moving a cable, change `ports`
- `device` takes any entity of the device: the tracker that the UniFi integration makes for each client, or an entity from another integration. The card looks up the rest from there. Without a tracker, a device counts as connected as long as the entity is available
- The UniFi integration creates the client trackers disabled: enable the tracker first. Until then the card says that it is disabled in Home Assistant
- Link speed and uptime come from the sensors of the client in the UniFi integration. The link speed sensor is disabled by default, the uptime sensors are an option of the integration
- A device without a name in Home Assistant is shown under the `name` of the port, else as its manufacturer and the end of its MAC address, such as `Example Ltd · 53:21`
- A port without `device` shows its readings only
- On a phone, a tap beside a small socket picks the nearest one, and the two arrows go to the port before and after

[← All cards](../../README.md#the-cards)
