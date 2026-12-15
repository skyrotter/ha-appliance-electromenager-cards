// node test-autofill.mjs : choix automatique des entités, sur une installation simulée
import assert from "node:assert/strict";
import { autofill, entityFields, fill, groups } from "./ui/autofill.js";

const hass = { language: "fr", states: {}, entities: {} }, devices = {};
const add = (dev, name, list) => {
  if (dev) devices[dev] = name;
  for (const [id, device_class, category, label] of list) {
    hass.states[id] = { entity_id: id, state: "1", attributes: { ...(device_class ? { device_class } : {}), friendly_name: label || `${name} ${id.split(".")[1].replaceAll("_", " ")}` } };
    hass.entities[id] = { entity_id: id, device_id: dev || undefined, category };
  }
};
add("d0", "Téléphone de Nico", [["sensor.tel_battery", "battery"], ["sensor.tel_power", "power"], ["sensor.tel_temperature", "temperature"]]);
// prise renommée dans Home Assistant : les entity_id ne disent rien de l'appareil
add("d1", "Lave-linge", [["sensor.shelly_1_power", "power"], ["sensor.shelly_1_energy", "energy"], ["sensor.shelly_1_energy_today", "energy"], ["sensor.shelly_1_energy_yesterday", "energy"], ["sensor.shelly_1_temperature", "temperature", "diagnostic"], ["switch.shelly_1"], ["switch.shelly_1_child_lock", "", "config"], ["sensor.shelly_1_voltage", "voltage"]]);
add("d2", "Réfrigérateur", [["sensor.frigo_temperature", "temperature"], ["sensor.frigo_target_temperature", "temperature"], ["sensor.frigo_congelateur_temperature", "temperature"], ["binary_sensor.frigo_porte", "door"], ["sensor.frigo_power", "power"]]);
add("d3", "Clim salon", [["climate.salon"], ["sensor.clim_salon_power", "power"], ["sensor.clim_salon_outdoor_temperature", "temperature"], ["sensor.clim_salon_temperature", "temperature"]]);
add("d4", "Detecteur entrée", [["binary_sensor.entree_contact", "door"], ["sensor.entree_battery", "battery"]]);
add(null, "Sèche-linge", [["sensor.seche_linge_puissance", "power"], ["input_boolean.seche_linge_en_cours"]]);

const ent = (name, domain, device_class) => ({ name, selector: { entity: { ...(domain ? { domain } : {}), ...(device_class ? { device_class } : {}) } } });
const cycle = [{ name: "name", selector: { text: {} } }, ent("entity"), ent("power", "sensor", "power"), ent("energy", "sensor", "energy"), ent("cost", ["sensor", "input_number"]), ent("remaining", "sensor"), ent("door", "binary_sensor"), ent("switch", ["switch", "input_boolean", "light"]),
  { type: "expandable", name: "", flatten: true, schema: [ent("unload_entity", ["input_boolean", "switch"])] }];
const run = (tag, schema, names = {}, stub) => autofill({ tag: `appliance-${tag}-card`, names, schema, stub, hass, devices });

assert.equal(entityFields(cycle).length, 8);
let r = run("washer", cycle, { fr: "Lave-linge", en: "Washing machine" });
assert.deepEqual([r.device, r.sure], ["d1", true]);
assert.deepEqual(r.values, { power: "sensor.shelly_1_power", energy: "sensor.shelly_1_energy_today", switch: "switch.shelly_1" });

r = run("fridge", [ent("entity"), ent("power", "sensor", "power"), ent("temperature", "sensor", "temperature"), ent("target_temperature", "sensor"), ent("freezer_temperature", "sensor", "temperature"), ent("door", "binary_sensor"), ent("freezer_door", "binary_sensor")], { fr: "Réfrigérateur" });
assert.deepEqual(r.values, { power: "sensor.frigo_power", temperature: "sensor.frigo_temperature", target_temperature: "sensor.frigo_target_temperature", freezer_temperature: "sensor.frigo_congelateur_temperature", door: "binary_sensor.frigo_porte" });

r = run("ac-split", [ent("entity"), ent("power", "sensor", "power"), ent("temperature"), ent("target_temperature")], { fr: "Climatisation" });
assert.deepEqual([r.device, r.values], ["d3", { entity: "climate.salon", power: "sensor.clim_salon_power", temperature: "sensor.clim_salon_temperature" }]);

// entités sans appareil
r = run("dryer", cycle, { fr: "Sèche-linge" });
assert.equal(r.values.power, "sensor.seche_linge_puissance");
assert.ok(Object.values(r.values).includes("input_boolean.seche_linge_en_cours"));

// rien de reconnu : aucun champ inventé, l'exemple de la carte est écarté
r = run("dishwasher", cycle, { fr: "Lave-vaisselle" }, { power: "sensor.example_power" });
assert.deepEqual(r, { device: "", sure: false, values: {} });
// proposition de la carte : gardée, mais signalée à vérifier
r = run("door-sensor", [ent("entity", "binary_sensor"), ent("entity_battery", "sensor")], { fr: "Capteur d'ouverture" }, { entity: "binary_sensor.entree_contact" });
assert.deepEqual(r, { device: "d4", sure: false, values: { entity: "binary_sensor.entree_contact", entity_battery: "sensor.entree_battery" } });
// « batterie » ne doit pas désigner le téléphone
assert.equal(run("battery", [ent("entity_soc", "sensor")], { fr: "Batterie", en: "Battery" }).device, "");
// appareil choisi à la main
assert.deepEqual(fill({ tag: "appliance-washer-card", schema: cycle, group: groups(hass, devices).find((g) => g.id === "d0"), hass }), { power: "sensor.tel_power" });
console.log("OK");
