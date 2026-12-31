# Gas cylinder (LPG / propane)

`custom:appliance-gas-cylinder-card`: a propane cylinder drawn in SVG, in the **5 kg**, **11 kg** or **33 kg** format, or a [US cylinder or tank](#us-cylinders-and-tanks) from 20 lb to 1000 gallons, above or below ground. The gas level rises and falls inside the cylinder (rippling surface, bubbles), the liquid turns **orange** at the low level and **red** at the critical level. Made for Bluetooth LPG level sensors (Mopeka, EPTTECH LPG-2412-BT…) or any sensor that gives a level in %, a mass (kg, g, lb) or a volume (US gallons, litres).

Every entity is optional, but give at least `entity` or `entity_remaining`:

`device`: choose the device (or several) and the card finds the entities by itself: `entity_battery`, `entity_signal`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

| Option | What it does |
|---|---|
| `entity` | level of the cylinder: a sensor in **%** (default) or in **kg / g / lb / gal / L** (detected from its unit) |
| `entity_remaining` | gas left in **kg** (`g`, `lb`, `gal` and `L` are converted). If only one of the two is given, the other is computed from the capacity |
| `entity_battery` | battery of the level sensor (%): tile, turns orange under `battery_low` (20 %) |
| `entity_signal` | Bluetooth signal of the sensor (dBm, % or a text such as *Good*) |
| `cylinder_size` | `5`, `11` (default) or `33`: the drawing and the gas capacity (kg). US sizes: see [below](#us-cylinders-and-tanks) |
| `unit` | unit of the gas left: `kg`, `lb`, `gal` (US gallons) or `L`. Default: `kg` for the 5, 11 and 33 kg cylinders, `lb` for `20lb`, `gal` for the other US sizes. It does not follow Home Assistant's unit system, so an existing card never changes by itself |
| `capacity` | other gas capacity, **in the unit of the card** (`unit`), so in kg unless you chose another one: `13` for a 13 kg cylinder, `30` with `unit: lb` for a 30 lb one. It replaces the capacity of `cylinder_size`; the drawing stays |
| `cylinder_color` | `grey` (default; US sizes: `white`, and dark green below ground), `white`, `red`, `green`, `blue`, `orange`, or any CSS colour (`#hex`, `rgb()`, name) |
| `gas_label` | text on the label band (default `PROPANE`) |
| `low_level` / `critical_level` | thresholds in % (defaults 20 and 10): the badge goes *Low* then *Critical*, and *Empty* at 2 % or less |
| `show_status`, `show_remaining`, `show_level`, `show_battery`, `show_signal`, `compact`, `animations`, `labels`, `language`, `illustration_size`, `transparent`, `tile_background`, `tile_order` | |

Tiles: gas left (kg, or the `unit`), level (%), sensor battery, sensor signal. A tap on the drawing or a tile opens the entity.

```yaml
type: custom:appliance-gas-cylinder-card
name: Barbecue
cylinder_size: 11
cylinder_color: red
entity: sensor.lpg_level            # %
entity_remaining: sensor.lpg_remaining_kg
entity_battery: sensor.lpg_battery
entity_signal: sensor.lpg_rssi
low_level: 25
critical_level: 10
```

## US cylinders and tanks

![US propane cylinders and tanks, above and below ground](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/propane-tanks.webp)

| `cylinder_size` | What it is | Full, or water capacity |
|---|---|---|
| `20lb` | barbecue cylinder | 20 lb of propane (4.8 gal) |
| `24gal` | upright cylinder, tall and narrow, "100 lb" | 100 lb of propane (23.8 gal) |
| `48gal` | upright cylinder, "200 lb" | 200 lb of propane (47.6 gal) |
| `100gal` | upright cylinder, "420 lb" | 420 lb of propane (100 gal) |
| `320gal`, `500gal`, `1000gal` | lying tank above ground | 320, 500, 1000 gal of water capacity |
| `320gal_underground`, `500gal_underground`, `1000gal_underground` | the same tank buried: only the lid of the riser stands above the grass | same |

```yaml
type: custom:appliance-gas-cylinder-card
name: Propane tank
cylinder_size: 500gal_underground
entity: sensor.propane_tank_level   # %, as on the dial of the tank
low_level: 30
```

A metric cylinder in pounds: `cylinder_size: 11` with `unit: lb`. A tank of another size: take the nearest drawing and give its water capacity, for example `cylinder_size: 320gal` with `capacity: 250`.

![States of a lying tank, and the four units](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/propane-tanks-states.webp)

### How the gas left is worked out

- **Weight and volume**: liquid propane weighs **4.2 lb per US gallon** at 60 °F (Propane Education & Research Council, [Technical Pocket Guide](https://cloudinary.propane.com/image/upload/v1664396780/Residential:Commercial/Brochures/4482-BR-21_Technical-Pocket-Guide_v3_HRpg.pdf), table 1A). That is 1.905 kg per gallon or 0.503 kg per litre. Warm propane is lighter, so a volume worked out from a weight is approximate.
- **Lying tanks** are named after their **water capacity**, and their gauge shows a share of it: gallons left = % × water capacity ([Propane 101](http://www.propane101.com/propanetankgauges.htm)). 45 % of a 500 gal tank is 225 gal. They are filled to **80 %** at most, so a full 500 gal tank shows 80 % and holds 400 gal. A red mark on the tank and the grey part of the dial show that limit.
- **Upright cylinders** are sold by the **weight** of propane in a full one, so 100 % is a full cylinder: 100, 200 and 420 lb, which are the 24, 48 and 100 gal of the names. Makers also print 22.9, 45.6 and 95.9 gal for them, which is 80 % of the water capacity ([Manchester Tank](https://mcwane.com/upl/downloads/library/tanks-cylinders-for-lpg-systems-100lb-to-420lb.pdf)).
- If your sensor reads the **dial of an upright cylinder**, its % is a share of the water capacity instead. Give that as `capacity`: 57 for `48gal`, 118 or 120 (see the plate) for `100gal`.
- **Height of the liquid** in a lying tank: the % is a volume, and a lying cylinder is wider in the middle than at the top and bottom. The card works out the height for a cylinder with half-round ends, so 20 % of the gas in the 500 gal tank stands at about 26.5 % of the height. In the upright cylinders the height follows the % directly.
