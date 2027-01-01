# Alarm keypad, key fob, hub and relay

`custom:appliance-alarm-device-card`: the parts of an alarm system that are not a sensor. A pressed button lights up on the device itself, an active input lights up at its own terminal, and the status light follows the contact with the device.

**This card only shows.** It never arms, disarms or switches anything; a click opens the details of the entity. To arm or disarm, use the [alarm keypad card](alarm-keypad.md).

| Option | What it does |
|---|---|
| `model` | `unifi_keyfob` (default, UniFi KeyFob with symbols), `unifi_keyfob_numbers` (the same with its plate numbered 1 to 4), `unifi_alarm_keypad`, `unifi_alarm_hub` or `unifi_relay` |
| `entity_event` | the `event` entity of the buttons or of the hub. Several are allowed: some integrations make one per button, and the card then reads the button from the end of the entity name (`…_arm`, `…_disarm`, `…_night`, `…_panic`) |
| `event_seconds` | how long an event is shown (30 by default) |
| `entity_status` | status sensor of a key fob or keypad (`online`, `recently_seen`, `no_recent_heartbeat`, `device_lost`) |
| `entity_alarm` | the `alarm_control_panel` the device belongs to |
| `inputs` | inputs of a hub or relay in the order of the terminals: `event` or `binary_sensor`. 32 fit on the hub, 2 on the relay |
| `outputs` | outputs in the order of the terminals: `switch` or `binary_sensor`, 2 each |
| `entity_battery`, `battery_low` | battery in %, orange below 20 % |
| `indicators` | the other entities of the device (tampering, connection, signal, backup battery, beep…), each with its mark in the picture |
| `compact` | small fixed places: no tiles, the picture takes the height that is left |
| `show_status`, `show_last_event`, `show_alarm`, `show_link`, `show_battery`, `show_inputs`, `show_outputs`, `animations`, `labels`, `language`, `illustration_size`, `transparent` | |

## States

The device never changes shape, size or place. `animations: false` and the reduced motion setting of your system stop all movement.

| Home Assistant | Option | What changes in the picture |
|---|---|---|
| Button arm, disarm, night, panic | `entity_event` | that button lights up for `event_seconds`, with the same symbol beside the device; panic adds red waves. The keypad has its panic button on the upper end: a red bar there |
| Button left, right, function, main, input 1, input 2, alarm hub button | `entity_event` | a mark of its own beside the device; left and right also light the side of the key fob |
| Event of an alarm hub: motion, opened, closed, smoke, glass break, button, tampering, device tampering, relay switched, battery low, battery connected | `entity_event` | a sign on the hub and a mark beside it, each with its own symbol |
| Alarm: disarmed, armed (away, home, night, holiday, custom), arming, pending, triggered | `entity_alarm` | shield with its own symbol, and a soft light on the button that fits; triggered: red |
| Status: online, seen recently, no recent sign of life, lost | `entity_status` | status light blue, pale, orange, red, and a mark of its own |
| Input at rest, active, never used | `inputs` | green, coloured with the symbol of the event, or empty terminal and light. On the hub up to four signs with the number of the input |
| Output off, on | `outputs` | green outline, lit terminal; open or closed contact beside the device |
| Battery, tampering, connection, signal, voltage, backup battery | `entity_battery`, `indicators` | a mark for each |
| any of them: unavailable | | grey dashed box with a cross; the device turns dark when all its main entities are unavailable |
| any of them: unknown | | yellow dotted box with a question mark |

The badge names the most urgent thing: a triggered alarm or a red event, then tampering, another event, arming, a lost connection, an active input, then a fault (backup battery critical or unplugged in red; low, or a zone problem, in orange), and only then the alarm state.

An event that never happened is `unknown` in Home Assistant: it is drawn at rest, because nothing is wrong.

## UniFi

All UniFi devices with a drawing: [UniFi](../unifi.md).

