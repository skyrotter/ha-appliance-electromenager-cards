# Philips Hue Play gradient light tubes

Choose the exact UK tube on the **LED strip** card. Map one physical Hue Bridge light. Optionally select its separate Hue V2 point lights in display order. This view is read-only.

| Size | Finish | Signify 12NC | Philips UK EAN | Selector |
| --- | --- | --- | --- | --- |
| Compact | White | 915005987901 | [8718696176290](https://www.philips-hue.com/en-gb/p/hue-white-and-colour-ambiance-play-gradient-light-tube-compact/8718696176290) | `hue_tube_915005987901` |
| Compact | Black | 915005988001 | [8718696176306](https://www.philips-hue.com/en-gb/p/hue-white-and-colour-ambiance-play-gradient-light-tube-compact/8718696176306) | `hue_tube_915005988001` |
| Large | White | 915005988101 | [8718696176313](https://www.philips-hue.com/en-gb/p/hue-white-and-colour-ambiance-play-gradient-light-tube-large/8718696176313) | `hue_tube_915005988101` |
| Large | Black | 915005988201 | [8718696176320](https://www.philips-hue.com/en-gb/p/hue-white-and-colour-ambiance-play-gradient-light-tube-large/8718696176320) | `hue_tube_915005988201` |

![Front views cycling through synthetic split, uniform, missing, warm white and off reports](../hue-tubes.gif)

[160 px compact](../hue-tubes-160.png) · [320 px normal](../hue-tubes-320.png). Both stills use reduced motion. In reading order they show distinct samples, a parent XY fallback, reported 2750 K and distinct samples. The badge pulse is the only animation. All previews use synthetic reports rendered by the built card.

```yaml
type: custom:appliance-led-strip-card
model: hue_tube_915005987901
entity: light.play_tube
segment_entities:
  - light.play_tube_segment_1
  - light.play_tube_segment_2
  - light.play_tube_segment_3
```

Replace the example IDs with actual Hue lights. The card accepts 2–8 different segment lights from the same device. The example count does not specify hardware capacity. Omit the list for a single parent sample.

## How to read the front view

- Philips shows a rotating diffuser between two fixed supports. The drawing faces the diffuser forward and scales the thickness for small cards. Signify's dimension drawings show [877 mm compact](https://www.assets.signify.com/is/image/Signify/8718696176290-915005987901-Hue_WCA-Play-gradient-light-tube-compact-white-EU-UK-GVR-TRN) and [1377 mm large](https://www.assets.signify.com/is/image/Signify/8718696176320-915005988201-Hue_WCA-Play-gradient-light-tube-large-black-EU-UK-GVR-TRN). The finish and placement are manual.
- The device catalogue independently identifies gradient capability for [compact black](https://github.com/Koenkk/zigbee-herdsman-converters/blob/72e1cdc070c12011a35271434befbf2b543a2850/src/devices/philips.ts#L1316-L1320) and [the other three 12NCs](https://github.com/Koenkk/zigbee-herdsman-converters/blob/72e1cdc070c12011a35271434befbf2b543a2850/src/devices/philips.ts#L4749-L4768). This profile uses only the [Home Assistant Hue integration](https://www.home-assistant.io/integrations/hue/). The catalogue does not establish that a particular bridge exposes point lights.
- [Hue V2 creates point lights only for gradient resources](https://github.com/home-assistant/core/blob/9c19ae9e221a579a1c039460f55653d9790e0a7e/homeassistant/components/hue/v2/light.py#L66-L76). They can be [hidden by default and share parent brightness](https://github.com/home-assistant/core/blob/9c19ae9e221a579a1c039460f55653d9790e0a7e/homeassistant/components/hue/v2/light.py#L375-L424). A Hue device association is required. An explicit conflicting model ID suppresses the report.
- In XY mode, separate valid reports appear in equal-width bands in list order. They convey no measured pixel positions, interpolation or screen content. If any XY point matches the parent, the whole diffuser shows the parent sample because [Home Assistant can substitute parent XY for absent points](https://github.com/home-assistant/core/blob/9c19ae9e221a579a1c039460f55653d9790e0a7e/tests/components/hue/test_light_v2.py#L650-L666). A real matching point can therefore suppress an otherwise valid split. In colour-temperature mode only the reported parent Kelvin value applies.
- Incomplete XY mappings, active effects, streaming or dynamics clear the tint. Unknown, off, assumed, restored and unavailable reports never retain stale colours. No sync box state or scene is inferred.

The ordinary Play bars, Govee, Nanoleaf, Shelly and SONOFF profiles retain their individual reporting rules. They do not accept the tube mapping. For WLED use [generic segment samples](segment-samples.md) because a controller alone does not establish the shape of the attached strip.
