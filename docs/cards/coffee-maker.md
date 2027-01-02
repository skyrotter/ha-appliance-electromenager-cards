# Coffee maker

<p align="center"><img src="../coffee-maker.gif" width="520" alt="Coffee maker card"></p>

Illustrations chosen with `style`: `filtre` (drip coffee maker with glass carafe, default), `dosette` (pod machine: Senseo, Nespresso, Dolce Gusto…), `expresso` (bean-to-cup espresso machine) or `e61` (portafilter machine with an E61 group, see below).

- **Brewing** (power above `threshold`, 300 W by default): coffee drips or flows, the carafe or cup fills up, the water tank empties, steam rises, the buttons blink and the display shows `BREW` (`CAFE` in French).
- **Keeping warm** (drip only, between `warm_threshold` — 5 W by default — and `threshold`): the hot plate glows and the full carafe steams.
- **Ready** (pods / espresso, same power range): green LEDs, display `READY`.
- Designed for a smart plug (power + energy). If your keep-warm plate draws more than 300 W, raise `threshold`.

`device`: choose the device (or several) and the card finds the entities by itself: `power`, `energy`, `cost`. Never filled by itself, because it can switch, open or restart something: `switch`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

```yaml
type: custom:appliance-coffee-maker-card
style: dosette                 # filtre | dosette | expresso | e61 | latte | eletta_explore
entity: switch.coffee_plug
power: sensor.coffee_power
energy: sensor.coffee_energy_today
```

## E61 portafilter espresso machine

`style: e61` draws a stainless-steel espresso machine with an E61 group head, portafilter, steam wand, pressure gauge and drip tray (Isomac, Profitec, Rocket, Lelit, Bezzera…). It follows the same power thresholds as the other styles: the red lamps light up when the machine heats or brews, the gauge rises while brewing, two coffee streams fall under the group into the cup, which fills, then steam rises. A plug with power monitoring is enough.

```yaml
type: custom:appliance-coffee-maker-card
style: e61
entity: switch.espresso_plug
power: sensor.espresso_power
```

## Philips 5400 LatteGo (photo)

`style: latte` shows the Philips EP544X (5400 series, LatteGo) as a cut-out photo: the screen lights up, a coffee stream falls into the cup, which fills while brewing (power above `threshold`), then steam.

## De'Longhi Eletta Explore (photo)

`style: eletta_explore` shows the De'Longhi Eletta Explore (titanium, ECAM450.86.T) as a cut-out photo.

<p align="center"><img src="../1136-eletta-explore.gif" width="420" alt="De'Longhi Eletta Explore: the glass fills with coffee and milk foam"></p>

- **Brewing** (power above `threshold`, 300 W by default): the screen lights up, coffee and milk flow, the glass fills up to the foam, steam rises.
- **Ready** (above `warm_threshold`, 5 W by default): the screen stays on, the glass is empty.
- **Idle or off**: the screen and the drink buttons are dark.

```yaml
type: custom:appliance-coffee-maker-card
style: eletta_explore
entity: switch.coffee_plug
power: sensor.coffee_power
```

## De'Longhi connected native status (hand-drawn fronts)

<p align="center"><img src="../delonghi-native.gif" width="329" alt="Actual card rendering with reported BLE dispensing, an external HA progress cue and no simulated drink flow"></p>

Unlike the existing power-based styles, these options show only the operational states reported by the named integration. The external status indicator is green for reported ready, teal and moving for reported activity, amber for a known warning and neutral for standby or unavailable. It is **not** the machine display, an inferred drink type, coffee flow, water level or heating. Reduced motion and `animations: false` keep it still.

