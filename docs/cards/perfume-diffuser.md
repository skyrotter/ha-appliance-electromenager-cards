# Perfume diffuser

`custom:appliance-perfume-diffuser-card`

<p align="center"><img src="../1059-perfume-diffuser.gif" width="720" alt="Perfume diffuser card: intensity 1, 2 and 3, low perfume, no cartridge, off; also with the tiles on the right"></p>

**Perfume diffuser**, drawn from the Rituals Perfume Genie 3.0 but usable with any diffuser that Home Assistant can switch on and off. A scented mist leaves the neck: the higher the intensity, the denser, higher and faster it gets. No mist when the diffuser is off or has no cartridge.

With the official [Rituals Perfume Genie](https://www.home-assistant.io/integrations/rituals_perfume_genie/) integration, adding the card fills in the entities by itself.

## Options

`device`: choose the device (or several) and the card finds the entities by itself: `entity_battery`, `entity_power`, `entity_energy`, `entity`, `entity_intensity`, `entity_perfume`, `entity_level`, `entity_cartridge`, `entity_room_size`, `entity_charging`. Here the main entity can be the switch of that device, since the card is about it. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

- `entity`: the diffuser (`switch`, `fan`, `humidifier`, `light`, `input_boolean`)
- `entity_intensity`: `number` or `select`. Up to 6 steps: one button per step; more: a slider. A `fan` works too (speed in %)
- `entity_perfume`: name of the perfume in the diffuser
- `entity_level`: perfume left (%). `low_level` (default `15`): warning at or below this value
- `entity_cartridge`: `binary_sensor`, `on` = inserted. When it is `off`: "No cartridge" warning
- `entity_room_size`: room size
- `entity_battery`, `entity_charging`: for models with a battery. `battery_low` (default `15`): warning at or below this value, except while charging
- `entity_power`, `entity_energy`: optional tiles
- `color`: colour of the mist and buttons (`#rrggbb` or a CSS name)
- `tiles_position: right`: diffuser on the left, controls and tiles on the right
- `show_status`, `show_controls`, `show_perfume`, `show_level`, `show_room`, `show_battery`, `show_power`, `show_energy`
- `compact`, `language`, `labels`, `extra_tiles`, `extra_controls`, `illustration_size`, `transparent`, `animations`, `tap_action`, `hold_action`

```yaml
type: custom:appliance-perfume-diffuser-card
name: Perfume Genie
entity: switch.genie
entity_intensity: number.genie_perfume_amount
entity_perfume: sensor.genie_perfume
entity_level: sensor.genie_fill
entity_cartridge: binary_sensor.genie_cartridge
entity_room_size: select.genie_room_size
```

[← All cards](../../README.md#the-cards)
