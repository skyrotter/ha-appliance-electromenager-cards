# DiskStation CPU and memory usage

Choose a model in the NAS editor and select the same NAS’s **total CPU load** and **real memory usage** percentage sensors. Each is optional. The six profiles use manual mapping only. Replace the fictional IDs below with your own.

```yaml
type: custom:appliance-nas-card
model: synology_ds425_plus
entity_cpu: sensor.office_cpu_total_load
entity_ram: sensor.office_memory_real_usage
compact: true
```

A bar follows its sensor’s reported value from 0 through 100%. Reduced motion or `animations: false` disables the transition. Use `show_cpu: false` or `show_ram: false` to hide a tile. Unmapped tiles stay hidden. A dash means the reading is missing, unavailable, invalid or inconsistent with the mapping. When the entity registry exposes them, the card checks integration, sensor role and matching device IDs. Verify those details yourself when registry metadata is absent.

The front panel is static. These profiles have no disk monitoring, power or activity inference, tap actions or commands. A CPU or memory percentage says nothing about drive health.

## Manufacturer references

The UK product specifications give enclosure height and width. The linked front diagrams show the black finish, bay layout, ports and buttons. Closed covers remain closed. Each drawing represents one model.

| UK product | YAML key | Height × width | Front |
|---|---|---|---|
| [DS124](https://www.synology.com/en-uk/products/DS124) | `synology_ds124` | 166 × 71 mm | [1 bay](https://www.synology.com/img/products/detail/DS124/backpanel_01.png) |
| [DS225+](https://www.synology.com/en-uk/products/DS225+) | `synology_ds225_plus` | 165 × 108 mm | [2 bays](https://www.synology.com/img/products/detail/DS225plus/backpanel_01.png) |
| [DS425+](https://www.synology.com/en-uk/products/DS425+) | `synology_ds425_plus` | 166 × 199 mm | [4 bays](https://www.synology.com/img/products/detail/DS425plus/backpanel_01.png) |
| [DS725+](https://www.synology.com/en-uk/products/DS725+) | `synology_ds725_plus` | 166 × 106 mm | [2 bays](https://www.synology.com/img/products/detail/DS725plus/backpanel_01.png) |
| [DS1825+](https://www.synology.com/en-uk/products/DS1825+) | `synology_ds1825_plus` | 166 × 343 mm | [8 bays](https://www.synology.com/img/products/detail/DS1825plus/backpanel_01.png) |
| [DS2422+](https://www.synology.com/en-uk/products/DS2422+) | `synology_ds2422_plus` | 270 × 300 mm | [12 bays](https://www.synology.com/img/products/detail/DS2422plus/backpanel_01.png) |

## Home Assistant evidence

[Synology DSM](https://www.home-assistant.io/integrations/synology_dsm/) documents CPU and memory sensors. See the [integration guide snapshot](https://github.com/home-assistant/home-assistant.io/blob/1a8eccaa4bf67b7cad557f68c4566954ce750cf0/source/_integrations/synology_dsm.markdown) and [core percentage sensor definitions](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/synology_dsm/sensor.py#L80-L111) for `cpu_total_load` and `memory_real_usage`. Use a DSM installation that exposes these entities. Sensor availability can vary.

## Synthetic previews

The built NAS card rendered these examples using synthetic percentages and reduced motion. No physical NAS was connected.

![Six normal DiskStation cards at 320 pixels](../diskstation-320.png)

![Six compact DiskStation cards at 160 pixels](../diskstation-160.png)
