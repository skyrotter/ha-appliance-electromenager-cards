# Creality K1 series with Moonraker

Use the existing [3D printer card](printer-3d.md) with a K1-series printer **already connected to a compatible Moonraker host**. The card reads Home Assistant sensors. Stock Creality connectivity by itself is insufficient.

![Actual cards with synthetic Moonraker data, from standby through printing, pause, completion and loss of availability](../creality-k1-moonraker.gif)

## Select the chassis

The default illustration faces forward. Set `view: side` in YAML for an angled view. The cover images, parts diagrams and basic parameters in the linked sources describe the original frames. Finish names describe the illustrated trim.

| OEM reference | Model key | W × D × H in mm | Finish | OEM Klipper configuration |
|---|---|---|---|---|
| [K1](https://wiki.creality.com/en/k1-flagship-series/k1/quick-start-guide/user-manual) | `creality_k1_svg` | 355 × 355 × 480 | Graphite, clear raised lid | [K1](https://github.com/CrealityOfficial/K1_Series_Klipper/tree/e09f36e6ada60e5467b0bef731a96263b5d8095b/config/K1_CR4CU220812S12) |
| [K1C](https://wiki.creality.com/en/k1-flagship-series/k1c/user-manual) | `creality_k1c_svg` | 355 × 355 × 482 | Silver-grey trim, dark glass | [K1C](https://github.com/CrealityOfficial/K1_Series_Klipper/tree/e09f36e6ada60e5467b0bef731a96263b5d8095b/config/K1C_CR4CU220812S12) |
| [K1 Max](https://wiki.creality.com/en/k1-flagship-series/k1-max/quick-start-guide/users-manual) | `creality_k1_max_svg` | 435 × 462 × 526 | Graphite, low-profile lid | [K1 Max](https://github.com/CrealityOfficial/K1_Series_Klipper/tree/e09f36e6ada60e5467b0bef731a96263b5d8095b/config/K1_MAX_CR4CU220812S12) |
| [K1 SE](https://www.creality.com/products/creality-k1-se-3d-printer) | `creality_k1_se_svg` | 355 × 355 × 482 | Silver rails, graphite open frame | [K1 SE](https://github.com/CrealityOfficial/K1_Series_Klipper/blob/e09f36e6ada60e5467b0bef731a96263b5d8095b/config/K1_SE_CR4CU220812S12/printer.cfg#L171-L219) |

The K1 SE follows the [manufacturer's front photograph](https://cdn.creality.com/product-detial/us/creality-k1-se-3d-printer/d45b572972136a4e0d87ed42e59d2df7.jpg) and [specification table](https://cdn.creality.com/product-detial/us/creality-k1-se-3d-printer/66c72e843fcf970d428fc14accb601f5.jpg). Its open frame has no glazed door or lid. Select this profile manually only when the same printer already exposes the Moonraker sensors below. The firmware configuration identifies the extruder and heated bed. It does not establish that a stock machine exposes Moonraker to Home Assistant.

[Compact and normal renders](../creality-k1-se-states.png) · [Reduced-motion renders](../creality-k1-se-reduced.png). Both show synthetic printing, paused and unavailable reports. No physical printer was tested.

Newer revisions and CFS conversions are outside these references. The existing K2, K2 Pro and K2 Plus choices retain their original mappings.

## Map one printer

The [K1 community host guide](https://github.com/Guilouz/Creality-Helper-Script-Wiki/blob/5313e1a2d3c29a82d463d367b97c8fd4a009c602/docs/helper-script/moonraker-k1.md) documents Moonraker as an optional host component. Check that the [community Moonraker integration](https://github.com/marcolivierarsenault/moonraker-home-assistant) already exposes the following sensors on your device. Replace all example IDs.

```yaml
type: custom:appliance-printer-3d-card
model: creality_k1c_svg
entity: sensor.example_print_state
print_duration: sensor.example_print_duration
progress: sensor.example_progress
temperature: sensor.example_extruder_temperature
bed_temperature: sensor.example_bed_temperature
```

- Use [Print state](https://github.com/marcolivierarsenault/moonraker-home-assistant/blob/a74d51fb15398b6c74318f9dee07ca50dd06c889/custom_components/moonraker/sensor.py#L85-L93) from `print_stats.state`. The host's ready state cannot establish that a job is printing.
- Map [Print duration and Progress](https://github.com/marcolivierarsenault/moonraker-home-assistant/blob/a74d51fb15398b6c74318f9dee07ca50dd06c889/custom_components/moonraker/sensor.py#L204-L239) separately. Select the duration sensor manually. The strip shows elapsed printing time in hours, minutes and seconds. Accepted units are s, min and h. A missing value stays blank or displays a dash. Completion never forces 100%.
- Use [measured extruder and bed temperatures](https://github.com/marcolivierarsenault/moonraker-home-assistant/blob/a74d51fb15398b6c74318f9dee07ca50dd06c889/custom_components/moonraker/sensor.py#L759-L783) in °C or °F. Avoid heater targets. The card converts Fahrenheit to Celsius and hides stale readings when job state is unavailable or unknown.
- Only the separate job strip pulses during printing. The printer artwork stays still. Reduced motion and `animations: false` suppress the pulse and progress transitions. No motion, heater activity, lighting or physical screen state is inferred. The profiles issue no printer commands.
