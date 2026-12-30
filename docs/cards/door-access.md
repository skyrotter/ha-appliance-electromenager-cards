# Door with its access reader

`custom:appliance-door-access-card`: a door and the reader beside it, and if you like the hub it is wired to. The door opens and closes, the reader lights up when somebody is let in or refused, the doorbell rings, and a lockdown or an evacuation can be seen from across the room.

**This card only shows.** It has no button and never opens, locks or unlocks anything, not even through YAML: `tap_action`, `hold_action`, `double_tap_action`, `extra_controls` and the menus of `extra_tiles` are ignored here. A click opens the details of a sensor or event; the details of a lock, gate, switch or list are never opened, because a door could be opened there. To operate a lock, use the [smart lock card](smart-lock.md).

| Option | What it does |
|---|---|
| `model` | drawing of the reader, see below (`generic` by default: a reader without a brand). `none`: a door without a UniFi Access reader, the hub is then drawn alone |
| `hub` | drawing of the hub beside the reader, see below. Left out by default: no hub |
| `show_hub` | `false` hides the hub and keeps the choice. `true` without `hub` shows a hub that works with the reader |
| `entity_door` | position of the door: `binary_sensor`, or the `cover` of a gate |
| `entity_lock` | a `lock`, shown only. **Leave it out when nothing reports the lock**: it is then drawn as not known |
| `entity_access` | one or several `event` entities: access granted or refused |
| `entity_doorbell` | one or several `event` or `binary_sensor` entities |
| `event_seconds` | how long an event is shown (15 by default) |
| `entity_rule`, `entity_rule_until` | lock rule of the door and when it ends, shown only |
| `entity_lockdown`, `entity_evacuation` | `switch` or `binary_sensor`, shown only |
| `entity_last_access` | sensor with the time of the last access; without it the card takes the time of the last event |
| `indicators` | up to 14 settings of the reader or gate, each with its sign below the device |
| `show_person` | `false` by default. `true` shows the name in the access event. The details that Home Assistant itself opens for an event can always contain it |
| `compact` | small fixed places: no tiles, the picture takes the height that is left |
| `show_status`, `show_detail`, `show_door`, `show_lock`, `show_rule`, `show_last_access`, `show_last_ring`, `animations`, `name`, `labels`, `language`, `illustration_size`, `transparent`, `extra_tiles` | |

## States

The door, the reader and the hub never change size or place from one state to another. With the hub shown, the reader is drawn a little smaller and closer to the door to make room. `animations: false` and the reduced motion setting of your system stop all movement.

| Home Assistant | Option | What changes in the picture |
|---|---|---|
| Door closed, open | `entity_door` | the door itself |
| Gate opening, closing, blocked | `entity_door` (`cover`) | half open with an arrow; warning triangle |
| Door not known, unavailable, or no `entity_door` | | faded door with a question mark, or with a cross |
| Lock: locked, unlocked, locking, unlocking, unlatched, unlatching, jammed | `entity_lock` | padlock beside the door, bolt and strike plate |
| Lock not known, unavailable, or no `entity_lock` | | dotted padlock with a question mark, or a padlock with a cross. No bolt |
| Access granted, refused, not completed | `entity_access` | light of the reader and a mark above it: tick, cross, three dots |
| Entry, exit | `entity_access` | arrow into or out of a doorway, when the event says so |
| Doorbell | `entity_doorbell` | bell, waves and blue light |
| Rule: keep locked, keep unlocked, for a while, schedule, lock early, lock now, none | `entity_rule` | a sign of its own below the padlock |
| Lockdown | `entity_lockdown` | red frame, red shield, light flashing red |
| Evacuation | `entity_evacuation` | green frame, running figure, steady green light |
| Lockdown or evacuation: off, not known, unavailable | | sign struck out, with a question mark, with a cross |
| Setting on, off, not known, unavailable, or its value | `indicators` | sign below the device: lit, struck out, question mark, cross, or the sign of the value |
| Card being enrolled: idle, waiting, assigned, conflict, timeout, failed, cancelled | `indicators` | sign below the device; the reader pulses blue while it waits |
| Everything unavailable | | door and device grey, light off |

A doorbell event has no end in Home Assistant: the ring stops after `event_seconds`, or as soon as access is granted or refused. An event that never happened is `unknown`: nothing is wrong, so it is drawn at rest.

