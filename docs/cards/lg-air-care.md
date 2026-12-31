# LG air care and vacuums

Drawings for the [air purifier](air-purifier.md), [dehumidifier](dehumidifier.md), [humidifier](humidifier.md), [wet & dry vacuum](wet-vacuum.md) and [robot vacuum](robots.md) cards, chosen with `model` and `finish`. Straight from the front; the robots from straight above. In proportion to the sizes LG gives; the appliance keeps the same outline in every state.

![LG air purifiers, dehumidifier, humidifier, stick and robot vacuums](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/lg-air-care.webp)

```yaml
type: custom:appliance-air-purifier-card
entity: switch.purifier_power
model: lg_360double
fan_speed: select.purifier_speed
mode: select.purifier_operating_mode
pm25: sensor.purifier_pm2_5
filter: sensor.purifier_filter_remaining
notification: event.purifier_notification
lamps:                                   # anything else to show as a small sign
  - sensor.purifier_overall_air_quality
  - sensor.purifier_odor
  - number.purifier_sleep_timer
```

| Card | `model` | Appliance | `finish` (the first one is used without it) |
|---|---|---|---|
| Air purifier | `lg_360double`, `lg_360` | PuriCare 360, two drums or one | `white` |
| | `lg_360hit` | PuriCare 360 Hit | `white`, `brown` |
| | `lg_aerohit` | PuriCare AeroHit | `white` |
| | `lg_aeromini` | PuriCare AeroMini | `white`, `green` (peppermint) |
| | `lg_aerobooster` | PuriCare AeroBooster | `beige`, `white` |
| | `lg_aerotower` | PuriCare AeroTower | `beige`, `brown` |
| | `lg_aerofurniture` | PuriCare AeroFurniture | `white`, `brown`, `yellow`, `rose` (Cream Rose, a strong rose-red), `black` |
| | `lg_aerospeaker` | PuriCare AeroSpeaker | `white` |
| | `lg_aerocattower` | PuriCare AeroCatTower | `brown` |
| | `lg_wallfit` | PuriCare WallFit | `beige` |
| Dehumidifier | `lg_dd16` | PuriCare DD, tank at the front | `white` |
| | `lg_md16` | PuriCare MD16 | `white`, `silver` (handle) |
| | `lg_md19` | PuriCare MD18, MD19 | `blue`, `rose` (handle), `brown` (whole body) |
| | `lg_wd25` | PuriCare WD25 | `black` |
| Humidifier | `lg_hydrotower` | PuriCare HydroTower | `beige`, `white` |
| | `lg_hydroessential` | PuriCare HydroEssential | `white` |
| Wet & dry vacuum | `lg_a9ai` | CordZero A9 AI, A9X, in the All-in-One Tower | `beige`, `sky`, `white`, `green` |
| | `lg_a9kompressor` | CordZero A9 Kompressor, in the All-in-One Tower | `beige`, `green`, `grey` |
| | `lg_a9cx` | CordZero A9CX, on its tower with a robot below. The robot is a device of its own: use `lg_r5` in the robot vacuum card for it | `beige` |
| Robot vacuum | `lg_roni` | RONi; the finish is that of the station, the robot is always graphite | `white`, `beige` |
| | `lg_roboking` | RoboKing AI All-in-One | `white`, `beige` |
| | `lg_r9` | CordZero R9 | `beige`, `grey` |
| | `lg_r7` | CordZero R7 | `beige` |
| | `lg_r5` | CordZero R5 | `white`, `beige` |
| | `lg_m9` | CordZero M9, mop | `beige`, `green` |

## What is drawn

Everything LG ThinQ reports for these appliances, and what SmartThinQ LGE Sensors adds. An entity without an option of its own goes in `lamps`: the card knows it by its device class, by the key LG ThinQ gives it or by its name, and shows a sign with its level or number.

- **Air purifier**: the air quality light in the colours of LG (green, yellow, orange, red) from the pollution level, otherwise from PM2.5 (above 15, 35 and 75 µg/m³); air and dust move faster with the fan speed; PM2.5 on the display of the models that have one. Signs: fan speed (`fan_speed`), mode (`mode`), PM1, PM2.5, PM10, humidity, odour, pollution, filter life (`filter`, a second filter in `lamps`), personal mode, sleep timer, switch-on and switch-off time; for AeroTower also UV nano, warm air, angle, display light and air temperature. With SmartThinQ the `fan` entity gives the speed.
- **Dehumidifier**: drops, water in the tank and air while it dries; humidity on the display; the tank full to the top and red when it wants to be emptied: `tank_full` (binary sensor of SmartThinQ), or for an hour the message "water is full" of the notification event of LG ThinQ, until it dries again. Target, humidity, fan speed and mode as signs.
- **Humidifier**: mist, denser and faster with the fan speed, warm in colour with warm mist; the clear part in the colour of the air quality or lit by the mood lamp (HydroEssential), red when the tank is empty: `low_water`, or for an hour the message "lack of water". "Air clean" is a mode of its own, without mist.
- **Stick vacuum**: `entity` is the status sensor. Cleaning (air runs up the tube, faster in the modes high and turbo), charging, charged, returning or waiting; the ring round the display is the battery (`battery_level`), red when low.
- **Robot vacuum**: `entity_status` is the status sensor of LG ThinQ: it knows more than the `vacuum` entity. The robot cleans, drives back, stands in its station (docked, charging, charged, drying, washing the mop, taking or draining water, learning), waits, is paused, has a fault, watches the home or sleeps: each has its place, its light and its sign. `mode` shows the cleaning mode, `error` (the error event) says what is wrong, `entity_battery` the battery when another integration gives it.

`notification` takes the notification event of LG ThinQ: its message is shown for an hour as a sign and in words.

Not reported by LG ThinQ and not by SmartThinQ, therefore not drawn: child lock, the water level in per cent, the battery of the robots (LG ThinQ), the tank of the dehumidifier in LG ThinQ except as a message.

[← All cards](../../README.md#the-cards)
