# Connected AEG / Electrolux laundry (UK and EU)

This bounded 24-model range includes two clearly separated evidence tiers:

- **16 model-specific examples**: 15 exact model names from the [Electrolux Status community integration's owner-supported model list](https://github.com/albaintor/homeassistant_electrolux_status/blob/9cb741009ff0b7b715734267c4059543008cf4b8/README.md), plus the exact EW7F3816DB [published appliance capability sample](https://github.com/albaintor/homeassistant_electrolux_status/tree/9cb741009ff0b7b715734267c4059543008cf4b8/samples/EW7F3816DB). Each has OEM regional model/PNC and visual evidence.
- **8 additional manufacturer-confirmed connected UK models**: exact product specifications state app connectivity, exact PNC and marketed body colour, and OEM front photographs were inspected. The community integrations support their laundry appliance type, but this does **not** establish a successful model-by-model pairing. They are manually mapped artwork options only, and show unavailable if the required reports do not exist.

The original SVG front views depict each documented marketed cabinet colour and physical control/door family. All models in this bounded list use white bodies except LWR7416U6UD (Dark Silver 239); door and panel silver/black/white variants differ and matching physical faces deliberately share geometry. PNC entries denote the OEM product-number family, not a claim of firmware equivalence across every PNC revision. No live devices were paired or operated for this card. This is not a claim of the entire global catalogue or all current UK/EU products.

<p align="center"><img src="../aeg-electrolux-laundry-motion.gif" width="780" alt="AEG and Electrolux connected appliances with symbolic activity under each static front"></p>

[All rendered 24 model fronts](../aeg-electrolux-laundry-fronts.jpg)

## Exact models, finish and evidence

### Washing machines

| Model option | Region, PNC family | Cabinet / panel / door | HA evidence tier | OEM source |
|---|---|---|---|---|
| `aeg_l6fbg841ca_white` | UK, 914915105 | white / white / white | Owner listed | [Product or model lookup](https://shop.aeg.co.uk/model/m/L6FBG841CA) · [Exact front](https://electrolux.bynder.com/transform/WS_PV/ea8901f4-0156-455c-b16e-4a54cf8617be/2021745612-eps) |
| `aeg_l7fenq96_white` | NL, 914550478 | white / silver / silver | Owner listed | [Product or model lookup](https://shop.aeg.nl/model/m/L7FENQ96) · [Exact front](https://api.electrolux-medialibrary.com/asset/106c5d73-d8d6-4aad-b8a0-6385d88e9226/E4RM3Q/PSAAWM200PA0002T/WS_PV/PSAAWM200PA0002T.png) |
| `aeg_l7fbe941q_white` | DE, 914550489 | white / white / white | Owner listed | [Product or model lookup](https://shop.aeg.de/model/m/L7FBE941Q) · [Exact front](https://api.electrolux-medialibrary.com/asset/b11cb91f-c505-4653-8aac-298abe927aab/E4RM3Q/PSAAWM200PA0004M/WS_PV/PSAAWM200PA0004M.png) |
| `aeg_l8fec96qs_white` | NL, 914550681 | white / silver / silver | Owner listed | [Product or model lookup](https://shop.aeg.nl/model/m/L8FEC96QS) · [Exact front](https://api.electrolux-medialibrary.com/asset/bca6c5d2-e876-4345-a3c3-e3c35c4339e8/E4RM3Q/PSAAWM200PA00095/WS_PV/PSAAWM200PA00095.png) |
| `aeg_lr9w75490_white` | DE, 914501215 | white / black / black-textured | Owner listed | [Product or model lookup](https://shop.aeg.de/model/m/LR9W75490) · [Exact front](https://api.electrolux-medialibrary.com/asset/2e8771b9-3b17-4960-a8a5-1d4448595cdd/E4RM3Q/PSAAWM220PE00012/WS_PV/PSAAWM220PE00012.png) |
| `electrolux_ew8f8669q8_white` | UK/EU, 914555427 / 914555442 | white / black / black-gloss | Owner listed | [Product or model lookup](https://shop.electrolux.co.uk/model/m/ew8f8669q8) · [Exact front](https://api.electrolux-medialibrary.com/asset/9befef57-e5fd-431c-b209-5027e57ce274/E4RM3Q/PSEEWM180PA0004R/WS_PV/PSEEWM180PA0004R.png) |
| `electrolux_ew9f149sp_white` | SE, 914555612 | white / black / black-gloss | Owner listed | [Product or model lookup](https://shop.electrolux.se/model/m/EW9F149SP) · [Exact front](https://api.electrolux-medialibrary.com/asset/b38bac7a-cd1d-4290-830f-51f548564957/E4RM3Q/PSEEWM200PA000DE/WS_PV/PSEEWM200PA000DE.png) |
| `electrolux_ew7f3816db_white` | DE/FR, 914555224 / 914555230 | white / white / black-gloss | Actual capability sample | [Product or model lookup](https://shop.electrolux.de/model/m/EW7F3816DB) · [Exact front](https://api.electrolux-medialibrary.com/asset/9f384026-907a-4677-9149-088dc238c5d2/E4RM3Q/PSEEWM200PA0004F/WS_PV/PSEEWM200PA0004F.png) |
| `aeg_lfr94846ws_white` | UK, 914500903 | white / black / black-textured | OEM-connected; manual mapping only | [Product or model lookup](https://www.aeg.co.uk/laundry/laundry/washing-machines/front-loader-washing-machine/lfr94846ws/) · [Exact front](https://electrolux.bynder.com/transform/WS_PV/5286da77-384d-40e1-853f-a57449c24c58/2022809876-eps) |
| `aeg_lfr94946ws_white` | UK, 914501224 | white / black / black-textured | OEM-connected; manual mapping only | [Product or model lookup](https://www.aeg.co.uk/laundry/laundry/washing-machines/front-loader-washing-machine/lfr94946ws/) · [Exact front](https://electrolux.bynder.com/transform/WS_PV/63993e98-9a73-4980-a2f6-4d0663fa4386/2022809875-eps) |
| `aeg_lfsr84146ud_white` | UK, 914505419 | white / black / black-textured | OEM-connected; manual mapping only | [Product or model lookup](https://www.aeg.co.uk/laundry/laundry/washing-machines/front-loader-washing-machine/lfsr84146ud/) · [Exact front](https://api.electrolux-medialibrary.com/asset/3287c6f8-b648-48cd-be57-bc0b433beb59/E4RM3Q/250417AWPQ/WS_PV/250417AWPQ.png) |

### Tumble dryers

| Model option | Region, PNC family | Cabinet / panel / door | HA evidence tier | OEM source |
|---|---|---|---|---|
| `aeg_tr9dwp1699_white` | DE, 916099595 | white / black / black-gloss | Owner listed | [Product or model lookup](https://shop.aeg.de/model/m/TR9DWP1699) · [Exact front](https://api.electrolux-medialibrary.com/asset/e735a513-933e-46b5-a345-d62eac65bc3d/E4RM3Q/PSAADY220PA0004R/WS_PV/PSAADY220PA0004R.png) |
| `electrolux_ew9h283by_white` | IT, 916098709 | white / white / black-gloss | Owner listed | [Product or model lookup](https://shop.electrolux.it/model/m/EW9H283BY) · [Exact front](https://api.electrolux-medialibrary.com/asset/cb1e302b-16f7-44c0-83d2-c6374c7d0f0f/E4RM3Q/PSEEDY190PA0000H/WS_PV/PSEEDY190PA0000H.png) |
| `electrolux_ew9h869e9_white` | DE, 916098764 / 916099450 | white / black / black-gloss | Owner listed | [Product or model lookup](https://shop.electrolux.de/model/m/EW9H869E9) · [Exact front](https://electrolux.bynder.com/transform/WS_PV/9173064a-257c-4b6b-ac40-39807d06b214/2019685729-eps) |
| `electrolux_ew9h188spc_white` | UK/EU, 916098641 / 916099490 | white / black / black-gloss | Owner listed | [Product or model lookup](https://shop.electrolux.co.uk/model/m/EW9H188SPC) · [Exact front](https://api.electrolux-medialibrary.com/asset/5440fc85-6095-4489-b1d5-22c4de189b87/E4RM3Q/PSEEDY190PA0001B/WS_PV/PSEEDY190PA0001B.png) |
| `electrolux_yh7w979p9_white` | FR/DK, 916099576 | white / white / black-gloss | Owner listed | [Product or model lookup](https://shop.electrolux.fr/model/m/YH7W979P9) · [Exact front](https://electrolux.bynder.com/transform/WS_PV/0981a9c0-eaf9-4dac-ac6d-44d040b7e0fe/2022862049-eps) |
| `aeg_tr948v4bc_white` | UK, 916900096 / 916900129 | white / black / black-textured | OEM-connected; manual mapping only | [Product or model lookup](https://www.aeg.co.uk/laundry/laundry/dryers/heat-pump-dryer/tr948v4bc/) · [Exact front](https://electrolux.bynder.com/transform/WS_PV/2f32a86e-73f9-46f8-814d-41530b54b350/240719OZNJ-eps) |
| `aeg_tr959v6bc_white` | UK, 916900420 | white / black / black-textured | OEM-connected; manual mapping only | [Product or model lookup](https://www.aeg.co.uk/laundry/laundry/dryers/heat-pump-dryer/tr959v6bc/) · [Exact front](https://electrolux.bynder.com/transform/WS_PV/79ef6782-88d4-49d8-a6cc-5a3c12a0b805/250415HHLS-tif) |

### Washer-dryers

| Model option | Region, PNC family | Cabinet / panel / door | HA evidence tier | OEM source |
|---|---|---|---|---|
| `aeg_l9wba61bc_white` | DE/UK, 914600339 | white / silver / black-textured | Owner listed | [Product or model lookup](https://shop.aeg.de/model/m/L9WBA61BC) · [Exact front](https://electrolux.bynder.com/transform/WS_PV/d8458407-7934-4b7a-950e-4beb77e12a0c/2019679478-eps) |
| `aeg_lwr9w80600_white` | DE, 914610703 | white / black / black-textured | Owner listed | [Product or model lookup](https://shop.aeg.de/model/m/LWR9W80600) · [Exact front](https://api.electrolux-medialibrary.com/asset/b93729d4-7139-44fd-a8f0-cd79065d9024/E4RM3Q/PSAAWD220PA00004/WS_PV/PSAAWD220PA00004.png) |
| `electrolux_ew9w161bc_white` | UK/EU, 914600334 | white / black / black-gloss | Owner listed | [Product or model lookup](https://shop.electrolux.co.uk/model/m/EW9W161BC) · [Exact front](https://electrolux.bynder.com/transform/WS_PV/5c5abedc-f625-4928-9f49-43d0fba0f663/2020728928-eps) |
| `aeg_lwr7416u6ud_dark_silver_239` | UK, 914611118 | dark-silver-239 / black / black-textured | OEM-connected; manual mapping only | [Product or model lookup](https://www.aeg.co.uk/laundry/laundry/washer-dryers/free-standing-washer-dryer/lwr7416u6ud/) · [Exact front](https://electrolux.bynder.com/transform/WS_PV/c8fd0c50-70e5-4482-aeb7-138153e70cfe/2023916468-eps) |
| `aeg_lwr8516o5ud_white` | UK, 914611309 | white / black / black-textured | OEM-connected; manual mapping only | [Product or model lookup](https://www.aeg.co.uk/laundry/laundry/washer-dryers/free-standing-washer-dryer/lwr8516o5ud/) · [Exact front](https://api.electrolux-medialibrary.com/asset/ba2b2ac7-6edf-4a5b-80a0-e74505eccc9a/E4RM3Q/PSAAWD220PA0002Q/WS_PV/PSAAWD220PA0002Q.png) |
| `aeg_lwr8516l6ud_white` | UK, 914611703 | white / black / black-textured | OEM-connected; manual mapping only | [Product or model lookup](https://www.aeg.co.uk/laundry/laundry/washer-dryers/free-standing-washer-dryer/lwr8516l6ud/) · [Exact front](https://electrolux.bynder.com/transform/WS_PV/bbeeb5bc-ec4c-4e29-aeec-9d4f081253da/2024954179-eps) |

The AEG L9WBA61BC is a **washer-dryer**, despite being listed in the integration's washing-machine examples; [EU EPREL identifies PNC 914600339 as a washer-dryer](https://eprel.ec.europa.eu/screen/product/washerdriers2019/293783).

## Explicit manual Home Assistant telemetry

The [Electrolux Status integration](https://github.com/albaintor/homeassistant_electrolux_status) and [Electrolux Custom](https://github.com/TTLucian/ha-electrolux) are community HACS integrations, not Home Assistant Core integrations. They expose device-specific OCP API capability reports; no claim that all sensors exist on every model. The [Electrolux Status catalogue](https://github.com/albaintor/homeassistant_electrolux_status/blob/9cb741009ff0b7b715734267c4059543008cf4b8/custom_components/electrolux_status/catalog_core.py) defines read-only `applianceState`, `connectivityState`, `cyclePhase` and `timeToEnd` (seconds), and `doorState` (door binary sensor). Its [sensor implementation](https://github.com/albaintor/homeassistant_electrolux_status/blob/9cb741009ff0b7b715734267c4059543008cf4b8/custom_components/electrolux_status/sensor.py) may title-case or cache string values, so an explicit connected report is required. The [Electrolux Custom WM](https://github.com/TTLucian/ha-electrolux/blob/03d7feb8307a037b0dc1de3b4a1a7a5b996bb4c1/custom_components/electrolux_custom/catalogs/catalog_wm.py), [WD](https://github.com/TTLucian/ha-electrolux/blob/03d7feb8307a037b0dc1de3b4a1a7a5b996bb4c1/custom_components/electrolux_custom/catalogs/catalog_wd.py) and [TD](https://github.com/TTLucian/ha-electrolux/blob/03d7feb8307a037b0dc1de3b4a1a7a5b996bb4c1/custom_components/electrolux_custom/catalogs/catalog_td.py) catalogs corroborate these phase values when supported.

```yaml
type: custom:appliance-washer-card  # or appliance-dryer-card / appliance-washer-dryer-card
model: aeg_lr9w75490_white
entity: sensor.example_appliance_state
online: sensor.example_connectivity_state
phase: sensor.example_cycle_phase
remaining: sensor.example_time_to_end
program: sensor.example_program
door: binary_sensor.example_door_state
```

Select the actual integration entities (enable Appliance State if the integration disables it by default). `online` must report `Connected` (or an explicitly mapped genuine connectivity binary sensor `on`). Missing, invalid or disconnected connectivity overrides cached state immediately. This does not independently establish cloud freshness if the integration itself reports stale connectivity as connected.

- Status: `RUNNING`, `PAUSED`, `DELAYED_START`, `READY_TO_START`, `END_OF_CYCLE`, `IDLE`, `OFF`, `ALARM`; title-cased versions are accepted. Unknown states fail closed rather than guessing.
- Named cycle phase only during connected RUNNING (washer and combo: `PREWASH`, `WASH`, `RINSE`, `SPIN`, `STEAM`, `DRAIN`, `DRY`, `ANTICREASE`; dryer: `DRY`, `COOL`, `ANTICREASE`). The separate symbolic ring rotates during an actual supported phase and stops on door-open, disconnected, unrecognised/missing phase, pause/idle/finished/error. No inference of drum motion or RPM, clothes, water, heating, dispensing or physical-machine screen contents. Reported status text and the ring are card cues, not an assertion of physical activity. End-of-cycle stops the cue even if a cached phase remains; readers may still see the native integration phase in HA.
- Remaining time converts the mapped real duration; optional actual user's percentage sensor only when RUNNING. Program is read only while running. Power is optional telemetry and does not create a cycle or phase.

These named model options are read-only: no remote start, heat, switch, unload, extra button, dropdown, tap or hold commands. An illustration tap opens standard entity information. Generic model artwork and controls are otherwise unchanged. Unknown/unsupported finishes and side-view settings do not change the fixed front.

## Held exclusions

- LFSR95146WS (UK connected white, PNC 914505610): exact product/connection evidence exists, but exact front-image reference was not independently obtained during this pass. Do not extrapolate a similar model's face. [OEM](https://www.aeg.co.uk/laundry/laundry/washing-machines/10-kg-washing-machine/lfsr95146ws/)
- LFSR7494U4B, LFSR7484U4B (Dark Silver 239) and LFSR74944UD/LFSR74144UD: OEM expressly states Connectivity: No. These do not belong in this native connected batch.
- WASL6IE300 is a Swiss catalogue model (not a verified UK/EU marketed range), and EWF1041ZDWA, EWF9042R7WB, EDH803BEWA, EWF1242R9SC, LWI13 are outside or not proved within this UK/EU range. Further exact regional variants are backlog, not marked complete.
- Existing AEG/Electrolux kitchen and other brand laundry model work is separate.

[← Laundry cards](washer-dryer-dishwasher.md)
