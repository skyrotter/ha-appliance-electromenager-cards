# ecobee thermostats

The four approved roadmap thermostat models are available as explicit `variant` options of `custom:appliance-room-climate-card`. The native SVG drawings use the manufacturer's real chassis geometry, materials and colour combinations; the screen is a **simplified presentation of Home Assistant data**, not a reproduction of the exact ecobee firmware, gestures, menu or accessory UI.

| Model | `variant` | Finish | OEM chassis dimensions | Manufacturer |
|---|---|---|---|---|
| Smart Thermostat Premium | `ecobee_premium` | black front, zinc-alloy metal frame | 103.89 × 103.89 × 25.9 mm | [Premium](https://www.ecobee.com/en-us/smart-thermostats/smart-thermostat-premium/) |
| Smart Thermostat Enhanced | `ecobee_enhanced` | black front, white backing | 103.89 × 103.89 × 23.88 mm | [Enhanced](https://www.ecobee.com/en-us/smart-thermostats/smart-thermostat-enhanced/) |
| ecobee3 lite | `ecobee3_lite` | black front, white sides/back | 102.88 × 102.88 × 21.4 mm | [ecobee3 lite](https://www.ecobee.com/en-us/smart-thermostats/certified-refurbished-ecobee3-lite/) |
| Smart Thermostat Essential | `ecobee_essential` | black front, white sides/back | 92 × 92 × 23 mm | [Essential](https://www.ecobee.com/en-us/smart-thermostats/smart-thermostat-essential/) |

Premium and Enhanced have the large square screen; ecobee3 lite has the original rounded housing and right-side vertical target readout (position follows real `min_temp`/`max_temp` if provided; otherwise the value is shown at a neutral position). Essential has a smaller square enclosure and vertically oriented display. Every model defaults to a straight-on front silhouette. Enhanced, ecobee3 lite and Essential retain the prior optional `view: angled` portrait, showing the white side/back housing that is not visible straight-on. Premium was already front-facing. Both configurations share the same live-state and control behavior. No product photos are embedded. The white trim plate, other optional accessories and colours not offered by the manufacturer are not invented.

## Supported data and commands

Use a working [Home Assistant ecobee integration](https://www.home-assistant.io/integrations/ecobee/) climate entity, or an independently verified compatible climate entity from another integration. Choose the artwork manually; the model selection does not establish successful API pairing, model recognition or firmware support. HA's [model mapping](https://github.com/home-assistant/core/blob/dev/homeassistant/components/ecobee/const.py#L1) lists the Premium (`aresSmart`), Enhanced (`artemisSmart`) and ecobee3 lite (`nikeSmart`) identifiers. Model strings can be ambiguous (the Essential/Lite/Voice Control names are not interchangeable in all API implementations); rely on the actual entity, not a guessed hardware identifier. In particular, an Essential user must confirm that their paired climate entity reports the required data.

- The face shows current temperature/humidity and actual single setpoint or valid dual range. Explicit measured sensor overrides win; disabled, unavailable, invalid and missing measurements are not silently backfilled or replaced by zero.
- Heating/cooling border transitions use reported `hvac_action`; idle, off, fan, unknown and unavailable are visibly distinct; an absent action is not inferred from the target or mode. Unavailable/unknown clear stale active cue, target and controls; an independently mapped sensor can remain visible.
- `show_hvac_modes`, `show_fan_modes` and `show_preset_modes` show only reported options; commands use the selected climate entity. Fan/preset controls require advertised feature flags. Single-temperature commands require a valid target, heat/cool mode and the advertised target-temperature flag. A dual range in heat/cool mode is read-only here. No automatic command is sent when the state changes.
- A deferred target command is canceled if the entity, HVAC mode, available capabilities, external target, units or card configuration change before sending; disconnect cancels it too. Mode/preset changes cancel pending target commands; actual limits are respected. Animations can be disabled, and the target transition honors reduced motion.

```yaml
type: custom:appliance-room-climate-card
variant: ecobee3_lite
entity_climate: climate.hall
show_hvac_modes: true
show_fan_modes: true
show_preset_modes: true
# entity_temperature: sensor.hall_temperature  # optional independent measurement
# entity_humidity: sensor.hall_humidity        # optional independent measurement
```

![Actual rendered ecobee model range and state transitions, default front](ecobee-thermostats.gif)

[Optional angled housing and prior model state examples](ecobee-thermostats-angled.gif).

The demo and browser tests use representative mocked HA entities and mocked service calls. No physical thermostat, pairing, real-household command or live Home Assistant was tested.

## Future backlog (not part of this approved four-variant release)

The appliance repo had no prior ecobee-specific thermostat selectors at the tested upstream baseline. The manufacturer's current **Smart Thermostat Lite** (distinct from the original ecobee3 lite; HA mapping includes `attisPro`), original ecobee3 (`athenaSmart`), ecobee4 (`apolloSmart`/`vulcanSmart`), and SmartThermostat with voice control are separate product candidates. HA model mapping is evidence of recognition, not proof that every model/firmware pairs successfully; the retired Smart/Si and EMS variants also need separate model and current integration verification. They are not automatically reused as unverified aliases for these drawings. The remaining broader climate/air-care roadmap is separate and this release does not claim a complete historical ecobee catalogue.
