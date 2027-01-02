# Reported segment colours

Choose the generic **LED strip** drawing. Set the main light as usual and select **Segment lights (2–8, read-only)** in display order. To return to the original illustration, clear the list. The [Hue Play gradient tubes](hue-tubes.md), [TV strips](hue-tv-strips.md) and [PC strips](hue-pc-strips.md) also support Hue samples on their own artwork. Other named models ignore this mapping.

![WLED RGB samples, Hue parent fallback and a missing Hue light](../segment-samples-320.png)

[160 px compact](../segment-samples-160.png) · [Controller changes](../segment-samples.gif)

These synthetic reports were rendered in the built card. From left to right the stills show three WLED colours, a single Hue parent sample and a neutral track for a missing child. The badge, brightness tile and existing controls refer to the main light. A child can be unavailable while the main light still reports on.

```yaml
type: custom:appliance-led-strip-card
entity: light.wled_main
segment_entities:
  - light.wled_left
  - light.wled_middle
  - light.wled_right
```

Use the actual light IDs from the same device. The mapping reads individual entities and adds no service calls. Existing main-light controls still affect the main light. Hide them with `show_controls: false` if desired. The samples replace the generic decorative drawing, including any preset wall colours. Equal widths reflect list order only. They convey no physical length, pixel position, scene playback or interpolated gradient.

## When the strip shows colour

- **WLED** requires a brightness-mode [main light](https://github.com/home-assistant/core/blob/9c19ae9e221a579a1c039460f55653d9790e0a7e/homeassistant/components/wled/light.py#L66-L100) and separately exposed [segment lights](https://github.com/home-assistant/core/blob/9c19ae9e221a579a1c039460f55653d9790e0a7e/homeassistant/components/wled/light.py#L412-L430). Each sample uses the segment's [RGB primary, Solid effect and brightness](https://github.com/home-assistant/core/blob/9c19ae9e221a579a1c039460f55653d9790e0a7e/homeassistant/components/wled/light.py#L249-L314). RGBW, RGBWW and dynamic effects are excluded. The main level is shown separately.
- **Hue V2** requires a physical light in XY mode and explicitly mapped [gradient segment lights](https://github.com/home-assistant/core/blob/9c19ae9e221a579a1c039460f55653d9790e0a7e/homeassistant/components/hue/v2/light.py#L375-L424). These may be hidden by default. The registry must identify each child by its gradient segment translation key or matching unique ID. Home Assistant [substitutes parent XY for an absent point](https://github.com/home-assistant/core/blob/9c19ae9e221a579a1c039460f55653d9790e0a7e/homeassistant/components/hue/v2/light.py#L42-L55). If any child matches parent XY the entire track conservatively displays the parent sample, even when a real point happens to match. Point count alone cannot prove an active gradient.
- Identical samples at equal level collapse to one. Missing registry or device association, mixed devices, duplicate IDs, incomplete reports, unsupported effects, off, unknown, unavailable, restored or assumed readings clear the track. The sample display has no animation. The GIF steps through separate synthetic states.
