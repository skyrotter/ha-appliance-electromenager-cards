# SONOFF compatible range

> Scope note: this source ledger describes the original complete manufacturer PR. Only the simple-switch card and its associated views are consolidated here. Evidence for other categories remains pinned to the original donor PR source and must be transferred by its own category.

These **221 selectable profiles** cover the models and finishes listed below. Choose the matching card and map the entities exposed by your Home Assistant integration. The drawing alone cannot establish available controls, power metering or connectivity. For example, use the fan and light entities separately for iFan04 and only the bridge’s own RSSI sensor for ZBBridge-P.

## Card guides

| Card | Profiles | Runtime demo |
|---|---:|---|
| [Switches, plugs, relays and controllers](simple-switch.md) | 139 | [MINIR4M](../sonoff-minir4m.gif), [iFan04-L](../sonoff-ifan04-l.gif) |
| [Electric meters](electric-meter.md) | 4 | [POWCT](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/9d6b3c7dfdd44cef079c22e00fbee525265a5dec/docs/sonoff-pow-ring.gif) |
| [Door contacts](door-sensor.md) | 4 | [SNZB-04P](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/9d6b3c7dfdd44cef079c22e00fbee525265a5dec/docs/sonoff-snzb-04p.gif) |
| [Motion and presence](motion-sensor.md) | 6 | — |
| [Environmental monitors](air-quality.md) | 10 | [SNZB-02D](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/9d6b3c7dfdd44cef079c22e00fbee525265a5dec/docs/snzb-02d.gif) |
| [BBQ probes](bbq-thermometer.md) | 1 | — |
| [Cameras](camera.md) | 5 | — |
| [Irrigation](irrigation.md) | 8 | — |
| [Shutters](shutters.md) | 4 | — |
| [Room climate](room-climate.md) | 1 | — |
| [Sirens](siren.md) | 1 | — |
| [Wall panels](wall-tablet.md) | 6 | — |
| [Zigbee coordinators and bridges](zigbee-coordinator.md) | 8 | — |
| [Bulbs and dimmers](lights.md) | 8 | — |
| [Colour bulbs](lights.md) | 3 | [B05-B-A60](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/9d6b3c7dfdd44cef079c22e00fbee525265a5dec/docs/sonoff-b05-b-a60.gif) |
| [Filament bulbs](lights.md) | 3 | — |
| [LED strips](led-strip.md) | 10 | — |

See [SONOFF lighting and colour reporting](sonoff-lighting.md) for supported modes. The demos show simulated Home Assistant updates. A single RGB reading cannot reproduce a strip’s individual pixels.

Existing guides for [leak detectors](leak-detector.md), [smart taps](smart-tap.md) and [radiator valves](trv.md) remain separate from these 221 profiles.

<details>
<summary>Exact selector IDs by card</summary>

Use `model` except for room climate, which uses `variant`.

**Switches, plugs, relays and controllers** (n=139)

