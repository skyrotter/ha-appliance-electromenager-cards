# Star / galaxy projector

`custom:appliance-star-projector-card`

<p align="center"><img src="../1056-star-projector.gif" width="720" alt="Star projector card: colours, effect, music mode, off; with a DIY scene menu and without tiles"></p>

**Star, galaxy or nebula projector**, drawn from the Govee H6095 but usable with any projector that Home Assistant sees as a `light` (or a simple `switch`). When it is on, a beam leaves the lens, coloured clouds drift slowly and stars twinkle. The colour and the intensity follow the light; the projection fades away when it is switched off.

While an effect is running, lights usually don't report its real colours: the nebula then turns multicoloured, the card does not copy each effect. The music mode makes the nebula pulse; it is an animation, it does not follow the sound.

## Options

`device`: choose the device (or several) and the card finds the entities by itself: `entity_power`, `entity_energy`, `entity`. Never filled by itself, because it can switch, open or restart something: `entity_music`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

- `entity`: the projector (`light`, `switch` or `input_boolean`). On / off button, and a brightness slider with its percentage when the light can be dimmed
- `entity_scene`: `select` or `input_select` with the scenes. Without it, the effect menu uses the light's `effect_list`
- `entity_diy_scene`: `select` or `input_select` with your own scenes: a second menu below the effects, with the same look
- `entity_music`: `switch` of the music mode (adds a button)
- `entity_connectivity`: `binary_sensor`; when it is off, the card shows "Offline" and the controls are disabled
- `color`: fixed colour (`#rrggbb` or a CSS name) instead of the one the light reports
- `entity_power`, `entity_energy`: optional tiles
- `tiles_position: right`: projector on the left, controls and tiles on the right
- `show_status`, `show_controls`, `show_effects` (effect menu), `show_brightness`, `show_effect` (current effect tile), `show_power`, `show_energy`
- `compact`, `language`, `labels`, `extra_tiles`, `extra_controls`, `illustration_size`, `transparent`, `animations`, `tap_action`, `hold_action`

```yaml
type: custom:appliance-star-projector-card
name: Star projector
entity: light.star_light_projector
entity_scene: select.star_light_projector_scene
entity_diy_scene: select.star_light_projector_diy_scene
entity_music: switch.star_light_projector_music_mode
entity_connectivity: binary_sensor.star_light_projector_connectivity
show_brightness: false         # the percentage is next to the slider
show_effect: false             # the effect is in its menu
```

Sound, volume, laser or rotation can be added with `extra_controls`, if your integration has them.

[← All cards](../../README.md#the-cards)
