# Room climate

`custom:appliance-room-climate-card`: a compact card for one room's temperature and humidity. The thermometer's mercury rises to the temperature, water ripples in the drop up to the humidity level, a coloured halo breathes with the comfort state and the last 24 hours are drawn under the values. **Click the card** to open the history pop-up.

[Govee Bluetooth H5075 and H5104](govee-ble.md) adds three front views with reported temperature, humidity and battery.

[SwitchBot Meter and Meter Plus](switchbot-meters.md) use temperature, humidity and optional battery reports from SwitchBot Bluetooth.

[TempPro TP357, TP358 and TP359](thermopro-ble.md) use the native ThermoPro Bluetooth integration.

**65 styles** (`variant`, chosen in the editor; the older name `style` still works, except inside a `picture-elements` card where `style` is the element's CSS), all animated, with the same features and the same pop-up:

| `variant` | Look |
|---|---|
| `standard` (default) | rising thermometer, rippling drop, breathing halo, 24 h graph |
| `gauge` | temperature ring and inner humidity arc that fill up |
| `gradient` | background coloured by the comfort state, water rising in waves to the humidity level |
| `minimal` | big numbers, colour bar, thin humidity bar |
| `lcd` | weather-station LCD screen with a comfort smiley; `lcd_color`: `auto` (green by day, blue in dark mode), `green`, `blue`, `amber` |
| `tile` | small square (3–4 per row on a phone): humidity ring, temperature in the middle |
| `thermometer` | tall card with a graduated thermometer coloured by the temperature (blue → green → orange → red), 24 h min / avg / max |
| `gradient_ring` | gradient temperature ring, humidity arc, two 24 h mini graphs on the side when the card is wide enough |
| `double_ring` | temperature and humidity rings around the room icon, min / avg / max with their time, 24 h graphs in the background |
| `dial` | brass thermo-hygrometer with two springy needles and green comfort zones |
| `neon` | glowing neon numbers on black, colour of the comfort state |
| `netatmo` | Netatmo thermostat illustration (same as `appliance-trv-card`), live e-ink screen, glow and flame while heating (needs `entity_climate`) |
| `shelly` | Shelly BLU H&T style sensor, fully drawn: big temperature, humidity, battery level and comfort face (smile, neutral, sad on alert). Options: `shelly_case` (`white` default / `black`) and `shelly_display` (`normal` default, dark on light e-ink / `inverted`, light on dark) |
| `tado_v3` | white wall thermostat like the Tado V3+: the temperature is drawn in **luminous dots** (dot matrix), arrows and round button; the dots turn warm while the linked thermostat (`entity_climate`) is heating |
| `tado_x` | black wall thermostat like the Tado X: big light digits, **heating waves** while heating, a **calendar** icon in the automatic (schedule) mode of the linked thermostat, dimmed when it is off, three buttons |
| `nest` | Google Nest dial (as on `appliance-trv-card`): measured temperature large, thermostat target small, target arc, humidity droplet at the bottom; the dial turns orange and "breathes" while heating (needs `entity_climate`) |
| `display_rect` | digital display, rectangle (cut-out photo, screen redrawn live): measured temperature in large 7-segment digits, arc = thermostat target, target and humidity at the bottom; orange arc, flame and "heating" label while heating, snowflake when the window is open (needs `entity_climate` for the target) |
| `display_round` | same digital display in a round case: the light at the top turns orange while heating, flame next to the temperature |
| `vaillant_sensocomfort` | Vaillant sensoCOMFORT VRC 720 (cut-out photo, screen redrawn live): outdoor temperature, flame while heating, clock, thermostat target in large digits, "Current room temperature" at the bottom; the green dots of the touch strip light up with the target and its **+ / −** areas change it. Tiles beside the photo (room, target, outdoor, flow temperature, heating circuit state), **made for a full-width card**. See [below](#vaillant-sensocomfort) |

| `bars` | two columns filling up (temperature and humidity) with the comfort zone marked |
| `ecobee_premium`, `ecobee_enhanced`, `ecobee3_lite`, `ecobee_essential` | Exact ecobee thermostat housings and live climate readout, actual heating/cooling cue and feature-gated target controls. See [ecobee thermostats](../ecobee.md). |

<p align="center"><img src="../thermostat-display.gif" width="480" alt="Digital display thermostat variants"></p>

**Card**
- `icon`: room icon shown next to the name in every style (in the middle of `double_ring`).
- Temperature, humidity, change over the last hour (▲ / ▼) and a 24 h graph.
- Comfort badge: **Comfortable**, **Cool**, **Warm**, **Humid**, **Dry**, using the comfort thresholds you set in the editor.
- **Alerts** above or below a threshold (temperature and/or humidity): red badge, red line and faster halo.
- **Dew point** and risks: **Mould risk** when the humidity stays above `mold_humidity` (70 %), **Condensation risk** when the dew point reaches the estimated inside temperature of a double-glazed window (needs an outdoor temperature).
- **Air the room** advice with outdoor sensors: when the room is too humid and the outside air holds less water (absolute humidity, so it works in winter), or when the room is too warm and it is at least 2° cooler outside.
- **Open window**: icon with a window sensor (`entity_window`), otherwise guessed from a sudden temperature drop (`window_drop` in 15 min, 1.5 °C by default; `0` turns it off).
- **Linked thermostat** (`entity_climate`): target temperature with **− / +** buttons (sent 0.8 s after the last tap, respecting the thermostat's step and limits), flame / snowflake while heating / cooling.
- **Thermostat status** (`show_hvac_action`): a line under the drawing with what the linked thermostat is doing, translated by Home Assistant (*Idle*, *Heating*, *Cooling*, *Off*…), orange while heating. **On by default with `tado_v3` and `tado_x`**, off for the other styles.
- **Thermostat controls** (off by default): `show_hvac_modes` adds a row of mode buttons (**on by default with `tado_v3` and `tado_x`**, e.g. Off / Heat / Auto for a Tado; the active mode is highlighted: orange for heat, green for auto) (off, fan, dry, cool, heat, heat/cool, auto: only the modes the thermostat offers), `show_fan_modes` a fan mode list and `show_preset_modes` a preset list (eco, comfort, away…), when the thermostat has them.
- **Low battery** icon: from `entity_battery` (percentage or `binary_sensor`), or from the `battery_level` / `battery` attribute of the temperature or humidity sensor.

**Pop-up**: **24 h / 7 days / 30 days** and **Both / Temperature / Humidity**. It shows the current value, average, min and max, a graph with a tooltip (hover or touch), the min–max band and the ideal zone, the outdoor value as a dashed line, and a day-by-day summary over 7 days. **Compare** overlays the previous period (yesterday for 24 h) as dashed lines. 7 and 30 days are read from Home Assistant's long-term statistics (hourly mean / min / max, kept forever for sensors with a `state_class`), 24 h from the history; sensors without statistics fall back to the history.

`device`: choose the device (or several) and the card finds the entities by itself: `entity_humidity`, `entity_battery`, `entity_temperature`, `entity_climate`, `entity_window`, `entity_valve_position`, `entity_outdoor_temperature`, `entity_outdoor_humidity`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

| Option | What it does |
|---|---|
| `entity_temperature`, `entity_humidity` | room sensors (one of them is enough) |
| `entity_outdoor_temperature`, `entity_outdoor_humidity` | outdoor sensors: comparison, condensation risk, airing advice |
| `outdoor_mode` | `true` for an outdoor thermometer, see [Outdoor mode](#outdoor-mode). Default `false` |
| `entity_window` | window / door sensor (`binary_sensor`) |
| `entity_climate` | linked thermostat (`climate`): target and − / + buttons |
| `entity_battery` | sensor battery (% or `binary_sensor` on = low) |
| `comfort_temp_min`, `comfort_temp_max` | comfort range (19–25 °C) |
| `humidity_min`, `humidity_max` | comfort humidity (35–65 %) |
| `alert_temp_min`, `alert_temp_max`, `alert_humidity_min`, `alert_humidity_max` | alert thresholds (empty = no alert) |
| `mold_humidity` | mould risk from this humidity (70 %) |
| `window_drop` | open-window detection: temperature drop in 15 min (1.5 °C, `0` = off) |
| `battery_low` | low battery below this % (20) |
| `entity_valve_position` | valve opening in %, 0 to 100 (`sensor`, `number`): shown on the line under the temperature, next to the dew point (*Valve 45 %*). Without it, and with `entity_climate`, it is read from the attributes `pi_heating_demand`, `valve_position`, `heating_demand`, `valve` or `position` of the linked thermostat (Homematic IP, Tado, Z2M…) |
| `show_valve` | `false` hides the valve opening. Default `true` |
| `show_humidity` | `false` hides the humidity text under the temperature (the sensor drawing, dew point, alerts and history stay). Default `true` |
| `history_popup_background` | background colour of the history pop-up: the colour picker of the visual editor (`[28, 28, 30]`), or `#1c1c1e`, `rgb()`, `rgba()` or a CSS name in YAML. By default the pop-up uses the card / theme background, which can be hard to read with a glass or translucent theme |
| `history_popup_opacity` | opacity of the pop-up background, 0 to 100 (95 as soon as a colour is set; alone, it applies to the solid background colour of the theme, or to a neutral dark / light one when that colour is itself translucent) |
| `history_days` | pop-up period when it opens: `1`, `7` (default) or `30` |
| `history_mode` | pop-up graph when it opens: `both` (default), `temperature`, `humidity` |
| `variant` | one of the 65 styles documented here (`standard`). `style` is accepted too, but use `variant` inside `picture-elements` |
| `icon` | room icon (`mdi:sofa`, `mdi:bed`…) |
| `lcd_color` | screen colour of the `lcd` style: `auto`, `green`, `blue`, `amber` |
| `tap_action` | `history` (pop-up, default), `more-info`, `navigate` (with `navigation_path`), `none` |
| `color_comfort`, `color_cool`, `color_warm`, `color_humidity`, `color_dry`, `color_alert` | custom colours (colour picker or CSS colour) |
| `temperature_unit` | `C` or `F` (default: Home Assistant's unit); thresholds are in this unit |
| `show_status`, `show_outdoor`, `show_dew_point`, `show_advice`, `show_graph`, `show_trend` (▲ / ▼ / = stable), `animations`, `labels`, `language`, `illustration_size`, `transparent` | |

```yaml
type: custom:appliance-room-climate-card
name: Living room
variant: dial
icon: mdi:sofa
entity_temperature: sensor.living_room_temperature
entity_humidity: sensor.living_room_humidity
entity_outdoor_temperature: sensor.outdoor_temperature   # optional
entity_outdoor_humidity: sensor.outdoor_humidity         # optional
entity_window: binary_sensor.living_room_window          # optional
comfort_temp_min: 19
comfort_temp_max: 24
alert_temp_max: 27
alert_humidity_max: 70
entity_climate: climate.living_room                       # optional
```

## Outdoor mode

<p align="center"><img src="../1145-outdoor-mode.gif" width="640" alt="Room climate card in outdoor mode: frost, cold, mild, warm and very hot"></p>

`outdoor_mode: true` turns the card into an outdoor thermometer. It works with every style.

- **Badge from the temperature only**: *Frost* (0 °C and below), *Cold* (below 10), *Mild* (10 to 20), *Warm* (20 to 30), *Very hot* (30 and above). The colours follow.
- **Scale from −20 to 45 °C** for the rings, thermometers, bars and dial.
- **Hidden**: mould and condensation risk, airing advice, open window, comfort zone, "Outside" line, linked thermostat and valve. The options of these features are ignored.
- **Kept**: humidity, dew point, trend, graphs, history pop-up, battery and your own alert thresholds (`alert_temp_min`, `alert_humidity_max`…).

```yaml
type: custom:appliance-room-climate-card
name: Garden
outdoor_mode: true
entity_temperature: sensor.garden_temperature
entity_humidity: sensor.garden_humidity
alert_temp_min: -5          # optional
```

Change the words with `labels`: `out_frost`, `out_cold`, `out_mild`, `out_warm`, `out_hot`.

## Rotating values on the displays

<p align="center"><img src="../thermostat-rotate.gif" width="480" alt="Digital displays: the big value changes every few seconds (temperature, target, humidity, pressure, CO₂)"></p>

With `variant: display_rect` or `display_round`, `rotate_seconds` (0 = off, 2 to 4 is nice) makes a **single big display** that changes every N seconds: temperature, target of the linked thermostat, humidity and, if you give them, the **pressure** (`entity_pressure`, converted to hPa) and the **CO₂** (`entity_co2`). The label on the screen and the card title follow (`rotate_title: false` keeps your own name). The **two small values** at the bottom are always the two *other* measurements, never the one shown big.

```yaml
type: custom:appliance-room-climate-card
variant: display_round
rotate_seconds: 3
entity_temperature: sensor.living_room_temperature
entity_humidity: sensor.living_room_humidity
entity_climate: climate.living_room
entity_pressure: sensor.home_pressure   # optional
entity_co2: sensor.living_room_co2      # optional
```

## Xiaomi/MiaoMiaoCe/Qingping native sensor fronts

See the combined category gallery below for actual rendered sensor states.

Select an exact hardware variant via `variant` (or the legacy `model` alias). The original thermostat and generic styles are unchanged. Each front is a new original illustration based on the named product's documented dimensions and/or hardware photographs. White housing only is verified; the MiaoMiaoCe model has its distinctive silver-grey bezel. The card's screen **represents the reported HA measurements**, not the physical screen's current page, brightness, units, clock, date, Bluetooth, comfort-face, or alert icons.

| Variant | Exact model and reference | Front geometry |
|---|---|---|
| `xiaomi_lywsd03mmc_white` | [Xiaomi Monitor 2 LYWSD03MMC](https://www.mi.com/uk/support/user-guide-pdf/mi-temperature-and-humidity-monitor-2/) | White 43 × 43 mm; square LCD |
| `xiaomi_mjwsd05mmc_white` | [Xiaomi Monitor 3 MJWSD05MMC](https://www.mi.com/uk/product/xiaomi-smart-temperature-and-humidity-monitor-3/specs/) | White 79.6 × 70.2 mm, 62.6 × 53.2 LCD |
| `xiaomi_mjwsd06mmc_white` | [Xiaomi Monitor 3 Mini MJWSD06MMC](https://www.mi.com/uk/product/xiaomi-smart-temperature-and-humidity-monitor-3-mini/specs/) | White 53 × 45.3 mm, 42.8 × 35.1 LCD |
| `miaomiaoce_mho_c401_white` | [MiaoMiaoCe MHO-C401 original hardware photo](https://pvvx.github.io/MHO_C401/img/MHO-C401.png) and [manufacturer brochure](https://cdn-files.myshopline.com/file/store/2004939806/1677649138242/Brochure_2022_v221122.pdf) | White 64.5 × 64.5 mm, grey bezel, square e-ink |
| `xiaomi_lywsdcgq_white` | [Xiaomi Mi Temperature & Humidity Monitor LYWSDCGQ/01ZM](https://www.mi.com/uk/mi-temperature-and-humidity-monitor) | White 60.8 × 60.8 mm round LCD |
| `qingping_cgg1_white` | [Qingping CGG1 hardware photo](https://pvvx.github.io/CGG1/img/CGG1-M.jpg) and [manufacturer manual](https://mi-house.ru/asserts/instructions/2321/1/CGG1.pdf) | White 74 mm round, 55 mm e-ink |
| `qingping_cgdk2_white` | [Qingping CGDK2 declaration](https://qingping.co/static/media/duck2_eu_doc.pdf), [manufacturer manual](https://fcc.report/FCC-ID/2AQ3F-CGDK2/4716368.pdf), [hardware photo](https://github.com/pvvx/pvvx.github.io/blob/master/CGDK2/img/CGDK2.jpg) | White 60.5 mm round, 50 mm LCD |
| `qingping_cgg3_white` | [Qingping CGG3](https://qingping.co/temp-rh-monitor-3/specifications/) | White 70 mm, 50 mm e-ink |
| `qingping_cgdk3_white` | [Qingping CGDK3](https://qingping.co/temp-rh-monitor-3/specifications/) | White 70 mm, 50 mm LCD |

The exact housing proportions are based on vendor data, with the visible old-model screen dimensions estimated from reference photographs where not published. The Xiaomi variants and CGDK3 are recognized in [Xiaomi BLE 1.28.0's exact model table](https://github.com/Bluetooth-Devices/xiaomi-ble/blob/v1.28.0/src/xiaomi_ble/devices.py), used by the [official Home Assistant Xiaomi BLE integration](https://www.home-assistant.io/integrations/xiaomi_ble/). CGG1/CGDK2 are also recognized by [Qingping BLE 1.3.1](https://github.com/Bluetooth-Devices/qingping-ble/blob/v1.3.1/src/qingping_ble/parser.py); CGG3 is tested by the [Qingping library's actual advertisement fixture](https://github.com/Bluetooth-Devices/qingping-ble/blob/v1.3.1/tests/test_parser.py). Recognition is not proof that every firmware emits every reading. In particular, the CGDK3 Xiaomi BLE fixture proves temperature; humidity and battery only appear if this exact device reports the corresponding actual sensor. Xiaomi BLE advertisements may be encrypted; native Home Assistant setup may require the device's existing authorized bindkey. Xiaomi BLE Mesh is not supported by the native integration. No keys, credentials, custom firmware, hardware reconfiguration or cloud setup are needed by the card itself. The non-BLE lookalike CGDK2 variant, CGG1T/CGG3T Thread variants and undocumented finishes are not asserted compatible here.

```yaml
type: custom:appliance-room-climate-card
variant: xiaomi_lywsd03mmc_white
entity_temperature: sensor.living_room_temperature
entity_humidity: sensor.living_room_humidity
entity_battery: sensor.living_room_battery
battery_low: 20
```

Choose one exact device, or explicitly map sensor entities (manual overrides take precedence). Confirm that the selected device is the sensor, not the room's climate appliance. Only valid numerical HA values with appropriate sensor units are shown; missing, malformed, unavailable or physically implausible temperature values are dashes. Temperature respects the card’s chosen °C/°F display unit, which need not match the actual sensor's LCD setting. Humidity and battery percentages are independent and invalid values are not inferred. A separate symbolic update bar fades only on a newly reported value; the external battery warning pulses only below the configured threshold when a valid percentage is reported. The sensor and screen housing stay stationary and idle/unknown values are not animated. Reduced motion and `animations: false` disable both cues. Click opens HA entity details. No HVAC, clock/comfort/occupancy, device commands, extra commands or fake window state; no thermostat history/controls shown on these exact sensor fronts. The native BLE integrations may retain the last readings while asleep/out of range; no fabricated connectivity or freshness indicator. Actual hardware not exercised: rendered using native entity-shaped mock states and regression tests.

[← All cards](../../README.md#the-cards)

## Tado V3+ and Tado X styles

<p align="center"><img src="../tado-thermostats.gif" width="560" alt="Tado V3+ (dot matrix) and Tado X (black) thermostats: the temperature rises while heating, waves on the Tado X"></p>

`variant: tado_v3` (white, dot-matrix temperature) and `variant: tado_x` (black, heating waves, calendar in automatic mode). Link a thermostat with `entity_climate` to show the heating and the schedule mode.

With `entity_climate`, both styles also show the thermostat **status** (*Idle*, *Heating*…) and the **Off / Heat / Auto** mode buttons by default (`show_hvac_action` and `show_hvac_modes`, set them to `false` to hide them):

<p align="center"><img src="../tado-thermostats-controls.gif" width="560" alt="Tado V3+ and Tado X styles with the thermostat status and the Off, Heat, Auto buttons: the thermostat switches to heat and the temperature rises"></p>

## Vaillant sensoCOMFORT

`variant: vaillant_sensocomfort` (or `model: vaillant_sensocomfort`) draws the Vaillant sensoCOMFORT VRC 720 room controller (myVAILLANT integration). In a wide card (full width of a view, from about 520 px) the photo sits on the left and the tiles on the right; in a narrow column the tiles go under the photo.

<p align="center"><img src="../963-vaillant-sensocomfort.gif" width="720" alt="Vaillant sensoCOMFORT, full-width card"></p>

```yaml
type: custom:appliance-room-climate-card
variant: vaillant_sensocomfort
name: Thermostat salle à manger
entity_climate: climate.maison_zone_chauffage_circuit_0_climate
entity_temperature: sensor.maison_zone_chauffage_circuit_0_current_temperature
entity_outdoor_temperature: sensor.maison_outdoor_temperature
entity_flow_temp: sensor.maison_circuit_0_current_flow_temperature
entity_status: sensor.maison_circuit_0_state
grid_options:
  columns: full
```

| Option | Use |
|---|---|
| `entity_climate` | thermostat: target in large digits, **+ / −** on the touch strip (sent 0.8 s after the last tap), flame when `hvac_action` is `heating`. `entity` with a `climate.` entity works too |
| `entity_temperature` | room temperature, bottom line of the screen and first tile |
| `entity_outdoor_temperature` | top left of the screen and a tile (`entity_outdoor_temp` is accepted) |
| `entity_flow_temp` | flow temperature tile |
| `entity_status` | heating circuit state tile (myVAILLANT `HEATING`, `STANDBY`…); `HEATING` also lights the flame |
| `entity_target` | target read from a sensor when there is no `entity_climate` (display only) |

The time at the top right follows the Home Assistant language (24 h or AM/PM). Without heating the screen is slightly dimmed (standby look), and dimmed further when the thermostat is off. The default size of the card in a sections view is the full width (12 columns).


## INKBIRD native Bluetooth room sensors

Select the exact read-only hardware variant and map one device (or explicitly choose each real sensor). Enable the native [Home Assistant INKBIRD integration](https://www.home-assistant.io/integrations/inkbird/) and Bluetooth; some models need active scanning. The original white front illustrations represent the native reported measurements, not actual sensor LCD mode, alarm or occupancy. Missing/invalid data display a dash; the progress cue is cleared immediately rather than retaining a transient stale reading. The IBS-P01B is a water thermometer, not a humidity sensor. The IBS-TH2 was also sold as temperature-only: map RH only when the same device actually reports it. No thermostat, comfort or condensation inference, or device commands.

| Exact model/finish | Native data | OEM source |
| --- | --- | --- |
| `inkbird_ibs_th1` — white | temperature, humidity, battery | [UK product](https://uk.inkbird.com/products/bluetooth-thermometer-ibs-th1) |
| `inkbird_ibs_th2` — white | temperature, optional humidity, battery | [UK temperature / thermo-hygrometer variants](https://uk.inkbird.com/products/ibs-th2-temp) |
| `inkbird_ibs_p01b` — white | water temperature, battery | [UK product](https://uk.inkbird.com/products/bluetooth-pool-thermometer-ibs-p01b) |
| `inkbird_ith_12s` — white | temperature, humidity, battery when available | [EU discontinued product front](https://eu.inkbird.com/products/bluetooth-smart-sensor-ith-12s), [archived OEM photo](https://cdn.shopifycdn.net/s/files/1/0067/6950/8415/files/ITH-12S.jpg?v=1651829781), [German manual page](https://www.inkbird.com/de/pages/ith-12s-manual) |
| `inkbird_ith_11_b` — white | temperature, humidity, battery | [UK product](https://uk.inkbird.com/products/bluetooth-hygrometer-thermometer-ith-11-b) |
| `inkbird_ith_13_b` — white | temperature, humidity, battery | [UK product](https://uk.inkbird.com/products/bluetooth-hygrometer-thermometer-ith-13-b) |
| `inkbird_ith_21_b` — white | temperature, humidity, battery | [UK product](https://uk.inkbird.com/products/bluetooth-hygrometer-thermometer-ith-21-b) |

Native units/entities are supported by [Home Assistant Core sensor descriptions](https://github.com/home-assistant/core/blob/dev/homeassistant/components/inkbird/sensor.py) and [inkbird-ble model parser](https://github.com/Bluetooth-Devices/inkbird-ble/blob/main/src/inkbird_ble/parser.py). The shared helper also serves other categories, but this card exposes room sensors only.

## Combined room-climate native sensor category

![Actual room-climate native front gallery](../room-climate-native-category.gif)

16 exact new model/finish choices (9 Xiaomi/MiaoMiaoCe/Qingping and 7 INKBIRD), retaining all existing generic and thermostat styles. An explicit mapping including false wins; selecting multiple devices does not combine their readings. No automatic HVAC command, inferred comfort, window, occupancy, timestamp, clock/physical screen mode or connectivity. The Q-family uses its configured display temperature unit; INKBIRD preserves the actual reported units. The finite value-change cue and percentage battery cue (where genuinely reported) respect reduced motion. The shared INKBIRD helper reuses the previously verified strict-mapping guards and adds immediate neutral clearing of unknown progress cues, with no BBQ or air-quality choices exposed on this card. Fixture-based render and regression evidence; no physical hardware testing.

### Exact Shelly H&T sensor families
The existing `variant: shelly` remains a legacy e-ink-inspired generic illustration, not the actual screenless BLU H&T enclosure. For exact manufacturer cases use these read-only sensor profiles:
- `shelly_ht_white`, `shelly_ht_black`: original spherical H&T.
- `shelly_plus_ht`: Plus H&T.
- `shelly_ht_gen3_white`, `shelly_ht_gen3_black`, `shelly_ht_gen3_ivory`, `shelly_ht_gen3_mocha`: Gen3 marketed finishes.
- `shelly_blu_ht_ivory`, `shelly_blu_ht_black`, `shelly_blu_ht_mocha`: actual screenless BLU H&T.
- `shelly_blu_ht_zb_ivory`, `shelly_blu_ht_zb_black`, `shelly_blu_ht_zb_mocha`: screenless BLU H&T ZB.
- `shelly_blu_ht_display_zb_white`, `shelly_blu_ht_display_zb_black`: actual display ZB cases.
Native H&T/Plus/Gen3 use actual [Shelly](https://www.home-assistant.io/integrations/shelly/) sensors; BLU/ZB models use actual [BTHome](https://www.home-assistant.io/integrations/bthome/) entities when available, not assumed Zigbee quirks. Explicit `entity_temperature` (temperature units), `entity_humidity` (%), `entity_battery` (%) only. Missing, malformed and unknown readings never imply comfort, present battery level or physical device state; partial measurements are distinct. The display graphics illustrate actual HA readings, not the original live device display or clock. Screenless models use values below the case. No HVAC, heater, relay, custom action, or fabricated sensor data. Front default, optional `view: side` and `compact: true` (wrapped model name and a two-column reading grid). The availability badge is neutral and is not a safety evaluation.

### Shelly Wave H&T exact front model
One physical model option `shelly_wave_ht` with three exact region order-code aliases: [QLHT-0U2ZEU](https://kb.shelly.cloud/knowledge-base/shelly-wave-h-t-eu-lr), [QLHT-0U2ZUS](https://kb.shelly.cloud/knowledge-base/shelly-wave-h-t-us-lr), [QNHT-0U2ZAU](https://kb.shelly.cloud/knowledge-base/shelly-wave-h-t-anz), 35×46 mm. Verified [Z-Wave JS device configuration](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x0460/qlht-OU2Z.json): manufacturer 0x0460, product type 0x0100, product ID 0x0083. The exact front shows the actual measured temperature, RH and battery when mapped. No inferred comfort, window, occupancy, alarm or physical mode. An alias uses the same front and state rules. Region-specific radio support/configuration still matters.

### SONOFF TP-WGZBA read-only variant

Set `variant: sonoff_tp_wgzba` and map `entity_climate` to the actual climate entity. The panel uses numeric current temperature and a separately reported target. Only a reported heating action activates the heating cue. A configured heat mode alone does not prove boiler activity. This variant has no setpoint, schedule, calibration or mode commands.

- [TP-WGZBA](https://sonoff.tech/products/sonoff-thermostat-core-zigbee-smart-thermostat-tp-wgzba) — `sonoff_tp_wgzba`

## Complete room-climate category gallery
![Actual combined room-climate category front gallery](../room-climate-combined-category.gif)

37 new model/finish choices: four ecobee thermostat variants, 16 Shelly native H&T choices (including Wave), one SONOFF TP-WGZBA read-only thermostat, nine Xiaomi/MiaoMiaoCe/Qingping and seven INKBIRD sensor choices. All 20 existing styles preserved, 57 selectors total. The named read-only sensor registry is deliberately separate from existing generic thermostat functionality. Manual mappings, false and single-device auto-discovery are respected; named native sensor styles cannot dispatch climate commands. ecobee retains advertised feature-dependent target/mode/fan/preset actions and cancellation of stale target changes; SONOFF remains read-only as originally submitted. No inferred comfort or occupancy for new native sensor styles. Exact front default, optional original angles/side views retained where supported. The combined gallery samples representative exact housings across each manufacturer; scoped browser fixtures cover all 37 additional options. No physical hardware test is claimed.
