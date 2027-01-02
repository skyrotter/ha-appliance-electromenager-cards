# Roborock US vacuum and dock packages

Choose the complete model and finish in the [robot vacuum card](robots.md). The two front portraits show the supplied station and robot side by side at separate scales. They stay in place even when Home Assistant reports docked. The original six overhead Roborock choices remain available.

```yaml
type: custom:appliance-robot-vacuum-solo-card
model: roborock_q8_max_plus_white
entity: vacuum.example
entity_battery: sensor.example_battery
show_buttons: true
```

Map the vacuum and, optionally, its percentage battery sensor from the [Home Assistant Roborock integration](https://www.home-assistant.io/integrations/roborock/). Replace both example IDs. Omit the battery line if no such sensor exists. A custom image replaces the built-in illustrations.

![Reported cleaning and returning states in the built card](../roborock-package-states.gif)

A dashboard symbol above the robot shows the primary vacuum state. The green cleaning ring pulses and the blue returning ring advances. All other symbols stay still. A lightning bolt requires an explicit charging state. Docked alone shows a check mark. Reduced motion or `animations: false` stops both rings. The robot and dock never move.

[Static normal layout at 320 pixels](../roborock-packages.png)

[Compact layout at 160 pixels with reduced motion](../roborock-packages-compact.png). These are synthetic examples rendered through the distributed card. The sixth example repeats Q5 Max+ to illustrate returning.

## Products and evidence

The links select the US store variants. The identifiers are retail SKUs. HA does not need to report the finish. Pick the artwork manually.

| Model key | US reference | Factory appearance |
|---|---|---|
| `roborock_q5_max_plus_black` | [RR-Q55MaxPlus-M1](https://us.roborock.com/products/roborock-q5-max-plus?variant=40978721669238) | Q5 Max+ black, dark two-section auto-empty tower |
| `roborock_q8_max_plus_black` | [RR-Q85MaxPlus-M1](https://us.roborock.com/products/roborock-q8-max-plus-robot-vacuum-and-mop-with-auto-empty-dock?variant=40137601843318) | Q8 Max+ black, ribbed dark upper cover, handle and metallic seam |
| `roborock_q8_max_plus_white` | [RR-Q80MaxPlus-M1](https://us.roborock.com/products/roborock-q8-max-plus-robot-vacuum-and-mop-with-auto-empty-dock?variant=40137601876086) | Q8 Max+ white, dark ribbed upper cover and white lower section |
| `roborock_s8_maxv_ultra_black` | [RR-S85MaxVUltraR-M1](https://us.roborock.com/products/roborock-s8-maxv-ultra?variant=40697576063094) | S8 MaxV Ultra black, broad RockDock Ultra with split top and graphite lower panel |
| `roborock_s8_maxv_ultra_white` | [RR-S80MaxVUltraR-M1](https://us.roborock.com/products/roborock-s8-maxv-ultra?variant=40697576095862) | S8 MaxV Ultra white, gray lower panel and dark ramp |

The Q5 Max+ owner [reported earlier successful use and subsequent setup errors](https://github.com/home-assistant/core/issues/159656). A Q8 Max+ owner [received room data with unresolved names](https://github.com/home-assistant/core/issues/166825). An S8 MaxV Ultra owner [saw SmartPlan settings in HA](https://github.com/home-assistant/core/issues/151633). These reports document model families. They do not certify every firmware, finish, service or accessory. No live device or account was used.

No white Q5 Max+ variant was listed in the reviewed US product record. The S8 MaxV Ultra Refill & Drainage package has different station geometry. It remains outside these profiles. The Q8 Max without the plus package and S8 Max Ultra without the V are separate products and have no aliases here.

## Reported state and controls

The pinned HA Core [activity mapping](https://github.com/home-assistant/core/blob/519d9d22e6aeb8830f12d45400016d280f2170b1/homeassistant/components/roborock/vacuum.py#L48-L85) maps several device activities to docked. A docked report alone says nothing about charging or station activity. The card uses the primary vacuum state, ignores accessory overrides and draws no mechanical movement, water, cleaning progress or physical indicators. Missing and unavailable entities clear battery readings and disable commands. [Battery](https://github.com/home-assistant/core/blob/519d9d22e6aeb8830f12d45400016d280f2170b1/homeassistant/components/roborock/sensor.py#L228-L234) requires a mapped sensor in percent, from 0 through 100.

Only the existing Start, Pause and Dock buttons are eligible. Each requires an enabled button layout, a mapped vacuum, an eligible state and its individual [advertised feature](https://github.com/home-assistant/core/blob/519d9d22e6aeb8830f12d45400016d280f2170b1/homeassistant/components/roborock/vacuum.py#L147-L161). Start is available from idle, docked or paused. Pause requires cleaning. Dock is available from idle, cleaning or paused. A missing capability hides its button and blocks direct calls. No other service is added.
