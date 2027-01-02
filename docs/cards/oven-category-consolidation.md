# Oven cards — verified model and finish choices

126 source-backed native models are available in one existing oven card category. The manufacturer ranges retain their precise original model keys, physical front geometry, OEM evidence and reported entity contracts. The existing generic drawing and eight existing LG/Siemens/NEFF choices remain available (130 total selector choices, including the existing Bosch model now additionally supporting the exact operation report). This is a bounded verified catalog, not all manufactured ovens.

| Verified range | Model choices | Details / source evidence |
|---|---:|---|
| Bosch Home Connect Series 8 and Series 6 double | 15 | [Series 8](bosch-series8-ovens.md) · [double](bosch-uk-double-oven.md) |
| Bosch Serie 8 Germany | 5 | [German HBG models](bosch-hbg-de.md) |
| Siemens iQ500/iQ700 | 28 | [Siemens oven fronts](siemens-ovens.md) |
| AEG and Electrolux | 31 | [AEG and Electrolux oven fronts](aeg-electrolux-ovens.md) |
| Samsung Bespoke Satin Beige | 2 | [European oven pair](samsung-bespoke-ovens.md) |
| Haier and Hoover hOn | 2 | [hOn oven models](hon-oven-models.md) |
| Gaggenau Home Connect | 42 | [Gaggenau model and finish ledger](gaggenau-ovens.md) |
| Whirlpool Core | 1 | [US exact oven](whirlpool-oven.md) |
| **Total** | **126** | |

Native cards are read-only. Real operation reports, optional temperature/target and explicitly exposed cavity reports drive highlighting. An on/off report is not a heater/fan, power alone is not a program, missing measurements are not invented, and no appliance remote-start, heat-adjustment or relay command is introduced. The Bosch double and Samsung paired cavity models use separate explicit states; one running cavity does not prove the other is running. Exact front art is retained in both normal and compact displays. Existing generic side/double choices remain for older legacy model configurations; the two named exact dual-capable native fronts have their own reported-state semantics.

[Representative actual 25 fps browser capture](../roadmap-oven-category-motion.gif). The browser uses simulated entity values to test the built card, not live paired appliances. Motion is a symbolic cue for the reported program, not a simulation of the heating element or convection fan; reduced-motion and animations-off are supported.

## Integration / release sequencing

This is the oven-only extraction from mixed proposals #1172 (Bosch), #1175 (Siemens/NEFF), #1179 (AEG/Electrolux), #1184 (Samsung) and #1185 (Haier), plus the separately verified staged Candy/Hoover, Gaggenau and Whirlpool proposals. Only oven models are included. No other category is duplicated or removed from their original branches. Their remaining scopes stay open until safely consolidated/rebased; reconcile shared configuration, translations and regenerated distribution before an upstream category PR, and do not merge duplicate oven portions. Initial base is exact upstream 9838668c44fc2aeaab934764758b5053ac833c82, version 1.308.0. No user-created version bump.
