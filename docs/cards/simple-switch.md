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


### Shelly indoor plug examples

Use [Shelly in Home Assistant](https://www.home-assistant.io/integrations/shelly/) and select the outlet's actual relay entity. The default front view and optional `view: side` use the same report. The marker under the device represents the reported contact. The drawings leave configurable lights unlit.

```yaml
type: custom:appliance-simple-switch-card
model: shelly_plug_us_gen4
finish: black
entity: switch.desk_plug
entity_power: sensor.desk_plug_power
show_buttons: false
```

Choose `white` or `black` for US Gen4. Other models keep their existing keys. Built-in toggles require an explicitly mapped switch or a light configured as the outlet, a known on/off state and enabled buttons. Avoid mapping the indicator light, an input event or a second device. Separately configured dashboard actions still apply.

Optional power needs an explicitly mapped sensor with W or kW and a power or absent device class. Zero and signed readings are valid. Power never determines on/off. Omit missing sensors. Availability describes the HA report. These profiles make no assumptions about alternate Matter or Zigbee firmware, voltage, current or energy. Plug PM Gen3 has no output relay and is outside this list.

| Key | Product reference | Finish | Family |
|---|---|---|---|
| `shelly_plus_plug_it` | [SNPL-00110IT](https://kb.shelly.cloud/knowledge-base/shelly-plus-plug-it) | white, white centre | Italy L 10A |
| `shelly_plus_plug_s_white` | [SNPL-00112EU](https://kb.shelly.cloud/knowledge-base/shelly-plus-plug-s) | white, translucent rim | Plus S F |
| `shelly_plus_plug_uk` | [SNPL-00112UK](https://kb.shelly.cloud/knowledge-base/shelly-plus-plug-uk) | white, grey rim | UK G ribbed |
| `shelly_plug_s` | [SHPLG-S](https://kb.shelly.cloud/knowledge-base/shelly-plug-s) | white | Plug S original |
| `shelly_plug_s_gen3_white` | [S3PL-00112EU](https://kb.shelly.cloud/knowledge-base/shelly-plug-s-mtr-gen3) | white | Plug S MTR Gen3 |
| `shelly_plug_s_gen3_black` | [S3PL-00112EU](https://kb.shelly.cloud/knowledge-base/shelly-plug-s-mtr-gen3) | black | Plug S MTR Gen3 |
| `shelly_plug_us` | [ShellyPlugUS](https://kb.shelly.cloud/knowledge-base/shelly-plug-us) | white | Plug US Gen2 |
| `shelly_plug_us_gen4` | [S4PL-00116US 3800238072094](https://kb.shelly.cloud/knowledge-base/shelly-plug-us-gen4) | white | Plug US Gen4 |
| `shelly_plug_us_gen4` | [S4PL-00116US 3800238072100](https://us.shelly.com/products/shelly-plug-us-gen4-black) | black | Plug US Gen4 |
| `shelly_plug_m_gen3_black` | [S3PL-30110EU 3800238073619](https://www.shelly.com/products/shelly-plug-m-gen3-black) | black | M Gen3 |
| `shelly_plug_m_gen3_white` | [S3PL-30110EU 3800238073602](https://www.shelly.com/products/shelly-plug-m-gen3-white) | white | M Gen3 |
| `shelly_plus_plug_s_black` | [FG3800235265628](https://www.shelly.com/products/shelly-plus-plug-s-black-x1-2) | black | Plus S |

The black Plus Plug S uses the documented retail identifier. Its internal revision is unconfirmed.

#### Runtime examples

These recordings use simulated HA reports, including unavailable and recovery.

![Plus Plug UK front](../shelly-plus-plug-uk.gif)

![Plug US Gen4 black front](../shelly-plug-us-gen4-black.gif)

![Plus Plug IT compact angle](../shelly-plus-plug-it-side.gif)

### Shelly native compact relay series

With the [native Shelly integration](https://www.home-assistant.io/integrations/shelly/), choose the exact case and generation, then manually map the intended switch output (or a relay explicitly configured as a light). A multi-output unit represents **one selected output** per card; use a second card for the other output. Do not map an input event, unrelated light or cover profile as a relay. Optional W/kW comes from a matching actual sensor; non-PM models require an external measurement.

| Selector | Product |
| --- | --- |
| `shelly_plus_1`, `shelly_plus_1pm`, `shelly_plus_2pm` | Shelly Plus 1, Plus 1PM, Plus 2PM |
| `shelly_plus_1_mini`, `shelly_plus_1pm_mini` | Shelly Plus 1 Mini, Plus 1PM Mini |
| `shelly_1_gen3`, `shelly_1_gen4`, `shelly_1pm_gen3`, `shelly_1pm_gen4`, `shelly_2pm_gen3`, `shelly_2pm_gen4` | 1 / 1PM / 2PM Gen3 and Gen4 |
| `shelly_mini_1_gen3`, `shelly_mini_1_gen4`, `shelly_mini_1pm_gen3`, `shelly_mini_1pm_gen4` | 1 Mini / 1PM Mini Gen3 and Gen4 |
| `shelly_1l_gen3`, `shelly_2l_gen3`, `shelly_1l_gen4` | Shelly 1L Gen3, 2L Gen3, 1L Gen4 |
| `shelly_plug_us` (alias `shelly_plus_plug_us`) | Plug US / Plus Plug US: OEM pages show the same photograph. The existing selector and config are retained. |

Front is the default; `view: side` selects a shallow illustrative angle. The contact cue is a dashboard representation of the explicitly mapped output, never a physical LED, internal contact position or evidence of local electrical isolation. Drawings and simplified markings are not installation diagrams. Alternate Matter/Zigbee firmware profiles require separate entity verification.

### The Pill by Shelly
`shelly_the_pill` (S3SN-0U53X): only use when a real configured native Switch component exists, verified from the selected add-on/profile. Map the exact output, not input event, temperature, serial, or unconfigured accessory. A contact cue reflects that mapped output only; optional power only from actual external measurement. No built-in sensor/relay capability is assumed from the case or cable.

### More legacy Shelly and Pro relay profiles
`shelly_1_gen1`, `shelly_1pm_gen1`, `shelly_1l_gen1`, `shelly_25_gen1` use legacy exact manufacturer bodies. `shelly_pro_1`, `shelly_pro_1pm`, `shelly_pro_2`, `shelly_pro_2pm`, `shelly_pro_3`, `shelly_pro_4pm` depict verified current OEM Pro products; no firmware or UL variant equivalence inferred. Pro 4PM physical screen and indicators are neutral, not reported hardware readings. `shelly_uni` and `shelly_plus_uni` are low-voltage boards, selectable only when a genuine configured output exists. Map one actual manually selected native Shelly switch/light output per card; additional channels need separate cards. Optional actual W/kW sensor; non-PM requires external measurement. Front default, optional angle, no art as installation diagram.

### Native i4 input-only
`shelly_plus_i4`, `shelly_plus_i4dc`, `shelly_i4_gen3`, `shelly_i4_gen4` depict actual input controllers, not switching relays. Choose one actual native Shelly `event` entity for an input configured as a momentary button, or a real `binary_sensor` input state for switch mode. Last input event type and timestamp are reported by HA; a fresh changed event gives a brief dashboard cue, not a lasting on/off output or measured physical LED. No output toggle, service, custom action or implicit child mapping. Front default, optional `view: side` and `compact: true`.

### Regional Shelly UL variants and ANZ aliases

The exact marketed UL profiles are `shelly_plus_1_ul`, `shelly_plus_1pm_ul`, `shelly_plus_2pm_ul`, `shelly_1_gen4_ul`, `shelly_1pm_gen4_ul`, `shelly_2pm_gen4_ul`, `shelly_pro_1_ul`, `shelly_pro_1pm_ul`, `shelly_pro_2_ul` and `shelly_pro_2pm_ul`. Their front/side artwork depicts the OEM regional case and identification, not a certification or electrical rating. The manually selected native relay output is the only actionable entity; power must be actual measured W/kW. The ANZ aliases `shelly_1_gen4_anz`, `shelly_1pm_gen4_anz`, `shelly_2pm_gen4_anz` and `shelly_mini_1_gen4_anz` resolve to the existing same-model-code case; the illustration does not establish electrical specification or exact regional label parity.

### Additional selected-output plugs

`shelly_plug_gen1` (full-size legacy EU Plug), `shelly_outdoor_plug_s_gen3` (hinged-cap Outdoor Plug S), `shelly_power_strip_gen4_white` and `shelly_power_strip_gen4_black` (four-outlet Power Strip 4 Gen4), and `shelly_2l_gen4` show their exact device case. Select one actual native switch output for each card. A Power Strip card does not infer which physical outlet is mapped, USB state, other outlet state or a physical LED. A separately configured real measured power entity is optional. Front default; optional angle.

### Shelly BLU and legacy input remotes

Use the actual reported [BTHome event entity](https://www.home-assistant.io/integrations/bthome/) for ordinary BLU products, or native Shelly input events for legacy Button 1 and i3. One card represents one manually selected actual event channel, not an inferred key or scene. The visual cue is short and outside the device; the last reported event type remains visible. No simulated press, relay or hardware LED, and no outbound service. The native i3 also accepts its real binary input mode. Dual-radio models require the actual configured route, not a presumed Zigbee equivalent.

- `shelly_blu_button1_{white,black,red,blue}`
- `shelly_blu_tough1_{ivory,black,mocha}`, `shelly_blu_tough1_zb_{ivory,black,mocha}`
- `shelly_button1_gen1_{black,white}`, `shelly_i3_gen1`
- `shelly_blu_rc4`, `shelly_blu_rc4_zb`, `shelly_blu_remote_zb_{white,black}`
- `shelly_blu_wall_switch4`, `shelly_blu_wall_switch4_zb`, `shelly_blu_wall_switch4_zb_dk_white`

### Shelly Wave (Z-Wave) exact outlets

Seven exact radio/order-code models, eight model/finish selections, **four physical shell/socket geometries**. Mesh and LR are distinct radio/firmware identities even where the front is the same; no conversion or firmware action. These cards work with the user's actual available Z-Wave JS switch entity (explicit manual light or input_boolean may represent a binary output); do not use Shelly RPC or infer on from power. Optional real `entity_power` is a numeric measured W/kW sensor only. Off with nonzero measured consumption and on with zero consumption remain independent. The neutral/active external state bar is an abstract annotation, not the actual programmable device ring or status LED. No energy total generated, no assumed power, no LED-mode/cap state, no remote reset or inclusion action. Outdoor cover is illustrated in the open physical view only; HA does not report position. All are front-on with actual regional socket faces.

| Model | OEM order code | Finish and physical face | Source |
|---|---|---|---|
| shelly_wave_plug_s | QNPL-0A112EU | white round Type-F 44×44×70 mm | [OEM](https://kb.shelly.cloud/knowledge-base/shelly-wave-plug-s-eu) |
| shelly_wave_plug_s_lr | QLPL-0A112EU | white or black Type-F, same 44×44×70 mm | [OEM](https://kb.shelly.cloud/knowledge-base/shelly-wave-plug-s-eu-lr), [white](https://www.shelly.com/products/shelly-wave-plug-s-white-lr), [black](https://www.shelly.com/products/shelly-wave-plug-s-black-lr) |
| shelly_wave_plug_uk | QNPL-001X12UK | white Type-G round ring 60×60×56 mm | [OEM historical](https://kb.shelly.cloud/knowledge-base/wave-plug-uk) |
| shelly_wave_plug_uk_lr | QLPL-001X12UK | white Type-G same shell, 60×60×56 | [OEM LR](https://kb.shelly.cloud/knowledge-base/shelly-wave-plug-uk-lr) |
| shelly_wave_plug_us | QNPL-001X16US | white horizontal Type-B pill, 38×84×52 mm | [OEM historical](https://kb.shelly.cloud/knowledge-base/wave-plug-us) |
| shelly_wave_plug_us_lr | QLPL-001X16US | white Type-B same shell, 38×84×52 | [OEM LR](https://kb.shelly.cloud/knowledge-base/shelly-wave-plug-us-lr) |
| shelly_wave_outdoor_plug_s_lr | QLPL-2A112EU | beige/gray rubber-covered Type-F, 56×56×103 | [OEM LR](https://kb.shelly.cloud/knowledge-base/shelly-wave-outdoor-plug-s-eu-lr), [store](https://www.shelly.com/products/shelly-wave-outdoor-plug-s) |

Integration: [HA Shelly Z-Wave](https://www.home-assistant.io/integrations/shelly_zwave/), [HA Z-Wave JS](https://www.home-assistant.io/integrations/zwave_js/). OEM identification/driver fingerprints checked: manufacturer 0x0460 type 0x0002 product 0x0087 (EU S) / 0x0092 (outdoor); [driver config](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qnpl-0A112.json); UK 0x0089 [driver](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qnpl-001X12.json); US 0x0088 [driver](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qnpl-001X16.json). Historical UK/US non-LR official device codes were omitted by the initial regional-leaf audit and found in OEM historic documentation; they are not new geometries. The OEM's firmware distinction is explicit; card keys do not imply hardware/firmware equivalence. Direct control only actual available binary entity; generic manual action overrides remain user-configured. Source-only HOLD: compiled static and XML checks do not constitute browser/runtime verification. Other Wave compact and Pro relays, inputs, covers, dimmers and sensors remain outside this plug-only patch, with exact source audit retained.

### Shelly Wave exact device ranges

See [Shelly Wave relay, meter and shutter exact scope](shelly-wave-relays.md) for supported selectors, all explicit model-code aliases, actual entity capabilities, source photos and held variants.

### Shelly Wave exact front models

See [Shelly Wave input, dimmer and sensor catalogue closure](shelly-wave-input-dimmer-sensors.md) for exact model alias scope, actual entity capability and source evidence.

### Late verified historical/native coverage

- `shelly_plug_cn_gen3` is [the exact OEM S3PL-00110CN](https://kb.shelly.cloud/knowledge-base/shelly-plug-cn-gen3), white rounded-square face with the actual five receptacles. The physical power button appears on the optional angle only; neither LED nor switch position is inferred.
- `shelly_2_gen1` is [SHSW-21](https://shelly-api-docs.shelly.cloud/gen1/#shelly2), the historical two-output case confirmed by [this original labelled 2018 review photograph](https://m.blog.hu/bi/bitekmindenhol/image/shelly2_in_up.jpg) and OEM portfolio dimensions. The original OEM front image was unavailable. This is the sealed case only, not an electrical diagram. Map one real selected relay; any measured power from the native common meter is **total/common**, not independent outlet consumption. The alternative actual cover profile appears in shutters.
- All verified Wave plug order codes in the Wave closure document are accepted as case-insensitive aliases of their canonical selector; no new casing or capability is inferred from an alias.
