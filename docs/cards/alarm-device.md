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
