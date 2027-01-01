# Lenovo ThinkCentre Tiny fronts

Ten new black, native frontal model selectors for the existing Mini PC card. Each selector describes a marketed generation rather than conflating the readily similar models. The existing M720s SFF, M920q and M715q artwork is unchanged. The face is drawn horizontally, with straight-on proportions based on Lenovo's 1 L enclosure references; no side, rear, mounting or accessory geometry is inferred.

| Model key | Front | OEM source |
|---|---|---|
| `lenovo_m710q` | Perforated front, two audio jacks, two USB-A, power | [User Guide / HMM, cover and front view](https://download.lenovo.com/pccbbs/thinkcentre_pdf/m710q_ug_hmm_en.pdf) |
| `lenovo_m720q` | Perforated front, two audio jacks, USB-C and USB-A | [PSREF, p1](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M720_Tiny/ThinkCentre_M720_Tiny_Spec.PDF) |
| `lenovo_m75q_gen1` | Perforated front, two audio jacks, USB-C and USB-A, red divider | [PSREF, p1](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M75q_Tiny/ThinkCentre_M75q_Tiny_Spec.PDF) |
| `lenovo_m75q_gen2` | Ribbed black front, combo audio, USB-A, USB-C | [PSREF, p1](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M75q_Gen_2/ThinkCentre_M75q_Gen_2_Spec.PDF) |
| `lenovo_m75q_gen5` | Ribbed black front, combo audio, two USB-A, USB-C | [PSREF, p1](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M75q_Gen_5/ThinkCentre_M75q_Gen_5_Spec.PDF) |
| `lenovo_m90q_gen1` | Ribbed black front, combo audio, USB-A, USB-C | [PSREF, p1](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M90q/ThinkCentre_M90q_Spec.PDF) |
| `lenovo_m90q_gen2` | Ribbed black front, combo audio, USB-A, USB-C | [PSREF, p1](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M90q_Gen_2/ThinkCentre_M90q_Gen_2_Spec.PDF) |
| `lenovo_m90q_gen3` | Ribbed black front, combo audio, two USB-A, USB-C | [PSREF, p1](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M90q_Gen_3/ThinkCentre_M90q_Gen_3_Spec.PDF) |
| `lenovo_m90q_gen4` | Ribbed black front, combo audio, two USB-A, USB-C | [PSREF, p1](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M90q_Gen_4/ThinkCentre_M90q_Gen_4_Spec.PDF) |
| `lenovo_m90q_gen5` | Ribbed black front, combo audio, two USB-A, USB-C | [PSREF, p1](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M90q_Gen_5/ThinkCentre_M90q_Gen_5_Spec.PDF) |

Closely matched physical layouts intentionally share drawings; port counts and ordering follow the illustrated reference. The ports, power button and physical lamps are fixed art, not actionable or live indicators. No unsupported finishes, generations or optional hardware are included.

## Home Assistant

Use actual manually mapped [Glances](https://www.home-assistant.io/integrations/glances/) or [System Monitor](https://www.home-assistant.io/integrations/systemmonitor/) entities for the monitored host, not the HA guest VM or a different machine. The shared exact Mini PC host telemetry logic is introduced by the HP Desktop Mini range. See [the shared telemetry details](hp-desktop-mini.md). There is no Lenovo-specific Home Assistant integration, inferred physical power state, control or fake port/fan/disk activity. Only the externally drawn CPU activity indicator moves when valid measured CPU is at least 8%; actual percentages update the gauges; offline and unknown suppress invalid/stale readings. Reduced motion and explicit false animation deactivate motion.

```yaml
type: custom:appliance-mini-pc-card
model: lenovo_m90q_gen3
entity: binary_sensor.example_host_reachable
entity_cpu: sensor.example_cpu_usage
entity_ram: sensor.example_memory_usage
entity_disk: sensor.example_disk_usage_percent
entity_cpu_temp: sensor.example_cpu_temperature
```

No physical hardware was tested.

## Actual card state galleries

These GIFs are screenshots of running built cards with simulated HA readings. The intentional state holds demonstrate the visible transition states, not runtime frame rate. Reduced-motion checks passed separately.

- M710q/M720q/M75q Gen 1: [normal](../roadmap-lenovo-tiny-0-normal.gif), [compact](../roadmap-lenovo-tiny-0-compact.gif)
- M75q Gen 2/5 and M90q Gen 1: [normal](../roadmap-lenovo-tiny-1-normal.gif), [compact](../roadmap-lenovo-tiny-1-compact.gif)
- M90q Gen 2–5: [normal](../roadmap-lenovo-tiny-2-normal.gif), [compact](../roadmap-lenovo-tiny-2-compact.gif)
