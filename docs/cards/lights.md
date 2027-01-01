# Lights

`custom:appliance-light-bulb-card · custom:appliance-color-bulb-card · custom:appliance-filament-bulb-card · custom:appliance-pendant-light-card · custom:appliance-pendant-cluster-card · custom:appliance-desk-lamp-card · custom:appliance-floor-lamp-card · custom:appliance-chandelier-card · custom:appliance-garden-spotlight-card · custom:appliance-pool-spot-card · custom:appliance-christmas-tree-card · custom:appliance-ceiling-spot-card · custom:appliance-ceiling-globe-card`

<p align="center"><img src="../lights.gif" width="600" alt="Animated light cards"></p>

These thirteen animated light fittings follow the colour and brightness of the bulb. When the light is off, the fitting stays visible.

| Card | Animation |
|---|---|
| Bulb (`light-bulb`) | the glass fills with light, the filament glows, a halo breathes around it |
| Colour bulb (`color-bulb`) | frosted glass tinted with the colour; a **Colour** button cycles through presets; colour cycle with `color_cycle: true` or a colour-loop effect |
| Filament bulb (`filament-bulb`) | amber glass, coiled filaments that flicker |
| Pendant light (`pendant-light`) | dome shade, glowing inside, cone of light below |
| Pendant cluster (`pendant-cluster`) | three glass globes that glow and sway gently |
| Desk lamp (`desk-lamp`) | jointed lamp, Philips Hue table lamps or IKEA VARMBLIXT |
| Floor lamp (`floor-lamp`) | tripod lamp, the fabric shade glows, light falls up and down |
| Chandelier (`chandelier`) | brass chandelier, flickering candle bulbs, sparkling crystals |
| Garden spotlight (`garden-spotlight`) | ground spike spotlight, beam rising with floating dust |
| Pool spots (`pool-spot`, see the animation below) | the tiled pool wall seen from inside the pool, with the underwater spots set in it (white flange, stainless ring, lens and crown of LEDs): when lit they glow in the colour of the light and light up the tiles, water reflections drift across the wall, the surface ripples and bubbles rise. `spot_count` (1 to 4, default 3) sets how many spots are drawn. Like the colour bulb, it has a **Colour** button (preset colours, `color_cycle: true` or a light effect to cycle the hues) and follows the `rgb_color` / brightness of the `light` entity |
| Christmas tree (`christmas-tree`) | lights twinkling in sequence, glowing star; one colour with `multicolor: false` |
| Recessed spotlights (`ceiling-spot`) | ceiling spots seen from below: white bezel, the diffuser lights up evenly with a halo on the ceiling. `spot_count: 1` to `4` draws several spots driven by the same entity (one dimmer, several spots); they switch on in cascade |
| Ceiling globe light (`ceiling-globe`) | an opal globe under a brushed-steel canopy (cut-out photo, no drawing): it lights up in the colour and brightness of the bulb, with a glow around it. Same options as the custom `image` (`image_min`, `image_max`, `glow_max`) |

**Colour**: by default the card follows the bulb in Home Assistant (`rgb_color`, otherwise the white temperature in kelvins). Turn off `follow_light_color` to use the colour picked in the editor (`color`); the On button then also sends this colour to the bulb. **Brightness** drives the glow.

**Brightness slider** (`brightness_slider`): with a dimmable `light`, the **Brightness** tile becomes a full-width slider (sent when released, `0` turns the light off). It stays in place, greyed, while the light is off, so the layout does not move. On by default on the recessed spotlights, off on the other lights.

With a `light` entity the card shows **On / Off** (and **Colour** on the colour bulb); a `switch` or `input_boolean` works too, as does a power sensor alone (above `threshold`, default 1 W = on).

## Side layout and effects

<p align="center"><img src="../1150-lamp-side-layout.gif" width="720" alt="Three lamp cards with the drawing on the left, the name and buttons on the right, a full-width brightness slider and an effect tile"></p>

On every light card:

- `illustration_position`: `center` (default), `left` or `right`. With `left` / `right`, a smaller drawing sits beside the name, the status and the buttons (icons only). The brightness slider, the palette and the tiles go below, over the full width. `illustration_size` still changes the size of the drawing; `slider_position` is not used. Ignored with `compact: true` or when `tiles_position` is set.
- `show_effect` (default `false`): an **Effect** tile with the current effect. A tap opens the `effect_list` of the light, and a choice calls `light.turn_on` with that effect. The tile is hidden when the light has no effects. With `entity_bulb`, the effects are those of the bulb.

```yaml
type: custom:appliance-desk-lamp-card
entity: light.hue_go
model: hue_go_white
illustration_position: left
brightness_slider: true
color_palette: true
show_effect: true
```

