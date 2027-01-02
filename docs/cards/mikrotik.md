# MikroTik RouterOS diagnostics

Choose one of the models below in the Internet Box editor. Map the CPU load and memory usage sensors from the same router. Both are optional. These read-only profiles have no device discovery, tap actions or port controls.

```yaml
type: custom:appliance-internet-box-card
model: mikrotik_l009_wifi
entity_cpu: sensor.office_router_cpu_load
entity_memory: sensor.office_router_memory_usage
compact: true
```

Replace the fictional IDs with your own. A valid reading is a sensor percentage from 0 through 100. A missing mapping hides its tile. Unknown, unavailable, malformed and out-of-range values show a dash. The card also checks the platform, sensor role and matching device IDs when the entity registry supplies them. Verify the mappings manually where metadata is absent.

The bars follow reported usage. Reduced motion or `animations: false` removes the transition. Use `show_cpu: false` or `show_memory: false` to hide either metric. Enclosures and ports stay static. The card makes no assumptions about connectivity, throughput, physical lights or clients.

## Compatibility and sources

The [Home Assistant MikroTik integration](https://www.home-assistant.io/integrations/mikrotik/) supports [RouterOS 6 and 7](https://github.com/home-assistant/home-assistant.io/blob/1a8eccaa4bf67b7cad557f68c4566954ce750cf0/source/_integrations/mikrotik.markdown). The [core sensor definitions](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/mikrotik/sensor.py#L116-L133) identify `cpu_load` and `memory_usage` as percentage measurements. Availability depends on hardware, firmware and integration version. Use existing entities only.

The manufacturer pages identify the exact product codes and operating system. Image links show the stock finishes used for the original SVG drawings. The RB5009 models share the same front panel. The hAP ax² is shown upright on its stand. Select by YAML key or exact product code.

| Product code | YAML key | Enclosure reference |
|---|---|---|
| [RB4011iGS+RM](https://mikrotik.com/product/rb4011igs_rm) | `mikrotik_rb4011_rm` | [Graphite](https://cdn.mikrotik.com/web-assets/rb_images/1633_lg.webp) |
| [RB4011iGS+5HacQ2HnD-IN](https://mikrotik.com/product/rb4011igs_5hacq2hnd_in) | `mikrotik_rb4011_wifi` | [Graphite](https://cdn.mikrotik.com/web-assets/rb_images/1630_lg.webp) |
| [RB5009UG+S+IN](https://mikrotik.com/product/rb5009ug_s_in) | `mikrotik_rb5009ug` | [Graphite](https://cdn.mikrotik.com/web-assets/rb_images/2065_lg.webp) |
| [RB5009UPr+S+IN](https://mikrotik.com/product/rb5009upr_s_in) | `mikrotik_rb5009upr` | [Graphite](https://cdn.mikrotik.com/web-assets/rb_images/2192_lg.webp) |
| [L009UiGS-RM](https://mikrotik.com/product/l009uigs_rm) | `mikrotik_l009_rm` | [Red](https://cdn.mikrotik.com/web-assets/rb_images/2267_lg.webp) |
| [L009UiGS-2HaxD-IN](https://mikrotik.com/product/l009uigs_2haxd_in) | `mikrotik_l009_wifi` | [Red](https://cdn.mikrotik.com/web-assets/rb_images/2263_lg.webp) |
| [E50UG](https://mikrotik.com/product/hex_2024) | `mikrotik_hex_2024` | [White](https://cdn.mikrotik.com/web-assets/rb_images/2409_lg.webp) |
| [E60iUGS](https://mikrotik.com/product/hex_s_2025) | `mikrotik_hex_s_2025` | [Grey](https://cdn.mikrotik.com/web-assets/rb_images/2458_lg.webp) |
| [C52iG-5HaxD2HaxD-TC](https://mikrotik.com/product/hap_ax2) | `mikrotik_hap_ax2` | [Black](https://cdn.mikrotik.com/web-assets/rb_images/2203_lg.webp) |
| [C53UiG+5HPaxD2HPaxD](https://mikrotik.com/product/hap_ax3) | `mikrotik_hap_ax3` | [Black](https://cdn.mikrotik.com/web-assets/rb_images/2213_lg.webp) |

## Synthetic previews

Rendered from the built card with simulated Home Assistant values and reduced motion. No hardware was contacted.

![Normal cards at 320 pixels](../mikrotik-320.png)

![Compact cards at 160 pixels](../mikrotik-160.png)

## Earlier hEX models

Select by **product code**. The RB750Gr3 and RB760iGS have different fronts from the E50UG and E60iUGS. The drawings show the stock faceplates, including the physical SFP cage on the RB760iGS and RB960PGS. Coloured port surrounds are printed markings. They convey no information about link, power delivery or Internet status.

| Manufacturer product | Model selector | Factory front reference |
|---|---|---|
| [hEX RB750Gr3](https://mikrotik.com/product/RB750Gr3) | `mikrotik_rb750gr3` | [White, pale turquoise panel and microSD slot](https://cdn.mikrotik.com/web-assets/rb_images/1405_lg.webp) |
| [hEX S RB760iGS](https://mikrotik.com/product/hex_s) | `mikrotik_rb760igs` | [Graphite with orange port marking](https://cdn.mikrotik.com/web-assets/rb_images/1539_lg.webp) |
| [hEX lite RB750r2](https://mikrotik.com/product/RB750r2) | `mikrotik_rb750r2` | [White with turquoise panel](https://cdn.mikrotik.com/web-assets/rb_images/1041_lg.webp) |
| [hEX PoE lite RB750UPr2](https://mikrotik.com/product/RB750UPr2) | `mikrotik_rb750upr2` | [White with yellow DC and port markings](https://cdn.mikrotik.com/web-assets/rb_images/1085_lg.webp) |
| [hEX PoE RB960PGS](https://mikrotik.com/product/RB960PGS) | `mikrotik_rb960pgs` | [White with dark DC surround and yellow port markings](https://cdn.mikrotik.com/web-assets/rb_images/1220_lg.webp) |

The [RouterOS coordinator](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/mikrotik/coordinator.py#L197) supplies the [device model](https://github.com/home-assistant/core/blob/6384c637bfa2230cf21ec3d17d49ab3e1d1d723e/homeassistant/components/mikrotik/entity.py#L40). When present, the board code must match the selected hEX profile, with or without the RB prefix. Where registry data is absent, verify the manual sensor assignments yourself. The card rejects duplicate sensors, conflicting device IDs, wrong roles, assumed or restored readings. Missing or rejected values display a dash. The blue bars change only with measured percentages. Offscreen cards skip the transition.

The following previews use synthetic CPU and memory reports. The last device shows unavailable readings. No physical router or administrator session was used.

[160 px](../mikrotik-hex-160.png) · [320 px](../mikrotik-hex-320.png) · [160 px reduced motion](../mikrotik-hex-160-reduced.png) · [320 px reduced motion](../mikrotik-hex-320-reduced.png)
