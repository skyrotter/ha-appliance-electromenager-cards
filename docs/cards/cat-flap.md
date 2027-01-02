# Cat flap

`custom:appliance-cat-flap-card`

<img src="../cat-flap-pet-fountain.gif" width="560" alt="Cat flap and pet fountain cards">

A connected microchip cat flap (SureFlap / Sure Petcare, Petlibro, Cat Mate…) seen from the front: white frame, transparent flap hinged at the top, the garden behind it.

Animations: when a pet goes through (one of the pets switches between inside and outside, or `entity_motion` turns on), the flap swings up, a cat's head passes through and the microchip reader sends waves from the antenna band. The **in** (→) and **out** (←) arrows are crossed out according to the locking mode, a red padlock covers the flap when it is fully locked. Curfew: a moon appears. Unknown animal (`entity_intruder`): the card glows red and a warning sign blinks. Low battery: a battery pictogram blinks.

Locking: a `lock` entity (locked / unlocked) and/or a `select` entity (`entity_mode`) with the flap's modes (`unlocked`, `locked_in`, `locked_out`, `locked_all`, `curfew`…). Each option of the select becomes a button; without a select, **Lock / Unlock** buttons drive the lock. The Sure Petcare integration creates three `lock` entities per flap (locked all, locked in, locked out): set them as `entity`, `entity_locked_in` and `entity_locked_out` to get the four modes (Open, In only, Out only, Locked).

When the card is added from the card picker, the entities are found automatically: the flap's locks / mode select / battery by name (`cat_flap`, `chatiere`, `sureflap`, `pet_door`…), the pets among presence sensors (Sure Petcare pets) and trackers named after a pet.

Pets: `pets` is a list of entities (Sure Petcare pet `binary_sensor`, `device_tracker`, `sensor`…). `on` / `home` / `inside` mean inside, `off` / `not_home` / `outside` mean outside. Each pet gets a chip with its picture (`picture`, or the entity's `entity_picture`), name and position. The last passage is written under the illustration for 10 minutes ("Felix came in").

Tiles: pets inside, pets outside, battery, curfew, last passage.

`device`: choose the device (or several) and the card finds the entities by itself: `entity_battery`, `entity_motion`. Never filled by itself, because it can switch, open or restart something: `entity`, `entity_locked_in`, `entity_locked_out`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

```yaml
type: custom:appliance-cat-flap-card
name: Cat flap
entity: lock.cat_flap_locked_all              # lock (locked / unlocked)
entity_locked_in: lock.cat_flap_locked_in     # optional (Sure Petcare)
entity_locked_out: lock.cat_flap_locked_out   # optional (Sure Petcare)
entity_mode: select.cat_flap_locking_mode     # optional, instead of the locks: in only / out only / locked / open
entity_battery: sensor.cat_flap_battery
entity_curfew: binary_sensor.cat_flap_curfew  # optional
entity_motion: binary_sensor.cat_flap_motion  # optional (flap movement)
entity_intruder: binary_sensor.cat_flap_unknown_pet  # optional
pets:
  - entity: binary_sensor.felix
    name: Felix
    picture: /local/felix.jpg                 # optional
  - entity: binary_sensor.luna
```

Options: `name`, `labels`, `illustration_size`, `transparent`, `battery_low` (20 %), `tap_action` / `hold_action`, `language`, `show_status`, `show_pets`, `show_buttons`, `show_inside`, `show_outside`, `show_battery`, `show_curfew`, `show_since`, `animations`.

## SureFlap Microchip Cat Flap Connect

Set `model` to `sureflap_connect_white` or `sureflap_connect_brown`. Omitting it keeps the original flap. The new frames use the existing lock indicators and passage animation. The arrows below the door show the permitted directions. Set only the entities available from [Sure Petcare](https://www.home-assistant.io/integrations/surepetcare/).

```yaml
type: custom:appliance-cat-flap-card
model: sureflap_connect_white
entity: lock.cat_flap_locked_all
entity_locked_in: lock.cat_flap_locked_in
entity_locked_out: lock.cat_flap_locked_out
```

## Native Sure Petcare read-only fronts

<img src="../sure-petcare-native.gif" width="600" alt="Actual rendered Sure Petcare read-only native states">

The original `sureflap_connect_white` and `sureflap_connect_brown` models remain unchanged. The following new native read-only variants use the [UK white Cat Flap Connect](https://www.surepetcare.com/en-gb/pet-doors/microchip-cat-flap-connect) (210 × 210 mm exterior, 142 × 120 mm opening) and the [UK white Pet Door Connect](https://www.surepetcare.com/en-gb/pet-doors/microchip-pet-door-connect) (262 × 281 mm exterior, 178 × 170 mm opening). The native Connect product pages show white; the separate brown non-connected flap is not added as a native model.

- `surepetcare_cat_flap_connect_white`
- `surepetcare_pet_door_connect_white`

```yaml
type: custom:appliance-cat-flap-card
model: surepetcare_pet_door_connect_white
entity: lock.pet_door_locked_all
entity_locked_in: lock.pet_door_locked_in
entity_locked_out: lock.pet_door_locked_out
entity_connectivity: binary_sensor.pet_door_connectivity
entity_battery: sensor.pet_door_battery_level
```

Choose the **three separate, distinct native lock entities for this exact door** manually. A single reported Locked all, Locked in or Locked out is shown explicitly: locked in restricts exit, locked out restricts entry. The two neutral arrows are symbols, not an assertion that access is permitted. Because [HA only reports whether each of three locking modes matches](https://github.com/home-assistant/core/blob/dev/homeassistant/components/surepetcare/lock.py), all three unlocked could also mean an unrepresented lock mode (for example a curfew), not proven open/unrestricted. It therefore displays Unknown rather than implying access is permitted; invalid, transitional, duplicate, missing or conflicting lock readings are also Unknown. A configured connectivity sensor not reporting `on` or an unavailable lock displays Unavailable. Battery percentage is shown only for a valid 0–100 reading while the data is not unavailable; the amber battery warning is symbolic and respects reduced motion.

The illustration is an original front schematic with a stationary panel, not a live flap-position representation. Pets/identity/location/passages, RFID scans, motion and curfew are not inferred from [native integration data](https://www.home-assistant.io/integrations/surepetcare/). No access actions, extra commands or custom action overrides are enabled in these models. Taps can open Home Assistant details only. Legacy models and their manual configurations retain prior behavior. Native mappings are explicit (not shared-device auto-fill); confirm entity identity in your own device registry. Tested with actual card rendering and mock HA states, not on physical hardware.

[← All cards](../../README.md#the-cards)

Core test coverage for the manually mapped reports is available in [connectivity fixtures](https://github.com/home-assistant/core/blob/dev/tests/components/surepetcare/test_binary_sensor.py). See also [battery reports](https://github.com/home-assistant/core/blob/dev/tests/components/surepetcare/test_sensor.py) and [door modes](https://github.com/home-assistant/core/blob/dev/tests/components/surepetcare/test_lock.py).
