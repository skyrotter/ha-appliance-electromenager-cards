# Nanoleaf Lines 60° starter kits

Select the UK kit under **LED strip** and assign its individual Nanoleaf controller light manually.

| UK kit | Finish | Manufacturer model | GTIN | Model setting |
| --- | --- | --- | --- | --- |
| 9 bars | White | [NL59-K-0002LW-9PK-UK](https://nanoleaf.me/en-gb/products/nanoleaf-lines?variant=46041488294122) | 4897105330059 | `nanoleaf_nl59_k_0002lw_9pk_uk` |
| 15 bars | White | [NL59-K-6002LW-15PK-UK](https://nanoleaf.me/en-gb/products/nanoleaf-lines?variant=46041488359658) | 4897105330141 | `nanoleaf_nl59_k_6002lw_15pk_uk` |

![Synthetic controller reports showing HS, Kelvin, named effect, off and unavailable](../nanoleaf-lines.gif)

[160 px compact](../nanoleaf-lines-160.png) · [320 px normal](../nanoleaf-lines-320.png). Both stills use reduced motion. All previews use synthetic reports in the built card.

```yaml
type: custom:appliance-led-strip-card
model: nanoleaf_nl59_k_0002lw_9pk_uk
entity: light.your_lines_controller
```

## Geometry and mapping

The [UK specifications](https://nanoleaf.me/en-GB/products/lines/) list 27.9 × 2 cm bar faces and 4 × 3.5 cm connectors. The fixed front illustrations follow the [nine-bar example](https://nanoleaf.me/cdn/shop/files/nl-us-1-floating-nanoleaf-lines-light-smarter-starter-kit-9_1x_16146c37-6e54-451d-b9f3-392341dd0aea.png?v=1786348306) and [fifteen-bar example](https://nanoleaf.me/cdn/shop/files/Lines_Floating_15PK_Random_4000x4000px.jpg?v=1782111654) turned sideways for the wider card. The controller cannot identify the retail pack, installed layout or accessory skins. These choices exclude skins, expansions and 90° kits.

The [Home Assistant Nanoleaf integration](https://www.home-assistant.io/integrations/nanoleaf/) supports Lines. Its [manifest](https://github.com/home-assistant/core/blob/9c19ae9e221a579a1c039460f55653d9790e0a7e/homeassistant/components/nanoleaf/manifest.json) lists NL59. The [controller light](https://github.com/home-assistant/core/blob/9c19ae9e221a579a1c039460f55653d9790e0a7e/homeassistant/components/nanoleaf/light.py#L25-L111) exposes brightness, HS or colour temperature and an optional effect name. Native RGB mode is absent. One wall glow samples the reported HS or Kelvin at the reported brightness. The white faces stay white. No individual zones or gradients are reconstructed.

Named effects appear as plain text with no glow. Home Assistant can suppress reserved effect names and expose effect mode as HS, so a sample cannot prove a solid scene. Off, unknown and unavailable clear the sample. The on badge pulses unless reduced motion or `animations: false` is active. These read-only profiles add no commands.