`sonoff_4ch_4chpror3`, `sonoff_4ch_4chr3`, `sonoff_basic_1gs`, `sonoff_basic_1gsp`, `sonoff_basic_zb1gsp`, `sonoff_basicr4`, `sonoff_dual_dualr3`, `sonoff_dual_dualr3_lite`, `sonoff_ifan04_h`, `sonoff_ifan04_l`, `sonoff_iplug_s31`, `sonoff_iplug_s31_lite`, `sonoff_iplug_s40_lite_type_a`, `sonoff_iplug_s40_lite_type_b`, `sonoff_iplug_s40_type_a`, `sonoff_iplug_s40_type_b`, `sonoff_m5_1_gang_120`, `sonoff_m5_1_gang_80`, `sonoff_m5_1_gang_86`, `sonoff_m5_2_gang_120`, `sonoff_m5_2_gang_80`, `sonoff_m5_2_gang_86`, `sonoff_m5_3_gang_120`, `sonoff_m5_3_gang_80`, `sonoff_m5_3_gang_86`, `sonoff_m5_matter_1_gang_120_dim_gray`, `sonoff_m5_matter_1_gang_120_white`, `sonoff_m5_matter_1_gang_80_dim_gray`, `sonoff_m5_matter_1_gang_80_white`, `sonoff_m5_matter_1_gang_86_dim_gray`, `sonoff_m5_matter_1_gang_86_white`, `sonoff_m5_matter_2_gang_120_dim_gray`, `sonoff_m5_matter_2_gang_120_white`, `sonoff_m5_matter_2_gang_80_dim_gray`, `sonoff_m5_matter_2_gang_80_white`, `sonoff_m5_matter_2_gang_86_dim_gray`, `sonoff_m5_matter_2_gang_86_white`, `sonoff_m5_matter_3_gang_120_dim_gray`, `sonoff_m5_matter_3_gang_120_white`, `sonoff_m5_matter_3_gang_80_dim_gray`, `sonoff_m5_matter_3_gang_80_white`, `sonoff_m5_matter_3_gang_86_dim_gray`, `sonoff_m5_matter_3_gang_86_white`, `sonoff_mini_1gsp`, `sonoff_mini_2gs`, `sonoff_mini_2gs_e`, `sonoff_mini_d`, `sonoff_mini_one_10a`, `sonoff_mini_one_16a`, `sonoff_mini_zb1gs`, `sonoff_mini_zb1gsp`, `sonoff_mini_zb2gs`, `sonoff_mini_zb2gs_e`, `sonoff_mini_zb2gs_l`, `sonoff_mini_zb2gs_l_e`, `sonoff_mini_zbd`, `sonoff_minir2`, `sonoff_minir4`, `sonoff_minir4m`, `sonoff_minir4m_e`, `sonoff_nspanel_120_dim_gray`, `sonoff_nspanel_120_white`, `sonoff_nspanel_86_dim_gray`, `sonoff_nspanel_86_white`, `sonoff_orb_socket_type_e`, `sonoff_orb_socket_type_f`, `sonoff_pow_elite_16a`, `sonoff_pow_elite_20a`, `sonoff_pow_origin`, `sonoff_powr3`, `sonoff_pro_2gsp`, `sonoff_s26r2tpe`, `sonoff_s26r2tpf`, `sonoff_s26r2tpg`, `sonoff_s26r2tpl`, `sonoff_s26r2zbtpe`, `sonoff_s26r2zbtpf`, `sonoff_s26r2zbtpg`, `sonoff_s31_lite_zigbee`, `sonoff_s40_lite_zigbee_type_a`, `sonoff_s40_lite_zigbee_type_b`, `sonoff_s41stpb`, `sonoff_s60_wi_fi_type_e_f`, `sonoff_s60_wi_fi_type_g`, `sonoff_s60_zigbee_type_e_f`, `sonoff_s60_zigbee_type_g`, `sonoff_s60tpg_m`, `sonoff_s61stpb`, `sonoff_s61stpf`, `sonoff_s61stpf_pm_o`, `sonoff_s61szbtpb`, `sonoff_snwf_01d`, `sonoff_snzb_01m`, `sonoff_snzb_01p`, `sonoff_spm_4_relay`, `sonoff_th_elite_16a`, `sonoff_th_elite_20a`, `sonoff_th_origin_16a`, `sonoff_th_origin_20a`, `sonoff_tx_eu_t2_1_gang_ultra_white`, `sonoff_tx_eu_t2_2_gang_ultra_white`, `sonoff_tx_eu_t2_3_gang_ultra_white`, `sonoff_tx_eu_t3_1_gang_black`, `sonoff_tx_eu_t3_2_gang_black`, `sonoff_tx_eu_t3_3_gang_black`, `sonoff_tx_t5_120_type_1_gang`, `sonoff_tx_t5_120_type_2_gang`, `sonoff_tx_t5_120_type_3_gang`, `sonoff_tx_t5_120_type_4_gang`, `sonoff_tx_t5_86_eu_type_1_gang`, `sonoff_tx_t5_86_eu_type_2_gang`, `sonoff_tx_t5_86_eu_type_3_gang`, `sonoff_tx_t5_86_eu_type_4_gang`, `sonoff_tx_t6_black_1_gang`, `sonoff_tx_t6_black_2_gang`, `sonoff_tx_t6_black_3_gang`, `sonoff_tx_t6_white_1_gang`, `sonoff_tx_t6_white_2_gang`, `sonoff_tx_t6_white_3_gang`, `sonoff_zbm5_120_type_1_gang_dim_gray`, `sonoff_zbm5_120_type_1_gang_white`, `sonoff_zbm5_120_type_2_gang_dim_gray`, `sonoff_zbm5_120_type_2_gang_white`, `sonoff_zbm5_120_type_3_gang_dim_gray`, `sonoff_zbm5_120_type_3_gang_white`, `sonoff_zbm5_80_1_gang_white`, `sonoff_zbm5_80_2_gang_white`, `sonoff_zbm5_80_3_gang_white`, `sonoff_zbm5_86_1_gang_dim_gray`, `sonoff_zbm5_86_1_gang_white`, `sonoff_zbm5_86_2_gang_dim_gray`, `sonoff_zbm5_86_2_gang_white`, `sonoff_zbm5_86_3_gang_dim_gray`, `sonoff_zbm5_86_3_gang_white`, `sonoff_zbmicro`, `sonoff_zbminil2`, `sonoff_zbminil2_e`, `sonoff_zbminir2`, `sonoff_zbminir2_e`

**Electric meters** (n=4)

`sonoff_mini_1gp`, `sonoff_mini_zb1gp`, `sonoff_pow_ring`, `sonoff_pro_3pct120`

**Door contacts** (n=4)

`sonoff_dw2_wi_fi`, `sonoff_snzb_04p`, `sonoff_snzb_04pr2`, `sonoff_snzt_04p`

**Motion and presence** (n=6)

`sonoff_snwf_06p24`, `sonoff_snzb_03p`, `sonoff_snzb_03pr2`, `sonoff_snzb_06p`, `sonoff_snzb_06p24`, `sonoff_snzt_03p`

**Environmental monitors** (n=10)

