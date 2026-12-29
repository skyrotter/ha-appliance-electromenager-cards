# Water heater with a solar router

The water heater card accepts a second power sensor (`power_solar`) and a second energy sensor (`energy_solar`), e.g. a classic contactor on `power` and a solar-surplus router on `power_solar`. Both are added up to detect heating; when the solar one is above `threshold`, the card shows "Solar surplus" and separate Grid / Solar tiles.

`device`: choose the device (or several) and the card finds the entities by itself: `power`, `energy`, `cost`, `temperature`, `entity`, `hot_water_level`, `hot_water_volume`, `leak`. Never filled by itself, because it can switch, open or restart something: `switch`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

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

## Outlet temperature (2nd probe)

With two probes, `temperature` is the heating probe (shown on the dial) and `outlet_temperature` is the hot water outlet probe. The outlet one gets a tag next to the red hot water pipe and an **Outlet** tile. `show_outlet_temperature: false` hides both.

![Water heater with an outlet probe](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/water-heater-outlet.gif)

```yaml
type: custom:appliance-water-heater-card
power: sensor.ballon_power
temperature: sensor.ballon_temperature_chauffe
outlet_temperature: sensor.ballon_temperature_sortie
```

## Leak sensor (`leak`)

<p align="center"><img src="../989-water-heater-leak.gif" width="444" alt="Water heater card with a leak sensor: dry, then leak"></p>

`leak` takes a leak sensor placed next to the tank (Aqara water leak sensor or any `binary_sensor` of class `moisture`). Its puck is drawn on the floor next to the tank, with a grey LED. On a leak, a puddle spreads under the tank, drops fall, the LED blinks red and the card shows the red **Water leak!** alert, even with `hide_when_inactive`. A **Leak** tile shows **Dry** or **Leak!** (in red); `show_leak: false` hides it. Works with the drawing and with `model: hajdu`.

```yaml
type: custom:appliance-water-heater-card
power: sensor.ballon_power
temperature: sensor.ballon_temperature
leak: binary_sensor.fuite_chauffe_eau_water_leak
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

## Tall tank (North America)

<p align="center"><img src="../989-water-heater-tall-tank.gif" width="720" alt="Water heater card, tall tank: heating with a hot water level, then a leak"></p>

`model: tall_tank` draws a tall, narrow North American tank (40-80 gal): cold (blue) inlet and hot (red) outlet on top, T&P relief valve on the side with its discharge pipe, drain valve at the bottom and two access panels for the upper and lower heating elements. While heating, both elements glow and heat waves rise; the temperature shows on the upper panel. The tank fills with red (hot) over blue (cold) from `hot_water_level` / `hot_water_volume`. The leak sensor (`leak`) works too.

```yaml
type: custom:appliance-water-heater-card
model: tall_tank
power: sensor.water_heater_power
temperature: sensor.water_heater_temperature
leak: binary_sensor.water_heater_leak
```

[← All cards](../../README.md#the-cards)
