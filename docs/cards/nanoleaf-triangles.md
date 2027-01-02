# Nanoleaf Shapes Triangles and Mini Triangles

Pick the nine-panel UK starter kit on the **LED strip** card and manually assign its Nanoleaf controller light. These three choices sit alongside the [two Hexagons kits](nanoleaf-shapes.md).

| UK starter kit | Factory finish | Pack code and manufacturer listing | GTIN | Model setting |
| --- | --- | --- | --- | --- |
| Triangles × 9 | White | [NL47-0002TW-9PK](https://nanoleaf.me/en-gb/products/nanoleaf-shapes?variant=46040760090858) | 840102701777 | `nanoleaf_nl47_0002tw_9pk` |
| Triangles × 9 | Black | [NL47-0102TW-9PK-N](https://nanoleaf.me/en-gb/products/nanoleaf-shapes?variant=46030038040810) | 4895263607075 | `nanoleaf_nl47_0102tw_9pk_n` |
| Mini Triangles × 9 | White | [NL48-0002TW-9PK-UK](https://nanoleaf.me/en-gb/products/nanoleaf-shapes?variant=46030038368490) | 4897105331766 | `nanoleaf_nl48_0002tw_9pk_uk` |

![Three synthetic controller reports cycling through colour, white temperature, named effect, off and unavailable](../nanoleaf-triangles.gif)

The previews show the models in table order. [160 px compact](../nanoleaf-triangles-160.png) and [320 px normal](../nanoleaf-triangles-320.png) use reduced motion. The screenshots and GIF come from synthetic light reports in the built card.

```yaml
type: custom:appliance-led-strip-card
model: nanoleaf_nl47_0002tw_9pk
entity: light.your_shapes_controller
```

## What the drawing represents

The [UK specifications](https://nanoleaf.me/en-GB/products/shapes/) list 23 × 20 cm Triangles and 11 × 10 cm Mini Triangles. The examples fit the available card width independently. The larger rounded corners on the Mini diffuser follow the manufacturer photos of the [white Triangles](https://nanoleaf.me/cdn/shop/files/pdp-image-shapes-BT-9pk-1.png?v=1786339849), [black Triangles](https://nanoleaf.me/cdn/shop/files/1-nanoleaf-shapes-ultra-black-triangles-light-panels-smarter-kit-9-cool_1x_0d339ae3-819a-434a-ba08-ccdd366610d4.png?v=1778174579) and [white Mini Triangles](https://nanoleaf.me/cdn/shop/files/pdp-image-shapes-MT-9pk-1.png?v=1786341590).

Nanoleaf lists [one Shapes controller for NL42, NL47 and NL48](https://nanoleaf.me/en-gb/products/nanoleaf-controllers-processors?variant=46127211086058). Shapes can share a mixed installation. The chosen finish, nine-panel count and example arrangements are static. Home Assistant cannot determine the retail kit from that controller alone.

## What changes with Home Assistant

- The [Nanoleaf integration](https://www.home-assistant.io/integrations/nanoleaf/) supports Shapes. Its pinned [manifest](https://github.com/home-assistant/core/blob/9c19ae9e221a579a1c039460f55653d9790e0a7e/homeassistant/components/nanoleaf/manifest.json) lists NL42 discovery. NL47 and NL48 are pack families here. Pair the controller first and select its individual light. These profiles do not add discovery or commands.
- The [light implementation](https://github.com/home-assistant/core/blob/9c19ae9e221a579a1c039460f55653d9790e0a7e/homeassistant/components/nanoleaf/light.py#L25-L111) exposes a single light with reported brightness, hue/saturation or Kelvin and an optional effect name. One tint samples that report. Named effects appear as text with neutral panels. HA can map effect mode to HS and suppress reserved effect names, so an HS sample does not establish a solid scene.
- Only the on-state badge pulses. Reduced motion or `animations: false` stops the pulse. Off, unknown and unavailable clear the sample. No segment gradients, scene playback, touch or occupancy are inferred.
