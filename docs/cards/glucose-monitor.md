# Glucose monitor

**Secondary display only. Use the manufacturer’s app or monitor for clinical decisions and alerts.** Dashboard data may be delayed, incomplete or missing. This card shows a reading, its original unit and the source time in browser local time. It has no alarms, controls, thresholds, recommendations or account settings.

Select **Glucose monitor** in the Home category of the single card, or use the standalone type below. Select Nightscout and manually map its Blood Sugar sensor. The entity in this example is synthetic. Model selection affects only the artwork.

```yaml
type: custom:appliance-glucose-monitor-card
source: nightscout
entity: sensor.demo_blood_sugar
model: Dexcom G7  # optional
```

## Supported source

[Nightscout](https://www.home-assistant.io/integrations/nightscout/) exposes the glucose value, source date and optional direction on **one entity**. In Core 2026.12.4 the [coordinator](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/nightscout/coordinator.py) selects the first SGV and the [sensor](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/nightscout/sensor.py) takes all three fields from that reading. [py-nightscout 1.2.2](https://pypi.org/project/py-nightscout/1.2.2/) parses dateString into a datetime when present. The card accepts the serialized date attribute with an explicit zone, for example `2026-12-01T12:30:00+00:00` or `2026-12-01T12:30:00.000Z`. It rejects numeric dates, naive times and missing dates.

The card requires a registry platform of nightscout and the blood glucose concentration device class. It does not require a device, which the Blood Sugar sensor need not have. It displays the positive decimal state unchanged in mg/dL or mmol/L. It omits unrecognized directions. Unavailable, restored, invalid, future and out-of-order readings are hidden. It tracks the latest accepted timestamp in memory for the current mapping only. The display expires ten minutes after the source time. A timer and visibility check handle expiry between events. Browser suspension can delay this check. Polling the same old sample never extends its lifetime.

## Why separate sensors are held

Earlier configurations for dexcom and librelinkup display no reading, even if every entity appears available. This intentionally discards legitimate updates too.

- [Dexcom Share in Core 2026.12.4](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/dexcom/sensor.py) exposes separate value, reading time and trend entities.
- [rumpelbaer/ha-librelinkup 0.1.2](https://github.com/rumpelbaer/ha-librelinkup/blob/0fcb84be0318b84662f49924d7c45a2d73ecae10/custom_components/librelinkup/sensor.py) exposes a glucose value with a raw glucose attribute. Last Reading, trend, Reading Age and [Data Stale](https://github.com/rumpelbaer/ha-librelinkup/blob/0fcb84be0318b84662f49924d7c45a2d73ecae10/custom_components/librelinkup/binary_sensor.py) are separate. None proves the sample time of the value.

[Core state handling](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/core.py#L2528-L2566) can emit only state_reported for an unchanged value and attributes. The [entity subscription](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/websocket_api/commands.py#L540-L565) forwards state_changed. The [frontend client](https://unpkg.com/home-assistant-js-websocket@9.9.0/dist/states.js) applies the entity deltas. A timestamp update alone could indicate an unchanged glucose value or a new value still in transit. The reverse order can pair a new value with an old timestamp. Reconnects and delayed events add the same ambiguity.

The [compact registry](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/helpers/entity_registry.py#L344-L368) supplies platform and optionally device ID. It omits the full entity config entry ID. A [device entry](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/helpers/device_registry.py#L816-L835) may expose config_entry_id and the compatibility array config_entries. Even a confirmed shared config entry identifies the source only. Neither delivery order, HA update time, a delay nor matching registry metadata proves two entities represent one sample. Support would require a timestamp attached to the value or an explicit shared sample identifier.

## Illustration and verification

The default is generic. The optional model affects only the drawing. Local SVG front views reference the [Dexcom G6 and G7 comparison](https://www.dexcom.com/en-GB/blog/dexcom-g6-vs-dexcom-g7), [Abbott UK Libre 2](https://www.freestyle.abbott/uk-en/products/freestyle-libre-2.html) and [Libre 3](https://www.freestyle.abbott/uk-en/products/freestyle-libre-3.html). FreeStyle Libre 2 and FreeStyle Libre 2 Plus share one illustration, as do FreeStyle Libre 3 and FreeStyle Libre 3 Plus. See Abbott’s [2 family](https://pro.freestyle.abbott/uk-en/help-support/faq/question-answer.html?q=FreeStyle+Libre+2+Systemquestion-7) and [3 family](https://pro.freestyle.abbott/uk-en/help-support/faq/question-answer.html?q=FreeStyle+Libre+3+Systemquestion-8) comparisons. Drawings are illustrative and scaled to fit. Reduced motion disables the opacity transition.

Open the [demo](../demo.html) for a synthetic Nightscout example. Run `python tests/glucose.py` from the repository root with Playwright and Chromium to exercise the built picker, editor schema, synthetic sources, expiry and demo. The render sheet is written to `/tmp/glucose.png`.