The light follows the [guide of the maker](https://help.ui.com/hc/en-us/articles/25738084762775): blue twice for granted, red twice for refused, flashing red for a lockdown, steady green for an evacuation. The reader is the part that reacts. The hub beside it only shows its own small lights: power, and those of its terminals (door, lock, emergency) on the models that have them.

## Models

![UniFi doorbells and intercoms, then the readers and hubs of this card](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/unifi-doors.webp)

| UniFi Access | `model` |
|---|---|
| G3 Reader | `unifi_g3_reader` |
| G3 Reader Pro | `unifi_g3_reader_pro` |
| G3 Reader Flex | `unifi_g3_reader_flex` |
| G3 Reader Fingerprint | `unifi_g3_reader_fingerprint` |
| Retrofit Reader | `unifi_retrofit_reader` |
| Retrofit Reader Fingerprint | `unifi_retrofit_reader_fingerprint` |
| G2 Reader | `unifi_g2_reader` |
| G2 Reader Pro | `unifi_g2_reader_pro` |
| Reader Lite, only in white | `unifi_reader_lite` |
| Access Ultra, only in white | `unifi_access_ultra` |
| No UniFi Access reader, hub only | `none` |

The first eight are black; add `_white` for the white one (`unifi_g3_reader_white`). A Pro reader shows the beginning of `name` on its screen.

### Reader and hub

A reader opens nothing by itself: to unlock a door [it must be connected to a hub](https://help.ui.com/hc/en-us/articles/25849483463959). The hub usually hangs out of sight, so the card leaves it out unless you ask for it with `hub`. The exception is Access Ultra, which is reader and hub in one and cannot be connected to another hub.

| Hub, only in white | `hub` | Readers it works with |
|---|---|---|
| Door Hub | `unifi_door_hub` | G3 and G2 readers, Reader Lite |
| Door Hub Mini | `unifi_door_hub_mini` | G3 and G2 readers, Reader Lite |
| Gate Hub | `unifi_gate_hub` | G3 and G2 readers, Reader Lite |
| Enterprise Access Hub | `unifi_enterprise_access_hub` | G3 and G2 readers, Reader Lite |
| Retrofit Hub | `unifi_retrofit_hub` | Retrofit Reader, Retrofit Reader Fingerprint, and Wiegand readers of other makes (`generic`) |

- A hub that does not work with the chosen reader is not drawn, and the editor does not offer it.
- A door can also be opened without a UniFi Access reader: with a UniFi intercom or a G6 Entry doorbell, by number plate, from the app or with an exit button. Use `model: none` with the hub; the intercoms and doorbells are drawn by the [video doorbell card](video-doorbell.md). The Retrofit Hub [always needs a reader](https://help.ui.com/hc/en-us/articles/34338807702679), so `none` does not go with it.
- Sources: UniFi's guides to [hubs](https://help.ui.com/hc/en-us/articles/23964054398871), [readers](https://help.ui.com/hc/en-us/articles/25849483463959) and the [Retrofit Hub](https://help.ui.com/hc/en-us/articles/34338807702679), read in December 2026. They name no hub for the Reader Lite in particular; it has a network port like the G3 and G2 readers.

## UniFi Access

All UniFi devices with a drawing: [UniFi](../unifi.md).

| Integration | What it reports for this card |
|---|---|
| [UniFi Access](https://www.home-assistant.io/integrations/unifi_access/) of Home Assistant (checked against 2026.12) | door, access events, doorbell, lock rule and its end, lockdown, evacuation. **No lock state** |
| [UniFi Access](https://github.com/imhotep/hass-unifi-access) by imhotep | the same with a lock |
| [UniFi Access Advanced](https://github.com/Si-Al-Ri/hass-unifi-access-advanced) | also the settings of the readers and gates, card enrolment and the time of the last access |
| [UniFi Insights](https://github.com/tinkerologie/ha-unifi-insights) | lock, position of a gate, access events, doorbell, lockdown, evacuation. No position of a door: leave `entity_door` out |

- Without a position sensor on the door, UniFi Access reports the door as closed. Leave `entity_door` out in that case.
- Lockdown and evacuation apply to all doors at once.

```yaml
type: custom:appliance-door-access-card
name: Side entrance
model: unifi_g3_reader
entity_door: binary_sensor.side_entrance
entity_access: event.side_entrance_access
entity_doorbell: event.side_entrance_doorbell
entity_rule: sensor.side_entrance_lock_rule
entity_rule_until: sensor.side_entrance_rule_end_time
entity_lockdown: switch.unifi_access_lockdown
entity_evacuation: switch.unifi_access_evacuation
```

With the hub beside the reader:

```yaml
type: custom:appliance-door-access-card
name: Workshop
model: unifi_g3_reader_pro_white
hub: unifi_door_hub
entity_door: binary_sensor.workshop_door
entity_lock: lock.workshop
entity_access: event.workshop_access
indicators:
  - switch.workshop_reader_nfc
  - switch.workshop_reader_pin_code
  - switch.workshop_reader_face_unlock
```

[← All cards](../../README.md#the-cards)
