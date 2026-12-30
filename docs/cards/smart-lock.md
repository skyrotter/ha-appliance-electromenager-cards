# Smart lock

`custom:appliance-smart-lock-card`

A motorised smart lock (Nuki, Yale, August, Tedee, Schlage, SwitchBot or any `lock` entity). Three models as a cut-out photo (`model`):

| Model | Look |
|---|---|
| `nuki_3_pro` (default) | Nuki Smart Lock 3.0 Pro: cut-out photo, white body and stainless knob |
| `nuki_pro_5` | Nuki Smart Lock Pro (5th generation): cut-out photo of the stainless and white cylinder |
| `yale_linus` | Yale Linus: cut-out photo of the black lock, with its lever on the top circle and the Yale logo on the bottom one. The LED ring and the waves come from the bottom circle, the turning arrows from the top one |

And twelve models drawn as SVG, seen straight from the front, with `finish` for the colour (the first one is the default):

![Smart locks drawn as SVG](../smart-locks.webp)

| Model | Lock | `finish` | Integration |
|---|---|---|---|
| `yale_linus_l2` | Yale Linus L2 | `black`, `silver` | [Yale](https://www.home-assistant.io/integrations/yale/), [Yale Access Bluetooth](https://www.home-assistant.io/integrations/yalexs_ble/) |
| `yale_conexis` | Yale Conexis L1 and L2, from the outside; `side: inside` or `side: both` shows the other side | `chrome`, `brass`, `nickel`, `black`, `white` | same (the L1 needs its Yale Access module) |
| `yale_keyless_connected` | Yale Keyless Connected | `chrome`, `brass`, `nickel`, `black` | same, with a Yale Access Module in the lock (see below) |
| `august_wifi` | August Wi-Fi Smart Lock (4th generation) | `silver`, `black` | [August](https://www.home-assistant.io/integrations/august/), Yale Access Bluetooth |
| `august_pro` | August Smart Lock Pro (3rd generation) | `silver`, `gray` | same |
| `tedee_go` | Tedee GO | `silver`, `black` | [Tedee](https://www.home-assistant.io/integrations/tedee/) |
| `tedee_pro` | Tedee PRO | `silver`, `black` | same |
| `schlage_encode` | Schlage Encode deadbolt, inside and outside | `nickel`, `black` | [Schlage](https://www.home-assistant.io/integrations/schlage/) |
| `schlage_encode_plus` | Schlage Encode Plus deadbolt, inside and outside | `nickel`, `black` | same |
| `switchbot_lock` | SwitchBot Lock | `black`, `silver` | [SwitchBot Bluetooth](https://www.home-assistant.io/integrations/switchbot/), [SwitchBot Cloud](https://www.home-assistant.io/integrations/switchbot_cloud/) |
| `switchbot_lock_pro` | SwitchBot Lock Pro | `black`, `silver` | same |
| `switchbot_lock_ultra` | SwitchBot Lock Ultra | `black`, `silver` | same |

Animations: the lock stands on a soft halo in the state colour (green locked, orange unlocked, blue unlatched, red jammed). The LED ring takes the same colour and its segments turn while the motor runs, the knob's reflections turn with the key, waves leave the knob when unlatched and the padlock's shackle lifts. A small door icon appears when the door sensor reports the door open. Jammed: the lock shakes and a warning sign blinks. Low battery: a battery pictogram blinks.

On the drawn models the knob, thumb turn or bar itself turns, and the lock's own light follows the maker where it is documented:

![A drawn lock in every state](../smart-locks-states.webp)

| State | Turning part | Light on the lock | Around the lock |
|---|---|---|---|
| `locked` | locked position | SwitchBot green (Lock Ultra: white ring); August and Conexis dim red; Tedee and Schlage off | green halo, closed padlock |
| `unlocked` | a quarter turn on | SwitchBot green (Lock Ultra: white ring); August and Conexis dim green; Tedee off; Schlage blue tick | orange halo, open padlock |
| `locking` | turns to locked; Conexis handle up | Conexis, August and Tedee red; Lock Ultra ring pulses; Schlage and Keyless Connected keys lit | green arrow (Conexis: pointing up) |
| `unlocking` | turns to unlocked | Conexis, August and Tedee green; Lock Ultra ring pulses; Schlage and Keyless Connected keys lit, Schlage blue tick | orange arrow the other way |
| `opening` | turns past unlocked; Conexis handle on its way down | as `unlocking` | blue arrow, waves |
| `open` | past unlocked; Conexis handle down | as `unlocked` | blue halo, waves |
| `jammed` | stuck half way | red, blinking (Schlage: red cross; Keyless Connected: keys blink) | the lock shakes, warning sign |
| `unknown` | half way | off | no halo, grey padlock |
| `unavailable` | half way | off | everything pale and grey |

The Conexis from the outside has no thumb turn: there the handle, the light and the padlock tell the states apart. Yale describes its light only while the lock works (red when locking, green when unlocking); the dim light at rest is a choice of this card. The Linus L2 has no light in the drawing.

Home Assistant's documentation does not name the Keyless Connected. Yale's data sheet says it takes a Yale Access Module, with the Connect Wi-Fi Bridge for remote control. That module brings a lock into the Yale Home app, which the Yale integration uses, so it should work the same way; this has not been tried. Without a module the lock is not connected at all.

Not every lock reports every state: Schlage only reports locked, unlocked and jammed, and `open` / `opening` need a lock that can pull the latch. A low battery turns the light of the SwitchBot and Tedee locks red and lights the battery sign on the Schlage touchscreen. The direction of the quarter turn is the same for all locks here; on a real door it depends on the side the door opens.

Buttons **Lock / Unlock / Unlatch** (`lock.lock`, `lock.unlock`, `lock.open`, or `entity_unlatch` if set). Unlatch asks for a second click within 4 s (`confirm_open: false` to turn this off) and is only shown if the lock supports it. Optional **Lock 'n' Go** buttons. Tiles: battery (%, charging, critical), door sensor, last change.

```yaml
type: custom:appliance-smart-lock-card
model: nuki_pro_5
entity: lock.porte_entree
entity_unlatch: button.porte_entree_unlatch                       # optional
entity_lock_n_go: button.porte_entree_lock_n_go                   # optional
entity_lock_n_go_unlatch: button.porte_entree_lock_n_go_with_unlatch  # optional
entity_battery: sensor.porte_entree_battery
entity_battery_charging: binary_sensor.porte_entree_battery_charging  # optional
entity_battery_critical: binary_sensor.porte_entree_battery_critical  # optional
entity_door: binary_sensor.porte_entree_door                      # optional (door sensor)
```

Yale Conexis with the Yale integration:

```yaml
type: custom:appliance-smart-lock-card
model: yale_conexis
finish: brass
entity: lock.demo_front_door
entity_battery: sensor.demo_front_door_battery
```

August Wi-Fi Smart Lock with its door sensor (DoorSense):

```yaml
type: custom:appliance-smart-lock-card
model: august_wifi
finish: black
entity: lock.demo_side_door
entity_door: binary_sensor.demo_side_door
entity_battery: sensor.demo_side_door_battery
```

Tedee GO:

```yaml
type: custom:appliance-smart-lock-card
model: tedee_go
entity: lock.demo_flat
entity_battery: sensor.demo_flat_battery
entity_battery_charging: binary_sensor.demo_flat_charging
```

Schlage Encode Plus:

```yaml
type: custom:appliance-smart-lock-card
model: schlage_encode_plus
finish: nickel
entity: lock.demo_back_door
entity_battery: sensor.demo_back_door_battery
```

SwitchBot Lock Ultra:

```yaml
type: custom:appliance-smart-lock-card
model: switchbot_lock_ultra
finish: silver
entity: lock.demo_garage_door
entity_door: binary_sensor.demo_garage_door
entity_battery: sensor.demo_garage_door_battery
```

Options: `finish` (drawn models only, see the table), `side` (Yale Conexis only: `outside` by default, `inside` or `both`), `name`, `color` (colour marker: bar on the left edge + dot before the title, to tell several locks apart; `[r,g,b]` or `"#1e88e5"`), `color_locked` / `color_unlocked` / `color_jammed` / `color_locking` / `color_unlocking` / `color_open` (colour of the halo, LED ring and badge for that state, overrides the theme colours; `[r,g,b]` or `"#0fa050"`), `labels`, `illustration_size`, `transparent`, `battery_low` (20 %), `confirm_open`, `tap_action` / `hold_action`, `language`, `show_status`, `show_buttons`, `show_battery`, `show_door`, `show_since`, `animations`.

[← All cards](../../README.md#the-cards)
