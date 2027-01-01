# Midea and Comfee — exact regional climate drawing options

These are original front-on device illustrations, selected manually in the existing portable AC and dehumidifier cards. They do **not** add a new integration, auto-discovery, switches, power-based inference, control commands, guessed compressor / fan / airflow animations, or fake water levels. The dot and animated halo are a **card status marker**, not an appliance LED. Colours distinguish the selected HVAC mode; they do not imply actual compressor activity. The physical front stays still. Missing, malformed or unavailable data is not fabricated; reduced motion suppresses repeated animation. Existing generic and LG options are unchanged.

![Actual rendered native model state markers](midea-comfee-native.gif)

## Manual bindings

```yaml
type: custom:appliance-portable-ac-card
model: midea_portasplit
entity: climate.your_portasplit
```

```yaml
type: custom:appliance-dehumidifier-card
model: comfee_mddf_20den7_wf
entity: humidifier.your_dehumidifier
tank_full: binary_sensor.your_tank_full # optional, only a dedicated reported binary_sensor
```

Read-only climate state (selected cool/dry/fan_only/auto; heat/heat_cool only on PortaSplit), reported current_temperature and target temperature separately when HA reports them with a valid temperature unit. No interpretation of hvac_action. For humidifier, on/off is reported enablement, not active dehumidification; current_humidity and humidity are independent measured/target values. Optional explicit tank full is the only tank alert; no level, pump or drying inference. Unknown or unavailable states and invalid/missing values are omitted; repeated pulse is disabled by animations: false or system reduced-motion. No new default or configurable actuator controls in these exact native profiles; clicking the physical artwork only opens HA more-info.

## UK and EU exact front / integration ledger

