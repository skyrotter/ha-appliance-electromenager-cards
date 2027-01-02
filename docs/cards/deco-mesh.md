# TP-Link Deco mesh nodes

Use the existing Internet box card with the **node** tracker from [TP-Link Deco for Home Assistant 3.15.3](https://github.com/amosyuen/ha-tplink-deco/tree/7ec26eefa3f3e13de7a2e0e53a4e632cc5da4143). This is a custom integration. Choose the node itself, not a phone or other tracked client. The following entity IDs are examples. Omit any optional sensor that your installation does not expose.

```yaml
type: custom:appliance-internet-box-card
model: tplink_deco_x50
entity: device_tracker.living_room_deco
entity_devices: sensor.living_room_connected_clients
entity_cpu: sensor.living_room_cpu_usage
entity_memory: sensor.living_room_memory_usage
```

![Synthetic mesh status and diagnostics on 320 px cards](../deco-mesh-320.png)

[160 px compact cards with the three optional top views](../deco-mesh-160.png)

## What the readings mean

- **Mesh** reflects the [node tracker](https://github.com/amosyuen/ha-tplink-deco/blob/7ec26eefa3f3e13de7a2e0e53a4e632cc5da4143/custom_components/tplink_deco/device_tracker.py#L256-L295). Its connection flag comes from [group status](https://github.com/amosyuen/ha-tplink-deco/blob/7ec26eefa3f3e13de7a2e0e53a4e632cc5da4143/custom_components/tplink_deco/coordinator.py#L136-L161). Only `home` and `not_home` are accepted for a matching `device_type: deco` and `device_model`. The card rejects mismatched platforms when registry metadata is available. Missing, restored, unknown or unrelated states show unavailable. If automatic node polling is disabled, the integration may continue reporting its last observation until refreshed.
- **Devices** is the explicitly mapped [connected client count for that node](https://github.com/amosyuen/ha-tplink-deco/blob/7ec26eefa3f3e13de7a2e0e53a4e632cc5da4143/custom_components/tplink_deco/sensor.py#L461-L512). A zero count is valid. Use the individual count sensor, not the network total.
- **CPU and memory** require the main node's explicit `master: true` flag and mapped percentages. The integration exposes [optional raw and smoothed sensors](https://github.com/amosyuen/ha-tplink-deco/blob/7ec26eefa3f3e13de7a2e0e53a4e632cc5da4143/custom_components/tplink_deco/sensor.py#L101-L135) on the [main node](https://github.com/amosyuen/ha-tplink-deco/blob/7ec26eefa3f3e13de7a2e0e53a4e632cc5da4143/custom_components/tplink_deco/coordinator.py#L315-L340). They may be disabled by default. Choose the correct sensor manually. The card checks device identity where both registry entries expose it. Offline and unavailable nodes suppress old values.
- The separate colour strip transitions on membership changes. Reduced motion and `animations: false` disable the transition. No LED state, power, internet reachability, throughput or Wi-Fi activity is inferred. These profiles do not expose restart, configuration or switching actions.

## Verified coverage

The integration's [tested-device inventory](https://github.com/amosyuen/ha-tplink-deco/blob/7ec26eefa3f3e13de7a2e0e53a4e632cc5da4143/README.md#tested-devices) names each model below. The manufacturer links supply the case photographs and dimensions used for original SVG drawings. Shared housings deliberately share artwork. Select by key or full model name such as `Deco X50`. Pack size does not change a node's drawing.

| TP-Link product | Selector | Width × height (mm) | Pictured finish and views |
| --- | --- | --- | --- |
| [Deco M5](https://www.tp-link.com/us/deco-mesh-wifi/product-family/deco-m5/) | `tplink_deco_m5` | 120 × 38 | White disc, front and top |
| [Deco M9 Plus](https://www.tp-link.com/us/deco-mesh-wifi/product-family/deco-m9-plus/) | `tplink_deco_m9_plus` | 144 × 46 | White disc, front and top |
| [Deco P7](https://www.tp-link.com/us/deco-mesh-wifi/product-family/deco-p7/) | `tplink_deco_p7` | 120 × 38 | White disc, front and top |
| [Deco P9](https://www.tp-link.com/us/deco-mesh-wifi/product-family/deco-p9/) | `tplink_deco_p9` | 90.7 × 190 | White with dark vented top, front |
| [Deco PX50](https://www.tp-link.com/us/deco-mesh-wifi/product-family/deco-px50/) | `tplink_deco_px50` | 105 × 169 | White with dark vented top, front |
| [Deco S4](https://www.tp-link.com/us/deco-mesh-wifi/product-family/deco-s4/) | `tplink_deco_s4` | 90.7 × 162.3 | White with dark notched top, front |
| [Deco S7](https://www.tp-link.com/uk/deco-mesh-wifi/product-family/deco-s7/) | `tplink_deco_s7` | 90.7 × 162.3 | White with dark notched top, front |
| [Deco X20](https://www.tp-link.com/us/deco-mesh-wifi/product-family/deco-x20/) | `tplink_deco_x20` | 110 × 114 | White curved top, front |
| [Deco X50](https://www.tp-link.com/us/deco-mesh-wifi/product-family/deco-x50/) | `tplink_deco_x50` | 110 × 114 | White curved top, front |
| [Deco X60](https://www.tp-link.com/us/deco-mesh-wifi/product-family/deco-x60/) | `tplink_deco_x60` | 110 × 114 | White curved top, front |
| [Deco X68](https://www.tp-link.com/us/deco-mesh-wifi/product-family/deco-x68/) | `tplink_deco_x68` | 105 × 168 | White with dark vented top, front |
| [Deco XE75](https://www.tp-link.com/us/deco-mesh-wifi/product-family/deco-xe75/) | `tplink_deco_xe75` | 105 × 169 | White with dark vented top, front |
| [Deco X73-DSL](https://www.tp-link.com/uk/deco-mesh-wifi/product-family/deco-x73-dsl/) | `tplink_deco_x73_dsl` | 130 × 210.5 | White with raised edge, front |
| [Deco X90](https://www.tp-link.com/us/deco-mesh-wifi/product-family/deco-x90/) | `tplink_deco_x90` | 130 × 210 | White with raised edge, front |

Use `view: top` for M5, M9 Plus or P7. The default is front. X73-DSL requires reported hardware version 1.0. The S7 test report specifies firmware 1.3.0 Build 20220609 Rel. 64814. Other firmware and regional revisions are not individually certified. The original Deco M4 and its legacy aliases are unchanged. X50-5G, outdoor, Pro, Plus and other suffix variants require their own evidence unless explicitly listed. Previews and tests use synthetic states only.
