# HP EliteDesk and ProDesk Desktop Mini — verified fronts

These selections are manual physical model choices for the existing Mini PC card, not an HP-native integration. The native vector reference is the horizontal installed front of the approximately 177 × 34 mm Mini chassis, with original factory finish and no simulated power/diagnostic LEDs, physical airflow, fan or storage activity. The official documentation warns that optional model configurations may differ. We do not infer rear FlexPort, CPU, graphics, optical accessories, external stands or individual 35/65/95 W internal configurations from the front.

| Model key | Verified model/face | OEM evidence |
|---|---|---|
| `hp_elitedesk_800_g3` | EliteDesk 800 G3 DM silver/black, diagonal grille, USB-C + 2 USB-A, 2 audio | [HP service guide pp.9,14,136](https://h10032.www1.hp.com/ctg/Manual/c05381695.pdf#page=14) |
| `hp_elitedesk_800_g4` | EliteDesk 800 G4 DM silver/black, diagonal grille, same OEM connector layout | [HP service guide p.9](https://h10032.www1.hp.com/ctg/Manual/c06063157.pdf#page=9), [OEM QuickSpecs](https://h20195.www2.hp.com/v2/getpdf.aspx/c06040430.pdf?ver=11#page=1) |
| `hp_elitedesk_800_g5` | EliteDesk 800 G5 DM silver/black, diagonal grille, same OEM connector layout | [HP service guide p.9](https://h10032.www1.hp.com/ctg/Manual/c06439994.pdf#page=9) |
| `hp_elitedesk_800_g6` | EliteDesk 800 G6 DM 8WY20AV black, horizontal ribs, recessed dark control strip, USB-C + 2 USB-A + combo audio, power button before activity light | [HP product sheet pp.1–2](https://pcb.inc.hp.com/dc/api/productsheet/eu-en/2100000005/pdf/8WY20AV.pdf#page=1) |
| `hp_elitedesk_800_g8` | EliteDesk 800 G8 DM black, same broad horizontal-rib front, documented matching front connector positions | [OEM QuickSpecs p.1](https://h20195.www2.hp.com/v2/GetPDF.aspx/c07048012.pdf#page=1), [HP Support product image](https://support.hp.com/ee-en/product/setup-user-guides/hp-elitedesk-800-g8-desktop-mini-pc/2100017814) |
| `hp_prodesk_400_g3` | ProDesk 400 G3 DM silver/black, diagonal grille, 2 USB-A (no front USB-C), 2 audio | [HP service guide pp.10,14](https://h10032.www1.hp.com/ctg/Manual/c05381695.pdf#page=10) |
| `hp_prodesk_400_g4` | ProDesk 400 G4 DM silver/black, matching port/front bezel | [HP Support model image](https://support.hp.com/in-en/product/setup-user-guides/hp/model/21351206), [OEM image](https://hp.widen.net/content/cg5j0eexch/png/cg5j0eexch.png?color=ffffff00&dpi=72&h=400&w=400) |
| `hp_prodesk_400_g5` | ProDesk 400 G5 DM silver/black, 2 USB-A, 2 audio, no USB-C on front | [HP product page and image](https://jp.ext.hp.com/desktops/business/prodesk_400_g5_dm/), [HP product sheet](https://pcb.inc.hp.com/dc/api/spec-sheet/ww-en/29964343/pdf/7EM40EA.pdf#page=1) |
| `hp_prodesk_600_g4` | ProDesk 600 G4 DM silver/black, front USB-C + 2 USB-A + 2 audio | [HP service guide p.9](https://h10032.www1.hp.com/ctg/Manual/c06053268.pdf#page=9) |
| `hp_prodesk_600_g5` | ProDesk 600 G5 DM silver/black, same connector layout | [HP service guide p.9](https://h10032.www1.hp.com/ctg/Manual/c06440088.pdf#page=9), [HP product image](https://hp.widen.net/content/tancgp4pka/png/tancgp4pka.png?color=ffffff00&dpi=72&h=400&w=400) |
| `hp_prodesk_600_g6` | ProDesk 600 G6 DM black, horizontal ribs, three USB ports and one combo audio, power button then activity light | [OEM QuickSpecs C06640111 p.1](https://h30434.www3.hp.com/psg/attachments/psg/Business-PC-Workstation-POS/39001/1/c06640111.pdf#page=1) |

The model keys intentionally distinguish generations even where independently documented front geometry is shared. This is eleven new model selections, **not eleven different chassis**. Existing `hp_prodesk_600_g3` original photograph and associated behavior is unchanged; all earlier Mini PC models are preserved. ProDesk 400 G6, 600 G8, other regional/older variants and optional rear/side/stand configurations are held pending full exact OEM face evidence. No claim to cover all HP desktop PCs.

## Home Assistant data

Use an actual [Glances](https://www.home-assistant.io/integrations/glances/) instance monitoring the intended host (requires a compatible OS and Glances Web Server mode; [Glances documentation](https://glances.readthedocs.io/en/latest/)). [System Monitor](https://www.home-assistant.io/integrations/systemmonitor/) is appropriate only when the HA instance's visible OS metrics correspond to the intended physical host. If HA is running inside a VM/container, do not label guest metrics as the underlying PC. CPU temperature is OS/driver/hardware-dependent and not always supplied. Select actual measured entity IDs manually; no generic registry guessing, no wake/restart controls or OEM-native claim.

```yaml
type: custom:appliance-mini-pc-card
model: hp_elitedesk_800_g6
entity: binary_sensor.example_host_reachable  # optional actual host connectivity
entity_cpu: sensor.example_cpu_usage
entity_ram: sensor.example_memory_usage
entity_disk: sensor.example_disk_usage_percent
entity_cpu_temp: sensor.example_cpu_temperature
```

Optional `entity` can be a [Ping](https://www.home-assistant.io/integrations/ping/) connectivity report for that host. Offline means unreachable, not power off; absent/unknown status or invalid sensor values do not establish power state. If no connectivity sensor is selected, genuine monitored CPU/RAM/disk/temperature readings show monitored activity, not assured power or network status. CPU/RAM/disk percentages must report 0–100 and `%`; strict parsing rejects malformed, wrong-unit and out-of-range readings. A disconnected/unknown explicit host status hides stale mapped values. CPU activity cue is symbolic and external to the housing; it moves only with actual CPU usage at or above 8%, not physical fan/disk/network movement. Actual CPU/RAM/disk gauge value changes are visually animated without invented jitter. Measured temperatures and configurable limits provide a temperature warning, not a BIOS diagnostic. Actual network rate, power, energy, uptime and optional temperature readings can be mapped as supported; no implied outlet/port traffic or estimates. On the new HP fronts, disk percent sensors are required; optional capacity-only volume arithmetic is not used. Reduced motion and explicit `animations:false` stop movement.

No live device or physical hardware tested.

## Actual distribution previews
All eleven model selectors are shown in the actual built card under simulated HA host sensor inputs. These GIFs preserve real frontend sizes, measured load, resource limits, idle, unreachable and unknown states. Reduced-motion observations are documented in the test evidence.

- EliteDesk G3–G6: [normal](../roadmap-hp-desktop-mini-0-normal.gif) · [compact](../roadmap-hp-desktop-mini-0-compact.gif)
- EliteDesk G8 and ProDesk 400: [normal](../roadmap-hp-desktop-mini-1-normal.gif) · [compact](../roadmap-hp-desktop-mini-1-compact.gif)
- ProDesk 600 G4–G6: [normal](../roadmap-hp-desktop-mini-2-normal.gif) · [compact](../roadmap-hp-desktop-mini-2-compact.gif)
