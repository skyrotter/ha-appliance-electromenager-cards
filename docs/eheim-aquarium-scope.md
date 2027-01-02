# EHEIM aquarium equipment — native filter telemetry

The existing `custom:appliance-aquarium-card` gains four professionel 5e filter fronts. The original generic tank, lighting, fish animation and energy/cost handling remain unchanged. Selecting an EHEIM model uses a standalone, **read-only** equipment illustration. It does not access an appliance directly, install an integration, call a service or claim live physical testing.

## Exact OEM model inventory

The native [Home Assistant EHEIM Digital documentation (2026.12.4)](https://www.home-assistant.io/integrations/eheimdigital/) lists the professionel 5e family and its entities. EHEIM's OEM product pages establish the installed device front/finish and dimensions; product imagery is reference only, the drawings are original SVG. All filter units are the marketed graphite/black housing with silver latch. Filter 350 has the Xtender dial and opaque canister with reinforcing contours; 450/550 and 700/800 have the dark translucent canister; 600T is an integrated-heater variant with its lower front control strip, which is drawn inert. The dimensions represent the same physical unit whether marketed under the legacy capacity name or updated rating.

| Model key | Exact OEM product | Width × height (mm) / finish |
|---|---|---|
| `eheim_prof_5e_350` | [professionel 5e 350, 2274020/type 2274](https://eheim.com/en_GB/aquatics/technology/external-filters/professionel-5e/professionel-5e-350) | 238 × 398, graphite |
| `eheim_prof_5e_450_550` | [professionel 5e 450, currently 550, 2076010/type 2076](https://eheim.com/en_GB/aquatics/technology/external-filters/professionel-5e/professionel-5e-450) | 264 × 474, graphite/black |
| `eheim_prof_5e_600t` | [professionel 5e 600T, 2178010/type 2178](https://eheim.com/en_GB/aquatics/technology/external-filters/professionel-5e/professionel-5e-600t) | 264 × 534, graphite |
| `eheim_prof_5e_700_800` | [professionel 5e 700, currently 800, 2078010/type 2078](https://eheim.com/en_GB/aquatics/technology/external-filters/professionel-5e/professionel-5e-700) | 264 × 534, graphite/black |

The [pinned eheimdigital protocol library filter model resolver](https://github.com/autinerd/eheimdigital/blob/0ddc78fe967ff2de5ac3826f38280f73827b5475/eheimdigital/filter.py#L356) maps protocol versions 74, 76, 78, and differentiates the 600T via the reported thermo flag. The modern 550/800 names are OEM aliases for types 2076/2078 respectively; no duplicate physical artwork or unsupported variant claim. The [Core manifest](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/eheimdigital/manifest.json) pins [eheimdigital 1.7.1](https://pypi.org/project/eheimdigital/1.7.1/). Its filter.py resolver returns these four names. The 600T's integrated heater is not a separate thermocontrol+ e HA climate entity and no temperature or heater operation is inferred from its filter telemetry.

## Filter telemetry — native HA integration

```yaml
type: custom:appliance-aquarium-card
model: eheim_prof_5e_350
entity_eheim_pump: switch.my_eheim_pump
entity_eheim_speed: sensor.my_eheim_current_pump_speed
entity_eheim_service: sensor.my_eheim_remaining_hours_until_service
```

Use actual same-device HA entities, not these example IDs. The [HA 2026.12.4 sensor source](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/eheimdigital/sensor.py) defines current pump speed as frequency (Hz) and remaining service time as duration (hours, potentially HA display days). [Native switch source](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/eheimdigital/switch.py) reports pump state. A read-only on/off status badge and exterior UI pulse indicate the explicitly reported pump switch state; no inferred rotation, measured water flow, L/h conversion, filtration performance, health or animal status. A measured speed reading alone is insufficient for activity animation. Service time is the reported duration only, no prediction or treatment recommendation. Invalid units, missing and unavailable sensor values are unknown; zero is a genuine value.

![Four filter fronts with synthetic switch and speed states](eheim-aquarium-states.png)
