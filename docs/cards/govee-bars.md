# Govee light bars

Choose a finish in the LED strip card and map the **single light** for the pair. The [Home Assistant Govee lights local integration](https://www.home-assistant.io/integrations/govee_light_local/) lists H6046, H6047 and H6056. Use a device with LAN Control enabled and working in Home Assistant. The registry identifies the model family. Select the finish yourself using the product label or packaging.

| Selector | Product and finish | Manufacturer listing SKU |
| --- | --- | --- |
| `govee_h6046_white` | [TV light bars](https://us.govee.com/products/govee-rgbic-tv-light-bars-for-55-75-inch-tvs), white | H6046102 |
| `govee_h6046_black` | TV light bars, black | H6046112 |
| `govee_h6047_standard` | [Gaming light bars with controller](https://us.govee.com/products/refurbished-govee-rgbic-wi-fi-gaming-light-bars-with-smart-controller-1), standard edition | H6047181-ZY-US-T |
| `govee_h6056_silver` | [Flow Plus](https://us.govee.com/products/govee-rgbicww-light-bar), silver | H6056181 |
| `govee_h6056_black` | Flow Plus, black | H6056111 |

The original vector fronts use the variant images on those listings. The H6047 reference is the standard refurbished listing. Its controller is decorative.

```yaml
type: custom:appliance-led-strip-card
model: govee_h6056_silver
entity: light.living_room_bars
```

## Reading the illustration

Both diffusers share the light's current colour and brightness. The [Core 2026.12.4 manifest](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/govee_light_local/manifest.json) pins [govee-local-api 3.3.1](https://pypi.org/project/govee-local-api/3.3.1/). Its `light_capabilities.py` entries for all three families support RGB, colour temperature and brightness. The [light entity](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/govee_light_local/light.py#L81-L174) provides one active RGB or Kelvin value. Kelvin is approximated on screen. The renderer also accepts explicitly supported HS and xy reports.

A scene name can appear as text. It cannot establish segment colours. The local light entity supplies no current per-segment array, so neither a second colour nor a moving gradient is drawn. Missing valid colour or brightness leaves the diffuser unlit. Check the badge for actual power and availability. Existing controls follow the mapped entity's capabilities.

## Synthetic browser previews

![Five light bar finishes at 320 pixels each](../govee-bars-320.png)

![Five light bar finishes at 160 pixels each](../govee-bars-160.png)
