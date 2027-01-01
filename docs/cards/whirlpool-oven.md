# Whirlpool native connected oven

These models use the official [Home Assistant Whirlpool Appliances integration](https://www.home-assistant.io/integrations/whirlpool/), with the [2026.12.4 Core implementation](https://github.com/home-assistant/core/tree/2026.12.4/homeassistant/components/whirlpool) and its pinned [Whirlpool sixth sense 2.2.0 library fixtures](https://github.com/abmantis/whirlpool-sixth-sense/tree/2.2.0/tests/data). The model revisions are kept exact. OEM marketing pages use the base model (omitting the service revision suffix); the specific HA revisions are documented or present in the pinned integration fixtures.

| Card | Model and region | Front reference | Model |
|---|---|---|---|
| Oven | WOS72EC0HS01, US stainless single wall oven | [Whirlpool OEM front/specification](https://www.whirlpool.com/content/dam/global/documents/202003/specification-sheet-wos72ec0hspecsheetv01.pdf), [pinned library fixture](https://github.com/abmantis/whirlpool-sixth-sense/blob/2.2.0/tests/data/oven_data.json) | `whirlpool_wos72ec0hs01` |

## Oven

Map the single oven cavity **state sensor** (not the cook mode select). The Core integration exposes standby, preheating and cooking; optional current temperature, target and cook mode are read for display only. Unknown cavity status never implies heat from temperature/target or watts; no estimated progress bar or remote command. Core's target temperature setter can actually start cooking when idle: this card never calls it.

```yaml
type: custom:appliance-oven-card
model: whirlpool_wos72ec0hs01
entity: sensor.oven_state
temperature: sensor.oven_current_temperature
target_temperature: number.oven_target_temperature  # optional, read only
program: select.oven_cook_mode  # optional, read only
```

Native models suppress the generic switch, unload and inferred cycle behaviour; any separately configured measured power/energy tiles remain separate readings. The existing generic and other manufacturer models are unchanged. Motion obeys reduced-motion and `animations: false`. Source and browser-fixture verification only; no real account or appliance was accessed or operated.

[← All cards](../../README.md#the-cards)
