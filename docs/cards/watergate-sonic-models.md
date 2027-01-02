# Watergate Sonic Valve 2.0

The optional `model: watergate_sonic_2` on `custom:appliance-water-meter-card` depicts the graphite Sonic Valve 2.0, UK SKU **UK-HDW-SON-2.0**, hardware WA01A A-01, in its documented vertical **front view**. The original SVG uses the product's photographed proportions, front body/handle profile and threaded ports. No photo assets are embedded. The LED ring and manual handle are static; neither is a state readout. The existing generic water-meter model and other water cards remain unchanged.

<img src="../watergate-sonic-states.gif" alt="Sonic card with reported positive, zero, negative and unavailable flow, separate reported valve state" width="900">

## Home Assistant

Enable the official [Watergate integration](https://www.home-assistant.io/integrations/watergate/), with the device on the local network and the [manufacturer's Local API licence enabled](https://watergate.ai/integrations/home-assistant/). This card is a read-only dashboard; use the device's normal controls and safety procedures outside the card. It cannot actuate the valve, change the device's settings, decide that a leak is present, infer that a pipe is safe, or replace the manufacturer's safety system.

Select the single Watergate device for automatic native **sensor** matching, or map its exact entity IDs manually as below. Select the valve explicitly if its reported status is desired. Sensors are matched using the official integration and device class; the card uses finite numeric state with recognized units and does not invent missing readings. When registry metadata is present, non-Watergate entities and entities from a different selected device are rejected.

```yaml
type: custom:appliance-water-meter-card
model: watergate_sonic_2
name: Watergate Sonic 2.0
entity_flow: sensor.sonic_water_flow_rate
entity_index: sensor.sonic_water_meter_volume
entity_temperature: sensor.sonic_water_temperature
entity_pressure: sensor.sonic_water_pressure
entity_voltage: sensor.sonic_battery_voltage
entity_valve: valve.sonic
```

Entity IDs vary by installation. Map the official native flow, volume, water temperature, water pressure, battery **voltage** and water valve entities, not unrelated total, target or diagnostic values. The volume sensor is displayed in its reported unit: since HA 2026.11, firmware with directional meters reports normal-direction volume here; older firmware may report differential volume. No direction or flow is inferred from changes in that index.

- Measured finite nonzero flow displays the reported signed value and pulses a small **off-device** chevron indicator; negative values reverse the chevron orientation. It is an abstract visualization of the actual sensor value, not a depiction of water moving through the physical valve.
- Zero flow is still distinct from a closed valve. The valve status appears independently as reported by the native water-valve entity (open, closed, opening, closing or unavailable); no handle angle or internal physical position is inferred.
- A missing, invalid or unavailable flow value shows a dash and no motion, even with valid other readings. Unsupported units are not treated as valid. Battery voltage is not converted into a speculative battery percentage.
- Reduced motion and `animations: false` keep the graphic still. The explicit new model does not render valve controls or configured extra actions/tiles left over from the generic card.

References: [OEM Sonic product details and photographs](https://watergate.ai/product/sonic-by-watergate/); [manufacturer front reference](https://watergate.ai/wp-content/uploads/2024/10/sonic-product-pic2-800x800.jpg); [Sonic Wi-Fi manual](https://watergate.ai/wp-content/uploads/2025/11/Sonic-Wi-Fi-User-Manual.pdf#page=2); [HA official sensor source](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/watergate/sensor.py) and [valve source](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/watergate/valve.py). This is verified against the published device/integration evidence and synthetic native-state browser tests, not physical installed hardware.

The manufacturer's Home Assistant page links directly to this Wi-Fi product. Graphite describes its photographed appearance. Sonic Pro is excluded. In Core 2026.12.4 the regular volume and negative volume counters share a device class. Map the regular counter only. On firmware 2.11 and earlier it can represent net volume. The card displays the reported index without recomputing consumption.