## Comfortable on a phone

<p align="center"><img src="../1150-lamp-palette-toggle.gif" width="720" alt="Three lamp cards with large colour swatches, the current colour circled, a full-width slider below the drawing and a single power button"></p>

- `slider_position: below`: with `brightness_slider: true`, the slider leaves the drawing and takes the full width of the card, just below it. The other values are `bottom` (default, in the drawing), `left` and `right`.
- `power_toggle` (default `false`): one power button instead of **On** and **Off**. It shows the state, lights up when the lamp is on, and switches to the other state.
- `title_tap_action` (default: nothing): action when tapping the name or the status, apart from `tap_action`, which stays on the drawing. Same values: `more-info`, `toggle`, `navigate`, `url`, `perform-action`, `none`. `confirm_action` applies to it too. For example, tap the drawing to switch the lamp and its name to open the Home Assistant dialog:

  ```yaml
  tap_action: { action: toggle }
  title_tap_action: { action: more-info }
  ```

- `show_power_buttons: false`: hides the power buttons (or the single one) and keeps the **Colour** button. Use it with `tap_action: { action: toggle }`, to switch the light by tapping the drawing.
- The palette (`color_palette: true`) stays open after a choice, until the **Colour** button is tapped again. It has large swatches, spread over the width of the card, whites and colours in two groups. The current colour of the light is circled when it is close to one of the swatches. With `compact: true`, the swatches stay small.

```yaml
type: custom:appliance-desk-lamp-card
entity: light.varmblixt
model: ikea_varmblixt
brightness_slider: true
slider_position: below
color_palette: true
power_toggle: true
```

## Options

`device`: choose the device (or several) and the card finds the entities by itself: `entity_power`, `entity_energy`, `entity`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

- `entity` (light, switch or input_boolean)
- `entity_power`, `entity_energy`
- `entity_bulb` (optional, a `light`): **two devices on one card**. `entity` (a relay, a switch or a light) keeps the on / off buttons, the status, the tap action and the power / energy tiles, while `entity_bulb` (the smart bulb behind it) provides the **brightness** (slider and tile), the **colour** (glow, colour button and palette) and receives the brightness and colour commands. Without it, everything comes from `entity`
- `image` (URL of your own photo, e.g. `/local/my-lamp.png`, ideally a cut-out PNG with a transparent background): replaces the drawing. It is dimmed when off, lit according to the light brightness when on, with a glow in the bulb colour
- `illustration_background: none` (or the **Transparent drawing background** checkbox, `illustration_transparent: true`): removes the dark rounded background behind the drawing so the light sits directly on the dashboard (default: dark background, as before). The glow is drawn for dark backgrounds, so it is softer on a light dashboard
- `image_off` / `image_on`: two distinct photos instead of one. The "on" photo fades in with the brightness over the "off" photo. In the visual editor they are an **upload picker** (from your phone or computer). If only one is set, `image` is used for the other
- `image_background` (default false): keeps the dark rounded background of the card behind your photo (same look as the drawn bulbs); the glow then stays inside it
- `image_min` (0-100, default 0): minimum lighting of the photo, **also when the light is off**, so a dark photo stays recognisable (0 = very dark when off, as before); when on, it is the floor at a very low dimmer
- `image_max` (0-100, default 100): caps how much the photo is lit, as a % of the light level (e.g. `60` = the photo never gets brighter than at 60 %)
- `glow_max` (0-100, default 100): same for the glow around the photo (`0` = no glow)
- `color` (RGB, e.g. `[255, 180, 90]`, or a CSS colour)
- `follow_light_color` (default true)
- `color_cycle` (colour bulb, default false)
- `presets` (list of RGB colours for the Colour button and the palette, e.g. `presets: [[255, 0, 0], [0, 255, 0], [0, 0, 255]]`)
- `color_palette` (default false): on any light card whose entity supports colour or colour temperature, the **Colour** button opens a **palette**: a warm / neutral / cold white (if the light has a colour temperature) and the RGB `presets` colours (if it supports colour). One tap turns the light on with that colour. The palette stays open to try other colours, until the **Colour** button is tapped again
- `multicolor` (Christmas tree, default true)
- `threshold` (W, without an entity)
- `tap_action` / `hold_action` (tap / hold 0.5 s on the illustration): `more-info`, `toggle`, `navigate`, `url`, `perform-action`, `none`. Default: tap opens the more-info of `entity`
- `compact` (default false): smaller paddings, title and buttons, and the illustration area fills the remaining height; `illustration_size` below 100 % shrinks the drawing inside it (the area keeps its place, so the layout does not move). For small fixed slots (e.g. Drag and Drop Card)
- `animations`, `show_status`, `show_controls`, `show_power_buttons` (default true; false hides On / Off and keeps **Colour**), `show_button_labels` (default true; false = icons only), `show_brightness`, `show_effect` (default false), `show_power`, `show_energy`
- `language: fr|en|de|it|es|nb|nl|pl|ro|ru|sr|sr-Latn`

