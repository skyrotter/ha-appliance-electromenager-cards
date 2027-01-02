# Aqara door and window sensors

Choose the white front matching the installed sensor, then map its Home Assistant door entity explicitly.

| EU listing and finish | Model selector | Home Assistant path |
|---|---|---|
| [Original, DTC-EU-SN-DWS](https://eu.aqara.com/products/aqara-door-and-window-sensor) · [white rounded rectangle](https://cdn.shopify.com/s/files/1/0658/9068/1031/files/aqara-door_and_window_sensor.webp?v=1774261215) | `aqara_mccgq11lm_white` | [MCCGQ11LM](https://www.aqara.com/en/product/door-and-window-sensor/specs/) via community [Zigbee2MQTT](https://www.zigbee2mqtt.io/devices/MCCGQ11LM.html) and HA MQTT discovery |
| [P2, DTC-EU-SN-DWSP2](https://eu.aqara.com/products/aqara-door-and-window-sensor-p2) · [white capsule](https://cdn.shopify.com/s/files/1/0658/9068/1031/files/Aqara_Door_and_Window_Sensor_P2.webp?v=1729066020) | `aqara_p2_white` | [DW-S02E / DW-S02D](https://www.aqara.com/en/product/door-and-window-sensor-p2/specs/) shared P2 front via built-in [Matter](https://www.home-assistant.io/integrations/matter/) over Thread |

```yaml
type: custom:appliance-door-sensor-card
model: aqara_p2_white
entity: binary_sensor.hall_contact
compact: true
```

Use a `binary_sensor` with device class `door`. Check the installed model and entity manually. The card rejects conflicting integration metadata when available. It cannot confirm the physical identity from the entity name.

[Zigbee2MQTT 2.6.1](https://github.com/Koenkk/zigbee2mqtt/blob/2.6.1/lib/extension/homeassistant.ts#L67) supplies the door class through discovery. Its raw contact value is true when closed. [Home Assistant Core 2026.12.4](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/matter/binary_sensor.py#L126-L130) inverts the Matter contact value for the same door convention. Map the normalized HA entity directly. No raw payloads or additional inversion are needed.

An open report (`on`) shows a broken amber line. Closed (`off`) shows a solid green line. Unknown, unavailable, assumed and invalid reports have no line. The hardware stays still. The open line pulses unless reduced motion or `animations: false` is set. No access or alarm commands are added. The optional time tile uses HA's last state change.

## Synthetic browser previews

![Reported door states and symbolic pulse](../aqara-contacts.gif)

[160 px compact](../aqara-contacts-160.png) · [320 px normal](../aqara-contacts-320.png)

These previews use simulated reports with the built card. No physical hardware was tested.
