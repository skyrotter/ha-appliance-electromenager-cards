# Power strip, smart plug, phone charger, digital piano and LED string lights

<p align="center"><img src="../plugs-piano-garland.gif" width="600" alt="Animated power strip, phone charger, piano and string lights cards"></p>

<p align="center"><img src="../smart-plug.gif" width="600" alt="Animated smart plug card: icon, image, standby and off"></p>

Five cards driven by a smart plug (`power`), with an optional `switch`.

- **Power strip** (`custom:appliance-power-strip-card`): a 3/4 view of a French power strip. When it is on (power above `threshold`, 1 W, `switch` on, or one of the outlets on) the switch glows red and current flows in the cord. `outlets`: one `switch` entity per socket; each one draws a plug, with a blue LED ring when that outlet is on, and gets a numbered button under the card that toggles it (entity name as tooltip). `outlets` alone is enough when the strip has no global entity (e.g. Lidl TS011F, one `switch` per socket): the strip is on when one outlet is on, and the power button turns all outlets off (one on) or on (all off). Without `outlets`, all sockets but one have a plug. `sockets` (2 to 6) sets the number of sockets.
- **Smart plug** (`custom:appliance-smart-plug-card`): a variant of the power strip with a single French socket. On (power above `threshold`, 1 W, or `switch` on): the LED, the lightning bolt, the ring around the socket, the glow and the current in the cable light up. `switch` on but no consumption: **Standby** (orange LED). `indicators` picks which of `led`, `bolt`, `ring`, `glow`, `flow` are shown (default `led` and `bolt`). `image` (URL, e.g. `/local/vacuum.png`) and/or `icon` (`mdi:...`) show the device plugged behind the plug in a bubble above it (the image wins over the icon): it is greyed out when the plug is off. Without them, the plug is drawn alone. `plug_type`: `eu` (default, French socket) or `us` (North American socket, type A / B: two slots and a ground hole).
- **Phone charger** (`custom:appliance-phone-charger-card`): a smartphone on a wireless charging stand. Above `threshold` (2 W): **Charging**, the ring pulses blue, the screen shows the time and the battery filling up (`battery_level`, else a looping gauge). Between `standby_threshold` (0.3 W) and the threshold, or at `full_level` (100 %): **Charged**, green ring.
  <p align="center"><img src="../phone-charger-models.gif" width="600" alt="iPhone, iPad and Apple Watch: charging, then always-on screen with Focus and activity"></p>

  - `entity` can also be the Companion app `battery_state` (or `watch_battery_state`) text sensor: Charging = charging, Full = charged, Not Charging = idle.
  - `model`: `iphone` (default), `ipad` (tablet on its stand) or `apple_watch` (watch on its magnetic charger).
  - **Always-on screen** (when not charging, `always_on_screen: false` to disable): the screen stays lit at reduced brightness with the time and, if you give them, the **Focus mode** (`entity_focus`: a binary sensor, or a sensor with the mode name: moon for Sleep, briefcase for Work, do not disturb…) or else the **activity** (`entity_activity`: Stationary, Walking, Running, Automotive, Cycling, with its icon), then the presence.
  - Optional tiles: `entity_focus`, `entity_activity` and `entity_presence` (a `person` or `device_tracker`: Home / Away). For a watch, point `battery_level` at the watch battery sensor.
  - **Exact iPhone fronts**: select a marketed iPhone 13–17 finish in the model selector, e.g. `iphone_13_mini_midnight`, `iphone_15_pro_natural_titanium` or `iphone_17_pro_cosmic_orange`. These are read-only handset views (no cradle, cable, accessory, physical screen/lock state, presence, or assumed charge rate). The battery diagram displays only the supplied Companion battery level; "Charging", "Full" and "Not Charging" are the actual reported battery state. Missing, unknown or unrecognized states do not start charging animations. A reported zero is valid. The percentage diagram is a card overlay, not a copy of the actual screen. iOS sensors may update intermittently.
  - **Exact Google Pixel fronts**: [Google Pixel 6–10 model guide](google-pixel-models.md), including manually selected folded/unfolded views and native Android Companion battery reports only.
  - **Exact phone/tablet fronts, all verified ranges**: [combined picker and animated preview](phone-tablet-consolidated.md); [iPad](ipad-models.md), [Samsung Galaxy S/Tab](galaxy-models.md), [Galaxy A/XCover](galaxy-a-xcover-models.md), [Galaxy Z foldables](galaxy-foldables.md), [Nothing](nothing-phone-models.md), [CMF](cmf-phone-models.md), [OnePlus](oneplus-phone-models.md), [Sony Xperia](sony-xperia-models.md), [OPPO](oppo-models.md), [HONOR](honor-phone-models.md). Original iPhone and Pixel guides are linked above. Every model/finish/view remains a distinct selector; folds are manually selected, not inferred from telemetry.
  - Map the **same handset's** `entity: sensor.…_battery_state` and `battery_level: sensor.…_battery_level`. For one selected device, the existing picker only resolves unambiguous non-Watch Mobile App battery sensors; manually select if ambiguous. Optional charger controls, watts, Focus/activity/presence and always-on screen settings apply to the legacy generic views, not these exact models. The front rim approximates the marketed finish; rear glass/camera geometry is not shown. See the [Apple model ledger](iphone-models.md) for exact choices.