| Model key | Model and finish | Exact OEM front and geographical evidence | HA compatibility evidence |
| --- | --- | --- | --- |
| midea_portasplit | Midea PortaSplit (white/silver indoor housing, UK/EU) | [UK OEM product](https://www.midea.com/uk/air-treatment/porta-split-air-conditioner.portasplit), [UK manual](https://www.midea.com/content/dam/midea-aem/uk/air-treatment/porta-split-air-conditioner/Portasplit-User-Manual-ENG.pdf), [OEM front photo](https://www.midea.com/content/dam/midea-aem/de/klimatisieren-heizen/portasplit/Handbuch-DE.pdf#page=1) | [Owner Midea LAN report #971](https://github.com/wuwentao/midea_ac_lan/issues/971), [official HA Midea](https://www.home-assistant.io/integrations/midea/) |
| comfee_smart_cool_7000_1 | Comfee Smart Cool 7000-1 (white, Germany/EU) | [Exact datasheet](https://www.feelcomfee.com/content/dam/comfee-aem/de/produkte/klimatisieren-heizen/mobile-klimaanlage-smart-cool-7000-1/Smart-Cool-7000-1-Datenblatt.pdf), [manual front](https://www.feelcomfee.com/content/dam/comfee-aem/de/produkte/klimatisieren-heizen/mobile-klimaanlage-smart-cool-7000-1/Smart-Cool-7000-1-UMl.pdf#page=24) | [Owner ESPHome connection](https://community.home-assistant.io/t/midea-branded-ac-s-with-esphome-no-cloud/265236/1357), [owner published configuration](https://github.com/ezcGman/mideahvac-dongle/blob/734de37e9b3fd7be697a360407e9a440cd6276b8/esphome/esph-comfee-7000-ac-esp12f.yaml) |
| comfee_mpph_08crn7 | Comfee MPPH-08CRN7 (white, Germany/EU) | [Exact OEM](https://www.feelcomfee.com/de/produkte/klimatisieren-heizen/mpph-08crn7), [front and model series catalogue](https://www.feelcomfee.com/content/dam/comfee-aem/de/katalog/comfee-klimakatalog-2024-din-a4-v2-lores.pdf#page=12) | [Owner/ESPHome known working model list](https://community.home-assistant.io/t/midea-a-c-and-esphome-component-list-of-all-known-working-models-and-manufacturers/320784); conditional on an existing working climate entity; not a factory Wi-Fi claim. |
| comfee_mddf_16den7_wf | Comfee MDDF-16DEN7-WF (white, EU) | [OEM model](https://www.feelcomfee.com/de/produkte/klimatisieren-heizen/mddf-16den7-wf), [front catalogue](https://www.feelcomfee.com/content/dam/comfee-aem/de/katalog/comfee-klimakatalog-2024-din-a4-v2-lores.pdf#page=31) | [Midea LAN compatibility list](https://github.com/nbogojevic/homeassistant-midea-air-appliances-lan), [official Midea integration](https://www.home-assistant.io/integrations/midea/), documented supported family, not physical test. |
| comfee_mddf_20den7_wf | Comfee MDDF-20DEN7-WF (white, EU) | [OEM exact](https://www.feelcomfee.com/de/produkte/klimatisieren-heizen/mddf-20den7-wf), [front catalogue](https://www.feelcomfee.com/content/dam/comfee-aem/de/katalog/comfee-klimakatalog-2024-din-a4-v2-lores.pdf#page=31) | [Midea LAN compatibility list](https://github.com/nbogojevic/homeassistant-midea-air-appliances-lan) lists owner-tested exact 20L. |

The Comfee portable fronts share the verified family silhouette. PortaSplit depicts only the indoor console with textured silver upper front; no guessed installation or outdoor-unit animation. Do not modify hardware to use these cards; map only an already provisioned working entity.

## North American exact regional options

These are **not** UK product equivalents; do not equate model prefixes or account region. Midea U/window models are indoor faces only and no window/fittings/sash are drawn. The US CPSC published a [Midea U/U+ recall](https://www.cpsc.gov/Recalls/2025/Midea-Recalls-About-1-7-Million-U-and-U-Window-Air-Conditioners-Due-to-Risk-of-Mold-Exposure); owners should follow the manufacturer/CPSC instructions for their exact units. The card is monitor-only and does not certify safe operation or recall status.

| Model key | OEM SKU/finish | Exact OEM art | HA compatibility |
| --- | --- | --- | --- |
| midea_mp12svkba3rhm | DUO MP12SVKBA3RHM black (Canada) | [OEM](https://www.midea.com/ca/cooling/portable-air-conditioners/duo-smart-portable-air-conditioner7.mp12svkba3rhm) | [Owner integration #449](https://github.com/mill1000/midea-ac-py/issues/449); hvac_action explicitly not used. |
| midea_maw08u1qwt | MAW08U1QWT white (US) | [OEM](https://www.midea.com/us/store/cooling-and-heating/window-air-conditioners/u-shaped-air-conditioner-ultra-quiet.maw08u1qwt) | [CSA Matter cert](https://csa-iot.org/csa_product/midea-window-air-conditioner-23/) |
| midea_maw10u1qwt | MAW10U1QWT white (US) | [OEM](https://www.midea.com/us/store/cooling-and-heating/window-air-conditioners/u-shaped-air-conditioner-ultra-quiet.maw10u1qwt) | [CSA Matter cert](https://csa-iot.org/csa_product/midea-window-air-conditioner-24/) |
| midea_maw12av1qwt_c | MAW12AV1QWT-C white (US) | [OEM](https://www.midea.com/us/store/cooling-and-heating/window-air-conditioners/midea-12-000-btu-doe-u-shaped-smart-window-air-conditioner.maw12av1qwt-c) | [CSA Matter cert](https://csa-iot.org/csa_product/midea-window-air-conditioner-43/) |
| midea_mad20s1qwt | MAD20S1QWT white (US) | [OEM](https://www.midea.com/us/store/cooling-and-heating/dehumidifiers/midea-cube-20-pt-dehumidifier-for-basement--room--or-garage---co.mad20s1qwt) | Cube 20-pint family documented by [Midea LAN](https://github.com/nbogojevic/homeassistant-midea-air-appliances-lan) |
| midea_mad35s1qwt | MAD35S1QWT white (US) | [OEM](https://www.midea.com/us/store/cooling-and-heating/dehumidifiers/midea-cube-20-pt-dehumidifier-for-basement--room--or-garage---co.mad35s1qwt) | Cube 35-pint family documented by Midea LAN |
| midea_mad50s1qwt | MAD50S1QWT white (US) | [OEM](https://www.midea.com/us/store/cooling-and-heating/dehumidifiers/midea-cube-20-pt-dehumidifier-for-basement--room--or-garage---co.mad50s1qwt) | Cube 50-pint family documented by Midea LAN; [HA issue #197940](https://github.com/home-assistant/core/issues/197940) reports actual A1 telemetry limitations |
| midea_mad50ps1qwt | MAD50PS1QWT white pump (US) | [OEM](https://www.midea.com/us/store/cooling-and-heating/dehumidifiers/midea-cube-50-pt-dehumidifier-for-basement--room--or-garage---co.mad50ps1qwt) | [Exact model documented](https://github.com/wuwentao/midea_ac_lan/blob/main/doc/A1.md) |
| midea_mad35ps1qgr | MAD35PS1QGR dark grey pump (US) | [OEM](https://www.midea.com/us/Heating_Cooling/Dehumidifiers/cube-35-pt--covers-up-to-3-500-sq--ft--dehumidifier-for-room--ba.mad35ps1qgr) | Cube 35-pint family documented by Midea LAN; no independent physical test of this finish |

The U certified variants require valid supported Matter firmware and a real provisioned climate entity; [HA Matter](https://www.home-assistant.io/integrations/matter/) supports thermostat entities. Cube front artwork is the fixed extended configuration inspired by the [OEM user manual](https://api-content-aem.midea.com/content/dam/midea-aem/us/air-conditioners/dehumidifiers/35-pint-cube-dehumidifier-mad35s1qwt/cube-dehumidifier-user-manual.pdf), with a static water viewing window; the card does **not** determine nested vs extended. Identical verified physical shell/finish variants share front artwork, not model identity.

### Scope and holds

Official [Midea climate](https://github.com/home-assistant/core/blob/dev/homeassistant/components/midea/climate.py), [humidifier](https://github.com/home-assistant/core/blob/dev/homeassistant/components/midea/humidifier.py) and [binary sensor](https://github.com/home-assistant/core/blob/dev/homeassistant/components/midea/binary_sensor.py) implementation defines the entity contract. Family-level compatibility does not prove every firmware/protocol revision; legacy Midea LAN notes Tuya variants. No account or appliance was contacted/tested. UK MDDQ-10DEN7-QA3, MDDQ-12DEN7-QA3, MDDQ1-12DEN7-QA3 and MDDF2-16DEN7-UK remain unverified for exact HA integration. CDDF7-20DEN7-WFI has reported setup failure; MAD50PS1QGR finish ambiguous in OEM listing; MAW12U1QWT and other similar SKU suffixes not confirmed for exact Matter certification. All are held rather than guessed. This is a bounded verified regional model slice, not a claim of worldwide completeness.