## GU10 spot shape (colour bulb)

<p align="center"><img src="../1010-gu10.gif" width="720" alt="Three colour bulb cards with the GU10 spot shape, lighting up in colour"></p>

On the **colour bulb** card, `shape: gu10` draws a GU10 spot (base with its two pins at the top, white housing, lens and beam pointing down) instead of the E27 pear bulb, for any brand. The lens and the beam take the live colour and brightness of the light, and the **Colour** button, the colour cycle and the brightness slider work as usual. For a photo of the Philips Hue GU10, use `model: hue_gu10` instead (`model` wins over `shape`).

```yaml
type: custom:appliance-color-bulb-card
entity: light.fireplace_spot_1
shape: gu10
```

## Philips Hue bulbs (photo)

<p align="center"><img src="../doors-windows-hue-v2.gif" width="720" alt="Motorised window, sliding door with two opening sensors, and two Philips Hue bulbs, off then on"></p>

On the **bulb** and **colour bulb** cards, `model` replaces the drawing with a cut-out photo of a Philips Hue bulb. Off, the bulb shows its frosted diffuser; on, the diffuser takes the colour of the light (warm white, colour temperature or colour) and lights up with the brightness, with a glow around the bulb.

| `model` | Bulb |
|---|---|
| `hue_white` | Hue White A60 (E27) |
| `hue_candle` | Hue White ambiance candle (E14) |
| `hue_color` | Hue White and color ambiance A60 (E27) |
| `hue_gu10` | Hue GU10 spot |
| `hue_filament` | Hue Filament globe G125 |

```yaml
type: custom:appliance-color-bulb-card
entity: light.living_room
model: hue_color
```

`image` (your own photo) wins over `model`. `image_min` / `image_max` / `glow_max` work the same way (with a model, `image_min` is 60 % by default so a bulb that is off stays recognisable).

## Example

```yaml
type: custom:appliance-pendant-cluster-card
name: Kitchen island
entity: light.kitchen_island
entity_power: sensor.kitchen_island_power
```

```yaml
type: custom:appliance-chandelier-card
entity: light.dining_room
follow_light_color: false
color: [255, 190, 110]
```

## UniFi Floodlight

All UniFi devices with a drawing: [UniFi](../unifi.md).

`custom:appliance-garden-spotlight-card` with `model: unifi_floodlight` draws the UniFi Floodlight.

