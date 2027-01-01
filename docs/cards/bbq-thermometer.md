# BBQ meat thermometer

`custom:appliance-bbq-thermometer-card`: wired meat / BBQ probes (Weber iGrill, Inkbird, MEATER…) drawn on a **barbecue** (grill, embers, flames): each piece of meat has its probe, whose cable goes to the hub on the side shelf, with a **status LED per probe** (one probe: round hub with a rounded-square LED; several probes: bar with one LED each). The meat goes from raw to cooked as the temperature approaches the target. The LED changes colour with the temperature: **blue** while cooking, **orange** when the probe is within `almost_margin` of the target, **green** at the target, **red** (fast blink) when `over_margin` above it, grey when the probe is unplugged. When a piece is ready it glows green and steams, sparks fly; when overcooked it turns dark, glows red and smokes.

<p align="center"><img src="../bbq-thermometer.gif" width="480" alt="BBQ thermometer: the meat cooks, the LED goes from blue to orange, green (ready, steam and sparks) and red (overcooked)"></p>

Every entity is optional; give a probe with `entity` (one probe) or `probes` (up to 4):

`device`: choose the device (or several) and the card finds the entities by itself: `entity_battery`, `entity_signal`, `entity`, `entity_ambient`, `entity_time`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

| Option | What it does |
|---|---|
| `entity` + `target` | the probe temperature and its target (a number, or an entity such as an `input_number`) |
| `probes` | list of up to 4 probes: `{ entity, name, target }`. The drawing then shows one LED per probe |
| `target_controls` | `true` by default: when a probe's `target` is a `number` or `input_number` entity, its tile gets **−** / **+** buttons and a slider (tap the target text to open it). Min, max and step come from the entity. The buttons write once, 0.7 s after the last tap; the slider writes only when released (few BLE writes). `false` hides them; not shown with `compact` |
| `entity_ambient` | grill / ambient temperature (tile) |
| `entity_time` | time left: a sensor in minutes, hours or seconds (from its unit), a `h:mm:ss` duration or an end timestamp |
| `entity_battery` / `entity_signal` | battery (%) and Bluetooth signal of the hub |
| `almost_margin` / `over_margin` | distances to the target for *Almost ready* (default 10 °C) and *Overcooked* (default 8 °C); °F sensors are converted |
| `show_graph` / `graph_hours` | optional temperature graph of the first probe (default 2 h) with the target line |
| `show_status`, `show_ambient`, `show_time`, `show_battery`, `show_signal`, `compact`, `animations`, `labels`, `language`, `illustration_size`, `transparent`, `tile_background`, `tile_order`, `tile_sort`, `extra_tiles` | |

**LED**: like the real Weber iGrill Mini, the drawn LED flashes **red** when the target is reached (and faster when overcooked), while the *Ready* badge and the tile stay green.

One tile per probe shows the temperature and its target; tiles can be reordered with `tile_sort`. The badge shows the most advanced probe (*Overcooked* > *Ready* > *Almost ready* > *Cooking*).

```yaml
type: custom:appliance-bbq-thermometer-card
name: Barbecue
probes:
  - entity: sensor.igrill_probe_1
    name: Beef rib
    target: 60
  - entity: sensor.igrill_probe_2
    name: Chicken
    target: input_number.chicken_target
entity_ambient: sensor.grill_temperature
entity_time: sensor.cook_time_left
entity_battery: sensor.igrill_battery
entity_signal: sensor.igrill_signal
show_graph: true
```

## MEATER wireless probes

Choose `meater_plus` or `meater_2_plus` in the model selector. Omit `model` to keep the original grill. The drawing shows the charger alongside one to four wireless probes. The readouts beside them belong to the card. Each bar follows its own temperature and optional target. A missing reading shows two dashes.

Use the internal temperature sensor from the [MEATER integration](https://www.home-assistant.io/integrations/meater/) as the probe and the ambient sensor for the grill. Choose your own target in the probe's unit if required. Replace the example IDs with your own.

```yaml
type: custom:appliance-bbq-thermometer-card
model: meater_2_plus
entity: sensor.meater_internal_temperature
entity_ambient: sensor.meater_ambient_temperature
```

### SONOFF BMT01

The black 104.6 × 71.4 × 19.2 mm [BMT01](https://support.sonoff.tech/bmt01-usermanual/) needs separately mapped sensors. The [unofficial local BLE integration](https://github.com/Datortarp5/sonoff-bmt01) requires prior eWeLink pairing and a one-time key. Never put that key in card configuration. Map the actual °C or °F temperatures in probe order. Use `entity` for one probe or `probes` for up to four. Each optional `entity_status` must report `ok` for a reading to display. The card shows the reported error code otherwise. A mapped status that is unknown or unavailable suppresses the reading.

```yaml
type: custom:appliance-bbq-thermometer-card
model: sonoff_bmt01
probes:
  - entity: sensor.probe_1
    entity_status: sensor.probe_1_status
  - sensor.probe_2
```

The display area summarizes probe one. The device's selected screen is unknown. Retained battery readings do not establish a connection. This profile has no timer, target, cooking estimate, battery indicator or controls.
