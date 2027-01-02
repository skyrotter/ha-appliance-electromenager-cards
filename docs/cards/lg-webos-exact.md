# LG webOS televisions by model number

For UK NanoCell TVs with two foot positions on selected sizes, see the [NANO90A6B guide](lg-nano90a6b.md).

For the five US OLED evo G4 models with manual pedestal and wall choices, see the [G4 guide](lg-g4-us.md).

For UK OLED evo sets, see the [C44LA guide](lg-c44la.md) and [C54LA guide](lg-c54la.md). They describe the exact registry checks, pedestal heights and playback symbols. The eight earlier models below keep their own options.

Use the [television card](tv-category-models.md) with an explicit [LG webOS TV](https://www.home-assistant.io/integrations/webostv/) media player. The [existing LG family drawings](lg-tv.md) keep their original keys and behavior.

```yaml
type: custom:appliance-tv-card
entity: media_player.living_room
model: lg_oled55c8pla
show_source: true
show_volume: true
show_media: true
```

The default view shows the factory stand from the front. Use `style: angle` for an oblique illustration or `style: wall` to remove the stand. The card ignores other stand and finish overrides on these eight models. LG's dimensions set the proportions and its product photos or diagrams inform the bezel, stand span and visible finish. Colors below describe appearance in those references. The drawings simplify reflections, depth and mounting details.

![Synthetic webOS examples at 320 pixels per card](../lg-webos-320.png)

[Compact examples at 160 pixels](../lg-webos-160.png) use reduced motion. Both previews use synthetic states and sample media names.

## Model evidence

Each LG link identifies the exact regional product. The linked Home Assistant reports document use with that model, including limitations. They cannot establish support for every firmware version or attribute.

| LG reference | Model key | Visible factory support | Home Assistant owner evidence |
|---|---|---|---|
| [OLED55C8PLA](https://www.lg.com/uk/tvs/oled-tv/oled55c8pla/) | `lg_oled55c8pla` | Silver-gray scoop | [#88699](https://github.com/home-assistant/core/issues/88699) Live TV source and icon reported |
| [OLED65C9PLA](https://www.lg.com/uk/tvs/oled-tv/oled65c9pla/) | `lg_oled65c9pla` | Dark low wedge | [#88699](https://github.com/home-assistant/core/issues/88699) Live TV source selected with missing icon |
| [43UN7000PUB](https://www.lg.com/ca_en/tv-soundbars/4k-uhd-tvs/43un7000pub/) | `lg_43un7000pub` | Black splayed feet | [#101707](https://github.com/home-assistant/core/issues/101707) Four working sets reported |
| [65NANO917NA](https://www.lg.com/pl/telewizory-i-soundbary/nanocell/65nano917na/) | `lg_65nano917na` | Graphite arc | [#74888](https://github.com/home-assistant/core/issues/74888) Intermittent disconnections after initially working |
| [65QNED916QE](https://www.lg.com/uk/tvs-soundbars/qned/65qned916qe/) | `lg_65qned916qe` | Silver arc | [#193097](https://github.com/home-assistant/core/issues/193097) Settings reads worked, writes failed. No playback guarantee |
| [55UJ6307](https://www.lg.com/cz/tv-a-soundbars/uhd-tv/55uj6307/) | `lg_55uj6307` | Dark wide feet | [#197026](https://github.com/home-assistant/core/issues/197026) HA retained on briefly after power-off |
| [43UQ70006LB](https://www.lg.com/it/tv-soundbar/tv-uhd-4k/43uq70006lb/) | `lg_43uq70006lb` | Black inset feet | [#155908](https://github.com/home-assistant/core/issues/155908) Previously working setup with Wake-on-LAN regression |
| [55UH605V](https://www.lg.com/uk/tvs/led-tv/55uh605v/) | `lg_55uh605v` | Dark branching feet | [#102003](https://github.com/home-assistant/core/issues/102003) Delayed on state |

## State and controls

[Core webostv media player](https://github.com/home-assistant/core/blob/519d9d22e6aeb8830f12d45400016d280f2170b1/homeassistant/components/webostv/media_player.py#L142-L188) and [its dependency pin](https://github.com/home-assistant/core/blob/519d9d22e6aeb8830f12d45400016d280f2170b1/homeassistant/components/webostv/manifest.json) describe the integration path. HA can report on or off and can supply playing, paused or idle with explicit media state. Without playback telemetry an on state stays on. Assumed playback is suppressed. Source and numeric volume appear only when available on an active set. A title can appear for reported playing, paused or buffering. Unknown, missing, off and unavailable readings clear stale media details.

These selections are read-only. They ignore inherited remote controls, actions, photos and secondary power or screen sensors. The glass stays static and carries no app images, physical indicator or inferred picture. Home Assistant can lag behind the set. Validation used synthetic browser fixtures only.

## Deferred references

- [OLED48A2PUA](https://github.com/home-assistant/core/issues/101707) also appears as PUB in the same report.
- [65SM9010PLA](https://www.lg.com/uk/tvs/smart-tv/65sm9010pla/) lists a smaller height with the stand than without it.
- [43UM7100PLB](https://github.com/home-assistant/core/issues/151466) and [49UJ6300](https://github.com/home-assistant/core/issues/106981) lack affirmative model-specific telemetry in the reviewed reports.
- [North American C8 references](https://github.com/home-assistant/core/issues/195084) remain outside this list. The 55-inch silhouette duplicates the selected C8 and the [65-inch model](https://www.lg.com/ca_en/tv-soundbars/oled/oled65c8pua/) has a confirmed 1449 × 831 mm panel but only a connection comparison in that report. No suffix substitution is automatic.
