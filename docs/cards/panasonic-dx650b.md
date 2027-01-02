# Panasonic VIERA TX-49DX650B (UK)

Choose **Panasonic VIERA TX-49DX650B (UK)** on the TV card and select its paired Panasonic VIERA media player. The artwork always faces forward. The stand is a manual choice.

| Model key | Factory finish | Mount | Style key |
|---|---|---|---|
| `panasonic_tx49dx650b` | Silver | Style 1, feet facing out (default) | `feet` |
| `panasonic_tx49dx650b` | Silver | Style 2, feet facing in | `feet_narrow` |
| `panasonic_tx49dx650b` | Silver | Wall, without feet | `wall` |

```yaml
type: custom:appliance-tv-card
model: panasonic_tx49dx650b
entity: media_player.living_room_viera
style: feet_narrow
```

Replace the example entity with your own. Set `layout: split` for the compact example or `animations: false` for a steady power symbol.

## What the card displays

[Home Assistant lists the exact TX-49DX650B](https://www.home-assistant.io/integrations/panasonic_viera/#currently-known-supported-models). This read-only front requires an entity registered to `panasonic_viera`. It accepts only explicit `on` and `off` states. While on, it can show a reported source and volume with a mute icon. The ring represents the on report. Reduced motion stops the pulse. The card shows no programme, inferred playback or control buttons. Missing, unknown, unavailable, restored, assumed or incompatible reports clear the cue and readings.

Home Assistant Core 2026.12.4 [exposes the remote state and attributes](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/panasonic_viera/media_player.py#L101-L133). [Communication errors can produce an off report](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/panasonic_viera/__init__.py#L326-L350). The card cannot verify physical power independently. Model selection does not detect hardware. The shared manual also covers TX-55DX650B, but the integration list does not establish that sibling. This profile makes no compatibility claim for Fire TV.

## Physical references

[Panasonic UK operating instructions TQB0E2654U](https://tda.panasonic-europe-service.com/GetDoc.aspx?did=251885&fmt=pdf&lang=en&src=1) show the reversible pedestal on pages 7–9, the 1,106 × 646 mm cabinet and 699 mm assembled height on page 19, and the 400 × 400 mm wall mounting pattern on page 21. The [UK model record](https://www.ebay.co.uk/p/1770496500) identifies Silver and shows the [bezel and feet](https://i.ebayimg.com/images/g/dqoAAOSw6n5XscUg/s-l1200.jpg). Foot outlines are schematic. No product photograph is loaded by the card.

## Browser examples

Synthetic reports in Chromium demonstrate the distributed card. No live television or account was used.

![Power, off and unavailable states across the three mounts](../dx650b-states.gif)

![Three fronts at 320 pixels each](../dx650b-320.png)

![Split layout at 160 pixels each](../dx650b-160.png)
