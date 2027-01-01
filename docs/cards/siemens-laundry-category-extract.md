# Category evidence: siemens-laundry

## Siemens iQ500 / iQ700 – native Home Connect front views

<p align="center"><img src="../siemens-laundry-native.gif" width="329" alt="Siemens native laundry card actual Home Connect run-state cue"></p>

These exact SKUs were listed in the Siemens GB [Home Connect washing-machine catalogue](https://www.siemens-home.bsh-group.com/uk/en/mkt-category/laundry-care/washing-machines?f_facet_convenience_filtergroup_mo=homeconnectable), [dryer catalogue](https://www.siemens-home.bsh-group.com/uk/en/mkt-category/laundry-care/tumble-dryers?f_facet_convenience_filtergroup_mo=homeconnectable) and [washer-dryer catalogue](https://www.siemens-home.bsh-group.com/uk/en/mkt-category/laundry-care/washer-dryers?configOverride_crossAppsConfigurations.commerce.commercePlatform=COMMERCETOOLS&qfeatures=homeconnectable), as checked 1 January 2027. Each individual manufacturer product specification confirms **Home Connect = Yes** and its own official front photograph. Model choices with genuinely identical fascia/finish share their front artwork; SKU identity is preserved. The washer-dryer catalogue does not publish a colour trade name for WN54C2ATGB, so the OEM metallic-grey appearance is described without claiming one.

| Card | Manufacturer model | Colour | `model` |
|---|---|---|---|
| `washer` | [iQ700 WG66B2A2GB](https://www.siemens-home.bsh-group.com/uk/en/mkt-product/laundry-care/washing-machines/front-loader-washing-machines/WG66B2A2GB) | White | `siemens_wg66b2a2gb` |
| `washer` | [iQ700 WG66B2A3GB](https://www.siemens-home.bsh-group.com/uk/en/mkt-product/laundry-care/washing-machines/front-loader-washing-machines/WG66B2A3GB) | Silver inox | `siemens_wg66b2a3gb` |
| `washer` | [iQ500 WG56H2A9GB](https://www.siemens-home.bsh-group.com/uk/en/mkt-product/laundry-care/washing-machines/front-loader-washing-machines/WG56H2A9GB) | White | `siemens_wg56h2a9gb` |
| `washer` | [iQ500 WG56H2AXGB](https://www.siemens-home.bsh-group.com/uk/en/mkt-product/laundry-care/washing-machines/front-loader-washing-machines/WG56H2AXGB) | Silver inox | `siemens_wg56h2axgb` |
| `washer` | [iQ700 WG56B2A3GB](https://www.siemens-home.bsh-group.com/uk/en/mkt-product/laundry-care/washing-machines/front-loader-washing-machines/WG56B2A3GB) | Silver inox | `siemens_wg56b2a3gb` |
| `washer` | [iQ700 WG66B2A1GB](https://www.siemens-home.bsh-group.com/uk/en/mkt-product/laundry-care/washing-machines/front-loader-washing-machines/WG66B2A1GB) | White | `siemens_wg66b2a1gb` |
| `washer` | [iQ700 WG66B2AXGB](https://www.siemens-home.bsh-group.com/uk/en/mkt-product/laundry-care/washing-machines/front-loader-washing-machines/WG66B2AXGB) | Silver inox | `siemens_wg66b2axgb` |
| `washer-dryer` | [iQ700 WN54C2ATGB](https://www.siemens-home.bsh-group.com/uk/en/mkt-product/laundry-care/washer-dryers/wash-dryers/WN54C2ATGB) | Metallic grey (OEM appearance; no colour trade name published) | `siemens_wn54c2atgb` |
| `dryer` | [iQ700 WR47B2CSGB](https://www.siemens-home.bsh-group.com/uk/en/mkt-product/laundry-care/tumble-dryers/heat-pump-tumble-dryers/WR47B2CSGB) | Silver inox | `siemens_wr47b2csgb` |
| `dryer` | [iQ700 WR47B2C9GB](https://www.siemens-home.bsh-group.com/uk/en/mkt-product/laundry-care/tumble-dryers/heat-pump-tumble-dryers/WR47B2C9GB) | White | `siemens_wr47b2c9gb` |
| `dryer` | [iQ500 WQ46H2D9GB](https://www.siemens-home.bsh-group.com/uk/en/mkt-product/laundry-care/tumble-dryers/heat-pump-tumble-dryers/WQ46H2D9GB) | White | `siemens_wq46h2d9gb` |
| `dryer` | [iQ500 WQ46H2DXGB](https://www.siemens-home.bsh-group.com/uk/en/mkt-product/laundry-care/tumble-dryers/heat-pump-tumble-dryers/WQ46H2DXGB) | Silver inox | `siemens_wq46h2dxgb` |
| `dryer` | [iQ500 WQ46H2D9IE](https://www.siemens-home.bsh-group.com/uk/en/mkt-product/laundry-care/tumble-dryers/heat-pump-tumble-dryers/WQ46H2D9IE) | White (IE SKU on UK catalogue) | `siemens_wq46h2d9ie` |

**Excluded:** WN54G1A1GB, WN34A1U8GB, WK14D490GB, WK14D260GB, WI14W502GB, WG56G2Z4GB and WG46G2Z4GB explicitly report Home Connect = No; other unverified models/region variants are not assumed connected. The current filtered catalogue is not an exhaustive historical or global product list.

The official [Home Assistant Home Connect integration](https://www.home-assistant.io/integrations/home_connect/) exposes Connectivity, Operation state, Door state, Active program, Program progress and Finish time where supported. Explicitly map only your appliance's actual entities. The selected-program control is not an active program; don't map it to `program`. Progress and finish time may not be available on every device and are displayed only while the operation state is `run`. No estimates or power-derived detection are used for these drawings. The external teal activity cue animates only on a reported running state (not when the door also reports open). Ready/finished use a green cue, delayed start purple, pause/action required/aborting amber, error red, and unknown/idle neutral. The external door glyph reflects only reported open/closed/locked, and becomes neutral when unavailable. There is no inferred drum rotation, wash/rinse/dry phase, water, heat, actual panel text, load, lock action or remote-start control.

```yaml
type: custom:appliance-washer-card  # or appliance-washer-dryer-card / appliance-dryer-card
model: siemens_wg66b2a2gb
entity: sensor.washer_operation_state
sl_connection: binary_sensor.washer_connectivity
door: sensor.washer_door_state               # optional
program: select.washer_active_program        # optional, read only
progress: sensor.washer_program_progress     # optional, percent
remaining: sensor.washer_finish_time         # optional, timestamp
```

The exact SKU implies its finish; the legacy `finish` and `view: side` selections cannot override these front drawings. Without connectivity and known operation status, the model reports unavailable and does not retain running/progress/door animation. The generic smart-plug and LG models retain their existing behaviour. Native drawings never provide a default switch, start/stop, heat, unload action or door control. Reduced-motion preferences and `animations: false` make the cue static. Evidence is the manufacturer's specs, the integration documentation, and browser fixtures; no individual Home Connect account or appliance hardware was tested.
