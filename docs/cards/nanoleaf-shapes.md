# Nanoleaf Shapes Hexagons

Use the existing LED strip card with one manually mapped Nanoleaf controller light. Choose the nine-panel UK kit and finish on the box. The fixed front drawing is an example arrangement. It cannot identify the installed panel count, finish, arrangement or individual colours.

| Model setting | UK kit and product page | Finish | GTIN |
| --- | --- | --- | --- |
| `nanoleaf_nl42_0002hx_9pk` | [NL42-0002HX-9PK](https://nanoleaf.me/en-gb/products/nanoleaf-shapes?variant=46040753537258) | White | 840102700657 |
| `nanoleaf_nl42_0102hx_9pk` | [NL42-0102HX-9PK](https://nanoleaf.me/en-gb/products/nanoleaf-shapes?variant=46040756879594) | Black | 4897105335931 |

The [UK catalogue](https://nanoleaf.me/en-GB/products/shapes/) lists both nine-panel starter kits, 23 × 20 cm hexagons, white and black finishes and 1200–6500 K whites. Nanoleaf's [white kit photo](https://nanoleaf.me/cdn/shop/files/Shapes_Hex_9x_Warm.png?v=1786646431) and [black kit photo](https://nanoleaf.me/cdn/shop/files/pdp-image-shapes-hex-b-9pk-1.png?v=1786342265) show the pointed corners and rounded diffuser edges. The two finishes have different rated output. Brightness here is the controller percentage, never a lumen estimate.

```yaml
type: custom:appliance-led-strip-card
model: nanoleaf_nl42_0002hx_9pk
entity: light.your_shapes_controller
```

## Reports and limits

- The [Home Assistant Nanoleaf integration](https://www.home-assistant.io/integrations/nanoleaf/) lists Shapes. The pinned [manifest](https://github.com/home-assistant/core/blob/9c19ae9e221a579a1c039460f55653d9790e0a7e/homeassistant/components/nanoleaf/manifest.json) includes NL42 discovery. [Entity metadata](https://github.com/home-assistant/core/blob/9c19ae9e221a579a1c039460f55653d9790e0a7e/homeassistant/components/nanoleaf/entity.py) comes from the controller. There is no retail-pack autodetection.
- The pinned [light implementation](https://github.com/home-assistant/core/blob/9c19ae9e221a579a1c039460f55653d9790e0a7e/homeassistant/components/nanoleaf/light.py#L25-L111) creates one light with on/off, brightness, HS, Kelvin and effect reports. A single tint samples the reported HS pair or white temperature at the reported brightness. A named effect displays its name with neutral faces. Explicit gradient or segment data also leaves the faces neutral.
- Home Assistant maps effect mode to HS and suppresses reserved effect names including `*Static*` and `*Dynamic*`. An HS sample cannot prove a solid scene. No animation reproduces panel colours, touch, occupancy or music. Only the on-state badge pulses. Reduced motion and `animations: false` suppress that pulse.
- Use the controller light directly. An incompatible platform or conflicting NL model in registry metadata, grouped membership, restored or assumed state, or a missing light leaves the card unavailable. Unknown and off reports clear brightness and colour. These profiles are read-only and ignore stale action settings.

## Synthetic browser previews

![Two controllers showing sample reports and neutral fallback states](../nanoleaf-shapes.gif)

[160 px compact](../nanoleaf-shapes-160.png) · [320 px normal](../nanoleaf-shapes-320.png). Both screenshots use reduced motion. The fixtures exercise the built card without live hardware.
