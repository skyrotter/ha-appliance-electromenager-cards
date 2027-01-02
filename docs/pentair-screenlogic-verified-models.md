# Pentair ScreenLogic: physical controller panel fronts

This range illustrates the **outdoor controller front panel** inside the documented load/power center, not an indoor display, wireless protocol adapter, cabinet door or remotely operated pool equipment. The closed cabinet and external ScreenLogic protocol adapter are separate accessories and do not have their own proven physical state in the native integration. No front switches depicted here are interactive.

[Official Home Assistant ScreenLogic integration](https://www.home-assistant.io/integrations/screenlogic/) explicitly supports IntelliTouch and EasyTouch via the ScreenLogic gateway. [Core device identity](https://github.com/home-assistant/core/blob/dev/homeassistant/components/screenlogic/entity.py) identifies a device by the protocol-adapter MAC address and uses the actual returned **controller_model**; [Core sensor implementation](https://github.com/home-assistant/core/blob/dev/homeassistant/components/screenlogic/sensor.py) exposes the enum `controller_state` from the controller's own diagnostic group. [The integration library's exact controller hardware mapping](https://github.com/dieselrabbit/screenlogicpy/blob/master/screenlogicpy/device_const/system.py) enumerates the following supported model identifiers. Only create these cards where the actual physical controller panel model and reported device match (the user must check the controller label; no model is guessed from the adapter MAC or pool circuits).

| Controller reported / physical panel | Card model | Verified panel references |
|---|---|---|
| EasyTouch2 8 | `pentair_easytouch2_8` | [OEM EasyTouch 8/4](https://www.pentair.com/en-us/products/residential/pool-spa-equipment/pool-automation/easytouch_controlsystems.html), [outdoor panel user guide](https://www.pentair.com/content/dam/extranet/nam/pentair-pool/residential/automation/easytouch/manual/easytouch-control-system-8-and-4-users-guide.pdf) |
| EasyTouch2 8P, pool-only | `pentair_easytouch2_8p` | Same documented 8/4 face |
| EasyTouch2 4 | `pentair_easytouch2_4` | Same documented 8/4 face with 8-only circuits not claimed |
| EasyTouch2 4P, pool-only | `pentair_easytouch2_4p` | Same documented 8/4 face |
| EasyTouch2 PL4 | `pentair_easytouch2_pl4` | [OEM PL4/PSL4](https://www.pentair.com/en-us/products/residential/pool-spa-equipment/pool-automation/easytouch_pl4_andpsl4poolandspacontrolsystems.html), [outdoor panel user guide](https://www.pentair.com/content/dam/extranet/nam/pentair-pool/residential/automation/easytouch/manual/easytouch-control-system-pl4-psl4-users-guide.pdf) |
| EasyTouch2 PSL4 | `pentair_easytouch2_psl4` | Same documented PL4/PSL4 panel |
| IntelliTouch i5+3S | `pentair_intellitouch_i5_3s` | [OEM Personality Kit installation guide, outdoor panel diagrams](https://www.pentair.com/content/dam/extranet/nam/pentair-pool/residential/automation/intellitouch/manual/manuals/IntelliTouch_Pool_and_Spa_Control_System_with_optional_IntelliChlor_Salt_Chlorine_Generator_Personality_Kit_Installation_Guide_English.pdf) |
| IntelliTouch i7+3 | `pentair_intellitouch_i7_3` | Same OEM installation guide |
| IntelliTouch i9+3 | `pentair_intellitouch_i9_3` | Same OEM installation guide |
| IntelliTouch i9+3S | `pentair_intellitouch_i9_3s` | Same OEM installation guide |
| IntelliTouch i10+3D | `pentair_intellitouch_i10_3d` | Same OEM guide, distinct dual-equipment layout |

EasyTouch 8/4 shares documented cream/olive panel and blue physical keys; PL4/PSL4 uses the documented dark slate face in the cream bezel. IntelliTouch uses the cream/olive front with static blue keys and actual model label, with an expanded dual system panel for i10+3D. The 8P/4P and PL4/PSL4 controller pairs share physical fronts rather than fabricating distinctions. Factory panel revisions and alternate finishes not supported by exact source evidence are not claimed. First-generation EasyTouch1, ambiguous single-vs-shared i5+3 identification, i10X expansion, SunTouch, and other separate physical controller/accessory ranges are held pending model-level artwork/telemetry confirmation.

The Jandy iAquaLink cloud integration identifies systems by serial but not their exact RS/PDA/iQ controller hardware. Its equipment child entities do not establish physical controller state or gateway identity. Those families are held rather than portraying pump, temperature, valve, connectivity or freeze status from another device.

## Actual read-only controller diagnostic

```yaml
type: custom:appliance-gateway-card
model: pentair_easytouch2_8
entity_pe_state: sensor.pool_controller_state
```

Choose the actual registered controller state entity. Native supported exact states `ready`, `sync`, `service` are shown as reported, with an **external card marker** green/static for Ready, blue/pulsing for Synchronizing, amber/static for Service. Unknown/unavailable are grey and static; no status is inferred from any unrelated entity, physical controller LEDs, pump/water/temperature/valve/freeze/chemical state, remote safety status, or cloud connection. A ready diagnostic is not a guarantee of pool or spa safety. This path is read-only; no restart, generic service actions, circuit controls, or extra actuator controls. Existing gateway cards continue to work normally.

## Actual card preview

![Pentair real controller card preview](pentair-controller-native-preview.gif)

Actual 25 fps browser rendering of controller diagnostic transitions with simulated HA entities. All eleven model options are verified separately in normal, compact and reduced-motion layouts. No live hardware or connected pool equipment has been tested.
