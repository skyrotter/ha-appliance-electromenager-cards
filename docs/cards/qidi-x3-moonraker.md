# QIDI X 3 series with Moonraker

Choose an exact model on the existing [3D printer card](printer-3d.md) and map the sensors from one printer. Only use these profiles if your local Moonraker integration exposes the print state. The drawing does not establish connectivity.

```yaml
type: custom:appliance-printer-3d-card
model: qidi_x_max3_svg
entity: sensor.example_print_state
progress: sensor.example_progress
temperature: sensor.example_extruder_temperature
bed_temperature: sensor.example_bed_temperature
```

Replace the example entity IDs with your own. Omit any missing progress or temperature sensor. The card also supports selecting a single Moonraker device with unambiguous matching sensors.

![Six synthetic job states on the built card](../qidi-x3-states.gif)

[Compact stacked examples at 160 pixels](../qidi-x3-compact.png) use reduced motion. In the animated example, only the dashed outline below each printing machine advances. The fill represents reported percentage. The front screen, toolhead, bed and enclosure stay fixed. Use `animations: false` to stop the outline. The card honors reduced motion.

## Product and firmware references

The fronts are original drawings based on the linked product pages and [QIDI Studio model references](https://github.com/QIDITECH/QIDIStudio/tree/75478ed9937960818a81debeffef76e30096a7db/resources/profiles/X%203%20Series). Finish descriptions refer to visible factory surfaces. No alternate color, kit or accessory is assumed.

| Model key | QIDI reference | Distinguishing details | Manufacturer firmware |
|---|---|---|---|
| `qidi_x_max3_svg` | [X-Max 3](https://qidi3d.com/products/qidi-x-max-3) | Graphite, faceted silver lower sill, offset display, 553 × 553 × 601 mm chassis | [Print state and measurements](https://github.com/QIDITECH/QIDI_MAX3/blob/ec0932953b394552a4327e8682accf119795bacb/src/mks_printer.cpp#L417-L485) |
| `qidi_x_plus3_svg` | [X-Plus 3](https://qidi3d.com/pages/x-plus3) | Graphite front, raised clear lid, centered display and dark rounded door | [Print state and measurements](https://github.com/QIDITECH/QIDI_PLUS3/blob/d090d42fb20c679726bd519d2e89a55a7faa1051/src/mks_printer.cpp#L432-L500) |
| `qidi_x_smart3_svg` | [X-Smart 3](https://qidi3d.com/pages/x-smart3) | White rounded fascia, black edge and inset side handle | [Print state and measurements](https://github.com/QIDITECH/QIDI_SMART3/blob/2adb47605453561985d6cfd3089bd185a3f4e01d/src/mks_printer.cpp#L437-L505) |

X-Plus 3 and X-Smart 3 use approximate visual proportions. Their advertised build volumes describe the print space. No outer chassis measurements were derived from those volumes. Earlier X-Max, X-Plus and X-Smart generations and modified enclosures have no aliases here.

## What the card reads

The three manufacturer firmware sources above consume Moonraker objects. The community integration maps [print_stats.state](https://github.com/marcolivierarsenault/moonraker-home-assistant/blob/a74d51fb15398b6c74318f9dee07ca50dd06c889/custom_components/moonraker/sensor.py#L85-L94), [percentage progress](https://github.com/marcolivierarsenault/moonraker-home-assistant/blob/a74d51fb15398b6c74318f9dee07ca50dd06c889/custom_components/moonraker/sensor.py#L227-L242) and [actual extruder and bed temperatures](https://github.com/marcolivierarsenault/moonraker-home-assistant/blob/a74d51fb15398b6c74318f9dee07ca50dd06c889/custom_components/moonraker/sensor.py#L759-L790). Local API availability varies by firmware. An [X-Max 3 owner report](https://github.com/marcolivierarsenault/moonraker-home-assistant/issues/251) concerns camera configuration. It does not validate the three profiles on hardware. Tests used synthetic HA states.

The [QIDI state table](qidi-moonraker-models.md) applies. These three profiles hide measurements for unknown and unavailable jobs. They reject assumed or restored readings, mismatched device or platform metadata and temperature targets. No status implies heater operation. No button or service command is added.
