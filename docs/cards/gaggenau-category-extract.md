# Gaggenau Home Connect dishwashers (7 verified UK models)

The following exact model identifiers are documented in individual Gaggenau UK product specification sheets (linked for each SKU). They are a **bounded verified model set**, including discontinued UK models still documented for installed owners, not a claim of worldwide or current retail availability. Every drawing is an original front illustration of that model's OEM specification photo. Identical front geometries are deliberately shared between model identifiers; hinge, glass finish, frame, dimensions, and distinctive layout are preserved where visibly different. The fully integrated dishwasher's exterior panel is a neutral depiction of the customer-supplied cabinet door, not a claim that Gaggenau supplies that finish.

The official [Home Assistant Gaggenau integration page](https://www.home-assistant.io/integrations/gaggenau/) points to [Home Connect](https://www.home-assistant.io/integrations/home_connect/), which documents operation-state, progress and finish-time sensors for ovens, coffee machines, and dishwashers, door state for ovens/dishwashers, and local control/connectivity for cooktops. Availability is appliance- and firmware-dependent; the card does not claim physical testing on each SKU.

These models are **read-only**: the cards never call appliance services, start programs, adjust heat, operate doors or expose generic action/extra controls. All sensors are mapped manually. Generic plug/power thresholds, zone estimates and automatic device mappings are not used. Use only matching sensors actually exposed by your appliance. Unavailable/unknown/unrecognized states remain neutral; no animation starts from temperature, power or guessed remaining time. The line below the portrait is an abstract card status marker, not a physical lamp. Running program = animated blue line, ready/finished = still green, pause/action-required/delayed = still amber, error = still red. For dishwasher doors, the interior is shown only on explicitly reported open; otherwise the neutral closed front is drawn. There is no simulated spray or inferred stage.

## Mapping actual HA telemetry


Map operation state sensor in entity, optional binary connectivity, door enum sensor, percent progress, and finish timestamp; only during reported run for progress and time. Customer cabinet panels are not branded factory colours. No commands.

### Dishwasher (7 models)

| Model / OEM source | Series | Finish / geometry | Card configuration |
|---|---|---|---|
| [DF261101](https://media3.gaggenau.com/Documents/specsheet/en-GB/DF261101.pdf) | 200 | Cabinet panel (user supplied), 60 cm integrated | `model: gaggenau_df261101` |
| [DF270101F](https://media3.gaggenau.com/Documents/specsheet/en-GB/DF270101F.pdf) | 200 | Cabinet panel (user supplied), 60 cm integrated | `model: gaggenau_df270101f` |
| [DF271101](https://media3.gaggenau.com/Documents/specsheet/en-GB/DF271101.pdf) | 200 | Cabinet panel (user supplied), 60 cm integrated | `model: gaggenau_df271101` |
| [DF480101](https://media3.gaggenau.com/Documents/specsheet/en-GB/DF480101.pdf) | 400 | Cabinet panel (user supplied), 60 cm integrated | `model: gaggenau_df480101` |
| [DF480101F](https://media3.gaggenau.com/Documents/specsheet/en-GB/DF480101F.pdf) | 400 | Cabinet panel (user supplied), 60 cm integrated | `model: gaggenau_df480101f` |
| [DF481101](https://media3.gaggenau.com/Documents/specsheet/en-GB/DF481101.pdf) | 400 | Cabinet panel (user supplied), 60 cm integrated | `model: gaggenau_df481101` |
| [DF481101F](https://media3.gaggenau.com/Documents/specsheet/en-GB/DF481101F.pdf) | 400 | Cabinet panel (user supplied), 60 cm integrated | `model: gaggenau_df481101f` |

Other Gaggenau models and colours are not silently assumed compatible. This set excludes the separately marketed Expressive/Minimalistic ranges, combi-microwaves, extractors, refrigeration and other models pending individual UK evidence and corresponding HA telemetry. UK BO480102 and BO481102 specification URLs could not be substantiated and are not offered.

[← All cards](../../README.md#the-cards)
