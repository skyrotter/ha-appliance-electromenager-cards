# Govee RGBICW Smart Floor Lamp Basic

Enable LAN Control and add the lamp to [Govee lights local](https://www.home-assistant.io/integrations/govee_light_local/) in Home Assistant. Select the **LED strip** card, choose the finish by its box label and map the individual light. The registry identifies the H6076 family only. Each card represents one lamp.

| UK one-pack | Factory finish | Selector |
| --- | --- | --- |
| [H6076213](https://cdn.shopify.com/s/files/1/0560/4730/4877/files/H6076_6e05335e-669b-42c2-bcd2-4c1502102b9a.png?v=1749022315) | Black | `govee_h6076_black` |
| [H6076283](https://cdn.shopify.com/s/files/1/0560/4730/4877/files/H6076_2439d575-47fb-40ce-a740-8c060019699f.png?v=1749022315) | Silver | `govee_h6076_silver` |
| [H6076293](https://cdn.shopify.com/s/files/1/0560/4730/4877/files/6076_98f901a1-057f-4dfc-9b5c-7673e850ff67.webp?v=1762151897) | Champagne | `govee_h6076_champagne` |

[Govee UK](https://uk.govee.com/products/govee-rgbicw-smart-corner-floor-lamp) lists these finishes and product images under H6076. The front drawings show the slim upright and circular foot. The glow illustrates a single colour sample. The packaging mentions Matter compatibility, but this view requires a `govee_light_local` registry entry with model ID `H6076`. Matter, groups and H6076A are excluded.

```yaml
type: custom:appliance-led-strip-card
model: govee_h6076_champagne
entity: light.your_floor_lamp
```

The [Core 2026.12.4 manifest](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/govee_light_local/manifest.json) pins [govee-local-api 3.3.1](https://github.com/Galorhallen/govee-local-api/blob/f01b5556bd870b824cd9028d63ddb5e9f694f0c9/src/govee_local_api/light_capabilities.py#L325-L328). The [light entity](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/govee_light_local/light.py#L81-L174) supplies brightness and either RGB or colour temperature (2700–6500 K, approximated on screen). A controller sample cannot establish the lamp’s current zones or prove whether an external scene is running. A reported scene appears as text with neutral artwork. Missing colour or brightness clears the glow. Restored, assumed and unavailable reports show no sample.

This view is read-only. Only the on badge pulses. Reduced motion or `animations: false` stops it. The examples below use synthetic reports in table order.

![RGB, Kelvin, effect and unavailable reports](../govee-floor.gif)

[160 px compact](../govee-floor-160.png) · [320 px normal](../govee-floor-320.png)
