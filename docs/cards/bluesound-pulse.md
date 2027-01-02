# Bluesound PULSE speakers

Choose the exact model and finish in the smart speaker card. Use the `media_player` entity belonging to that BluOS player. The card does not identify the finish or generation from a room name.

| Selector | OEM front and order codes | Width × height |
|---|---|---|
| `bluesound_pulse_flex_2i` | [PULSE FLEX 2i](https://www.bluesound.com/products/pulse-flex-2i), PULSE FLEX 2i BLK / WHT | [125 × 183 mm](https://cdn.shopify.com/s/files/1/0729/0096/8495/files/Bluesound-PULSE-FLEX-2i-Data-Sheet.pdf) |
| `bluesound_pulse_mini_2i` | [PULSE MINI](https://www.bluesound.com/products/pulse-mini), PULSE MINI 2i BLK / WHT | 335 × 172 mm |
| `bluesound_pulse_2i` | [PULSE](https://www.bluesound.com/products/pulse), PULSE 2i BLK / WHT | 420 × 198 mm |

The PULSE and MINI store headings omit the generation. The variant SKUs on those pages identify the 2i models. Both finishes use original vector drawings based on the corresponding front photos. The newer P130 FLEX has different hardware.

```yaml
type: custom:appliance-smart-speaker-card
model: bluesound_pulse_mini_2i
finish: white
entity: media_player.living_room
```

Set `finish` to `black` or `white`. Use `layout: split` for a compact side-by-side layout.

## PULSE FLEX P130

Choose `bluesound_pulse_flex_p130` for the 131 × 196 mm model. The [manufacturer's front photographs and specifications](https://www.bluesound.com/products/pulse-flex) show a fabric grille above a short rounded base. The [variant records](https://www.bluesound.com/products/pulse-flex.js) link each SKU to its own photograph. [UK listing](https://petertyson.co.uk/bluesound-pulse-flex-p130-tan).

| Finish key | Cabinet / textile | Order code |
|---|---|---|
| `black` (default) | Black / Charcoal | P130BLKUNV |
| `white` | White / Pebble Grey | P130WHTUNV |
| `tan` | White / Tan | P130TANUNV |

```yaml
type: custom:appliance-smart-speaker-card
model: bluesound_pulse_flex_p130
finish: tan
entity: media_player.living_room
```

The front is fixed for every view setting. Home Assistant explicitly lists PULSE FLEX and Bluesound specifies BluOS for this generation. Select an existing Bluesound player manually. The integration documentation covers the family and gives no P130 firmware guarantee. These previews use synthetic reports in Chromium.

![P130 playback glyph at 320 pixels](../p130.gif)

![P130 compact cards at 160 pixels](../p130-160.png)

[Still image of the three fronts](../p130-320.png)

## Reading the card

[Home Assistant Bluesound](https://www.home-assistant.io/integrations/bluesound/) supports BluOS players, including PULSE speakers. All four product listings document BluOS. Core 2026.12.4 [pins pyblu 2.2.0](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/bluesound/manifest.json). Its [media player state mapping](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/bluesound/media_player.py#L157-L171) reports play or stream as playing, pause as paused and grouped followers as idle. An idle follower can still participate in group playback. Off can reflect lost availability.

The glyph above the cabinet reflects the entity's playback state. It does not measure audible sound or reproduce a device LED. The grille stays fixed. Reduced motion stops the glyph animation. The [volume value](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/bluesound/media_player.py#L260-L274) can refer to a group. Existing controls depend on the media player's advertised features.

## Synthetic browser previews

![Both finishes at 320 pixels](../bluesound-pulse-320.png)

![Compact split layout at 160 pixels](../bluesound-pulse-160.png)
