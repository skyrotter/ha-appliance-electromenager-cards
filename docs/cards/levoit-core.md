# Levoit Core smart air purifiers

Select the white finish that matches your purifier and map its [VeSync](https://www.home-assistant.io/integrations/vesync/) fan explicitly. The illustrations use the front, outlet, intake panel and base in the UK manufacturer listings. Finish is a manual choice.

| Product and reference | Model selector | Reported presets shown |
| --- | --- | --- |
| [Core 200S](https://levoit.co.uk/products/levoit-core-200s-smart-air-purifier) | `levoit_core_200s_white` | sleep |
| [Core 300S](https://levoit.co.uk/products/levoit-core-300s-smart-air-purifier) | `levoit_core_300s_white` | sleep, auto |
| [Core 400S](https://levoit.co.uk/products/levoit-core-400s-smart-air-purifier) | `levoit_core_400s_white` | sleep, auto |
| [Core 600S](https://levoit.co.uk/products/levoit-core-600s-smart-air-purifier) | `levoit_core_600s_white` | sleep, auto |

```yaml
type: custom:appliance-air-purifier-card
model: levoit_core_400s_white
entity: fan.living_room_purifier
```

These choices are read-only. The badge shows fan state. When on, the card displays the reported percentage and preset independently, if present. A percentage is a Home Assistant fan level. It does not measure RPM, airflow or purification. A missing percentage stays blank even during a preset. Off, unknown and unavailable clear both readings. No generic plug thresholds, LED, motor, air quality or filter estimates apply. Disable the badge transition with `animations: false` or reduced motion. Use `compact: true` for the smaller layout.

## Integration evidence

Home Assistant Core 2026.12.4 [pins](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/vesync/manifest.json) [pyvesync 3.5.1](https://pypi.org/project/pyvesync/3.5.1/). Its `pyvesync/device_map.py` lines 865–935 list Core200S, Core300S, Core400S and Core600S with their device types, modes and levels. The [entity registry model](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/vesync/entity.py) comes from the device type. Known conflicting model or platform metadata suppresses readings. Without registry details, verify your mapping manually.

The [fan implementation](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/vesync/fan.py#L147-L215) defines power, percentage and preset reporting. Legacy firmware may return no current level outside manual operation. The card never reconstructs it.

## Synthetic browser previews

![Four standard 320 px cards](../levoit-core-320.png)

![Four compact 160 px cards](../levoit-core-160.png)
