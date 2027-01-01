# Daikin and Mitsubishi Electric exact climate model fronts

These options extend the existing `appliance-ac-split-card` (indoor) and `appliance-heat-pump-card` (outdoor). They do not replace any existing LG or generic models. The named SKU fixes the real marketed finish (including Mitsubishi suffixes), so an arbitrary `finish` override never recolours an exact model. Exact OEM model codes are case-insensitive YAML aliases. Select the existing Home Assistant climate entity manually or use the existing device picker where available. Device discovery does not guarantee adapter compatibility.

All new artwork is original SVG drawn from observed manufacturer product fronts, elevations and measured proportions. A cassette shows the installed, user-facing underside; concealed FDYAN shows the real rectangular service face, not an invented room vent or controller. The outer casing remains stationary. An explicitly reported `hvac_action` animates the separate application cue and symbolic indoor airflow; reported mode alone is a **static selected-mode indication**, not evidence of active heat/cooling. Off, idle, unavailable and missing action stay still. There is no season guessing, power-threshold inference, invented physical LCD/LED, vane position, outdoor fan rotation, compressor speed or occupancy. Outdoor drawings use the paired system/zone's reported climate state, not a separate outdoor-device state. Related system power/temperature/energy are shown only if actual mapped sensors provide them. No new service calls or hardware controls are introduced; existing explicit manual mappings retain their current semantics.

## Integration eligibility and exact source evidence

