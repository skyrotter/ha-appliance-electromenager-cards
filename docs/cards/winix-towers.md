# WINIX T500 and T800 WiFi air purifiers

Select the European model printed on your purifier. These two original illustrations bring the [air-care catalogue](air-care-verified-category.md) to 44 native configurations, including 34 purifiers.

| WINIX Europe model | Finish and reference | Dimensions (mm) | Model key | Integration ID |
|---|---|---|---|---|
| [T500 WiFi · AT5U207-NWE](https://winixeurope.eu/en/air-purifiers/air-purifier-winix-t500/) | [White upper shell, grey lower grille](https://winixeurope.eu/wp-content/uploads/2025/10/t500_afmetingen.png) | 241 × 241 × 370 | `winix_at5u207_nwe` | [T500_EU](https://github.com/iprak/winix/blob/12e1a1bd71adbca8a4ed61bd6fb31bdefa89a11d/data/model_info.json#L4397-L4409) |
| [T800 WiFi · AT8U457-NWE](https://winixeurope.eu/en/air-purifiers/air-purifier-winix-t800/) | [White collar, tall grey grille](https://winixeurope.eu/wp-content/uploads/2024/10/Luchtreiniger-winix-T800-bovenaanzicht.jpg) | 286 × 286 × 518 | `winix_at8u457_nwe` | [T800_EU](https://github.com/iprak/winix/blob/12e1a1bd71adbca8a4ed61bd6fb31bdefa89a11d/data/model_info.json#L4611-L4623) |

## Setup

Configure the [community WINIX integration](https://github.com/iprak/winix/blob/12e1a1bd71adbca8a4ed61bd6fb31bdefa89a11d/README.md) and verify the purifier has a working fan entity. Replace `fan.study` with that entity. Use the T800 key for the taller model. A plug, filter sensor or particulate monitor cannot provide the required fan reports.

```yaml
type: custom:appliance-air-purifier-card
model: winix_at5u207_nwe
entity: fan.study
```

The front is the default. Set `view: angled` for a raised view of the radial outlet or `layout: compact` for smaller cards. Both views are read-only.

## Reported state

- The [fan entity](https://github.com/iprak/winix/blob/12e1a1bd71adbca8a4ed61bd6fb31bdefa89a11d/custom_components/winix/fan.py#L119-L178) supplies on/off, percentage and preset. The dot pulses only on a visible card with a reported on state and motion enabled. Reduced motion and `animations: false` stop it.
- WINIX lists five speeds on the T800. The integration exposes [four manual steps](https://github.com/iprak/winix/blob/12e1a1bd71adbca8a4ed61bd6fb31bdefa89a11d/custom_components/winix/const.py#L67-L72) on these towers. Only an explicit 25%, 50%, 75% or 100% appears with a manual or absent preset. Sleep and Auto suppress retained levels. The card preserves the reported [PlasmaWave off preset names](https://github.com/iprak/winix/blob/12e1a1bd71adbca8a4ed61bd6fb31bdefa89a11d/custom_components/winix/const.py#L112-L117) without synthesising indicator or switch states.
- Off, unavailable, unknown, assumed and restored reports clear the readings. Conflicting platform, manufacturer, model, regional ID or selected device suppresses reporting. When registry details are absent, verify your manual mapping. No air quality, filter life, power consumption or physical airflow is estimated.

## Browser examples

The built card renders synthetic Home Assistant reports. No physical purifier was tested.

![WINIX paired fan reports and availability changes](../winix-towers.gif)

| Width | Front | Raised | Reduced motion | Unknown and unavailable |
|---|---|---|---|---|
| 160 px | [Compact](../winix-towers-160.png) | [Raised](../winix-towers-160-angled.png) | [Static](../winix-towers-160-reduced.png) | [Missing reports](../winix-towers-160-states.png) |
| 320 px | [Normal](../winix-towers-320.png) | [Raised](../winix-towers-320-angled.png) | [Static](../winix-towers-320-reduced.png) | [Missing reports](../winix-towers-320-states.png) |
