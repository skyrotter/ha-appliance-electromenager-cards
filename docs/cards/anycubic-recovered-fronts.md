# Anycubic front views and reported states

The printer picker adds 15 choices to [the previous 94](printer-3d-native-category-scope.md). Each Combo includes the indicated unit in the drawing. The separate Kobra X photo still uses `kobrax`. The SVG shows the four overhead positions and the integrated changer.

The [original contribution](https://github.com/samdrake113/ha-appliance-electromenager-cards/commit/a0654402215510fabb1c5244e271a571f11e9591) supplies the front artwork. The manufacturer references below identify the physical configurations. Integration support varies by model. Only the linked projects and their users have tested hardware.

![Current front views with simulated HA data in Chromium](../anycubic-recovered-fronts.png)

## Filament printers

[Local model IDs 20024–20030 and ACE model IDs](https://github.com/chrisfore/anycubic_ha_local/blob/a5ecb89caed726f15914101d6769b0b845cd8807/custom_components/anycubic/const.py) identify the Kobra 3, S1, 3 Max, 3 V2, 4, S1 Max and X respectively. The [cloud support table and hardware reports](https://github.com/Nino6689/hass-anycubic/blob/bc86edba169d6d8f427cac3cb3a1f4a3bf126c09/README.md) include S1, S1 Max, 3 Combo, 4 and X. The 3 V2 and 3 Max entries combine local model support and the OEM ACE configurations. Specific sensors depend on firmware and attached units.

| Model selector | Manufacturer reference | Stock front |
|---|---|---|
| `kobras1_combo_svg` | [Kobra S1 Combo](https://help.anycubic.com/en/fdm-3d-printer/kobra-s1-combo/quick-start-guide) | Dark enclosure, silver trim, ACE Pro on top |
| `kobras1max_combo_svg` | [Kobra S1 Max Combo](https://help.anycubic.com/en/fdm-3d-printer/kobra-s1-max-combo) | Larger enclosure, upper screen, ACE 2 Pro on top |
| `kobra3_combo_svg` | [Kobra 3 Combo](https://www.anycubic.com/kobra-3-combo) | Silver uprights, dark base, ACE Pro on left |
| `kobra3v2_combo_svg` | [Kobra 3 V2 manual](https://wiki.anycubic.com/k3-v2/Anycubic%20Kobra%203%20V2%20combo%20User%20Manual-EN-V1.0.pdf) | Revised head and frame, ACE Pro on left |
| `kobra3max_combo_svg` | [Kobra 3 Max and ACE Pro](https://wiki.anycubic.com/en/fdm-3d-printer/kobra-3-max/ace-pro-k3-of-k3-max) | Wider braced frame, ACE Pro on left |
| `kobra4_svg` | [Kobra 4](https://help.anycubic.com/en/fdm-3d-printer/kobra-4-combo) | Light frame and head, black rail accents |
| `kobra4_combo_svg` | [Kobra 4 Combo](https://help.anycubic.com/en/fdm-3d-printer/kobra-4-combo) | Same chassis, ACE 2 Pro on right |
| `kobrax_svg` | [Kobra X manual](https://wiki.anycubic.com/kobra-x/M02010203-Kobra%20X%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C-EN-260106.pdf) | Light frame, integrated changer and overhead holders |

The seven existing bare configurations retain their [original keys and artwork](anycubic-neptune-verified-fronts.md). Saved YAML using `kobra2pro_svg`, `kobra2max_svg`, `kobra3_svg`, `kobra3v2_svg`, `kobra3max_svg`, `kobras1_svg` or `kobras1max_svg` gets the donor drawing and the same read-only profile as its `anycubic_`-prefixed key. No second picker entry is added. The new SVG keys also accept the prefix.

## Resin printers

| Model selector | Manufacturer front | HA source and scope |
|---|---|---|
| `photonp1_svg` | [Photon P1](https://wiki.anycubic.com/en/resin-3d-printer/anycubic-photon-p1/faq), brown lid and white base | [P1 LAN printer state and progress](https://github.com/modrzew/hass-anycubic-photon-p1/blob/f33ceb5bc47388412a7a378ed58649736a5a6834/custom_components/anycubic_photon_p1/sensor.py) |
| `photonmonom7pro_svg` | [Mono M7 Pro](https://www.anycubic.com/en/photon-m7-pro), smoked lid and side tank | [M7 Pro job status](https://github.com/phongnguyen14786/Anycubic-M7-Pro/blob/b09be2193805e1a3326079dda436ecbbb54feb29/custom_components/anycubic_m7pro/sensor.py) |
| `photonmonom5s_svg` | [Mono M5s](https://help.anycubic.com/en/resin-3d-printer/photon-mono-m5s), amber lid and graphite base | [Basic cloud support](https://github.com/Nino6689/hass-anycubic/blob/bc86edba169d6d8f427cac3cb3a1f4a3bf126c09/README.md) |
| `photonmonox_svg` | [Mono X](https://wiki.anycubic.com/en/resin-3d-printer/mono-x), yellow cover and silver strip | [Owner reports working Wi-Fi integration on firmware 3.5.4](https://github.com/adamoutler/anycubic-homeassistant/issues/3#issuecomment-1279984679). Another report in the same thread describes setup failure. |
| `photonmonox6k_svg` | [Mono X 6K](https://uk.anycubic.com/products/anycubic-photon-mono-x-6k), yellow cover and black base | [Wi-Fi integration tested on 6K](https://github.com/adamoutler/anycubic-homeassistant/blob/ba058f463233b7e36fb41b00fcbe2d72f0e72694/README.md) |
| `photonmonose_svg` | [Mono SE](https://store.anycubic.com/products/photon-mono-se-lcd-3d-printer), navy door and yellow window | [Legacy integration tested on Mono SE](https://github.com/sopelj/hass-anycubic-printer-component/tree/af40fc417b1c5c30e29f105414453fff5537da60). Map its State sensor explicitly. Current HA compatibility is unverified. |
| `photonm3premium_svg` | [M3 Premium](https://help.anycubic.com/en/resin-3d-printer/photon-m3-premium), double amber cover and silver sides | [M3 Premium state and progress](https://github.com/An-nym-us/ha-anycubic-photon/blob/945ea4b724e555598a8c61162d7496714801c8fe/custom_components/anycubic_photon/sensor.py). Also accepts `photonmonom3premium_svg`. |

## Configuration

Map the integration's job state as `entity` and a measured percentage as `progress`. With separate printer and cloud job sensors, use the printer status as `entity` and the job state as `stage`. A retained result cannot interrupt a busy printer. An unavailable or offline primary sensor suppresses activity. Checking, monitoring, slicing, downloading and levelling report busy. Only actual preheating or heating states show heating. The marker pulses for heating and printing. Progress transitions between reported percentages, with reduced motion and disabled animations respected.

```yaml
type: custom:appliance-printer-3d-card
model: kobra4_combo_svg
entity: sensor.workshop_status
progress: sensor.workshop_job_progress
ams:
  - sensor.workshop_slot_1
  - sensor.workshop_slot_2
  - sensor.workshop_slot_3
  - sensor.workshop_slot_4
ams_active:
  - sensor.workshop_loaded_slot
```

The entity IDs above are examples. List slots in physical order, then one loaded-slot sensor per four slots. A second unit uses slots 5–8 below the drawing. Each loaded-slot sensor counts from 1 to 4. The card reads the material and validated `color_hex` or `color` attributes. Local `Unknown` means an untagged spool, `Empty` means no spool, and unavailable data has no active indicator. See the [local definitions](https://github.com/chrisfore/anycubic_ha_local/blob/a5ecb89caed726f15914101d6769b0b845cd8807/custom_components/anycubic/definitions.py) and [cloud coordinator](https://github.com/Nino6689/hass-anycubic/blob/bc86edba169d6d8f427cac3cb3a1f4a3bf126c09/custom_components/anycubic_cloud/coordinator.py).

## Scope and history

Kobra 2 Plus appears in the experimental local ID table. [Wi-Fi support remains untested](https://github.com/adamoutler/anycubic-homeassistant/issues/9). Photon P1 Max has [library connectivity](https://github.com/Nino6689/anycubic-cloud-api/pull/2) and [light handling](https://github.com/Nino6689/hass-anycubic/releases/tag/v2.9.14-beta.2). Both await exact HA job-state evidence.

The [original guide](https://github.com/samdrake113/ha-appliance-electromenager-cards/blob/a0654402215510fabb1c5244e271a571f11e9591/docs/cards/printer-3d.md#anycubic-printers-drawn) and four historical previews document the donor version. They include held models and effects absent from the current card. The current drawings stay stationary, without simulated resin exposure, physical motion, maintenance thresholds or actuation.

[Original Kobra range](../anycubic-range.webp) · [Original Kobra states](../anycubic-states.webp) · [Original Photon range](../anycubic-photon.webp) · [Original Photon states](../anycubic-photon-states.webp)
