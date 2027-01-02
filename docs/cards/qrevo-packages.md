# Roborock Qrevo US packages

Choose one of these five additional front views on the existing [robot vacuum card](robots.md). The station and robot are separate static drawings at different scales. Their placement never implies docking, charging, tank contents, attachment position or station activity.

```yaml
type: custom:appliance-robot-vacuum-solo-card
entity: vacuum.example
entity_battery: sensor.example_battery
model: roborock_qrevo_edge_white
show_buttons: true
```

Replace the example IDs with your [Roborock integration](https://www.home-assistant.io/integrations/roborock/) entities. Omit the battery line if no percentage sensor exists. A configured image replaces the illustration.

![Built card with six synthetic state examples](../qrevo-states.gif)

[Compact reduced-motion examples at 160 pixels](../qrevo-compact.png). Qrevo S Black appears twice to show idle and returning. No live account, hardware or personal data was used.

## Exact package references

Select the actual US package manually. Each SKU links to Roborock's product listing and factory photographs. Color describes the casing. The images simplify the surface details and remove branding.

| Picker key | US reference | Front and station |
|---|---|---|
| `roborock_qrevo_s_black` | [RR-Qrevo5S-M1-BY](https://us.roborock.com/products/roborock-qrevo-s-vacuum?variant=40998206111862) | Black, turret and rectangular front sensor, black fluted station |
| `roborock_qrevo_s_white` | [RR-Qrevo0S-M1-BY](https://us.roborock.com/products/roborock-qrevo-s-vacuum?variant=40998206144630) | White, turret and rectangular front sensor, white fluted station |
| `roborock_qrevo_edge_white` | [RR-QrevoEdge0-M2](https://us.roborock.com/products/roborock-qrevo-edge?variant=41812971487350) | White, central lens and contrasting gray lower fascia on Dock 3.0 |
| `roborock_qrevo_slim_black` | [RR-QrevoSlim5-M1](https://us.roborock.com/products/roborock-qrevo-slim?variant=41652668694646) | Black low-profile housing without turret, broad sensor surround and textured Dock 3.0 |
| `roborock_qrevo_maxv_white` | [RR-QRevoMaxV0-M1](https://us.roborock.com/products/roborock-qrevo-maxv?variant=40697369395318) | White, central lens and white lower panel on Dock 2.0 |

Qrevo S Pro, Edge 2, Edge 5V1, other finishes and regional bundles require independent references. None is mapped to these drawings. The earlier Qrevo Curv overhead selection remains separate.

## Evidence and limits

Owner reports document HA use by model. They do not establish reliable operation across all firmware versions or identify finish from telemetry.

- [Qrevo S](https://github.com/home-assistant/core/issues/166603#issuecomment-4135422228) was reported working locally. A [separate report](https://github.com/home-assistant/core/issues/181952) documents unavailable entities.
- [Qrevo Edge](https://github.com/home-assistant/core/issues/167190) exposed a vacuum error sensor with an untranslated value.
- [Qrevo Slim](https://github.com/home-assistant/core/issues/148815#issuecomment-3217716964) worked before an integration failure. [Temporary disconnects](https://github.com/home-assistant/core/issues/125169#issuecomment-2629310953) were also reported.
- [Qrevo MaxV](https://github.com/home-assistant/core/issues/160182#issuecomment-4598464350) reported delayed updates.

The card follows the mapped vacuum's [reported activity](https://github.com/home-assistant/core/blob/519d9d22e6aeb8830f12d45400016d280f2170b1/homeassistant/components/roborock/vacuum.py#L48-L85). Several activities including charging and washing map to docked. Only a literal charging state shows the lightning symbol. A docked reading stays docked. The independent [battery sensor](https://github.com/home-assistant/core/blob/519d9d22e6aeb8830f12d45400016d280f2170b1/homeassistant/components/roborock/sensor.py#L228-L234) must report 0–100 percent. Unknown and unavailable states clear that reading and disable controls.

Only the separate dashboard ring moves. Cleaning pulses green and returning advances blue dashes. Other state glyphs remain still. The ring pauses outside the viewport margin. Reduced motion or `animations: false` disables the effect. Existing [Start, Pause and Dock guards](roborock-packages.md#reported-state-and-controls) require matching [vacuum feature flags](https://github.com/home-assistant/core/blob/519d9d22e6aeb8830f12d45400016d280f2170b1/homeassistant/components/roborock/vacuum.py#L147-L161) and eligible states. No new commands are added.
