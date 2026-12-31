# Star / galaxy projector

`custom:appliance-star-projector-card`

<p align="center"><img src="../1056-star-projector.gif" width="720" alt="Star projector card: colours, effect, music mode, off; with a DIY scene menu and without tiles"></p>

<p align="center"><img src="../1135-projector-controls.gif" width="720" alt="Star projector card: colour panel with zones, nebula, stars, sound and volume; sliders in extra_controls"></p>

**Star, galaxy or nebula projector**, drawn from the Govee H6095 but usable with any projector that Home Assistant sees as a `light` (or a simple `switch`). When it is on, a beam leaves the lens, coloured clouds drift slowly and stars twinkle. The colour and the intensity follow the light; the projection fades away when it is switched off.

While an effect is running, lights usually don't report its real colours: the nebula then turns multicoloured, the card does not copy each effect. The music mode makes the nebula pulse; it is an animation, it does not follow the sound.

## Options

`device`: choose the device (or several) and the card finds the entities by itself: `entity_power`, `entity_energy`, `entity`. Never filled by itself, because it can switch, open or restart something: `entity_music`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

- `entity`: the projector (`light`, `switch` or `input_boolean`). On / off button, and a brightness slider with its percentage when the light can be dimmed
- `entity_scene`: `select` or `input_select` with the scenes. Without it, the effect menu uses the light's `effect_list`
- `entity_diy_scene`: `select` or `input_select` with your own scenes: a second menu below the effects, with the same look
- `entity_music`: `switch` of the music mode (adds a button)
- `entity_zones`: list of up to 7 `light` entities, one per colour zone (1 to 6 clockwise from the top left, 7 in the centre, as on the Govee H6095). Each zone colours its part of the nebula
- `entity_nebula`, `entity_stars`: `switch` of the nebula and of the stars (adds a button each). When one is off, it also leaves the drawing
- `entity_sound`: `switch` of the background sound (adds a button; the speaker lights up)
- `entity_sound_track`: `select` or `input_select` with the sounds, a menu with the same look as the effects
- `entity_volume`: `number` or `input_number`, a volume slider. The value is sent when you release it
- `entity_connectivity`: `binary_sensor`; when it is off, the card shows "Offline" and the controls are disabled
- `color`: fixed colour (`#rrggbb` or a CSS name) instead of the one the light reports
- `entity_power`, `entity_energy`: optional tiles
- `tiles_position: right`: projector on the left, controls and tiles on the right
- `show_status`, `show_controls`, `show_effects` (effect menu), `show_color` (colour button), `show_brightness`, `show_effect` (current effect tile), `show_power`, `show_energy`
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

The **palette button** appears when the light supports colours, or with `entity_zones`. It opens a panel to choose what to paint (everything or one zone), then a colour or a hue.

With the local [govee_h6095](https://github.com/itsjustdeepred/govee_h6095) integration (replace the entity ids with yours):

```yaml
type: custom:appliance-star-projector-card
entity: light.star_light_h6095
entity_zones:
  - light.star_light_h6095_zone_1
  - light.star_light_h6095_zone_2
  - light.star_light_h6095_zone_3
  - light.star_light_h6095_zone_4
  - light.star_light_h6095_zone_5
  - light.star_light_h6095_zone_6
  - light.star_light_h6095_zone_7
entity_nebula: switch.star_light_h6095_nebula
entity_stars: switch.star_light_h6095_stars
entity_sound: switch.star_light_h6095_white_noise
entity_sound_track: select.star_light_h6095_white_noise_track
entity_volume: number.star_light_h6095_volume
extra_controls:
  - { entity: number.star_light_h6095_nebula_speed, name: Nebula speed, icon: mdi:speedometer, control: slider }
  - { entity: number.star_light_h6095_star_brightness, name: Star brightness, icon: mdi:brightness-6, control: slider }
```

This integration only reads back the power and the brightness: a change made in the Govee app or on the projector is not seen by Home Assistant, so the card does not show it. On this projector, choosing a colour or changing a layer also ends the current scene.

Anything else (laser, rotation, speeds) can be added with [`extra_controls`](../configuration.md#extra-controls-extra_controls), if your integration has it.

[← All cards](../../README.md#the-cards)
