# Electric toothbrush

`custom:appliance-toothbrush-card`

<p align="center"><img src="../974-toothbrush.gif" width="444" alt="Electric toothbrush card"></p>

**Electric toothbrush** (SVG drawing) standing on its charger, made for the **Oral-B** integration of Home Assistant (Bluetooth).

- **Brushing**: the brush screen shows the mouth sectors (done in green, the current one blinking) and the progress towards the brushing goal; the light ring takes the pressure color (green: good, red: too much, white: too little) and the head vibrates. On the side: the brushing time in large type against the goal (`target_seconds`, 2 min), with one mark per sector.
- **Charging**: the screen shows the battery with a lightning bolt and the charger glows blue.
- **Idle / standby**: the battery in large type (orange at 25 % or less, red at 10 % or less) and the time of the last brushing.
- **Out of range**: when Home Assistant no longer receives the brush (Bluetooth).

Pick the **device** (or only the state entity): the other entities of the same brush are found automatically (state, time, sector, number of sectors, mode, pressure, battery, signal), whatever the language of their names. Each entity can still be set by hand.

Mode and pressure use the Home Assistant translations. Tiles: battery, brushing time (last brushing at rest), mode, pressure, sector, signal (hidden by default).

## Oral-B model-specific fronts (read-only)

<p align="center"><img src="../oralb-native-fronts.gif" width="650" alt="Actual card renders: iO4 Lavender, iO5 Grayish Blue, iO9 Sapphire Blue and Genius 9000 Rose Gold, running, charging, idle, off, assumed and unavailable"></p>

Set `model` to choose the exact front model and cosmetic finish. The existing generic toothbrush (without `model`) retains its current settings and illustration. The new models show battery percentage and reported brushing duration only; the small status marker **outside** the illustration pulses when HA reports `running` or `charging`. The handle, physical display, brush head, pressure ring and bristles are static; the card does not reconstruct mouth sectors, infer brush pressure or hygiene, depict a charger/dock, calculate time elapsed from the clock, or start the toothbrush. The duration may be retained from an earlier session. Changing a finish does not alter device discovery.

| Model | Model keys (finish-specific) |
| --- | --- |
| iO Series 4 | `oralb_io4_matte_black`, `oralb_io4_matte_white`, `oralb_io4_light_blue`, `oralb_io4_lavender` |
| iO Series 5 | `oralb_io5_matte_black`, `oralb_io5_white`, `oralb_io5_grayish_blue`, `oralb_io5_pink` |
| iO Series 6 | `oralb_io6_black_lava`, `oralb_io6_grey_opal`, `oralb_io6_pink_sand` |
| iO Series 7 | `oralb_io7_black_onyx`, `oralb_io7_white_alabaster` |
| iO Series 8 | `oralb_io8_black_onyx`, `oralb_io8_white_alabaster`, `oralb_io8_violet_ametrine` |
| iO Series 9 | `oralb_io9_black_onyx`, `oralb_io9_white_alabaster`, `oralb_io9_rose_quartz`, `oralb_io9_aqua_marine`, `oralb_io9_sapphire_blue` |
| iO Series 10 | `oralb_io10_cosmic_black`, `oralb_io10_stardust_white`, `oralb_io10_lunar_gold`, `oralb_io10_eclipse_gold` |
| Genius 8000 | `oralb_genius_8000_white` |
| Genius 9000 | `oralb_genius_9000_black`, `oralb_genius_9000_white`, `oralb_genius_9000_rose_gold` |
| Genius X | `oralb_genius_x_black`, `oralb_genius_x_white` |

### Data source and configuration

