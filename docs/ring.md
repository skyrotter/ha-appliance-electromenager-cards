# Ring devices

84 Ring devices have their own drawing: 20 doorbells, 31 cameras, and 33 for the alarm, sensors, lighting, chimes and intercoms. Set `model` on the card in the table; the page of the card lists the finishes and options.

![Ring doorbells](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/ring-doorbells.webp)

![Ring cameras](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/ring-cameras.webp)

![Ring Alarm, sensors, lighting, chimes and intercoms](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/ring-home.webp)

**HA** = [Home Assistant's Ring integration](https://www.home-assistant.io/integrations/ring/), **mqtt** = [ring-mqtt](https://github.com/tsightler/ring-mqtt).

| Kind | Drawn | Card | Works with | No drawing |
|---|---|---|---|---|
| Doorbells | all 20 looks: Video Doorbell 1st and 2nd Gen, 2, 3 (and 4), 3 Plus; Battery Doorbell, Plus (and Pro), 2K, 2K Plus, 4K Pro; Wired, Pro, Pro 2, Elite; Wired Doorbell 2K, 2K Plus, 4K Pro, 4K Elite; Peephole Cam and Peephole Cam 2K | [`video-doorbell`](cards/video-doorbell.md#ring-doorbells) | HA, mqtt | |
| Cameras | Indoor Cam 1st Gen, 2nd Gen, 2K, 4K; Pan-Tilt Indoor Cam, 2K; Outdoor Cam Plus, 2K, 4K Plus, 4K Pro; Stick Up Cam 1st, 2nd and 3rd Gen, Pro; six Spotlight Cams; six Floodlight Cams; Elite 140, 180, 270, 360; Dome Cam 4K | [`camera`](cards/camera.md#ring-cameras) | HA, mqtt | Drone Cam, Rover Cam, Car Cam: in neither integration |
| Chimes, intercoms | Chime 2nd and 3rd Gen, Chime Plus, Chime Pro 2nd Gen; Intercom Audio, Intercom Video | [`video-doorbell`](cards/video-doorbell.md#ring-chimes-and-intercoms) | HA, mqtt | Chime and Chime Pro 1st Gen: use `ring_chime_2` or `ring_chime_pro` |
| Alarm | Base Station 1st and 2nd Gen, Keypad 1st and 2nd Gen, Panic Button, Outdoor Siren | [`alarm-keypad`](cards/alarm-keypad.md#ring-alarm) | mqtt | Alarm Pro Base Station: only its alarm panel comes through, use `ring_base_2` |
| Contact sensors | Contact Sensor 1st and 2nd Gen, Outdoor Contact Sensor | [`door-sensor`](cards/door-sensor.md) | mqtt | Retrofit Alarm Kit: its zones are contact sensors, use a door or window |
| Motion, glass, post | Motion Detector 1st and 2nd Gen, Glass Break Sensor, Smart Lighting Motion Sensor, Mailbox Sensor | [`motion-sensor`](cards/motion-sensor.md) | mqtt | |
| Water, smoke | Flood & Freeze Sensor (1st Gen); Smoke & CO Listener | [`leak-detector`](cards/leak-detector.md), [`smoke-detector`](cards/smoke-detector.md) | mqtt | |
| Extenders, bridge | Range Extender 1st and 2nd Gen, Smart Lighting Bridge 2nd Gen | [`gateway`](cards/gateway.md) | mqtt | Bridge 1st Gen: use `ring_bridge_2` |
| Lighting | Pathlight, Solar Pathlight, Solar Steplight, Spotlight, Floodlight; A19 bulb | [`garden-spotlight`, `light-bulb`](cards/lights.md#ring-smart-lighting) | mqtt | PAR38 bulb, solar floodlight, solar wall light: use `ring_floodlight` or another bulb |
| Plugs | Outdoor Smart Plug, Smart Lighting Transformer | [`simple-switch`](cards/simple-switch.md) | mqtt | |

Not drawn either: the Sidewalk sensors (neither integration reports them), devices of other makers on a Ring account, and accessories without a state of their own such as solar panels and batteries.

Every state that these integrations report changes the drawing, and the device keeps its size and place. The tables are on the page of each card.

![A Ring doorbell, camera, keypad and sensor in several states](https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/ring-states.webp)

## Which model for a newer device

- The Battery Doorbell 2K Plus, Wired Doorbell 4K Elite, Peephole Cam 2K, Elite 180, Elite 270 and Dome Cam 4K are not in the list of known devices of one or both integrations. They can arrive with fewer entities. The card draws what you set and leaves the rest out.
- Devices with the same housing share one value, for instance Video Doorbell 3 and 4.
