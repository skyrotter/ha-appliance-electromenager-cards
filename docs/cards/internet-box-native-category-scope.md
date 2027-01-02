# Consolidated exact internet-box network equipment category

The [MikroTik extension](mikrotik.md) adds fifteen front views and two optional, manually mapped percentage sensors. The original inventory follows.

One independently tested category-only change on upstream `bb33a53b6a5d91c4eeb1e01039094c4a86b93262`, with original exact-source evidence from:

| Manufacturer / range | Exact source PR head | Exact selections |
|---|---|---:|
| [FRITZ!Box](fritzbox-exact.md) #1189 | 0ad9fad8aa4af46e3464f1fc318d24661cd5103a | 5 models, 9 views |
| [TP-Link Omada](omada-exact.md) #1196 | 7dfe47a58fdf18dcacf6ee0dc35f641f68e29db7 | 13 verified hardware revisions, 19 views |
| [ASUS](asus-exact.md) #1204 | a5b688e66c46dc28b2e69bcde98438e1e44b0c69 | 8 selections including both XT8 finishes, 8 views |

**26 new unique choices, 36 exact front/top/side/rear views.** All original legacy model registry entries, aliases and scenes remain. Existing shared router art, UniFi, airMAX, BT and other options are not removed or redesigned. Each new manufacturer profile keeps its exact original artwork, front default, physical identity and supported optional views. Unverified revisions and finishes are held rather than inferred. Original PR branches and guides are not modified by this fork-only staged candidate; recheck main and maintainer release/version before updating a survivor PR. Do not merge all three independent original PRs into the same category after this consolidated change.

The category uses one shared existing internet-box card with native read-only manufacturer model registry, guarded actions and vendor-specific telemetry adapters, preserving native semantics:

- **FRITZ!Box:** actual WAN connectivity, independently reported Wi-Fi switch state, measured traffic and client counts. Regional rates retain genuine unit conversion. Unknown/offline or rated-capacity measurements do not create an online state or traffic animation. Physical LEDs remain decorative and neutral.
- **Omada:** actual adopted-device diagnostic status (not WAN, network traffic, port link or PoE state), actual independently mapped CPU/memory percentage and installed firmware. Controllers have no assumed CPU/load values; only an exact supported gateway online-detection mapping reports WAN. Only native pending state pulses. No packet/physical LED animation or inferred port count/state.
- **ASUS:** actual ASUSWRT measurements and separately mapped connectivity, no fabricated Wi-Fi/network state; throughput rejects capacity and byte counters. Abstract measured-rate indicator can display if a valid rate is independently mapped without configured connectivity, but does not imply a connection badge. Explicit offline suppresses motion. Inactive or hidden traffic indicators have no running CSS animation; only a valid positive rate receives the animated class. Uptime, CPU, memory, temperature and counters only from valid explicit sensors supported in the original model scope.

No new reboot, switching, LED or other actuator commands. Generic extra-controls/actions and extra tiles on the verified read-only profiles are blocked to avoid a cross-device or unsupported action; legacy controls stay as before. Actual native entity status and independent sensor values are not fabricated, and original optional front/rear orientations are fixed user choices. Reduced motion disables data animations. Source-backed scopes and held model notes remain in the individual guides.

![Actual combined native router states](../internet-box-native-combined.gif)

Local simulated Home Assistant browser tests only; no physical equipment or real network changed. Full hosted PR Validate remains pending eventual maintainer-version rebase/category submission.
