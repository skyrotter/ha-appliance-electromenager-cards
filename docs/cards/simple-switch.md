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

## Mini relay views

Select one of the following models. Each illustration shows the casing and a separate contact symbol for the **reported relay output**. It does not show a measured physical contact, a pairing LED, a wiring diagram or an estimate of current flow. The symbol moves only on an output change. Set `show_led: false` to hide it. Reduced motion and `animations: false` keep state changes instantaneous.

| Model | Selector | Home Assistant source |
|---|---|---|
| SONOFF MINIR4 | `sonoff_minir4` | Explicit output switch, e.g. [community SonoffLAN](https://github.com/AlexxIT/SonoffLAN) |
| SONOFF MINIR4M | `sonoff_minir4m` | [Matter over Wi-Fi](https://www.home-assistant.io/integrations/matter/) on/off switch when exposed |
| SONOFF ZBMINIL2 | `sonoff_zbminil2` | [Zigbee2MQTT switch](https://www.zigbee2mqtt.io/devices/ZBMINIL2.html) |
| SONOFF ZBMINIR2 | `sonoff_zbminir2` | [Zigbee2MQTT switch](https://www.zigbee2mqtt.io/devices/ZBMINIR2.html), independent of detached input |

For these models a device suggestion is read-only. Set `entity` explicitly to the **output**, never a button, input event, detached-mode setting, indicator or cover. The card cannot identify a manually misassigned switch. Select `show_buttons: false` to disable the built-in toggle. Separately configured dashboard actions remain independent. Missing, unknown or unavailable output states block the built-in toggle.

A mapped `entity_power` must report watts or kilowatts. An external meter may supply it. Power alone never determines the contact position. The generic power threshold above does not apply to these models. Protocol, firmware, integration and device configuration determine available entities.

```yaml
type: custom:appliance-simple-switch-card
model: sonoff_minir4m
entity: switch.utility_output
entity_power: sensor.utility_output_power
```

Choose **View** in the editor or set `view: front` for a straight elevation or `view: side` for the angled illustration. All staged SONOFF models use the front when the view is omitted. Previously saved explicit side views remain angled. Both views use the same entity, power mapping and control permissions. The moving contact below the case represents the output state. It does not report a physical indicator LED or an input event. Reduced motion shows the end state immediately. The drawings are for identification only. Follow the manufacturer's installation guide for wiring.

## Inline and full-size relays

Each card represents **one explicitly mapped relay output**. For a two-channel unit, use a separate card per channel and verify that the power sensor belongs to that same channel. Do not assign a motor, cover, input, detached switch event or scene. Changing the illustration cannot select another output or change the hardware profile.

| Device | Model | Supported mapping |
|---|---|---|
| SONOFF BASICR4 | `sonoff_basicr4` | Manual Wi-Fi integration switch, external meter only |
| SONOFF DUALR3 | `sonoff_dual_dualr3` | [SonoffLAN](https://github.com/AlexxIT/SonoffLAN/blob/master/custom_components/sonoff/core/devices.py) UIID 126 in relay mode, channel 1 or 2 and its measured power |
| SONOFF DUALR3 Lite | `sonoff_dual_dualr3_lite` | SonoffLAN UIID 165 relay mode, no onboard metering |
| SONOFF POW Elite POWR316D / POWR320D | `sonoff_pow_elite_16a` / `sonoff_pow_elite_20a` | Manual Wi-Fi integration switch plus optional measured W or kW sensor. The LCD is illustrative and stays blank |


## Single smart plugs

Choose the **simple switch** card for these models. Existing smart plug cards and generic outlet types keep their original configuration. A model chooses the illustration. Set `entity` to the outlet itself, never the child lock, network indicator, backlight, input or automation. The moving contact underneath is a dashboard indicator. The physical light rings, shutters and LEDs do not change with the outlet state. Use `show_buttons: false` for a read-only display.

| Model and outlet face | Selector | Entity mapping |
|---|---|---|
| SONOFF S31 Lite ZB, US B | `sonoff_s31_lite_zigbee` | Zigbee2MQTT S31ZB switch, on/off reporting may lag |
| SONOFF S40ZBTPA Lite, US A | `sonoff_s40_lite_zigbee_type_a` | Manual Zigbee switch, no claim for the TPB converter |
| SONOFF S40ZBTPB Lite, US B | `sonoff_s40_lite_zigbee_type_b` | Zigbee2MQTT S40ZBTPB switch |
| SONOFF S60TPF, E/F and S60TPG, UK G | `sonoff_s60_wi_fi_type_e_f`, `sonoff_s60_wi_fi_type_g` | SonoffLAN profile 190 for TPF. TPG requires manual mapping |
| SONOFF S60ZBTPF, E/F and S60ZBTPG, UK G | `sonoff_s60_zigbee_type_e_f`, `sonoff_s60_zigbee_type_g` | Zigbee2MQTT switch and optional power |
| SONOFF S60TPG-M, UK G | `sonoff_s60tpg_m` | Matter over Wi-Fi, explicitly select the available outlet and any separately exposed meter |

Map `entity_power` only when a matching power sensor in W or kW is available. The Lite profiles do not imply an onboard meter. The card never derives watts from a rating, energy total or command. Both `view: front` and `view: side` preserve the explicit output. The illustrations show the socket face, with rear pins omitted. Verify the real plug and local electrical rating before use.

Mapping references include [Zigbee2MQTT converters](https://github.com/Koenkk/zigbee-herdsman-converters/blob/master/src/devices/sonoff.ts), [SonoffLAN](https://github.com/AlexxIT/SonoffLAN/blob/master/custom_components/sonoff/core/devices.py), [Matter](https://www.home-assistant.io/integrations/matter/).

## Regional S26R2 plug options

Choose the exact socket and radio profile. The **front** view is the default. Select **Side** to see the case depth. A drawn button, shutter, contact or indicator is part of the illustration. The card's normal toggle targets only the configured relay. The contact below the housing follows the mapped on/off state independently of every measurement.

| Device | Model and finish | Entity |
|---|---|---|
| S26R2 Wi-Fi UK, DE, FR, IT 10 A | `sonoff_s26r2tpg`, `sonoff_s26r2tpf`, `sonoff_s26r2tpe`, `sonoff_s26r2tpl` | Manually map an existing output switch. Specific Wi-Fi adapter support unverified |
| S26R2ZB Zigbee UK, DE, FR | `sonoff_s26r2zbtpg`, `sonoff_s26r2zbtpf`, `sonoff_s26r2zbtpe` | [Zigbee2MQTT S26R2ZB](https://www.zigbee2mqtt.io/devices/S26R2ZB.html) on/off where exposed |

Use the [SONOFF manuals](https://sonoff.tech/pages/user-manual) to identify the product. Only the 10 A Type L model is shown. Do not infer metering for S26R2. Leave `entity_power` empty unless a separate matching sensor is available. Alternate radio profiles, internal ring colours and child locks are never inferred. Do not map a ring light as a relay.

For these SONOFF models, power must come from a sensor with W or kW units and either a power device class or no class. Signed, zero and decimal exponent values are accepted. Missing or invalid measurements show a dash. A relay going offline does not invalidate an independently reporting external meter.

### SONOFF standalone sockets

```yaml
type: custom:appliance-simple-switch-card
model: sonoff_s26r2tpg
entity: switch.outlet
view: front
show_buttons: false
```

Front is the default. Set `view: side` for the optional angle. Select the actual regional socket and explicitly map its HA switch. Enable buttons only for the intended outlet. A switch command targets that outlet when its state is known. Artwork does not report physical LED or lid position.

A mapped power sensor needs finite W or kW and a power or absent device class. Power never determines contact state. Non-meter plugs can display explicitly mapped external power separately. Verify entities for your firmware, integration and region. Wi-Fi may require a community integration. Matter metering and Zigbee exposes depend on the adapter. Use manual mapping only where an actual entity exists.

| Model key | Product | Socket | Protocol | Power |
|---|---|---|---|---|
| sonoff_iplug_s31 | S31 | B | Wi-Fi | Mapped W/kW when exposed |
| sonoff_iplug_s31_lite | S31 Lite | B | Wi-Fi | External sensor only |
| sonoff_iplug_s40_type_a | S40TPA | A | Wi-Fi | Mapped W/kW when exposed |
| sonoff_iplug_s40_type_b | S40TPB | B | Wi-Fi | Mapped W/kW when exposed |
| sonoff_iplug_s40_lite_type_a | S40TPA Lite | A | Wi-Fi | External sensor only |
| sonoff_iplug_s40_lite_type_b | S40TPB Lite | B | Wi-Fi | External sensor only |
| sonoff_s41stpb | S41STPB | B | Matter | External sensor only |
| sonoff_s61stpb | S61STPB | B | Matter | Mapped W/kW when exposed |
| sonoff_s61szbtpb | S61SZBTPB | B | Zigbee | Mapped W/kW when exposed |
| sonoff_s61stpf | S61STPF | F | Matter | Mapped W/kW when exposed |
| sonoff_s61stpf_pm_o | S61STPF-PM-O | F | Matter | Mapped W/kW when exposed |
| sonoff_s31_lite_zigbee | S31 Lite ZB | B | Zigbee | External sensor only |
| sonoff_s40_lite_zigbee_type_a | S40ZBTPA Lite | A | Zigbee | External sensor only |
| sonoff_s40_lite_zigbee_type_b | S40ZBTPB Lite | B | Zigbee | External sensor only |
| sonoff_s60_wi_fi_type_e_f | S60TPF | F | Wi-Fi | Mapped W/kW when exposed |
| sonoff_s60_wi_fi_type_g | S60TPG | G | Wi-Fi | Mapped W/kW when exposed |
| sonoff_s60_zigbee_type_e_f | S60ZBTPF | F | Zigbee | Mapped W/kW when exposed |
| sonoff_s60_zigbee_type_g | S60ZBTPG | G | Zigbee | Mapped W/kW when exposed |
| sonoff_s60tpg_m | S60TPG-M | G | Matter over Wi-Fi | Mapped W/kW when exposed |
| sonoff_s26r2tpg | S26R2TPG | G | Wi-Fi | External sensor only |
| sonoff_s26r2tpf | S26R2TPF | F | Wi-Fi | External sensor only |
| sonoff_s26r2tpe | S26R2TPE | E | Wi-Fi | External sensor only |
| sonoff_s26r2tpl | S26R2TPL | L | Wi-Fi | External sensor only |
| sonoff_s26r2zbtpg | S26R2ZBTPG | G | Zigbee | External sensor only |
| sonoff_s26r2zbtpf | S26R2ZBTPF | F | Zigbee | External sensor only |
| sonoff_s26r2zbtpe | S26R2ZBTPE | E | Zigbee | External sensor only |

## SONOFF SwitchMan

Use one explicit `switch` entity per card. Confirm the gang in Home Assistant before enabling control. The action targets that entity only. The multi-key drawing is passive. Key events, detached inputs, and indicator settings cannot establish contact state. Power is optional and requires a separately mapped W or kW sensor.

```yaml
type: custom:appliance-simple-switch-card
model: sonoff_zbm5_80_1_gang_white
entity: switch.hall_left
```

Use the actual Zigbee2MQTT endpoint for ZBM5. For Matter or legacy Wi-Fi, check that the paired adapter exposes the desired switch. Cloud-only readings may be stale.

Front is the default. Set `view: side` for the alternate angle. Model selection only changes the presentation. Hardware support depends on the connected integration.

| Model | Selector | Sales SKU |
|---|---|---|
| [SONOFF ZBM5 80 · 1G · White](https://sonoff.tech/products/sonoff-switchman-zigbee-smart-wall-switch-zbm5-80-86-type) | `sonoff_zbm5_80_1_gang_white` | 6920075743036 |
| [SONOFF ZBM5 80 · 2G · White](https://sonoff.tech/products/sonoff-switchman-zigbee-smart-wall-switch-zbm5-80-86-type) | `sonoff_zbm5_80_2_gang_white` | 6920075743043 |
| [SONOFF ZBM5 80 · 3G · White](https://sonoff.tech/products/sonoff-switchman-zigbee-smart-wall-switch-zbm5-80-86-type) | `sonoff_zbm5_80_3_gang_white` | 6920075743050 |
| [SONOFF M5 Matter 80 · 1G · White](https://sonoff.tech/products/sonoff-switchman-smart-wall-switch-m5-matter) | `sonoff_m5_matter_1_gang_80_white` | 6920075777833 |
| [SONOFF M5 Matter 80 · 1G · Dim Gray](https://sonoff.tech/products/sonoff-switchman-smart-wall-switch-m5-matter) | `sonoff_m5_matter_1_gang_80_dim_gray` | 6920075743685 |
| [SONOFF M5 Matter 80 · 2G · White](https://sonoff.tech/products/sonoff-switchman-smart-wall-switch-m5-matter) | `sonoff_m5_matter_2_gang_80_white` | 6920075777864 |
| [SONOFF M5 Matter 80 · 2G · Dim Gray](https://sonoff.tech/products/sonoff-switchman-smart-wall-switch-m5-matter) | `sonoff_m5_matter_2_gang_80_dim_gray` | 6920075743692 |
| [SONOFF M5 Matter 80 · 3G · White](https://sonoff.tech/products/sonoff-switchman-smart-wall-switch-m5-matter) | `sonoff_m5_matter_3_gang_80_white` | 6920075777895 |
| [SONOFF M5 Matter 80 · 3G · Dim Gray](https://sonoff.tech/products/sonoff-switchman-smart-wall-switch-m5-matter) | `sonoff_m5_matter_3_gang_80_dim_gray` | 6920075743708 |
| [SONOFF ZBM5 86 · 1G · White](https://sonoff.tech/products/sonoff-switchman-zigbee-smart-wall-switch-zbm5-80-86-type) | `sonoff_zbm5_86_1_gang_white` | 6920075743067 |
| [SONOFF ZBM5 86 · 1G · Dim Gray](https://sonoff.tech/products/sonoff-switchman-zigbee-smart-wall-switch-zbm5-80-86-type) | `sonoff_zbm5_86_1_gang_dim_gray` | 6979033601505 |
| [SONOFF ZBM5 86 · 2G · White](https://sonoff.tech/products/sonoff-switchman-zigbee-smart-wall-switch-zbm5-80-86-type) | `sonoff_zbm5_86_2_gang_white` | 6920075743074 |
| [SONOFF ZBM5 86 · 2G · Dim Gray](https://sonoff.tech/products/sonoff-switchman-zigbee-smart-wall-switch-zbm5-80-86-type) | `sonoff_zbm5_86_2_gang_dim_gray` | 6979033601512 |
| [SONOFF ZBM5 86 · 3G · White](https://sonoff.tech/products/sonoff-switchman-zigbee-smart-wall-switch-zbm5-80-86-type) | `sonoff_zbm5_86_3_gang_white` | 6920075743081 |
| [SONOFF ZBM5 86 · 3G · Dim Gray](https://sonoff.tech/products/sonoff-switchman-zigbee-smart-wall-switch-zbm5-80-86-type) | `sonoff_zbm5_86_3_gang_dim_gray` | 6979033601529 |
| [SONOFF ZBM5 120 · 1G · White](https://sonoff.tech/products/sonoff-switchman-zigbee-smart-wall-switch-zbm5) | `sonoff_zbm5_120_type_1_gang_white` | 6920075742978 |
| [SONOFF ZBM5 120 · 1G · Dim Gray](https://sonoff.tech/products/sonoff-switchman-zigbee-smart-wall-switch-zbm5) | `sonoff_zbm5_120_type_1_gang_dim_gray` | 6979033601475 |
| [SONOFF ZBM5 120 · 2G · White](https://sonoff.tech/products/sonoff-switchman-zigbee-smart-wall-switch-zbm5) | `sonoff_zbm5_120_type_2_gang_white` | 6920075742985 |
| [SONOFF ZBM5 120 · 2G · Dim Gray](https://sonoff.tech/products/sonoff-switchman-zigbee-smart-wall-switch-zbm5) | `sonoff_zbm5_120_type_2_gang_dim_gray` | 6979033601482 |
| [SONOFF ZBM5 120 · 3G · White](https://sonoff.tech/products/sonoff-switchman-zigbee-smart-wall-switch-zbm5) | `sonoff_zbm5_120_type_3_gang_white` | 6920075742992 |
| [SONOFF ZBM5 120 · 3G · Dim Gray](https://sonoff.tech/products/sonoff-switchman-zigbee-smart-wall-switch-zbm5) | `sonoff_zbm5_120_type_3_gang_dim_gray` | 6979033601499 |
| [SONOFF M5 Matter 86 · 1G · White](https://sonoff.tech/products/sonoff-switchman-smart-wall-switch-m5-matter) | `sonoff_m5_matter_1_gang_86_white` | 6920075777840 |
| [SONOFF M5 Matter 86 · 1G · Dim Gray](https://sonoff.tech/products/sonoff-switchman-smart-wall-switch-m5-matter) | `sonoff_m5_matter_1_gang_86_dim_gray` | 6920075743715 |
| [SONOFF M5 Matter 120 · 1G · White](https://sonoff.tech/products/sonoff-switchman-smart-wall-switch-m5-matter) | `sonoff_m5_matter_1_gang_120_white` | 6920075777857 |
| [SONOFF M5 Matter 120 · 1G · Dim Gray](https://sonoff.tech/products/sonoff-switchman-smart-wall-switch-m5-matter) | `sonoff_m5_matter_1_gang_120_dim_gray` | 6920075743746 |
| [SONOFF M5 Matter 86 · 2G · White](https://sonoff.tech/products/sonoff-switchman-smart-wall-switch-m5-matter) | `sonoff_m5_matter_2_gang_86_white` | 6920075777871 |
| [SONOFF M5 Matter 86 · 2G · Dim Gray](https://sonoff.tech/products/sonoff-switchman-smart-wall-switch-m5-matter) | `sonoff_m5_matter_2_gang_86_dim_gray` | 6920075743722 |
| [SONOFF M5 Matter 120 · 2G · White](https://sonoff.tech/products/sonoff-switchman-smart-wall-switch-m5-matter) | `sonoff_m5_matter_2_gang_120_white` | 6920075777888 |
| [SONOFF M5 Matter 120 · 2G · Dim Gray](https://sonoff.tech/products/sonoff-switchman-smart-wall-switch-m5-matter) | `sonoff_m5_matter_2_gang_120_dim_gray` | 6920075743753 |
| [SONOFF M5 Matter 86 · 3G · White](https://sonoff.tech/products/sonoff-switchman-smart-wall-switch-m5-matter) | `sonoff_m5_matter_3_gang_86_white` | 6920075777901 |
| [SONOFF M5 Matter 86 · 3G · Dim Gray](https://sonoff.tech/products/sonoff-switchman-smart-wall-switch-m5-matter) | `sonoff_m5_matter_3_gang_86_dim_gray` | 6920075743739 |
| [SONOFF M5 Matter 120 · 3G · White](https://sonoff.tech/products/sonoff-switchman-smart-wall-switch-m5-matter) | `sonoff_m5_matter_3_gang_120_white` | 6920075777925 |
| [SONOFF M5 Matter 120 · 3G · Dim Gray](https://sonoff.tech/products/sonoff-switchman-smart-wall-switch-m5-matter) | `sonoff_m5_matter_3_gang_120_dim_gray` | 6920075743760 |
| [SONOFF M5 80 · 1G · Dim Gray](https://sonoff.tech/products/sonoff-switchman-smart-wall-switch-m5) | `sonoff_m5_1_gang_80` | 6920075777062 |
| [SONOFF M5 86 · 1G · Dim Gray](https://sonoff.tech/products/sonoff-switchman-smart-wall-switch-m5) | `sonoff_m5_1_gang_86` | 6920075777093 |
| [SONOFF M5 120 · 1G · Dim Gray](https://sonoff.tech/products/sonoff-switchman-smart-wall-switch-m5) | `sonoff_m5_1_gang_120` | 6920075777369 |
| [SONOFF M5 80 · 2G · Dim Gray](https://sonoff.tech/products/sonoff-switchman-smart-wall-switch-m5) | `sonoff_m5_2_gang_80` | 6920075777079 |
| [SONOFF M5 86 · 2G · Dim Gray](https://sonoff.tech/products/sonoff-switchman-smart-wall-switch-m5) | `sonoff_m5_2_gang_86` | 6920075777109 |
| [SONOFF M5 120 · 2G · Dim Gray](https://sonoff.tech/products/sonoff-switchman-smart-wall-switch-m5) | `sonoff_m5_2_gang_120` | 6920075777376 |
| [SONOFF M5 80 · 3G · Dim Gray](https://sonoff.tech/products/sonoff-switchman-smart-wall-switch-m5) | `sonoff_m5_3_gang_80` | 6920075777086 |
| [SONOFF M5 86 · 3G · Dim Gray](https://sonoff.tech/products/sonoff-switchman-smart-wall-switch-m5) | `sonoff_m5_3_gang_86` | 6920075777116 |
| [SONOFF M5 120 · 3G · Dim Gray](https://sonoff.tech/products/sonoff-switchman-smart-wall-switch-m5) | `sonoff_m5_3_gang_120` | 6920075777383 |


### SONOFF MINI ONE and DUO modules

Use a separate card for each exposed switch endpoint. The DUO drawing is passive. Only the card button operates the explicitly mapped channel. Detached switch events do not establish output state. Use the Matter integration or the matching Zigbee2MQTT converter where a switch is exposed. PM readings require a separate mapped W or kW sensor. Other models can display external power only. Terminal markings illustrate the housing and are unsuitable for wiring guidance.

| Selector | Model | Sales code |
|---|---|---|
| `sonoff_mini_one_16a` | [SONOFF MINI ONE 16A · Matter](https://sonoff.tech/products/sonoff-mini-one-matter-over-wifi-smart-switch-mini-1gs) | 6979033600973 |
| `sonoff_mini_one_10a` | [SONOFF MINI ONE 10A · Matter](https://sonoff.tech/products/sonoff-mini-one-matter-over-wifi-smart-switch-mini-1gs) | 6979033601390 |
| `sonoff_mini_zb1gs` | [SONOFF MINI-ZB1GS · Zigbee](https://sonoff.tech/products/sonoff-mini-one-zigbee-smart-switch-mini-zb1gs) | 6979033600980 |
| `sonoff_mini_1gsp` | [SONOFF MINI-1GSP · Matter](https://sonoff.tech/products/sonoff-mini-one-pm-matter-over-wifi-smart-switch-mini-1gsp) | 6979033600539 |
| `sonoff_mini_zb1gsp` | [SONOFF MINI-ZB1GSP · Zigbee](https://sonoff.tech/products/sonoff-mini-one-pm-zigbee-smart-switch-mini-zb1gsp) | 6979033600515 |
| `sonoff_mini_2gs` | [SONOFF MINI-2GS · Matter](https://sonoff.tech/products/sonoff-mini-duo-2-gang-matter-over-wifi-smart-switch-mini-2gs) | 6920075743623 |
| `sonoff_mini_zb2gs` | [SONOFF MINI-ZB2GS · Zigbee](https://sonoff.tech/products/sonoff-mini-duo-2-gang-zigbee-smart-switch-mini-zb2gs) | 6920075743616 |
| `sonoff_mini_zb2gs_l` | [SONOFF MINI-ZB2GS-L · Zigbee](https://sonoff.tech/products/sonoff-mini-duo-l-2-gang-zigbee-smart-switch-mini-zb2gs-l) | 6920075743463 |


### SONOFF TX touch panels

Map one verified relay output to `entity` per card in switch mode. For Gen2 check the Matter endpoint. For older models supply an actual exposed Wi-Fi relay via your adapter. Use a separate card per gang. Multi-gang drawings never switch an output. A touch gesture, indicator, curtain position or ambient lighting cannot establish relay state. The external power option requires a separate W or kW sensor. The artwork does not simulate backlight or haptic feedback.

| Selector | Face | Sales SKU |
|---|---|---|
| `sonoff_tx_t6_white_1_gang` | [SONOFF TX T6 120 · 1G · White](https://sonoff.tech/products/sonoff-tx-gen2-smart-touch-wall-switch) | 6920075743395 |
| `sonoff_tx_t6_white_2_gang` | [SONOFF TX T6 120 · 2G · White](https://sonoff.tech/products/sonoff-tx-gen2-smart-touch-wall-switch) | 6920075743401 |
| `sonoff_tx_t6_white_3_gang` | [SONOFF TX T6 120 · 3G · White](https://sonoff.tech/products/sonoff-tx-gen2-smart-touch-wall-switch) | 6920075743418 |
| `sonoff_tx_t6_black_1_gang` | [SONOFF TX T6 120 · 1G · Black](https://sonoff.tech/products/sonoff-tx-gen2-smart-touch-wall-switch) | 6979033600430 |
| `sonoff_tx_t6_black_2_gang` | [SONOFF TX T6 120 · 2G · Black](https://sonoff.tech/products/sonoff-tx-gen2-smart-touch-wall-switch) | 6979033600447 |
| `sonoff_tx_t6_black_3_gang` | [SONOFF TX T6 120 · 3G · Black](https://sonoff.tech/products/sonoff-tx-gen2-smart-touch-wall-switch) | 6979033600454 |
| `sonoff_tx_t5_120_type_1_gang` | [SONOFF TX T5 120 · 1G · White](https://sonoff.tech/products/sonoff-tx-ultimate-smart-touch-wall-switch) | 6920075740226 |
| `sonoff_tx_t5_120_type_2_gang` | [SONOFF TX T5 120 · 2G · White](https://sonoff.tech/products/sonoff-tx-ultimate-smart-touch-wall-switch) | 6920075740240 |
| `sonoff_tx_t5_120_type_3_gang` | [SONOFF TX T5 120 · 3G · White](https://sonoff.tech/products/sonoff-tx-ultimate-smart-touch-wall-switch) | 6920075740264 |
| `sonoff_tx_t5_120_type_4_gang` | [SONOFF TX T5 120 · 4G · White](https://sonoff.tech/products/sonoff-tx-ultimate-smart-touch-wall-switch) | 6920075740288 |
| `sonoff_tx_t5_86_eu_type_1_gang` | [SONOFF TX T5 86/EU · 1G · White](https://sonoff.tech/products/sonoff-tx-ultimate-smart-touch-wall-switch) | 6920075740219 |
| `sonoff_tx_t5_86_eu_type_2_gang` | [SONOFF TX T5 86/EU · 2G · White](https://sonoff.tech/products/sonoff-tx-ultimate-smart-touch-wall-switch) | 6920075740233 |
| `sonoff_tx_t5_86_eu_type_3_gang` | [SONOFF TX T5 86/EU · 3G · White](https://sonoff.tech/products/sonoff-tx-ultimate-smart-touch-wall-switch) | 6920075740257 |
| `sonoff_tx_t5_86_eu_type_4_gang` | [SONOFF TX T5 86/EU · 4G · White](https://sonoff.tech/products/sonoff-tx-ultimate-smart-touch-wall-switch) | 6920075740271 |
| `sonoff_tx_eu_t2_1_gang_ultra_white` | [SONOFF TX T2 EU · 1G · Ultra White](https://sonoff.tech/products/sonoff-tx-series-wifi-wall-switches-uk-eu-us) | 6920075742008 |
| `sonoff_tx_eu_t2_2_gang_ultra_white` | [SONOFF TX T2 EU · 2G · Ultra White](https://sonoff.tech/products/sonoff-tx-series-wifi-wall-switches-uk-eu-us) | 6920075742015 |
| `sonoff_tx_eu_t2_3_gang_ultra_white` | [SONOFF TX T2 EU · 3G · Ultra White](https://sonoff.tech/products/sonoff-tx-series-wifi-wall-switches-uk-eu-us) | 6920075742022 |
| `sonoff_tx_eu_t3_1_gang_black` | [SONOFF TX T3 EU · 1G · Black](https://sonoff.tech/products/sonoff-tx-series-wifi-wall-switches-uk-eu-us) | 6920075726510 |
| `sonoff_tx_eu_t3_2_gang_black` | [SONOFF TX T3 EU · 2G · Black](https://sonoff.tech/products/sonoff-tx-series-wifi-wall-switches-uk-eu-us) | 6920075727616 |
| `sonoff_tx_eu_t3_3_gang_black` | [SONOFF TX T3 EU · 3G · Black](https://sonoff.tech/products/sonoff-tx-series-wifi-wall-switches-uk-eu-us) | 6920075727319 |


### SONOFF Orb wall kits, MINI Dry and Pro DUO PM

Use one card per explicitly mapped output. The pictured shell is passive. Only the separate button controls the mapped switch. Set `show_buttons: false` to display status only. A dry relay state does not establish access, door position, physical contact continuity or motor state. Never use an input, button event or indicator as the relay entity.

For PRO-2GSP, pair each switch with the W or kW sensor for the same channel. Verify the pairing in the integration. The card cannot identify an incorrectly paired sensor. It never sums phases or infers contact state from watts. Only use actually exposed Matter, Zigbee or configured Modbus entities. Other profiles accept an external power sensor only.

```yaml
type: custom:appliance-simple-switch-card
model: sonoff_pro_2gsp
entity: switch.pro_channel_2
entity_power: sensor.pro_channel_2_power
show_buttons: false
```

| Model | Selector | Sales SKU |
|---|---|---|
| [SONOFF Orb-ZBW1 · Zigbee](https://sonoff.tech/products/sonoff-orb-zbw1-zigbee-smart-wall-switch-zbminir2-e) | `sonoff_zbminir2_e` | 6920075743289 |
| [SONOFF Orb-MW1 · Matter](https://sonoff.tech/products/sonoff-matter-over-wifi-smart-wall-switch-orb-mw1) | `sonoff_minir4m_e` | 6920075743302 |
| [SONOFF Orb-ZBW1L · Zigbee](https://sonoff.tech/products/sonoff-zigbee-smart-wall-switch-no-neutral-required-orb-zbw1l) | `sonoff_zbminil2_e` | 6920075743296 |
| [SONOFF Orb-ZBW2L · Zigbee](https://sonoff.tech/products/sonoff-orb-zbw2l-zigbee-double-smart-wall-switch-mini-zb2gs-l-e) | `sonoff_mini_zb2gs_l_e` | 6979033600102 |
| [SONOFF Orb-ZBW2 · Zigbee](https://sonoff.tech/products/sonoff-orb-zbw2-zigbee-double-smart-wall-switch-mini-zb2gs-e) | `sonoff_mini_zb2gs_e` | 6979033600096 |
| [SONOFF Orb-MW2 · Matter](https://sonoff.tech/products/sonoff-orb-mw2-matter-over-wifi-double-smart-wall-switch-mini-2gs-e) | `sonoff_mini_2gs_e` | 6979033600089 |
| [SONOFF MINI-ZBD · Zigbee](https://sonoff.tech/products/sonoff-mini-dry-zigbee-dry-contact-smart-switch-mini-zbd) | `sonoff_mini_zbd` | 6979033600713 |
| [SONOFF MINI-D · Matter](https://sonoff.tech/products/sonoff-mini-dry-wi-fi-smart-switch-mini-d) | `sonoff_mini_d` | 6920075742923 |
| [SONOFF PRO-2GSP · Matter](https://sonoff.tech/products/sonoff-pro-duo-pm-matter-over-wi-fi-2-gang-power-meter-switch-pro-2gsp) | `sonoff_pro_2gsp` | 6979033601017 |

### SONOFF wall outlets, inline switches and scene inputs

Use an explicitly selected `switch.*` output. The artwork is passive. Set `show_buttons: false` for a read-only card. The contact marker follows the reported output only. Select `view: side` for an oblique view or omit it for a front view.

| Model | Selector | Endpoint |
|---|---|---|
| WS01TPF-E / WS01TPE-E | `sonoff_orb_socket_type_f` / `sonoff_orb_socket_type_e` | Matter over Wi-Fi, Type F earth clips or Type E pin |
| BASIC-1GSP / BASIC-ZB1GSP | `sonoff_basic_1gsp` / `sonoff_basic_zb1gsp` | DIN, Matter over Wi-Fi or Zigbee respectively |
| BASIC-1GS | `sonoff_basic_1gs` | Matter over Wi-Fi, external power only |
| ZBMicro | `sonoff_zbmicro` | Zigbee USB output, external power only |

Optionally bind `entity_power` to the same circuit's reported W or kW sensor. A Matter or Zigbee implementation may omit metering. Neither radio power nor repeater status measures consumption. Multipacks use the individual selector.

For SNZB-01P (`sonoff_snzb_01p`) and Orb SNZB-01M (`sonoff_snzb_01m`), map a Home Assistant event entity explicitly. The only readout is the last action with its reported timestamp. There are no switch commands. Zigbee2MQTT may expose device triggers only. This view requires an event entity with a timestamp and exact `event_type`. SNZB-01P accepts single, double and long. SNZB-01M accepts those plus triple, suffixed with `_button_1` through `_button_4`. Unknown types and unavailable entities clear prior action details.

```yaml
type: custom:appliance-simple-switch-card
model: sonoff_snzb_01m
entity: event.scene
```

### SONOFF single output mappings

Select a single maintained `switch.*` entity explicitly. The contact marker and the optional toggle refer only to that entity. The face is passive. Repeat the card for each additional independent output. Do not point the card at a detached input, a cover motor, an interlock group or a momentary trigger. Disable the toggle with `show_buttons: false` where the configuration is uncertain. Default front elevation, optional `view: side`.

| Selector | Hardware | Limits |
|---|---|---|
| `sonoff_minir2` | MINIR2 | Output only. No input-state assumption |
| `sonoff_4ch_4chr3`, `sonoff_4ch_4chpror3` | 4CHR3, 4CHPROR3 | One mapped channel per card. No mode or aggregate command |
| `sonoff_nspanel_86_dim_gray`, `sonoff_nspanel_86_white`, `sonoff_nspanel_120_dim_gray`, `sonoff_nspanel_120_white` | Original NSPanel | One mapped relay. No display content, scene state, proximity or humidity inferred |
| `sonoff_th_elite_16a`, `sonoff_th_elite_20a` | THR316D, THR320D | Optional measured probe values. No automatic setting, target or dry-contact indication |
| `sonoff_th_origin_16a`, `sonoff_th_origin_20a` | THR316, THR320 | Explicit mapping only. Verify the adapter exposes each sensor |
| `sonoff_powr3`, `sonoff_pow_origin` | POWR3, POW Origin | Map a current W or kW reading only if reported independently |

[SonoffLAN specifications](https://github.com/AlexxIT/SonoffLAN/blob/master/custom_components/sonoff/core/devices.py) describe the original NSPanel switches and TH Elite probe readings. A model choice does not establish firmware support. Check [local support](https://github.com/AlexxIT/SonoffLAN/blob/master/DEVICES.md) on the actual hardware. Do not rely on cloud power updates. Other switch models can show a separate external power sensor.

```yaml
type: custom:appliance-simple-switch-card
model: sonoff_th_elite_16a
entity: switch.greenhouse
entity_temperature: sensor.greenhouse_probe
entity_humidity: sensor.greenhouse_humidity
show_buttons: false
```

The temperature input accepts °C and °F. Humidity accepts 0 to 100 percent with unit %. The readout does not drive the switch.

### SONOFF mappings

NSKnob SNWF-01D uses one explicitly selected MQTT relay. The blank dial does not reproduce the panel UI. SPM-4Relay requires SPM-Main and a matching output entity. Map only the same channel’s measured W or kW. Use one card per output. No automatic gang commands.

iFan04-H (220–240 V) and iFan04-L (100–130 V) share a 116 × 55 × 26 mm controller design. Map entity to the actual fan and entity_light to its paired light. Read-only indicators show independent states. Percentage is reported fan level, never RPM. SonoffLAN lists iFan04 under UIID 34 with fan_light firmware. Verify both entities in your own installation. No assumptions about iFan03 or eWeLink Cloud.

[SONOFF MINIR4M relay output](../sonoff-minir4m.gif) — simulated Home Assistant states, including loss of data and recovery.

[SONOFF iFan04-L fan and light outputs](../sonoff-ifan04-l.gif) — simulated Home Assistant states, including loss of data and recovery.
