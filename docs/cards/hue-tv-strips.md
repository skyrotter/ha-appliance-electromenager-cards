# Philips Hue Play gradient TV lightstrips

Select the UK strip on the **LED strip** card. Assign its individual Hue Bridge light and optionally map separate Hue V2 point lights. This illustration is read-only.

| TV size label | Finish | Overall length | Philips UK EAN | Signify 12NC | Device model | Selector |
| --- | --- | --- | --- | --- | --- | --- |
| 65 inch | Black silicone | 2540 mm | [8718699784775](https://www.philips-hue.com/en-gb/p/hue-white-and-colour-ambiance-play-gradient-lightstrip-65-inch/8718699784775) | 929002422801 | LCX002 | `hue_play_strip_929002422801` |
| 75 inch | Black silicone | 3040 mm | [8718699784799](https://www.philips-hue.com/en-gb/p/hue-white-and-colour-ambiance-play-gradient-lightstrip-75-inch/8718699784799) | 929002422901 | LCX003 | `hue_play_strip_929002422901` |

![Built card cycling through synthetic point reports, parent colour, missing data, Kelvin and off](../hue-tv-strips.gif)

[160 px compact](../hue-tv-strips-160.png) · [320 px normal](../hue-tv-strips-320.png). Both stills use reduced motion. The left strip shows three distinct samples and the right shows the uniform Hue parent fallback.

```yaml
type: custom:appliance-led-strip-card
model: hue_play_strip_929002422801
entity: light.play_gradient
segment_entities:
  - light.play_gradient_segment_1
  - light.play_gradient_segment_2
  - light.play_gradient_segment_3
```

Use your actual entity IDs. The front faces the diffuser in an illustrative three-sided mounting arrangement with rounded corners. The [black backing and pale diffuser](https://www.assets.signify.com/is/image/Signify/8718699784775-929002422801-Carousel-AlternativeProduct-APP_02) and [curved and straight mounts](https://www.assets.signify.com/is/image/Signify/8718699784799-929002422901-Carousel-BoxContentShot-WITB_04) follow Signify's product illustrations. Strip thickness is exaggerated for legibility. The card does not detect installation geometry, TV state, screen colours or sync activity.

## What the colours mean

- The [device catalogue](https://github.com/Koenkk/zigbee-herdsman-converters/blob/72e1cdc070c12011a35271434befbf2b543a2850/src/devices/philips.ts#L3784-L3795) identifies both model codes as gradient-capable. The card uses [Home Assistant Hue](https://www.home-assistant.io/integrations/hue/) exclusively. The registry must associate the parent light with a Hue device. Conflicting model IDs are rejected.
- [Hue V2 creates separate point lights only for a gradient resource](https://github.com/home-assistant/core/blob/9c19ae9e221a579a1c039460f55653d9790e0a7e/homeassistant/components/hue/v2/light.py#L66-L76). They may be [hidden by default and share the parent's brightness](https://github.com/home-assistant/core/blob/9c19ae9e221a579a1c039460f55653d9790e0a7e/homeassistant/components/hue/v2/light.py#L375-L424). If available, select 2–8 of them in display order, from the lower left across the top to the lower right. Each band occupies the same length. This is a visual comparison of reports, without interpolation or inferred LED positions.
- If any mapped XY equals the parent XY, the entire strip shows the parent sample. [Home Assistant substitutes parent colour for missing points](https://github.com/home-assistant/core/blob/9c19ae9e221a579a1c039460f55653d9790e0a7e/homeassistant/components/hue/v2/light.py#L47-L55), so even a coincidental match can hide a real split. Omit the mapping for a single reported parent colour. Kelvin mode uses only the parent temperature.
- Incomplete or invalid XY mappings, effects, streaming, dynamics and unavailable reports suppress the tint. Only the on badge pulses. Reduced motion and `animations: false` stop it.
