# Flat TV and range hood

<p align="center"><img src="../tv-range-hood.gif" width="560" alt="TV and range hood cards"></p>

**TV** (`custom:appliance-tv-card`): a flat screen, wall-mounted by default (`style: wall`, no stand, nothing around it; for every LG television too). `style: stand` puts it on a central stand, `style: feet` on two angled feet (also in the visual editor).

<p align="center"><img src="../tv.gif" width="300" alt="TV card"></p>

- **Switching on**: a bright line opens up the panel, light streaks converge into a start-up logo, then the streaming home screen appears; **switching off**: the picture collapses into a line, then a dot.
- **On**: a streaming home screen (featured banner, rows of tiles scrolling, moving selection). **Standby**: black screen, red LED. **Off**: black screen, no LED.
- With a smart plug: on above `threshold` (25 W), standby between `standby_threshold` (0.2 W) and 25 W, off below. With a `media_player`: `on` / `playing` / `paused` / `idle` = on, `standby` = standby, `off` = off, and the app or source is shown (« Allumée · Netflix »).

`device`: choose the device (or several) and the card finds the entities by itself: `power`, `energy`, `cost`, `temperature`, `entity`, `picture_mode` (tv); `power`, `energy`, `cost`, `entity`, `speed`, `light` (range hood). Never filled by itself, because it can switch, open or restart something: `switch`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

```yaml
type: custom:appliance-tv-card
entity: switch.tv_plug          # or media_player.living_room_tv
power: sensor.tv_plug_power
energy: sensor.tv_plug_energy_today
```

**Source on the screen, navigation pad and shortcuts** (all optional), to use the card as a remote control:

![TV card as a remote: source on the screen, shortcuts and navigation pad](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/1093-tv-remote.gif)

```yaml
type: custom:appliance-tv-card
entity: media_player.living_room_tv
show_controls: true
screen: source                   # icon or logo of the source instead of the animated home screen
source_icons:                    # your own logos: source, app or channel name
  RMC Mecanic: /local/logos/rmc.png
  Prime Video: mdi:movie-play
show_navigation: true            # up, down, left, right, OK, back, home
shortcuts:
  - { name: Netflix, app: "3201907018807" }
  - { name: HDMI 1, source: HDMI 1 }
  - { name: RMC, channel: "4123", image: /local/logos/rmc.png }
  - name: Movie night
    icon: mdi:popcorn
    tap_action: { action: perform-action, perform_action: script.movie_night }
```

| Option | Description |
|---|---|
| `screen` | `home` (default) or `source`: the source, app or channel in use, in large on the screen. Your logo first, then for live TV the picture given by the integration, then an icon |
| `source_icons` | `name: image or icon`. Case, accents and spaces do not matter. Also used in the source window and by the shortcuts. No channel logo comes with the card: put yours in `/config/www/` (`/local/…`) |
| `show_navigation` | Navigation pad. Hidden if the card knows no way to send keys to the TV |
| `entity_remote` | `remote` entity that receives the keys. Without it, the one of the same device is used |
| `keys` | Replaces a key: `keys: { home: KEY_SMART }` (`up`, `down`, `left`, `right`, `ok`, `back`, `home`), or an action instead of a text |
| `shortcuts` | Round buttons: `name`, `image` or `icon`, `color`, and one of `channel`, `app`, `source` or `tap_action` (any action). `source` with `channel` changes the source first, then the channel 1.5 s later: keep the page open |
| `shortcut_colors` | `false`: no colour on the icons of the shortcuts |
| `channel_mode`, `channel_delay` | `channel` (the integration tunes the channel) or `keys` (digits sent one after the other in a single call, `channel_delay` ms apart, default 800). Default: `keys` with SamsungTV Smart, `channel` otherwise |

With one of `screen: source`, `show_navigation` or `shortcuts`, the TV is larger and centred above the tiles. `tiles_position` or `illustration_position` puts it elsewhere.

Keys are known for Samsung (official integration and **SamsungTV Smart** from HACS, which uses `play_media` with `send_key`), LG webOS, Android TV Remote, Android Debug Bridge, Sony Bravia, Philips, Roku and Apple TV.

