# Glucose monitor

**Secondary display only. Use the manufacturer’s app or monitor for clinical decisions and alerts.** Dashboard data may be delayed, incomplete or missing. This card shows a reading, its original unit and the source time in browser local time. It has no alarms, controls, thresholds, recommendations or account settings.

**Choose Nightscout or PTST LibreView 1.1.9 explicitly.** The generic illustration is the default. The six manually selected sensor designs are visual options only. Selecting a Dexcom or FreeStyle Libre illustration does not enable a direct connection.

<p align="center"><img src="../glucose-monitor.png" width="756" alt="Synthetic Nightscout readings in both units with six manual sensor illustrations at 340 and 160 pixels"></p>

Select **Glucose monitor** in the Home category of the single card, or use the standalone type below. For Nightscout, manually map its Blood Sugar sensor. For [PTST LibreView](#ptst-libreview-119), map its glucose level sensor. The entity in this example is synthetic. Model selection affects only the artwork.

```yaml
type: custom:appliance-glucose-monitor-card
source: nightscout
entity: sensor.demo_blood_sugar
model: Dexcom G7  # optional
```

## Nightscout

[Nightscout](https://www.home-assistant.io/integrations/nightscout/) exposes the glucose value, source date and optional direction on **one entity**. In Core 2026.12.4 the [coordinator](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/nightscout/coordinator.py) selects the first SGV and the [sensor](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/nightscout/sensor.py) takes all three fields from that reading. [py-nightscout 1.2.2](https://pypi.org/project/py-nightscout/1.2.2/) parses dateString into a datetime when present. The card accepts the serialized date attribute with an explicit zone, for example `2026-12-01T12:30:00+00:00` or `2026-12-01T12:30:00.000Z`. It rejects numeric dates, naive times and missing dates.

The card requires a registry platform of nightscout and the blood glucose concentration device class. It does not require a device, which the Blood Sugar sensor need not have. It displays the positive decimal state unchanged in mg/dL or mmol/L. It omits unrecognized directions. Unavailable, restored, invalid, future and out-of-order readings are hidden. It tracks the latest accepted timestamp in memory for the current mapping only. The display expires ten minutes after the source time. A timer and visibility check handle expiry between events. Browser suspension can delay this check. Polling the same old sample never extends its lifetime.

The wide card below reaches the ten-minute display limit without another Home Assistant event. The compact card receives an unavailable state. Both remove the value, unit, trend and time immediately while keeping the secondary-display notice visible. The animation uses a simulated clock and synthetic data.

<details>
<summary>Watch the expiry and unavailable states</summary>

<p align="center"><img src="../glucose-monitor.gif" width="576" alt="Synthetic readings disappear when the wide card expires and the compact sensor becomes unavailable"></p>

</details>

## Using an existing Nightscout feed

If your sensor already feeds Nightscout, select the Home Assistant Nightscout Blood Sugar entity above. The artwork does not select an uploader or verify the sensor model. Keep using the manufacturer’s app or monitor for clinical decisions and alerts.

- **Dexcom G6 and G7.** [Nightscout’s uploader guide](https://nightscout.github.io/uploader/uploaders/#dexcom-g6-one-one-g7-stelo) describes the Dexcom app → Dexcom Share → Nightscout Connect route.
- **FreeStyle Libre 2, 2 Plus, 3 and 3 Plus.** [Nightscout’s Libre guide](https://nightscout.github.io/uploader/uploaders/#libre-2-2-3-3) lists the community [LibreView / LibreLinkUp bridge](https://github.com/timoschlueter/nightscout-librelink-up) and other compatible uploaders.

These routes depend on the existing uploader, region and services. The card only reads Home Assistant. It cannot check for data delays upstream or correct a timestamp assigned incorrectly by an uploader.

## PTST LibreView 1.1.9

**Unofficial API. PTST interprets the factory timestamp as UTC. There is no manufacturer or clinical validation of this display, and it has not been tested on a live device.** Use the manufacturer’s app or monitor for clinical decisions and alerts. A clock error upstream can make an old reading appear recent.

Use an existing PTST glucose level entity. Select **PTST LibreView 1.1.9** and the entity in the editor or use this synthetic example. The card does not fetch data from LibreView.

```yaml
type: custom:appliance-glucose-monitor-card
source: libreview
entity: sensor.demo_glucose_level
model: FreeStyle Libre 3  # optional artwork
```

<p align="center"><img src="../glucose-libreview.png" width="564" alt="Synthetic PTST LibreView readings at 340 and 160 pixels with the UTC and secondary display notices"></p>


[PTST LibreView 1.1.9](https://github.com/PTST/LibreView-HomeAssistant/blob/3c064940830279dec5da7445f89ac12cf3dc00c5/custom_components/libreview/manifest.json) uses the registry platform `libreview`. Its [coordinator](https://github.com/PTST/LibreView-HomeAssistant/blob/3c064940830279dec5da7445f89ac12cf3dc00c5/custom_components/libreview/coordinator.py) refreshes connections and propagates poll errors. The [glucose entity](https://github.com/PTST/LibreView-HomeAssistant/blob/3c064940830279dec5da7445f89ac12cf3dc00c5/custom_components/libreview/sensor.py#L92-L168) takes its value, trend and `measurement_timestamp` from one connection’s glucose measurement. It has measurement state class and no declared glucose device class. Its [unit strings](https://github.com/PTST/LibreView-HomeAssistant/blob/3c064940830279dec5da7445f89ac12cf3dc00c5/custom_components/libreview/const.py) are `mg/dl` and `mmol/L`.

Only the explicit PTST contract is supported. The browser cannot verify which package version was installed. The card checks the platform, state class, units, both numeric representations and their consistency with the selected state. The displayed number comes from the entity state. The label normalizes `mg/dl` to `mg/dL`. Choosing mmol/L in PTST with an mg/dL app may produce a long decimal, which is preserved. The card ignores target settings. Only the five known PTST trend names produce arrows.

The card accepts a whole-second `measurement_timestamp` in UTC with `Z` or `+00:00` on that same entity. It hides the reading after five minutes and rejects invalid, future, older, restored or unavailable samples. A later source time can carry the same number. A changed numeric pair with the same timestamp is suppressed. Local wall time, poll time and separate entities never establish freshness.

### Evidence for the clock interpretation

- The [LibreView 0.3.0 wheel](https://pypi.org/project/LibreView/0.3.0/) matches the [SDK model](https://github.com/PTST/LibreView_Py/blob/ddada7939cc7826002b7372b993e1dc3e6ddfe35/LibreView/models/GlucoseMeasurement.py#L22-L57). It parses the factory field as a timezone-free datetime. PTST explicitly attaches UTC. An offline synthetic check of the SDK model and PTST sensor properties with factory time 06:13:25 and local time 08:13:25 produced `2026-03-31T06:13:25+00:00` with orjson. The SDK model loaded with dataclass-wizard 0.39.1. Version 1.0.0 lacked its required json_field import. The card does not install or manage these dependencies.
- [Strimma’s parser](https://github.com/psjostrom/Strimma/blob/4b799d91e3ff7ab17c120a9a72ba58467a41d9ff/app/src/main/java/com/psjostrom/strimma/network/LibreLinkUpFollower.kt#L147-L192) selects FactoryTimestamp and applies ZoneOffset.UTC. Its [fixture](https://github.com/psjostrom/Strimma/blob/4b799d91e3ff7ab17c120a9a72ba58467a41d9ff/app/src/test/java/com/psjostrom/strimma/network/LibreLinkUpClientTest.kt#L12-L35) separates the two clocks by two hours. Its [epoch tests](https://github.com/psjostrom/Strimma/blob/4b799d91e3ff7ab17c120a9a72ba58467a41d9ff/app/src/test/java/com/psjostrom/strimma/network/LibreLinkUpFollowerTest.kt#L46-L70) exercise month-first UTC interpretation.
- The [rumpelbaer parser](https://github.com/rumpelbaer/ha-librelinkup/blob/0fcb84be0318b84662f49924d7c45a2d73ecae10/custom_components/librelinkup/utils.py#L16-L68) and [timezone tests](https://github.com/rumpelbaer/ha-librelinkup/blob/0fcb84be0318b84662f49924d7c45a2d73ecae10/tests/test_entities.py#L350-L370) independently apply UTC. [Historical community examples](https://github.com/InventivetalentDev/LibreViewApi/blob/26be383a906d8cb581973df2c2ea1c88e0017203/LibreLinkUpApi.md) also distinguish the fields. These sources corroborate a community convention. They do not guarantee the upstream timezone in every region or make separate value and timestamp entities safe to combine.

## Why separate sensors are held

Earlier configurations for dexcom and librelinkup display no reading, even if every entity appears available. This intentionally discards legitimate updates too.

- [Dexcom Share in Core 2026.12.4](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/dexcom/sensor.py) exposes separate value, reading time and trend entities.
- [rumpelbaer/ha-librelinkup 0.1.2](https://github.com/rumpelbaer/ha-librelinkup/blob/0fcb84be0318b84662f49924d7c45a2d73ecae10/custom_components/librelinkup/sensor.py) exposes a glucose value with a raw glucose attribute. Last Reading, trend, Reading Age and [Data Stale](https://github.com/rumpelbaer/ha-librelinkup/blob/0fcb84be0318b84662f49924d7c45a2d73ecae10/custom_components/librelinkup/binary_sensor.py) are separate. None proves the sample time of the value.

[Core state handling](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/core.py#L2528-L2566) can emit only state_reported for an unchanged value and attributes. The [entity subscription](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/websocket_api/commands.py#L540-L565) forwards state_changed. The [frontend client](https://unpkg.com/home-assistant-js-websocket@9.9.0/dist/states.js) applies the entity deltas. A timestamp update alone could indicate an unchanged glucose value or a new value still in transit. The reverse order can pair a new value with an old timestamp. Reconnects and delayed events add the same ambiguity.

The [compact registry](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/helpers/entity_registry.py#L344-L368) supplies platform and optionally device ID. It omits the full entity config entry ID. A [device entry](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/helpers/device_registry.py#L816-L835) may expose config_entry_id and the compatibility array config_entries. Even a confirmed shared config entry identifies the source only. Neither delivery order, HA update time, a delay nor matching registry metadata proves two entities represent one sample. Support would require a timestamp attached to the value or an explicit shared sample identifier.

## Proposed native Dexcom change

A future Core change could expose a timezone-aware `measurement_timestamp` attribute on the existing Glucose Value sensor, taken from the same coordinator reading as its value. Clear the attribute when there is no reading. A new timestamp would then change the entity attributes even when glucose stays constant. Keep the existing time sensor for compatibility. Omit trend unless it also comes with the same reading. Home Assistant’s `last_changed` and `last_updated` describe entity activity and cannot substitute for measurement time. This is a proposal only.

## Illustration and verification

The default is generic. The optional model affects only the drawing. Local SVG front views reference the [Dexcom G6 and G7 comparison](https://www.dexcom.com/en-GB/blog/dexcom-g6-vs-dexcom-g7), [Abbott UK Libre 2](https://www.freestyle.abbott/uk-en/products/freestyle-libre-2.html) and [Libre 3](https://www.freestyle.abbott/uk-en/products/freestyle-libre-3.html). FreeStyle Libre 2 and FreeStyle Libre 2 Plus share one illustration, as do FreeStyle Libre 3 and FreeStyle Libre 3 Plus. See Abbott’s [2 family](https://pro.freestyle.abbott/uk-en/help-support/faq/question-answer.html?q=FreeStyle+Libre+2+Systemquestion-7) and [3 family](https://pro.freestyle.abbott/uk-en/help-support/faq/question-answer.html?q=FreeStyle+Libre+3+Systemquestion-8) comparisons. Drawings are illustrative and scaled to fit. Reduced motion disables the opacity transition.

### Reproduce the demo and captures

From the repository root, build with Node.js 24 and serve the checkout locally.

```sh
node build.js
node build.js --check
python3 -m http.server 8124 --bind 127.0.0.1
```

Open [the local demo](http://127.0.0.1:8124/docs/demo.html), search for `glucose-monitor` and look for **Glycémie (simulation)**. It starts at 5.7 mmol/L with a synthetic source time. Leave the page open for ten minutes to see the reading disappear. Reload to reset the simulation.

For automated checks, use Python 3 with Playwright, Pillow for GIF encoding, and a Chromium executable named `chromium` on PATH or Playwright’s installed Chromium. The test starts its own loopback server and uses the built dashboard resource and single-card picker. No Home Assistant instance or external glucose service is needed.

```sh
python3 -m venv /tmp/glucose-review
/tmp/glucose-review/bin/python -m pip install playwright pillow
/tmp/glucose-review/bin/python -m playwright install chromium
/tmp/glucose-review/bin/python tests/glucose.py
/tmp/glucose-review/bin/python tests/glucose.py --media
node tests/portuguese.cjs
node tests/i18n.cjs
for part in 1 2 3 4; do node tests/browser.cjs --part "$part/4" || exit 1; done
```

The default test writes a render sheet to `/tmp/glucose.png` and checks both widths, reduced motion, the editor and the demo. The optional `--media` run also regenerates `docs/glucose-libreview.png`, `docs/glucose-monitor.png` and `docs/glucose-monitor.gif` with a fixed UTC clock. The repository browser shards require a system browser on PATH or `CHROME_BIN` set to its executable.
