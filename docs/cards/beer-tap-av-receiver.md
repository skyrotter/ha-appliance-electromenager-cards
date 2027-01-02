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

## Denon AVR receivers

On `custom:appliance-av-receiver-card` use `entity` with the `media_player` from [Denon AVR Network Receivers](https://www.home-assistant.io/integrations/denonavr/). Set `model` to `denon_avr_x1800h`, `denon_avr_x2800h` or `denon_avr_x3800h`. The front panel shows the card's source or state, with a volume dial and illustrative activity bars. These bars are not channel measurements. Omit `model` for the original receiver.

[Marantz connected AV model guide](marantz-av-receiver.md): verified CINEMA, connected MODEL and STEREO fronts with actual native media status.
## Pioneer VSX network receivers

![Synthetic receiver status changes in front and elevated views](../pioneer-vsx-reports.gif)

Choose the [Onkyo integration](https://www.home-assistant.io/integrations/onkyo/) main-zone media player manually. These network models use the 2016-and-later Pioneer family. Each linked Home Assistant report documents a real installation or configuration issue. Source selection, zone availability and reconnect behavior can vary with firmware. This read-only presentation sends no commands.

| Pioneer specification and finish | Model | Home Assistant evidence |
|---|---|---|
| [VSX-832 black](https://nasaustralia.com.au/fileadmin/resources/nas_website/images/pioneer/VSX-832_B_S_MMP_170223_HR.pdf) | `pioneer_vsx_832_black` | [Core #18872](https://github.com/home-assistant/core/issues/18872) |
| [VSX-933 black](https://www.studio-22.com/pdf/VSX-933.pdf) | `pioneer_vsx_933_black` | [Core #127404](https://github.com/home-assistant/core/issues/127404) |
| [VSX-933 silver](https://www.studio-22.com/pdf/VSX-933.pdf) | `pioneer_vsx_933_silver` | [Core #127404](https://github.com/home-assistant/core/issues/127404) |
| [VSX-935 black](https://doc.av-connection.com/Products/Pioneer/VSX935-EN.pdf) | `pioneer_vsx_935_black` | [Core #162862](https://github.com/home-assistant/core/issues/162862) |
| [VSX-935 silver](https://doc.av-connection.com/Products/Pioneer/VSX935-EN.pdf) | `pioneer_vsx_935_silver` | [Core #162862](https://github.com/home-assistant/core/issues/162862) |
| [VSX-1131 black](https://www.recordere.dk/wp-content/uploads/2016/03/VSX-1131.pdf) | `pioneer_vsx_1131_black` | [Core #134839](https://github.com/home-assistant/core/issues/134839) |
| [VSX-1131 silver](https://www.recordere.dk/wp-content/uploads/2016/03/VSX-1131.pdf) | `pioneer_vsx_1131_silver` | [Core #134839](https://github.com/home-assistant/core/issues/134839) |

Each 435 × 173 mm face defaults to a straight-on view. Set `view: elevated` in YAML to show the vented top. The model key selects the finish. The European silver VSX-832 is mentioned in the product sheet but its front is not pictured there, so only black is included. The LX305 and LX505 remain separate.

The display summarizes reported state or source. It does not mirror the physical LCD. The dashboard dot pulses only for explicit playback or buffering, and stays still with reduced motion or `animations: false`. Power, volume and HDMI selection cannot establish playback. No speaker activity, dial position or LED state is inferred. The preview uses simulated states including capabilities that the native Onkyo player may never expose.

## Pioneer and Integra network receiver fronts

<p align="center"><img src="../pioneer-integra-receivers.gif" width="720" alt="Pioneer and Integra receivers with simulated Onkyo state changes"></p>

Use the **main-zone** `media_player` entity from the [Onkyo integration](https://www.home-assistant.io/integrations/onkyo/) and choose the exact model in the visual editor. Enable Network Standby if supported and needed for the integration to remain connected. These are manual mappings; there is no claim of automatic model detection or physical receiver testing.

| Receiver / marketed finish | `model` | Front reference |
| --- | --- | --- |
| Pioneer VSX-LX305(B), black | `pioneer_vsx_lx305_black` | [Pioneer UK specification (B/S)](https://www.henleyaudio.co.uk/wwwroot/Media/downloads/products/PIOHVSXLX305/PIOHVSXLX305_Product%20Info%20Sheet.pdf) |
| Pioneer VSX-LX305(S), silver | `pioneer_vsx_lx305_silver` | Same specification and [UK distributor front photograph](https://www.henleyaudio.co.uk/Media/downloads/products/PIOHVSXLX305/PIOHVSXLX305_Home%20Cinema%20Choice%20Review.pdf) |
| Pioneer VSX-LX505(B), black | `pioneer_vsx_lx505_black` | [Pioneer B/S specification](https://d2um2qdswy1tb0.cloudfront.net/spec-sheets/VSX-LX505_MMP4020210303.pdf?v=1718393842) |
| Pioneer VSX-LX505(S), silver | `pioneer_vsx_lx505_silver` | Same specification (black and silver shown) |
| Integra DRX-3.4, black | `integra_drx_34` | [Integra dimensional/finish specification](https://assets.integrahometheater.com/spec-sheets/Integra_DRX_3_4_US-1.pdf) |
| Integra DRX-5.4, black | `integra_drx_54` | [Integra dimensional/finish specification](https://assets.integrahometheater.com/spec-sheets/Integra_DRX_5_4_US-1.pdf) |

Native Onkyo support covers network Onkyo/Integra (2011 onward) and Pioneer (2016 onward) receivers. The [HA implementation](https://github.com/home-assistant/core/blob/dev/homeassistant/components/onkyo/media_player.py) handles power as `on`/`off`, source, listening mode, numeric normalized volume, and mute; it does **not** establish whether audio is playing or supply measured per-channel levels. [Exact model owner reports](https://github.com/home-assistant/core/issues/173291) include VSX-LX505 and DRX-3.4 with setup trouble; this is compatibility evidence, not proof that every firmware works. The [aioonkyo-alt protocol test](https://pypi.org/project/aioonkyo-alt/0.4.0.post2/) identifies the VSX-LX305 (not required for these cards). The four models are OEM network-control receivers within HA's documented brand/year coverage; the DRX-5.4 has family-level compatibility evidence rather than a model-specific HA owner report; no hardware verification is claimed. The B/S variants are finishes of the same receiver model. The LX505 is drawn with its front access panel closed in both finishes; no panel position is inferred.

- **On** shows a steady state cue and a source or volume setting, **Muted** shows MUTE and amber cue, **Off/Standby** blank the display, and missing/unavailable/unknown entities remain unavailable even if a separate plug shows power.
- Only an explicit `playing` / `buffering` media-player state animates the symbolic card cue (not a meter); native Onkyo on/off never implies playback. State changes have a brief transition; steady on/off/standby/mute are still. Reduced motion and animation-off respected.
- Volume is the HA-reported setting (0–100%), not signal amplitude, loudness or physical dial angle. No inferred channel bars, audio waves, playback or physical display/LED exactness; portrait display represents the card's known telemetry, not a mirrored panel.
- These six fronts are read-only, even with the legacy show-controls option enabled. Existing generic and Denon models retain their existing control/plug behavior. Explicit dashboard tap/hold actions are Home Assistant's own user configuration; the card adds no new receiver commands. If a separate watt/energy/cost entity is mapped, its tile is independent of receiver state.
- This is a bounded four-model/six-finish set, not a worldwide catalogue. Other models and finishes remain unverified.

```yaml
type: custom:appliance-av-receiver-card
entity: media_player.living_room_receiver
model: pioneer_vsx_lx505_silver
```

**LG**: `model` draws the LG HomeBrew (beer tap card), with every state of LG ThinQ: see [LG kitchen range](lg-kitchen.md).

[← All cards](../../README.md#the-cards)

## Yamaha, Onkyo and additional Denon receivers

See [verified exact receiver models, physical finishes and integration details](av-receiver-models.md).

## Consolidated AV receiver category

<p align="center"><img src="../av-receiver-verified-category.gif" width="864" alt="Actual receiver card renderings from six verified manufacturers across reported playback, pause and off states"></p>

The category includes **68 added receiver selector keys**, corresponding to **81 exact model/finish selections**: Yamaha 11 models/14 finishes; Onkyo 8/12; Denon 11/17; Marantz 17 models/25 finish-specific keys; Pioneer 6 models/11 finish-specific keys; Integra 2 models/2 keys. The existing three Denon AVR-X1800H/X2800H/X3800H and generic receiver option remain byte-compatible in their existing renderer, with existing controls and config keys preserved. The separate beer-tap card is unchanged. Old candidate range names all overlap the later independently sourced exact profile ledger, so the later verified dimensions and factory finishes take precedence over older unverified art.

For the added models, reported media-player state is not inferred from source or watts, and playback/buffering or a change in reported state drives only the appropriate dashboard cue; no measured channel activity is invented. Yamaha/Onkyo/Denon and Marantz native controls use actual supported feature bits and current entity state, with invalid values and stale capability changes rejected. Pioneer/Integra remain read-only as in their verified original scope. The original generic control/configuration behavior is not changed; newer model support is bounded by actual integration capabilities and exact regional finishes in the linked guides. No physical appliance/real HA was accessed.

Only receiver portions of combined audio PR #1183 are included in this category. The source branches and all nonreceiver speaker, soundbar, and TV work remain unchanged; when submitting, reconcile only overlapping receiver model keys after any maintainer merge. The original mixed-range audio demo remains in its original branch; the category preview above is specific to receiver cards.
