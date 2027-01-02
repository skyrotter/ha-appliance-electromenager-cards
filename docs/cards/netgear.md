# NETGEAR Traffic Meter

Choose the original **R6300** (`netgear_r6300`) or **WNDR4500** (`netgear_wndr4500`) in the Internet box picker. The bare model number and NETGEAR name also work. Check the hardware label first. Suffixed revisions and Orbi devices are outside this mapping.

![Synthetic daily counters at 320 px](../netgear-320.png)
![Synthetic daily counters at 160 px](../netgear-160.png)

## Setup

Use the [NETGEAR integration](https://www.home-assistant.io/integrations/netgear/). Check whether the router reports Traffic Meter data. Home Assistant disables these diagnostic sensors by default. Enable the desired sensors in Home Assistant and select them manually from the same router. Replace the example IDs with your own.

```yaml
type: custom:appliance-internet-box-card
model: netgear_r6300
entity_data_received: sensor.router_download_today
entity_data_sent: sensor.router_upload_today
```

Map **Download today** to received and **Upload today** to sent. You may omit either. The card displays the reported data size and unit, including zero. Unavailable, unknown and incompatible readings show a dash. The card checks registry details when present. Without those details the user must verify the router and direction. Home Assistant can restore previous values, so check freshness in the sensor history. The Today label identifies the source counters. The static fronts make no claims about speed, connectivity, power or indicator state. There are no router commands.

## Evidence

* NETGEAR [R6300 manual](https://www.downloads.netgear.com/files/GDC/R6300/R6300_UM_18Jun12.pdf) page 9 shows the dark front and amber base. Traffic Meter starts on page 103.
* NETGEAR [WNDR4500 manual](https://www.downloads.netgear.com/files/GDC/WNDR4500/WNDR4500_UM_07DEC2011.pdf) page 9 shows the narrow vertical controls and stand. Traffic Meter starts on page 102.
* Home Assistant Core 2026.12.4 [manifest](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/netgear/manifest.json) pins [pynetgear 0.10.10](https://pypi.org/project/pynetgear/0.10.10/), which names both routers as tested. The [sensor source](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/netgear/sensor.py#L80-L96) defines `NewTodayDownload` and `NewTodayUpload` in MB. [Router sensor handling](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/netgear/sensor.py#L362-L418) explains restoration and missing values. Availability depends on the router response and firmware. The previews use synthetic fixtures.
