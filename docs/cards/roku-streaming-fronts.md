# Roku Streaming Stick and Express 4K

Select the exact player on the [TV-box card](tv-box.md). The four profiles use a front view and the existing Roku controls.

```yaml
type: custom:appliance-tv-box-card
entity: media_player.lounge
model: roku_stick_3840
```

| Model key | Player | Physical reference |
|---|---|---|
| `roku_stick_3840` | Streaming Stick HD, 3840EU-GB | [Black with purple lettering](https://image.roku.com/w/rapid/images/undefined/997838cc-2131-4d2c-834d-157f0e120fd7.png), [HDMI end and broad face](https://image.roku.com/c3VwcG9ydC1B/Roku-Streaming-Stick---2025.pdf#page=2) |
| `roku_stick_plus_3830` | Streaming Stick Plus, 3830EU-GB | [Black with grey lettering](https://image.roku.com/w/rapid/images/undefined/c9860bf9-2981-4718-896c-99dc2a72cfcd.png), [HDMI end and broad face](https://image.roku.com/c3VwcG9ydC1B/Roku-Streaming-Stick-Plus---2025.pdf#page=2) |
| `roku_express_4k_3940` | Express 4K, 3940 | [Black curved receiver](https://image.roku.com/c3VwcG9ydC1B/Roku-Express-4K-QSG-US-Fall2022.pdf#page=2) |
| `roku_express_4k_plus_3941` | Express 4K+, 3941 | [Shared black receiver](https://image.roku.com/c3VwcG9ydC1B/Roku-Express-4K-Plus-QSG-US-Fall2022-pdf.pdf#page=2), [front detail](https://images.contentstack.io/v3/assets/blt7e9bdfb5b3e9fadb/blt341e794a7c5f916e/69819a5a30e8d31b364ca81a/Express-4K-Plus-Hero-US-831-x-339.jpg) |

Roku identifies the [Stick](https://www.roku.com/products/players/roku-streaming-stick) and [Stick Plus](https://www.roku.com/products/players/roku-streaming-stick-plus) on its product pages. The [Stick setup guide](https://support.roku.com/en-us/article/learn-about-streaming-stick-4k4kplus) and [Express setup guide](https://support.roku.com/en-us/article/learn-about-express-4k4kplus) link the installation sheets. The Express bundles have different remotes and share the same cabinet illustration.

## Reported state

Use the [Home Assistant Roku integration](https://www.home-assistant.io/integrations/roku/) with local network access enabled on the player. Core 2026.12.4 uses [Roku ECP 0.19.5](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/roku/manifest.json) and [records the model number as hardware version](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/roku/entity.py#L43-L44). Selection is manual. A conflicting platform or hardware number in the registry prevents the card from displaying another player's state. Missing registry information cannot confirm a model match.

The [Core media player](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/roku/media_player.py#L126-L148) can report an open app as on without reporting playback. The screen uses symbolic playing and paused cues only for corresponding non-assumed states. Unknown and unavailable states stay neutral. Reduced motion suppresses animation. Cabinet details stay static and indicate neither LED status nor electrical power. Controls depend on advertised features and the existing remote mapping.

These synthetic previews use the built card. Compatibility depends on Roku ECP availability and the attributes exposed by the individual player. No hardware was tested.

![320 px cards with synthetic playing, paused and idle states](../roku-streaming-320.png)

![160 px compact cards](../roku-streaming-160.png)
