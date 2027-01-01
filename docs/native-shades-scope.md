# Native read-only shades: Eve Motionblinds and IKEA

The existing `custom:appliance-roller-shutter-card` and `custom:appliance-venetian-blind-card` gain manual, front-on shade model options. The default and legacy Somfy scenes and all their controls are unchanged. The native shade choices are deliberately **telemetry-only**, not controls, an installation guide, a motor command or a claim of live physical testing.

## Eve Motionblinds with Matter/Thread

The [Home Assistant Works with Home Assistant certified list](https://www.home-assistant.io/integrations/motionblinds_matter/#eve-motionblinds-with-matter--thread), [manufacturer's Home Assistant guide](https://motionblinds.com/smart-connectivity/home-assistant), and individual OEM documentation establish model support. A compatible Thread border router and commissioned Matter cover are prerequisites. Older HomeKit-only firmware may require the documented Matter upgrade; this card itself does not commission any device. Motor identities distinguish hidden components; they do **not** determine the assembled blind's custom fabric or dimensions. Artwork is an original representative front for the manufacturer's actual [roller](https://motionblinds.com/products/roller), [Venetian](https://motionblinds.com/products/venetian) and [honeycomb](https://motionblinds.com/products/honeycomb) shade types, checked against their front/close-up OEM references. No invented motor-specific fabric SKU, colour catalogue or installation geometry. Select your actual dimensions and fabric colour if known; default 120 × 150 cm neutral sand is illustrative only.

| Manual model choice | Certified motor and shade type |
|---|---|
| `eve_cm_03_e` | CM-03-E tubular battery roller, 1.1 Nm |
| `eve_cm_05_e` | CM-05-E tubular battery roller, 2.0 Nm |
| `eve_cm_06_e_r` | CM-06-E-R tubular battery roller, 6.0 Nm |
| `eve_cm_07_e_r` | CM-07-E-R [OEM roller / double roller motor](https://support.motionblinds.com/eve-motionblinds-motor-cm-07-e-r); depicts a single roller only |
| `eve_cm_45_e` | CM-45-E tubular battery roller, 0.5 Nm |
| `eve_cm_50_e_r` | CM-50-E-R tubular wired roller, 6.0 Nm |
| `eve_cm_06_e_v` | CM-06-E-V Venetian battery, 6.0 Nm |
| `eve_cm_07_e_v` | CM-07-E-V Venetian mid motor, battery/wired |
| `eve_cm_50_e_v` | CM-50-E-V Venetian wired, 6.0 Nm |
| `eve_cm_08_e` | CM-08-E single-motor honeycomb, 0.6 Nm |
| `eve_cm_08_e_tdbu` | Two CM-08-E honeycomb motors, independently calibrated top-down/bottom-up |

OEM [CM-08-E support](https://support.motionblinds.com/eve-motionblinds-motor-cm-08-e) and [TDBU explanation with two separate rails](https://motionblinds.com/en/blog/how-to-setup-tdbu-honeycombs-with-homekit) establish the physical style. A [Home Assistant owner report](https://community.home-assistant.io/t/motionblinds-joins-works-with-home-assistant/870052/39) confirms four actual Matter motors for two Eve TDBU units; [another owner](https://community.home-assistant.io/t/eve-motionblinds-matter-thread-integration-top-down-bottom-up-blinds/1038524/2) confirms two distinct devices are required. Neither is evidence that arbitrary cover positions are always absolute. No support inferred for dual-roller assemblies, unsupported motors, curtains or unverified shade styles; those are separate categories.

## IKEA — exact historical standard-size models

[IKEA UK smart-blind product-support guide](https://www.ikea.com/gb/en/customer-service/product-support/blinds/faq-and-troubleshoot-smart-blinds-pubcfb35071/), [IKEA AU buying guide 2021](https://www.ikea.com/au/en/files/pdf/5b/05/5b050a45/windows_fy22_aug21.pdf), [IKEA USA window buying guide July 2024](https://www.ikea.com/us/en/files/pdf/40/4e/404e63af/windows_jul_2024_np.pdf) p.10, the [IKEA PRAKTLYSING 120 × 195 manufacturer page and full metric size list](https://www.ikea.com/ma/en/p/praktlysing-cellular-blind-smart-wireless-battery-operated-white-00514226/), and [IKEA Croatia TREDANSEN metric article inventory 2023](https://www.ikea.com/hr/hr/files/pdf/3e/79/3e79645b/popis_nije_dostavna_sluzba_20092023.pdf#page=76) verify standard dimensions. IKEA's original PDF catalogues and the individual Zigbee2MQTT model photographs establish the casing, roller fabric vs cellular folds and genuine grey/white finishes. The actual artwork includes dark roller cassettes, bottom rail and pleated white cells, with a schematic distinction between filtering and blackout, not a measured light-transmission claim.

| Model family | Actual Zigbee model | Verified finish / metric size choices | US imperial size choices |
|---|---|---|---|
| FYRTUR | [E1757](https://www.zigbee2mqtt.io/devices/E1757.html) | Grey blackout roller; 60, 80, 100, 120, 140 × 195 cm | Light grey; 23, 27, 30, 32, 34, 36, 38, 48 × 76¾ in |
| KADRILJ | [E1926](https://www.zigbee2mqtt.io/devices/E1926.html) | Grey light-filtering roller; 60, 80, 100, 120, 140 × 195 cm | Unverified, not offered |
| PRAKTLYSING | [E2102](https://www.zigbee2mqtt.io/devices/E2102.html) | White light-filtering cellular; 60, 80, 100, 120, 140 × 195 cm | White; 23, 27, 30, 32, 34, 36, 38, 48 × 76¾ in |
| TREDANSEN | [E2103](https://www.zigbee2mqtt.io/devices/E2103.html) | White blackout cellular; 60, 80, 100, 120, 140 × 195 cm | White; 23, 27, 30, 32, 34, 36, 38, 48 × 76¾ in |

Select `ikea_fyrtur_60cm`, `ikea_kadrilj_80cm`, `ikea_praktlysing_100cm`, `ikea_tredansen_120cm` etc. All five metric widths have keys `_60cm`, `_80cm`, `_100cm`, `_120cm`, `_140cm`; US legacy variants use `_23in`, `_27in`, `_30in`, `_32in`, `_34in`, `_36in`, `_38in`, `_48in`. 44 physical front options including exact metric and imperial ratios; options represent genuine marketed historical models, not present-day stock. IKEA [confirmed PRAKTLYSING and TREDANSEN discontinued in autumn 2025](https://www.ikea.com/se/en/customer-service/knowledge/articles/7420d994-7bc6-47ef-93ca-bbb82e4bcef1.html). Four exact Zigbee models have published cover state/position support. With Zigbee2MQTT, ensure HA receives actual reports (do not have the integration optimistically echo set positions; see the model's `cover_position_tilt_disable_report` option). This card observes HA's current position, not desired target or command; cannot independently validate whether the source has echoed a requested value.

## Mapping actual HA telemetry

A normal shade maps one existing `cover` entity (e.g. from Matter or Zigbee2MQTT), using only genuine numeric `current_position` in range 0–100 on available states. No open/closed position is guessed, even if the entity reports open or closed; position may be missing. Unavailable/invalid/missing attributes show a neutral unknown illustration, never an assumed fully-open or closed shade. The face moves only between observed positions; reported `opening`/`closing` shows the actual state badge without continuous motor movement or inferred velocity. The short CSS transition interpolates between observations; reduced motion and `animations: false` disable it. The neutral pane is illustrative, not a measurement of sunlight.

```yaml
type: custom:appliance-roller-shutter-card
model: eve_cm_03_e
entity: cover.living_room_blind
shade_width_cm: 120           # Eve custom assembled blind; optional exact physical dimensions
shade_height_cm: 150
color: "#c9bfae"              # optional actual fabric colour (hex)
```

For Venetian models use `custom:appliance-venetian-blind-card` and the independent reported `current_tilt_position` (0 closed, 100 open, as defined by HA). This renders schematic slat openness, not degrees, mirrored direction or an angle inferred from lift. If lift or tilt is unknown, the complete geometry remains unknown and the independently available value can still be shown as a number. No native use of the legacy `tilt_from_position` inference. A tilt-only device without genuine lift is held out of precise geometry rather than assuming deployed position.

```yaml
type: custom:appliance-venetian-blind-card
model: eve_cm_06_e_v
entity: cover.venetian_blind
```

For Eve TDBU **check both actual entities and full-window calibration first**. Only enable the absolute-coordinate option when each distinct rail's reported `current_position` really represents its absolute full-window coordinate (100 top, 0 bottom) and the identified pair corresponds to the one actual shade. The separate entries must not report relative coordinates or target position. The [Motionblinds Wi-Fi integration documentation](https://www.home-assistant.io/integrations/motion_blinds/#top-down-bottom-up-tdbu-blinds) explicitly warns that its regular positions are relative to the other rail; do not use those relative entities with this option. If absolute coordinates are not genuinely available, the drawing must stay unknown. Incomplete, invalid, crossing rail coordinates, or duplicate entity IDs are rejected, not clamped, combined or moved. The top/bottom percentage tiles are individual reported readings, and the status badge follows top/bottom order.

```yaml
type: custom:appliance-roller-shutter-card
model: eve_cm_08_e_tdbu
entity_top_rail: cover.middle_rail
entity_bottom_rail: cover.bottom_rail
shade_rails_absolute: true     # ONLY after actual full-window rail coordinates verified
```

IKEA actual size is locked to the chosen historic model; the width/height/fabric options apply only to custom Eve shades. Native model selections deliberately ignore legacy alternate commands, controls/sliders, external synthetic states, and user-defined extra controls/tiles; they have no action handlers or automatic movement. Explicit wrong-card native model selection stays read-only rather than falling back to an actuator scene. The default/generic/Somfy modes are not changed.

## Verification

Exact tested upstream `bb33a53b6a5d91c4eeb1e01039094c4a86b93262`; rebase and full hosted CI required before an eventual upstream PR. This independent batch does not duplicate any existing shutter or Somfy model. Focused browser checks of all new native choices alongside legacy shutter scenes, actual Chromium normal/compact/reduced visuals and real captured position transitions, deterministic build, all 20 locale files and Portuguese checks. Simulated HA data only, no live motor/access or service calls.

![Animated front, real rendered position updates](native-shade-states.gif)
