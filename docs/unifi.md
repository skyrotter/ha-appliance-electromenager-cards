# Ubiquiti devices

Drawings of Ubiquiti devices: 190 for the network, storage, power and audio (UniFi, EdgeRouter and airMAX) and 91 for UniFi Protect and UniFi Access. Set `model` on the card in the tables; the page of the card lists the values, colours and options.

**HA** = [UniFi Network](https://www.home-assistant.io/integrations/unifi/) in Home Assistant, **airOS** = [airOS](https://www.home-assistant.io/integrations/airos/) in Home Assistant. **Protect** = [UniFi Protect](https://www.home-assistant.io/integrations/unifiprotect/) and **Access** = [UniFi Access](https://www.home-assistant.io/integrations/unifi_access/) in Home Assistant. The others are community integrations: **Insights** = [UniFi Insights](https://github.com/tinkerologie/ha-unifi-insights), **Mobility** = [UniFi Mobility](https://github.com/xiaxiaxiamagic/unifi-mobility-ha), **Play** = [UniFi Play](https://github.com/willbeeching/ha-unifiplay), **EdgeOS** = [ha-edgeos](https://github.com/jonny550993/ha-edgeos), **UNAS** = four integrations, named on the [NAS page](cards/nas.md#unifi-unas). The pages of the cards for Protect and Access name the community integrations that add more entities.

## Network, storage, power and audio

![UniFi access points](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/unifi-access-points.webp)

![UniFi gateways and EdgeRouters](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/unifi-gateways.webp)

![UniFi switches](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/unifi-switches.webp)

![UniFi bridges, airMAX radios, mobile routers and backup](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/unifi-links-radios.webp)

![UniFi storage, power and audio](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/unifi-storage-power-audio.webp)

| Kind | Drawn | Card | Works with | No drawing |
|---|---|---|---|---|
| Access points | Wi-Fi 7: U7 Lite, Long-Range, Pro, Pro Max, Pro XG, Pro XGS, In-Wall, Pro Wall, Pro XG Wall, Mesh Wall, Mesh, Outdoor, Pro Outdoor, Industrial; E7, E7 Campus, E7 Audience. Wi-Fi 6: U6+, Lite, Long-Range, Pro, Enterprise, In-Wall, Enterprise In-Wall, Extender, Mesh, Mesh Pro. Earlier: AC Lite, Long-Range, Pro, HD, In-Wall, Mesh, Mesh Pro; nanoHD, In-Wall HD, BeaconHD, FlexHD, AP XG, BaseStation XG, Swiss Army Knife | [`internet-box`](cards/internet-box.md#unifi) | HA, Insights | AC SHD: use `unifi_ac_hd`. E7 Campus Indoor, E7 Audience Indoor: use `unifi_e7_campus`, `unifi_e7_audience` |
| Gateways | Dream Router, 7 and 5G Max; Dream Machine, Pro, SE, Pro Max, Beast; Dream Wall; Express and Express 7; Cloud Gateway Ultra, Max, Fiber, Industrial; Gateway Lite, Max, Fiber, Pro, Enterprise; Enterprise Firewall and Firewall Core; USG, USG-PRO-4, USG-XG-8 | [`internet-box`](cards/internet-box.md#unifi) | HA, Insights | |
| EdgeRouters | X, X SFP, 4, 6P, 10X, 12, 12P, Lite, PoE, 8, Infinity | [`internet-box`](cards/internet-box.md#edgerouters) | EdgeOS (source read, not tried on a router) | EdgeRouter Pro (ERPro-8): discontinued, left out |
| Bridges | Building Bridge, alone or as a pair; Device Bridge, Pro, Pro Sector, IoT; AirWire | [`internet-box`](cards/internet-box.md#unifi-bridges-and-point-to-point-links) | HA | Building Bridge XG: use `unifi_ubb` |
| airMAX radios | LiteBeam 5AC, NanoBeam 5AC, PowerBeam 5AC 420 and 620 mm, NanoStation 5AC and Loco, LiteAP GPS, NanoStation M5 and M5 loco | [`internet-box`](cards/internet-box.md#airmax-radios) | airOS | NanoStation M2, M2 loco: use the M5 models |
| Mobile routers, 5G and LTE backup | Mobile Router, Industrial, Ultra; 5G Max, 5G Max Outdoor, 5G Backup, LTE Backup, LTE Backup Pro | [`internet-box`](cards/internet-box.md#unifi-mobile-routers-and-5g-backup) | Mobile routers: Insights, Mobility. Backup: HA | Travel routers: no integration found |
| Switches | Flex, Ultra, Lite, Standard, Pro, Pro Max, Pro HD, Pro XG, Enterprise, Aggregation, Campus (ECS), Audio/Video (EAV), WAN, Mission Critical, Industrial, Long-Range, Device Bridge Switch, Leaf, and the US models | [`poe-switch`](cards/poe-switch.md#unifi-models) | HA, Insights | |
| Storage | UNAS 2, 4, Pro, Pro 4, Pro 8 | [`nas`](cards/nas.md#unifi-unas) | UNAS | Enterprise NAS (ENAS): in none of the lists of supported devices that we read |
| Battery backup | UPS Tower, UPS 2U, UPS 2U Pro | [`ups`](cards/ups.md#unifi-ups) | HA | |
| Power distribution | PDU Pro (USP-PDU-Pro), with its 20 outlets | [`ups`](cards/ups.md#unifi-usp-pdu-pro) | HA | Hi-Density, Redundant Power, Smart Plug, Power Strip: see below |
| Audio | PowerAmp, PoE Audio Port | [`smart-speaker`](cards/smart-speaker.md#unifi-play) | Play | In-ceiling and in-wall speakers: passive, the PowerAmp drives them |

Every state that these integrations report changes the drawing, and the device keeps its size and place. The tables are on the page of each card.

![Access point, gateway and two switches, each connected, upgrading, provisioning, isolated, not adopted and offline](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/unifi-network-states.webp)

## Protect and Access

![UniFi cameras](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/unifi-cameras.webp)

![UniFi doorbells, intercoms, readers and hubs](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/unifi-doors.webp)

![UniFi alarm devices, sirens, sensors, floodlight and Viewport](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/unifi-sensors.webp)

![UniFi recorders](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/unifi-recorders.webp)

| Kind | Drawn | Card | Works with | No drawing |
|---|---|---|---|---|
| Cameras | all 45 in the table of the card page, G3 to G6 and AI | [`camera`](cards/camera.md#unifi-protect-cameras) | Protect | first generation (UVC): see below |
| Recorders | UNVR, UNVR Pro, UNVR G2, UNVR G2 Pro, UNVR Instant, Enterprise NVR, Enterprise NVR Core, CloudKey+ | [`nvr`](cards/camera.md#unifi-protect-recorders) | Protect | AI Key, AI Port: no entity of their own |
| Doorbells | Doorbell Lite, G4 Doorbell, G4 Doorbell Pro, G6 Entry, G6 Pro Entry | [`video-doorbell`](cards/video-doorbell.md#unifi-doorbells) | Protect | |
| Intercoms | G3 Intercom, Intercom | [`video-doorbell`](cards/video-doorbell.md#unifi-intercoms) | Access, Protect | Intercom Viewer: see below |
| Doors | G3 Reader, Pro, Flex and Fingerprint, G2 Reader and Pro, Reader Lite, Retrofit Reader and Fingerprint, Access Ultra; Door Hub, Door Hub Mini, Gate Hub, Enterprise Access Hub, Retrofit Hub | [`door-access`](cards/door-access.md) | Access | first generation: see below |
| Alarm | Alarm Hub, Alarm Keypad, KeyFob (symbols or numbers), Relay | [`alarm-device`](cards/alarm-device.md) | Protect, community | Action Button, SuperLink Gateway: see below |
| Sirens, chimes | Siren, Siren PoE, WiFi and PoE Smart Chime | [`siren`](cards/siren.md) | Protect | AI Speaker, AI Horn Speaker: see below |
| Sensors | Entry and Recessed Entry | [`door-sensor`](cards/door-sensor.md#unifi-sensors) | Protect | |
| | Motion, Glass Break, All-In-One | [`motion-sensor`](cards/motion-sensor.md#unifi-sensors) | Protect | |
| | Environmental, Smoke and CO, Air Quality | [`leak-detector`](cards/leak-detector.md#unifi-sensors), [`smoke-detector`](cards/smoke-detector.md#unifi-smoke-and-co-alarm), [`air-quality`](cards/air-quality.md#unifi-air-quality-sensor) | Protect | |
| Light, viewer | Floodlight, Viewport | [`garden-spotlight`](cards/lights.md#unifi-floodlight), [`tv-box`](cards/tv-box.md) | Protect | |

The states of these devices have their own look too; a few states that mean the same share one, as the tables on the card pages show.

![UniFi camera, recorder, doorbell, intercom, siren, door and leak sensor in several states](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/unifi-states.webp)

## Left out

| Device | Why |
|---|---|
| UniFi Connect displays, Display Cast | only small community integrations, written against an interface that Ubiquiti does not document; some of their commands are guesses |
| Power Distribution Hi-Density (USP-PDU-HD) | nobody has published what it reports, so we could not check that its outlets reach Home Assistant |
| Redundant Power (USP-RPS) | Home Assistant gets its state, uptime and firmware, nothing about its six outputs |
| Smart Plug, Power Strip, RPS Pro (USP-Plug, USP-Strip, USP-RPS-Pro) | no longer sold; the plug and the strip report outlets without power, the RPS Pro nothing about its outputs |
| CloudKey, CloudKey Enterprise | Home Assistant gets the versions of their applications, nothing about the device |
| UniFi Talk phones and telephone adapter, EV Station, Remote KVM, audio/video bridge, cable internet, WiFiMan Wizard | no integration found (30 December 2026) |
| AI Speaker, AI Horn Speaker | no state in Home Assistant |
| SuperLink Gateway | only the state of its Thread network, in a community integration |
| Action Button, Intercom Viewer | in no integration that we read |
| First-generation Protect cameras (UVC) and Access hub and reader (UA-Hub, UA-Pro) | no more updates from Ubiquiti |
| Injectors, modules, cables, antennas, mounts, camera covers and light add-ons, racks, enclosures | passive: nothing to report |

## Which model for a newer device

- A device with the same housing as a drawn one can use its `model`; give it its own `name`.
- For another switch, choose the one with the same ports in the same order: the ports follow `model`.