- [Home Assistant Daikin](https://www.home-assistant.io/integrations/daikin/) explicitly confirms **FTXM25QVMA**, **FTXM20YVMA** and **FTXM60WVMA**; documented Australian BRP072A42, BRP072Cxx, AirBase BRP15B61 and SKYFi controllers are conditional. Do not assume all regional modules use the same endpoint/API, or that all units expose `hvac_action`. AirBase/SKYFi zones only exist when the actual controller exposes them. The card requires a real mapped climate entity, even for an outdoor paired unit.
- [Daikin authored Cora brochure p23](https://www.dynalec.com.au/wp-content/uploads/2018/02/Daikin.pdf#page=23), actual screenshot inspected, identifies nine paired FTXM/RXM codes, white case and two photographed indoor/outdoor fascia groups with exact measured dimensions. Optional Daikin Mobile Controller documented across Cora (same OEM brochure). The 25QVMA is directly verified in HA docs; the other catalogue units are **conditional** upon an actual supported adapter. Outdoor equipment does not independently become an HA climate endpoint.
- [Daikin AU Alira X product](https://www.daikin.com.au/products/residential/split-system-air-conditioning/alira-x) and [OEM actual front image](https://static.wixstatic.com/media/8503f0_95831d46528b44fe86e3df04887b21be~mv2.png); [Daikin authored catalogue exact indoor/paired model table, printed p26](https://www.fordanddoonan.com.au/wp-content/uploads/2025/07/Daikin-Split-System-Brochure-Ford-and-Doonan.pdf#page=14). Model rows cover the exact seven reverse-cycle FTXM codes, white, 838/920/1100mm case widths and 299mm height. The two end-point HA confirmations above are distinguished from the other adapter-dependent sizes. Exact exterior split face for Alira X outdoor variants is held separately.
- [Daikin authored ducted catalogue 2024](https://www.daikin.com.au/sites/default/files/brochures/files/DK37_PCDUAU1124-Daikin-Ducted-Brochure_LR.pdf#page=9) specifies AirHub's FDYA/FDYAN conditional linear support, exact 8 FDYAN AV1 model codes and two measured casing groups. Actual representative OEM BIM images observed for [FDYAN60AV1](https://www.daikin-bim-library.daikin.com/DKG-BIMDOWNLOAD/en/item/detail?id=15910000&itemNumber=fdya&type=item) and [FDYAN140AV1](https://www.daikin-bim-library.daikin.com/DKG-BIMDOWNLOAD/en/item/detail?id=15880000&itemNumber=fdya&type=item), showing a rectangular galvanized black grille face. Conditional AIRBASE/AirHub route as above; SKYFi only where the mapped controller is genuinely supported. No standalone claim for a duct/damper.
- [Mitsubishi Electric UK 2025 residential catalogue pp46–57](https://library.mitsubishielectric.co.uk/pdf/download_full/5518#page=46), actual front photos and model/dimension tables verified. RZ25/35VU white, LN VG2 range five capacities with R ruby red/B onyx black/V pearl white/W natural white, EF VGK range five capacities with B black/S silver/W white, AY/AP exact sizes and matte white, HR optional connected white profiles. Catalogue p57 lists the compatible MAC-587IF-E Wi-Fi connection, included as standard RZ/LN/EF/AY/AP and optional on HR. Use actual [MELCloud](https://www.home-assistant.io/integrations/melcloud/) or [MELCloud Home](https://www.home-assistant.io/integrations/melcloud_home/) endpoints as appropriate to the installed interface/account. Do not presume an older/newer cloud registration endpoint interchangeable.
- [Mitsubishi MLZ-KP25/35/50VF OEM installation manual p4](https://www.mitsubishielectric.com.au/wp-content/uploads/2022/02/Installation_Manual-MLZ-KP25-50VF_IM_RG79Y947H01_Sep2018.pdf#page=4) and [OEM one-way panel](https://www.mitsubishielectric.com.au/product/mlz-kp-series-ceiling-cassette-indoor-unit/), natural white installed grille; [2026 OEM catalogue p14](https://www.mitsubishielectric.com.au/wp-content/uploads/2026/01/Multi-Split-Systems-Air-Conditioning-Brochure-2026.pdf#page=14) corroborates visible natural-white 1200x424mm panel. [OEM EU range p36](https://www2.mitsubishi-les.com/media/download/me-air-conditioning-and-ventilation-range-en.pdf#page=36) explicitly lists optional MAC-567IF-E MELCloud adapter for MLZ-KP25–50VF.
- [Mitsubishi SLZ-M OEM installed panel](https://www.mitsubishielectric.com.au/product/slz-m-fa-ceiling-cassette/), [actual installed photo](https://www.mitsubishielectric.com.au/wp-content/uploads/2022/03/SLZ-M-compact-ceiling-cassette-luxe-living-900x601-1.png) verified, four-way square white 625x625mm fascia; [EU OEM catalogue p40](https://www2.mitsubishi-les.com/media/download/me-air-conditioning-and-ventilation-range-en.pdf#page=40) identifies SLZ-M15/25/35/50/60FA and SLP-2FALM panel, optional Wi-Fi. The exact Australian -A and newer FA3 suffixes are not assumed to be identical software/adapter variants.
- [OEM Ecodan PUZ-WM85VAA(-BS) sheet](https://library.mitsubishielectric.co.uk/pdf/download_full/4145) actual front photo and dimension page verified. The 1050x1020mm white front with black full-height grille is MELCloud enabled. The documented -BS coating variant is an exact alias for the identical visible exterior, not a new invented paint colour. MELCloud air-to-water provides actual zone climate modes; note turning one zone off may be whole-system power on the integration. This drawing does not introduce direct outdoor controls or infer fan/compressor/DHW/pump states.

## Exact selector inventory (92 primary rows plus raw code aliases)

| Model selector | OEM model | Finish | Physical front dimensions W×H mm | Profile | Card |
|---|---|---|---:|---|---|
| `daikin_ftxm20qvma` | Daikin FTXM20QVMA | white | 770 × 285 | cora | ac-split |
| `daikin_rxm20qvma` | Daikin RXM20QVMA | cream | 675 × 550 | daikin_out | heat-pump |
| `daikin_ftxm25qvma` | Daikin FTXM25QVMA | white | 770 × 285 | cora | ac-split |
| `daikin_rxm25qvma` | Daikin RXM25QVMA | cream | 675 × 550 | daikin_out | heat-pump |
| `daikin_ftxm35qvma` | Daikin FTXM35QVMA | white | 770 × 285 | cora | ac-split |
| `daikin_rxm35qvma` | Daikin RXM35QVMA | cream | 675 × 550 | daikin_out | heat-pump |
| `daikin_ftxm46qvma` | Daikin FTXM46QVMA | white | 770 × 285 | cora | ac-split |
| `daikin_rxm46qvma` | Daikin RXM46QVMA | cream | 930 × 695 | daikin_out | heat-pump |
| `daikin_ftxm50qvma` | Daikin FTXM50QVMA | white | 990 × 295 | cora | ac-split |
| `daikin_rxm50qvma` | Daikin RXM50QVMA | cream | 930 × 695 | daikin_out | heat-pump |
| `daikin_ftxm60qvma` | Daikin FTXM60QVMA | white | 990 × 295 | cora | ac-split |
| `daikin_rxm60qvma` | Daikin RXM60QVMA | cream | 930 × 695 | daikin_out | heat-pump |
| `daikin_ftxm71qvma` | Daikin FTXM71QVMA | white | 990 × 295 | cora | ac-split |
| `daikin_rxm71qvma` | Daikin RXM71QVMA | cream | 930 × 695 | daikin_out | heat-pump |
| `daikin_ftxm85pvma` | Daikin FTXM85PVMA | white | 1200 × 340 | cora_large | ac-split |
| `daikin_rxm85pvma` | Daikin RXM85PVMA | cream | 940 × 990 | daikin_out_tall | heat-pump |
| `daikin_ftxm95pvma` | Daikin FTXM95PVMA | white | 1200 × 340 | cora_large | ac-split |
| `daikin_rxm95pvma` | Daikin RXM95PVMA | cream | 940 × 990 | daikin_out_tall | heat-pump |
| `daikin_ftxm20yvma` | Daikin FTXM20YVMA | white | 838 × 299 | alira_sensor | ac-split |
| `daikin_ftxm25yvma` | Daikin FTXM25YVMA | white | 838 × 299 | alira_sensor | ac-split |
| `daikin_ftxm35yvma` | Daikin FTXM35YVMA | white | 838 × 299 | alira_sensor | ac-split |
| `daikin_ftxm46wvma` | Daikin FTXM46WVMA | white | 920 × 299 | alira_sensor | ac-split |
| `daikin_ftxm50wvma` | Daikin FTXM50WVMA | white | 1100 × 299 | alira | ac-split |
| `daikin_ftxm60wvma` | Daikin FTXM60WVMA | white | 1100 × 299 | alira | ac-split |
| `daikin_ftxm71wvma` | Daikin FTXM71WVMA | white | 1100 × 299 | alira | ac-split |
| `daikin_fdyan50av1` | Daikin FDYAN50AV1 | galvanised | 1210 × 300 | ducted | ac-split |
| `daikin_fdyan60av1` | Daikin FDYAN60AV1 | galvanised | 1210 × 300 | ducted | ac-split |
| `daikin_fdyan71av1` | Daikin FDYAN71AV1 | galvanised | 1210 × 300 | ducted | ac-split |
| `daikin_fdyan85av1` | Daikin FDYAN85AV1 | galvanised | 1210 × 300 | ducted | ac-split |
| `daikin_fdyan100av1` | Daikin FDYAN100AV1 | galvanised | 1210 × 300 | ducted | ac-split |
| `daikin_fdyan125av1` | Daikin FDYAN125AV1 | galvanised | 1520 × 360 | ducted | ac-split |
| `daikin_fdyan140av1` | Daikin FDYAN140AV1 | galvanised | 1520 × 360 | ducted | ac-split |
| `daikin_fdyan160av1` | Daikin FDYAN160AV1 | galvanised | 1520 × 360 | ducted | ac-split |
| `mitsubishi_msz_ln18vg2r` | Mitsubishi Electric MSZ-LN18VG2R | ruby red | 890 × 307 | ln | ac-split |
| `mitsubishi_msz_ln18vg2b` | Mitsubishi Electric MSZ-LN18VG2B | onyx black | 890 × 307 | ln | ac-split |
| `mitsubishi_msz_ln18vg2v` | Mitsubishi Electric MSZ-LN18VG2V | pearl white | 890 × 307 | ln | ac-split |
| `mitsubishi_msz_ln18vg2w` | Mitsubishi Electric MSZ-LN18VG2W | natural white | 890 × 307 | ln | ac-split |
| `mitsubishi_msz_ln25vg2r` | Mitsubishi Electric MSZ-LN25VG2R | ruby red | 890 × 307 | ln | ac-split |
| `mitsubishi_msz_ln25vg2b` | Mitsubishi Electric MSZ-LN25VG2B | onyx black | 890 × 307 | ln | ac-split |
| `mitsubishi_msz_ln25vg2v` | Mitsubishi Electric MSZ-LN25VG2V | pearl white | 890 × 307 | ln | ac-split |
| `mitsubishi_msz_ln25vg2w` | Mitsubishi Electric MSZ-LN25VG2W | natural white | 890 × 307 | ln | ac-split |
| `mitsubishi_msz_ln35vg2r` | Mitsubishi Electric MSZ-LN35VG2R | ruby red | 890 × 307 | ln | ac-split |
| `mitsubishi_msz_ln35vg2b` | Mitsubishi Electric MSZ-LN35VG2B | onyx black | 890 × 307 | ln | ac-split |
| `mitsubishi_msz_ln35vg2v` | Mitsubishi Electric MSZ-LN35VG2V | pearl white | 890 × 307 | ln | ac-split |
| `mitsubishi_msz_ln35vg2w` | Mitsubishi Electric MSZ-LN35VG2W | natural white | 890 × 307 | ln | ac-split |
| `mitsubishi_msz_ln50vg2r` | Mitsubishi Electric MSZ-LN50VG2R | ruby red | 890 × 307 | ln | ac-split |
| `mitsubishi_msz_ln50vg2b` | Mitsubishi Electric MSZ-LN50VG2B | onyx black | 890 × 307 | ln | ac-split |
| `mitsubishi_msz_ln50vg2v` | Mitsubishi Electric MSZ-LN50VG2V | pearl white | 890 × 307 | ln | ac-split |
| `mitsubishi_msz_ln50vg2w` | Mitsubishi Electric MSZ-LN50VG2W | natural white | 890 × 307 | ln | ac-split |
| `mitsubishi_msz_ln60vg2r` | Mitsubishi Electric MSZ-LN60VG2R | ruby red | 890 × 307 | ln | ac-split |
| `mitsubishi_msz_ln60vg2b` | Mitsubishi Electric MSZ-LN60VG2B | onyx black | 890 × 307 | ln | ac-split |
| `mitsubishi_msz_ln60vg2v` | Mitsubishi Electric MSZ-LN60VG2V | pearl white | 890 × 307 | ln | ac-split |
| `mitsubishi_msz_ln60vg2w` | Mitsubishi Electric MSZ-LN60VG2W | natural white | 890 × 307 | ln | ac-split |
| `mitsubishi_msz_ef18vgkb` | Mitsubishi Electric MSZ-EF18VGKB | black | 885 × 299 | ef | ac-split |
| `mitsubishi_msz_ef18vgks` | Mitsubishi Electric MSZ-EF18VGKS | silver | 885 × 299 | ef | ac-split |
| `mitsubishi_msz_ef18vgkw` | Mitsubishi Electric MSZ-EF18VGKW | white | 885 × 299 | ef | ac-split |
| `mitsubishi_msz_ef22vgkb` | Mitsubishi Electric MSZ-EF22VGKB | black | 885 × 299 | ef | ac-split |
| `mitsubishi_msz_ef22vgks` | Mitsubishi Electric MSZ-EF22VGKS | silver | 885 × 299 | ef | ac-split |
| `mitsubishi_msz_ef22vgkw` | Mitsubishi Electric MSZ-EF22VGKW | white | 885 × 299 | ef | ac-split |
| `mitsubishi_msz_ef25vgkb` | Mitsubishi Electric MSZ-EF25VGKB | black | 885 × 299 | ef | ac-split |
| `mitsubishi_msz_ef25vgks` | Mitsubishi Electric MSZ-EF25VGKS | silver | 885 × 299 | ef | ac-split |
| `mitsubishi_msz_ef25vgkw` | Mitsubishi Electric MSZ-EF25VGKW | white | 885 × 299 | ef | ac-split |
| `mitsubishi_msz_ef35vgkb` | Mitsubishi Electric MSZ-EF35VGKB | black | 885 × 299 | ef | ac-split |
| `mitsubishi_msz_ef35vgks` | Mitsubishi Electric MSZ-EF35VGKS | silver | 885 × 299 | ef | ac-split |
| `mitsubishi_msz_ef35vgkw` | Mitsubishi Electric MSZ-EF35VGKW | white | 885 × 299 | ef | ac-split |
| `mitsubishi_msz_ef50vgkb` | Mitsubishi Electric MSZ-EF50VGKB | black | 885 × 299 | ef | ac-split |
| `mitsubishi_msz_ef50vgks` | Mitsubishi Electric MSZ-EF50VGKS | silver | 885 × 299 | ef | ac-split |
| `mitsubishi_msz_ef50vgkw` | Mitsubishi Electric MSZ-EF50VGKW | white | 885 × 299 | ef | ac-split |
| `mitsubishi_msz_ay15vgk` | Mitsubishi Electric MSZ-AY15VGK | white | 760 × 250 | ay_small | ac-split |
| `mitsubishi_msz_ay20vgk` | Mitsubishi Electric MSZ-AY20VGK | white | 760 × 250 | ay_small | ac-split |
| `mitsubishi_msz_ay25vgk` | Mitsubishi Electric MSZ-AY25VGK | white | 798 × 299 | ay | ac-split |
| `mitsubishi_msz_ay35vgk` | Mitsubishi Electric MSZ-AY35VGK | white | 798 × 299 | ay | ac-split |
| `mitsubishi_msz_ay42vgk` | Mitsubishi Electric MSZ-AY42VGK | white | 798 × 299 | ay | ac-split |
| `mitsubishi_msz_ay50vgk` | Mitsubishi Electric MSZ-AY50VGK | white | 798 × 299 | ay | ac-split |
| `mitsubishi_msz_ap60vgk` | Mitsubishi Electric MSZ-AP60VGK | white | 1100 × 325 | ap | ac-split |
| `mitsubishi_msz_ap71vgk` | Mitsubishi Electric MSZ-AP71VGK | white | 1100 × 325 | ap | ac-split |
| `mitsubishi_msz_hr25vf` | Mitsubishi Electric MSZ-HR25VF | white | 838 × 280 | hr | ac-split |
| `mitsubishi_msz_hr35vf` | Mitsubishi Electric MSZ-HR35VF | white | 838 × 280 | hr | ac-split |
| `mitsubishi_msz_hr50vf` | Mitsubishi Electric MSZ-HR50VF | white | 838 × 280 | hr | ac-split |
| `mitsubishi_msz_hr60vf` | Mitsubishi Electric MSZ-HR60VF | white | 923 × 305 | hr | ac-split |
| `mitsubishi_msz_hr71vf` | Mitsubishi Electric MSZ-HR71VF | white | 923 × 305 | hr | ac-split |
| `mitsubishi_msz_rz25vu` | Mitsubishi Electric MSZ-RZ25VU | white | 998 × 305 | rz | ac-split |
| `mitsubishi_msz_rz35vu` | Mitsubishi Electric MSZ-RZ35VU | white | 998 × 305 | rz | ac-split |
| `mitsubishi_mlz_kp25vf` | Mitsubishi Electric MLZ-KP25VF | natural white | 1200 × 424 | cassette_1 | ac-split |
| `mitsubishi_mlz_kp35vf` | Mitsubishi Electric MLZ-KP35VF | natural white | 1200 × 424 | cassette_1 | ac-split |
| `mitsubishi_mlz_kp50vf` | Mitsubishi Electric MLZ-KP50VF | natural white | 1200 × 424 | cassette_1 | ac-split |
| `mitsubishi_slz_m15fa` | Mitsubishi Electric SLZ-M15FA | white | 625 × 625 | cassette_4 | ac-split |
| `mitsubishi_slz_m25fa` | Mitsubishi Electric SLZ-M25FA | white | 625 × 625 | cassette_4 | ac-split |
| `mitsubishi_slz_m35fa` | Mitsubishi Electric SLZ-M35FA | white | 625 × 625 | cassette_4 | ac-split |
| `mitsubishi_slz_m50fa` | Mitsubishi Electric SLZ-M50FA | white | 625 × 625 | cassette_4 | ac-split |
| `mitsubishi_slz_m60fa` | Mitsubishi Electric SLZ-M60FA | white | 625 × 625 | cassette_4 | ac-split |
| `mitsubishi_puz_wm85vaa` | Mitsubishi Electric PUZ-WM85VAA | white | 1050 × 1020 | ecodan | heat-pump |

## Explicitly held or excluded (not a worldwide range claim)

- Alira X paired RXM20/25/35YVMA and RXM46/50/60/71WVMA: OEM catalogue identifies exact pairs but individual outdoor fascia evidence remains to be confirmed. Do not substitute Cora art.
- FDYAN paired RZA50/60/71/85/100/125/140/160C2V1, other FDYA Premium, FDYQN, FDYQ, FBA and FDYBA: additional casing/front/model verification required; no guessed fan count. AirBase/SKYFi controllers and named regional variants require actual exact integration compatibility and front evidence before standalone artwork.
- Other historical/region Daikin Cora, Zena, US7, FTKM cooling-only, Onecta-only and other Wi-Fi adapters: identity and route separately verified before future artwork; Onecta-only is not the legacy native Daikin controller route.
- Additional Mitsubishi regional MSZ prefixes/revisions, MSZ-AP older capacities/models, MLZ-KY/VG, SLZ-FA3/A and alternate panels, optional 3D i-see sensor face, Ecodan other PUZ/PUD sizes and newer R290, outdoor-only and mixed multi-zone packages: no fabricated casing or per-component state. Current Mitsubishi Comfort integration supports installed local indoor climate units and Kumo Station outdoor temperature monitoring only, not an inferred operating fan.
- No unsupported device type, wiring, installation or hardware change. This is exact source-only, pending actual browser tests and tracked state demos; no physical integration testing or complete global historical inventory.

## Actual card demos (simulated Home Assistant reports)

The following GIFs are captured from the built card runtime, not hardware testing. They show off, explicitly reported cooling/heating (animated application cue), reported idle, selected mode without reported action, and unavailable; no real service calls were made. All 92 exact selectors were also inspected in actual normal, split and reduced-motion cards, with all six reports and measured bounds.

- [Daikin Cora indoor and paired outdoor](../roadmap-daikin-cora.gif)
- [Daikin Alira X and FDYAN, plus first Mitsubishi LN finishes](../roadmap-daikin-alira-ducted.gif)
- [Mitsubishi Electric LN model/colour range](../roadmap-mitsubishi-ln.gif)
- [Mitsubishi Electric EF black/silver/white and AY](../roadmap-mitsubishi-ef.gif)
- [Mitsubishi Electric AY/AP/HR/RZ, MLZ and SLZ cassette faces](../roadmap-mitsubishi-msz-cassettes.gif)
- [SLZ and paired Ecodan outdoor front](../roadmap-mitsubishi-ecodan.gif)
- [Compact split-layout representative fronts](../roadmap-climate-compact.gif)
