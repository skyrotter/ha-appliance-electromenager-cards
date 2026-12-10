# Water heater with a solar router

The water heater card accepts a second power sensor (`power_solar`) and a second energy sensor (`energy_solar`), e.g. a classic contactor on `power` and a solar-surplus router on `power_solar`. Both are added up to detect heating; when the solar one is above `threshold`, the card shows "Solar surplus" and separate Grid / Solar tiles.

```yaml
type: custom:appliance-water-heater-card
power: sensor.contacteur_power
power_solar: sensor.routeur_solaire_power
energy: sensor.contacteur_energy
energy_solar: sensor.routeur_solaire_energy
```


## Remaining hot water

Show how much hot water is left: the tank fills with red (hot water, top) over blue (cold water, bottom), and a **Hot water** tile shows the level. Use one of:

| Option | What it does |
|---|---|
| `hot_water_level` | remaining hot water in % (`sensor`, `input_number`, `number`) |
| `hot_water_volume` | remaining hot water in litres; needs `tank_volume` for the % |
| `tank_volume` | tank capacity in litres (number or entity). With `hot_water_level`, adds a **Volume** tile in litres |

```yaml
type: custom:appliance-water-heater-card
power: sensor.ballon_power
temperature: sensor.ballon_temperature
hot_water_level: input_number.niveau_eau_chaude_restante
tank_volume: 200   # optional: also shows the litres
```

## Hajdu coil tank (photo)

<p align="center"><img src="../water-heater-hajdu.gif" width="720" alt="Water heater card, Hajdu coil tank: heating, ready with a hot water level, off"></p>

`model: hajdu` replaces the drawing with a cut-out photo of a Hajdu tank with a heating coil, shown in cross-section. While heating, the coil glows with hot water flowing through its turns, the electric element lights up, bubbles rise and the thermostat lamp blinks. The tank fills with red (hot) over blue (cold) from `hot_water_level` / `hot_water_volume`; without them, the hot part follows the temperature (15 °C = empty, 65 °C = full). The thermostat knob turns with the target temperature. Off, the photo dims.

```yaml
type: custom:appliance-water-heater-card
model: hajdu
entity: water_heater.ballon          # or power / temperature / target_temperature / switch
hot_water_level: sensor.ballon_eau_chaude   # optional
```

[← All cards](../../README.md#the-cards)
