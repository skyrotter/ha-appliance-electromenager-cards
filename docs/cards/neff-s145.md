# NEFF S145 semi-integrated dishwashers

These nine UK and German Home Connect models share an exposed brushed-steel fascia, a central recessed grip, a dark display and two banks of keys. NEFF specifies 815 × 598 × 573 mm (height × width × depth). The original front drawing uses a neutral kitchen panel and plinth. Those surfaces belong to the fitted kitchen. The three EBS models have the small excellent mark on the right.

| Model and OEM specification | Style key (`model`) | Manufacturer photograph |
|---|---|---|
| [S145HTS01G](https://www.neff-home.com/uk/en/mkt-product/S145HTS01G) | `neff_s145hts01g` | [Front](https://media3.bsh-group.com/Product_Shots/23543966_S145HTS01G_STP_def.webp) |
| [S145ITS04G](https://www.neff-home.com/uk/en/mkt-product/S145ITS04G) | `neff_s145its04g` | [Front](https://media3.bsh-group.com/Product_Shots/16526571_S145ITS04G_STP_def.webp) |
| [S145HTS01E](https://www.neff-home.com/de/de/mkt-product/S145HTS01E) | `neff_s145hts01e` | [Front](https://media3.bsh-group.com/Product_Shots/22714860_S145HTS01E_STP_def.webp) |
| [S145HCS03E](https://www.neff-home.com/de/de/mkt-product/S145HCS03E) | `neff_s145hcs03e` | [Front](https://media3.bsh-group.com/Product_Shots/26925061_S145HCS03E_STP_def.webp) |
| [S145EBS02D](https://www.neff-home.com/de/de/mkt-product/S145EBS02D) | `neff_s145ebs02d` | [Front](https://media3.bsh-group.com/Product_Shots/22703895_S145EBS02D_STP_def.webp) |
| [S145EBS03D](https://www.neff-home.com/de/de/mkt-product/S145EBS03D) | `neff_s145ebs03d` | [Front](https://media3.bsh-group.com/Product_Shots/25132118_S145EBS03D_STP_def.webp) |
| [S145EBS04D](https://www.neff-home.com/de/de/mkt-product/S145EBS04D) | `neff_s145ebs04d` | [Front](https://media3.bsh-group.com/Product_Shots/25132125_S145EBS04D_STP_def.webp) |
| [S145ECS15E](https://www.neff-home.com/de/de/mkt-product/S145ECS15E) | `neff_s145ecs15e` | [Front](https://media3.bsh-group.com/Product_Shots/25085213_S145ECS15E_STP_def.webp) |
| [S145EVS04E](https://www.neff-home.com/de/de/mkt-product/S145EVS04E) | `neff_s145evs04e` | [Front](https://media3.bsh-group.com/Product_Shots/25273560_S145EVS04E_STP_def.webp) |

The [S145ITS04G technical sheet](https://media3.bsh-group.com/Documents/specsheet/en-GB/S145ITS04G.pdf) also specifies the dimensions and Wi-Fi support. The model pages confirm remote monitoring. Confirm that your machine is paired and exposes the following entities in [Home Assistant Home Connect](https://www.home-assistant.io/integrations/home_connect/). The integration reports capabilities per device. These illustrations have not been tested on physical appliances.

## Example

```yaml
type: custom:appliance-dishwasher-card
name: NEFF S145HTS01G
model: neff_s145hts01g
entity: sensor.dishwasher_operation_state
online: binary_sensor.dishwasher_connected
door: sensor.dishwasher_door
progress: sensor.dishwasher_program_progress
```

Use the actual entity IDs in your installation. Only `entity` is required for operation status. Omit any optional mapping your installation lacks.

- [Operation State and Door](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/sensor.py#L100-L136) are enum sensors. Only `run` shows the moving line. Inactive, ready, delayed start, pause, action required, finished, error and aborting stay still. The external door marker shows only reported `open` or `locked`. An open door suppresses motion and progress.
- Program Progress must be a numeric sensor with a percentage unit and a value from 0 to 100. The card does not estimate progress or end time.
- If mapped, [Connectivity](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/home_connect/binary_sensor.py#L141-L155) must be a binary sensor reporting `on`. A lost connection or an unrecognized operation clears the door marker, progress and motion.
- The fascia stays static. The external line indicates a reported cycle only. Neither water movement, temperature, heating nor a selected programme is inferred. Reduced motion and `animations: false` stop movement. Tapping the drawing opens entity information. The model does not expose appliance commands.

![Nine S145 cards rendered with simulated run, pause, finished and unavailable reports](../neff-s145.gif)
