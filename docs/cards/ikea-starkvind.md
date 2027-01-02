# IKEA STARKVIND

Use the air purifier card with a manually selected [ZHA](https://www.home-assistant.io/integrations/zha/) fan. Choose the cabinet and finish yourself. The registry identifies the assembly but does not report colour.

| Cabinet | Finish | Model key |
|---|---|---|
| Floor | Black | `ikea_starkvind_black` |
| Floor | White | `ikea_starkvind_white` |
| Table | Stained oak veneer / dark brown | `ikea_starkvind_table_dark_brown` |
| Table | Stained oak veneer / white | `ikea_starkvind_table_white` |

[IKEA UK](https://www.ikea.com/gb/en/new/discover-a-smarter-way-to-clear-the-air-with-starkvind-air-purifiers-pub4c72a520/) describes the two assemblies. [IKEA's product overview, page 11](https://www.ikea.com/ca/en/files/pdf/ec/b7/ecb7768b/starkvind-en.pdf#page=11) shows all four finishes, the 51 × 53 cm floor front and the 54 cm diameter, 55 cm tall table. These drawings face forward. Local stock and article numbers vary.

```yaml
type: custom:appliance-air-purifier-card
model: ikea_starkvind_table_white
entity: fan.living_room_starkvind
layout: compact
```

Replace the example entity with your ZHA fan. A missing or conflicting registry entry makes this view unavailable. The platform must be `zha`, the manufacturer `IKEA of Sweden` and the model either [STARKVIND Air purifier](https://github.com/zigpy/zha/blob/f5aa95e443169eb6f3899773ec02c15ea875167d/tests/data/devices/ikea-of-sweden-starkvind-air-purifier-0x00011001.json#L5-L11) or [STARKVIND Air purifier table](https://github.com/zigpy/zha/blob/f5aa95e443169eb6f3899773ec02c15ea875167d/tests/data/devices/ikea-of-sweden-starkvind-air-purifier-table-0x00011001.json#L5-L11), matching the selected assembly. MQTT, hub bridges, smart plugs and inferred device mappings are outside this profile.

[ZHA's IKEA fan](https://github.com/zigpy/zha/blob/f5aa95e443169eb6f3899773ec02c15ea875167d/zha/application/platforms/fan/__init__.py#L377-L461) reports speed independently of Auto. [Home Assistant's adapter](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/zha/fan.py#L74-L139) exposes both attributes. When the fan reports on, the card can display its integer percentage (0–100) and explicit `auto` preset. Missing or malformed readings hide separately. Unknown, unavailable, assumed, restored and off states clear both tiles.

Only the on badge pulses. Reduced motion or `animations: false` keeps it still. The card sends no commands and makes no airflow, filter or air quality estimate.

## Chromium previews

Synthetic Home Assistant fixtures exercise the built card. They do not establish hardware performance.

| Width | Reported on | Reduced motion | On, off, unknown, unavailable |
|---|---|---|---|
| 320 px | [Normal](../starkvind-320.png) | [Reduced](../starkvind-320-reduced.png) | [States](../starkvind-320-states.png) |
| 160 px | [Compact](../starkvind-160.png) | [Reduced](../starkvind-160-reduced.png) | [States](../starkvind-160-states.png) |

![Four STARKVIND finishes at 160 pixels with reduced motion](../starkvind-160-reduced.png)
