# Consolidated lighting and LED-strip card range

This source-preserving change combines the exact tested bulb, dimmer and LED-strip additions on the existing lighting card kinds.

- 28 ordinary bulb/dimmer choices, 10 colour bulb/controllers and 6 filament bulb choices, including 13 exact Wave radio order-code aliases (aliases are not additional model keys).
- 49 LED-strip choices (7 Shelly Nolu kit layouts, 10 exact SONOFF strips, 5 [Govee light bar finishes](govee-bars.md), 2 [Hue Play single bars](hue-play-bars.md), 4 [Hue gradient tubes](hue-tubes.md), 2 [Hue Play TV strips](hue-tv-strips.md), 2 [Hue Play PC strips](hue-pc-strips.md), 2 [Nanoleaf Shapes Hexagons kits](nanoleaf-shapes.md), 3 [Triangles and Mini Triangles kits](nanoleaf-triangles.md), 2 [Nanoleaf Lines kits](nanoleaf-lines.md), 4 [Tapo strips](tapo-strips.md), 3 [Govee Floor Lamp Basic finishes](govee-floor.md) and 3 [LIFX Neon Flex kits](lifx-neon.md)) with the validated compact auto-height front geometry.
- 93 distinct new native selectors. Legacy light cards, artwork, existing controls and manual entity mapping remain identical.

## Actual light states, without fabricated gradients

Native model rendering follows the real mapped Home Assistant entity: availability, on/off, reported brightness, actual RGB (when a valid current colour is available), or CCT (only when the hardware, reported mode and valid Kelvin/mired support it). A reported effect name may be displayed, but is not a measured spatial colour map. The inspected Shelly Nolu and SONOFF RGBIC integrations expose a single current foreground colour rather than the actual per-pixel colours; the card shows the reported uniform colour instead of a fictional rainbow or segment layout. Missing or malformed colour/brightness and unavailable entities are distinguished from reported on/off; no stale controls or invented state. A modular kit illustration is representative, not a live map of an installation. Only the [generic WLED and Hue mapping](segment-samples.md), [Hue gradient tube fronts](hue-tubes.md), [Hue Play TV strips](hue-tv-strips.md) and [Hue Play PC strips](hue-pc-strips.md) use separately mapped light samples.

## Original guides and actual browser evidence

- [Lights](lights.md), [Shelly lighting](shelly-lighting.md), [Shelly Wave dimmers](shelly-wave-light-dimmers.md), [SONOFF lighting](sonoff-lighting.md).
- [LED strip](led-strip.md), [Shelly Nolu](shelly-nolu-strip-models.md), [SONOFF strips](sonoff-strip-models.md).
- [Exact model, alias, file and fixture transfer ledger](../lighting-history/donor-ledger.json).

![Actual browser lights preview](../lights-verified-category.gif)

![Actual browser LED strips preview](../led-strip-verified-category.gif)

![Actual 160 px native LED strip rendering](../led-strip-native-compact-160.png)

The preview uses synthetic Home Assistant reports in Chromium; no hardware or production installation was accessed.

The original [Shelly guide](../lighting-history/PR-1176/shelly-lighting.md) and [SONOFF guide](../lighting-history/PR-1182/sonoff-lighting.md) are also stored byte-for-byte for historical provenance (their original relative links reflect the donor trees). The original compiled static test files remain runnable, and [the exact SONOFF localized unknown labels](../lighting-history/unknown-localization-exact.json) are retained in all twenty source locales. Reported unknown is distinguishable from unavailable without enabling stale controls or glow.

[Historical mixed SONOFF #1182 documentation](../donor-archive/1182/README.md) preserves the complete original 221-profile catalogue as exact donor provenance, not as the active lighting-only selector list.
