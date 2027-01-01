# Glucose monitor

**Secondary display only. Use the manufacturer’s app or monitor for clinical decisions and alerts.** Dashboard data may be delayed, incomplete or missing. This card shows a reading, its original unit and the source time in browser local time. It has no alarms, controls, thresholds, recommendations or account settings.

Select **Glucose monitor** in the Home category of the single card, or use the standalone type below. Map existing entities manually. Names here are synthetic. Choose just one source.

```yaml
type: custom:appliance-glucose-monitor-card
source: dexcom
entity: sensor.demo_glucose
entity_time: sensor.demo_reading_time
entity_trend: sensor.demo_trend  # optional
model: Dexcom G7                 # optional artwork
```

```yaml
type: custom:appliance-glucose-monitor-card
source: nightscout
entity: sensor.demo_blood_sugar
```

```yaml
type: custom:appliance-glucose-monitor-card
source: librelinkup
entity: sensor.demo_glucose
entity_time: sensor.demo_last_reading
entity_stale: binary_sensor.demo_data_stale
entity_age: sensor.demo_reading_age  # optional, disabled by default in the integration
```

## Source contracts

- [Dexcom Share](https://www.home-assistant.io/integrations/dexcom/) uses Glucose Value, Glucose Reading Time and optionally Glucose Trend. The [Core 2026.12.4 sensors](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/dexcom/sensor.py) expose separate entities. A later timestamp can accompany the same number.
- [Nightscout](https://www.home-assistant.io/integrations/nightscout/) uses the Blood Sugar sensor alone. [Core sensor](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/nightscout/sensor.py) and [coordinator](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/nightscout/coordinator.py) expose the source date and optional direction from the same reading. [py-nightscout 1.2.2](https://pypi.org/project/py-nightscout/1.2.2/) parses dateString into a datetime. Only an ISO date with a time zone is accepted. Numeric dates and HA poll times are unsupported.
- [rumpelbaer/ha-librelinkup 0.1.2](https://github.com/rumpelbaer/ha-librelinkup/tree/0fcb84be0318b84662f49924d7c45a2d73ecae10) uses the per-person device. Data Stale must explicitly read off. If mapped, Reading Age must also be available in whole minutes from 0 through 5. It cannot replace Last Reading. Other integrations under the same name are unverified.

The card checks the registry platform. Separate entities must share one device with one config entry. Missing registry data, conflicting identities, unavailable required fields, restored states, invalid values, future or out-of-order timestamps suppress the number. Only positive decimal states with mg/dL or mmol/L are shown, unchanged. Unknown trend codes have no arrow. There is no unit conversion. Check the mapping manually, as HA can deliver separate entity updates at different times.

Display expiry is 10 minutes for Dexcom and Nightscout and 5 minutes for LibreLinkUp. A local timer and a visibility check enforce these display limits even without a state change. Browser suspension can delay updates. The card makes no requests and calls no services.

## Illustration and verification

The default is generic. The optional model affects only the drawing. Local SVG front views reference the [Dexcom G6 and G7 comparison](https://www.dexcom.com/en-GB/blog/dexcom-g6-vs-dexcom-g7), [Abbott UK Libre 2](https://www.freestyle.abbott/uk-en/products/freestyle-libre-2.html) and [Libre 3](https://www.freestyle.abbott/uk-en/products/freestyle-libre-3.html). FreeStyle Libre 2 and FreeStyle Libre 2 Plus share one illustration, as do FreeStyle Libre 3 and FreeStyle Libre 3 Plus. See Abbott’s [2 family](https://pro.freestyle.abbott/uk-en/help-support/faq/question-answer.html?q=FreeStyle+Libre+2+Systemquestion-7) and [3 family](https://pro.freestyle.abbott/uk-en/help-support/faq/question-answer.html?q=FreeStyle+Libre+3+Systemquestion-8) comparisons. Drawings are illustrative and scaled to fit. Reduced motion disables the opacity transition.

Open the [demo](../demo.html) for a synthetic Nightscout example. Run `python tests/glucose.py` from the repository root with Playwright and Chromium to exercise the built picker, editor schema, synthetic sources, expiry and demo. The render sheet is written to `/tmp/glucose.png`.
