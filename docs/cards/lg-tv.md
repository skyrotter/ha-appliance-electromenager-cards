# LG televisions and soundbars

For exact regional models with read-only states, see [LG webOS televisions by model number](lg-webos-exact.md).

Drawings for the [TV card](tv-range-hood.md) and the [soundbar card](soundbar.md), chosen with `model`. Straight from the front, in proportion to the sizes LG gives; the set keeps the same outline in every state. No real app logo and no programme picture is drawn. A thin light line keeps a black television visible on a dark theme.

![LG televisions and soundbars while playing](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/lg-tv-soundbars.webp)

## Televisions

```yaml
type: custom:appliance-tv-card
entity: media_player.living_room_tv
model: lg_oled_c
screen_switch: switch.living_room_tv_screen   # optional, see below
show_controls: true
```

Many sets look the same from the front, so one drawing serves all of them. The size in the table is the one that was measured.

| `model` | Sets | Measured on |
|---|---|---|
| `lg_oled_g` | OLED G4, G5, G6 with the stand; with `style: wall` also G1 to G3 and the wall versions | 65" |
| `lg_oled_w6`, `lg_oled_m5` | OLED W6, OLED M5, on the wall, with their Zero Connect Box | 77", 97" |
| `lg_oled_c` | OLED C2, C3, C4, C5, C6, 48" to 83" | 55" |
| `lg_oled_c42` | OLED C5, C6 42"; OLED B5 55" | 42" |
| `lg_oled_c6e`, `lg_oled_b6e` | OLED C6E; OLED B6E 83" | 55", 83" |
| `lg_oled_b` | OLED B5 65"; OLED B6 48", 65", 83" | 65" |
| `lg_oled_b4`, `lg_oled_b2`, `lg_oled_c1` | OLED B4; OLED B2, B3; OLED C1, CX, CS | 55" |
| `lg_oled_t` | SIGNATURE OLED T (transparent) | 77" |
| `lg_pose` | Objet Collection Posé | 55" |
| `lg_mrgb` | Micro RGB MRGB96, MRGB88; QNED86B, QNED83B, QNED86A 100", QNED99T, QNED9M | 86" |
| `lg_qned93` | QNED93 | 85" |
| `lg_qned85` | QNED85B, QNED84A, QNED82A, QNED80A, QNED8E, QNED72B, QNED70B, NANO90A, NU90, NU85, NU8E | 86" |
| `lg_qned87` | QNED87B 43"; QNED87A, QNED86A 50" | 43" |
| `lg_qned81` | QNED81B 43", QNED7E 55", QNED71B 65" | 43" |
| `lg_nano81`, `lg_nu80`, `lg_nu80_43` | NANO81A 75"; NU80 85"; NU80 43" | |
| `lg_ur78` | UR78, UR80, UP77 | 50" |
| `lg_lx7` | Gallery TV LX7: `finish: snow_white` (default) or `warm_walnut` | 65" |
| `lg_stanbyme`, `lg_stanbyme2` | StanbyME; StanbyME 2 | 27" |
| `lg_lq63` | LQ63 32": `finish: black` (default) or `white` | 32" |
| `lg_lb65`, `lg_lr60` | LB65, LR60 | 32" |

`style: wall` draws the television without its stand, and works for every set: StanbyME, StanbyME 2 and the OLED T show the screen alone, the Posé its frame without legs, the OLED W6 and M5 no Zero Connect Box. Without `style` a set stands on its own stand. In the editor: *Wall-mounted, no stand*.

What the screen shows, from the `media_player` (LG webOS TV, LG Netcast, LG TV via serial, LG Infrared, or Google Cast for a television that has it):

- **On** a home screen, **playing** a moving landscape, **paused** the same picture, still and darker, **idle** a slow glow, **buffering** a turning ring, **standby** a red light, **off** dark glass, **unavailable** and **unknown** a sign.
- The source or app with a sign (input, aerial, app), the **sound output** with a sign (television, soundbar, headphones, line, other) and in words above the picture (an output the card does not know stays as webOS names it), the **volume** with a bar, red when **muted**, the title, and the picture Home Assistant gives (`show_media: false` hides source, title and picture).
- **Screen off**: webOS has a switch "Screen", disabled when it is installed. Enable it and set it as `screen_switch`: the television stays on with a black screen and a small sign.

Tiles chosen with `show_source` and `show_volume` stay with a dash while the set is off, so that the card keeps its height.

## Soundbars

```yaml
type: custom:appliance-soundbar-card
entity: media_player.soundbar
model: lg_s95
```

| `model` | Soundbar | With |
|---|---|---|
| `lg_s95`, `lg_s80` | S95TR, S80TR | subwoofer and two rear speakers |
| `lg_s90`, `lg_sg10`, `lg_sc9`, `lg_sn9`, `lg_sn10` | S90TY, SG10TY, SC9S, SN9YG, SN10YG | subwoofer |
| `lg_sn11` | SN11RG | subwoofer and two rear speakers |
| `lg_s95qr` | S95QR | subwoofer and two rear speakers |
| `lg_sp11` | SP11RA | subwoofer and two rear speakers |
| `lg_gx`, `lg_sp9`, `lg_sk10`, `lg_sk9` | GX, SP9YA, SK10Y, SK9Y | subwoofer |
| `lg_h7`, `lg_se6` | Sound Suite H7, SE6S | |

The LG Soundbar integration needs a soundbar on the network. It reports on, off, playing, paused, volume, mute, input, sound mode (night mode is the sound mode "Night"), title, artist and picture: all are drawn. Google Cast adds idle, buffering and standby. The levels of the subwoofer and the rear speakers, bass and treble are not reported.

The lamps or the display on the bar say the input the way the soundbar does: S90 and S95 follow the table in the LG manual (one white lamp optical or HDMI ARC, two Bluetooth, three Wi-Fi, three green Spotify, one yellow HDMI, one purple USB, orange and blinking when muted). `show_media: false` hides the title and the picture.

[← All cards](../../README.md#the-cards)