HA's [Oral-B BLE integration](https://www.home-assistant.io/integrations/oralb/) uses [oralb-ble](https://github.com/Bluetooth-Devices/oralb-ble/blob/9baae1d6364bd0f4321cf406ea130851cef8de8f/src/oralb_ble/parser.py). Its device identifiers identify iO4/iO5 separately; other iO models share the generic iO family identifier, including an iO10 advertisement fixture. Genius 8000/9000 use the D701 advertising family; Genius X uses D706. The exact finish, exact model within an advertising family, and mode/health/position are **not** inferred by the card. A Bluetooth adapter/proxy and compatible firmware are required; battery requires active Bluetooth communication and some brushes do not report every value while in use. These are original cosmetic fronts and software fixture tests, not live per-model hardware validation.

The [HA manifest](https://github.com/home-assistant/core/blob/0711578d64602bae329ea2f99713f9348ad742b2/homeassistant/components/oralb/manifest.json) pins oralb-ble 1.1.3. [Parser fixtures](https://github.com/Bluetooth-Devices/oralb-ble/blob/9baae1d6364bd0f4321cf406ea130851cef8de8f/tests/test_parser.py) cover iO 4 (52), iO 5 (53), iO 6 through 10 (shared family codes 48, 49, 50, 54), and Genius 8000/9000 (D701, codes 32–34). Genius X has [an HA owner report](https://github.com/home-assistant/core/issues/88009#issuecomment-1428203271) and D706 codes 112–114 and 117–119 in the parser. These codes identify families, not individual finishes. No session timestamp is inferred from HA update time.

The HA [sensor implementation](https://github.com/home-assistant/core/blob/0711578d64602bae329ea2f99713f9348ad742b2/homeassistant/components/oralb/sensor.py) exposes the enum with translation key `toothbrush_state`, battery with device class `battery`, and elapsed time with device class `duration` (seconds). Native fronts support seconds, minutes, or hours for the duration sensor and strict numeric 0–100% battery. The integration deliberately uses assumed state for dormant BLE devices; assumed state is shown as Unknown, with no animation; assumed battery or duration is shown as `--`. Unknown or unavailable telemetry is never replaced by an invented value. Reduced motion and `animations: false` turn the cue off.

The device selector scopes discovery to one Oral-B device. Manual `entity_state`, `entity_battery`, and `entity_time` override discovery (including explicit `false`); when multiple brushes exist the device must be selected or mapped explicitly. Additional actuator controls and custom action overrides are not supported on the model-specific read-only fronts. Other options: `name`, `labels`, `illustration_size`, `transparent`, `show_status`, `show_battery`, `show_time`, `animations`, `language`.

```yaml
type: custom:appliance-toothbrush-card
model: oralb_io9_sapphire_blue
device: 0123456789abcdef0123456789abcdef
# Optional exact entity overrides:
# entity_state: sensor.io_series_toothbrush_state
# entity_battery: sensor.io_series_battery
# entity_time: sensor.io_series_brushing_time
```

### Appearance evidence and bounded scope

- [Oral-B US electric toothbrush catalogue](https://oralb.com/en-us/products/electric-toothbrushes/electric-toothbrushes/) and OEM iO [4](https://cdn11.bigcommerce.com/s-2idmiil7bp/images/stencil/original/content/eureka/compare-io/desktop/io-product-images/compare-io4.png), [5](https://cdn11.bigcommerce.com/s-2idmiil7bp/images/stencil/original/content/eureka/compare-io/desktop/io-product-images/compare-io5.png), [6](https://cdn11.bigcommerce.com/s-2idmiil7bp/images/stencil/original/content/eureka/compare-io/desktop/io-product-images/compare-io6.png), [7](https://cdn11.bigcommerce.com/s-2idmiil7bp/images/stencil/original/content/eureka/compare-io/desktop/io-product-images/compare-io7.png), [8](https://cdn11.bigcommerce.com/s-2idmiil7bp/images/stencil/original/content/eureka/compare-io/desktop/io-product-images/compare-io8.png), [9](https://cdn11.bigcommerce.com/s-2idmiil7bp/images/stencil/original/content/eureka/compare-io/desktop/io-product-images/compare-io9.png) and [10](https://cdn11.bigcommerce.com/s-2idmiil7bp/images/stencil/original/content/eureka/compare-io/desktop/io-product-images/compare-io10.png) comparison photos; iO4 [official four-finish promotional photo](https://cdn11.bigcommerce.com/s-gh916pkr86/content/deal-template/deals-tiles/2025-october-deals-io4-lavender-30.png). Light Blue is a descriptive name for the visibly distinct blue iO4 finish.
- [Oral-B UK iO5](https://www.oralb.co.uk/en-gb/products/electric-toothbrushes/oral-b-io5-electric-toothbrush-zipper-case?variation=18002304), [Oral-B UK iO6](https://www.oralb.co.uk/en-gb/products/electric-toothbrushes/oral-b-io6-black-lava-electric-toothbrush), [iO10 Lunar Gold](https://www.oralb.co.uk/en-gb/products/electric-toothbrushes/oral-b-io10-lunar-gold-special-edition-electric-toothbrush?variation=17342850) and [Eclipse Gold official front photo](https://images.ctfassets.net/bvfblnbzfyak/6z9ZbCucW6mV1UBQcp1eTW/4c622c08de1fc272087a9f91e191df9e/8700216996273_PI.png).
- [P&G Genius launch](https://pgnewsroom.de/pressemeldungen/pressemitteilung-details/2016/Oral-B-GENIUS-Die-weltweit-erste-elektrische-Zahnbrste-mit-Durchblick-2bfed042c/default.aspx) documents the 8000 White, 9000 White/Black and common front shell; [OEM front photo](https://s26.q4cdn.com/318214222/files/doc_multimedia/2016/02/1/Oral-B_GENIUS_Product_Shot%40lowres.png). [P&G Genius 9000 Rose Gold release](https://pgnewsroom.de/pressemeldungen/pressemitteilung-details/2017/Intelligent-und-strahlend-schn-Oral-B-glnzt-in-der-neuen-trendigen-Farbvariante-Rosgold/default.aspx) and [OEM front photo](https://s26.q4cdn.com/318214222/files/doc_multimedia/2017/09/1/Oral_B_0%40lowres.png) show the distinct white body with rose-gold facial insert. [Oral-B Genius X black/white official twin pack](https://oralb.com/en-us/products/oral-b-genius-x-rechargeable-electric-toothbrush-twin-pack-black-and-white/) and [Genius X White](https://oralb.com/en-us/products/electric-toothbrushes/genius-x-limited-rechargeable-electric-toothbrush-white/). Shared geometry is deliberate where OEM evidence shows a common front shell.
- Scope is verified UK/US/European model/finish examples, not the worldwide Oral-B catalogue. Smart Series 4000/6000/7000, Genius 10000, Triumph V2, Genius X Rose Gold and any other finishes are held until exact marketed front/finish evidence is confirmed. The generic card remains available.

## Generic card options

- `device`: the Oral-B device (entities found automatically)
- `entity_state`, `entity_battery`, `entity_time`, `entity_sector`, `entity_sectors`, `entity_mode`, `entity_pressure`, `entity_signal`: set an entity by hand (any brush, not only Oral-B: the state is read as `running` / `charging` / `idle` / `sleeping` / `off`)
- `target_seconds`: brushing goal (default 120)
- `name`, `labels`, `icons`, `illustration_size` (%), `transparent: true`
- `show_status`, `show_battery`, `show_time`, `show_mode`, `show_pressure`, `show_sector`, `show_signal` (default false), `animations`
- `tap_action`, `hold_action`, `extra_tiles`, `language`

## Example

```yaml
type: custom:appliance-toothbrush-card
name: iO Series 9
device: 0123456789abcdef0123456789abcdef
```

Without the device, by entities:

```yaml
type: custom:appliance-toothbrush-card
entity_state: sensor.io_series_6_7_9512
entity_battery: sensor.io_series_9512_batterie
```


[← All cards](../../README.md#the-cards)
