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
