# Samsung connected kitchen: exact verified design checkpoint

This combined source-only checkpoint preserves the five UK RS70F and two EU Bespoke /U2 cooking model selectors from the independent ranges. Each uses the existing card category and actual user-selected HA entities. The state mapping is an illustration, not proof of physical compressor, heater, fan, dispenser or lighting operation. Both ranges retain independently reported state and manual entity mapping. Samsung oven models are monitor-only; no automatic switch, start, direct tap/hold service or extra controls. The fridge rapid modes read actual switches, never master power.

- [RS70F 5 exact models and OEM gallery sources](samsung-rs70f.md)
- [Bespoke 2 exact models and exact owner/adapter evidence](samsung-bespoke-ovens.md)

Combined picker retains all legacy LG, Bosch, Siemens and NEFF model entries. Device rules remain model-specific, including correct refresh when a different model is chosen on the same device. Existing generic and legacy model configs are not constrained by the new Samsung oven read-only guard. Front is default; RS70F optional verified side remains available, and the two new ovens fall back to verified front (no invented side).

## Explicit held model
[NV7B6799JAK/U2, exact primary sales page](https://www.samsung.com/pl/cooking-appliances/ovens/nv7000b-6-dcf-ai-pro-cooking-full-steam-6series-dcf-ai-pro-cooking-nv7b6799jak-u2/) confirms black glass 595 × 596 × 570 mm Dual Cook Flex with camera and exact gallery. However, [actual exact-model LocalThings owner issue #1195](https://github.com/mbillow/localthings/issues/1195) remains open in backlog: 0.42.0 failed the handshake and did not obtain appliance resources/HA entities. OEM SmartThings compatibility and family-level HA fixture alone do not establish this exact model's HA telemetry, so no selector until positive exact native or local HA evidence. Other unverified SKU/finish variants also remain held.

## Verified local release gate

All 20 locale files and Portuguese regional resolution passed; build and generated distribution check passed. Compiled component and combined assertions: 192/192. Actual browser checks against the generated candidate: 211/211 normal, 235/235 prefers-reduced-motion, 9,113/9,113 upstream regression (69 partitions), lazy startup, editor form and stale-helper checks passed. An actual-card gallery recorded 125 model/state/layout observations across 34 scenes with zero mock service calls or uncaught errors. Front is always the default; the five fridge side views remain optional. No physical appliance, actual HA setup, remote submission or upstream CI was tested.

## Actual rendered demos (simulated entities)

- [Refrigerators, all five straight-on fronts](../roadmap-samsung-fridge-front.gif)
- [Refrigerators, compact straight-on fronts](../roadmap-samsung-fridge-compact.gif)
- [Refrigerators, optional side](../roadmap-samsung-fridge-side.gif)
- [Bespoke cooking appliances, both straight-on fronts](../roadmap-samsung-oven-front.gif)
- [Bespoke cooking appliances, compact straight-on fronts](../roadmap-samsung-oven-compact.gif)

Fridge viewing order from left to right, then next row: RS70F65QEFEU, RS70F65QETEU, RS70F68QBFEU, RS70F68QBTEU, RS70F65KETEU. Ovens: NV7B6665IAA/U2 and NQ5B6753CAA/U2. GIF frames come from the actual distributed cards; labels explicitly state simulated values. In the dual-cook example a separately reported lower cavity can be cooking while the upper job sensor is ready. Single-cavity NQ5 does not acquire a synthetic second cavity.
