# Gas fireplace

`custom:appliance-gas-fireplace-card`

<p align="center"><img src="../1048-gas-fireplace.gif" width="600" alt="Gas fireplace card, ventless and vented: igniting, on, CO alert, off"></p>

<p align="center"><img src="../1048-fireplace-photo.gif" width="600" alt="Gas fireplace card: Duluth Forge FDI32R photo model, and the drawn fireplace in walnut, oak, gray and black"></p>

**Gas fireplace** (propane or natural gas) with its mantel and ceramic logs. `model: ventless` (default, no flue: warm air rises into the room) or `model: vented` (metal flue with fumes). States: off, ignition (sparks and small blue flames), on, overheat, unavailable, plus a CO alert.

Every entity is optional.

## Options

`device`: choose the device (or several) and the card finds the entities by itself: `entity_power`, `entity`, `entity_room_temp`, `entity_co`. Never filled by itself, because it can switch, open or restart something: `entity_switch`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

- `model`: `ventless` | `vented` | `duluth_fdi32r` (animated photo of a Duluth Forge FDI32R, ventless)
- `finish`: mantel color of the drawn models, `white` (default) | `walnut` | `oak` | `gray` | `black`
- `entity`: fireplace on / off (binary_sensor, switch, climate…). Without it, the fireplace is on when `entity_temp` is above `burning_temp` (default 50 °C / 122 °F)
- `entity_switch`: entity used by the **Light / Turn off** button (switch, climate, button, script…). Without it, the button uses `entity` when it can be controlled. A button or a script is pressed the same way to light and to turn off
- `start_confirmation` (default `true`): lighting asks for confirmation. Turning off is immediate
- `entity_power`: power of a smart plug on the igniter; at `ignition_power` watts or more (default 5) the card shows the ignition. If a blower on the same plug runs while the fire is on, set a value above its power
- `entity_temp`: outlet air temperature (ventless) or flue temperature (vented); `overheat_temp`: overheat alert (not set by default)
- `entity_room_temp`: room temperature
- `entity_co`: CO detector (binary_sensor, or a sensor in ppm with an alert at `co_alert` ppm, default 50)
- `temperature_unit: C|F`, `language`, `labels`, `extra_tiles`, `extra_controls`, `illustration_size`, `transparent`, `animations`, `tap_action`, `hold_action`
- `show_status`, `show_controls`, `show_temp`, `show_room`, `show_power`, `show_co`

```yaml
type: custom:appliance-gas-fireplace-card
name: Living room fireplace
model: ventless
entity: binary_sensor.fireplace
entity_switch: switch.fireplace
entity_power: sensor.fireplace_plug_power
entity_temp: sensor.fireplace_outlet_temperature
entity_co: binary_sensor.living_room_co
```

The CO alert only displays what your sensor reports: it does not replace a certified CO alarm.

[← All cards](../../README.md#the-cards)
