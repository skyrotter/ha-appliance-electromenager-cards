# Exact Home Assistant and SMLIGHT Zigbee coordinator fronts

Five optional physical model selections, with read-only diagnostic views. Choose the exact hardware model manually; the artwork is not proof of adapter power, connection, or hardware identity.

| Card | Exact model | Finish / observed form | Actual state source |
|---|---|---|---|
| Zigbee coordinator | `ha_zbt1` | Home Assistant Connect ZBT-1, blue USB (NC-ZBT-9710, 38.5 × 18 × 4.5 mm) | Manually mapped dedicated Zigbee2MQTT bridge connectivity |
| Zigbee coordinator | `ha_zbt2` | Home Assistant Connect ZBT-2, white standing antenna and base (83 × 83 × 179 mm) | Same dedicated bridge connectivity |
| Zigbee coordinator | `smlight_slzb06m` | SMLIGHT SLZB-06M, charcoal vented case and rotatable antenna (160 × 22 × 24 mm) | Native SMLIGHT Ethernet/Wi-Fi link or explicitly mapped Zigbee2MQTT bridge |
| Zigbee coordinator | `smlight_slzb06p7` | SMLIGHT SLZB-06P7, same official charcoal housing (160 × 22 × 24 mm) | Same native link or dedicated bridge |
| Zigbee coordinator | `smlight_slzb07` | SMLIGHT SLZB-07, charcoal USB plus antenna (54 × 18 × 10 mm including plug) | Manually mapped dedicated Zigbee2MQTT bridge connectivity |

The default/only view is a straight elevation of the visible face (the top/connector face for compact USB and network adapters; standing front for antenna bases). Hardware indication surfaces remain neutral: no fake LED, radio wave, packet activity, throughput, temperature, power, or reboot animation. The separate diagnostic symbol changes with actual reports; bridge-offline and Z-Wave controller-specific fault cues may pulse, not the physical adapter. Reduced motion and `animations: false` stop this animation. State unknown and unavailable remain distinct. No pairing, restart, write or other card command is provided by these exact views. Existing `slzb06`, Aeotec Z-Stick 7, Ring and other gateway artwork and controls remain unchanged.

## Zigbee2MQTT bridge state, not independent USB hardware telemetry

