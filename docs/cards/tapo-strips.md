# Tapo Wi-Fi light strips

Select a kit on the **LED strip** card and assign one individual light from the [TP-Link Smart Home integration](https://www.home-assistant.io/integrations/tplink/). Its supported light strips include these four models. This view is read-only.

| UK model and kit | Front finish | Selector | EU device report |
| --- | --- | --- | --- |
| [L900-5, 5 m](https://www.tapo.com/uk/product/tapo-l900-5-light-strip/v1/1-pack) | White tape, 1.6 mm profile | `tapo_l900_5` | [L900-5](https://github.com/python-kasa/python-kasa/blob/0580eacc3e9433c69cbf733427ddb14140b46b41/tests/fixtures/smart/L900-5%28EU%29_1.0_1.1.0.json) |
| [L900-10, 2 × 5 m](https://www.tapo.com/uk/product/tapo-l900-10-light-strip/v1.20/1-pack/specs) | White tape, 1.6 mm profile | `tapo_l900_10` | [L900-10](https://github.com/python-kasa/python-kasa/blob/0580eacc3e9433c69cbf733427ddb14140b46b41/tests/fixtures/smart/L900-10%28EU%29_1.0_1.0.17.json) |
| [L920-5, 5 m](https://www.tapo.com/uk/product/tapo-l920-5-light-strip/v1.20/1-pack) | White tape under clear PU, 3 mm profile | `tapo_l920_5` | [L920-5](https://github.com/python-kasa/python-kasa/blob/0580eacc3e9433c69cbf733427ddb14140b46b41/tests/fixtures/smart/L920-5%28EU%29_1.0_1.1.3.json) |
| [L930-5, 5 m](https://www.tapo.com/uk/product/tapo-l930-5-light-strip/v1/1-pack) | White tape under clear PU with additional white LEDs, 3 mm profile | `tapo_l930_5` | [L930-5](https://github.com/python-kasa/python-kasa/blob/0580eacc3e9433c69cbf733427ddb14140b46b41/tests/fixtures/smart/L930-5%28EU%29_1.0_1.2.5.json) |

![Four Tapo kits with synthetic Home Assistant reports](../tapo-strips.gif)

[160 px compact](../tapo-strips-160.png) · [320 px normal](../tapo-strips-320.png). The stills use reduced motion and follow table order. The built card shows sample HS colours on the first three kits and 2750 K on the L930-5.

```yaml
type: custom:appliance-led-strip-card
model: tapo_l920_5
entity: light.your_tapo_strip
```

The front drawings use the visible tape and component finishes in TP-Link's product galleries. The example curves and LED spacing are illustrative. The twin kit shares one controller, so both lengths show the same sample. Select the length manually because the registry may report only L900. Conflicting model or integration metadata suppresses the report.

## What Home Assistant reports

[Home Assistant pins python-kasa 0.13.0](https://github.com/home-assistant/core/blob/9c19ae9e221a579a1c039460f55653d9790e0a7e/homeassistant/components/tplink/manifest.json). The linked fixtures show the exact models, family names and temperature ranges. The [light entity](https://github.com/home-assistant/core/blob/9c19ae9e221a579a1c039460f55653d9790e0a7e/homeassistant/components/tplink/light.py#L280-L310) reports power state, brightness and a foreground HS colour or Kelvin value. The L930-5 accepts reported 2500–6500 K. The other kits have a fixed 9000–9000 range in those fixtures and use HS samples only.

[Active effects](https://github.com/home-assistant/core/blob/9c19ae9e221a579a1c039460f55653d9790e0a7e/homeassistant/components/tplink/light.py#L333-L345) switch to brightness mode. The card shows the effect name as text and clears the tint. Even when the Tapo app supports zones, the integration supplies no live zone map here. The card never simulates colour sequences or music sync. Unknown, unavailable, restored, assumed or grouped reports clear the sample. Only the on badge pulses. Reduced motion or `animations: false` disables the pulse.
