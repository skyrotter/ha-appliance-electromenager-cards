# Xiaomi Smart Air Purifier 4 and 4 Lite

Choose the printed product code and finish manually. The [air-care catalogue](air-care-verified-category.md) now includes 42 native configurations, of which 32 are purifiers.

| Product and Xiaomi specifications | Finish and front reference | Model key | Xiaomi Miio registry model |
|---|---|---|---|
| [4 · AC-M16-SC](https://www.mi.com/global/product/xiaomi-smart-air-purifier-4/specs/) | [White, dark base](https://i02.appmifile.com/888_operator_sg/26/10/2021/0741fd3ca03452a0c34f2d3e5a49fd6f.png) | `xiaomi_ac_m16_sc` | `zhimi.airp.mb5` |
| [4 Lite · AC-M17-SC](https://www.mi.com/global/product/xiaomi-smart-air-purifier-4-lite/specs/) | [White, pale base](https://i02.appmifile.com/3_operator_sg/15/11/2021/1485fcab0073cf6ce5cca722b52257f2.png) | `xiaomi_ac_m17_sc` | `zhimi.airpurifier.rma1` or `zhimi.airp.rmb1` |

The original illustrations follow the 250 × 250 × 555 mm and 240 × 240 × 533.5 mm enclosures respectively. The Lite has a lower intake boundary. The circular display stays blank. The card makes no claim about physical LEDs, particulate concentration, filter life, airflow or electricity use.

## Setup

Configure the [Xiaomi Miio integration](https://www.home-assistant.io/integrations/xiaomi_miio/) and confirm the purifier has its own working `fan.*` entity. Replace the example entity with that fan. Select the 4 Lite key for the Lite. Other providers, smart plugs, the 4 Pro and the 4 Compact are outside this mapping.

```yaml
type: custom:appliance-air-purifier-card
model: xiaomi_ac_m16_sc
entity: fan.study_purifier
```

The default view faces forward. Set `view: angled` for a raised view or `layout: compact` for a smaller card. The status dot pulses only for a reported on state while visible and motion is enabled. Reduced motion and `animations: false` stop the pulse.

## Reported data

Home Assistant Core 2026.12.4 maps [these device IDs](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/xiaomi_miio/const.py#L49-L52) to [model-specific fan capabilities](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/xiaomi_miio/fan.py#L375-L392). The [python-miio mapping](https://github.com/rytilahti/python-miio/blob/0.5.12/miio/integrations/airpurifier/zhimi/airpurifier_miot.py#L245-L249) identifies both Lite revisions.

* Both profiles show an explicitly reported [preset](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/xiaomi_miio/fan.py#L157-L158) of Auto, Silent or Favorite. Only the 4 accepts Fan.
* Only the 4 displays [percentage](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/xiaomi_miio/fan.py#L522-L540) at 33%, 66% or 100%, when Fan or no preset is reported. Retained levels in other modes are hidden. No preset is inferred from a percentage.
* Conflicting registry metadata or a mismatched selected device suppresses reports. Without registry metadata, verify the manually mapped fan yourself. Off, unknown, unavailable, assumed and restored reports clear the tiles. This view sends no commands.

## Examples

These screenshots and the animation use the built card with synthetic Home Assistant data. No physical appliance was tested.

![Xiaomi 4 and 4 Lite changing reports](../xiaomi-air-4.gif)

| Width | Front | Raised | Reduced motion | Unknown and unavailable |
|---|---|---|---|---|
| 160 px | [Compact](../xiaomi-air-4-160.png) | [Raised](../xiaomi-air-4-160-angled.png) | [Static](../xiaomi-air-4-160-reduced.png) | [Missing reports](../xiaomi-air-4-160-states.png) |
| 320 px | [Normal](../xiaomi-air-4-320.png) | [Raised](../xiaomi-air-4-320-angled.png) | [Static](../xiaomi-air-4-320-reduced.png) | [Missing reports](../xiaomi-air-4-320-states.png) |
