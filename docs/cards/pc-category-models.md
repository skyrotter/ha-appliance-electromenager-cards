# Mini PC / PC category: native model fronts

All four ranges are available in the same existing `appliance-mini-pc-card` and use the built-in Model selector. Existing model keys are unchanged: 16 legacy designs plus 43 exact manufacturer variants, 59 choices total. Dell's six new models include two genuine front orientations (upright/horizontal).

| Manufacturer | New model choices | Model-specific guide |
|---|---:|---|
| HP Desktop Mini | 11 | [HP source and telemetry guide](hp-desktop-mini.md) |
| Dell OptiPlex Micro | 6 | [Dell source and front options](dell-optiplex-micro.md) |
| Lenovo ThinkCentre Tiny | 10 | [Lenovo source and telemetry guide](lenovo-thinkcentre-tiny.md) |
| Apple Mac mini / Mac Studio | 16 | [Apple identification and explicit telemetry](mini-pc.md#apple-mac-mini-and-mac-studio-explicit-telemetry) |

![Actual combined PC card state demonstration](../pc-category-native-states.gif)

These are original model-specific hardware fronts. HP, Dell and Lenovo share read-only host metrics, with a separate CPU activity gauge. The Apple models use explicitly mapped CPU, network reachability, temperature and measured input watts, with no inferred hardware power state. In the new native models chassis, power buttons and LED artwork stay still; only the independent measured-CPU graphic pulses. Missing or invalid samples are unknown, actual zero is zero, and reduced-motion mode stops pulses. The optional reachability sensor can indicate lack of reachability, not physical power-off. No broad device-registry substitution: map the correct physical host's actual Glances, System Monitor or other compatible sensors manually. A System Monitor sensor belongs to the Home Assistant host itself unless its provenance independently establishes the requested PC.

Original manufacturer guides and animations remain available, as do legacy models and their existing configurations. Native fronts were tested using actual built Home Assistant card components with mock sensor entities, not physical devices. The source guides identify exact market/finish and model-level constraints; this does not claim coverage of all historical products.

This is one category candidate combining the previously staged HP, Dell, Lenovo and Apple work. It is not an additional card type, nor an upstream release. If HP #1200 merges first, reconcile that exact content with the category branch before opening a replacement/extension PR; do not merge duplicate independent implementations into upstream.
