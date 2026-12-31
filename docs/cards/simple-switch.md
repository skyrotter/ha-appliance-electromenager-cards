# Simple switch

`custom:appliance-simple-switch-card`

![Simple switch card: off, on, off](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/868-interrupteur-simple.gif)

A wall light switch (rocker on a plate) for anything you just turn on and off without caring what it drives: a hot water tank on a Zigbee relay, a pump, a ventilation fan… Tap the rocker to switch. On: the top half is pressed in, the indicator LED is green and a soft glow appears. Off: the bottom half is pressed in.

Only `entity` is needed.

`device`: choose the device (or several) and the card finds the entities by itself: `entity_power`, `entity`. Here the main entity can be the switch of that device, since the card is about it. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

| Option | What it does |
|---|---|
| `entity` | the switch: `switch`, `input_boolean`, `light`, `fan`, `climate`, `binary_sensor`. Tapping the rocker or the **Turn on / Turn off** button toggles it. The tile **On for / Off for** shows the time since its last change |
| `entity_power` | power (W or kW): tile; without `entity`, the switch counts as on above `off_threshold` (0.5 W) |
| `entity_schedule` | schedule on / off (`schedule`, `switch`, `input_boolean`, `binary_sensor`): **Schedule** tile (Active / Paused) |
| `entity_next` | next change (timestamp): tile |
| `compact`, `show_status`, `show_buttons`, `show_led`, `show_power`, `show_since`, `show_schedule`, `show_next`, `animations`, `labels`, `language`, `illustration_size`, `transparent`, `tap_action`, `hold_action`, `off_threshold` | |

With a `tap_action` set, the rocker no longer toggles: the action runs instead.

```yaml
type: custom:appliance-simple-switch-card
name: Hot water
entity: switch.hot_water_relay
entity_power: sensor.hot_water_relay_power
entity_schedule: schedule.hot_water
```

## Ring Outdoor Smart Plug and transformer

With the states of [ring-mqtt](https://github.com/tsightler/ring-mqtt).

| `model` | Ring product |
|---|---|
| `ring_outdoor_plug` | Outdoor Smart Plug: `entity` is the first socket, `entity_2` the second one |
| `ring_transformer` | Smart Lighting Transformer |

```yaml
type: custom:appliance-simple-switch-card
model: ring_outdoor_plug
entity: switch.patio_plug_outlet_1
entity_2: switch.patio_plug_outlet_2
entity_info: sensor.patio_plug_info
```

| State | On the drawing |
|---|---|
| on | blue ring on the button, white dot and a warm line at that socket |
| off | ring and dots out |
| `entity_info` | *Info* sensor of ring-mqtt: radio waves in green, red and crossed out when the connection is lost |

An entity that is `unknown` shows its sign with a question mark, an `unavailable` one with a red cross, and the device turns grey when its main entity gives nothing. The signs only show for the entities you set. The device never moves or changes size with a state.

The button and the badge follow `entity` first; the badge says on as soon as one socket is on.
