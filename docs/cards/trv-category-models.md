# Native Shelly radiator valve models

| Registered model key | Actual source model | View and scope |
|---|---|---|
| `shelly` | Shelly TRV SHTRV-01 | Existing angle retained; explicit `view: front` added |
| `shelly_blu_trv` | Shelly BLU TRV SBTR-001AEU | Actual front default, optional side |
| `shelly_blu_trv_v2` | Same SBTR-001AEU model code, V2 marketed package | Saved alias, not a duplicate picker entry |

[Original card guide, native mapping and OEM V2 evidence](trv.md) · [Shelly native HA integration](https://www.home-assistant.io/integrations/shelly/)

Existing Sonoff TRVZB and TRV-ZBT are already present and preserved, together with all other original model choices. Mapping is to explicitly chosen available climate entity; actual reported HVAC action represents the valve's heat demand, not proof of boiler operation or room heat. No LED animation or physical position is inferred. Target changes require reported native supported feature, finite target and valid bounds. Only actual advertised, model-compatible HVAC modes and presets are actionable. Unavailable/unknown clears stale data and controls. Optional independently mapped actual valve-position and battery percentages are distinct from heating demand. Native compact front and optional side remain visible at 160px auto-height. No physical hardware tested.

![Actual built card state transitions](../trv-category-native-states.gif)
