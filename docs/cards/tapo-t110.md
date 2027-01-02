# Tapo T110 Smart Contact Sensor

Choose **Tapo T110 · White** in the [door sensor card](door-sensor.md) and map the door binary sensor from your Tapo hub. Replace the example entity ID with the installed T110's opening report.

```yaml
type: custom:appliance-door-sensor-card
model: tapo_t110_white
entity: binary_sensor.hall_contact
compact: true
```

The white sensor and magnet stay fixed. The separate line below them is dashed for open and solid for closed. Only a reported open state pulses. Reduced motion and `animations: false` suppress the pulse. Scrolling offscreen pauses it. Unknown or unavailable reports hide the line.

This profile requires a `binary_sensor` with the `door` device class. It rejects assumed or restored states, units, and conflicting integration, model, role or selected-device metadata. Without registry metadata the manual mapping determines the device. Use the actual TP-Link contact entity. No recording, alarm, lock, battery, occupancy or privacy state is inferred. The profile adds no controls.

## Evidence

- [TP-Link UK T110](https://www.tp-link.com/uk/smart-home/smart-sensor/tapo-t110/) lists 61.4 × 37.5 × 12.3 mm (H × W × D). The [manufacturer front](https://static.tp-link.com/upload/image-line/01_normal_20250115024454y.png) shows the white curved housing, left magnet and vertical mark.
- [Home Assistant TP-Link](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/tplink/binary_sensor.py#L54-L57) maps `is_open` to the door binary sensor. Its [manifest](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/tplink/manifest.json) pins python-kasa 0.13.0.
- The [EU T110 child fixture](https://github.com/python-kasa/python-kasa/blob/0580eacc3e9433c69cbf733427ddb14140b46b41/tests/fixtures/smart/child/T110%28EU%29_1.0_1.9.0.json) contains the `open` value that the [contact module](https://github.com/python-kasa/python-kasa/blob/0580eacc3e9433c69cbf733427ddb14140b46b41/kasa/smart/modules/contactsensor.py) reads. Availability depends on the paired hub and firmware exposing the child entity.

## Synthetic browser previews

[160 px compact](../tapo-t110-160.png) · [320 px normal](../tapo-t110-320.png) · [160 px reduced motion](../tapo-t110-160-reduced.png) · [320 px reduced motion](../tapo-t110-320-reduced.png)

All examples use synthetic reports. No physical sensor or live Home Assistant installation was used.
