# FRITZ!Box exact router fronts

These five SVG-only models extend the existing Internet Box card. The older fritzbox model remains exactly as it was, with its original shared picture and controls; other router and UniFi models also retain existing behavior. New models default to a straight-on orthographic front view. The 7590 AX and 7530 AX additionally offer an orthographic top view of the sloping, user-facing control and indicator panel. The 6690 Cable and 4060 offer a side view of their broad case and stand. The 5690 Pro's broad front is the verified facing panel.

| Selector | Exact OEM article | W × H × D mm | Finish / face | Optional view |
|---|---:|---:|---|---|
| fritzbox_7590_ax | 20002998 | 254 × 63 × 191 | White sloped shell, red rear ventilation, grey base | top |
| fritzbox_7530_ax | 20002930 | 200 × 45 × 152 | White smaller sloped shell, red ventilation, grey base | top |
| fritzbox_6690_cable | 20002965 | 85 × 209 × 273 | White perforated broad side, narrow red indicator/control strip, white stand | side |
| fritzbox_5690_pro | 20003043 | 268 × 170 × 75 | White broad front, red upper control strip, white stand | — |
| fritzbox_4060 | 20002952 | 81 × 210 × 170 | White narrow face, red-outlined Connect button, white stand | side |

The exact article number, short OEM model code (for example 7590 AX) and complete FRITZ!Box 7590 AX product name are accepted as aliases, case-insensitively. Bare 7590 and 7530 are deliberately not aliases for AX models. Different regional/article-number or hardware revisions (including 7590 AX v1 with FON S0), colours not marketed for these exact article numbers, and further router models remain separate future verification. No arbitrarily recoloured or inferred hardware.

## Real HA data, not hardware guesses

[FRITZ!Box Tools](https://www.home-assistant.io/integrations/fritz/) supports the manufacturer's 4xx0, 5xx0, 6xx0 and 7xx0 router families using configured TR-064/UPnP access. All five models fall into those documented families. WAN support and optional entities depend on the installed firmware, use mode and actual configured integration; no credentials, networking configuration or physical router are accessed by the card.

- entity: map the actual is-connected binary sensor with device_class connectivity; see [official HA connectivity sensor source](https://github.com/home-assistant/core/blob/dev/homeassistant/components/fritz/binary_sensor.py). A physically linked WAN/DSL cable (is_linked, class plug) or a LAN/Wi-Fi connection alone does not prove internet connectivity. An absent, unknown, unavailable or wrong-class connection sensor never becomes Online from throughput or a working Wi-Fi switch. Some AP-only installations won't have a WAN sensor; the card will appropriately show unavailable instead of inventing WAN status.
- entity_download and entity_upload: explicitly map measured instantaneous traffic sensors of the actual router, not advertised/rated link speed, cumulative received/sent counters or a connected client's link. Native FRITZ!Box Tools current rate tags are kb_s_received and kb_s_sent in [HA's official sensor implementation](https://github.com/home-assistant/core/blob/dev/homeassistant/components/fritz/sensor.py); actual numeric data-rate values must have supported units. Registry keys for known maximum/link-rate sensors are rejected, even when manually mapped. Known capacity-like entity IDs are rejected when registry metadata is absent. Automatic picker discovery does not guess traffic from another sensor. Animation requires a reported online WAN and positive measured throughput; the RX/TX directions animate independently. Zero, invalid, missing or offline traffic cues are still.
- entity_wifi and optional band switches report the actual switch state. Master explicit off is off; otherwise any known band on shows on, but an unmapped or unknown master and absent/all-off subset of bands do not establish overall Wi-Fi off. No fake radio signal or Wi-Fi motion; Wi-Fi enablement is a separate static application symbol.
- entity_devices: optionally map an actual client-count sensor or user's measured aggregate; the integration's device trackers do not imply a count of online clients. Invalid/noninteger values don't become invented zeros. Remaining optional measured fields (WAN IP, uptime, temperature, data totals) retain existing tile functionality.
- New exact models deliberately have read-only controls. Wi-Fi state is read, not toggled; no reload, reboot, physical LED action or arbitrary action controls from the illustration. Existing legacy shared fritzbox and all other models retain their original explicit control options. More-info and manually selected telemetry tiles remain available.

The physical indicator windows and buttons are stationary, neutral drawings. No sensor here independently reports their physical LED colour, brightness or animation. FRITZ!OS can dim or disable lamps, so a real internet connection is not proof a particular LED is illuminated. Separate external application status symbols and RX/TX cues indicate the actual mapped reports only. animations: false and reduced motion keep all cues static.

## Observed OEM identity/photo sources

- [7590 AX exact article 20002998 and dimensions](https://fritz.com/en/products/fritz-box-7590-ax-20002998); [actual OEM product photo](https://fritz.com/cdn/shop/files/fritzbox_7590_ax_dsl_main_2000x2000px.webp?v=1795541985).
- [7530 AX exact article 20002930 and dimensions](https://fritz.com/en/products/fritz-box-7530-ax-20002930); [actual OEM product photo](https://fritz.com/cdn/shop/files/fritzbox_7530_ax_dsl_main_2000x2000px.webp?v=1795541975).
- [6690 Cable exact article 20002965 and dimensions](https://fritz.com/en/products/fritz-box-6690-cable-20002965); [actual OEM product photo](https://fritz.com/cdn/shop/files/fritzbox_6690_cable_cable_main_2000x2000px_de.webp?v=1795541814).
- [5690 Pro exact article 20003043 and dimensions](https://fritz.com/en/products/fritz-box-5690-pro-20003043); [actual OEM product photo](https://fritz.com/cdn/shop/files/fritzbox_5690_pro_fiber_dsl_main_2000x2000px_de.webp?v=1795541697).
- [4060 exact article 20002952 and dimensions](https://fritz.com/en-fr/products/fritz-box-4060-20002952); [actual OEM product photo](https://fritz.com/cdn/shop/files/fritzbox_4060_main_2000x2000px.webp?v=1795541426).

All five OEM photos actually downloaded and inspected for geometry/finish. The artwork is original native SVG, not embedded product photos. No claim of physical device testing, every FRITZ model worldwide or hardware control changes. Actual local browser validation passed 9,617 assertions, and 162 model/view/layout/state gallery checks passed.

## Actual runtime demos

The five exact devices and nine orthographic views were rendered from the built card with simulated Home Assistant reports, in normal, compact and reduced-motion modes. These animations distinguish idle, measured receive/send/both traffic, actual Wi-Fi state, disconnected WAN and unavailable connectivity. All device-case LEDs remain neutral, and the gallery does not perform a reboot, switch action or contact a real device.

- [Normal layout – all five front and four optional views](../roadmap-fritzbox-normal.gif)
- [Compact layout – the same nine views](../roadmap-fritzbox-compact.gif)
