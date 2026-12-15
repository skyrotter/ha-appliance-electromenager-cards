/* Données simulées affichées tant qu'aucun appareil n'est réglé. */
const E = {
  "sensor.demo_status": ["Lavage", { friendly_name: "Lave-linge" }],
  "sensor.demo_power": ["1850", { unit_of_measurement: "W", device_class: "power" }],
  "sensor.demo_energy": ["1.42", { unit_of_measurement: "kWh", device_class: "energy" }],
  "sensor.demo_remaining": ["47", { unit_of_measurement: "min" }],
};
const now = new Date().toISOString();
export const DEMO = {
  card: { type: "custom:appliance-card", appliance: "appliance-washer-card", name: "Lave-linge", entity: "sensor.demo_status", power: "sensor.demo_power", energy: "sensor.demo_energy", remaining: "sensor.demo_remaining" },
  states: Object.fromEntries(Object.entries(E).map(([id, [state, attributes]]) => [id, { entity_id: id, state, attributes, last_changed: now, last_updated: now }])),
};
