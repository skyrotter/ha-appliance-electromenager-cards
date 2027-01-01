// Example scene: four roller shutters, before and after same_height (#1159)
const shutter = (name, window_model) => ({ type: 'appliance-roller-shutter-card', name, window_model, entity: 'cover.v', entity_window: 'binary_sensor.w', travel_time: 3, show_slider: false });
module.exports = {
  width: 860,
  columns: 4,
  duration: 12000,
  caption: 'without same_height',
  cards: [shutter('Balcony', 'service_door'), shutter('Garden', 'double_window'), shutter('Bathroom', 'window'), shutter('Patio', 'sliding_door')],
  states: {
    'cover.v': { state: 'open', attributes: { current_position: 100, supported_features: 15 }, minutes_ago: 180 },
    'binary_sensor.w': { state: 'off', attributes: { device_class: 'window' }, minutes_ago: 180 },
    'sun.sun': 'above_horizon',
  },
  steps: [
    { at: 2500, caption: 'same_height: true', config: { same_height: true } },
    { at: 5000, states: { 'cover.v': { state: 'closed', attributes: { current_position: 0 } } } },
    { at: 9000, states: { 'binary_sensor.w': 'on' } },
  ],
};
