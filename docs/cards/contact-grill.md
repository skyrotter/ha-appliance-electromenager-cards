# Contact grill

`custom:appliance-contact-grill-card`: a contact grill / panini press (e.g. Tefal Inicio Grill 2000 W) as a cut-out photo, on a smart plug with power metering.

- **Heating** (power above `threshold`, 50 W by default): the red light pulses, the seam between the plates glows and steam rises.
- **Ready** (after `preheat_minutes`, 4 by default, or when the thermostat cuts the heating after at least 2 minutes): the green light turns on. It stays on for `ready_minutes` (15 by default) after the power drops.
- **Off**: lights off, no glow.
- Options: `power`, `energy`, `cost`, `switch`, `entity`, `preheat_minutes`, `ready_minutes`.

`device`: choose the device (or several) and the card finds the entities by itself: `power`, `energy`, `cost`. Never filled by itself, because it can switch, open or restart something: `switch`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

```yaml
type: custom:appliance-contact-grill-card
name: Tefal Inicio Grill
power: sensor.tefal_inicio_grill_2000w_power
energy: sensor.tefal_inicio_grill_2000w_energy_daily
switch: switch.tefal_inicio_grill_2000w
```

[← All cards](../../README.md#the-cards)