Works with [UniFi Protect](https://www.home-assistant.io/integrations/unifiprotect/) (checked against Home Assistant 2026.12) and with the community integrations [UniFi Sensors](https://github.com/simplytoast1/ha-unifi-sensors), [UniFi Insights](https://github.com/tinkerologie/ha-unifi-insights) and [UniFi Protect Alarm Hub](https://github.com/hughwf/hass-unifi-protect-alarm-hub).

- UniFi Protect reports the inputs of an Alarm Hub as events: it says that something happened, not whether a door is still open. The Alarm Hub integration has a `binary_sensor` per zone that does.
- The keypad arrives in Home Assistant as a key fob, with the same entities. It does not report which number was typed.

```yaml
type: custom:appliance-alarm-device-card
model: unifi_keyfob
entity_event: event.spare_keys_button
entity_status: sensor.spare_keys_status
entity_battery: sensor.spare_keys_battery
entity_alarm: alarm_control_panel.alarm_manager
```

```yaml
type: custom:appliance-alarm-device-card
model: unifi_alarm_hub
entity_event: event.alarm_hub_alarm_hub
inputs:
  - event.alarm_hub_input_1
  - event.alarm_hub_input_2
outputs:
  - switch.alarm_hub_output_1
  - switch.alarm_hub_output_2
```

```yaml
type: custom:appliance-alarm-device-card
model: unifi_relay
inputs:
  - binary_sensor.shed_relay_input_1
  - binary_sensor.shed_relay_input_2
outputs:
  - switch.shed_relay_output_1
  - switch.shed_relay_output_2
```

[← All cards](../../README.md#the-cards)

## Abode exact alarm-device fronts

Three optional read-only exact product fronts are provided for the [official Abode integration](https://www.home-assistant.io/integrations/abode/). The hardware is drawn from OEM front photos and published dimensions. Model selection is explicit: the native HA alarm panel is named generically and accessory records use generic Abode device types, not exact hardware SKU IDs.

| Model selector | Existing card | Verified physical front |
|---|---|---|
| `abode_gateway_gen2` | `custom:appliance-alarm-device-card` | Smart Security Hub / Gen 2 Gateway, 195.58 × 144.78 × 43.18 mm, narrow front 43.18 × 195.58 mm, black upper / white lower |
| `abode_iota` | `custom:appliance-alarm-device-card` | iota Hub, 77.72 × 178.05 mm front and 77.72 mm depth, black upper / white speaker grille |
| `abode_keypad_2` | `custom:appliance-alarm-device-card` | Keypad 2, 145 × 80 × 21 mm, white keys, black side panel |

See the combined category gallery.

## Read-only integration mappings

Using a working official cloud Abode integration, manually map the exact entity corresponding to your physical device. No separate access to the vendor API or credentials is needed by the card. The vendor installation and security systems remain independent; the card shows only data received from Home Assistant.

```yaml
type: custom:appliance-alarm-device-card
model: abode_gateway_gen2
entity_alarm: alarm_control_panel.abode_alarm
```

The same panel mapping is used for `abode_iota` if that is your actual hub. Native HA maps only `disarmed`, `armed_home`, and `armed_away`. The card does not invent a triggered alarm state, siren activity, exact LED colour, entry/exit delay, physical detection, camera activity, network status, or protection guarantee. `battery_backup` is displayed as the native boolean indicating battery-backup operation, not an estimated capacity or battery health. Use the actual physical model, not the system's generic alarm entity as product identification.

```yaml
type: custom:appliance-alarm-device-card
model: abode_keypad_2
entity_status: binary_sensor.your_abode_keypad
```

The official integration exposes keypads as **connectivity** binary sensors. This card uses the native `device_type: Keypad`, `device_class: connectivity`, `no_response` and `battery_low` fields. It does not mirror the system alarm status, infer keypad illumination, proximity, pressed keys, PINs or user activity. All physical buttons are static and decorative.

Device selection can auto-fill only the native Abode keypad connectivity sensor. A hub alarm panel is **explicitly mapped** and read-only. If registry information is present, entities from another integration or selected device are rejected. No automatic actuator, arm/disarm, panic, unlock, siren, automation, alarm control, tap/hold/title action or other state-changing action is included. Old generic extra controls and unrelated entities are ignored when using these model selectors. The abstract status dot pulses only for reported armed state; an independent amber dot pulses only for the native low-battery flag. Actual hardware and LEDs remain unchanged. Reduced motion and `animations: false` keep the abstract indicators static.

## Deliberate exclusions

The older Gen 1 Gateway and distinct entry-level Security Hub are not introduced as exact current-compatible variants here. The PIR Motion Sensor is also held: the official HA fixture reports an ordinary `Motion Sensor` with raw status `Online`, while the dependency's generic binary sensor maps that string to On; its separate Occupancy type has a different mapping. A card depicting actual movement based on that ambiguous On state would be misleading. No unsupported motion or occupancy rendering is added.

Verified OEM source: [Gen 2 Gateway announcement](https://goabode.com/blog/introducing-the-abode-gen-2-gateway/), [Smart Security Kit](https://goabode.com/product/smart-security-kit/?v2=), [iota Kit](https://goabode.com/product/iota-all-in-one-security-kit/), [Keypad 2 product and dimensions](https://help.goabode.com/en/articles/8897883-keypad-2), [Mini Door/Window Sensor](https://goabode.com/product/mini-door-window-sensor/). Native data source: [Home Assistant alarm panel](https://github.com/home-assistant/core/blob/dev/homeassistant/components/abode/alarm_control_panel.py), [binary sensor](https://github.com/home-assistant/core/blob/dev/homeassistant/components/abode/binary_sensor.py), [entity attributes](https://github.com/home-assistant/core/blob/dev/homeassistant/components/abode/entity.py), [fixture](https://github.com/home-assistant/core/blob/dev/tests/components/abode/fixtures/devices.json), and [SDK binary sensor semantics](https://github.com/jaraco/jaraco.abode/blob/main/jaraco/abode/devices/binary_sensor.py). The state rendering was verified against these published sources and synthetic actual-card tests; no physical hardware operation was performed.
## SimpliSafe exact alarm-device fronts

Ten verified model/finish choices with native panel state or explicitly mapped accessory diagnostics. Other safety sensors belong to their own card categories.

| Model | OEM identity / finish | Existing card | Native mapping |
|---|---|---|---|
| `simplisafe_base_v2` | Original / V2 Base Station, white | alarm-device | `entity_alarm`: alarm_control_panel |
| `simplisafe_base_v3_cloud` | SSBS3 Gen 3 Base Station, Cloud white | alarm-device | same |
| `simplisafe_base_v3_obsidian` | SSBS3 Gen 3 Base Station, Obsidian black | alarm-device | same |
| `simplisafe_keypad_cloud` | SSKP3 keypad, Cloud white | alarm-device | `entity_battery`: native low-battery binary only |
| `simplisafe_keypad_obsidian` | SSKP3 keypad, Obsidian black | alarm-device | same |
| `simplisafe_sskf3` | SSKF3 key fob, black | alarm-device | native low-battery binary only |
| `simplisafe_sspb3` | SSPB3 panic button, white | alarm-device | native low-battery binary only |
| `simplisafe_ssws3` | SSWS3 Extra Siren, white | alarm-device | `entity_status`: safety binary, optional battery |
| `simplisafe_ca003` | CA003 Outdoor Alarm Bell Box, white | alarm-device | same |
| `simplisafe_ssfs3` | SSFS3 Freeze/Temperature Sensor, white | alarm-device | `entity_temperature`: reported temperature °F/°C, optional battery |

Official [SimpliSafe integration](https://www.home-assistant.io/integrations/simplisafe/) exposes V2/V3 system alarm states and V3-only individual accessory entities; it polls, so a reported state is not proof of current physical protection. [Pinned HA Core 2026.12.4 source](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/simplisafe/binary_sensor.py) and [alarm panel source](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/simplisafe/alarm_control_panel.py) document entity semantics. [OEM generation comparison](https://support.simplisafe.com/articles/original-simplisafe/which-version-of-the-simplisafe-system-do-i-have/63447f02eb3c8e382dd025ff) identifies original and Gen 3 fronts. Battery entity is the native low-battery binary, never estimated percentage. A siren/bell reports its actual safety binary state only; no sound or alarm activation is inferred or commanded. The keypad, keyfob and panic device have decorative static keys and only battery flag telemetry, never keypad presses, PINs, panic event or system arm state. The temperature sensor is a measured temperature, not a freeze alarm. Manually map each actual corresponding entity, not another model's sensor. If available, registry platform and selected device must match; missing/unsupported states are unavailable, not healthy or physically secure.

## Combined alarm-device category

![Actual rendered alarm-device model fronts](../alarm-device-readonly-category.gif)

13 exact new model/finish choices (3 Abode and 10 SimpliSafe); all five existing UniFi variants remain. The new named editor exposes only applicable native read-only sensors or panel status; no custom arm/disarm, panic, lock, output, siren, automation or programmable click action. A standard more-info inspection on SimpliSafe does not dispatch a command. Abstract dashboard cues represent actual mapped state, never physical LED, siren sound, battery capacity or a protection guarantee. Reduced-motion and disabled animation settings stop cues. Tests use integration-shaped fixture inputs, not live security hardware.
