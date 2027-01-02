# Philips Hue Play gradient lightstrips for PC

Choose the matching 24–27 inch kit on the **LED strip** card and select one physical Hue Bridge light. The three-monitor kit uses one strip. Neither drawing adds controls.

| Monitor setup | Finish | Overall length | Philips UK EAN | Signify 12NC | Device model | Selector |
| --- | --- | --- | --- | --- | --- | --- |
| Single | Black silicone | 905 mm | [8719514434479](https://www.philips-hue.com/en-gb/p/lightstrips-play-gradient-lightstrip-for-pc/8719514434479) | 929003498501 | LCX005 | `hue_play_pc_929003498501` |
| Triple | Black silicone | 1875 mm | [8719514434592](https://www.philips-hue.com/en-gb/p/lightstrips-play-gradient-lightstrip-for-pc/8719514434592) | 929003498701 | LCX007 | `hue_play_pc_929003498701` |

![Synthetic light reports in the built card showing separate samples, uniform colour, missing data, Kelvin and off](../hue-pc-strips.gif)

[160 px compact](../hue-pc-strips-160.png) · [320 px normal](../hue-pc-strips-320.png). Both stills use reduced motion. The single-monitor example shows three separate XY reports. The triple-monitor example shows one uniform parent fallback.

```yaml
type: custom:appliance-led-strip-card
model: hue_play_pc_929003498501
entity: light.play_pc
segment_entities:
  - light.play_pc_segment_1
  - light.play_pc_segment_2
  - light.play_pc_segment_3
```

Use the actual entity IDs from your bridge. Omit the optional list for a single reported parent sample.

## Reading the illustration

The front faces the pale diffuser. The [single kit](https://www.assets.signify.com/is/image/Signify/8719514434479-929003498501-Hue_Play-gradient-PC-lightstrip-24-27-inch-EU-BOX) has two curved and two straight mounts. The [triple kit](https://www.assets.signify.com/is/image/Signify/8719514434592-929003498701-Hue_Play-gradient-PC-lightstrip-3x-24-27-inch-EU-BOX) has two curved and six straight mounts. Their positions are illustrative. The drawings fit the card independently, with thicker strips for small displays. No monitor activity, screen content or physical placement is detected.

- The [device catalogue](https://github.com/Koenkk/zigbee-herdsman-converters/blob/72e1cdc070c12011a35271434befbf2b543a2850/src/devices/philips.ts#L3805-L3824) maps these EANs to gradient-capable LCX005 and LCX007 devices. The card requires a [Home Assistant Hue](https://www.home-assistant.io/integrations/hue/) device association. An explicit conflicting model ID clears the report.
- [Hue V2 creates point lights only for gradient resources](https://github.com/home-assistant/core/blob/9c19ae9e221a579a1c039460f55653d9790e0a7e/homeassistant/components/hue/v2/light.py#L66-L76). They can be [hidden by default and share the parent brightness](https://github.com/home-assistant/core/blob/9c19ae9e221a579a1c039460f55653d9790e0a7e/homeassistant/components/hue/v2/light.py#L375-L424). Select 2–8 separate point lights from the same device in display order, starting at the lower left. Equal bands show the mapped colours without interpolation. The number of samples is independent of the monitor count.
- If any point matches the parent XY, the entire drawing uses the parent sample because [Home Assistant can substitute parent XY for an absent point](https://github.com/home-assistant/core/blob/9c19ae9e221a579a1c039460f55653d9790e0a7e/homeassistant/components/hue/v2/light.py#L47-L55). A coincidental match can therefore hide a real split. Colour-temperature mode uses the reported parent Kelvin value.
- Unsupported effects, streaming, active dynamics, incomplete XY mappings and unavailable reports suppress tint. Only the on badge pulses. Reduced motion or `animations: false` disables it.
