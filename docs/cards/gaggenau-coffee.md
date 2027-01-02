# Gaggenau 200/400 series connected coffee makers (UK)

The [official Home Assistant Gaggenau integration](https://www.home-assistant.io/integrations/gaggenau/) points to [Home Connect](https://www.home-assistant.io/integrations/home_connect/). Exact manufacturer model/finish evidence is below. Native coffee cards display only explicitly mapped actual operation state and connectivity; no generic plug-power heuristic or remote program start, heat or dispensing control. Optional read-only progress (%) and reported finish timestamp appear only during a reported run. Unknown or disconnected is unavailable; ready/finished, attention, delay, error and pause are still. An operation may be grinding, heating or rinsing, so its symbolic cycle cue is not a cup, water/milk level or drink flow. No live appliances were tested.

```yaml
type: custom:appliance-coffee-maker-card
style: gaggenau_cm450112
entity: sensor.coffee_operation_state
gaggenau_connectivity: binary_sensor.coffee_connectivity
gaggenau_progress: sensor.coffee_program_progress
gaggenau_finish_time: sensor.coffee_finish_time
```

### Coffee Maker (5 models)

| Model / OEM source | Series | Finish / geometry | Card configuration |
|---|---|---|---|
| [CM450102](https://media3.gaggenau.com/Documents/specsheet/en-GB/CM450102.pdf) | 400 | Anthracite, 60×45 cm | `style: gaggenau_cm450102` |
| [CM450112](https://media3.gaggenau.com/Documents/specsheet/en-GB/CM450112.pdf) | 400 | Stainless steel-backed glass, 60×45 cm | `style: gaggenau_cm450112` |
| [CMP250102](https://media3.gaggenau.com/Documents/specsheet/en-GB/CMP250102.pdf) | 200 | Anthracite, 60×45 cm | `style: gaggenau_cmp250102` |
| [CMP250112](https://media3.gaggenau.com/Documents/specsheet/en-GB/CMP250112.pdf) | 200 | Metallic, 60×45 cm | `style: gaggenau_cmp250112` |
| [CMP250132](https://media3.gaggenau.com/Documents/specsheet/en-GB/CMP250132.pdf) | 200 | Silver, 60×45 cm | `style: gaggenau_cmp250132` |


[Combined coffee category preview](../coffee-maker-verified-category.gif)
