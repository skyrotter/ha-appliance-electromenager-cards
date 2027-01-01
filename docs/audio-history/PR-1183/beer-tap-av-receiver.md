# Beer tap and home cinema amplifier

<p align="center"><img src="../beer-tap-av-receiver.gif" width="560" alt="Beer tap and AV receiver cards"></p>

`device`: choose the device (or several) and the card finds the entities by itself: `power`, `energy`, `cost`, `temperature`, `entity` (beer tap); `power`, `energy`, `cost`, `entity` (av receiver). Never filled by itself, because it can switch, open or restart something: `switch`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

**Beer tap** (`custom:appliance-beer-tap-card`): a home draught machine with its keg window, chrome tap and a pint glass.
- **Cooling** (above `threshold`, 30 W): snowflake pulsing, cold mist, condensation on the glass. **Ready** (plug on, below the threshold): full pint with rising bubbles.
- **Pouring** (optional `pouring` sensor on): the handle tilts, beer flows and the glass fills up with its head.
- `temperature` is shown on the display, `keg_level` (%) fills the keg window and warns below `keg_alert` (10 %).

```yaml
type: custom:appliance-beer-tap-card
power: sensor.beer_tap_power
temperature: sensor.beer_tap_temperature   # optional
keg_level: sensor.keg_level                # optional, %
pouring: binary_sensor.beer_pouring        # optional
```

**Home cinema amplifier** (`custom:appliance-av-receiver-card`): an AV receiver with its display, big volume knob and equalizer.
- **Playing**: the equalizer bars dance, the volume ring glows, sound waves and notes come out; the knob position and the bar height follow the volume (`media_player`) or the power drawn (vs `max_power`, 250 W).
- The display shows the source (or the volume); **Muted** shows `MUTE`; **Standby**: red LED.
- With a `media_player`: `on`/`playing` = playing, `paused`, `standby`, `off`, plus `volume_level`, `source`, `is_volume_muted`. With a plug: playing above 40 W, standby from 0.2 W.

- With a `media_player`, the card shows **control buttons** (`show_controls`, default on; only those the entity supports): **mute**, **volume −**, **volume +**, **power**, **next source** (`source_list`) and **next audio mode** (`sound_mode_list`). The volume step is `volume_step` (0.05 = 5 %).
- The card also shows the **cover, artist and title** of the playing track (`show_media`, default on), **previous / play-pause / next** buttons and a **volume slider** (`show_volume_slider`, default on; needs `volume_set`). The slider moves in `volume_step` steps (1 % if not set).
- Two tiles show the **active source** (`source`) and the **current audio mode** (`sound_mode`): `show_source` and `show_sound_mode` hide them.

```yaml
type: custom:appliance-av-receiver-card
entity: media_player.living_room_avr   # or power: sensor.avr_power
power: sensor.avr_power                # optional
volume_step: 0.02                      # optional
```

## Additional Yamaha, Onkyo and Denon receivers

See [17 model references, exact finishes and integration notes](av-receiver-models.md) for manual straight-on receiver portraits.

## Denon AVR receivers

On `custom:appliance-av-receiver-card` use `entity` with the `media_player` from [Denon AVR Network Receivers](https://www.home-assistant.io/integrations/denonavr/). Set `model` to `denon_avr_x1800h`, `denon_avr_x2800h` or `denon_avr_x3800h`. The front panel shows the card's source or state, with a volume dial and illustrative activity bars. These bars are not channel measurements. Omit `model` for the original receiver.

**LG**: `model` draws the LG HomeBrew (beer tap card), with every state of LG ThinQ: see [LG kitchen range](lg-kitchen.md).

[← All cards](../../README.md#the-cards)
