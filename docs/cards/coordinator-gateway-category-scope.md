# Coordinator and gateway category integration

Combines two existing card types without introducing a new card or copying unrelated mixed donor material.

- Gateway: Home Assistant Connect ZWA-2, Shelly BLU Gateway, Shelly BLU Gateway Gen3 and Shelly IR Controller Gen4 (all four front views plus genuine optional three Shelly side views).
- Zigbee coordinator: Home Assistant Connect ZBT-1, ZBT-2; SMLIGHT SLZB-06M, SLZB-06P7, SLZB-07; SONOFF ZBDongle-E/P, Dongle-MP10/PP10/M/LMG21/PMG24 and ZBBridge-P. The original generic SLZB-06 and all upstream gateway models and controls are retained.

Select the card kind and exact model manually. Read-only exact views reflect explicit native controller status, dedicated bridge connectivity, measured native diagnostics, manually mapped gateway reachability, or ZBBridge-P RSSI as applicable. See the per-card guides for exact entity scope and hardware sources. No claims of hardware state from another network node, radio power or actual physical LED activity; diagnostic symbols and exterior link cues are not RF animations. Existing generic features remain available. No new automatic service commands.

## Sources and evidence

Exact original PR #1206 source revision 9267a1ff9d4b8e628b22444ebbe5727c6c82bb33 is retained in ancestry. The verified gateway and Zigbee category source stages 14ddd544d144d607579327aa46c0e8af03b53931 and d7f66ac09f1faa86cf8ada22a17ea9f4ffe2db5b are integrated on upstream 9838668c44fc2aeaab934764758b5053ac833c82 (version 1.308.0). No unrelated Shelly or SONOFF card slices are included. Original source-backed guides and historical animations remain intact.

The integrated actual distribution was rendered with simulated HA reports, not paired hardware: 400 gallery observations across 20 model views at 329px normal and 160px compact, both normal and reduced motion, five reported input scenarios. All 200 narrow observations contained real physical artwork (minimum SVG 130 × 98px and physical outline 34 × 27px). Shelly compact SVG auto-height is corrected without changing generic artwork. Native controls remain blocked in the simulated probes.

![Actual narrow compact fronts and reported diagnostic states](../coordinator-gateway-160px-fronts.png)

- [Gateway card and mapping](gateway.md), [actual gateway state demo](../gateway-consolidated.gif).
- [Zigbee coordinator card and mapping](zigbee-coordinator.md), [exact native source and OEM provenance](coordinator-exact.md), [actual Zigbee state demo](../zigbee-consolidated.gif).


Actual targeted combined browser: 707/707 official assertions; 21 gateway and 128 coordinator compiled static predicates; generated build and all 20 locale/Portuguese validations passed. Hosted full validation remains pending eventual upstream submission.
