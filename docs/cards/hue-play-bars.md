# Philips Hue Play single light bars

Choose the matching finish in the [LED strip card](led-strip.md). Map **one individual Hue Bridge light** manually using the [Home Assistant Hue integration](https://www.home-assistant.io/integrations/hue/). Verify the hardware and pairing yourself. A room, zone or sync box cannot identify an individual bar's colour. Registry platform conflicts and explicit group flags suppress the illustration's light output. The card cannot detect every group or verify a finish from a light entity.

| Selector | UK single pack | Signify product code | EAN |
|---|---|---|---|
| `hue_play_7820130p7` | [7820130P7, black](https://www.philips-hue.com/en-gb/p/hue-white-and-colour-ambiance-play-light-bar-single-pack/7820130P7) | 915005733701 | 8718696170717 |
| `hue_play_7820131p7` | [7820131P7, white](https://www.philips-hue.com/en-gb/p/hue-white-and-colour-ambiance-play-light-bar-single-pack/7820131P7) | 915005734401 | 8718696170748 |

[Signify's EU declaration, appendix p. 2](https://www.assets.signify.com/is/content/Signify/Assets/hue/global/legal/new/20250509-philips-hue-portable-luminaires-202407-eu-doc.pdf#page=2) identifies the two EU/UK single packs. The schematic looks directly at the 253 × 44 mm diffuser face and surrounding shell. See Signify's [black](https://www.assets.signify.com/is/image/Signify/7820130P7-banner-MainProduct-RTP-01?wid=600) and [white](https://www.assets.signify.com/is/image/Signify/7820131P7-Carousel-MainProduct-RTP-01?wid=600) product images.

```yaml
type: custom:appliance-led-strip-card
model: hue_play_7820130p7
entity: light.desk_play
compact: true
```

[Home Assistant Core 2026.12.4 Hue v2](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/hue/v2/light.py#L161-L217) reports on/off, brightness and the active XY or colour-temperature mode. The display approximates those values in RGB. A valid reported RGB or HS mode is also accepted when listed by the entity. The bar requires a current colour and brightness to light up. Colour temperatures must fall within the listed 2000–6500 K range and any reported limits. The percentage is the reported brightness level.

Only the on badge pulses. Reduced motion or `animations: false` disables this cue. [Active effects](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/hue/v2/light.py#L260-L268) suppress colour output because the entity provides no sample of the changing light. No simulated gradient, segments, sync colours or control actions are included.

## Synthetic card previews

![Actual card with simulated XY, warm white, off and unavailable reports](../hue-play-bars.gif)

[320 px normal](../hue-play-320.png) · [160 px compact](../hue-play-160.png)

The fixtures use the built card and synthetic HA entities. No physical pairing was tested.

## Mapping and editor safeguards

The visual editor redraws the relevant fields on a model change. It retains the Lovelace card type and common settings such as layout, size and transparency. Earlier strip control settings stay in the editor configuration for switching back. The Hue Play renderer ignores them and requires a manually selected light.

Restored and assumed states clear both the status animation and the brightness and colour output. Group and segment reports are also rejected. A device registry update can invalidate a previous reading even when the light state has not changed. Active dynamics or gradient data suppress the diffuser colour.

The checks follow Home Assistant Core 2026.12.4.

- [Hue v1 groups](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/hue/v1/light.py#L641) expose `is_hue_group`.
- [Hue v2 grouped lights](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/hue/v2/group.py#L85-L161) use the translation key `hue_grouped_light` and supply group flags, type and member lists. [Rooms and zones](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/hue/v2/device.py#L33-L46) register as service devices.
- [Hue v2 resource IDs](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/hue/v2/entity.py#L50-L61) alone cannot distinguish individual lights from rooms. [Gradient segments](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/hue/v2/light.py#L47-L49) have an explicit `_segment_<number>` suffix and a [segment translation key](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/hue/v2/light.py#L372-L401). The card checks these fields when available. It never guesses from the display name.
