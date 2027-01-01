# Smoke detector

`custom:appliance-smoke-detector-card`: a ceiling smoke detector, with models picked with `model`:

- `cylinder` (default): compact cylinder with a flared base, a square LED test button and a mesh band;
- `round`: the classic flat round detector with vents;
- `plug`: a gas detector plugged into a wall socket (like the **Shelly Gas**), see below;
- `unifi_smoke_co`: the UniFi **Smoke and CO Alarm**, see [below](#unifi-smoke-and-co-alarm).

Set `detector: gas` to use the same detector for natural gas (methane / LPG): the texts become **Gas!** / *Gas detected at {t}* and a gas cloud rises instead of smoke (`model: gas` also works and keeps the cylinder).

On alarm, smoke rises, the red LED flashes, sound waves come out of the detector and the card gets a red outline. Carbon monoxide shows an orange gas cloud and orange waves, with the same red outline. A test presses the button and sends blue waves. A fault or a low battery turns the LED orange and shows a symbol.

`device`: choose the device (or several) and the card finds the entities by itself: `entity_battery`, `entity_temperature`, `entity_smoke`, `entity_co`, `entity_test`, `entity_level`, `entity_operation`, `entity_fault`. Never filled by itself, because it can switch, open or restart something: `entity_test_button`, `entity_silence`, `entity_siren`, `entity_valve`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

| Option | What it does |
|---|---|
| `entity_smoke` | smoke sensor: `binary_sensor` (device class smoke) or a text sensor (`smoke`, `alarm`, `detected`, `fumée`… in every language; `no smoke`, `clear`, `ok` count as no alarm) |
| `model` | `cylinder` (default), `round`, `plug` or `unifi_smoke_co` |
| `indicators` | `unifi_smoke_co`: the other entities of the alarm, each with its mark in the picture |
| `detector` | `smoke` (default) or `gas` |
| `entity_co` | carbon monoxide: `binary_sensor`, or a `sensor` in ppm compared with `co_threshold` (50 ppm) |
| `entity_test` | test mode sensor: the button presses in, blue waves (`on`, `test`, `running`, `pending`) |
| `entity_alarm_state` | alarm level sensor: `mild` → orange **Pre-alarm** (with the ppm of `entity_level`), `heavy` → alarm, `test` → test |
| `entity_operation` | sensor state: `warmup` → blue **Warming up** (readings not valid yet), `fault` → fault |
| `entity_test_button` | **Test** button (`button`, `input_button`, `script`, `switch`), shown when there is no alarm |
| `entity_siren` | siren (`siren`): used by the **Silence alarm** button when `entity_silence` is not set |
| `entity_level` | gas concentration sensor (% LEL, ppm…), shown as a tile (`show_level`) |
| `entity_valve` | gas shut-off valve (`valve`, `switch`, `input_boolean`): **Close valve** / **Open valve** button |
| `confirm_actions` | asks for confirmation (Cancel / OK) before re-opening the gas valve; closing stays immediate (`true` by default; `confirm_actions: false` acts on the first tap) |
| `entity_silence` | **Silence alarm** button (`button`, `switch`, `siren`, `script`, `input_boolean`), shown only during an alarm |
| `entity_fault` | fault or tamper sensor (`binary_sensor`) |
| `entity_battery` | battery in % (low below `battery_low`, 20 %) or a battery `binary_sensor` (on = low) |
| `entity_temperature` | temperature tile (many Zigbee detectors have one); `temperature_unit` to force °C / °F |
| `labels` | overrides any text, the status ones too: `ok`, `alarm`, `alarm_at` (with `{t}`), `co`, `test`, `fault`, `low_battery`, and the tile labels (`since`, `battery`…) |
| `show_offline_time` | how long the detector has been offline, in the warning banner (`true` by default) |
| `show_status`, `show_since`, `show_co`, `show_battery`, `show_temperature`, `show_level`, `show_buttons`, `animations`, `language`, `illustration_size`, `transparent` | |

States, by priority: **Smoke!**, **Carbon monoxide**, **Test**, **Fault**, **Low battery**, **OK**, **Unavailable**.

![Smoke and leak detectors: normal, offline, alarm](../982-detector-offline.gif)

**Offline detector**: when the smoke or CO sensor is `unavailable`, the card gets a dashed orange outline, a solid orange **Unavailable** badge and a banner with a disconnected icon, such as *Offline for 5 days*. If only one of the two is offline, the banner names it. The **Test** button is greyed out when its own entity is unavailable. An active alarm always comes first and keeps its solid, glowing red outline. The normal look comes back on its own with the connection. The duration is counted from the last state change known to Home Assistant, so it starts again after a Home Assistant restart. The detector may still sound its local alarm: only its monitoring is lost. Set the colour with `--appliance-warn-color`.

```yaml
type: custom:appliance-smoke-detector-card
name: Hallway
model: cylinder                                  # or round
entity_smoke: binary_sensor.hallway_smoke
entity_battery: sensor.hallway_smoke_battery     # optional
entity_test_button: button.hallway_smoke_test    # optional
entity_silence: siren.hallway_smoke              # optional
```

Gas detector:

```yaml
type: custom:appliance-smoke-detector-card
detector: gas
name: Gas
entity_smoke: binary_sensor.kitchen_gas
entity_level: sensor.kitchen_gas_level          # optional
entity_valve: valve.gas_shutoff                 # optional
entity_siren: siren.kitchen_gas                 # optional
entity_test_button: button.kitchen_gas_self_check
```

[← All cards](../../README.md#the-cards)

## Shelly Gas (wall plug)

<p align="center"><img src="../1036-shelly-gas.gif" width="380" alt="Shelly Gas: warming up, self-test, pre-alarm at 2100 ppm, alarm at 3400 ppm"></p>

`model: plug` with `detector: gas` draws a gas detector plugged into a wall socket. With the Shelly integration, the card added from the card picker finds the entities of the device on its own: the *Gas* `binary_sensor` and the concentration, alarm level, sensor state and self-test sensors.

```yaml
type: custom:appliance-smoke-detector-card
model: plug
detector: gas
entity_smoke: binary_sensor.shellygas_gas
entity_level: sensor.shellygas_concentration      # ppm
entity_alarm_state: sensor.shellygas_alarm_state  # none / mild (≥ 1800 ppm) / heavy (≥ 3000 ppm) / test
entity_operation: sensor.shellygas_operation      # normal / warmup / fault
entity_test: sensor.shellygas_self_test           # running / pending = test
```

The entity names above are examples: use the ones of your device. A Shelly gas valve can be added with `entity_valve`.

## UniFi Smoke and CO Alarm

All UniFi devices with a drawing: [UniFi](../unifi.md).

`model: unifi_smoke_co`. The [UniFi Protect](https://www.home-assistant.io/integrations/unifiprotect/) integration reports its alarm as an **event**: use it as `entity_smoke`. The card says **Smoke!** or **Carbon monoxide** for five minutes after the event, then goes back to **OK**, because the event does not say when the alarm ends. An event that never fired is not an alarm, nor offline.

These are animated drawings, not photos, in the only colour the products are sold in. The device never changes shape, size or place: only its lights, its moving part and the marks around it change. List the other entities of the device in `indicators`: the card finds out by itself what each one is, a click on a mark opens it, and the marks are larger when there are only a few. Checked against Home Assistant 2026.12.

| Home Assistant | Option | What changes in the picture |
|---|---|---|
| Alarm event: smoke, CO | `entity_smoke` | red flame or pink CO sign in the middle, red waves |
| Maintenance event: self test, battery low, needs cleaning, smoke fault, CO fault, end of life | `indicators` | orange for an hour, then grey: a round arrow with a tick, a battery, a brush, a flame or a CO sign with an exclamation mark, an hourglass; a grey clock if there never was one |
| Battery (%) | `entity_battery` | battery with its level and figure, orange when low |
| Battery low | `indicators` | full green battery, or orange with an exclamation mark |
| Tampering | `indicators` | shield with a tick, or red and broken |
| Status light | `indicators` | light of the device and lamp mark blue, or light out and mark struck out |
| any of them: unavailable | | grey dashed box with a cross; the device itself turns dark when its main entity is unavailable |
| any of them: unknown | | yellow dotted box with a question mark |

```yaml
type: custom:appliance-smoke-detector-card
model: unifi_smoke_co
entity_smoke: event.landing_alarm
entity_battery: sensor.landing_alarm_battery
indicators:
  - event.landing_alarm_maintenance
  - binary_sensor.landing_alarm_tampering
```

The alarm **sound** heard by an All-In-One Sensor (`none`, `smoke`, `co`) also works as `entity_smoke`.

## Ring Alarm Smoke & CO Listener

The listener hears the siren of your existing detectors. It has two alarms, which can be on together, with the states of [ring-mqtt](https://github.com/tsightler/ring-mqtt).

| `model` | Ring product |
|---|---|
| `ring_smoke_co` | Alarm Smoke & CO Listener |

```yaml
type: custom:appliance-smoke-detector-card
model: ring_smoke_co
entity_smoke: binary_sensor.landing_listener_smoke
entity_co: binary_sensor.landing_listener_co
entity_battery: sensor.landing_listener_battery
entity_tamper: binary_sensor.landing_listener_tamper
entity_info: sensor.landing_listener_info
```

| State | On the drawing |
|---|---|
| `entity_smoke` | smoke round the listener, red light ring, glow and sound marks |
| `entity_co` | carbon monoxide molecules, orange light ring, glow and sound marks |
| both | smoke and molecules together |
| `entity_battery` | battery filled to its level: green, orange below 50 %, red and blinking when low, with a bolt while it charges (`batteryStatus` of `entity_info`) |
| `entity_tamper` | closed case in green, open case in red and blinking when the device was opened or removed |
| `entity_info` | *Info* sensor of ring-mqtt: radio waves in green, red and crossed out when the connection is lost |

An entity that is `unknown` shows its sign with a question mark, an `unavailable` one with a red cross, and the device turns grey when its main entity gives nothing. The signs only show for the entities you set. The device never moves or changes size with a state.

## Exact native manufacturer hazard detector fronts

| Model | Verified hardware / actual binary report |
|---|---|
| `shelly_smoke_gen1`, `shelly_plus_smoke` | Original SHSM-01 or Plus Smoke, actual smoke binary |
| `shelly_gas_cng`, `shelly_gas_lpg` | Shelly GAS CNG/LPG (same visible case, different sensor function), actual gas binary; optional reported mild/heavy/test, operation and measured ppm only |
| `fibaro_fgsd_002` | White FGSD-002 smoke binary |
| `fibaro_fgcd_001` | White FGCD-001 carbon_monoxide binary (`entity_co`), optional genuine temperature/fault |
| `simplisafe_sssd3`, `simplisafe_ssco3` | V3 SSSD3 smoke or SSCO3 actual native gas-class CO (`entity_co`) |
| `simplisafe_ca002` | V3 CA002 combined alarm binary, no inference of whether smoke or CO triggered |
| `sensereo_ms1` | White LZ-1956Z MS-1, local Matter SmokeCoAlarm SmokeState binary (not interlinked alarm or test-in-progress) |

Native model artwork is a read-only dashboard visualization, not a physical LED, siren, certified safety assessment or guarantee. Select a correctly typed actual reported binary; an invalid, missing, unknown or unavailable alarm never implies clear. No derived alarms from numeric measurements. Front-on is primary; optional Shelly side view retained. Explicit battery alarms or measured percentages are distinct. No new service calls (test, silence, valve, reset or custom actions); legacy generic and Ring/UniFi behaviour unchanged.

[Model-specific source and integration evidence](../smoke-detector-native-category-sources.md)

![Actual built hazard detector states, mocked HA entities](../smoke-detector-native-category.gif)
