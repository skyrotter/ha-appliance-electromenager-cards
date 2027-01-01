# Wall tablet

`custom:appliance-wall-tablet-card`

A touch tablet fixed on a wall (hallway, kitchen, entrance…), **drawn in SVG**: the screen is dark when **off**, shows a dashboard with the clock when **on**, and a fading photo **slideshow** when the wallpaper mode is on. Made for a mini PC with a kiosk browser driven by **HASS.Agent**, but any entity works (Fully Kiosk, WallPanel…). Everything is optional.

`device`: choose the device (or several) and the card finds the entities by itself: `entity_battery`, `entity_power`, `entity_energy`, `entity_brightness`. Never filled by itself, because it can switch, open or restart something: `entity_screen_on`, `entity_screen_off`, `entity_reload`, `entity_reboot`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

```yaml
type: custom:appliance-wall-tablet-card
name: Hallway tablet
entity_screen: binary_sensor.hallway_screen      # on = screen on
entity_wallpaper: switch.hallway_wallpaper       # on = slideshow
entity_reload: button.hallway_reload_kiosk       # reloads the kiosk page
entity_reboot: button.hallway_reboot_pc          # restarts the PC (asks for confirmation)
orientation: landscape                           # or portrait
```

| Option | What it does |
|---|---|
| `entity_screen` | screen state: `binary_sensor`, `switch`, `input_boolean`, `light`, `sensor` (`on` = screen on). A `switch` / `input_boolean` / `light` also adds a **Screen** button |
| `entity_screen_on`, `entity_screen_off` | wake / sleep the screen with two `button`s (or `script`…). `PowerOn` / `PowerOff` states are understood by `entity_screen`. With `entity_screen`, one **Screen** button calls the right one; without it, two buttons are shown |
| `entity_wallpaper` | wallpaper / slideshow mode: `switch` (adds a button) or `binary_sensor` (on = slideshow, shown while the screen is on) |
| `entity_reload` | reload the kiosk page: `button`, `input_button`, `script`, `automation` (adds a button) |
| `entity_reboot` | restart the PC: same domains, with a **confirmation** before it runs |
| `entity_brightness` | brightness: `sensor`, `number`, `input_number`, in % or 0-255; it also sets the brightness of the drawn screen |
| `entity_battery`, `entity_cpu`, `entity_ram`, `entity_uptime`, `entity_power`, `entity_energy` | optional tiles (uptime accepts a duration or a "last boot" timestamp) |
| `orientation` | `landscape` (default) or `portrait` |
| `show_clock` | the clock and the date drawn on the screen (default true) |
| `show_controls`, `show_status`, `show_brightness`, `show_battery`, `show_cpu`, `show_ram`, `show_uptime`, `show_power`, `show_energy`, `compact`, `animations`, `extra_tiles`, `labels`, `language`, `illustration_size`, `transparent`, `tile_background`, `tile_order`, `tap_action`, `hold_action` | the usual options |

States: **Screen on**, **Slideshow**, **Screen off**, **Unavailable** (no entity answers). Tapping the tablet opens the details of the screen entity.

### Shelly wall panel read-only profiles
The native [Shelly integration](https://www.home-assistant.io/integrations/shelly/) exposes display brightness **configuration**, including the manual level (unavailable when automatic brightness is active). This is not actual emitted brightness, touchscreen UI state or screen-power telemetry. Select the model and finish, then optionally map a genuine `number` display brightness level with percentage units. Optionally map an actual relay switch as `entity_output` for read-only output status, not screen state. These profiles deliberately do not show a fake live dashboard/clock, send switch/brightness/reboot commands, or infer activity from unrelated sensors. The abstract setting bar outside the glass shows only valid 0–100% configuration. Other wall tablet models retain existing behavior. Front default, optional `view: side` and `compact: true`.
- `shelly_wall_display_white`, `shelly_wall_display_black`
- `shelly_wall_display_x2_silver`, `shelly_wall_display_x2_black`
- `shelly_wall_display_x1i_silver`, `shelly_wall_display_x1i_black`
- `shelly_wall_display_x2i_silver`, `shelly_wall_display_x2i_black`
- `shelly_wall_display_xl_grey`, `shelly_wall_display_xl_black`
Power-base/stand/bundled H&T accessories do not create duplicate panels. See exact OEM product and finish identification. Real firmware feature availability varies.

### SONOFF NSPanel Pro

The front elevation distinguishes the 86 and 120 enclosures and the Gen2 86. Use `sonoff_nspanel_pro_86_dim_gray`, `sonoff_nspanel_pro_120_dim_gray` or `sonoff_nspanel_pro_gen2_86_dim_gray`. Replace `dim_gray` with `white` for the white finish.

Use the panel's own mapped entities. [Firmware v4.3 release notes](https://sonoff.tech/en-uk/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) describe MQTT screen wake/sleep, brightness and speaker startup volume. Check the actual units exposed by the installed firmware. This read-only view accepts on/off or awake/asleep, and optional brightness and volume readings with explicit % units from 0 to 100. Map startup volume if that is what the firmware provides. The illuminated surface indicates an awake screen. It does not reproduce screen content. An offline screen never determines a child device state. No reboot, audio, security or Gen2 relay commands are sent.

```yaml
type: custom:appliance-wall-tablet-card
model: sonoff_nspanel_pro_120_white
entity_screen: switch.panel_screen
entity_brightness: number.panel_brightness
entity_volume: number.panel_startup_volume
```

[Combined 16 native model/finish choices and actual wall-panel state preview](wall-tablet-category-models.md).
