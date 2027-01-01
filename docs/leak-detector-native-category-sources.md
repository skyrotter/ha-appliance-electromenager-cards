# Leak-detector category source ledger

Five exact original native model keys. Main 1.308.0. Preserve previously verified original front/side geometry, actual read-only reported state only. Other mixed donor scopes remain separately preserved.

- Shelly Flood legacy, Flood Gen4 cable and Flood S Gen4 disc source-backed [#1176](https://github.com/skyrotter/ha-appliance-electromenager-cards/pull/1176), [HA Shelly integration](https://www.home-assistant.io/integrations/shelly/). Actual moisture binary, actual battery percent or battery-low flag; optional measured temperature on legacy Flood only. No inferred physical freeze/leak from temperature.
- FIBARO Flood Sensor FGFS-101 Z-Wave Plus (72 × 28 mm white), [Alliance device listing](https://products.z-wavealliance.org/z-wave-product/fibaro-flood-sensor/), [HA Z-Wave JS](https://www.home-assistant.io/integrations/zwave_js/), [typed moisture binary entity](https://www.home-assistant.io/integrations/binary_sensor/). Original Z-Wave hardware only where correct HA moisture binary is available; genuine temperature and battery telemetry optional. HomeKit FGBHFS-101 held separately.
- SimpliSafe SSWT3 V3 white water sensor, [HA native integration](https://www.home-assistant.io/integrations/simplisafe/), [manufacturer generation guide](https://support.simplisafe.com/articles/original-simplisafe/which-version-of-the-simplisafe-system-do-i-have/63447f02eb3c8e382dd025ff). Actual typed moisture and battery-low binary only, no inferred freeze.

The dashboard is not a safety guarantee, certified leak alarm, or valve-control system. No physical device/live Home Assistant testing, no direct valve/siren/custom action from named native models. [Actual built gallery with simulated HA entities](leak-detector-native-category.gif).
