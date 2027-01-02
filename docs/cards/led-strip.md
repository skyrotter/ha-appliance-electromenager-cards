# LED strip

`custom:appliance-led-strip-card`

See [LIFX Neon Flex](lifx-neon.md) for three matte silicone rope kits and local controller reporting.

See [Govee Floor Lamp Basic](govee-floor.md) for H6076 LAN light setup and three UK finishes.

See [Tapo Wi-Fi light strips](tapo-strips.md) for four read-only TP-Link kits and foreground colour reporting.

See [Hue Play gradient lightstrips for PC](hue-pc-strips.md) for the 24–27 inch single and triple monitor kits.

See [Hue Play gradient TV lightstrips](hue-tv-strips.md) for 65-inch and 75-inch models and Hue V2 point mapping.

See [Hue Play gradient light tubes](hue-tubes.md) for four UK size and finish combinations with optional Hue V2 point reports.

See [reported segment colours](segment-samples.md) for optional read-only WLED and Hue V2 light mappings.

See [Nanoleaf Lines](nanoleaf-lines.md) for the white 60° kits with 9 and 15 bars.

See [Nanoleaf Triangles and Mini Triangles](nanoleaf-triangles.md) for three nine-panel starter kits.
See [Nanoleaf Shapes Hexagons](nanoleaf-shapes.md) for two read-only NL42 nine-panel kits.

See [Hue Play single bars](hue-play-bars.md) for read-only Hue Bridge light reports.

See [Govee light bars](govee-bars.md) for five exact finish choices on the existing LED strip card.

<p align="center"><img src="../led-strip.gif" width="520" alt="LED strip card: on / off module, color, brightness, effect"></p>

An LED strip with **generic entities** (no brand): a `light` (WLED, Hue, Zigbee, Tuya, Govee…) or a simple `switch` / `input_boolean` (on / off module). The glow takes the **real color** of the light (`rgb_color`, `hs_color` or `color_temp_kelvin`, warm white otherwise) and follows its **brightness**; the dots of the strip blink while an effect runs.

<p align="center"><img src="../led-strip-bars.gif" width="420" alt="TV light bars: two-color wall, color, brightness, effect"></p>

The drawing is just the **strip** (a flexible band with its LEDs) and its glow, with no room or decor around it.

- **Power button**, **brightness slider** (only when the light can dim) and **next effect** button (only when the light has an `effect_list`).
- A simple on / off module (`switch`) gives a warm white strip with the power button only.

`device`: choose the device (or several) and the card finds the entities by itself: `entity_power`, `entity_energy`, `entity`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

| Option | What it does |
|---|---|
| `entity` | the strip: `light`, `switch` or `input_boolean` |
| `shape` | `strip` (default, flexible band) or `bars`: a night living room: two **TV light bars** (Govee DreamView, Envisual…) on each side of a TV, the wall lit in two colors (left / right), same `light` entity |
| `color2` | with `shape: bars`: color of the right half of the wall and the right bar (`"#00c8b4"`…). By default, the light's color with its hue shifted by 150°, like the teal / pink of the photo |
| `color` | forces the glow color (`"#ff6600"`, `orange`…), for strips that do not report their color |
| `entity_power`, `entity_energy` | power and energy tiles |
| `color_palette` | `true`: adds a **Colour** button that opens a palette: a warm / neutral / cold white (if the light has a colour temperature) and RGB colours (if it supports colour). One tap turns the strip on with that colour and closes the palette. Default `false` |
| `presets` | the RGB colours of the palette, as `[r, g, b]` arrays or hex strings, e.g. `presets: [[255, 0, 0], "#00ff00", "#00f"]` (default: 6 shades) |
| `compact`, `show_status`, `show_controls`, `show_brightness`, `show_effect`, `show_power`, `show_energy`, `animations`, `labels`, `language`, `illustration_size`, `transparent`, `tap_action`, `hold_action` | |

```yaml
type: custom:appliance-led-strip-card
name: TV light bars
shape: bars
entity: light.tv_light_bars
---
type: custom:appliance-led-strip-card
name: Garage
entity: switch.garage_led_strips
---
type: custom:appliance-led-strip-card
name: Roof edge
entity: light.roof_led_strip
entity_power: sensor.roof_led_strip_power
```

[← All cards](../../README.md#the-cards)

### Shelly Nolu Gen4

See [Shelly lighting scope and sources](shelly-nolu-strip-models.md). Seven distinct Nolu kits have front drawings with actual kit quantities; modular layouts are representative example arrangements. Native Shelly HA reports a foreground RGB only for certain effects, plus a separate background entity for some effects; it does not supply per-pixel colours. Drawings show only actual foreground RGB, or a neutral unknown-colour annotation. No synthetic rainbow, animated effect, second colour or inferred layout is shown.
## SONOFF lighting models

See [SONOFF lighting model range](sonoff-strip-models.md) for exact model choices and real HA capability requirements.

[Consolidated native actual rendered lights / reported-state transition preview](../led-strip-verified-category.gif) (simulated HA entity data; not real hardware testing).

### Native compact geometry

Shelly Nolu and SONOFF exact native profiles use their intrinsic viewBox height in compact auto-height cards instead of a fixed 40px flex slot. At a 160px card the 148px-wide native SVG is now at least 54.8px high (68.5px for the taller floor model); the controls can shrink/wrap without clipping. The generic legacy strip is unchanged. [Actual 160px native gallery](../led-strip-native-compact-160.png) uses simulated reported HA state.
