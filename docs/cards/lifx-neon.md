# LIFX Neon Flex

Add the controller through the local [LIFX integration](https://www.home-assistant.io/integrations/lifx/). Choose the **LED strip** card and the kit printed on the box. Assign its individual light entity. These are US catalogue references. Check the product label and power supply for your region.

| LIFX model | Kit and finish | Selector |
| --- | --- | --- |
| [LFXNEON6.5](https://www.lifx.com/products/neon-flex-6-5ft-indoor) | Indoor 6.5 ft, matte silicone | `lifx_neon_65` |
| [LFXNEON16](https://www.lifx.com/products/neon-flex-16ft-indoor) | Indoor 16 ft, matte silicone | `lifx_neon_16` |
| [LFXNEON16/WP](https://www.lifx.com/products/neon-flex-16ft-outdoor) | Outdoor 16 ft, white matte silicone | `lifx_neon_16_wp` |

```yaml
type: custom:appliance-led-strip-card
model: lifx_neon_16
entity: light.your_neon
```

The front drawings show the continuous diffuser with example bends. Neither the installed path nor the length is detected. The [LIFX product registry](https://github.com/LIFX/products/blob/6bf0f423f4a79b9f58d5be127a179ee00d123191/products.json) identifies Neon (141, 142, 205, 206) and Neon Outdoor (151, 152, 161, 162). [Home Assistant's registry entry](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/lifx/entity.py#L71-L80) uses the product number as a string. This view requires a matching family and `lifx` platform. A missing ID, a group or a Matter entity cannot supply that mapping.

## What the sample means

[Core 2026.12.4](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/lifx/manifest.json) uses lifx-async 8.0.1. The [light entity](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/lifx/light.py#L237-L269) reports power, brightness, temperature and active effect. [Multizone lights inherit HS and colour temperature modes](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/lifx/light.py#L469-L552). Zone commands do not supply a live colour map to this card.

The rope illustrates one reported HS sample or an approximate white within the reported Kelvin limits. A single sample cannot establish that every zone matches. Active effects appear as text with neutral artwork. Missing colour, zero or missing brightness, unexpected zone arrays, stale restored states and unavailable entities clear the sample. Only the on badge pulses. Reduced motion or `animations: false` stops that cue. This view sends no commands.

![Neon Flex cards with synthetic Home Assistant reports](../lifx-neon.gif)

[160 px compact](../lifx-neon-160.png) · [320 px normal](../lifx-neon-320.png). The stills follow table order and use reduced motion.
