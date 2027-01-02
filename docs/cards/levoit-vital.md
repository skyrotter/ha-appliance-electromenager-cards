# Levoit Vital smart purifiers

Choose a white front manually and map its fan from the built-in [VeSync integration](https://www.home-assistant.io/integrations/vesync/).

| Manufacturer listing | Selector | EU registry models | Front reference |
|---|---|---|---|
| [Vital 100S, UK](https://levoit.co.uk/products/levoit-vital-100s-smart-air-purifier) | `levoit_vital_100s_white` | LAP-V102S-WEU, LAP-V102S-AEUR | [White slotted panel with black surround](https://cdn.shopify.com/s/files/1/0674/7488/2801/files/B0CLY1ZG1F.MAIN.jpg?v=1769683703) |
| [Vital 200S, Germany](https://levoit.de/products/levoit-vital-200s-smart-luftreiniger) | `levoit_vital_200s_white` | LAP-V201S-WEU, LAP-V201S-AEUR | [White perforated panel with black surround](https://cdn.shopify.com/s/files/1/0840/9373/1138/files/B0BRXVMQT6.MAIN.jpg?v=1764725147) |

```yaml
type: custom:appliance-air-purifier-card
model: levoit_vital_100s_white
entity: fan.lounge
```

Home Assistant Core 2026.12.4 [pins](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/vesync/manifest.json) [pyvesync 3.5.1](https://pypi.org/project/pyvesync/3.5.1/). Its `pyvesync/device_map.py` lines 958–1015 associate these device types with Vital 100S and Vital 200S, four fan levels and sleep, auto, manual and pet modes. The [registry model](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/vesync/entity.py) identifies the device type. Confirm the finish visually. Known mismatched platforms or models suppress readings. Without registry details, verify the mapping yourself.

The [fan implementation](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/vesync/fan.py#L147-L215) reports percentage independently of [presets](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/vesync/const.py). The read-only card shows reported auto, sleep or pet presets and any valid percentage while on. A percentage represents the fan level. The card makes no estimates of RPM, airflow, filter condition or cleaning performance. Off, assumed, unknown and unavailable states clear the tiles. Only the on badge pulses. Reduced motion or `animations: false` disables the pulse.

## Synthetic previews

Each row shows pet mode, auto mode, a reported 50% level and off. These are browser fixtures without physical hardware.

![Normal 320 px cards](../levoit-vital-320.png)

![Compact 160 px cards](../levoit-vital-160.png)
