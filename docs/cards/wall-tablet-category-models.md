# Combined wall tablet card model guide

The existing wall-tablet card now includes 16 previously verified named native wall panels: ten Shelly model/finish variants and six SONOFF NSPanel Pro variants. The generic kiosk option remains available with its existing controls. Each model keeps its original OEM front silhouette, finish and evidence. Shelly additionally retains its original optional side view. Model aliases/stand accessories are not separate devices.

- Shelly mapped display brightness is **configuration only**, not actual screen brightness or power. The separately mapped relay output applies to the relay, not the screen.
- SONOFF screen report is actual mapped on/off or awake/asleep. Brightness and volume are shown only when real native values with explicit percentage units are provided. The symbolic lit surface does not imply exact brightness when missing.
- Named native profiles are read-only. No generic kiosk reboot, screen, relay, remote action or extra control is sent. Legacy kiosk controls are unchanged. Missing/unknown values never imply screen state. Integration and firmware determine available entities.
- The 160px auto-height compact artwork no longer collapses; fixed-height 176px and reduced-motion modes are also tested. The actual front art remains visible in both formats. No live physical hardware was tested.

[Original wall tablet configuration and native references](wall-tablet.md) · [Shelly integration](https://www.home-assistant.io/integrations/shelly/) · [SONOFF firmware v4.3 information](https://sonoff.tech/en-uk/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq)

![Actual built card state transitions](../wall-tablet-category-native-states.gif)

| Native model key | Manufacturer | Front/side |
|---|---|---|
| `shelly_wall_display_white` | Shelly | Front + optional side |
| `shelly_wall_display_black` | Shelly | Front + optional side |
| `shelly_wall_display_x2_silver` | Shelly | Front + optional side |
| `shelly_wall_display_x2_black` | Shelly | Front + optional side |
| `shelly_wall_display_x1i_silver` | Shelly | Front + optional side |
| `shelly_wall_display_x1i_black` | Shelly | Front + optional side |
| `shelly_wall_display_x2i_silver` | Shelly | Front + optional side |
| `shelly_wall_display_x2i_black` | Shelly | Front + optional side |
| `shelly_wall_display_xl_grey` | Shelly | Front + optional side |
| `shelly_wall_display_xl_black` | Shelly | Front + optional side |
| `sonoff_nspanel_pro_86_dim_gray` | SONOFF | Front |
| `sonoff_nspanel_pro_86_white` | SONOFF | Front |
| `sonoff_nspanel_pro_120_dim_gray` | SONOFF | Front |
| `sonoff_nspanel_pro_120_white` | SONOFF | Front |
| `sonoff_nspanel_pro_gen2_86_dim_gray` | SONOFF | Front |
| `sonoff_nspanel_pro_gen2_86_white` | SONOFF | Front |
