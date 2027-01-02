# Worx Landroid robot mower models (read-only)

Nine exact UK/EU Landroid mower SKUs, with original front-on and optional overhead illustrations in the [robot mower solo card](robots.md). Only reported Home Assistant activity and actual measured battery/error sensors are displayed. The shell, wheel treads, camera, physical panel and other hardware never animate in response to a reported activity. Animated status pulses and percentage transitions are dashboard telemetry, not proof of blade/wheel motion or mowing location.

<p align="center"><img src="../worx-landroid-states.gif" width="900" alt="Synthetic Landroid S300, WR141E overhead and L2000 card state reports"></p>
<p align="center"><img src="../worx-vision-states.gif" width="900" alt="Synthetic Vision M600, M800 overhead and L1600 card state reports"></p>

## Exact model choices

Use the front entry first for each SKU. The corresponding `_top` entry selects its overhead view. Omitting `model` keeps the existing generic drawing and controls. Both previews use synthetic Home Assistant states.

Factory orange-and-black shells are based on the official [UK Landroid range](https://uk.worx.com/landroid/landroid-models/), [UK Vision model range and photographs](https://uk.worx.com/landroid/vision-technology/) and exact EU product/manual sources below. Front views show the low nose/bumpers and fixed wheel tread; overhead views distinguish body shape, physical interface and rear wheel arrangement. Vision uses the dark split deck, silver bridge, orange accents and static camera housing shown in the factory imagery and shared Vision manual. Its lens does not represent video, detection, or safe operation.

| Model (SKU) | W × D × H mm | Front model | Overhead model | OEM specification |
|---|---|---|---|---|
| Landroid S300 (WR130E) | 361 × 507 × 205 | `worx_wr130e_front` | `worx_wr130e_top` | [WR130E](https://eu.worx.com/en/robot-mower-landroid-s-robot-mower-for-lawns-up-to-300-m2-wr130e/) |
| Landroid M500 / S400 (WR141E) | 404 × 558 × 205 | `worx_wr141e_front` | `worx_wr141e_top` | [WR141E](https://eu.worx.com/en/robot-mower-landroid-s-robot-mower-for-lawns-up-to-400-m2-wr141e/) |
| Landroid M700 (WR142E) | 404 × 558 × 205 | `worx_wr142e_front` | `worx_wr142e_top` | [WR142E](https://eu.worx.com/en/robot-mower-landroid-s-robot-mower-for-lawns-up-to-700-m2-wr142e/) |
| Landroid L1000 (WR147E.1) | 428 × 628 × 225 | `worx_wr147e1_front` | `worx_wr147e1_top` | [WR147E.1](https://eu.worx.com/en/landroid-classic-robot-lawn-mower-for-lawns-up-to-1000-m2-wr147e-1/) |
| Landroid L2000 (WR155E) | 445 × 630 × 225 | `worx_wr155e_front` | `worx_wr155e_top` | [WR155E](https://eu.worx.com/en/robot-mower-landroid-s-robot-mower-for-lawns-up-to-2000-m2-wr155e/) |
| Vision M600 (WR206E) | 460 × 626 × 265 | `worx_wr206e_front` | `worx_wr206e_top` | [WR206E](https://eu.worx.com/en/robot-mower-landroid-vision-ai-for-lawns-up-to-600-m2-wr206e/) |
| Vision M800 (WR208E) | 460 × 626 × 265 | `worx_wr208e_front` | `worx_wr208e_top` | [WR208E](https://eu.worx.com/en/robot-mower-landroid-vision-ai-for-lawns-up-to-800-m2-wr208e/) |
| Vision L1300 (WR213E) | 487 × 638 × 265 | `worx_wr213e_front` | `worx_wr213e_top` | [WR213E](https://eu.worx.com/en/robot-mower-landroid-vision-ai-for-lawns-up-to-1300-m2-wr213e/) |
| Vision L1600 (WR216E) | 487 × 638 × 265 | `worx_wr216e_front` | `worx_wr216e_top` | [WR216E](https://eu.worx.com/en/robot-mower-landroid-vision-ai-for-lawns-up-to-1600-m2-wr216e/) |

The WR141E and WR142E share OEM dimensions/bonnet geometry. The same is true of the respective Vision M600/M800 and L1300/L1600 pairs, so each has a selectable SKU without inventing aesthetic differences. WR141E is marketed in the UK range as M500 and recently in the EU as S400; the exact SKU takes precedence. Other stock variants such as WR147E without .1, L1500 WR153E, M500 Plus WR165E, WR167E, L800 WR148E, S250 WR168E, Vision S250 WR202E and newer Vision Cloud/4WD or optional ACS/GPS/headlight/third-party wheels are outside this verified artwork batch.

## Native read-only telemetry

The community [Landroid Cloud 7.2.0 manifest](https://github.com/MTrab/landroid_cloud/blob/fccf008329e600bdd0e1b9643549613ff95c9e4b/custom_components/landroid_cloud/manifest.json) pins pyworxcloud 6.5.0. Use an already configured integration and a functioning `lawn_mower` entity. The card only reads HA states. It does not connect to Worx. Choosing an illustration cannot establish a working connection or identify the mower.

Exact owner references for the classic models are [WR130E](https://github.com/MTrab/landroid_cloud/issues/1200), [WR141E](https://github.com/MTrab/landroid_cloud/issues/1137), [WR142E](https://github.com/MTrab/landroid_cloud/issues/890), [WR147E.1](https://github.com/MTrab/landroid_cloud/issues/989) and [WR155E](https://github.com/MTrab/landroid_cloud/issues/1368). The WR155E report describes an incorrect activity. The card cannot correct inaccurate upstream data.

Vision references include [WR206E](https://github.com/MTrab/landroid_cloud/issues/1289), [WR208E](https://github.com/MTrab/landroid_cloud/issues/784), [WR213E](https://github.com/MTrab/landroid_cloud/issues/662#issuecomment-2246995203) and [WR216E](https://github.com/MTrab/landroid_cloud/issues/833#issuecomment-2776869564). These reports include faults, including a WR216E setup failure. They document owners and exact hardware, without establishing successful telemetry for every SKU or firmware. All nine are manual artwork selections tested against synthetic entities. No hardware testing was performed.

The older built-in [Worx Landroid integration](https://www.home-assistant.io/integrations/worxlandroid/) only documents WG796E.1/WG797E; its sensor-only output is not what these cards use.

The actual community code defines `lawn_mower` translation key `mower` and maps vendor status to HA [activity](https://github.com/MTrab/landroid_cloud/blob/fccf008329e600bdd0e1b9643549613ff95c9e4b/custom_components/landroid_cloud/lawn_mower.py); its [sensor definitions](https://github.com/MTrab/landroid_cloud/blob/fccf008329e600bdd0e1b9643549613ff95c9e4b/custom_components/landroid_cloud/sensor.py) expose numerical battery percent and diagnostic enum error. Select one registered device for unambiguous auto-fill, or explicitly map those native entities. Examples only, substitute your real IDs.

```yaml
type: custom:appliance-robot-mower-solo-card
model: worx_wr206e_front
entity: lawn_mower.garden
entity_battery: sensor.garden_battery
entity_error: sensor.garden_error
```

| Actual `lawn_mower` state | Dashboard cue |
|---|---|
| mowing | Mowing, green pulse |
| returning | Returning, blue pulse |
| docked | Docked, steady green; not inferred charging |
| paused | Paused, steady amber |
| idle | Idle, steady neutral |
| error | Error, red; optional independent diagnostic error |
| unknown/missing/unavailable | Unknown/unavailable; stale percentage not shown |
| `starting`, `edgecut`, `zoning`, `searching_zone`, `escaped_digital_fence`, `rain_delayed` | HA-formatted activity or the reported token, static |
| Assumed or unrecognised activity | Unknown, with no battery or diagnostic carried over |

An optional error must be a real enum sensor. See the [activity and diagnostic codes](https://github.com/MTrab/landroid_cloud/blob/fccf008329e600bdd0e1b9643549613ff95c9e4b/custom_components/landroid_cloud/const.py). Unknown, unavailable, assumed and `no_error` diagnostics are suppressed. It is shown independently without claiming the mower stopped. Only mapped actual battery-class sensor values in units of percent, within 0–100, are presented; invalid, assumed and unavailable reports display a dash. No battery level is inferred from the lawn mower attributes. The image status and battery percentages are stylized dashboard overlays, not indications from the real mower LEDs. Normal, compact and reduced-motion layouts are supported.

No mow/start, pause, dock, stop, service calls, tap/hold actions, switch controls, dropdown controls, camera feed, zone map, route, boundary map, progress, rain sensor, scheduling, blade condition, safety or physical actuator commands are provided by these specific selections. The selected model is intentionally read-only even if stale legacy config includes commands or custom image. Other existing mower models retain their previous behavior. The card is not a safety monitor: cloud outages and stale vendor state can delay or hide updates.
