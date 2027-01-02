# Hayward / Goldline AquaLogic and ProLogic: local controller front panels

These three options depict the actual local control keypad/display fitted to the corresponding pool controller, not the outer enclosure, remote keypad, pump or separate RS-485 adapter. The black/blue AquaLogic P-4 and ProLogic P-4 use different enclosure geometry; the ProLogic PS-4 has its distinctive charcoal panel, round navigation cluster and red physical service key. All physical keys and indicator markings are static and noninteractive; the LCD is deliberately not populated with fabricated device readings. No alternative factory panel finishes are claimed.

| Exact verified controller and local panel | Card model | Model-level evidence and physical reference |
|---|---|---|
| AquaLogic AQL-P-4, GLX-LOCAL-P-4 | `hayward_aqualogic_p4` | [Integration dependency author explicitly tests AquaLogic P4, board GLX-PCB-MAIN, revision 2.91](https://github.com/swilson/aqualogic); [Hayward/Goldline AQL-P-4 OEM operation manual](https://images.inyopools.com/cloud/documents/goldline-aqua-logic-p4-operation.pdf); [exact local OEM replacement panel reference](https://www.poolweb.com/products/aqualogic-p-4-local-display-and-keypad) |
| ProLogic PL-P-4, GLX-PL-LOC-P-4 | `hayward_prologic_p4` | [Exact owner model and working AquaLogic integration report](https://community.home-assistant.io/t/hayward-aqualogic-prologic-automation/52340?page=16); [OEM PL-P-4 operation manual](https://commerce.hayward-pool-assets.com/magento/literature-manuals/US/Pool_Man/PLTPM-PL-P-4OperationPriortoOct08.pdf); [local OEM replacement panel](https://bestbuypoolsupply.com/products/display-local-pro-logic-p4-only-glx-pl-loc-p-4) |
| ProLogic PL-PS-4, GLX-PL-LOC-PS-4 | `hayward_prologic_ps4` | [Exact owner and working integration report](https://community.home-assistant.io/t/hayward-aqualogic-prologic-automation/52340?page=16); [OEM PS-series operation manual](https://commerce.hayward-pool-assets.com/magento/2026/PL-PS-4/092331DRevJ_2a34.pdf); [local OEM replacement panel](https://www.poolsuppliescanada.ca/hayward-glxpllocps4-display-local-prologic-ps-4.html) |

Other P/PS models, OmniLogic/OmniPL, NeoPool-based Hayward Aquarite/Hidroniser/UVScenic/Station, and individual pump models are not asserted as covered. The OmniLogic cloud integration puts equipment entities under the backyard system and does not establish their exact physical controller or pump model. NeoPool uses machine family/serial, but matching exact current physical enclosure/variant evidence and appropriate direct controller-only diagnostic remains unverified here. PS-8/16 exact owner integration/physical panel evidence remains unresolved. Do not reassign another system's device, circuit or sensor to this illustrated controller.

## Actual reported AquaLogic diagnostic only

[Official HA AquaLogic integration](https://www.home-assistant.io/integrations/aqualogic/) supports AquaLogic and ProLogic through an existing controller connection. It exposes a [native status sensor directly from the AquaLogic panel object](https://github.com/home-assistant/core/blob/dev/homeassistant/components/aqualogic/sensor.py). The [dependency's status property](https://github.com/swilson/aqualogic/blob/master/aqualogic/core.py) returns literal `OK` when it has no active Check System message and otherwise the controller's last reported message. This status is not a source of live water/pool safety confirmation, measured chemical concentration, flow or equipment state.

```yaml
type: custom:appliance-gateway-card
model: hayward_prologic_ps4
entity_hy_status: sensor.aqualogic_status
```

Select the correct actual status sensor for the exact manually identified local controller panel (the older integration does not carry an exact HA device model identifier). The card labels the value as the **last reported controller diagnostic**, without interpreting its content as a pump, heater, valve, chemistry or water safety state. Literal `OK` is displayed as reported OK and does not pulse. A genuine nonempty Check System message is displayed verbatim (escaped text), with an external amber card indicator pulse, not a physical alarm LED. Unknown, unavailable, invalid generic numeric or switch state stay grey and static. The sensor may retain its last value across communication issues; the card does not assert online, updated or healthy hardware, and there is no remote control, relay command, dosing, scheduling, safety or other actuator behavior. Existing generic gateway cards keep their original behavior.

## Actual preview

![Hayward real local panel card preview](hayward-controller-native-preview.gif)

Real simulated HA states displayed in the real card at 25 fps, with Check System / reported OK / unavailable states. All three exact panel fronts verified at normal and compact widths and reduced motion. No live equipment tests.