**Ambilight** (optional): a moving multi-colour glow behind the TV, in step with the animated screen. It shows only when the TV is on and the light is on. It suits a Philips Ambilight as well as a Hue, Govee or WLED strip.

![TV card with Ambilight](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/1100-tv-ambilight.gif)

```yaml
type: custom:appliance-tv-card
entity: media_player.living_room_tv
ambilight: light.living_room_tv_ambilight
ambilight_sides: 3
```

| Option | Description | Default |
|---|---|---|
| `ambilight` | `light`, `switch`, `binary_sensor` or `input_boolean`; `true` (YAML) = always on with the TV. With a light, the glow follows its brightness | none |
| `ambilight_sides` | `3` (left, top, right) or `4` (bottom too) | `3` |
| `ambilight_mode` | `video` (colours of the animated screen) or `light` (real colour of the entity) | `video` |

The colours of the `video` mode are simulated: Home Assistant does not give the colours of the picture. With “reduce motion” or `animations: false`, the glow stays but no longer moves. No effect on projectors.

**Projectors** (same card, option `model`, "TV or projector" in the visual editor): `projector` (classic short-throw projector) or `projector_compact` (compact laser projector) shows a photo of the projector instead of the TV. **On**: the light beam and the lens glow (the lamp warms up for 3 s when it switches on), green LED. **Standby**: red LED. **Off**: no beam, no LED.

Functions (checkboxes in the visual editor):

| Option | Shows | Default |
|---|---|---|
| `show_controls` | buttons: power, next source, volume −, play / pause, volume +, mute (only those the `media_player` supports) | on for a projector, off for a TV |
| `show_source` | current source (`HDMI 1`…) | on for a projector, off for a TV |
| `show_volume` | volume (%) | on for a projector, off for a TV |
| `show_media` | app or programme next to the status | on |
| `show_lamp` | lamp / laser hours (`lamp_hours` sensor) | on |
| `show_picture_mode` | picture mode (`picture_mode` entity: select or sensor) | on |
| `show_temperature` | temperature (`temperature` sensor) | on |

`volume_step` sets the volume buttons step (0.05 = 5 %).

```yaml
type: custom:appliance-tv-card
entity: media_player.projector     # Epson, BenQ, Optoma, PJLink…
model: projector                   # projector / projector_compact
power: sensor.projector_plug_power
lamp_hours: sensor.projector_lamp_hours
picture_mode: select.projector_picture_mode
temperature: sensor.projector_temperature
```

**Range hood** (`custom:appliance-range-hood-card`): chimney hood above a cooktop and a steaming pot.
- **Fan running**: the fan spins, steam from the pot is drawn up into the hood, air flows upwards; faster at high speed, with the speed LEDs.
- **Lights**: the lamps light up the cooktop. With a power sensor alone, a few watts (above `light_threshold`, 3 W) without the motor = « Lights only »; or set a `light` entity.
- Speeds from power (above `threshold` 40 W = low, above `high_threshold` 130 W = high) or from a `speed` entity.

```yaml
type: custom:appliance-range-hood-card
power: sensor.hood_power
light: light.hood_light         # optional
```


**LG**: `model` draws the LG televisions: see [LG televisions and soundbars](lg-tv.md). `model` draws the LG wall hood (range hood card), with every state of LG ThinQ: see [LG kitchen range](lg-kitchen.md).

[← All cards](../../README.md#the-cards)


## Exact television hardware profiles

The existing television card supports verified manufacturer fronts and their documented finishes/mount options. Choose the physical model in the Model selector, then map the correct actual media player. See [Samsung](samsung-tv.md), [Sony BRAVIA](sony-tv.md), [TCL / Roku TV](tcl-tv.md), [Panasonic VIERA](panasonic-viera.md), [Philips Google TV](philips-google-tv.md) and [Hisense VIDAA](hisense-tv.md). All original LG and generic TV/projector options remain available. These model profiles do not add a separate TV-box or projector card.
