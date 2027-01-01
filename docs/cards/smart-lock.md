# Smart lock

`custom:appliance-smart-lock-card`

A motorised smart lock (Nuki, Yale, August, Tedee, Schlage, SwitchBot, Salto, Aqara, eufy or any `lock` entity). Three models as a cut-out photo (`model`):

| Model | Look |
|---|---|
| `nuki_3_pro` (default) | Nuki Smart Lock 3.0 Pro: cut-out photo, white body and stainless knob |
| `nuki_pro_5` | Nuki Smart Lock Pro (5th generation): cut-out photo of the stainless and white cylinder |
| `yale_linus` | Yale Linus: cut-out photo of the black lock, with its lever on the top circle and the Yale logo on the bottom one. The LED ring and the waves come from the bottom circle, the turning arrows from the top one |

And 29 models drawn as SVG, seen straight from the front, with `finish` for the colour (the first one is the default):

![Smart locks drawn as SVG](../smart-locks.webp)

![Salto, Aqara and eufy smart locks drawn as SVG](../smart-locks-more.webp)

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
| `salto_xs4_original` | Salto XS4 Original+ | `steel`, `brass`, `bronze`, `black` | Salto KS (HACS: [ha-salto-ks](https://github.com/medivb/ha-salto-ks) or [Salto2Ha](https://github.com/Prosono/Salto2Ha)) |
| `salto_xs4_one` | Salto XS4 One | `steel`, `brass`, `bronze`, `black` | same |
| `aqara_u50` | Aqara Smart Lock U50 | `black` | [HomeKit Device](https://www.home-assistant.io/integrations/homekit_controller/) |
| `aqara_u100` | Aqara Smart Lock U100; `side`: `outside`, `inside` | `silver` | same |
| `aqara_u200` | Aqara Smart Lock U200 with its keypad; `side`: `both`, `outside` (keypad), `inside` (lock) | `silver`, `black` | [Matter](https://www.home-assistant.io/integrations/matter/) (over Thread) |
| `aqara_u200_lite` | Aqara Smart Lock U200 Lite | `white` | same |
| `aqara_u300` | Aqara Smart Lock U300 | `black` | same |
| `aqara_u400` | Aqara Smart Lock U400 | `black` | same |
| `eufy_c210` | eufy C210; `side`: `outside`, `inside`, `both` | `black` | eufy (HACS: [eufy_security](https://github.com/fuatakgun/eufy_security) or [eufy Security in Home Assistant](https://github.com/alaraun/homeassistant-eufy-home-security)) |
| `eufy_c220` | eufy C220; `side` as the C210 | `black`, `nickel` | same |
| `eufy_c30` | eufy C30; `side` as the C210 | `black` | same |
| `eufy_c33` | eufy C33, with its lever | `black`, `nickel` | same |
| `eufy_touch` | eufy Smart Lock Touch, Touch & Wi-Fi, S230 and S231 (they look the same); `side` as the C210 | `black` | same (the Touch without Wi-Fi needs eufy's Wi-Fi bridge) |
| `eufy_s330` | eufy Video Smart Lock S330; `side` as the C210 | `black` | same |
| `eufy_familock` | eufy FamiLock S3 and E34, from the outside | `black` | same (E34: basic functions only) |
| `eufy_e110` | eufy Retrofit Smart Lock E110 with its keypad; `side`: `both`, `outside` (keypad), `inside` (lock) | `black` | same |
| `eufy_e130` | eufy Retrofit Smart Lock E130 with its keypad; `side` as the E110 | `silver` | same (listed as untested) |

The first `side` in the list is the default.

Animations: the lock stands on a soft halo in the state colour (green locked, orange unlocked, blue unlatched, red jammed). The LED ring takes the same colour and its segments turn while the motor runs, the knob's reflections turn with the key, waves leave the knob when unlatched and the padlock's shackle lifts. A small door icon appears when the door sensor reports the door open. Jammed: the lock shakes and a warning sign blinks. Low battery: a battery pictogram blinks.

On the drawn models the knob, thumb turn or bar itself turns, and the lock's own light follows the maker where it is documented:

![A drawn lock in every state](../smart-locks-states.webp)

| State | Turning part | Light on the lock | Around the lock |
|---|---|---|---|
| `locked` | locked position | SwitchBot green (Lock Ultra: white ring); August, Conexis, Salto, Aqara and eufy dim red; Tedee and Schlage off | green halo, closed padlock |
| `unlocked` | a quarter turn on | SwitchBot green (Lock Ultra: white ring); August, Conexis, Salto, Aqara and eufy dim green; Tedee off; Schlage blue tick | orange halo, open padlock |
| `locking` | turns to locked; Conexis handle up | Conexis, August, Tedee, Salto, Aqara and eufy red; Lock Ultra ring pulses; keys of the Schlage, Keyless Connected, Aqara and eufy keypads lit | green arrow (Conexis: pointing up) |
| `unlocking` | turns to unlocked | Conexis, August, Tedee, Salto, Aqara and eufy green; Lock Ultra ring pulses; keys of the Schlage, Keyless Connected, Aqara and eufy keypads lit, Schlage blue tick | orange arrow the other way |
| `opening` | turns past unlocked; Conexis, Salto, U300 and C33 lever on its way down | as `unlocking` | blue arrow, waves |
| `open` | past unlocked; Conexis, Salto, U300 and C33 lever down | as `unlocked` | blue halo, waves |
| `jammed` | stuck half way | red, blinking (Schlage: red cross; keys of the Keyless Connected, Aqara and eufy keypads blink) | the lock shakes, warning sign |
| `unknown` | half way | off | no halo, grey padlock |
| `unavailable` | half way | off | everything pale and grey |

The Conexis from the outside has no thumb turn: there the handle, the light and the padlock tell the states apart. Yale describes its light only while the lock works (red when locking, green when unlocking); the dim light at rest is a choice of this card. The Linus L2 has no light in the drawing.

Home Assistant's documentation does not name the Keyless Connected. Yale's data sheet says it takes a Yale Access Module, with the Connect Wi-Fi Bridge for remote control. That module brings a lock into the Yale Home app, which the Yale integration uses, so it should work the same way; this has not been tried. Without a module the lock is not connected at all.

Salto, Aqara and eufy, what is documented and what is a choice of this card:

- **Salto**: the XS4 Original+ sheet shows green for access and for the start of office mode, red for its end and for a low battery. The card uses the same green and red for unlocking and locking, also on the XS4 One. The dim light at rest is a choice of this card. The lever only opens the door, so it does not move for locking.
- **Aqara and eufy**: the green and red of the lights, the light on the padlock key (U50, U100), beside the fingerprint reader (U400) or around it (U300, C33), on the shield key (C30) and around the bell button (S330, FamiLock) are choices of this card, as are the lit keys. The lever of the U300 and C33 only moves for `opening` and `open`, a little less than on the door.
- A keypad seen alone has no turning part and no arrow. There the light, the keys and the padlock tell the states apart. Seen from the inside the U100, C210, C220, C30, Touch and S330 have a turn but no light.

What they report: the Salto KS integrations locked and unlocked, plus locking and unlocking after a command. `eufy_security` only locked and unlocked; eufy Security in Home Assistant also locking, unlocking and jammed. Matter locked, unlocked and open, and locking, unlocking and opening after a command, never jammed. HomeKit Device locked, unlocked, locking, unlocking and jammed. Salto Homelok reports no lock state, so it cannot feed this card. None of these locks has been tried with this card on real hardware.

Not every lock reports every state: Schlage only reports locked, unlocked and jammed, and `open` / `opening` need a lock that can pull the latch. A low battery turns the light of the SwitchBot and Tedee locks red and lights the battery sign on the Schlage touchscreen. The direction of the quarter turn is the same for all locks here; on a real door it depends on the side the door opens.

Buttons **Lock / Unlock / Unlatch** (`lock.lock`, `lock.unlock`, `lock.open`, or `entity_unlatch` if set). Unlatch asks for a second click within 4 s (`confirm_open: false` to turn this off) and is only shown if the lock supports it. Optional **Lock 'n' Go** buttons. Tiles: battery (%, charging, critical), door sensor, last change.

`device`: choose the device (or several) and the card finds the entities by itself: `entity_battery`, `entity`, `entity_battery_charging`, `entity_battery_critical`, `entity_door`. Here the main entity can be the lock of that device, since the card is about it. Never filled by itself, because it can switch, open or restart something: `entity_unlatch`, `entity_lock_n_go`, `entity_lock_n_go_unlatch`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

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

Aqara Smart Lock U200, only the lock on the inside:

```yaml
type: custom:appliance-smart-lock-card
model: aqara_u200
side: inside
finish: silver
entity: lock.demo_hall_door
entity_battery: sensor.demo_hall_door_battery
```

eufy C220:

```yaml
type: custom:appliance-smart-lock-card
model: eufy_c220
finish: nickel
entity: lock.demo_house_door
entity_battery: sensor.demo_house_door_battery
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

Options: `finish` (drawn models only, see the table), `side` (`outside`, `inside` or `both`, for the models that name it in the table; Yale Conexis: `outside` by default), `name`, `color` (colour marker: bar on the left edge + dot before the title, to tell several locks apart; `[r,g,b]` or `"#1e88e5"`), `color_locked` / `color_unlocked` / `color_jammed` / `color_locking` / `color_unlocking` / `color_open` (colour of the halo, LED ring and badge for that state, overrides the theme colours; `[r,g,b]` or `"#0fa050"`), `labels`, `illustration_size`, `transparent`, `battery_low` (20 %), `confirm_open`, `tap_action` / `hold_action`, `language`, `show_status`, `show_buttons`, `show_battery`, `show_door`, `show_since`, `animations`.

[← All cards](../../README.md#the-cards)

### Shelly LOQED Touch and Pure

Two exact models, four verified physical finishes. `loqed_touch` (original Touch, not Touch 2S) has `finish: silver|black` and default `side: inside` with optional `side: outside`. The exterior artwork is a static unlit display; we do not infer PIN, touch activity or display screen content. `loqed_pure` uses the compact inside module with `finish: silver|black`, no assumed accessory display or lever. Both use a normal straight-on front. Official original Touch [silver](https://www.shelly.com/products/loqed-touch-smart-lock-silver) / [black](https://www.shelly.com/products/loqed-touch-smart-lock-black) dimensions 284 × 60 mm; Pure [silver](https://www.shelly.com/products/loqed-pure-silver) / [black](https://www.shelly.com/products/loqed-pure-black) dimensions 165 × 63 mm ([OEM specifications](https://support.loqed.com/en/articles/14484658-loqed-pure-compatibility-and-installation-instructions)). Touch SKU 8719326820101 silver / 8719326820194 black; Pure 3800238074227 silver / 3800238074210 black. Only actual reported status changes animate the abstract surrounding feedback and status badges; no fake motor angle, door or hardware LED. Use the [LOQED HA integration](https://www.home-assistant.io/integrations/loqed/), [OEM setup](https://support.loqed.com/en/articles/6144029-home-assistant-and-loqed-integration), actual exposed `lock.*`, and optional measured battery sensor. Pinned HA [lock](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/loqed/lock.py) and [sensor](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/loqed/sensor.py) source confirm locking/unlocking, motor stall, locked, unknown and lock/unlock/latch open (feature bit). User-triggered explicit latch confirmation defaults to two-click, unchanged from generic card. No inferred latch command if unsupported; no native lock-and-go, automatic unlock, PIN, provisioning or remote access. Controls are disabled for unknown, unavailable, jammed and in-motion states. Door open remains independently mapped only from an actual binary door sensor, not bolt state.

Touch 2S silver and black (3800238073909, 3800238073916) are **held**: OEM physical pictures exist, but the exact HA bridge/model/firmware integration compatibility has not been verified; no alias. No live lock tests or physical measurements. Source-only candidate pending real browser/normal and narrow layout/reduced-motion/GIF + full baseline before release.
