# EV charger

`custom:appliance-ev-charger-card`

<p align="center"><img src="../ev-charger.gif" width="300" alt="EV charger card"></p>

**EV charger**: wall box with a status light (grey unplugged, blue plugged, pulsing green charging, steady green complete), energy flowing through the cable to the car and a battery gauge on the car door.

## Car and charger photos

Cut-out photos of real cars on a Legrand Green'up pedestal, with the same animations (`car_model`, `charger_model`):

<p align="center"><img src="../ev-charger.gif" width="720" alt="Renault Zoé and Volkswagen ID.3 on a Legrand Green'up charger: unplugged, plugged, charging, climate, doors open"></p>

<p align="center"><img src="../ev-charger-photos.png" width="720" alt="The photo scenes in their different states"></p>

<p align="center"><img src="../ev-scenic-schneider-v2.gif" width="480" alt="Renault Scénic E-Tech on a Schneider Charge wall box: unplugged, plugged, charging (blue half ring), complete"></p>

<p align="center"><img src="../ev-megane.gif" width="480" alt="Renault Mégane E-Tech on a Legrand Green'up wall socket: unplugged, plugged, charging, complete"></p>

<p align="center"><img src="../ev-tesla-keba.gif" width="480" alt="Tesla Model Y on a KEBA KeContact P30 PV Edition wall box: unplugged, plugged, charging, complete"></p>

<p align="center"><img src="../ev-puma.gif" width="480" alt="Yellow Ford Puma Gen-E: unplugged, plugged, charging, complete"></p>

- `car_model`: `generic` (default, drawn side-view car), `zoe` (white Renault Zoé), `id3` (grey Volkswagen ID.3), `scenic` (slate-grey Renault Scénic E-Tech) `puma` (yellow Ford Puma Gen-E) `megane` (silver Renault Mégane E-Tech, the cable plugs in behind the diamond logo) or `tesla_y` (white Tesla Model Y).
- `charger_model`: `green_up` (Legrand Green'up pedestal, default with a photo car), `green_up_wall` (Legrand Green'up wall socket, without the pedestal), `schneider` (wall-mounted Schneider Charge), `keba_p30` (wall-mounted KEBA KeContact P30 PV Edition, its LED bar follows the state) or `wallbox` (drawn wall box). It also applies with the drawn car or `car_image` (the charger photo replaces the drawn wall box; `charger_image` still takes priority). With `schneider`, a half ring around the socket stays green while the charger is available and turns blue and "breathes" while charging.
- The pedestal light follows the state (grey unplugged, blue plugged, pulsing green charging, steady green complete); the cable hangs on the pedestal when unplugged, and energy flows through it when charging. On the ID.3 the socket is at the rear: the cable goes behind the car.
- `entity_plugged`: a binary_sensor / switch for « plugged in » (takes priority over the status entity).
- `entity_climate`: a `climate`, binary_sensor, switch or sensor. When it is on, waves and an **A/C** badge appear above the roof (blue for cooling, orange for heating).
- `entity_doors`: one or several binary_sensors (or covers): when one is open the car glows orange with a **Doors** badge.
- `show_climate`, `show_doors`: tiles for these two states.

## Options

`device`: choose the device (or several) and the card finds the entities by itself: `entity_power`, `entity_status`, `entity_plugged`, `entity_car_soc`, `entity_session_miles`, `entity_cost`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

Every value tile can be hidden with its `show_…` option, and `language: fr|en|de|it|es|nb|nl|pl|ro|ru|sr|sr-Latn` forces the language.

- `entity_power`
- `entity_session_energy`
- `entity_session_miles` (device_class: **distance**) – sensor reporting the number of miles added during the current charging session.
- `entity_car_soc`
- `entity_status` (charging / connected / complete…)
- `entity_cost` or `price_per_kwh`
- `max_power` (default 7400 W)
- `car_color` (drawn car only)
- `car_image`: your own picture of the vehicle (`/local/tesla.png` or a URL) shown **instead of the drawn car**: side view, front on the right, transparent background (PNG / WebP). One card per vehicle (car, scooter…); the charge gauge stays on top
- `charger_image`: your own picture of the charger (`/local/wallbox.png` or a URL), front view, PNG / WebP with a transparent background, shown **instead of the drawn wall box or the built-in photos**. A halo around the picture takes the state colour (grey unplugged, blue plugged, green charging with a pulse, steady green complete). Works with the drawn car, with `car_image` and with the photo cars (`car_model`)
- `charger_image_scale`: zoom of the charger picture in % (50–300, default 100), independent of the car (`car_image_scale`). Anchored at the bottom centre; works with `charger_image` and with the built-in charger photos, the cable follows
- `car_image_entity` + `car_images`: **one card for a charger shared by several vehicles**. `car_image_entity` is an entity whose state names the vehicle that is charging (an `input_select`, a `select`, a sensor…); `car_images` maps each state to a picture (case and spaces ignored). The key `default` is used when no state matches, then `car_image`. Works with the drawn scene / `car_image` (not with the built-in photo cars of `car_model`).
- `car_socs`: same idea for the battery: maps each state of `car_image_entity` to **that vehicle's battery sensor**, instead of `entity_car_soc` (kept as a fallback when no state matches).

```yaml
type: custom:appliance-ev-charger-card
entity_power: sensor.easee_power
charger_image: /local/Easee-EV-Charger.png
car_image_entity: input_select.easee_vehicule_actif
car_images:
  Tesla Model Y: /local/Tesla-Model-Y.png
  BMW 225xe: /local/bmw-225xe.png
  default: /local/generic-car.png
car_socs:
  Tesla Model Y: sensor.tesla_model_y_battery_level
  BMW 225xe: sensor.bmw_225xe_battery
```
- `car_image_align`: `right` (default), `center` or `left`: where the vehicle picture sits in its area. `left` puts it next to the charger, useful for a narrow picture such as a scooter
- `car_image_scale`: zoom of the vehicle picture in % (50–300, default 100). The picture is fitted in a 216×94 area (ratio ≈ 2.3:1), so crop transparent margins around the vehicle in your PNG / WebP (a 1280 px wide file is fine, but empty borders make the car look tiny) and raise the zoom if needed
- `show_power`
- `show_energy`
- `show_soc`
- `show_status`
- `show_duration`
- `show_miles`
- `show_cost`

[← All cards](../../README.md#the-cards)
