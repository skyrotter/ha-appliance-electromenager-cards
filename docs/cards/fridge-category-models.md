# Refrigerator card: verified manufacturer-specific fronts

This candidate consolidates the actual existing refrigerator card, not standalone freezer or wine-cooler cards. There are 43 new exact model choices, 12 unchanged legacy selections (55 total), and five additional actual Samsung side views.

| Manufacturer | Exact model choices | Verified sources and data mapping |
|---|---:|---|
| LG ThinQ | 5 | [LG exact refrigerators](lg-thinq-exact-fridges.md) |
| Bosch | 13 | [Bosch connected cooling](bosch-uk-cooling.md) |
| Siemens | 8 | [Siemens connected cooling](siemens-cooling.md), refrigerator rows only |
| Electrolux | 2 | [Electrolux EHE6899](aeg-electrolux-fridges.md) |
| Samsung | 5 | [Samsung RS70F](samsung-rs70f.md) |
| Haier | 7 | [Haier hOn refrigerator data](haier-hon-fridges.md) |
| Candy and Hoover | 3 | [Candy/Hoover refrigerator references](candy-hoover-hon-fridges.md) |

All prior refrigerator geometry, exact OEM finish and optional verified view choices remain. Integrated refrigerator customer cabinet panels are not claimed to be factory finishes. The original brand guides and GIFs remain available; mixed cooling donor docs explicitly distinguish freezer-only and refrigerator scope.

![Actual refrigerator report state demonstration](../fridge-category-native-states.gif)

## Actual Home Assistant data, by integration

- LG ThinQ: actual aggregate door contact and number-entity setpoints only. No inference of which physical door opened, measured temperature, compressor, ice or motion. Independently measured power may be displayed but never drives a compressor cue.
- Bosch/Siemens Home Connect: actual temperature vs target, genuine connection and door report; individual known leaves may open, but an aggregate multi-door report does not imply a specific physical door. Cooling indicator requires explicit reported cooling/compressor state, not wattage, connection or selected setpoint.
- Electrolux: actual per-compartment operation/door/target reports; independent compartment badges. No guessed internal moving mechanism, physical leaf, measured temperature from target, or generated controls.
- Samsung: actual door contacts, measured compatible sensors and separately reported Power Cool / Power Freeze. Actual optional front/side geometry preserves the verified model view; no guessed dispensing, internal food, compressor state from watts, or generated master switch.
- Haier, Candy and Hoover hOn: explicit manually mapped quick-mode running-class and door-class binary sensors, real measured temperature sensors and separate number targets; aggregate contacts never pick a physical leaf. Quick mode is not a measured compressor/fan state.

Reported off, idle, unavailable and unknown remain distinguishable. Wrong-domain or invalid measurement data is not converted into an actual reading. All manufacturer-specific motion is based on actual reports and honors reduced motion / animations:false. Explicit manual mapping is retained; source guides describe verified integration limitations. The actual built card was tested using mock HA states, not live appliances.

## Release boundary

This category includes #1197 LG and only the refrigerator parts of #1172 Bosch, #1175 Siemens, #1179 AEG/Electrolux, #1184 Samsung, #1185 Haier and the staged Candy/Hoover hOn branch. Standalone drawer/chest freezers, wine coolers, ovens, dishwasher, hob/hood and coffee scopes remain separate and must not be dropped or double-submitted. Reconcile any already merged material before opening the eventual single refrigerator-category PR.