`sawf_07p`, `sawf_08p`, `snzb_02b`, `snzb_02d`, `snzb_02dr2`, `snzb_02ld`, `snzb_02m`, `snzb_02p`, `snzb_02ul`, `snzb_02wd`

**BBQ probes** (n=1)

`sonoff_bmt01`

**Cameras** (n=5)

`sonoff_6920075743173`, `sonoff_6920075743357`, `sonoff_6979033600355`, `sonoff_6979033600799`, `sonoff_cam_s2`

**Irrigation** (n=8)

`sonoff_swv_bsp`, `sonoff_swv_nh`, `sonoff_swv_zf2e`, `sonoff_swv_zf2u`, `sonoff_swv_zfe`, `sonoff_swv_zfu`, `sonoff_swv_zne`, `sonoff_swv_znu`

**Shutters** (n=4)

`sonoff_6920075743180`, `sonoff_6920075743333`, `sonoff_6920075743432`, `sonoff_6920075743449`

**Room climate** (n=1)

`sonoff_tp_wgzba`

**Sirens** (n=1)

`sonoff_6979033600829`

**Wall panels** (n=6)

`sonoff_nspanel_pro_120_dim_gray`, `sonoff_nspanel_pro_120_white`, `sonoff_nspanel_pro_86_dim_gray`, `sonoff_nspanel_pro_86_white`, `sonoff_nspanel_pro_gen2_86_dim_gray`, `sonoff_nspanel_pro_gen2_86_white`

**Zigbee coordinators and bridges** (n=8)

`sonoff_dongle_lmg21`, `sonoff_dongle_m`, `sonoff_dongle_mp10`, `sonoff_dongle_pmg24`, `sonoff_dongle_pp10`, `sonoff_zbbridge_p`, `sonoff_zbdongle_e`, `sonoff_zbdongle_p`

**Bulbs and dimmers** (n=8)

`sonoff_b02_b_a60`, `sonoff_b02_bl_a19`, `sonoff_b02_bl_a60`, `sonoff_d1`, `sonoff_mini_dim`, `sonoff_mini_dim_e`, `sonoff_mini_zbdim`, `sonoff_mini_zbdim_e`

**Colour bulbs** (n=3)

`sonoff_b05_b_a60`, `sonoff_b05_bl_a19`, `sonoff_b05_bl_a60`

**Filament bulbs** (n=3)

`sonoff_b02_f_a19`, `sonoff_b02_f_a60`, `sonoff_b02_f_st64`

**LED strips** (n=10)

`sonoff_l1_2m`, `sonoff_l1_5m`, `sonoff_l1_lite_5m_eu`, `sonoff_l1_lite_5m_us`, `sonoff_l2_2m`, `sonoff_l2_5m`, `sonoff_l2_lite_5m_eu`, `sonoff_l2_lite_5m_us`, `sonoff_l3_5m`, `sonoff_l3_5m_p`

</details>

## Catalogue scope

The [SONOFF catalogue](https://sonoff.tech/) sample covered 319 sales variant IDs across the UK, US and global storefronts. Multiple offers may share a profile, and some profiles represent older products.

| Disposition | Sales IDs |
|---|---:|
| Direct profile matches | 226 |
| Package aliases | 13 |
| Adapter aliases | 2 |
| Accessories without a standalone endpoint | 51 |
| Event-only records without a verified standalone mapping | 7 |
| Existing card references | 6 |
| Hosts awaiting evidence of their own state | 5 |
| Host-only records | 3 |
| Preorders at review time | 2 |
| Z-Wave controllers outside this scope | 2 |
| Hosts exposing only an LED setting | 2 |

Of these offers, **241** map to profiles, including the 15 aliases. The other 78 are accounted for separately above.

The historical [Zigbee2MQTT device list](https://www.zigbee2mqtt.io/supported-devices/) yielded 45 linked and 18 unresolved observations. The [SonoffLAN device table](https://github.com/AlexxIT/SonoffLAN/blob/master/DEVICES.md) yielded 34 linked and 46 unresolved observations, including a duplicate L1 record. Some records identify only a firmware family, a router role or an event. Others lack evidence of the exact physical revision. The original B1 bulb is excluded because its artwork could not be verified against a primary image. These counts do not establish worldwide coverage.

## Browser verification

The [browser tests](../tests.html) used simulated Home Assistant states. All 221 profiles rendered front-on in normal and compact layouts and recovered after missing data. SONOFF contact and motion profiles distinguish `unknown` from `unavailable` in all 20 locales. Fresh contacts and contacts left open for six minutes were checked separately.

| Run | Passing checks |
|---|---:|
| Baseline across 69 partitions | 9,113 |
| Focused, normal motion | 27,105 |
| Focused, reduced motion | 27,153 |
| Twelve-minute-old fixtures with explicit contact ages | 27,155 |

These runs overlap. Startup, editor form and stale-helper checks also passed. No physical hardware was tested. Check your model and firmware against the [manufacturer manuals](https://sonoff.tech/pages/user-manual) and the integration’s entity list.
