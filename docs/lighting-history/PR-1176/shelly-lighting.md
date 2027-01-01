# Shelly lighting: exact scope (source candidate — HOLD)

Verified source baseline: upstream 3b1235117ae627e325bb3d37d8353a315493ec5d. Exact new model choices only; generic and existing vendor models unchanged. This is **not** an exhaustive historical manufacturer release. Each illustration is a mandatory straight-on front; manual image overrides remain. No hardware or live HA changes were made.

Integration contract: [HA Shelly integration](https://www.home-assistant.io/integrations/shelly/), [2026.12.4 integration source](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/shelly/light.py), [Gen 1 API](https://shelly-api-docs.shelly.cloud/gen1/), [Gen 2+ RPC](https://shelly-api-docs.shelly.cloud/gen2/). Physical dimmer, light or RGB controller must expose an actual HA light entity to control brightness/colour. Explicit manual switch/input_boolean can represent on/off only; neither power nor stale light attribute substitutes for a valid available state. Unavailable/unknown stops controls and emission. RGB is constrained by selected hardware and actual color_mode, supported_color_modes and validated current rgb_color. CCT is actual reported Kelvin/mired for CCT mode (2700–6500K for Duo/Gen3). Vintage forms are manufactured fixed 2700K; never offer CCT or RGB. No invented physical feedback LEDs, channels, power or effect telemetry. Pro/dual-channel/DALI shows the selected HA light output only, not relay states, fixture identity, DALI addresses, or controls for other channels. A colour controller's output annotation is not a physical LED or perceived colour in a remotely connected fixture. Z-Wave is separate integration; not conflated.

## Models and physical references

| Card | Exact key | Identity / finish | OEM |
|---|---|---|---|
| filament-bulb | shelly_vintage_a60 | A60 60x117 clear glass, silver E27, upright filament rods | [store](https://www.shelly.com/products/shelly-vintage-a60), [KB](https://kb.shelly.cloud/knowledge-base/shelly-vintage) |
| filament-bulb | shelly_vintage_st64 | ST64 64x160 clear tall glass, silver E27 | [store](https://www.shelly.com/products/shelly-vintage-st64) |
| filament-bulb | shelly_vintage_g125 | G125 125x155 amber globe, gold E27, spiral coil | [store](https://www.shelly.com/products/shelly-vintage-g125) |
| light-bulb | shelly_duo_e27 | Gen1 Duo E27 60x122, white frosted, CCT | [KB](https://kb.shelly.cloud/knowledge-base/shelly-duo-duo-gu10) |
| color-bulb | shelly_duo_rgbw | Gen1 Duo RGBW/E27, white mode 4000K fixed | [KB](https://kb.shelly.cloud/knowledge-base/shelly-bulb-duo-rgbw) |
| light-bulb | shelly_duo_gen3 | S3BL-D010009AEU, 60x110 white E27 CCT | [KB](https://kb.shelly.cloud/knowledge-base/shelly-duo-bulb-e27-gen3) |
| color-bulb | shelly_multicolor_gen3 | S3BL-C010007AEU, 60x110 white E27 RGB/CCT | [KB](https://kb.shelly.cloud/knowledge-base/shelly-multicolor-bulb-e27-gen3) |
| light-bulb | shelly_dimmer2 | Green/blue 42x36x14 | [KB](https://kb.shelly.cloud/knowledge-base/shelly-dimmer-2) |
| light-bulb | shelly_plus_0_10v | SNDM-00100WW, white/blue 42x37x17 | [KB](https://kb.shelly.cloud/knowledge-base/shelly-plus-0-10v-dimmer) |
| light-bulb | shelly_plus_wall_dimmer | SNDM-0013US white US wall plate | [KB](https://kb.shelly.cloud/knowledge-base/shelly-plus-wall-dimmer) |
| light-bulb | shelly_dimmer_gen3 | S3DM-0A101WWL green/black | [KB](https://kb.shelly.cloud/knowledge-base/shelly-dimmer-gen3) |
| light-bulb | shelly_dimmer_010_gen3 | S3DM-0010WW blue/black | [KB](https://kb.shelly.cloud/knowledge-base/shelly-dimmer-0-1-10v-pm-gen3) |
| light-bulb | shelly_dali_dimmer_gen3 | S3DM-0A1WW green/black | [KB](https://kb.shelly.cloud/knowledge-base/shelly-dali-dimmer-gen3-1) |
| light-bulb | shelly_dimmer_gen4 | S4DM-0A101WWL green/black | [KB](https://kb.shelly.cloud/knowledge-base/shelly-dimmer-gen4) |
| light-bulb | shelly_dimmer_gen4_us | S4DM-0A102US green/black, distinct US label | [KB](https://kb.shelly.cloud/knowledge-base/shelly-dimmer-gen4-us) |
| light-bulb | shelly_dimmer_010_gen4 | S4DM-0010WW purple/black | [KB](https://kb.shelly.cloud/knowledge-base/shelly-dimmer-0-1-10v-pm-gen4) |
| light-bulb | shelly_pro_dimmer_1pm | SPDM-001PE01EU, green 19x94 front DIN | [KB](https://kb.shelly.cloud/knowledge-base/shelly-pro-dimmer-1pm) |
| light-bulb | shelly_pro_dimmer_2pm | SPDM-002PE01EU, distinct green front label | [KB](https://kb.shelly.cloud/knowledge-base/shelly-pro-dimmer-2pm) |
| light-bulb | shelly_pro_dimmer_010 | SPCC-001PE10EU blue 19x94 front DIN | [KB](https://kb.shelly.cloud/knowledge-base/shelly-pro-dimmer-0-1-10v-pm) |
| color-bulb | shelly_rgbw2 | yellow/blue 43x38x14 RGBW2 enclosure; RGB or selected white light profile | [KB](https://kb.shelly.cloud/knowledge-base/shelly-rgbw2) |
| color-bulb | shelly_plus_rgbw_pm | SNDC-0D4P10WW yellow/green RGBW controller | [KB](https://kb.shelly.cloud/knowledge-base/shelly-plus-rgbw-pm) |
| color-bulb | shelly_pro_rgbww_pm | SPDC-0D5PE16EU yellow DIN, selected RGB/CCT/white profile only | [KB](https://kb.shelly.cloud/knowledge-base/shelly-pro-rgbww-pm) |

Nolu reference [official Nolu range](https://www.shelly.com/pages/shelly-nolu). Native RpcShellyLedStrip returns an RGB foreground only when current effect supports it, and rejects unrelated colour writes; background is a separately exposed entity where supported. No per-pixel/segment/live installation data; uniform actual foreground, neutral annotation when unavailable, no fabricated gradients or effects. Effects only cycle the actual reported effect_list. The layout is an illustrative arrangement, not a mapping of real installation.

| LED strip key | Exact identity | Physical kit | OEM |
|---|---|---|---|
| shelly_nolu_neonix | S4IC-0A1PWWMIC | 5m slender flexible neon ribbon | [KB](https://kb.shelly.cloud/knowledge-base/shelly-nolu-neonix-gen4) |
| shelly_nolu_ropix | S4IC-0A1PWW | 5m thicker rope | [KB](https://kb.shelly.cloud/knowledge-base/shelly-nolu-ropix-gen4) |
| shelly_nolu_floor | S4NL-0A12EUF | thin 1365mm floor tube, black circular base | [KB](https://kb.shelly.cloud/knowledge-base/shelly-nolu-floor-gen4) |
| shelly_nolu_trigon | S4NL-0A11EUT | 6 triangular panels, 17.6cm | [KB](https://kb.shelly.cloud/knowledge-base/shelly-nolu-trigon-gen4) |
| shelly_nolu_hexo | S4NL-0A11EUH | 9 hex panels, 7.5cm | [KB](https://kb.shelly.cloud/knowledge-base/shelly-nolu-hexo-gen4) |
| shelly_nolu_mosaic | S4NL-0A11EUM | 10 small hex, 5.5cm | [KB](https://kb.shelly.cloud/knowledge-base/shelly-nolu-mosaic-gen4) |
| shelly_nolu_bars | S4NL-0A11EUB | 9 light bars 300x45x22mm | [KB](https://kb.shelly.cloud/knowledge-base/shelly-nolu-bars-gen4) |

## Held scope and aliases

- Duo GU10 white, Duo RGBW GU10: native/marketing family evidence exists, exact separate physical photo and RGBW identity not established in the checked source. Do not treat E27 as GU10. Legacy SHBLB-1/SHCB-1 and Dimmer 1: historical HA/API support does not establish exact separate chassis vs currently evidenced legacy replacements. Hold for source verification.
- Wave Dimmer / Wave Pro Dimmer 1PM/2PM and regional LR/ANZ: separate Z-Wave JS support requires exact model/finish/command classes and primary housing evidence; OEM KB returned no product image in this evidence run. Hold, no duplication with native Wi-Fi relays.
- Packs and Nolu kit arrangement variations are not additional chassis finishes. Alternate outlets, relays, generic light-mode simple switches, sensors and covers are outside this lighting-only patch and handled by manufacturer's separate audit.
- Browser normal/compact/reduced motion, actual distributable visual review, GIFs and full baseline are **not run** here. Prepared exact focused harness; integrate the independent Sonoff and Shelly lighting changes at shared insertion points without dropping either model range. Full manufacturer closure requires the held evidence and all other category candidates.

## Historical evidence follow-up (supersedes only the GU10/SHBLB-1 hold above)

| Exact selector | Product evidence | Geometry/capability |
|---|---|---|
| shelly_duo_gu10 | [OEM discontinued sales SKU 3800235262290](https://www.shelly.com/products/shelly-duo-gu10-white), [OEM knowledge base](https://kb.shelly.cloud/knowledge-base/shelly-duo-duo-gu10) | White 50 × 73 mm spotlight, 2700–6500 K, no RGB |
| shelly_duo_rgbw_gu10 | [OEM discontinued sales SKU 3800235262313](https://www.shelly.com/products/shelly-duo-rgbw-gu10), [OEM knowledge base](https://kb.shelly.cloud/knowledge-base/shelly-bulb-duo-rgbw) | White 50 × 73 mm spotlight; RGB and actual reported CCT only if exposed |
| shelly_bulb_gen1 | [OEM exact original SHBLB-1 and photograph](https://shelly-api-docs.shelly.cloud/gen1/#shelly-bulb) | Distinct ribbed gray body, frosted dome, E27; photograph-informed proportions rather than measured dimensions; RGB/CCT only if represented by current light entity |

GU10 artwork includes the straight-on circular aperture plus orthographic cap elevation showing the two bayonet pins. Off/unknown/unavailable remain neutral/still. No invented effect or measured power. RGBW GU10 marketing describes a natural-white 4000 K mode; the Gen1 API describes white temperature control 3000–6500 K. Render actual CCT only when the entity reports both color_temp support and current mode/valid value; other RGB/white states follow reported modes. Original E27 selector behavior unchanged. New old-generation RGB bulbs constrain preset lower temperature to 3000 K.

Native HA proof: [pinned HA adapter](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/shelly/light.py), [pinned aioshelly exact model constants](https://github.com/home-assistant-libs/aioshelly/blob/14.8.1/aioshelly/const.py) and [OEM Gen1 API](https://shelly-api-docs.shelly.cloud/gen1/). SHBDUO-1 and SHCB-1 each have E27 submodel 1 and GU10 submodel 2, not independent third chassis; bare model code is ambiguous and intentionally not mapped. SHCB-1 submodel 1 is existing Duo RGBW E27. Original SHBLB-1 is distinct. No claim of physical-device or firmware-version testing.

Dimmer 1 remains held as distinct art: SHDM-1 is supported by the pinned adapter but OEM Gen1 guide groups Dimmer 1/2 under one photograph and does not establish separate physical label/chassis. Existing Dimmer 2 retained, no unsupported alias. LOQED 2S product page mentions HA support, but pinned HA Loqed account/bridge/webhook adapter and official setup article do not establish exact 2S route. Three Wave QPSH 0x0460 / 0x0003 / 0x0084 order codes remain held; current 24 manufacturer Z-Wave JS configs checked, no exact fingerprint. No device interaction. This incremental source-only patch has no browser/GIF/full runtime and is held pending independently combined manufacturer verification.
