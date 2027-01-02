# Siren and chime

`custom:appliance-siren-card`: a siren, a door chime, or both. The siren flashes and sends out waves while it sounds; the chime shows a bell while somebody rings, a note while it plays a sound, and its volume on five lights.

| Option | What it does |
|---|---|
| `model` | `siren` (default, siren with a strobe), `chime` (plug-in chime), `unifi_siren` (UniFi Siren and Siren PoE) or `unifi_chime` (UniFi WiFi and PoE Smart Chime) |
| `entity` | the siren: `siren`, `switch`, `input_boolean`, `binary_sensor` or `media_player` |
| `entity_ring` | the ring: a `sensor` with the time of the last ring, an `event`, a `binary_sensor` or an `input_datetime` |
| `ring_seconds` | how long a ring is shown (10 by default) |
| `buttons` | list of `button`, `input_button` or `script` entities that play a sound: one button each |
| `entity_volume` | volume from 0 to 100 (`number`, `input_number`, `sensor`) |
| `entity_battery`, `battery_low` | battery in %, orange below 20 % |
| `indicators` | the other entities of the device (tampering, status light, connection…), each with its mark in the picture; a click opens it |
| `show_start` | shows the button that **sounds** the siren (`false` by default). It asks for confirmation first; `confirm_actions: false` turns that off |
| `show_status`, `show_last_ring`, `show_volume`, `show_battery`, `show_changed`, `show_buttons`, `animations`, `labels`, `language`, `illustration_size`, `transparent` | |

The **Stop** button is only there while the siren sounds, and acts at once.

## States

The device never changes shape, size or place. `animations: false` and the reduced motion setting of your system stop all movement.

| Home Assistant | Option | What changes in the picture |
|---|---|---|
| Siren: off, on | `entity` | at rest; on: strobe or light ring lit, red waves |
| Last ring | `entity_ring` | grey bell; for `ring_seconds` after a ring, orange bell and waves |
| Play button | `buttons` | grey note; blue note and waves for 10 seconds after a press |
| Buzzer button (UniFi) | `buttons` | grey zigzag; red zigzag and waves for 10 seconds after a press |
| Volume | `entity_volume` | one to five lights and the figure; 0: speaker struck out, no light |
| Volume for one doorbell (UniFi) | `indicators` | bell with the figure, struck out at 0 |
| Battery, tampering, connection | `entity_battery`, `indicators` | battery with its level; shield whole or broken; waves or struck out |
| any of them: unavailable | | grey dashed box with a cross; the device turns dark when its main entity is unavailable |
| any of them: unknown | | yellow dotted box with a question mark |

A button that was never pressed is `unknown` in Home Assistant: it is drawn at rest, because nothing is wrong.

## UniFi

All UniFi devices with a drawing: [UniFi](../unifi.md).

Works with [UniFi Protect](https://www.home-assistant.io/integrations/unifiprotect/) (checked against Home Assistant 2026.12). The integration does not say when a chime is playing: the card shows a sound for a few seconds after the time of the last ring or of the last press. It does not report the volume of a siren.

```yaml
type: custom:appliance-siren-card
model: unifi_chime
entity_ring: sensor.hall_chime_last_ring
entity_volume: number.hall_chime_volume
buttons:
  - button.hall_chime_play_chime
  - button.hall_chime_play_buzzer
```

```yaml
type: custom:appliance-siren-card
name: Garden siren
entity: siren.garden
entity_battery: sensor.garden_siren_battery
```

[← All cards](../../README.md#the-cards)

### SONOFF SenseGuard SNZB-09P

Use `model: sonoff_6979033600829` and an explicit `entity: sensor.alarm_type` only if your integration provides current, non-assumed alarm reports. The [Zigbee2MQTT converter](https://github.com/Koenkk/zigbee-herdsman-converters/blob/master/src/devices/sonoff.ts) gates alarm status queries on firmware 1.1.9 or newer. Its `alarm_type` values are `none`, `manual` and `scene`. It may require an explicit MQTT sensor mapping. The set-only `siren_on` command is unsuitable as readback. This profile has no controls. A reported alarm type does not establish whether the speaker or light is enabled. Missing or stale connectivity must be signalled by the integration.

## Consolidated passive siren category

One new exact SNZB-09P SenseGuard front from SONOFF #1182 at 9d6b3c7dfdd44cef079c22e00fbee525265a5dec. The four original siren/chime models remain available with their existing behavior; no additional actuation or automatic entity selection is introduced. This named view only displays reported non-assumed alarm types none, manual or scene, with missing/unknown neutral. The alarm source must be explicitly mapped as a sensor. Hidden or retained command configurations are discarded and direct action dispatch is blocked for this exact native model.

![Actual passive alarm-type fixture, no sound or physical device recording](../siren-consolidated.gif)

228 focused browser assertions, 21 actual normal/160px auto-height and reduced-motion observations; 7 distinct captured GIF frames; deterministic build/20 locales/Portuguese pass. No actual alarm device was operated.
