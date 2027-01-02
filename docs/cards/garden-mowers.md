# GARDENA, Bosch and Segway robot mowers

Use `custom:appliance-robot-mower-solo-card` with an existing Home Assistant lawn mower entity. The new choices show activity and an optional battery reading. They have no controls. The model is a manual illustration choice. It cannot identify hardware, establish a connection or verify a mower's location, movement or safety.

## Pick a view

Use the front key or the shorter model key without a suffix for the front drawing. Select the top key for an overhead drawing. Omitting the model entirely keeps the original generic card. The existing [Worx choices](worx-landroid-models.md) and other [mower configurations](robots.md) keep their original keys and behavior.

| Model and OEM appearance reference | Finish depicted | Front | Overhead | Model-specific HA evidence |
|---|---|---|---|---|
| [GARDENA smart SILENO city 500 m² set, 19066-20](https://www.gardena.com/int/products/lawn-care/robotic-lawnmowers/robotic-mower-smart-sileno-city-500-m-set/967647303.html) | Silver, black and turquoise | `gardena_sileno_city_500_front` | `gardena_sileno_city_500_top` | [Owner status report](https://github.com/py-smart-gardena/hass-gardena-smart-system/issues/144) |
| [Bosch Indego S+ 500](https://www.bosch-diy.com/pl/pl/p/indego-s-500-06008b0302920) | Green and black | `bosch_indego_s_plus_500_front` | `bosch_indego_s_plus_500_top` | [Owner confirmed operation](https://github.com/sander1988/Indego/issues/135#issuecomment-877473004) |
| [Bosch Indego M+ 700](https://www.bosch-presse.de/pressportal/de/en/autonomous-lawn-care-for-medium-and-large-gardens-bosch-robotic-lawnmowers-indego-m-700-and-indego-m-700-207232.html) | Green and black | `bosch_indego_m_plus_700_front` | `bosch_indego_m_plus_700_top` | [Owner report with missing battery](https://github.com/sander1988/Indego/issues/120) and [alert history](https://github.com/sander1988/Indego/issues/240) |
| [Segway Navimow i108](https://navimow.segway.com/products/navimow-i108) | Graphite and orange | `navimow_i108_front` | `navimow_i108_top` | [Operation followed by loss of availability](https://github.com/segwaynavimow/NavimowHA/issues/86) |
| [Segway Navimow H800](https://navimow.segway.com/products/segway-navimow-h800-vf) | Grey and orange | `navimow_h800_front` | `navimow_h800_top` | [HA entity and activity example](https://github.com/segwaynavimow/NavimowHA/issues/63#issuecomment-4439306988) |
| [Segway Navimow X315](https://navimow.segway.com/pages/navimow-x3) | Silver, black and orange | `navimow_x315_front` | `navimow_x315_top` | [Reported state change and stale battery](https://github.com/segwaynavimow/NavimowHA/issues/11) |

These original illustrations simplify the factory shells. The [Bosch manual](https://www.bosch-diy.com/storage/de-de/indego-m-700-52912-original-pdf-399384-de-de.pdf) shows the shared S+ 500 and M+ 700 design, including types 3600HB0302 and 3600HB0303. The [integration model list](https://github.com/sander1988/Indego/blob/8541734b9ca3071cab5c401c97af23d1e1787f53/README.md#-supported-models) includes both generations of M+ 700. The S and M models without a plus are excluded. H800 uses the chassis shown in the H800-VF bundle without any accessory status. X315 uses the [X3 series shell](https://navimow.segway.com/pages/navimow-x3-specs). These examples are not regional or firmware certifications.

### Synthetic front and overhead examples

![Six front views with simulated HA readings](../mower-front.png)

![Six overhead views with simulated HA readings](../mower-top.png)

## Explicit entity mapping

```yaml
type: custom:appliance-robot-mower-solo-card
model: gardena_sileno_city_500_front
entity: lawn_mower.garden
entity_battery: sensor.garden_battery
```

Replace both example IDs with entities for the same mower. Device selection alone does not fill these fields for the six new models. The shared editor includes options for other mowers. These selections ignore custom images, actions, controls, extra sensors and error overrides. The error indication comes from the lawn mower activity itself.

- Mowing and returning pulse the status dot only. The hardware never moves. Use `animations: false` or system reduced motion to stop the cue.
- Paused, docked, idle and error are static. Docked does not establish charging. An error does not diagnose the cause.
- Missing or unavailable activity shows unavailable. Assumed, unknown or unsupported activity shows unknown. Both hide the last battery reading.
- The optional battery must be a non-assumed battery-class sensor reporting a numeric percentage from 0 to 100. No percentage comes from attributes or voltage. A cloud integration can retain stale values even while available.
- Use `layout: compact`, `show_status`, `show_battery`, `name`, `illustration_size`, `labels` and `language` as needed.

## Integration contracts checked

The card reads the state supplied by HA. It sends no requests to mower services. Model-specific owner accounts document real installations, including limitations. The previews and tests use synthetic fixtures. No live mower was tested.

- **GARDENA Smart System 3.4.0** — [manifest.json](https://github.com/py-smart-gardena/hass-gardena-smart-system/blob/1708d6b464c3ff589a068f616f3d5c6aeec4e864/custom_components/gardena_smart_system/manifest.json) · [lawn_mower.py](https://github.com/py-smart-gardena/hass-gardena-smart-system/blob/1708d6b464c3ff589a068f616f3d5c6aeec4e864/custom_components/gardena_smart_system/lawn_mower.py) · [sensor.py](https://github.com/py-smart-gardena/hass-gardena-smart-system/blob/1708d6b464c3ff589a068f616f3d5c6aeec4e864/custom_components/gardena_smart_system/sensor.py) · [const.py](https://github.com/py-smart-gardena/hass-gardena-smart-system/blob/1708d6b464c3ff589a068f616f3d5c6aeec4e864/custom_components/gardena_smart_system/const.py). Leaving and cutting can both map to mowing. Unknown service activity can map to paused or error. A battery entity requires the appropriate COMMON service data.
- **Bosch Indego 6.2.0** — [manifest.json](https://github.com/sander1988/Indego/blob/8541734b9ca3071cab5c401c97af23d1e1787f53/custom_components/indego/manifest.json) · [lawn_mower.py](https://github.com/sander1988/Indego/blob/8541734b9ca3071cab5c401c97af23d1e1787f53/custom_components/indego/lawn_mower.py) · [sensor.py](https://github.com/sander1988/Indego/blob/8541734b9ca3071cab5c401c97af23d1e1787f53/custom_components/indego/sensor.py) · [const.py](https://github.com/sander1988/Indego/blob/8541734b9ca3071cab5c401c97af23d1e1787f53/custom_components/indego/const.py). Unread alerts can map to error. Battery availability depends on operating data.
- **NavimowHA 1.1.1** — [manifest.json](https://github.com/segwaynavimow/NavimowHA/blob/37fb1d46e3f6f915ac1848cbbd7c7a986622fc86/custom_components/navimow/manifest.json) · [lawn_mower.py](https://github.com/segwaynavimow/NavimowHA/blob/37fb1d46e3f6f915ac1848cbbd7c7a986622fc86/custom_components/navimow/lawn_mower.py) · [sensor.py](https://github.com/segwaynavimow/NavimowHA/blob/37fb1d46e3f6f915ac1848cbbd7c7a986622fc86/custom_components/navimow/sensor.py) · [const.py](https://github.com/segwaynavimow/NavimowHA/blob/37fb1d46e3f6f915ac1848cbbd7c7a986622fc86/custom_components/navimow/const.py). Idle and charging can both map to docked. Vendor unknown can map to HA error. The card does not reverse these mappings.

## Excluded from this selection

The existing i105/i105E photo is unchanged. Bluetooth-only SILENO minimo lacks a verified match to the smart-system path. SILENO life and free reports did not establish a specific capacity and finish here. Indego 350/400 generations need a matching connected variant and shell. The i210 LiDAR report does not establish the LiDAR Pro or AWD variant. [X330 authentication trouble](https://github.com/segwaynavimow/NavimowHA/issues/49) and [an X350 app request](https://github.com/segwaynavimow/NavimowHA/issues/76) do not establish working HA telemetry. None of these additional variants has a new choice here.
