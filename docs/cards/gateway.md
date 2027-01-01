# Home automation gateway

`custom:appliance-gateway-card`

**Home automation gateway** with a cut-out photo: Somfy TaHoma switch (`model: tahoma_switch`), Somfy TaHoma previous generation (`tahoma`), Philips Hue Bridge (`hue_bridge`), Legrand Control socket with Netatmo (`legrand_control`), Legrand Control mobile (`legrand_control_mobile`), Bubendorff iDiamant with Netatmo (`idiamant`), Aeotec Z-Stick 7 Z-Wave controller (`zwave_stick`).

- **Online / Offline**: from `entity` (a connectivity `binary_sensor`, or any entity of the gateway: unavailable = offline). Without `entity`, the card looks at the entities of the gateway's integration (`overkiz`, `hue`, `netatmo`, `zwave_js`, found on their own): online while at least one is available.
- **Animations**: the gateway's own lights (yellow strip of the TaHoma switch, the three blue LEDs of the Hue Bridge, the Control socket LED…), radio waves, a burst of waves when a device of the integration changes state, red blinking light when offline.
- **Tiles**: devices of the integration, offline devices (all their entities unavailable), firmware version (`entity_update`, orange when an update is waiting).
- **Restart** button: presses `entity_restart` (confirmation).

| Option | What it does |
|---|---|
| `model` | gateway photo (see above) |
| `entity` | gateway state entity, optional |
| `integration` | integration whose devices are counted (default from the model; `none` to turn off) |
| `entity_update` | firmware `update` entity |
| `entity_version` | firmware version sensor (when there is no `update` entity) |
| `entity_devices` | devices count sensor (replaces the count from the integration) |
| `entity_restart` | restart `button` |
| `color` | LED and wave colour |
| `illustration_size`, `transparent`, `compact`, `animations`, `show_status`, `show_devices`, `show_controls`, `language` | |

```yaml
type: custom:appliance-gateway-card
model: tahoma_switch
entity_update: update.tahoma_switch_firmware
```

[← All cards](../../README.md#the-cards)

## Ring range extenders and lighting bridge

Their only main entity is the *Info* sensor of [ring-mqtt](https://github.com/tsightler/ring-mqtt): set it as `entity`.

| `model` | Ring product |
|---|---|
| `ring_extender_2` | Alarm Range Extender (2nd Gen) |
| `ring_extender_1` | Alarm Range Extender (1st Gen) |
| `ring_bridge_2` | Smart Lighting Bridge (2nd Gen) |

```yaml
type: custom:appliance-gateway-card
model: ring_extender_2
entity: sensor.landing_extender_info
entity_info: sensor.landing_extender_info   # charging battery
entity_battery: sensor.landing_extender_battery
entity_tamper: binary_sensor.landing_extender_tamper
```

| State | On the drawing |
|---|---|
| ok | blue waves on both sides; lit: green ring (extender 2nd Gen), blue ring (1st Gen), green and blue LED (bridge) |
| mains failed (`acStatus: error`, extenders) | shorter waves in orange, orange light ring, plug crossed out |
| connection lost (`commStatus: error`) | dotted red waves, red light ring (extenders); green LED off and blue LED flashing slowly (bridge) |
| `entity_battery` | battery filled to its level: green, orange below 50 %, red and blinking when low, with a bolt while it charges (`batteryStatus` of `entity_info`) |
| `entity_tamper` | closed case in green, open case in red and blinking when the device was opened or removed |

An entity that is `unknown` shows its sign with a question mark, an `unavailable` one with a red cross, and the device turns grey when its main entity gives nothing. The signs only show for the entities you set. The device never moves or changes size with a state.

### Shelly gateways (conditional diagnostics)
`shelly_blu_gateway`, `shelly_blu_gateway_gen3`, `shelly_ir_controller_gen4` represent the exact OEM USB dongles and IR puck. For reachability map only a real connectivity binary sensor (on/off/unknown/unavailable), if independently available in your installation. Native Shelly may expose firmware/update diagnostics separately, but not every gateway has a connectivity binary sensor by default; no integration-wide device count or availability is inferred, and a BLU/Zigbee/IR remote event does not prove another appliance's state. Optionally map an actual update/version entity. No gateway restart, IR transmission, control or service call. Front default, optional `view: side` and `compact: true`. Static badge cues are not real RF traffic.
