# Original Shelly donor evidence (historical compatibility archive)

These three files are the exact byte-identical original artifacts from [Shelly mixed PR #1176](https://github.com/skyrotter/ha-appliance-electromenager-cards/pull/1176), commit `08f49ab273201a4a05d96b73e0108333604ced54`:

| Archived file | Original path | Original Git blob |
| --- | --- | --- |
| [shelly-auxiliary-integration.md](shelly-auxiliary-integration.md) | `docs/cards/shelly-auxiliary-integration.md` | `5a7c850b7ac69c536038e92a8fdffedd8612fa5e` |
| [shelly-auxiliary-static.cjs](shelly-auxiliary-static.cjs) | `tests/shelly-auxiliary-static.cjs` | `cf313446f8ab33afee1e6f66c4d3b8734f756382` |
| [wave-other-static.cjs](wave-other-static.cjs) | `tests/wave-other-static.cjs` | `00104c03d58a7b60fc9b0c57d053d0159bebc028` |

They preserve original cross-category compatibility assertions and historical evidence, not current runnable standalone scripts for this four-category candidate. Relative links in the original guide refer to its original donor layout. The current scoped [controls guide](../../cards/smart-home-controls-category.md) links all corresponding active model and preview evidence.

The complete original runnable `tests/wave-relay-static.cjs` is restored at its original location. All original Wave input behavior assertions survive in `tests/switch-category-wave-static.cjs`. A focused `tests/shelly-controls-donor-parity.cjs` extracts the original cross-category unique-model, exact Wave radio-code, exclusive switch dispatch, and held-code tests for the 40 Wave controls selectors and 76 exact order codes now co-located here. Other original assertions are preserved in the archive and tracked against the separate lighting/security/room-climate/lock stages.
