# BBQ meat thermometer

See the [INKBIRD native BLE sensor front models](inkbird.md) for the read-only model-specific options.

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

## Consolidated native BBQ thermometer category

Five exact native choices: four INKBIRD probe devices/finishes (IBT-2X, IBT-4XS, IBT-6XS black and red) and SONOFF BMT01. The original generic plus MEATER Plus/2 Plus remain (eight picker choices). Native INKBIRD/BMT01 show explicitly mapped actual sensor values only; no target, timer, alarms, cooking status or actuator inferred. Invalid/assumed readings are not accepted. Positive, signed and zero measurements are retained with actual supported units; the shared INKBIRD front now fits auto-height cards without clipping. Other INKBIRD sensor and SONOFF device card categories remain separate.

![Actual consolidated thermometer fixtures: measurements, disconnected probes, unavailable, recovery](../bbq-consolidated.gif)

Source provenance exact INKBIRD 3000c2cc5ff92cd2a45f2b1c44caa3b904349013 (BBQ slice), #1182 SONOFF 9d6b3c7dfdd44cef079c22e00fbee525265a5dec (BMT01 slice); original shared [guide](inkbird.md) and [GIF](../inkbird-sensors.gif) preserved. Actual gallery fixture: five native options, 90 observations in normal 329 and 160px auto-height/reduced motion, 19 distinct GIF frames. No physical device verification.

## Ninja Woodfire Pro Connect XL (OG901UK)

Select `ninja_woodfire_og901uk` for the [UK OG901UK electric grill](https://www.sharkninja.co.uk/ninja-woodfire-pro-connect-xl-electric-bbq-grill-smoker/OG901UK.html). This is a front-on vector illustration of the manufacturer's OG901UK/EU product photo (blue-grey lid, black base, metallic handle and dial). The [community Ninja Woodfire integration](https://github.com/coxtor/ninja-woodfire-integration) documents an OG901UK owner report (device identifies as OG900-EU); this is not a built-in Home Assistant integration or hands-on testing of the appliance. Other regional SKUs, bundles and colour variants are not asserted to be supported.

This model is **telemetry only**. The coloured moving line below the front is a card-level phase indication, not a physical LED, smoke, actual heater activity or a simulated appliance display. It moves only with explicit preheat/cook status and stops for an open lid during cooking, a paused/resting/done/idle/unknown status or unavailable state. These are independent reports, not a food-safety indicator. The physical LCD stays blank; lid state is reported in its own tile. No remote-start, power, setpoint, extra control or generic probe target action is exposed.

Map the following **actual** sensor entities from your own Woodfire integration manually (diagnostic sensors may need enabling; example IDs are placeholders). Only mapped tiles appear; unknown/unavailable/non-numeric readings show two dashes. Raw mode/status/phase strings reflect HA reports, and are not guessed from temperatures, active-mode selection or elapsed time. Temperature requires °C or °F, time requires seconds, progress requires a 0–100% value and a reported `phase` of `preheat`, `cooking` or `rest`. Progress is not estimated.

| Option | Actual integration sensor |
|---|---|
| `entity_ninja_grill_state` | `grill_state` (required for phase animation) |
| `entity_ninja_cook_state` | `cook_state` (independent reported state) |
| `entity_ninja_mode` | `active_mode` (not the writable cook-mode selector) |
| `entity_ninja_grill_temp` | `grill_temp` measured grill temperature |
| `entity_ninja_probe_1` / `entity_ninja_probe_2` | `probe0_temp` / `probe1_temp` measured probes |
| `entity_ninja_remaining` | `seconds_left` reported duration in seconds |
| `entity_ninja_progress` | `cook_progress` with its `phase` attribute |
| `entity_ninja_lid` | `lid_open` binary sensor |
| `compact`, `animations`, `show_status`, `labels`, `language`, `illustration_size`, `transparent`, `tile_background`, `tile_order`, `tile_sort` | Standard display options; reduced-motion preference also stops motion. |

```yaml
type: custom:appliance-bbq-thermometer-card
model: ninja_woodfire_og901uk
entity_ninja_grill_state: sensor.woodfire_grill_state
entity_ninja_cook_state: sensor.woodfire_cook_state
entity_ninja_mode: sensor.woodfire_active_cook_mode
entity_ninja_grill_temp: sensor.woodfire_grill_temperature
entity_ninja_probe_1: sensor.woodfire_probe_1_temperature
entity_ninja_probe_2: sensor.woodfire_probe_2_temperature
entity_ninja_remaining: sensor.woodfire_time_remaining
entity_ninja_progress: sensor.woodfire_cook_progress
entity_ninja_lid: binary_sensor.woodfire_lid
```

<p align="center"><img src="../ninja-woodfire-og901uk.gif" width="340" alt="OG901UK front with simulated reported preheat, cooking, lid-open pause, resting and unavailable example telemetry."></p>