| Style | Physical reference / finish | Status source |
|---|---|---|
| `delonghi_ecam370_85_sb` | [Dinamica Plus ECAM370.85.SB, silver/black](https://www.delonghi.com/en/p/dinamica-plus-ecam370.85.sb-dinamica-plus-automatic-coffee-maker/ECAM370.85.SB.html) | BLE |
| `delonghi_ecam370_95_s` | [Dinamica Plus ECAM370.95.S, silver](https://www.delonghi.com/en/p/dinamica-plus-ecam370.95.s-dinamica-plus-automatic-coffee-maker/ECAM370.95.S.html) | BLE family |
| `delonghi_ecam370_95_t` | [Dinamica Plus ECAM370.95.T, titanium](https://www.delonghi.com/en/p/dinamica-plus-ecam370.95.t-dinamica-plus-automatic-coffee-machine/ECAM370.95.T.html) | BLE family |
| `delonghi_ecam510_55_m` | [PrimaDonna S Evo ECAM510.55.M, metal](https://www.delonghi.com/en/p/automatic-coffee-makers-ecam510.55.m-primadonna-s-evo-automatic-coffee-maker/ECAM510.55.M.html) | BLE |
| `delonghi_ecam550_55_sb` | [PrimaDonna Class ECAM550.55.SB, silver/black](https://www.delonghi.com/en-gb/s/ECAM550.55.SB) | BLE family |
| `delonghi_ecam550_55_w` | [PrimaDonna Class ECAM550.55.W, white](https://www.delonghi.com/en-us/s/ECAM550.55.W) | BLE |
| `delonghi_ecam650_55_ms_ex1` | [PrimaDonna Elite ECAM650.55.MS EX:1, metal](https://www.delonghi.com/hr-hr/p/primadonna-elite-ecam650.55.ms-ex1-primadonna-elite-automatic-coffee-maker/ECAM650.55.MS%2BEX%253A1.html?pid=0132217030) | BLE |
| `delonghi_ecam650_85_ms` | [PrimaDonna Elite Experience ECAM650.85.MS, metal](https://www.delonghi.com/en/p/primadonna-elite-ecam650.85.ms-primadonna-elite-experience-automatic-coffee-maker/ECAM650.85.MS.html?pid=0132219009) | BLE |
| `delonghi_epam960_75_glm` | [Maestosa EPAM960.75.GLM, metal/black glass](https://www.delonghi.com/en-gb/p/maestosa-maestosa-automatic-coffee-maker-epam960.75.glm/EPAM960.75.GLM.html) | BLE |
| `delonghi_ecam610_74_mb` | [PrimaDonna Soul ECAM610.74.MB, metal/black](https://www.delonghi.com/en/p/primadonna-soul-ecam610.74.mb-primadonna-soul-automatic-coffee-maker/ECAM610.74.MB.html) | Wi-Fi family |
| `delonghi_ecam610_75_mb` | [PrimaDonna Soul ECAM610.75.MB, metal/black](https://www.delonghi.com/en-gb/p/primadonna-soul-primadonna-soul-fully-automatic-coffee-machine-ecam610.75.mb/ECAM610.75.MB.html) | Wi-Fi family (same front) |
| `delonghi_ecam450_86_t` | [Eletta Explore ECAM450.86.T, titanium](https://www.delonghi.com/en/p/eletta-explore-eletta-explore-automatic-coffee-maker-ecam450.86.t/ECAM450.86.T.html) | Wi-Fi family |

The community [BLE integration](https://github.com/Arbuzov/home_assistant_delonghi_primadonna/tree/f4eeaf1a65ad3f89846fe5e4036f18f6076c4989) publishes Device Status, Device Tracker, Dispensing (with percentage), Descaling and Filter. Its compatibility list includes model families as well as exact variants: manually selecting a visually matching finish is not proof that every regional SKU has been tested. Enable its Device Tracker if disabled; the card requires its explicit `home` state because the integration can retain status values after disconnect. The tracker is connectivity, never physical power.

```yaml
type: custom:appliance-coffee-maker-card
style: delonghi_ecam370_85_sb
entity: sensor.coffee_device_status
dl_connection: device_tracker.coffee_machine
dl_dispensing: binary_sensor.coffee_dispensing
dl_descale: binary_sensor.coffee_descaling
dl_filter: binary_sensor.coffee_filter
dl_counter: sensor.coffee_total_beverages
```

The community [Wi-Fi Coffee Link integration](https://github.com/actabi/delonghi_coffeelink/tree/5930074c3a69afb6923c4cab279b578a95b52208) publishes Machine Status (decoded monitor packet) and Connection Status for supported ECAM45x and ECAM610/612/613 family machines. Map its status and connection sensor explicitly. Unrecognised, offline, stale or undecodable monitor data is unavailable. The Wi-Fi monitor's raw progress is not presented as a beverage percentage; the monitor's `ready` code alone cannot prove coffee dispensing. Model-specific counters may be mapped manually; no inferred counters or cloud replay.

```yaml
type: custom:appliance-coffee-maker-card
style: delonghi_ecam610_75_mb
entity: sensor.coffee_machine_status
dl_connection: sensor.coffee_connection_status
dl_counter: sensor.coffee_total_beverages
```

All optional telemetry must be real entities for the same appliance. No native style exposes a default smart-plug toggle, brew, heat, teach, replay or other machine action. The previous `eletta_explore` photo style remains unchanged. ECAM612/613 and other ECAM45x finishes are held until exact OEM appearance is verified; BLE/Wi-Fi models not listed by the integrations are not assumed compatible. Source-based and browser-fixture validation only; physical device testing is not claimed.
## Sage Oracle Dual Boiler (SES995 / BES995)

Choose either of the two UK [Oracle Dual Boiler](https://www.sageappliances.com/en-gb/product/bes995) finishes: `sage_oracle_dual_boiler_bss` (SES995BSS4GUK1, Brushed Stainless Steel) or `sage_oracle_dual_boiler_btr` (SES995BTR4GUK1, Black Truffle). Both use an original front illustration of the same manufacturer-confirmed machine geometry. The [community Sage Coffee integration](https://github.com/simonjgreen/sageha) supports the Oracle Dual Boiler BES995 (Sage UK SES995). No hardware testing was performed for this card.

**Read-only native telemetry mode.** The `entity` must be the integration's State sensor, not a power switch. Only reported `asleep`, `warming`, `ready` and `offline` produce those respective state appearances. Unknown, missing, unrecognized or unavailable states remain neutral/unavailable. The amber line below the portrait moves during reported warming; ready is still green; asleep and offline are still. This line is a card-level status marker, not a physical lamp or the machine's screen. The integration does not reliably report extraction, grinding, steaming or shot progress, so no simulated coffee flow, cup filling, steam, estimated progress or power-based state inference is used. No remote wake, heater, power or extra-control commands are exposed in this mode.

Manually select the actual corresponding entities on the machine. Optional mapped readouts show two dashes if missing, malformed or unavailable; boiler units must be °C or °F. The water fault diagnostic can remain visible during an outage, reflecting the latest cloud-reported indication; it does not prove current water level or a successful refill. Other state-dependent readouts are suppressed while the machine state is unavailable.

| Option | Actual HA entity |
|---|---|
| `entity` | State sensor (`machine_state`) |
| `sage_brew_temperature` | Brew Temperature (`brew_temperature`) |
| `sage_brew_target` | Brew Target Temperature (`brew_target` sensor, read-only) |
| `sage_steam_temperature` | Steam Temperature (`steam_temperature`) |
| `sage_steam_target` | Steam Target Temperature (`steam_target` sensor, read-only) |
| `sage_grind_size` | Grind Size (`grind_size`, current setting rather than grinding activity) |
| `sage_water_fault` | Water fault reported binary sensor |
| `layout`, `illustration_size`, `show_tiles`, `show_state`, `animations`, `labels`, `language`, `transparent`, `tile_background`, `tile_order`, `tile_sort` | Standard display options; reduced-motion preference stops the motion. |

The generic editor's other coffee options remain available for its existing styles, but smart plug, power thresholds, automatic device discovery, actions and extra controls do not apply to this Sage mode.

```yaml
type: custom:appliance-coffee-maker-card
style: sage_oracle_dual_boiler_bss
entity: sensor.oracle_dual_boiler_state
sage_brew_temperature: sensor.oracle_dual_boiler_brew_temperature
sage_brew_target: sensor.oracle_dual_boiler_brew_target_temperature
sage_steam_temperature: sensor.oracle_dual_boiler_steam_temperature
sage_steam_target: sensor.oracle_dual_boiler_steam_target_temperature
sage_grind_size: sensor.oracle_dual_boiler_grind_size
sage_water_fault: binary_sensor.oracle_dual_boiler_water_fault_reported
```

The above entity IDs are examples. The [SageHA support notes](https://github.com/simonjgreen/sageha#oracle-jet-bes985) exclude Oracle Jet BES985/SES985. App pairing and grind settings do not establish readiness or extraction, and [proposed read-only support](https://github.com/simonjgreen/sageha/pull/65) is not an installed state entity. Both verified UK SES995 finishes are already listed above. No additional Sage style has been inferred from the app. Currently, other Sage coffee machines are not represented as native connected models.

<p align="center"><img src="../sage-oracle-dual-boiler.gif" width="450" alt="Sage Oracle Dual Boiler front in its two UK finishes, with simulated HA warming, ready, asleep and unavailable states."></p>

## Samsung MS23F301TAK microwave (photo)

On the microwave card, `model: samsung_ms23f301tak` shows the Samsung MS23F301TAK as a cut-out photo: lit window, turning plate, steam, clock / countdown on the display.


## La Marzocco (native Home Assistant integration)

<p align="center"><img src="../lamarzocco-home-espresso.gif" width="329" alt="Actual Linea Mini R card showing reported state transitions"></p>

Select the exact front and production finish using the style dropdown. The five
supported physical profiles are also listed by the [native HA La Marzocco
integration](https://www.home-assistant.io/integrations/lamarzocco/):

| Machine | Style prefix | Finishes (suffixes) |
| --- | --- | --- |
| [Linea Mini, original](https://www.lamarzocco.com/mktcenter/machine/linea-mini/) | `lm_mini_` | steel, black, white, red, light_blue, yellow |
| [Linea Mini R](https://www.lamarzocco.com/uk/en/home-products/espresso-machines/linea-mini-r/) | `lm_mini_r_` | steel, black, white, red, light_blue, yellow, creme, blue, brushed |
| [Linea Micra](https://www.lamarzocco.com/uk/en/home-products/espresso-machines/linea-micra/) | `lm_micra_` | steel, black, white, red, light_blue, yellow, grey, creme, blue, brushed |
| [GS3 AV](https://www.lamarzocco.com/uk/en/home-products/espresso-machines/gs3/) | `lm_gs3_av_` | steel |
| GS3 MP | `lm_gs3_mp_` | steel |

`blue`, `creme` and `brushed` are the manufacturer's [2026 colourways](https://www.lamarzocco.com/it/en/introducing-creme-blue-brushed-steel/).
Older discontinued production finishes remain selectable; custom or limited
edition front artwork is not implied. Colour renderings approximate the OEM
references, not calibrated paint samples.

```yaml
type: custom:appliance-coffee-maker-card
style: lm_mini_r_blue
entity: switch.linea_mini_main          # Native Main switch, read only
lm_brew: binary_sensor.linea_brewing   # Brewing active
lm_tank: binary_sensor.linea_water_tank_empty
lm_steam: switch.linea_steam_boiler    # Enabled, not actual steaming
lm_backflush: binary_sensor.linea_backflush_enabled # Armed, not cleaning
```

Use your actual entity IDs. These styles use explicit mappings, no physical
power/pressure/flow/LED inference and no heater controls. An off or
unavailable Main supersedes old auxiliary states; tank-empty takes priority
over a conflicting brewing signal. Unknown or unmapped brewing never starts
the brewing animation, even when measured watts are high. The cyan ring
represents the binary brewing report and is not a physical machine lamp;
amber tank, blue steam-enabled, and purple backflush-enabled badges represent
only their associated reports. General gauge detail is illustrative, not
measured pressure. No coffee-ready or steam temperature is inferred from target
numbers, timers, switch state, or electrical power. The integration's optional
cloud/Bluetooth connection sensors do not independently establish machine power.

The generic switch and service action controls are disabled for these styles;
the native Main/steam switches remain accessible via Home Assistant itself.
No appliance has been physically operated in development; card behaviour is
tested using simulated native HA entity states.

## Melitta Barista Smart (Bluetooth)

The [Melitta Barista HA integration](https://github.com/dzerik/melitta-barista-ha/blob/775ada2e9889f79a94992f71cb811e9d50c4df90/README.md#supported-brands-and-models) supports Barista T Smart (type 258) and Barista TS Smart (type 259). Select your physical finish manually. The machine type identifies the family and does not identify the colour. These are the manufacturer article numbers used for the front illustrations.

| Style | Machine and finish | Melitta reference |
|---|---|---|
| `melitta_barista_t_smart_black` | T Smart Black | [6761412 UK](https://www.melitta.co.uk/bean-to-cup-machines/barista-t-smart-/black) |
| `melitta_barista_t_smart_silver` | T Smart Silver | [6761413 DE](https://www.melitta.de/kaffeevollautomaten/barista-t-smart-/silber) |
| `melitta_barista_ts_smart_black` | TS Smart Black | [6761415 DE](https://www.melitta.de/kaffeevollautomaten/barista-ts-smart-/schwarz) and [6764549 UK](https://www.melitta.co.uk/bean-to-cup-machines/barista-ts-smart-/black) |
| `melitta_barista_ts_smart_silver` | TS Smart Silver | [6761416 DE](https://www.melitta.de/kaffeevollautomaten/barista-ts-smart-/silber) |
| `melitta_barista_ts_smart_stainless_steel` | TS Smart Stainless steel | [6761417 DE](https://www.melitta.de/kaffeevollautomaten/barista-ts-smart-/edelstahl) |

```yaml
type: custom:appliance-coffee-maker-card
style: melitta_barista_ts_smart_silver
entity: sensor.barista_ts_smart_state
```

Replace the example ID with the integration's **State** sensor. The [sensor implementation](https://github.com/dzerik/melitta-barista-ha/blob/775ada2e9889f79a94992f71cb811e9d50c4df90/custom_components/melitta_barista/sensor.py#L266-L301) reports a process label and requires a connected machine and a status sample. The card shows the original reported process name. The line beneath the illustration moves for Brewing, Cleaning, Descaling, Easy Clean, Intensive Clean and Evaporating. Ready, Off, Busy and the three filter messages stay still. Unrecognized or missing states and connection loss show unavailable. Reduced motion or `animations: false` stops the line.

The card ignores power, switches, extra controls and configured appliance actions in these styles. The drawing opens entity information only. Neither the drink, volume, temperature, progress nor a heater state can be deduced from the line. No cup, milk level, screen reading or flow is simulated. Support here covers Smart models only. Nivona devices use separate experimental profiles in the integration.

![Five Melitta fronts in the built card with simulated Brewing, Ready, Cleaning and unavailable reports](../melitta-barista-smart.gif)

No physical appliances were tested for these illustrations.

## JURA Connect Wi-Fi (read-only)

<p align="center"><img src="../jura-connect-coffee.gif" width="760" alt="Three JURA coffee machine fronts; reported heating status has a separate rotating ring"></p>

The following exact UK model/finish selections use independently drawn fronts and the
[community JURA Connect integration](https://github.com/makefu/jura-connect-hass)
rather than a power-to-brewing estimate. The integration lists the S8 EB (EF1091),
GIGA 6 (EF566) and GIGA 10 EA (EF1065) as tested on real hardware; the card uses
manual entity mapping and has not been tested against a live machine.

| Style | UK model and finish | Width × height | Manufacturer |
|---|---|---|---|
| `jura_s8_eb_piano_black` | S8 EB, Piano Black, 15482 | 28 × 34.8 cm | [Product](https://uk.jura.com/en/homeproducts/factory-service-machines/s8-piano-black-eb-s1-15482) |
| `jura_giga6_ea_aluminium` | GIGA 6 EA, Aluminium, 15394 | 32 × 41.5 cm | [Product](https://uk.jura.com/en/homeproducts/automatic-coffee-machines/giga-6-aluminium-ea-15394) |
| `jura_giga10_ea_diamond_black` | GIGA 10 EA, Diamond Black, 15478 | 32 × 41.5 cm | [Product](https://uk.jura.com/en/homeproducts/automatic-coffee-machines/giga-10-diamond-black-ea-15478) |
| `jura_z10_inta_aluminium_white` | Z10 INTA, Aluminium White, 15360 | 32 × 36.3 cm | [JURA UK](https://uk.jura.com/en/homeproducts/automatic-coffee-machines/z10-aluminium-white-inta-15360) |
| `jura_z10_inta_diamond_black` | Z10 INTA, Diamond Black, 15423 (factory service listing 15423_S1) | 32 × 36.3 cm | [JURA UK](https://uk.jura.com/en/homeproducts/factory-service-machines/z10diamond-black-inta-15423-s1) |

![Z10 INTA in Aluminium White and Diamond Black, showing simulated HA status changes](../jura-z10-inta.gif)

For a Z10 with Wi-Fi Connect, select the finish manually and map the integration's [Status sensor](https://github.com/makefu/jura-connect-hass/blob/1ded1654cb93fc985f2d232453c0fa013c472802/custom_components/jura/sensor.py) and [Connectivity binary sensor](https://github.com/makefu/jura-connect-hass/blob/1ded1654cb93fc985f2d232453c0fa013c472802/custom_components/jura/binary_sensor.py). The [integration's tested machines](https://github.com/makefu/jura-connect-hass/blob/1ded1654cb93fc985f2d232453c0fa013c472802/README.md#tested-machines) include a Z10 with a Wi-Fi dongle. The report does not identify its finish or EF code. The two UK listings establish the appearance only. Confirm that your particular machine reports these entities before choosing this style.

The faceted tank, display and outlet stay static. The separate ring below the tray follows reported cycles. A failed poll or lost connection clears the active state. The GIF uses simulated entity changes in the built card.


```yaml
type: custom:appliance-coffee-maker-card
style: jura_giga10_ea_diamond_black
entity: sensor.jura_status
online: binary_sensor.jura_connectivity
```

Choose your actual integration Status sensor and Connectivity binary sensor.
The status is shown only while connectivity reports `on` and the status sensor
has not explicitly reported poll failure. Statuses such as `heating_up`,
`coffee_rinsing`, `system_filling` and `system_emptying` animate the separate
status ring beneath the machine. Ready, finished, maintenance/attention,
error, idle and unavailable have stationary indicators. The text uses the
reported status. The status ring is a card indicator, not a physical JURA lamp.

The [status and progress implementation](https://github.com/makefu/jura-connect-hass/blob/c960de0bab1806f17fc8b2bb909cbf6ab403e791/custom_components/jura/sensor.py)
does not prove current normal coffee dispensing: command-in-progress attributes,
the last brew progress frame, counters, power and alerts are not interpreted as
dispensing. No invented coffee stream, cup fill, temperature, bean/water level,
or display state. No switch, remote start, heating or brew commands; the
illustration only opens the selected entity information. This is not a claim
of support for other firmware, other Z10 generations, simulator-only
profiles, or the separate [JURA BLE integration](https://github.com/AlexxIT/Jura).

[← All cards](../../README.md#the-cards)

See [Bosch exact connected models](bosch-uk-coffee.md).

See [NEFF exact connected models](neff-coffee.md).

See [Siemens UK built-in models](siemens-coffee.md) and [Siemens EQ700 Classic and Integral models](siemens-eq700.md). See [EQ900 UK and German models](siemens-eq900.md) for the new freestanding range.

See [Miele exact connected models](miele-coffee.md).

See [Gaggenau exact connected coffee models](gaggenau-coffee.md).

## Consolidated native coffee-maker category

<p align="center"><img src="../coffee-maker-verified-category.gif" width="720" alt="Actual card renderer with nine verified connected coffee brands and distinct explicitly reported activity cues"></p>

The existing six coffee styles and aliases remain available, including Philips LatteGo and the original Eletta Explore photograph. The consolidated addition has **97 new style options and 103 exact front/finish selections** (NEFF Flex has four genuine trim choices on each of two models). Source-backed ranges: Bosch 2, NEFF 4 models/10 trim selections, Siemens 16, Miele 19 model/finish options, Sage 2, La Marzocco 27, JURA 5, Melitta 5, De’Longhi 12, Gaggenau 5. Scope is bounded by exact manufacturer and integration evidence, not a statement that every current global variant is supported. The De’Longhi BLE and Wi-Fi status profiles remain separate, Miele source status enums are not Home Connect enums, and La Marzocco brew or De’Longhi BLE dispensing is animated only if provided by the actual mapped sensor. Jura native connection and poll failures invalidate the displayed state immediately. No newly inferred brewing, heat or dispensing or new native machine controls have been added.

The consolidated branch extracts coffee-only portions of existing mixed kitchen branches Bosch #1172 and Siemens/NEFF #1175, and Gaggenau staging. Original branches and unrelated appliances stay unchanged. Do not merge this category alongside redundant coffee sections without semantic reconciliation; if those kitchen PRs land first, reconcile by exact key and preserve every already merged model and unrelated category. The original multi-category Gaggenau evidence and unpublished branch are preserved separately. All images are actual card renderings with simulated reported HA states; no real-device validation. Existing model-specific previews are retained.

### Consolidation provenance

The coffee-only retained donor slices were checked against Bosch #1172 (`f757eccccaa73e9b6b3289134627a13486ebaf7c`) and Siemens/NEFF #1175 (`762d29068dfc46fceaa168d8e128f8b3d85a13f7`). Bosch retains both CTL7181B0 and CTL636ES6, the source guide and exact original GIF. NEFF retains all four model keys (including the four real Flex trim choices on each of two models), its original guide and both original GIFs. All native coffee status/availability, progress and no-inferred-dispensing fixture assertions remain. Other staged manufacturer evidence and all six existing styles are unchanged. Shared private implementation helpers are category-namespaced so a later fridge/dishwasher/oven consolidation cannot collide with them; Home Assistant configuration keys are unchanged. The maintained upstream version is used, not independently bumped.

**Bosch**: [connected UK built-in coffee maker models and Home Connect reports](bosch-uk-coffee.md).

See the [NEFF exact connected built-in coffee machine range and Flex trim options](neff-coffee.md).
