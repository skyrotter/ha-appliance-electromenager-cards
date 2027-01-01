# Electrolux connected EHE6899 French-door refrigerators

Two exact 609L SmartSplit marketed variants in existing `custom:appliance-fridge-card`. EHE6899SA has independent actual HA community sample; EHE6899BA is an exact OEM connected dark-stainless physical sibling, not separately hardware-tested. No global/current catalogue completeness claim.

| Model | Exact evidence | Geometry and finish |
|---|---|---|
| `electrolux_ehe6899sa` | [Electrolux Australia](https://www.electrolux.com.au/fridges-and-freezers/fridges/ehe6899sa/), [OEM NZ exact packshot](https://www.electrolux.co.nz/resourceimageelectrolux/Public/Image2/product/105817/63083.png), [exact front dimensions](https://cdn.shopify.com/s/files/1/0641/9388/8321/files/50061759_596515.png?v=1763083157) | Natural stainless, 913W ×1782H ×746D mm, asymmetric top SmartSplit doors, left dispenser, recessed pulls, narrow independent FlexFresh drawer and lower freezer drawer. |
| `electrolux_ehe6899ba` | [Electrolux Australia](https://www.electrolux.com.au/fridges-and-freezers/fridges/ehe6899ba/), [OEM factsheet](https://resource.electrolux.com.au/Factsheet/RequestPdf?brand=Electrolux&modelNumber=EHE6899BA), [exact dark frontal photo](https://www.buysmarte.com.au/media/catalog/product/cache/ec2655fd2a5e88acf27fd36d41a2752b/e/l/electrolux_ehe6899ba.jpeg) | Same verified chassis, genuine dark stainless. Exact OEM app connectivity; actual entities on BA must be individually checked. |

EHE6799SA is listed in community README but exact physical OEM model identity not corroborated; held. No renamed alias or guessed drawing. Front preserved when stale generic side view/style/finish is configured. The small FR/FLEX/FZ badges beside (not on) the cabinet are explicitly symbolic visualizations of mapped Home Assistant reports; not physical lights, screens, fans, dispense or compressor movement.

## Mapping only genuine reports

[Actual EHE6899SA sample capabilities](https://github.com/albaintor/homeassistant_electrolux_status/blob/9cb741009ff0b7b715734267c4059543008cf4b8/samples/EHE6899SA/get_appliance_capabilities.json), [reported state](https://github.com/albaintor/homeassistant_electrolux_status/blob/9cb741009ff0b7b715734267c4059543008cf4b8/samples/EHE6899SA/get_appliance_state.json) and [integration catalogue](https://github.com/albaintor/homeassistant_electrolux_status/blob/9cb741009ff0b7b715734267c4059543008cf4b8/custom_components/electrolux_status/catalog_core.py) confirm independent read-only OFF/RUNNING appliance state sensors for fridge/freezer/extraCavity (diagnostic and disabled by default), independent actual door-class binary sensors, and setpoint fields `targetTemperatureC`, not actual measured air temperatures. No assumption that appliance RUNNING means compressor is active. Door aggregate does not reveal which upper door; no physical opening chosen or repeated. Existing generic fallback/device picker never populates named report paths: explicitly map genuine per-device entities, and skip unavailable paths. Optional setpoints are labelled Target, with explicit true C/F units, no alarms based on those numbers. If HA select lacks unit, specify only actual source unit in `temperature_unit`; do not use a guessed unit. Generic measured `temperature`, `freezer_temperature` and `flex_temperature` slots are ignored for these two named models to avoid misclassifying automatic number/setpoint fallbacks. Generic other models unchanged.

```yaml
type: custom:appliance-fridge-card
model: electrolux_ehe6899sa
entity: binary_sensor.example_fridge_appliance_state  # actual running class
freezer_operation: binary_sensor.example_freezer_appliance_state
flex_operation: binary_sensor.example_extra_cavity_appliance_state
# Map only explicitly available actual entity IDs:
door: binary_sensor.example_fridge_door
freezer_door: binary_sensor.example_freezer_door
flex_door: binary_sensor.example_extra_cavity_door
target_temperature: number.example_fridge_target_temperature
freezer_target_temperature: number.example_freezer_target_temperature
flex_target_temperature: select.example_extra_cavity_target_temperature
# Select may not publish units. Supply confirmed source unit only:
temperature_unit: C
```

An actual reported RUNNING or running-class binary sensor ON pulses only a symbolic compartment status dot. Each zone has distinct off, unknown, unavailable, unmapped and reported fault state; confirmed open door interrupts the corresponding pulse and shows a static door icon. No active dots from power, generic model/door choice, setpoint or a wrong binary sensor class. No state is inferred from missing data. Independent setpoints can still be shown if separately mapped/readable. Reduced motion or `animations: false` keeps all dots still. No native switch/power/temperature control added for these named selections. The dispenser is a static physical recess. No raw fan enum, ice/water state, filter-life percent, cooling/circulation, fast-mode inferred telemetry, or measured temperature asserted. Existing explicitly user-defined extra controls are unchanged but none are generated here. No live HA pairing or hardware access. Both exact model front/normal/compact/reduced fixtures passed; [actual distribution GIF](../roadmap-aeg-electrolux-fridge-00.gif) shows simulated independently reported compartment state and actual labelled setpoints, not a hardware test.
