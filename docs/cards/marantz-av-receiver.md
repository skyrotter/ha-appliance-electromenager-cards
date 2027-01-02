# Marantz connected AV receivers and network amplifiers

<p align="center"><img src="../marantz-reported-states.gif" width="640" alt="Actual Marantz card showing reported receiver and selected HEOS zone states"></p>

Use the native [Denon AVR Network Receivers](https://www.home-assistant.io/integrations/denonavr/) integration where supported by the receiver, or the native [HEOS integration](https://www.home-assistant.io/integrations/heos/) for the connected HEOS player. See [Marantz's HA integration entry](https://www.home-assistant.io/integrations/marantz/). Choose the actual entity of the receiver/zone intended for this card; the drawing does not identify an integration or zone automatically. Use Denon AVR for physical receiver power/source when that integration exposes the information. A HEOS player's idle or off status describes that selected player, not necessarily the whole physical receiver.

## Exact UK model fronts

| Model | OEM product evidence and cabinet dimensions (W×H, mm) | Model prefix |
|---|---|---|
| CINEMA 30 | [Black/Silver-Gold](https://www.marantz.com/en-gb/product/av-receivers/cinema-30/CINEMA30GB.html), 442×189 | `marantz_cinema30_` |
| CINEMA 40 | [Black/Silver-Gold](https://www.marantz.com/en-gb/product/av-receivers/cinema-40/CINEMA40GB.html), 440×185 | `marantz_cinema40_` |
| CINEMA 50 | [Black/Silver-Gold](https://www.marantz.com/en-gb/product/av-receivers/cinema-50/CINEMA50GB.html), 442×165 | `marantz_cinema50_` |
| CINEMA 60 | [Black/Silver-Gold](https://www.marantz.com/en-gb/product/av-receivers/cinema-60/CINEMA60GB.html), 442×165 | `marantz_cinema60_` |
| CINEMA 70s | [Black/Silver-Gold](https://www.marantz.com/en-gb/product/av-receivers/cinema-70s/CINEMA70SGB.html), 442×109 | `marantz_cinema70s_` |
| MODEL 40n | [Black/Silver-Gold](https://www.marantz.com/en-gb/product/amplifiers/model-40n/MODEL40NGB.html), 443×130 | `marantz_model40n_` |
| MODEL 60n | [Black/Silver-Gold](https://www.marantz.com/en-gb/product/amplifiers/model-60n/MODEL60NGB.html), 442×129 | `marantz_model60n_` |
| STEREO 70s | [Black/Silver-Gold](https://www.marantz.com/en-gb/product/amplifiers/stereo-70s/STEREO70SGB.html), approx. 442×109 | `marantz_stereo70s_` |
| MODEL M1 | [Black](https://www.marantz.com/en-gb/product/amplifiers/model-m1/MODELM1GB.html), 217×84; [front manual](https://manuals.marantz.com/modelm1/ALL/EN/DRDZSYdaarqkni.php) | `marantz_modelm1_` |
| MODEL M4 | [Black](https://www.marantz.com/en-gb/product/amplifiers/model-m4/MODELM4.html), 442×106; [front manual](https://manuals.marantz.com/MODELM4/EU/EN/DRDZSYdaarqkni.php) | `marantz_modelm4_` |

Append `black` or `silver_gold` as appropriate to the prefix. M1 and M4 are black only in this verified range. Drawing proportions reflect OEM dimensions without vertical antennas. The 30/40/50 show the closed front door, 60/70s exposed buttons, 40n/60n and STEREO show the lower dial arrangement; the M1/M4 have their respective minimalist and multi-zone faces. Finishes approximate production colours; no hypothetical custom variants.

```yaml
type: custom:appliance-av-receiver-card
name: Cinema 50
model: marantz_cinema50_silver_gold
entity: media_player.cinema_50 # selected native receiver or HEOS player
show_controls: true            # optional, only advertised native actions
```

For a MODEL M4 selected HEOS zone, use one card per explicitly assigned zone entity with the same physical model and a clear zone name. Its four physical zone indicator marks are illustrative and never lit by a single selected player's state. Never infer the chassis, other zones, individual channels, playback on a physical input, physical illumination, or audio signal strength. The M1's touch marks are static artwork.

The dashboard status cue beneath the product is not the literal front panel display. It changes on actual media state and shows percent volume only when a numeric 0–1 value is reported. Unknown, unavailable, off, standby, powered, idle, paused, buffering, playing and explicit mute are separate statuses. Off/standby/unavailable suppress old volume/source. No equalizer or channel meter is synthesized. A brief transition only on state change respects reduced motion. Source and mode tiles use actual reported strings. The actual active media title/artist/cover, when provided, use the existing media layout.

Controls are chosen from the live native media-player capability bitmask, state and actual values. Missing/unknown capabilities or wrong entity domains do not enable commands. Pause/play require the exact relevant state and advertised action; power requires the appropriate on/off capability; set volume requires actual numeric volume and advertised volume-set; native stepping can operate separately if advertised; mute requires a reported boolean; source/mode changes require the actual list/current value and feature. The command gate is re-read at invocation. Generic smart plug controls, arbitrary service/toggle tap actions and extra control buttons/tile dropdown are not enabled for these models. The native HA more-info remains available.

MODEL 10/30/50/70 and other analog/Bluetooth-only amplifiers are not in this connected scope without verified HA native telemetry. Other regional or historical models are not implied. No physical hardware operated during development; tests inject the documented media-player attributes and states.

## SR receivers in black

![Synthetic Home Assistant states on the SR front views](../marantz-sr-states.gif)

Select the receiver zone’s own [Denon AVR media player](https://www.home-assistant.io/integrations/denonavr/). Its supported list names these models, including the SR6007–SR6012 range. A [HEOS player](https://www.home-assistant.io/integrations/heos/) represents a different playback endpoint. Use it only when that specific player is exposed and desired. A powered receiver with an HDMI source can have no reported playback.

| US product and front reference | Model key |
|---|---|
| [SR5010](https://www.marantz.com/en-us/product/archive-av-receivers/sr5010/SR5010.html) | `marantz_sr5010_black` |
| [SR5011](https://www.marantz.com/en-us/product/archive-av-receivers/sr5011/SR5011.html) | `marantz_sr5011_black` |
| [SR5015](https://www.marantz.com/en-us/product/archive-av-receivers/sr5015/SR5015.html) | `marantz_sr5015_black` |
| [SR6011](https://www.marantz.com/en-us/product/archive-av-receivers/sr6011/SR6011.html) | `marantz_sr6011_black` |
| [SR6012](https://www.marantz.com/en-us/product/archive-av-receivers/sr6012/SR6012.html) | `marantz_sr6012_black` |
| [SR7010](https://www.marantz.com/en-us/product/archive-av-receivers/sr7010/SR7010.html) | `marantz_sr7010_black` |
| [SR7012](https://www.marantz.com/en-us/product/archive-av-receivers/sr7012/SR7012.html) | `marantz_sr7012_black` |

The SR5 fronts show exposed keys. SR6 and SR7 show the lower cover closed as a fixed illustration. Related models share cabinet geometry, with approximate proportions from the US front photos. No LEDs, physical display text, speaker activity or cover position are inferred. The dot below the cabinet pulses only during reported playback. Reduced motion or disabling animations leaves the status static. The card shows a percentage only for a valid reported normalized volume while online. Existing media commands depend on the selected player's advertised features. Browser examples use synthetic states.
