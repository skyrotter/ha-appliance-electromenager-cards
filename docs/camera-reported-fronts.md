# Tapo and Reolink front views

Choose a model and map its existing Home Assistant camera entity. These profiles read state only. They never request a snapshot, stream or service. The lenses and emitters stay fixed.

![Fifteen front views rendered with synthetic Home Assistant states and reduced motion](camera-reported-fronts.png)

```yaml
type: custom:appliance-camera-card
model: tapo_c225
entity_camera: camera.office
```

```yaml
type: custom:appliance-camera-card
model: reolink_rlc_811a
entity_camera: camera.driveway
entity_motion: binary_sensor.driveway_motion
```

The examples use fictional IDs. Select your own entities explicitly. A missing camera shows Unavailable. Unrecognized states show Unknown. The badge mirrors `idle`, `on`, `off`, `streaming`, `recording`, `unknown` or `unavailable`. Idle alone says nothing about surveillance. Hide the badge with `show_status: false`.

- [TP-Link Smart Home](https://www.home-assistant.io/integrations/tplink/) lists the nine Tapo models below. The [camera entity](https://github.com/home-assistant/core/blob/dev/homeassistant/components/tplink/camera.py) depends on the integration’s live view setup. The card does not enable it or accept credentials.
- [Reolink](https://www.home-assistant.io/integrations/reolink/) lists all six models. If exposed, map the same channel’s [Motion binary sensor](https://github.com/home-assistant/core/blob/dev/homeassistant/components/reolink/binary_sensor.py) with device class `motion`. Avoid AI classifiers and detection switches. Check the channel manually, especially for NVRs and renamed sensors. Device metadata alone cannot prove a channel match.
- A separate dot appears only when that sensor reports `on` and the camera reports idle, on, streaming or recording. The dot does not indicate a person or recording. Hide it with `show_motion: false`. Reduced motion or `animations: false` keeps it still. Use `compact: true` for a shorter illustration.

## Manufacturer references

Each selector represents the white enclosure with dark optics in the linked product imagery. Shared housings use the same drawing. Hardware revisions and integration settings can affect entity availability. The preview uses simulated data without physical hardware.

| Model | YAML value | Front reference |
|---|---|---|
| [Tapo C100](https://www.tapo.com/en/product/smart-camera/tapo-c100/) | `tapo_c100` | [White enclosure](<https://static.tp-link.com/Tapo-c100-1_normal_1578559517394b.jpg>) |
| [Tapo C110](https://www.tapo.com/en/product/smart-camera/tapo-c110/) | `tapo_c110` | [White enclosure](<https://static.tp-link.com/Tapo_c100-overview_normal_1616655163753g.jpg>) |
| [Tapo C120](https://www.tapo.com/en/product/smart-camera/tapo-c120/) | `tapo_c120` | [White enclosure](<https://static.tp-link.com/upload/image-line/01_normal_20231023030053x.jpg>) |
| [Tapo C200](https://www.tapo.com/en/product/smart-camera/tapo-c200/) | `tapo_c200` | [White enclosure](<https://static.tp-link.com/Tapo-C200_EU_1.0_1908_English_01_normal_1568705560286e.png>) |
| [Tapo C210](https://www.tapo.com/en/product/smart-camera/tapo-c210/) | `tapo_c210` | [White enclosure](<https://static.tp-link.com/1_normal_1616234980592x.jpg>) |
| [Tapo C220](https://www.tapo.com/en/product/smart-camera/tapo-c220/) | `tapo_c220` | [White enclosure](<https://static.tp-link.com/upload/image-line/01_normal_20250610013736y.jpg>) |
| [Tapo C225](https://www.tapo.com/en/product/smart-camera/tapo-c225/) | `tapo_c225` | [White enclosure](<https://static.tp-link.com/upload/image-line/Tapo_C225(EU_)1.0-F-package-new_normal_20220825023611z.png>) |
| [Tapo C325WB](https://www.tapo.com/en/product/smart-camera/tapo-c325wb/) | `tapo_c325wb` | [White enclosure](<https://static.tp-link.com/upload/image-line/Tapo_C325WB(US)_1.0-CMYK-low_normal_20230417103921d.png>) |
| [Tapo C520WS](https://www.tapo.com/en/product/smart-camera/tapo-c520ws/) | `tapo_c520ws` | [White enclosure](<https://static.tp-link.com/upload/image-line/Tapo_C520WS_EU_1.0_overview_01_normal_20230518095424i.jpg>) |
| [Reolink E1 Pro](https://reolink.com/product/e1-pro/) | `reolink_e1_pro` | [White enclosure](<https://home-cdn.reolink.us/wp-content/uploads/2025/04/Reolink-E1-Pro-%E2%80%93-1@1x.jpg>) |
| [Reolink E1 Zoom](https://reolink.com/product/e1-zoom/) | `reolink_e1_zoom` | [White enclosure](<https://home-cdn.reolink.us/wp-content/uploads/2024/11/Reolink-E1-Zoom-%E2%80%93-1.jpg>) |
| [Reolink RLC-810A](https://reolink.com/product/rlc-810a/) | `reolink_rlc_810a` | [White enclosure](<https://home-cdn.reolink.us/wp-content/assets/tespecs/rlc-810a-1.png>) |
| [Reolink RLC-811A](https://reolink.com/product/rlc-811a/) | `reolink_rlc_811a` | [White enclosure](<https://home-cdn.reolink.us/wp-content/assets/tespecs/rlc-811a-1.png>) |
| [Reolink RLC-820A](https://reolink.com/product/rlc-820a/) | `reolink_rlc_820a` | [White enclosure](<https://home-cdn.reolink.us/wp-content/assets/tespecs/rlc-820a-1.png>) |
| [Reolink CX410](https://reolink.com/product/cx410/) | `reolink_cx410` | [White enclosure](<https://home-cdn.reolink.us/wp-content/uploads/2024/07/CX410-1.jpg>) |
