# Roborock Q7 Max+ and S8 Pro Ultra

Use the model picker on the [robot vacuum solo card](robots.md) to match the complete package. These original front views show a stationary dock and robot side by side at different scales. The Q7 Max+ has a ribbed bumper and a smoke-coloured upper bin on both tower finishes. The S8 Pro Ultra has a wide dark front sensor module and a RockDock Ultra with a recessed lower bay and notched ramp.

| Model key | German store variant | Factory package |
|---|---|---|
| `roborock_q7_max_plus_black` | [RRDE-Q7MAX+5-M2](https://de.roborock.com/products/roborock-q7-max-saug-und-wischroboter-mit-auto-entleerungsstation?variant=45781684748445) | Q7 Max+ black |
| `roborock_q7_max_plus_white` | [RRDE-Q7MAX+0-M2](https://de.roborock.com/products/roborock-q7-max-saug-und-wischroboter-mit-auto-entleerungsstation?variant=45781684781213) | Q7 Max+ white |
| `roborock_s8_pro_ultra_white` | [DE-S8ProUltra-W](https://de.roborock.com/products/roborock-s8-pro-ultra?variant=44641213218973) | S8 Pro Ultra white |

```yaml
type: custom:appliance-robot-vacuum-solo-card
model: roborock_q7_max_plus_white
entity: vacuum.example
entity_battery: sensor.example_battery
layout: compact
```

Select your own [Roborock integration](https://www.home-assistant.io/integrations/roborock/) vacuum and optional [percentage battery sensor](https://github.com/home-assistant/core/blob/519d9d22e6aeb8830f12d45400016d280f2170b1/homeassistant/components/roborock/sensor.py#L228-L234). Omit the battery mapping if unavailable. The finish is a manual choice. A custom image replaces the front.

A [Q7 Max+ owner](https://github.com/home-assistant/core/issues/117439) saw cleaning updates delayed by over 40 seconds. An [S8 Pro Ultra owner](https://github.com/home-assistant/core/issues/175400) confirmed a map entity on that model while reporting an issue with another vacuum. These reports establish model use with the integration. They do not confirm every firmware, control or battery entity. No live equipment was tested.

The symbol tracks [reported activity](https://github.com/home-assistant/core/blob/519d9d22e6aeb8830f12d45400016d280f2170b1/homeassistant/components/roborock/vacuum.py#L48-L85). Home Assistant groups charging and several station jobs under docked. Only a primary state of `charging` shows the bolt. The card never infers station work, travel or mop activity. Unknown or unavailable reports clear battery and controls. Restored and assumed states are ignored. Existing Start, Pause and Dock buttons require both eligible activity and the corresponding [feature flag](https://github.com/home-assistant/core/blob/519d9d22e6aeb8830f12d45400016d280f2170b1/homeassistant/components/roborock/vacuum.py#L147-L161).

## Synthetic browser previews

The cleaning ring pulses and the returning ring advances. Motion pauses offscreen and stops with reduced motion or `animations: false`.

![Six reported states at 320 pixels](../roborock-de-states.gif)

![Compact cards at 160 pixels with reduced motion](../roborock-de-compact.png)