[Zigbee2MQTT Home Assistant integration](https://www.zigbee2mqtt.io/guide/usage/integrations/home_assistant.html) publishes a diagnostic `connection_state` connectivity binary sensor for its Bridge device, using the real online/offline bridge topic. [Its implementation](https://github.com/Koenkk/zigbee2mqtt/blob/master/lib/extension/homeassistant.ts) associates bridge discovery with the coordinator IEEE address and the configured instance's base topic. The user must select the **bridge entity of the dedicated instance using this adapter**. The sensor reports service connection, not radio power, traffic, or a guarantee of network health. Native ZHA hardware discovery alone does not establish an independent adapter state entity. The USB-only models deliberately expose no fabricated temperature, Ethernet, Wi-Fi, memory or uptime.

```yaml
type: custom:appliance-zigbee-coordinator-card
model: ha_zbt2
entity_connection: binary_sensor.zigbee2mqtt_bridge_connection_state
compact: true
```

Use an actual connectivity binary sensor from this Zigbee2MQTT bridge; on/off → online/offline, unknown/unavailable remain neutral. When entity/device registry data is available, MQTT and Zigbee2MQTT Bridge identity are checked. Without registry data, the user explicitly maps the actual source. Do not map any unrelated connected sensor to imply radio health. The original generic card remains available for other integrations.

## Native SMLIGHT SLZB-06M / SLZB-06P7

The [official native integration](https://www.home-assistant.io/integrations/smlight/) monitors the network adapter, not the entire Zigbee network. The [HA 2026.12.4 binary sensor source](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/smlight/binary_sensor.py) provides Ethernet and optional Wi-Fi connectivity as distinct native measurements. Its [sensor source](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/smlight/sensor.py) provides core/radio temperature, RAM data size in kB (disabled by default), and core uptime timestamp (disabled by default). The card displays only strictly validated supplied metrics from these real roles and units; it never converts RAM into a fictional percentage. Native registry device/role/model mismatches are rejected where identity is available. Numeric invalid values and missing/unknown/unavailable metrics are hidden. Core uptime uses a valid actual timestamp relative to now. These entities may be absent or disabled depending on firmware/configuration.

```yaml
type: custom:appliance-zigbee-coordinator-card
model: smlight_slzb06m
entity_ethernet: binary_sensor.slzb_06m_ethernet
entity_temp_core: sensor.slzb_06m_core_temperature
entity_temp_zigbee: sensor.slzb_06m_zigbee_temperature
entity_ram: sensor.slzb_06m_ram_usage
entity_uptime: sensor.slzb_06m_core_uptime
compact: true
```

Set `entity_connection` for a dedicated Zigbee2MQTT service, or `entity_ethernet` / `entity_wifi` for the selected native link. Badge clearly names Zigbee2MQTT, Ethernet, or Wi-Fi. If a bridge is explicitly configured, a silent/unavailable bridge is not replaced by a healthy Ethernet/Wi-Fi link. Without a bridge, Ethernet takes precedence over Wi-Fi if both are set; this remains **only the named link's state**, not overall coordinator availability. Native diagnostics can still be reported while the bridge is offline; they are separate observations. No connection source is inferred from other Zigbee nodes.

## Primary model and finish sources

- [Home Assistant Connect ZBT-1 specifications and blue front](https://www.home-assistant.io/connectzbt1/), [official product front](https://www.home-assistant.io/images/connectzbt1/connectzbt1_horizontal.png), model NC-ZBT-9710.
- [Connect ZBT-2 OEM dimensions](https://www.home-assistant.io/connect/zbt-2/), [neutral product image](https://www.home-assistant.io/images/connect/zbt-2/og.jpg), [actual device lifestyle photo](https://www.home-assistant.io/images/connect/zbt-2/lifestyle3.webp), [HA maker release confirms ZHA / Zigbee2MQTT testing](https://www.home-assistant.io/blog/2025/11/19/home-assistant-connect-zbt-2/). The RGB promotional lighting is not a physical finish or state.
- [SLZB-06M OEM exact product dimensions, native/USB/Z2M/ZHA capabilities and black vented enclosure](https://smlight.tech/product/slzb-06m), [direct OEM photo](https://smlight.tech/product/images/1-screen-design.webp).
- [SLZB-06P7 OEM exact product](https://smlight.tech/product/slzb-06p7), [direct OEM photo](https://smlight.tech/product/images/1-screen-mobile-png.webp). Same genuine outline, separate model identity; no invented finish difference.
- [SLZB-07 exact USB product](https://smlight.tech/product/slzb-07), [direct OEM photo](https://smlight.tech/product/images/1.webp), explicit Zigbee2MQTT and ZHA compatibility.
- [SMLIGHT official integration scope](https://smlight.tech/software/home-assistant-integration) is the SLZB-06/MR network family, not the USB SLZB-07. All three SMLIGHT physical model photos were individually observed.

## Scope / exclusions
The exact eight SONOFF profiles from PR #1182 are now consolidated into the Zigbee card, uniquely selected by their original keys. See [SONOFF mappings](zigbee-coordinator.md#sonoff-mappings). The Home Assistant ZWA-2 / Shelly gateway profiles are separate in the gateway card. All generic upstream selection remains, no duplication or inferred hardware state. Source provenance: #1206 exact 9267a1ff9d4b8e628b22444ebbe5727c6c82bb33, #1182 exact 9d6b3c7dfdd44cef079c22e00fbee525265a5dec.

## Actual runtime demonstrations

Rendered with actual card distribution and simulated HA entities, not live hardware. The diagnostic cue is outside the hardware. On/off and unavailable are reported service/link states; controller ready/jammed/unresponsive are native diagnostics.

![ZBT-1, ZBT-2 and SLZB-07 dedicated bridge status](../roadmap-coordinator-usb.gif)
![SLZB-06M and SLZB-06P7 bridge status and measured native diagnostics](../roadmap-coordinator-smlight.gif)
![Native Ethernet and Wi-Fi link status, clearly separate sources](../roadmap-coordinator-native-links.gif)
![Original combined predecessor compact fronts (including ZWA-2)](../roadmap-coordinator-compact.gif)



## Consolidated Zigbee coordinator category

Thirteen exact native selectable fronts (five Home Assistant/SMLIGHT, eight SONOFF), retaining the original generic SLZB-06. Source and geometry preserved from #1206 and #1182; no content from unrelated SONOFF categories is included. Explicit bridge identity is checked when registry is known, and original explicit manual bridge selection is retained when registry metadata is unavailable. Every new SONOFF USB profile rejects direct commands and assumed/nonconnectivity data; ZBBridge-P is only its mapped RSSI, never availability. No inferred hardware power/throughput. Native SMLIGHT diagnostics retain typed temperature, RAM and timestamp. Compact layouts reflow at narrow widths without clipping.

![Actual consolidated Zigbee card state transitions](../zigbee-consolidated.gif)

Actual browser fixtures, not physical hardware: 379 focused checks and 128 compiled predicates; 156 gallery observations (normal, 116px compact and reduced-motion), every native model shown. 18 GIF frames, 11 distinct. Build, all 20 locales and Portuguese validated.
