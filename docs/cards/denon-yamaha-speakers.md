# Denon Home, HEOS and Yamaha MusicCast

All model choices here are manual, straight-on original schematic drawings. The visible cabinet ratios use the manufacturer's actual front width/height; depth, microphones and top-only controls are not portrayed as false frontal differences. The artwork does not monitor driver excursion or LEDs, and no animated signal is a measured audio level.

| Model | Manufacturer reference | Front width × height, finishes |
|---|---|---|
| denon_home_150 | [150 UK](https://www.denon.com/en-gb/product/wireless-speakers/denon-home-150/DENONHOME150GB.html), [front panel](https://manuals.denon.com/DenonHome150/EU/en/DRDZSYdaarqkni.php) | 120 × 187 mm, black/white |
| denon_home_150_nv | [150 NV UK white](https://www.denon.com/en-gb/product/wireless-speakers/denon-home-150-nv/DEHOME150NVWTE2GB.html), [front panel](https://manuals.denon.com/denonhome150nv/ALL/EN/DRDZSYdaarqkni.php) | 120 × 187 mm black/white; shared frontal housing. NV lacks microphones and voice assistants but no mic/LED status is inferred. |
| denon_home_250 | [250 UK](https://www.denon.com/en-gb/product/archive-wireless-speakers/denon-home-250/DENONHOME250GB.html) | 295 × 216, black/white |
| denon_home_350 | [350 UK](https://www.denon.com/en-gb/product/archive-wireless-speakers/denon-home-350/DENONHOME350GB.html) | 380 × 225, black/white |
| denon_home_200 | [200 UK](https://www.denon.com/en-gb/product/wireless-speakers/denon-home-200/DENONHOME200GB.html), [front panel](https://manuals.denon.com/DENONHOME200/eu/en/DRDZSYdaarqkni.php) | 140 × 216, black/silver; separate rounded base |
| denon_home_400 | [400 UK](https://www.denon.com/en-gb/product/wireless-speakers/denon-home-400/DENONHOME400GB.html) | 300 × 219, black/silver |
| denon_home_600 | [600 UK](https://www.denon.com/en-gb/product/wireless-speakers/denon-home-600/DENONHOME600GB.html?dwvar_DENONHOME600GB_color=Black), [silver](https://www.denon.com/en-gb/product/wireless-speakers/denon-home-600/DENONHOME600GB.html?dwvar_DENONHOME600GB_color=Silver) | 451 × 226, black/silver |
| yamaha_musiccast_20 | [MusicCast 20 UK](https://uk.yamaha.com/en/audio/home-audio/products/wireless-speakers/musiccast-20/specs.html) | 150 × 186, black/white |
| yamaha_musiccast_50 | [MusicCast 50 UK](https://uk.yamaha.com/en/audio/home-audio/products/wireless-speakers/musiccast-50/specs.html) | 400 × 123, black/white |
| yamaha_musiccast_bar400 | [BAR 400 UK specs](https://uk.yamaha.com/en/audio/home-audio/products/sound-bar/musiccast-bar-400/specs.html), [YAS-408 setup manual](https://usa.yamaha.com/files/download/other_assets/1/1331991/web_AV17-0268_YAS-408_qsg_UAB_En_B0.pdf#page=1) | 980 × 60 black; separate 180 × 417 mm subwoofer only if explicitly mapped |
| denon_home_soundbar_550 | [550 UK data sheet](https://assets.denon.com/documentmaster/uk/denon_home_sound_bar_550_en.pdf#page=2), [Home Subwoofer](https://www.denon.com/en-gb/product/wireless-speakers/denon-home-subwoofer/DENONHOMESUBGB.html) | 650 × 75 black; separate 330 × 373 Home Subwoofer only if explicitly mapped |

Use the official [Denon HEOS](https://www.home-assistant.io/integrations/heos/) or [Yamaha MusicCast](https://www.home-assistant.io/integrations/yamaha_musiccast/) integration and select the real media player entity. This is not a claim of pairing or exact device/API behavior. A power sensor alone does not establish playback on these exact drawings; reported on/idle is quiet, playing/paused/buffering have external illustrative glyphs. No sound is inferred from a current input, app or volume. HA normalized volume must be measured and service bits must be advertised; no knob movement, per-channel levels, microphone/LED state or invented physical controls.

```yaml
type: custom:appliance-smart-speaker-card
entity: media_player.musiccast_lounge
model: yamaha_musiccast_50
finish: white
```

```yaml
type: custom:appliance-soundbar-card
entity: media_player.yamaha_soundbar
model: yamaha_musiccast_bar400
# Only when there is a genuine separately mapped switch:
# entity_subwoofer: switch.actual_subwoofer
```

For these soundbars the physical sub illustration is deliberately absent unless a real separate switch/input boolean has been explicitly mapped. A bonded MusicCast or HEOS setup may expose only a room media player; that alone does not prove separate sub state. Unknown/missing mapped state grays the cabinet; no bass movement or connection indicator is claimed. These fixtures do not send actual hardware commands.


## Additional legacy HEOS speakers, exact MusicCast fronts and finishes

| Model | Source-backed cabinet configurations |
|---|---|
| `denon_heos_1_hs2` | [OEM 129 × 189 mm, black/white](https://www.denon.com/en-gb/product/archive-wireless-speakers/heos-1-hs2/HEOS1HS2.html); [official HS2 manual face and dim drawing](https://manuals.denon.com/HEOS71HS2/AP/ZH/DRDZSYvvrhvacp.php). Slightly tapered fine perforated front with actual face seams. Go Pack battery/dock not inferred. |
| `denon_heos_3_hs2_horizontal`, `denon_heos_3_hs2_vertical` | [OEM 275 × 128 horizontal, 130 × 272 vertical, black/white](https://www.denon.com/en-gb/product/archive-wireless-speakers/heos-3-hs2/HEOS3HS2.html), [OEM family image in manual](https://manuals.denon.com/HEOS31HS2/ALL/IT/index.php), [exact tagged portrait](https://www.azone.ch/denon-heos-3-hs2-schwarz.html). Real selectable placement; angled fabric seam, straight-on schematic in either physical orientation. |
| `denon_heos_5_hs2` | [OEM 294 × 209 mm black and white](https://www.denon.com/en-gb/product/archive-wireless-speakers/heos-5-hs2/HEOS5HS2.html), [OEM straight front](https://www.denon.com/de-de/product/archive-wireless-speakers/heos-5-hs2/HEOS5HS2.html). Curved top and slightly tapered sculpted front grille. |
| `denon_heos_7_hs2` | [OEM 479 × 203 mm black and white](https://www.denon.com/en-gb/product/archive-wireless-speakers/heos-7-hs2/HEOS7HS2.html), [OEM 7/5 HS2 manual comparison](https://manuals.denon.com/HEOS75HS2/ALL/ES/index.php). Very wide sculpted cloth face, pale metallic top edge; no inferred lamp colour. |
| `yamaha_musiccast_wx010` | [OEM 120 × 160 mm black/white](https://uk.yamaha.com/en/audio/home-audio/products/wireless-speakers/wx-010/specs.html), [OEM photographed fabric cabinet](https://jp.yamaha.com/products/audio_visual/desktop_audio/wx-010/index.html). Rounded fabric rectangle with no invented front logo or controls: physical controls are top-only. |
| `yamaha_musiccast_wx030` | [OEM 243 × 157 mm, black/white](https://europe.yamaha.com/en/audio/home-audio/products/wireless-speakers/wx-030/specs.html), [Yamaha Design archive actual both finishes](https://www.yamaha.com/en/tech-design/design/synapses/id_080). Rounded wide perforated case, distinctive upper/lower trim. |

| Soundbar model | OEM case and supported finishes |
|---|---|
| `yamaha_musiccast_bar40` | [980 × 60 mm](https://uk.yamaha.com/en/audio/home-audio/products/sound-bar/musiccast-bar-40/specs.html), black. [Genuinely compatible optional MusicCast SUB 100](https://faq.yamaha.com/uk/s/article/000001521), [252 × 373 mm](https://uk.yamaha.com/en/audio/home-audio/products/sound-bar/musiccast-sub-100/specs.html) with [OEM white](https://ca.yamaha.com/en/products/audio_visual/speaker_systems/musiccast_sub_100/index.html) and black front housing. Use `subwoofer_finish: white` only for actual separately mapped SUB 100 in white. |
| `yamaha_musiccast_yas306` | [950 × 72 mm](https://uk.yamaha.com/en/audio/home-audio/products/sound-bar/yas-306/specs.html), [OEM black](https://ca.yamaha.com/en/audio/home-audio/products/sound-bar/yas-306/), [2016 Yamaha catalogue confirms silver option](https://sg.yamaha.com/files/download/brochure/2/832422/162AudioVideo_LR.pdf#page=8). All-in-one cloth grille, integrated bass not drawn as separate sub. |
| `yamaha_musiccast_ysp1600` | [1000 × 65 mm](https://uk.yamaha.com/en/audio/home-audio/products/sound-bar/ysp-1600/specs.html), [OEM black](https://europe.yamaha.com/en/audio/home-audio/products/sound-bar/ysp-1600/), [OEM Taiwan silver](https://tw.yamaha.com/zh/audio/home-audio/products/sound-bar/ysp-1600/). Visible central perforated strip and solid end fascia; no fake array excursion or status lights. |
| `yamaha_musiccast_ysp2700` | [UK OEM 944 × 51 mm bar and 295 × 297 mm bundled sub](https://uk.yamaha.com/en/audio/home-audio/products/sound-bar/ysp-2700/specs.html), [OEM black cube paired system](https://tw.yamaha.com/zh/products/audio_visual/sound_bar/ysp-2700/index.html), [actual reviewed silver EU set](https://www.test.de/Test-Soundbars-und-Soundplates-4931024-detail/2017122!SW015/) and [reviewer's silver sample](https://www.senses.se/yamaha-ysp-2700-recension/). UK cabinet only; different Japanese tall sub is not inferred. |
| `yamaha_musiccast_ysp5600` | [OEM 1100 × 212 mm without stands](https://uk.yamaha.com/en/audio/home-audio/products/sound-bar/ysp-5600/specs.html), [actual OEM black grille](https://www.yamaha.com/dealers/bestbuy/YSP-5600/pop_tabs1.htm). Tall sound projector closed grille, no invented display or paired subwoofer geometry. |

16 speaker/frontal-orientation selectors and 7 soundbar selectors. OEM [MusicCast compatibility list](https://uk.yamaha.com/download/files/2916045#page=1) and [HEOS HA integration](https://www.home-assistant.io/integrations/heos/) support actual network media players; select the already-linked entity and actual service capabilities. Legacy HEOS HS1 variants and other unsupported regional/new soundbar variants remain outside this exact sourced tranche pending front and network-path verification. BAR40/400, YSP2700 and Home 550 may show their source-specific separately configured sub; YAS306/YSP1600/YSP5600 are drawn only as their own cabinet because no fixed external sub is established. No physical indicator, cone movement, undocumented sound mode or channel level is inferred. Off/unavailable clears old reported volume and sources. Slider release rechecks current state and feature bit before sending.

![Representative exact receiver, HEOS speaker and MusicCast soundbar reported-state preview from actual local Chromium fixture; not a physical device recording](../audio-reported-state-preview.gif)
