## Anker SOLIX V1 (A5191)

Two straight-on silver/black physical choices: `anker_solix_v1_socket` (Type 2 socket with separate cable) and
`anker_solix_v1_cable` (fixed cable and holster). Same face across 7.4, 11 and 22 kW ratings; choose the one
that matches your installation. The consolidated standalone native front uses the same OEM housing geometry, with a static socket / fixed cable stub and an exterior card-state marker. No simulated physical LED, cable attachment to vehicle, energy arrows, or remote charging commands. A contradictory reported disconnected plug, zero or invalid explicitly mapped power prevents charging animation. Optional power, current, session energy, separately mapped measured vehicle SOC/distance/cost/percentage limit are read-only; no derived cost, duration or estimated SOC. The original mixed #1181 is preserved unchanged. Its [original V1/X1 demo](https://raw.githubusercontent.com/samdrake113/ha-appliance-electromenager-cards/b9ab386abf439b4569af9bababe41b7c4159f3a2/docs/anker-v1-x1-states.gif) remains available there; the combined category demo is below.

```yaml
type: custom:appliance-ev-charger-card
charger_model: anker_solix_v1_socket
entity_status: sensor.my_v1_ev_charger_status   # actual sensor, not the charging mode selector
entity_power: sensor.my_v1_charging_power      # measured W or kW
entity_plugged: binary_sensor.my_v1_plugged    # optional, only if actually exposed
max_power: 7400                                # set your physical charger rating
```

The entity names are placeholders. Use only your actual `anker_solix` community MQTT sensors (not a
virtual vehicle or policy/enable switch). The [sensor source](https://github.com/thomluther/ha-anker-solix/blob/main/custom_components/anker_solix/sensor.py)
uses `ev_charger_status` with standby/preparing/charging/charger_paused/vehicle_paused/completed/reserving/disabled/error/unknown.
[Owner report #630](https://github.com/thomluther/ha-anker-solix/issues/630) confirms real HA completed status and resumed
charging with v3.8.3; [#322](https://github.com/thomluther/ha-anker-solix/issues/322) captures idle, plug and charging.
Neither confirms every regional firmware combination. The optional session energy/vehicle SOC/cost fields read their
mapped sensors only; no cost or time derived from defaults. Custom `charger_image` retains precedence.

Exact A5191 product-code aliases from [source](https://github.com/thomluther/ha-anker-solix/blob/main/custom_components/anker_solix/solixapi/apitypes.py):
socket A5191VZ0/VZ2 (7.4 kW), A5191GZ4 (11 kW), A5191GZ2 (22 kW), A51913Z0/Z1 (shutter);
cable A5191VZ1/VZ3/TZ1 (7.4 kW), A5191GZ7 (11 kW), A5191GZ3/TZ2 (22 kW).
These are not twelve distinct finishes; the connector/holster artwork is the only verified physical distinction.
OEM [UK product](https://www.ankersolix.com/uk/smart-ev-charger-v1),
[EU product](https://www.ankersolix.com/eu/smart-ev-charger-v1) and [socket front reference](https://www.argos.co.uk/product/7871971).


![Actual combined native display](ev-native-combined.gif)
