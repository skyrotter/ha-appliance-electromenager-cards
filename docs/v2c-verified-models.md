# V2C Trydan: individual charger telemetry and model-specific fronts

Eight black front-view choices cover four documented V2C charger families and their physically distinct tethered and socket configurations. The ISO and conventional versions share the documented cabinet, so the illustrations intentionally share silhouettes rather than inventing badges. Socket and tethered connector fittings remain static; the drawing never depicts a connected car, cable route, physical display contents, RFID activity or physical LED state.

| Manufacturer model / code family | Tethered card model | Socket card model | OEM evidence |
|---|---|---|---|
| Trydan / TRY32 | `v2c_trydan_tethered` | `v2c_trydan_socket` | [Product](https://v2charge.com/trydan/) · [datasheet](https://v2charge.com/datasheets/trydan/) |
| Trydan Pro / TRYPRO32 | `v2c_trydan_pro_tethered` | `v2c_trydan_pro_socket` | [Product](https://v2charge.com/trydan-pro/) · [datasheet](https://v2charge.com/datasheets/trydan-pro/) |
| Trydan ISO 15118-20 / TRY32 + ISO | `v2c_trydan_iso_tethered` | `v2c_trydan_iso_socket` | [Product](https://v2charge.com/trydan-bidirectional/) · [datasheet](https://v2charge.com/datasheets/trydan-iso/) |
| Trydan Pro ISO 15118-20 / TRYPRO32 + ISO | `v2c_trydan_pro_iso_tethered` | `v2c_trydan_pro_iso_socket` | [Product](https://v2charge.com/trydan-pro-bidirectional/) · [datasheet](https://v2charge.com/datasheets/trydan-pro-iso/) |

All four document black, nominal 240 × 334 × 153 mm housings and 2.6-inch displays; the Pro includes RFID/NFC. [Installation manual](https://v2charge.com/support/trydan/installation-manual/) identifies the socket and tethered underside configurations. The exact one/three-phase, cable length, cable type, protections and accessory SKU suffixes are accommodated by the physical front family, not sold as independent cosmetic finishes. The four ISO choices are not a promise of Plug&Charge or bidirectional Home Assistant features. Other V2C families, unverified cosmetic variants, OCPP/cloud-only configurations and physical tests on installed chargers are not claimed.

## Explicit local Home Assistant mapping

[Home Assistant V2C integration](https://www.home-assistant.io/integrations/v2c/) · [Core sensor source](https://github.com/home-assistant/core/blob/dev/homeassistant/components/v2c/sensor.py) · [Core binary sensor source](https://github.com/home-assistant/core/blob/dev/homeassistant/components/v2c/binary_sensor.py) · [OEM HA compatibility](https://v2charge.com/wallbox-sma-inverter-en/).

The native integration exposes individual charge power (W), charged energy (kWh), connected (plug) and charging binary sensors. It does **not** expose measured current in its Core sensor list at review time. The optional current field is for a separate actual measured A/mA sensor belonging to the same charger (never the charger setting/number/current limit), if provided by the user's existing integration. No house, PV, battery, site or aggregated power may be mapped as charger telemetry. Some Pro/ISO firmware and OCPP configurations may not expose equivalent local data; use only independently verified device-specific entities. No live hardware tests or firmware changes were made.

```yaml
type: custom:appliance-ev-charger-card
charger_model: v2c_trydan_pro_socket
entity_v2c_charging: binary_sensor.trydan_charging
entity_v2c_connected: binary_sensor.trydan_connected
entity_power: sensor.trydan_charge_power
entity_session_energy: sensor.trydan_charge_energy
# Optional separately measured current only, not native Core setpoint:
# entity_v2c_current: sensor.trydan_measured_current
```

Names are examples only: select the actual reported entities. All four inputs are independent explicit mappings. Unavailable/unknown or contradictory binary reports never infer charging from watts. A connected report may show plugged in independently of charging; an explicit charging report pulses the **external card indicator** only when measured charge power is positive, or when power is intentionally unmapped. A mapped zero/invalid/unavailable power reading stays still. Negative power is not interpreted as V2G. Unknown values display a dash, and idle/disconnected/unavailable/conflicting states stay still. The external badge is never a representation of the physical V2C LED. No generic actions, extra controls, vehicle data, charge limits or implied commands are executed by this selected path; legacy charger models retain their existing behavior.

## Actual card preview

![V2C actual card preview](v2c-native-preview.gif)

This clip captures real local card renders at 25 fps, with explicit charging, plugged, unplugged and unavailable simulated HA entities; it is not evidence from a live installed charger. Reduced-motion and compact views are separately verified in the browser fixture.