These are animated drawings, not photos, in the only colour the products are sold in. The device never changes shape, size or place: only its lights, its moving part and the marks around it change. List the other entities of the device in `indicators`: the card finds out by itself what each one is, a click on a mark opens it, and the marks are larger when there are only a few. Works with [UniFi Protect](https://www.home-assistant.io/integrations/unifiprotect/) (checked against Home Assistant 2026.12).

| Home Assistant | Option | What changes in the picture |
|---|---|---|
| Light: off, on, brightness | `entity` | LEDs out, or lit with a beam as strong as the brightness |
| Motion | `indicators` | grey walker, or orange walker, sensor lit and waves |
| Is dark | `indicators` | sun, or blue moon |
| Flood light | `indicators` | lamp struck out, or lit |
| Light mode: motion, motion when dark, when dark, manual | `indicators` | walker and lamp, walker and moon, moon and lamp, hand lever |
| Status light | `indicators` | light of the lamp and mark blue, or out and struck out |
| SSH | `indicators` | terminal over a green or grey switch |
| Motion sensitivity, auto shut-off time | `indicators` | ramp or clock with the figure |
| Paired camera | `indicators` | camera with its name, struck out for none |
| any of them: unavailable | | grey dashed box with a cross; the device itself turns dark when its main entity is unavailable |
| any of them: unknown | | yellow dotted box with a question mark |

```yaml
type: custom:appliance-garden-spotlight-card
model: unifi_floodlight
entity: light.drive_floodlight
indicators:
  - binary_sensor.drive_floodlight_motion
  - binary_sensor.drive_floodlight_is_dark
  - select.drive_floodlight_light_mode
```

### Pool spots

<p align="center"><img src="../pool-spot.gif" width="360" alt="Pool spots card: off, white, blue, green, violet and orange light"></p>

## Philips Hue lamps

Use the `light` entity from the [Hue integration](https://www.home-assistant.io/integrations/hue/). The illustration uses the reported brightness and single colour or colour temperature. It does not infer individual gradient zones.

| Card | `model` |
| --- | --- |
| `appliance-floor-lamp-card` | `hue_signe_floor_black`, `hue_signe_floor_white` |
| `appliance-desk-lamp-card` | `hue_signe_table_black`, `hue_signe_table_white`, `hue_bloom_black`, `hue_bloom_white`, `hue_go_white`, `hue_go_table_white`, `hue_go_table_black` |

Leave `model` unset for the original drawing. Custom images still take precedence.

### Which Hue Go?

Use `hue_go_white` for the tilted bowl. For the upright **Hue Go portable table lamp**, choose `hue_go_table_white` (sage grip) or `hue_go_table_black` (grey grip). The luminous rim, light below the shade and reflection on the base follow the colour and brightness of the light.

```yaml
type: custom:appliance-desk-lamp-card
model: hue_go_table_white
entity: light.hue_go
color_palette: true
brightness_slider: true
slider_position: right
```

The on/off buttons control `entity`. If a separate switch supplies power, set `entity` to the switch and `entity_bulb` to the light for colour and dimming.

## IKEA VARMBLIXT

<p align="center"><img src="../1150-ikea-varmblixt.gif" width="380" alt="IKEA VARMBLIXT smart donut lamp: off, warm white, then several colours and brightness levels"></p>

`model: ikea_varmblixt` on `appliance-desk-lamp-card` shows the smart VARMBLIXT « donut » lamp as a cut-out photo. The whole glass takes the colour of the light, with a glow that follows the brightness. Add `color_palette: true` to pick a colour or a white on the card.

```yaml
type: custom:appliance-desk-lamp-card
model: ikea_varmblixt
entity: light.varmblixt
color_palette: true
brightness_slider: true
```

[← All cards](../../README.md#the-cards)

## Ring Smart Lighting

`model` draws a Ring light, with the states of [ring-mqtt](https://github.com/tsightler/ring-mqtt): on the garden spotlight card for the outdoor lights, on the bulb card for the A19 bulb.

| `model` | Ring product | `finish` (the first one is the default) |
|---|---|---|
| `ring_pathlight` | Pathlight Battery | black |
| `ring_pathlight_solar` | Solar Pathlight | black |
| `ring_steplight` | Solar Steplight | `black`, `white` |
| `ring_spotlight` | Smart Lighting Spotlight Battery | `black`, `white` |
| `ring_floodlight` | Smart Lighting Floodlight Wired | `black`, `white` |
| `ring_a19` | A19 Smart LED Bulb (`light-bulb` card) | white |

```yaml
type: custom:appliance-garden-spotlight-card
model: ring_pathlight
entity: light.drive_pathlight
entity_motion: binary_sensor.drive_pathlight_motion
entity_duration: number.drive_pathlight_duration
entity_battery: sensor.drive_pathlight_battery
entity_tamper: binary_sensor.drive_pathlight_tamper
entity_info: sensor.drive_pathlight_info
```

| State | On the drawing |
|---|---|
| `entity` | lamp and beam lit, as bright as the light |
| `entity_motion` | detector in blue with waves |
| `entity_duration` | stopwatch, fuller for a longer time, crossed out at 0 |
| `entity_battery` | battery filled to its level: green, orange below 50 %, red and blinking when low, with a bolt while it charges (`batteryStatus` of `entity_info`) |
| `entity_tamper` | closed case in green, open case in red and blinking when the device was opened or removed |
| `entity_info` | *Info* sensor of ring-mqtt: radio waves in green, red and crossed out when the connection is lost |

An entity that is `unknown` shows its sign with a question mark, an `unavailable` one with a red cross, and the device turns grey when its main entity gives nothing. The signs only show for the entities you set. The device never moves or changes size with a state.

A lighting group of ring-mqtt has a light and a motion entity: any of these models shows it.

### Shelly exact light and controller models

See [Shelly lighting scope and sources](shelly-lighting.md) for model keys, physical finishes, verified device-specific capabilities, firmware caveats and held candidates. The dimmer artwork depicts the controller itself with an external reported-level bar, not the connected bulb or a claimed hardware LED. Use individual HA light entities for outputs.

### Shelly Wave exact front models

See [Shelly Wave input, dimmer and sensor catalogue closure](shelly-wave-light-dimmers.md) for exact model alias scope, actual entity capability and source evidence.
## SONOFF lighting models

See [SONOFF lighting model range](sonoff-lighting.md) for exact model choices and real HA capability requirements.

[SONOFF B05-B-A60 reported RGB and brightness](../sonoff-b05-b-a60.gif) — simulated Home Assistant states, including loss of data and recovery.

[Consolidated native actual rendered lights / reported-state transition preview](../lights-verified-category.gif) (simulated HA entity data; not real hardware testing).
