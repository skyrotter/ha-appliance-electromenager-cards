# GoodWe individual inverter fronts

These exact model choices are original front drawings of the white OEM cabinet, not photos. The physical screen, control panel, LED and battery bars remain neutral. The separate cyan AC glyph pulses only when a valid explicitly mapped AC measurement is nonzero and the model's native work mode permits it; if no status sensor is mapped, measured AC can pulse with unknown status. PV input is independent: it never substitutes for AC. No site flows, generation origin, grid export/import, charge/discharge, battery identity or automatic electrical controls are inferred. Native reported status is shown verbatim for recognized modes. Reduced motion and the animations toggle stop motion.

| Model key | Exact OEM model | Front W×H mm | Compatibility evidence |
|---|---|---:|---|
| goodwe_gw5k_et | GW5K-ET | 415×516 | HA ET family, confirm local sensors |
| goodwe_gw8k_et | GW8K-ET | 415×516 | HA ET family and [owner PV readings](https://github.com/marcelblijleven/goodwe/issues/10) |
| goodwe_gw10k_et | GW10K-ET | 415×516 | GoodWe library ET fixture |
| goodwe_gw20k_et | GW20K-ET | 520×660 | ET fixture |
| goodwe_gw25k_et | GW25K-ET | 520×660 | ET fixture |
| goodwe_gw29_9k_et | GW29.9K-ET | 520×660 | ET fixture GW29K9-ET, rated power 29,900 W |
| goodwe_gw6000_eh | GW6000-EH | 354×433 | ET fixture |
| goodwe_gw5048d_es | GW5048D-ES | 516×440 | ES fixture |
| goodwe_gw5048_em | GW5048-EM | 347×432 | ES fixture |
| goodwe_gw8k_dt | GW8K-DT | 354×433 | DT fixture |
| goodwe_gw17kt_dt | GW17KT-DT | 415×511 | DT fixture (filename GW17K-DT; decoded model GW17KT-DT) |
| goodwe_gw20k_sdt_20 | GW20K-SDT-20, LCD artwork | 415×511 | DT fixture |
| goodwe_gw5000d_ns | GW5000D-NS | 354×433 | DT runtime fixture |
| goodwe_gw3000_xs | GW3000-XS | 295×230 | XS family official HA support and [exact model local library owner report](https://github.com/marcelblijleven/goodwe/issues/140), not a model runtime fixture |

Family silhouettes are deliberately shared where the manufacturer uses the same cabinet. Each title identifies the exact model. OEM marks ET PLUS+, EH, ES, EM, SDT G2 PLUS+, DNS and XS as phase-out products; these artwork options are intended for existing compatible installed inverters, not a claim of new stock, all regional models or every firmware. GW20K-SDT-20 includes an LCD artwork option; other undocumented front variants are held.

## GW5K-ET and GW8K-ET

Choose the white front matching the label on the inverter. The [GoodWe ET catalogue](https://emea.goodwe.com/et-plus-series-three-phase-hybrid-solar-inverter) lists both codes. The [original 5, 8 and 10 kW series](https://emea.goodwe.com/ie/compact-and-powerful-goodwe-et-series-delivers-independence-and-non-stop-energy) shares a 415 × 516 mm face, so all three use the same original drawing.

[Home Assistant supports the ET family](https://www.home-assistant.io/integrations/goodwe/). Confirm that your inverter exposes [PV Power and Total Power](https://github.com/marcelblijleven/goodwe/blob/v0.4.10/goodwe/et.py#L37-L73) and [Work Mode](https://github.com/marcelblijleven/goodwe/blob/v0.4.10/goodwe/et.py#L140) before mapping the three fields below. Use `goodwe_gw5k_et` or `goodwe_gw8k_et` in place of the example model. Firmware and communication modules matter, as shown by an [older GW5K-ET connection report](https://github.com/mletenay/home-assistant-goodwe-inverter/issues/25). Neither rating was tested on physical hardware.

![Chromium with reduced motion at 320 and 160 px, synthetic normal readings above and unavailable below](goodwe-et-fronts.png)

## Native measured entities

Use the [native Home Assistant GoodWe integration](https://www.home-assistant.io/integrations/goodwe/) for your exact individual inverter and select its actual sensors manually. Runtime support depends on model/dongle/ARM firmware. The dependency in HA Core 2026.12.4 is [goodwe v0.4.10](https://github.com/marcelblijleven/goodwe/tree/v0.4.10).

| Native protocol family | AC mapped entity | Optional PV inputs mapped entity | Status mapped entity |
|---|---|---|---|
| ET/EH | Total Power (native ID `total_inverter_power`) | PV Power (`ppv`) | Work Mode (`work_mode_label`) |
| ES/EM | Total Power (`total_power`) | PV Power (`ppv`) | Work Mode (`grid_mode_label`, not Energy Mode) |
| DT/DNS/XS | Total Power (`total_inverter_power`) | PV Power (`ppv`) | Work Mode (`work_mode_label`) |

Only use native individual inverter data, never a site meter Active Power, total site generation, battery input or grid balance. The native library reports PV Power using the individual inverter's measured string inputs. The card accepts W/kW/MW and displays W; negative AC is kept as reported without interpreting its direction, PV must be nonnegative. Unknown, unavailable, incompatible units/classes and malformed values remain missing. The only cue is the AC activity symbol, not physical lamp state. Explicit unrecognized/fault/wait/check/flash work modes do not animate even if AC is nonzero. Actual hardware has not been tested here.

```yaml
type: custom:appliance-solar-house-card
model: goodwe_gw10k_et
entity_inverter_ac_power: sensor.my_goodwe_total_power
entity_inverter_pv_power: sensor.my_goodwe_pv_power
entity_inverter_status: sensor.my_goodwe_work_mode
```

Substitute your own exact entities. Individual PV and AC can differ, so the separate measured values are displayed without computing balances. The optional PV tile must be explicitly mapped. The editor does not add battery or whole-house controls.

## Battery scope and exclusions

The existing GoodWe integration reports battery telemetry via the paired inverter, not automatically exact battery model or individual module/stack. OEM [Lynx Home F](https://emea.goodwe.com/lynx-home-f-series-high-voltage-lithium-battery) and [F Plus+](https://emea.goodwe.com/lynxf-plus) have modular configurations; [dual-bus owner report #135](https://github.com/marcelblijleven/goodwe/issues/135) demonstrates BMS2 availability depends on model/firmware. [Community cloud telemetry report #219](https://github.com/TimSoethout/goodwe-sems-home-assistant/issues/219) also distinguishes device-level and station-level battery readings. We therefore hold standalone Lynx battery drawings rather than apply aggregate readings to exact module/stack artwork. The generic battery card can still represent correctly mapped measured values. Additional regional, newer ET/ES/XS and DT variants are held until their exact physical front and compatibility are established.

## OEM references

- [ET PLUS+](https://emea.goodwe.com/et-plus-series-three-phase-hybrid-solar-inverter), [ET original dimensions](https://emea.goodwe.com/ie/compact-and-powerful-goodwe-et-series-delivers-independence-and-non-stop-energy), [ET 20–30kW](https://emea.goodwe.com/et-15-30kw), [manual](https://emea.goodwe.com/Ftp/EN/Downloads/User%20Manual/GW_ET%2015-30kW_User%20Manual-EN.pdf).
- [EH](https://emea.goodwe.com/eh-series-single-phase-hybrid-solar-inverter), [ES](https://emea.goodwe.com/es-series-single-phase-hybrid-solar-inverter), [EM](https://emea.goodwe.com/em-series-single-phase-hybrid-solar-inverter).
- [SDT G2 Plus+](https://emea.goodwe.com/sdt-g2-plus), [SDT G2 manual](https://emea.goodwe.com/Ftp/EN/Downloads/User%20Manual/GW_SDT%20G2_User%20Manual-EN.pdf), [DNS](https://emea.goodwe.com/dns-series-single-phase-residential-solar-inverter), [XS](https://emea.goodwe.com/xs-series-single-phase-residential-solar-inverter).

The state galleries are actual browser renders using simulated HA readings: [ET group normal](roadmap-goodwe-01-normal.gif), [compact](roadmap-goodwe-01-split.gif); [EH/ES/EM/DT group normal](roadmap-goodwe-02-normal.gif), [compact](roadmap-goodwe-02-split.gif); [DT/DNS/XS group normal](roadmap-goodwe-03-normal.gif), [compact](roadmap-goodwe-03-split.gif). [25fps measured AC symbol](roadmap-goodwe-motion.gif).

### Compact native-status layout stability

The ES/EM long reported fault text (including "Inverter Severly Abnormal, 20 seconds to restart") now reserves the required actual badge space at every card width and font, without truncating the sensor report or moving the physical inverter artwork. The artwork is stationary as the state changes. No telemetry, model keys, actions or legacy site behavior changed.

![Actual Chromium before and after at 116, 190, and 329px: earlier native-label growth moved the physical portrait; corrected layout holds it stationary](../goodwe-compact-status-geometry.png)
