# Somfy io garage and sliding gate motors (exact artwork)

These optional **read-only** hardware views extend the existing garage-door and sliding-gate cards. The generic barrier, swing gate, sliding gate and garage scenes (including the Ford Puma choice) are unchanged. The exact views depict stationary sealed motor housings rather than an estimated door travel. For overhead Dexxo motors, the direct user-facing elevation is the installed underside (the short rail is included for orientation); for ground-mounted Elixo, the straight control-facing surface is shown. The motor lamp lenses and casing details do not function as synthetic hardware LEDs.

## Models and evidenced finishes

| Card | Exact model key | Manufacturer model | Finish and shared housing |
|---|---|---|---|
| Garage | `somfy_dexxo_smart_800_io` | Dexxo Smart 800 io | Silver; rounded underside circular lens |
| Garage | `somfy_dexxo_smart_1000_io` | Dexxo Smart 1000 io | Silver; same shared housing |
| Garage | `somfy_dexxo_pro_800_io` | Dexxo Pro 800 io | Dark grey shell/lighter underside; circular lens |
| Garage | `somfy_dexxo_pro_1000_io` | Dexxo Pro 1000 io | Dark grey; shared Pro housing |
| Garage | `somfy_dexxo_compact_600_io` | Dexxo Compact 600 io | Silver/white; shorter rounded angular underside |
| Garage | `somfy_dexxo_compact_750_io` | Dexxo Compact 750 io | Silver/white; shared Compact housing |
| Sliding gate | `somfy_elixo_500_3s_io` | Elixo 500 3S io | Dark grey; upper cover and lower release |
| Sliding gate | `somfy_elixo_500_3s_m_io` | Elixo 500 3S M io | Dark grey; manufacturer shared photo |
| Sliding gate | `somfy_elixo_smart_io` | Elixo Smart io | Silver; no upper cover, lower release |

Nine choices, five profile/finish groups (four distinct enclosure outlines); capacity and package code variants with matching official casing are listed individually without inventing cosmetic differences. Model keys, exact manufacturer names, names prefixed with Somfy and the six verified product codes (1216540, 1241570, 1216325, 1216365, 1241520, 1216601) are accepted case-insensitively. The model must be chosen manually; auto device inference provides an entity, not evidence of the motor SKU.

## Home Assistant