- **Digital piano** (`custom:appliance-piano-card`): above `threshold` (3 W) the screen lights up, keys are played and notes float up. Between `standby_threshold` (0.3 W) and the threshold: standby.
- **LED string lights** (`custom:appliance-garland-card`): festoon globes under a terrace beam. With a `light` entity (or a plug above 1 W) the scene turns to night and the globes glow in a rainbow loop. A colour picked on the light (other than warm white) without an effect lights them in that colour; `brightness` dims the glow; the current `effect` is shown in a tile. `multicolor: false` always uses the light colour. The power button toggles the light.

`device`: choose the device (or several) and the card finds the entities by itself: `power`, `energy`, `cost` (power strip, piano); `power`, `current`, `voltage`, `energy`, `cost`, `entity` (smart plug); `power`, `energy`, `cost`, `battery_level`, `entity`, `entity_focus`, `entity_activity`, `entity_presence` (phone charger); `power`, `energy`, `cost`, `entity` (garland). Here the main entity can be the switch of that device, since the card is about it. Never filled by itself, because it can switch, open or restart something: `switch`, `outlets`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

```yaml
type: custom:appliance-smart-plug-card
switch: switch.vacuum_plug
power: sensor.vacuum_plug_power
current: sensor.vacuum_plug_current   # optional: current tile (A)
voltage: sensor.vacuum_plug_voltage   # optional: voltage tile (V)
icon: mdi:vacuum
indicators: [led, bolt, ring]
---
type: custom:appliance-power-strip-card
switch: switch.power_strip
power: sensor.power_strip_power
outlets: [switch.strip_1, switch.strip_2, switch.strip_3, switch.strip_4]
---
type: custom:appliance-phone-charger-card
power: sensor.phone_charger_power
battery_level: sensor.phone_battery_level
# model: apple_watch           # iphone (default), ipad or apple_watch
# entity_focus: sensor.iphone_focus
# entity_activity: sensor.iphone_activity
# entity_presence: person.franck
---
type: custom:appliance-piano-card
power: sensor.piano_plug_power
---
type: custom:appliance-garland-card
entity: light.terrace_string_lights
power: sensor.string_lights_power
```


Exact Nothing phone fronts and UK finish choices: [Nothing models](nothing-phone-models.md).

Exact CMF by Nothing phone fronts and UK finishes: [CMF models](cmf-phone-models.md).

[← All cards](../../README.md#the-cards)
