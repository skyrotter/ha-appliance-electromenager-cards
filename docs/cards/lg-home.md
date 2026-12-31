# LG water heaters, heat pump, water purifier, ventilation, ceiling fan and plants

Drawings for the [heat pump water heater](thermo-heater.md), [air/water heat pump](air-water-heat-pump.md), [water filter](water-filter.md), [ceiling fan](ceiling-fan.md), [heat recovery](heat-recovery.md) and [plant](plant-monitor.md) cards, chosen with `model` and `finish`. Straight from the front, the ceiling fan straight from below. In proportion to the sizes LG gives; the appliance keeps the same outline in every state.

![LG water heater, water purifiers, THERMA V heat pumps, tiiun gardens and ceiling fan](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/lg-home.webp)

```yaml
type: custom:appliance-plant-monitor-card
name: Indoor garden
model: lg_tiiun
finish: green
lamps:                                   # every sensor of LG ThinQ for the garden, in any order
  - sensor.garden_upper_current_status
  - sensor.garden_upper_mode
  - sensor.garden_upper_lighting_intensity
  - sensor.garden_upper_lights_on_time
  - sensor.garden_upper_lighting_duration
  - sensor.garden_lower_current_status
  - sensor.garden_lower_mode
```

| Card | `model` | Appliance | `finish` (the first one is used without it) |
|---|---|---|---|
| Heat pump water heater | `lg_wh27s`, `lg_wh20s` | WH27S (270 L), WH20S (200 L) | silver only |
| Air/water heat pump | `lg_therma_v_r290` | THERMA V R290 Monobloc: outdoor unit and control unit | grey only |
| | `lg_therma_v_monobloc_s`, `lg_therma_v_monobloc_s_large` | THERMA V R32 Monobloc S, 5 to 9 kW and 12 to 16 kW | grey only |
| | `lg_therma_v_monobloc` | THERMA V R32 Monobloc, one fan | white only |
| | `lg_therma_v_split`, `lg_therma_v_hydrosplit` | THERMA V R32 Split and Hydrosplit: indoor unit and outdoor unit | white only |
| | `lg_therma_v_iwt` | THERMA V R32 IWT: indoor unit with hot water tank, and outdoor unit | white only |
| Water filter | `lg_wd518` | PuriCare Objet Collection water purifier WD518 | `green` (clay mint), `pink`, `white`, `grey`, `beige` |
| | `lg_wd516` | PuriCare Self-Service tankless water purifier WD516 | `blue` (calming navy), `silver`, `white` |
| Ceiling fan | `lg_dual_wing` | Dual Wing ceiling fan with ThinQ | `silver`, `pink` (disc and wing edge; the blades are white) |
| Heat recovery | `lg_ventilator` | Ceiling ventilation unit with heat exchanger, 550 x 640 mm | white only |
| Plants | `lg_tiiun` | tiiun, two shelves | `green`, `beige` |
| | `lg_tiiun_mini` | tiiun mini with its extension, one shelf | `pink`, `green` (mint), `yellow` (lemon) |

## What is drawn

Everything LG ThinQ reports for these appliances, and what SmartThinQ LGE Sensors adds. An entity without an option of its own goes in `lamps`: the card knows it by its device class, by the key LG ThinQ gives it or by its name, and shows a sign with its level or number.

- **Water heater**: `entity` is the `water_heater` entity (or `entity_mode` the operation mode). Heat pump, eco, performance (turbo), vacation and off each have a colour and a sign on the display. Air moves at the top while it heats: with `entity_power` above `green_above`, otherwise while the water is colder than the target. Water temperature and target as signs, a "silent" switch of SmartThinQ in `lamps`.
- **THERMA V**: `entity_status` is the `climate` entity; `entity_flow_temp` the outlet and `entity_return_temp` the inlet temperature. Heating, cooling and automatic colour the fan and the two pipes; the fan turns and the water moves while the target is not reached, or as a sensor of the compressor says. Hot water: the `water_heater` entity in `entity_dhw_temp` and `entity_dhw_target` (off: no sign), the "Heating water" switch in `lamps`. The R32 models need the LG Wi-Fi modem. Their two units are drawn to one scale, the control on the wall of the monobloc models larger than that, so that it can be read; the dark lines between two units carry no value.
- **Water purifier**: LG ThinQ gives three sensors, all in `lamps`: UVnano (violet light at the tap while it cleans), high-temp sterilization (red light and steam, or cancelled) and the type of water (hot, ambient, cold, mineral, soda). `entity_filter` is not needed; the ring of a filter sensor from elsewhere is shown when there is one. The "250 ml" on the panel is print, no value.
- **Ceiling fan**: `entity` is the `fan` entity. The blades turn faster with the speed in per cent, all four speeds of LG ThinQ and the eight of SmartThinQ look different; the row of lights on the disc shows the speed.
- **Ventilation unit**: `entity` is the `fan` entity, `entity_mode` the operating mode. Fresh air on the right, used air on the left, faster with the speed (low, high, power or auto). Heat exchange: the two streams cross in the exchanger and leave with the other temperature; natural ventilation: they pass it by; auto: both ways, faint. CO2 (LG ThinQ gives a level, not ppm: put it in `lamps`, not in `entity_co2`), PM1, PM2.5, PM10, temperature, sleep timer, start and stop time in `lamps`. LG sells several sizes; the drawing is the 150 m³/h unit.
- **tiiun**: each shelf by itself, found by "upper" and "lower" in the name of the entity. The lights are on from the time the lights come on for the lighting duration, as bright as the lighting intensity; the growing mode chooses the plants (flowers, herbs, vegetables, a mix for auto and for the custom mode); the plants move with the wind speed; the temperature (low, good, high) is a coloured line at the left of the shelf. Day and night temperature, duration and start as signs. The mini takes the entities of the upper shelf, or those without a shelf in the name.

Not reported by LG ThinQ and not by SmartThinQ, therefore not drawn: the water in the tank of the tiiun, the age of the plants, the filter of the water purifier and the amount of water it gives.

[← All cards](../../README.md#the-cards)