Use the native [Overkiz integration](https://www.home-assistant.io/integrations/overkiz/), with a compatible TaHoma gateway and actual reported cover entity. The stable [HA 2026.12.4 implementation](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/overkiz/cover.py) supports garage and gate widgets with reported states. The actual availability of position, movement state and other attributes depends on the device, gateway and firmware; model-level entity availability must be checked in the user's installation. [HA issue #170152](https://github.com/home-assistant/core/issues/170152) specifically reports Dexxo Smart 1000 io and Elixo 500 3S io feedback, restored for reporters in 2026.5.1 after regression; Elixo Smart io is also reported by a user with a named native component. This is not physical-device testing of all nine motors.

```yaml
type: custom:appliance-garage-door-card
model: somfy_dexxo_smart_1000_io
entity: cover.garage
compact: false
animations: true
show_position: true
```

The explicit entity must be a `cover` with the respective `garage` or `gate` device class. If registry information is accessible it must belong to Overkiz; when registry information is absent the user manually identifies the native cover. Reported open, closed, opening and closing get distinct external icons. The directional cue animates only while HA reports opening/closing; it is not physical movement or safety confirmation (Overkiz may report command/queue progress). Numeric position is shown only when HA actually supplies a finite 0–100 `current_position`, never extrapolated or assumed from open/closed. HA itself may report a target fallback; this is the reported HA attribute, not independently measured door position. Unknown, assumed state, unavailable, invalid class or unrelated platform display neutral status and suppress stale position. No inferred battery, power, fault, obstruction, warning beacon or lamp behaviour. Card actions, override commands, auto-close, automatic control, and generic custom actions/controls are intentionally disabled; clicking the motor opens HA's normal entity more-info. Reduced motion and `animations: false` suppress cue animation. Normal and compact art use the same model.

## Manufacturer evidence

- [Somfy TaHoma compatibility list 2025, p2](https://service.somfy.com/downloads/bc_v5/compatibilitylist_somfy_tahoma_switch_-_rail_din_2025_v1.pdf#page=2) identifies Dexxo Pro, Compact, Smart io and Elixo 500 3S/M/Smart io.
- [Dexxo Smart 800 official product 1216540](https://www.somfy.fr/produits/1216540/dexxo-800-smart-io-pack-confort), [Smart 1000 official 1241570](https://www.somfy.co.uk/products/1241570/dexxo-smart-1000-io) and [Smart brochure p2](https://service.somfy.com/downloads/bui_v4/dexxo-smart-iokey-product-features-en2.pdf#page=2): product photos and installed underside orthographic dimensions.
- [Dexxo Pro 1000 official 1216325](https://www.somfy.fr/produits/1216325/dexxo-pro-1000-3s-io-pack-moteur-2-keygo-io) and [Pro 800/1000 OEM manual p13](https://service.somfy.com/downloads/it_v5/5048554e-dexxopro_io_en.pdf#page=13) show shared underside.
- [Dexxo Compact 600 and 750 exact OEM data sheet p1](https://service.somfy.com/downloads/hu_v5/datasheetdexxo_compact_io_en.pdf#page=1) and [OEM user manual](https://service.somfy.com/downloads/rs_v5/5165249a001dexxo_compact_io_use.pdf) document both models, the silver/white finish and profile with black inset.
- [Elixo 500 3S official 1216365](https://www.somfy.fr/produits/1216365/motorisation-elixo-500-3s-io-pack-confort-pour-portail-coulissant), [OEM frontal orthographic p2](https://service.somfy.com/downloads/fr_v5/5073266delixo_500_3s_io_illustr.pdf#page=2); [Elixo 3S M official 1241520](https://www.somfy.fr/produits/1241520/motorisation-elixo-3s-m-io-pack-confort-pour-portail-coulissant) and [own OEM manual](https://service.somfy.com/download_sheet/5157671/5157671A_ELIXO%203S%20M%20io%20INSTALL.pdf); both use the same exact OEM product photo.
- [Elixo Smart official 1216601](https://www.somfy.fr/produits/1216601/motorisation-elixo-smart-io-pack-confort-pour-portail-coulissant), [Smart brochure](https://service.somfy.com/downloads/cy_v5/btoca4_elixo_smart_io_en.pdf): smooth silver front and lower manual release.

### Held, not included

- Dexxo Compact 1000 io appears in the compatibility list, but exact model-specific manufacturer enclosure/finish evidence was not established. No inferred art.
- Exavia 500 and [Exavia Star](https://www.somfy.co.uk/products/1240653/exavia-star) are RTS swing-gate products. Somfy's [RTS explanation](https://www.somfy.co.uk/help-me-choose/rts-products) and HA maintainer in [#170152](https://github.com/home-assistant/core/issues/170152) confirm RTS lacks native feedback. No native truthful reported status/position is established; do not substitute an io receiver or simulated state. Independent real external sensor installations are not asserted native compatibility; existing generic swing-gate card remains available.
- Other RTS variants, dry-contact/receiver packages without genuine status, legacy/regional models, unsupported finishes and unverified adapters held. The nine models are a bounded verified catalogue subset, not all generations worldwide.

## Actual runtime demos

The following captures are rendered from the actual card distribution with simulated Home Assistant entities (not live hardware). Closed → reported opening → open → reported closing → unknown → unavailable. Only the external directional cue animates. Each GIF includes separate sampled motion frames; no synthetic motor movement.

![Dexxo Smart and Pro models](../roadmap-somfy-dexxo-pro-smart.gif)
![Dexxo Compact models](../roadmap-somfy-dexxo-compact.gif)
![Elixo models](../roadmap-somfy-elixo.gif)
![All exact models in a 145 px compact layout](../roadmap-somfy-compact-layout.gif)

All nine models were exercised in normal, compact and reduced motion, with all actual reported states and measured content bounds. The compact card uses side-by-side art and status tiles rather than clipping them. The gallery comprises 162 model/state/layout cells. The compiled focus suite is 629 checks and the actual browser focus suite is 754 per motion mode. The full original regression passed 9,113/9,113 unique assertions in 69 disjoint logical slices (103 actual browser partitions, 9,119 executions including six duplicate Ring global checks), and lazy startup/form/stale-helper probes passed. In total, 10,621 unique browser assertions passed, plus 162 gallery cells. No physical device or live HA test.
