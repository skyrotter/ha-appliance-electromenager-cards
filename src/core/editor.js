/* ------------------------------------------------------------------ */
/* Visual editor schema                                                */
/* ------------------------------------------------------------------ */
const SEL = {
  entity: { entity: {} },
  power: { entity: { domain: "sensor", device_class: "power" } },
  energy: { entity: { domain: "sensor", device_class: "energy" } },
  current: { entity: { domain: "sensor", device_class: "current" } },
  voltage: { entity: { domain: "sensor", device_class: "voltage" } },
  power_factor: { entity: { domain: "sensor" } },
  power_solar: { entity: { domain: "sensor", device_class: "power" } },
  energy_solar: { entity: { domain: "sensor", device_class: "energy" } },
  cost: { entity: { domain: ["sensor", "input_number"] } },
  remaining: { entity: { domain: "sensor" } },
  counter: { entity: { domain: ["sensor", "counter", "input_number"] } },
  button_on: { entity: { domain: ["button", "script"] } },
  button_off: { entity: { domain: ["button", "script"] } },
  // four à deux cavités (Samsung Dual Cook…) : état, température, consigne et temps restant de la deuxième cavité
  status_1: {entity:{domain:["sensor","select","input_select"]}},
  status_2: { entity: { domain: ["sensor", "select", "binary_sensor", "switch", "input_boolean"] } },
  temperature_2: { entity: { domain: ["sensor", "input_number"] } },
  target_temperature_2: { entity: { domain: ["sensor", "number", "input_number"] } },
  remaining_2: { entity: { domain: "sensor" } },
  progress: { entity: { domain: "sensor" } },
  program: { entity: { domain: ["sensor", "select", "input_select"] } },
  phase: { entity: { domain: ["sensor", "select", "input_select"] } },
  door: { entity: { domain: "binary_sensor" } },
  // imprimante 3D : étape, filament, capots, erreurs, connexion, lampe du plateau
  stage: { entity: { domain: "sensor" } }, filament_status: { entity: { domain: "sensor" } }, top_cover: { entity: { domain: "binary_sensor" } }, print_error: { entity: { domain: ["binary_sensor", "sensor"] } }, ams_connected: { entity: { domain: "binary_sensor" } }, hms: { entity: { domain: "binary_sensor" } },
  online: { entity: { domain: "binary_sensor" } }, bed_light: { entity: { domain: ["light", "switch"] } },
  freezer_door: { entity: { domain: "binary_sensor" } },
  switch: { entity: { domain: ["switch", "input_boolean", "light"] } },
  switch_low: { entity: { domain: ["switch", "input_boolean", "light", "fan"] } },
  switch_high: { entity: { domain: ["switch", "input_boolean", "light", "fan"] } },
  dose_interval: { entity: { domain: ["number", "input_number", "sensor"] } },
  dose_timer: { entity: { domain: ["switch", "input_boolean"] } },
  dose_volume: { entity: { domain: ["sensor", "number", "input_number"] } },
  dose_time: { entity: { domain: ["sensor", "input_datetime"] } },
  switch_ph_plus: { entity: { domain: ["switch", "input_boolean", "light", "fan"] } },
  switch_ph_minus: { entity: { domain: ["switch", "input_boolean", "light", "fan"] } },
  switch_electrolysis: { entity: { domain: ["switch", "input_boolean", "light", "fan"] } },
  switch_heat_pump: { entity: { domain: ["switch", "input_boolean", "light", "fan"] } },
  switch_shower: { entity: { domain: ["switch", "input_boolean", "light", "fan"] } },
  presence: { entity: { domain: ["binary_sensor", "input_boolean"] } },
  projector: { entity: { domain: ["media_player", "switch", "binary_sensor", "input_boolean", "light"] } },
  low_water: { entity: { domain: ["binary_sensor", "input_boolean", "switch"] } },
  // détecteur de fuite posé à côté de l'appareil (Aqara…) : binary_sensor d'humidité
  leak: { entity: { filter: [{ domain: "binary_sensor", device_class: "moisture" }, { domain: ["binary_sensor", "input_boolean"] }] } },
  // bouilloire : défaut signalé par l'appareil (ESPHome…) : binary_sensor ou capteur texte
  error: { entity: { domain: ["binary_sensor", "sensor", "input_boolean"] } },
  // climate / water_heater acceptés : la carte lit alors current_temperature / temperature (pas l'état, qui est un mode)
  temperature: { entity: { filter: [{ domain: ["sensor", "input_number"], device_class: "temperature" }, { domain: ["climate", "water_heater"] }] } },
  target_temperature: { entity: { domain: ["sensor", "input_number", "number", "climate", "water_heater"] } },
  freezer_temperature: { entity: { domain: "sensor", device_class: "temperature" } },
  flex_temperature: { entity: { domain: ["sensor", "climate"] } },
  power_level: { entity: { domain: ["sensor", "number", "input_number", "select", "input_select"] } },
  pellet_level: { entity: { domain: ["sensor", "number", "input_number"] } },
  runtime: { entity: { domain: ["sensor"] } },
  runtime_total: { entity: { domain: ["sensor"] } },
  usage_time: { entity: { domain: ["sensor"] } },
  // vidéoprojecteur : heures de lampe / laser et mode d'image
  lamp_hours: { entity: { domain: ["sensor", "number", "input_number"] } },
  picture_mode: { entity: { domain: ["select", "input_select", "sensor"] } },
  light: { entity: { domain: ["light", "switch", "binary_sensor", "input_boolean"] } },
  current_layer: { entity: { domain: ["sensor", "number", "input_number"] } },
  total_layers: { entity: { domain: ["sensor", "number", "input_number"] } },
  entity_remote: { entity: { domain: "remote" } },
  ambilight: { entity: { domain: ["light", "switch", "binary_sensor", "input_boolean"] } },
  zone2_temperature: { entity: { domain: ["sensor", "input_number"], device_class: "temperature" } },
  battery_level: { entity: { domain: ["sensor", "number", "input_number"] } },
  entity_focus: { entity: { domain: ["binary_sensor", "sensor", "input_boolean", "input_select", "select"] } },
  entity_activity: { entity: { domain: ["sensor", "input_select", "select"] } },
  entity_presence: { entity: { domain: ["person", "device_tracker", "binary_sensor", "input_boolean"] } },
  keg_level: { entity: { domain: ["sensor", "number", "input_number"] } },
  // chauffe-eau : eau chaude restante, en % ou en litres (avec tank_volume)
  hot_water_level: { entity: { domain: ["sensor", "number", "input_number"] } },
  // chauffe-eau : deuxième sonde, température de l'eau chaude en sortie (temperature = sonde de chauffe, sur le cadran)
  outlet_temperature: { entity: { domain: ["sensor", "input_number"] } },
  hot_water_volume: { entity: { domain: ["sensor", "number", "input_number"] } },
  pouring: { entity: { domain: ["binary_sensor", "input_boolean", "switch"] } },
  bed_temperature: { entity: { domain: ["sensor"], device_class: "temperature" } },
  humidity: { entity: { domain: ["sensor"], device_class: "humidity" } },
  mode: { entity: { domain: ["select", "input_select", "sensor", "climate"] } },
  window: { entity: { domain: "binary_sensor" } },
  zone_1: { entity: { domain: ["sensor", "number", "select", "input_number"] } },
  zone_2: { entity: { domain: ["sensor", "number", "select", "input_number"] } },
  zone_3: { entity: { domain: ["sensor", "number", "select", "input_number"] } },
  zone_4: { entity: { domain: ["sensor", "number", "select", "input_number"] } },
  // piscine : analyses de l'eau et pression du filtre
  ph: { entity: { domain: ["sensor", "number", "input_number"] } },
  orp: { entity: { domain: ["sensor", "number", "input_number"] } },
  pressure: { entity: { domain: ["sensor", "number", "input_number"] } },
  tds: { entity: { domain: ["sensor", "number", "input_number"] } },
  salt: { entity: { domain: ["sensor", "number", "input_number"] } },
  chlorine: { entity: { domain: ["sensor", "number", "input_number"] } },
  speed: { entity: { domain: ["sensor", "number", "input_number", "select"] } },
  direction: { entity: { domain: ["sensor", "select", "input_select", "fan"] } },
  // fitness : cadence (tr/min ou coups/min), distance, fréquence cardiaque, calories
  cadence: { entity: { domain: ["sensor", "number", "input_number"] } },
  incline: { entity: { domain: ["sensor", "number", "input_number"] } },
  distance: { entity: { domain: ["sensor", "number", "input_number"] } },
  heart_rate: { entity: { domain: ["sensor", "number", "input_number"] } },
  calories: { entity: { domain: ["sensor", "number", "input_number"] } },
  target_humidity: { entity: { domain: ["sensor", "number", "input_number", "humidifier"] } },
  tank_full: { entity: { domain: ["binary_sensor", "input_boolean", "sensor"] } },
  clean_water: { entity: { domain: ["sensor", "binary_sensor", "number", "input_number"] } },
  water_level: { entity: { domain: ["sensor", "binary_sensor", "number", "input_number", "input_boolean"] } },
  steam: { entity: { domain: ["binary_sensor", "input_boolean", "switch", "sensor", "button", "number", "input_number"] } },
  dirty_water: { entity: { domain: ["sensor", "binary_sensor", "number", "input_number"] } },
  fan_speed: { entity: { domain: ["select", "input_select", "sensor", "number", "input_number", "fan"] } },
  pm25: { entity: { domain: ["sensor", "number", "input_number"] } },
  filter: { entity: { domain: ["sensor", "binary_sensor", "number", "input_number", "input_boolean"] } },
};
// libellé de l'éditeur : section common (tr), sinon section editor (window.applianceEditorLabel, définie par le morceau
// editor-labels chargé à part, clé sans « f_ »), sinon common sans « f_ » (current, voltage…), sinon nom lisible tiré
// de la clé (même règle que editor-labels, qui le renvoie aussi quand il ne connaît pas la clé) ; jamais la clé brute « f_… »
const edLabel = (key) => {
  const t = tr(null, key); if (t !== key) return t;
  const n = key.replace(/^f_/, ""), hn = n.replace(/^entity_/, "").replace(/_/g, " "), h = hn.charAt(0).toUpperCase() + hn.slice(1);
  const e = window.applianceEditorLabel ? window.applianceEditorLabel(n) : h; if (e !== h) return e;
  const c = tr(null, n); return c !== n ? c : h;
};
// LG kitchen range (src/lazy/lg/5_kitchen.js): models and colours of each card, and the entities only these drawings read (lg-kitchen.js)
const LG_K_MODELS = {
  fridge: [["american", "American style"], ["american_instaview", "American style, InstaView"], ["multidoor", "Multi-door, dispenser"], ["multidoor_plain", "Multi-door"], ["multidoor_instaview", "Multi-door, InstaView"], ["french", "French door, two drawers"], ["french_instaview", "French door, InstaView"], ["moodup", "MoodUP"], ["tall", "Bottom freezer, tall"], ["kimchi4", "Kimchi fridge, 4 doors"], ["kimchi3", "Kimchi fridge, 3 doors"]],
  chest_freezer: [["kimchi_lid", "Kimchi fridge, lid type"]], wine_cooler: [["cellar_tall", "Wine cellar, tall"], ["cellar_81", "Wine cellar, 81 bottles"], ["cellar_77", "Wine cellar, 77 bottles"], ["cellar", "Wine cellar, low"], ["cellar_mini", "Wine cellar, mini"]],
  dishwasher: [["dishwasher", "Dishwasher, freestanding"], ["dishwasher_integrated", "Dishwasher, integrated"], ["dishwasher_top", "Dishwasher, top control"], ["dishwasher_front", "Dishwasher, front control"]],
  oven: [["wall_oven", "Wall oven"], ["double_oven", "Double wall oven"], ["combo_oven", "Combination wall oven"], ["range", "Range, slide-in"], ["range_double", "Range, double oven"], ["range_back", "Range, backguard"]], microwave: [["microwave_otr", "Over-the-range microwave, MVEL2137"], ["microwave_mvel2033", "Over-the-range microwave, MVEL2033"], ["microwave_mvem1825", "Over-the-range microwave, handle, MVEM1825"], ["microwave_mvef1323", "Over-the-range microwave, low, MVEF1323"], ["microwave_mvef1337", "Over-the-range microwave, low, all glass, MVEF1337"], ["microwave_studio", "Over-the-range microwave, Studio"], ["microwave_builtin", "Built-in microwave"]],
  hob: [["induction", "Induction hob"], ["range_glass", "Range top, glass"], ["range_gas", "Range top, gas"]], range_hood: [["hood", "Wall hood"]], beer_tap: [["homebrew", "HomeBrew"]],
};
const LG_K_FINISH = [{ value: "stainless", label: "Inox / Stainless steel" }, { value: "silver", label: "Argent / Silver" }, { value: "platinum", label: "Platine / Platinum silver" }, { value: "black_steel", label: "Acier noir / Black steel" }, { value: "black", label: "Noir / Black" }, { value: "white", label: "Blanc / White" }, { value: "beige", label: "Beige" }, { value: "pink", label: "Rose / Pink" }, { value: "green", label: "Vert / Green" }, { value: "lux", label: "Lux Gray / Lux White" }];
const lgKitchenForm = (kind) => {
  if (!LG_KITCHEN[kind]) return [];
  const used = Object.values(LG_KITCHEN[kind]).flat(), ent = (name, domain, more) => ({ name, selector: { entity: { ...(domain ? { domain } : {}), ...more } } });
  return [
    ...(["microwave","oven"].includes(kind) ? [] : [{ name: "model", selector: { select: { mode: "dropdown", options: [{ value: "", label: tr(null, "printer_drawing") }, ...lgKitchenModels(kind),...(kind==="fridge"?[Object.entries(LG_EXACT_FRIDGE).map(([value,m])=>({value,label:m.label})),Object.entries(BOSCH_FRIDGES).map(([value,[sku,h,w,shape,finish]])=>({value,label:"Bosch "+sku+" · "+finish})), Object.entries(SIEMENS_COOLING).map(([value,p])=>({value,label:"Siemens "+p[0]})), Object.keys(ELUX_FRIDGE).map(value=>({value,label:"Electrolux "+value.slice(11).toUpperCase()})), Object.entries(SAMSUNG_RS70F).map(([value,[sku,desc]])=>({value,label:"Samsung "+sku+" · "+desc})), Object.keys(HON_FRIDGE).map(value=>{const [brand,...rest]=value.split("_");return {value,label:brand[0].toUpperCase()+brand.slice(1)+" "+rest.join(" ").toUpperCase()}}),Object.entries(LG_UK_SIDE).map(([value,m])=>({value,label:m.label}))].flat():[]), ...(kind==="dishwasher"?[
      ...Object.entries(BOSCH_DISHWASHERS).map(([value,[sku,h,w,type,finish]])=>({value,label:`Bosch ${sku} · ${w} mm · ${type==="built"?"Integrated":type==="semi"?"Semi-integrated":finish}`})),
      ...Object.entries(SIEMENS_DISHWASHERS).map(([value,[sku,h,w,type,finish]])=>({value,label:`Siemens ${sku} · ${w} mm · ${type} · ${finish}`})),
      ...Array.from(NEFF_DW, ([value, {sku}]) => ({value, label:`NEFF ${sku} · 598 mm · Brushed steel`})),
      ...Object.keys(ELUX_DISH).map(value=>({value,label:(value.startsWith("aeg_")?"AEG "+value.slice(4):"Electrolux "+value.slice(11)).toUpperCase()+" · Integrated"})),
      ...Object.entries(HON_DISH).map(([value,m])=>({value,label:value.replace(/_/g," ").toUpperCase()+" · "+(m.finish||"Integrated cabinet").replaceAll("_"," ")})),
      ...Object.entries(MIELE_DW).map(([value,m])=>({value,label:m.label})),...gagOptions(kind),
      ...Array.from([...BOSCH_SMI4,...BOSCH_SMI6], ([value,{sku,finish}])=>({value,label:`Bosch ${sku} · 598 mm · ${finish}`})),
      ...Array.from(SIEMENS_SN53, ([value,sku])=>({value,label:`Siemens ${sku} · 598 mm · Gebürsteter Stahl`})),
      ...Array.from(BOSCH_SPI, ([value,sku])=>({value,label:`Bosch ${sku} · 448 mm · Gebürsteter Stahl`})),{value:"beko_bm4044i",label:"Beko BM 4044 I · Leke Tutmayan İnoks"},
      ...Array.from(BALAY_DISHWASHERS,([value,{sku,label}])=>({value,label:`Balay ${sku} · ${label}`})),
      ...Array.from(UK_SLIM_DISH,([value,{brand,sku,label}])=>({value,label:`${brand} ${sku} · ${label}`}))]:[]),...(kind==="hob"?[...Object.entries(hobCat_BOSCH_HOBS).map(([value,[sku,width]])=>({value,label:`Bosch ${sku} · ${width} mm`})),...Object.keys(hobCat_HON_HOB).map(value=>({value,label:value.replaceAll("_"," ").toUpperCase()})),...hobCat_gagOptions("hob"),
      ...Array.from(NEFF_TTX,([value,{sku,width}])=>({value,label:`NEFF ${sku} · ${width} mm`})),
      ...Array.from(SIEMENS_HOBS,([value,{sku,width}])=>({value,label:`Siemens ${sku} · ${width} mm`})),
      ...Array.from(BOSCH_PIV_HC,([value,{sku,width}])=>({value,label:`Bosch ${sku} · ${width} mm`}))]:[]),...(kind==="range_hood"?[...Object.entries(hoodCat_BOSCH_HOODS).map(([value,[sku,width]])=>({value,label:`Bosch ${sku} · ${width} mm`})),{value:"haier_hadg6ds46bwifi",label:"Haier HADG6DS46BWIFI"},...Array.from(SIEMENS_LC,([value,{sku,width}])=>({value,label:`Siemens ${sku} · ${width} mm`})),...Array.from(NEFF_N90,([value,{label}])=>({value,label})),
      ...Array.from(GAGGENAU_AW,([value,{sku,width}])=>({value,label:`Gaggenau ${sku} · ${width} mm · Anthrazit`}))]:[])] } } }]),
    ...(kind === "fridge" || used.length < 2 ? [] : [{ name: "finish", selector: { select: { mode: "dropdown", options: LG_K_FINISH.filter((o) => used.includes(o.value)).map((o) => (kind === "oven" && o.value === "black" ? { ...o, label: "Inox noir / Black Stainless Steel" } : o)) } } }]),
    ...(kind === "beer_tap" ? [ent("program", ["sensor", "select", "input_select"])] : []),
    ...(["microwave", "wine_cooler"].includes(kind) ? [ent("light", ["light", "number", "select", "switch", "binary_sensor"])] : []), ...(kind === "microwave" ? [ent("fan_speed", ["fan", "number", "select", "sensor"])] : []),
    ...(kind === "hob" ? [ent("online","binary_sensor"),{...ent("hot_status","binary_sensor"),label:tr(null,"residual")},...hobCat_gagFields("hob").map(name=>({name,selector:{entity:{domain:hobCat_gagDomains(name)}}})),ent("zone_5", ["sensor", "number", "select", "input_number"]), ...[1, 2, 3, 4, 5].map((i) => ent(`zone_state_${i}`, "sensor"))] : []),
    ...(["fridge", "chest_freezer"].includes(kind) ? [1, 2, 3, 4].map((i) => ent(`compartment_${i}`, ["sensor", "select"])) : []),
...(kind === "fridge" ? [
      {...ent("freezer_operation",["sensor","binary_sensor"]),label:`${edLabel("freezer_temp")} · ${edLabel("f_entity")}`},
      {...ent("flex_operation",["sensor","binary_sensor"]),label:`${edLabel("flex_temp")} · ${edLabel("f_entity")}`},
      {...ent("flex_door","binary_sensor"),label:`${edLabel("flex_temp")} · ${edLabel("f_door")}`},
      {...ent("target_temperature",["number","select","sensor"]),label:`${edLabel("fridge_temp")} · ${edLabel("target")}`},
      {...ent("freezer_target_temperature",["number","select","sensor"]),label:`${edLabel("freezer_temp")} · ${edLabel("target")}`},
      {...ent("flex_target_temperature",["number","select","sensor"]),label:`${edLabel("flex_temp")} · ${edLabel("target")}`},
    ] : []),
    ...(kind==="fridge"?[{...ent("freezer_quick_mode","binary_sensor"),label:"hOn Super Freeze"},{...ent("fridge_door_2","binary_sensor"),label:`${edLabel("fridge_temp")} · ${edLabel("f_door")} 2`},{...ent("freezer_door_2","binary_sensor"),label:`${edLabel("freezer_temp")} · ${edLabel("f_door")} 2`}]:[]),
    ...(kind === "fridge" ? [ent("samsung_power_cool", "switch"), ent("samsung_power_freeze", "switch")] : []),
    ...(kind==="fridge"?[ent("online","binary_sensor"),ent("door_left",["binary_sensor","sensor"]),ent("door_right",["binary_sensor","sensor"])]:[]),
    ent("lamps", null, { multiple: true }), ...(["hob", "range_hood", "beer_tap"].includes(kind) ? [] : [ent("notification", "event")]), ...(kind === "dishwasher" ? [ent("error", ["event", "sensor"]), ent("delayed_end", "sensor"), ent("online", ["sensor","binary_sensor"]), ent("miele_failure","binary_sensor"), ent("salt_alert","binary_sensor"), ent("rinse_aid_alert","binary_sensor"), ...gagFields(kind).map(name=>({name,selector:{entity:{domain:gagDomains(name)}}}))] : []), ...(["dishwasher", "oven", "hob"].includes(kind) ? [ent("remote_start", "binary_sensor")] : []),
  ];
};
// LG air conditioners (src/lazy/lg/4_air.js) and the entities only these drawings read (lg-air.js)
const LG_A_MODELS = [["dualcool_ai", "DUALCOOL AI Air"], ["artcool_ai", "ARTCOOL AI Air"], ["dualcool", "DUALCOOL"], ["dualcool_standard", "DUALCOOL Standard Plus"], ["dualcool_wz", "DUALCOOL Special WZ"], ["dualcool_prestige", "DUALCOOL Prestige"], ["artcool_mirror", "ARTCOOL Mirror"], ["gallery", "ARTCOOL Gallery Premium, screen"], ["gallery_special", "ARTCOOL Gallery Special, picture"], ["console", "Floor console"], ["cassette", "Ceiling cassette, Dual Vane"], ["cassette_mini", "Ceiling cassette, small"], ["portable", "Portable, DUAL Inverter"], ["window", "Window unit, DUAL Inverter"], ["tower", "AirTower"],
  ["one_way", "Ceiling cassette, one way"], ["round", "Ceiling cassette, round"], ["floor", "Floor unit for shops"], ["whisen_tower_i", "Whisen Tower I, black display"], ["whisen_tower_i_mood", "Whisen Tower I, metal display"], ["whisen_tower_heat", "Whisen Tower Heat"], ["whisen_view_i_pro", "Whisen View I Pro"], ["whisen_view_i", "Whisen View I"], ["whisen_view_ii", "Whisen View II"], ["whisen_cool_pro", "Whisen Cool Pro"], ["whisen_cool", "Whisen Cool"], ["whisen_winner", "Whisen Winner"], ["whisen_kan", "Whisen Kan"]];
const LG_A_FINISH = ["white", "beige", "black", "silver", "gold", "grey", "rose"]; // only some models are sold in more than one
const lgAirForm = () => [{ name: "model", selector: { select: { mode: "dropdown", options: [{ value: "", label: tr(null, "printer_drawing") }, ...LG_A_MODELS.map(([v, l]) => ({ value: `lg_${v}`, label: `LG ${l} (drawing)` }))] } } }, { name: "finish", selector: { select: { mode: "dropdown", options: LG_C_FINISH.filter((o) => LG_A_FINISH.includes(o.value)) } } }, { name: "lamps", selector: { entity: { multiple: true } } }, { name: "notification", selector: { entity: { domain: "event" } } }];
// LG air purifiers, dehumidifiers, humidifiers and vacuums (src/lazy/lg/4b_care.js, 4c_vacuum.js); the humidifier and the robot vacuum have a form of their own
const LG_C_MODELS = {
  air_purifier: [["360double", "PuriCare 360 Double"], ["360", "PuriCare 360"], ["360hit", "PuriCare 360 Hit"], ["aerohit", "PuriCare AeroHit"], ["aeromini", "PuriCare AeroMini"], ["aerobooster", "PuriCare AeroBooster"], ["aerotower", "PuriCare AeroTower"], ["aerofurniture", "PuriCare AeroFurniture"], ["aerospeaker", "PuriCare AeroSpeaker"], ["aerocattower", "PuriCare AeroCatTower"], ["wallfit", "PuriCare WallFit"]],
  dehumidifier: [["dd16", "PuriCare DD, front tank"], ["md16", "PuriCare MD16"], ["md19", "PuriCare MD18, MD19"], ["wd25", "PuriCare WD25"]], wet_vacuum: [["a9ai", "CordZero A9 AI / A9X, tower"], ["a9kompressor", "CordZero A9 Kompressor, tower"], ["a9cx", "CordZero A9CX, tower with a robot"]],
  humidifier: [["hydrotower", "PuriCare HydroTower"], ["hydroessential", "PuriCare HydroEssential"]], robot_vacuum: [["roni", "RONi"], ["roboking", "RoboKing AI All-in-One"], ["r9", "CordZero R9"], ["r7", "CordZero R7"], ["r5", "CordZero R5"], ["m9", "CordZero M9, mop"]],
  thermo_heater: [["wh27s", "WH27S, 270 L"], ["wh20s", "WH20S, 200 L"]], air_water_heat_pump: [["therma_v_r290", "THERMA V R290 Monobloc"], ["therma_v_monobloc_s", "THERMA V R32 Monobloc S, 5 to 9 kW"], ["therma_v_monobloc_s_large", "THERMA V R32 Monobloc S, 12 to 16 kW"], ["therma_v_monobloc", "THERMA V R32 Monobloc, white"], ["therma_v_split", "THERMA V R32 Split"], ["therma_v_hydrosplit", "THERMA V R32 Hydrosplit"], ["therma_v_iwt", "THERMA V R32 IWT"]], water_filter: [["wd518", "PuriCare Objet Collection WD518"], ["wd516", "PuriCare Self-Service WD516"]], ceiling_fan: [["dual_wing", "Dual Wing"]], heat_recovery: [["ventilator", "ventilation unit with heat exchanger"]], plant_monitor: [["tiiun", "tiiun"], ["tiiun_mini", "tiiun mini"]],
};
const LG_C_FINISH = [...LG_K_FINISH, { value: "rose", label: "Rose / Rose" }, { value: "blue", label: "Bleu / Blue" }, { value: "brown", label: "Marron / Brown" }, { value: "yellow", label: "Jaune / Yellow" }, { value: "sky", label: "Bleu ciel / Sky" }, { value: "grey", label: "Gris / Grey" }, { value: "gold", label: "Or / Gold" }];
const lgCareForm = (kind) => {
  if (!LG_C_MODELS[kind]) return [];
  const used = Object.values(LG_CARE[kind]).flat(), home = /^(thermo|air_water|water_f|ceiling|plant|heat_r)/.test(kind); // no notifications
  return [
    { name: "model", selector: { select: { mode: "dropdown", options: [{ value: "", label: tr(null, "printer_drawing") }, ...LG_C_MODELS[kind].map(([v, l]) => ({ value: `lg_${v}`, label: `LG ${l} (drawing)` }))] } } },
    ...(new Set(used).size > 1 ? [{ name: "finish", selector: { select: { mode: "dropdown", options: LG_C_FINISH.filter((o) => used.includes(o.value)) } } }] : []),
    ...(["air_purifier", "robot_vacuum"].includes(kind) ? [{ name: "mode", selector: { entity: { domain: ["select", "sensor", "input_select"] } } }] : []), ...(kind === "ceiling_fan" ? [] : [{ name: "lamps", selector: { entity: { multiple: true } } }]), ...(home ? [] : [{ name: "notification", selector: { entity: { domain: "event" } } }]),
    ...(kind === "robot_vacuum" ? [{ name: "error", selector: { entity: { domain: "event" } } }] : []),
  ];
};
window.applianceLgForm = lgCareForm;
// LG televisions (src/lazy/lg/6_tv.js)
const LG_T_MODELS = [["oled_g", "OLED G4, G5, G6"], ["oled_w6", "OLED W6"], ["oled_m5", "OLED M5"], ["oled_c", "OLED C2 to C6"], ["oled_c42", "OLED C5, C6 42\""], ["oled_c6e", "OLED C6E"], ["oled_b", "OLED B5, B6"], ["oled_b6e", "OLED B6E 83\""], ["oled_b4", "OLED B4"], ["oled_b2", "OLED B2, B3"], ["oled_c1", "OLED C1"], ["oled_t", "SIGNATURE OLED T"], ["pose", "Objet Collection Posé"],
  ["mrgb", "Micro RGB, QNED86, QNED83, QNED99"], ["qned93", "QNED93"], ["qned85", "QNED85, 84, 82, 80, 72, 70, NANO90, NU90, NU85"], ["qned87", "QNED87, QNED86 43\" / 50\""], ["qned81", "QNED81, QNED7E, QNED71"], ["nano81", "NANO81, NANO80"], ["nu80", "NU80"], ["nu80_43", "NU80 43\""], ["ur78", "UR78, UR80, UP77"], ["lx7", "Gallery TV LX7"], ["stanbyme", "StanbyME"], ["stanbyme2", "StanbyME 2"], ["lq63", "LQ63 32\""], ["lb65", "LB65 32\""], ["lr60", "LR60 32\""]];
const lgKitchenModels = (kind) => LG_K_MODELS[kind].map(([v, l]) => ({ value: `lg_${v}`, label: `LG ${l} (drawing)` }));
function buildForm(kind) {
  if (typeof window.applianceLoadChunk === "function") window.applianceLoadChunk("editor-labels");
  const d = DEF[kind];
  return deviceForm({
    schema: [
      { name: "name", selector: { text: {} } },
      { name: "device", selector: { device: { multiple: true } } },
      { name: "labels", selector: { object: {} } },
      // hood: the fan and the light can also be a fan and a number entity (LG ThinQ, SmartThinQ); fridge and wine cooler: LG ThinQ has only the set temperature, a number entity
      ...d.fields.map((f) => ({ name: f, selector: f === "online" && ["washer","washer_dryer","dryer","dishwasher"].includes(kind)?{entity:{domain:["sensor","binary_sensor"]}}:["drawer_freezer","oven"].includes(kind)&&f==="door"?{entity:{domain:["binary_sensor","sensor"]}}:kind==="fridge"&&["door","freezer_door"].includes(f)?{entity:{domain:["binary_sensor","sensor"]}}:kind === "range_hood" && ["speed", "light"].includes(f) ? { entity: { domain: [...SEL[f].entity.domain, f === "speed" ? "fan" : "number"] } } : ["fridge", "wine_cooler"].includes(kind) && ["temperature", "freezer_temperature", "zone2_temperature"].includes(f) ? { entity: { filter: [].concat(SEL[f].entity.filter || SEL[f].entity, { domain: "number" }) } } : SEL[f] })),
      {
        type: "expandable", name: "", title: "Options", flatten: true, schema: [
          { name: "threshold", selector: { number: { min: 0, max: 3000, step: 1, mode: "box", unit_of_measurement: "W" } } },
          ...(d.fields.includes("phase") ? [{ name: "phase_map", selector: { object: {} } }] : []),
          ...(["washer", "washer_dryer", "dishwasher"].includes(kind) ? [
            { name: "heating_power", selector: { number: { min: 100, max: 4000, step: 50, mode: "box", unit_of_measurement: "W" } } },
          ] : []),
          ...(kind === "washer" || kind === "washer_dryer" ? [
            { name: "spin_power", selector: { number: { min: 50, max: 2000, step: 25, mode: "box", unit_of_measurement: "W" } } },
          ] : []),
          ...(["washer", "washer_dryer", "dryer"].includes(kind) ? [
            { name: "error", selector: { entity: { domain: ["event", "sensor"] } } },
            { name: "delayed_end", selector: { entity: { domain: "sensor" } } },
            { name: "notification", selector: { entity: { domain: "event" } } },
            { name: "remote_start", selector: { entity: { domain: "binary_sensor" } } },
          ] : []),
          ...(kind==="drawer_freezer" ? [
            {name:"model",selector:{select:{mode:"dropdown",options:[{value:"",label:tr(null,"printer_drawing")},{value:BOSCH_FREEZER_MODEL,label:"Bosch GSN36VWDGG · White"},...Object.entries(SIEMENS_FREEZERS).map(([value,m])=>({value,label:"Siemens "+m[0]}))]}}},
            {name:"finish",selector:{select:{mode:"dropdown",options:[{value:"white",label:"Blanc / White"},{value:"black",label:"Noir / Black"},{value:"inox",label:"Inox / Stainless steel"}]}}},
            {name:"online",selector:{entity:{domain:"binary_sensor"}}},{name:"target_temperature",selector:{entity:{domain:["number","sensor","input_number"]}}}
          ]:[]),
          ...(["chest_freezer", "drawer_freezer"].includes(kind) ? [
            { name: "temperature_unit", selector: { select: { mode: "dropdown", options: [{ value: "C", label: "°C" }, { value: "F", label: "°F" }] } } },
            { name: "freezer_max_temperature", selector: { number: { min: -30, max: 32, step: 0.5, mode: "box" } } },
            { name: "freezer_min_temperature", selector: { number: { min: -60, max: 32, step: 0.5, mode: "box" } } },
          ] : []),
          ...(kind === "wine_cooler" ? [
            { name: "temperature_unit", selector: { select: { mode: "dropdown", options: [{ value: "C", label: "°C" }, { value: "F", label: "°F" }] } } },
            { name: "max_temperature", selector: { number: { min: 5, max: 80, step: 0.5, mode: "box" } } },
            { name: "max_temperature_2", selector: { number: { min: 3, max: 80, step: 0.5, mode: "box" } } },
            { name: "humidity_max", selector: { number: { min: 40, max: 100, step: 1, mode: "box", unit_of_measurement: "%" } } },
          ] : []),
          ...(kind === "fridge" ? [
            { name: "style", selector: { select: { mode: "dropdown", options: [
              { value: "top", label: "Congélateur en haut / Top freezer" }, { value: "bottom", label: "Congélateur en bas / Bottom freezer" },
              { value: "bottom_door", label: "Combiné, porte en bas / Bottom freezer door" },
              { value: "french", label: "French door" }, { value: "four_door", label: "4 portes / 4-door" }, { value: "american", label: "Américain / Side-by-side" }, { value: "single", label: "Une porte / Single door" }] } } },
            { name: "finish", selector: { select: { mode: "dropdown", options: [{ value: "inox", label: "Inox / Stainless steel" }, { value: "white", label: "Blanc / White" }, { value: "black", label: "Noir / Black" }, ...LG_K_FINISH.filter((o) => ["stainless", "silver", "black_steel", "beige", "lux"].includes(o.value)).map((o) => ({ ...o, label: `LG: ${o.label}` }))] } } },
            { name: "temperature_unit", selector: { select: { mode: "dropdown", options: [{ value: "C", label: "°C" }, { value: "F", label: "°F" }] } } },
            // bornes larges : les seuils sont saisis dans l'unité choisie (°C ou °F)
            { name: "max_temperature", selector: { number: { min: 0, max: 60, step: 0.5, mode: "box" } } },
            { name: "min_temperature", selector: { number: { min: -30, max: 60, step: 0.5, mode: "box" } } },
            { name: "freezer_max_temperature", selector: { number: { min: -30, max: 32, step: 0.5, mode: "box" } } },
            { name: "freezer_min_temperature", selector: { number: { min: -60, max: 32, step: 0.5, mode: "box" } } },
            { name: "flex_max_temperature", selector: { number: { min: -30, max: 60, step: 0.5, mode: "box" } } },
          ] : []),
          ...(["washer", "washer_dryer", "dryer", "dishwasher"].includes(kind) ? [
           { name: "last_cycle", selector: { boolean: {} } },
            { name: "estimate", selector: { boolean: {} } },
            { name: "typical_duration", selector: { number: { min: 1, max: 720, step: 1, mode: "box", unit_of_measurement: "min" } } },
          ] : []),
          ...(d.fields.includes("progress") || ["washer", "washer_dryer", "dryer", "dishwasher"].includes(kind) ? [
            { name: "progress_reverse", selector: { boolean: {} } },
            { name: "progress_position", selector: { select: { mode: "dropdown", options: [
              { value: "bottom", label: tr(null, "progress_pos_bottom") }, { value: "top", label: tr(null, "progress_pos_top") }] } } },
          ] : []),
          ...(["washer", "dryer", "dishwasher", "oven", "fridge", "drawer_freezer", "wine_cooler"].includes(kind) ? [{ name: "view", selector: { select: { mode: "dropdown", options: [{ value: "front", label: "Vue de face / Front view" }, { value: "side", label: "Vue de côté / Side view" }] } } }] : []),
          // LG laundry range (src/lazy/lg): the colours not sold for a model fall back on its first one
          ...(kind === "washer" || kind === "washer_dryer" || kind === "dryer" ? [
            { name: "model", selector: { select: { mode: "dropdown", options: {
              washer: [{ value: "", label: tr(null, "printer_drawing") }, { value: "lg_series5", label: "LG Series 5 AI, white, black panel, ezDispense (drawing)" }, { value: "lg_series5_white", label: "LG Series 5 AI, white (drawing)" }, { value: "lg_series5_black", label: "LG Series 5 AI, matte black (drawing)" }, { value: "lg_16kg", label: "LG 16 kg (drawing)" }, { value: "lg_series9", label: "LG Series 9 (drawing)" }, { value: "lg_series7", label: "LG Series 7 (drawing)" }, { value: "lg_series4", label: "LG Series 4 (drawing)" }, { value: "lg_series3", label: "LG Series 3 (drawing)" }, { value: "lg_series2", label: "LG Series 2 (drawing)" }, { value: "lg_washtower", label: "LG WashTower (drawing)" }, { value: "lg_mini", label: "LG Mini (drawing)" }],
              washer_dryer: [{ value: "", label: tr(null, "printer_drawing") }, { value: "lg_series10", label: "LG Series 10 (drawing)" }, { value: "lg_series7", label: "LG Series 7 (drawing)" }, { value: "lg_series5_white", label: "LG Series 5, white (drawing)" }, { value: "lg_series5_black", label: "LG Series 5, matte black (drawing)" }, { value: "lg_series3", label: "LG Series 3 (drawing)" }, { value: "lg_series2", label: "LG Series 2 (drawing)" }, { value: "lg_washcombo", label: "LG WashCombo (drawing)" }],
              dryer: [{ value: "", label: tr(null, "printer_drawing") }, { value: "lg_series7", label: "LG Series 7 (drawing)" }, { value: "lg_series5", label: "LG Series 5 (drawing)" }, { value: "lg_series4", label: "LG Series 4 (drawing)" }, { value: "lg_series2", label: "LG Series 2 (drawing)" }, { value: "lg_washtower", label: "LG WashTower (drawing)" }, { value: "lg_styler", label: "LG Styler, 3 hangers (drawing)" }, { value: "lg_styler5", label: "LG Styler, 5 hangers (drawing)" }],
            }[kind].concat(boschLaundryOptions(kind),Object.entries(SAM_LAUNDRY).filter(([,p])=>p.kind===kind).map(([value,p])=>({value,label:p.label})),siemensLaundryOptions(kind),mieleLaundryOptions(kind),elxLaundryOptions(kind),whirlpoolOptions(kind),kind==="washer"?[{value:"beko_cm10121s",label:"Beko CM 10121 S · Gri"}]:[]) } } },
            { name: "sl_connection", selector: { entity: { domain: "binary_sensor" } } }, ...(kind === "washer" ? [{ name: "wp_tank", selector: { entity: { domain: "sensor" } } }] : []),
            { name: "finish", selector: { select: { mode: "dropdown", options: [{ value: "black", label: "Noir mat / Matte black" }, { value: "onyx", label: "Noir / Onyx black" }, { value: "white", label: "Blanc / White" }, { value: "silver", label: "Argent / Silver" }, { value: "grey", label: "Gris / Grey" }, { value: "green", label: "Vert / Green" }, { value: "green_beige", label: "Vert et beige, 24 pouces / Green and beige, 24 in" }, { value: "white_24", label: "Blanc, 24 pouces / White, 24 in" }, { value: "black_steel", label: "Acier noir / Black steel" }, { value: "graphite_steel", label: "Acier graphite / Graphite steel" }, { value: "platinum_black", label: "Noir platine / Platinum black" }, { value: "white_ez", label: "Blanc, ezDispense / White, ezDispense" }, { value: "red", label: "Rouge / Red" }, { value: "mirror", label: "Miroir / Mirror" }, { value: "espresso", label: "Espresso" }, { value: "beige", label: "Beige" }]
              .filter((o) => ({ washer: ["black", "platinum_black", "silver", "onyx", "grey", "white", "white_ez", "white_24", "green_beige", "green", "graphite_steel", "black_steel", "red"], washer_dryer: ["black", "platinum_black", "white", "onyx", "black_steel", "graphite_steel"], dryer: ["black", "platinum_black", "onyx", "white", "grey", "white_24", "green_beige", "green", "black_steel", "graphite_steel", "red", "mirror", "espresso", "beige"] })[kind].includes(o.value)) } } },
          ] : []),
          ...lgKitchenForm(kind), ...lgCareForm(kind),
          ...(kind === "ac_split" ? lgAirForm() : []),
          ...(kind === "kettle" ? [{ name: "model", selector: { select: { mode: "dropdown", options: [{ value: "", label: "Dessin / Drawing" }, { value: "proficook", label: "ProfiCook PC-WKS 1167G (photo)" }] } } }] : []),
          ...(kind === "oven" ? [
            { name: "model", label: edLabel("f_thermomix_model"), selector: { select: { mode: "dropdown", options: [
              { value: "", label: tr(null, "printer_drawing") },
              ...lgKitchenModels("oven"),
              ...Object.entries(ovCat_BOSCH_OVENS).map(([value,m])=>({value,label:"Bosch "+m[0]})),
              {value:ovCat_BOSCH_DOUBLE_MODEL,label:"Bosch MBA578BS7B"},
              ...Object.entries(ovCat_SIEMENS_OVENS).map(([value,m])=>({value,label:"Siemens "+m[0]})),
              ...Object.entries(ovCat_ELUX_OVENS).map(([value,m])=>({value,label:m.brand+" "+value.split("_").slice(1).join(" ").toUpperCase()})),
              ...Object.keys(ovCat_SAMSUNG_BESPOKE_OVENS).map(value=>({value,label:"Samsung "+value.slice(8).toUpperCase().replaceAll("_","/")})),
              {value:"haier_hwo60sm2f3xh",label:"Haier HWO60SM2F3XH"},{value:"hoover_hsot3161wg_wifi",label:"Hoover HSOT3161WG WIFI"},
              ...ovCat_gagOptions("oven"),...ovCat_whirlpoolOptions("oven"),
              { value:"siemens_hb776g1b1b",label:"Siemens HB776G1B1B" },
              { value: "neff_b54cr71n0b", label: "NEFF B54CR71N0B" },
              ...Array.from(HBG_DE,([value,{sku}])=>({value,label:`Bosch ${sku} · DE · Schwarz`})),
              ...Array.from(NEFF_B64,([value,{sku}])=>({value,label:`NEFF ${sku} · UK · Graphite-Grey`})),
            ] } } },
            ...ovCat_gagFields("oven").map(name=>({name,selector:{entity:{domain:ovCat_gagDomains(name)}}})),
           { name: "last_cycle", selector: { boolean: {} } }, { name: "cavities", selector: { number: { min: 1, max: 2, step: 1, mode: "box" } } }] : []),
          ...(kind === "water_heater" ? [{ name: "last_cycle", selector: { boolean: {} } }, { name: "show_outlet_temperature", selector: { boolean: {} }, default: true }, { name: "show_leak", selector: { boolean: {} }, default: true },
            { name: "model", selector: { select: { mode: "dropdown", options: [{ value: "", label: tr(null, "printer_drawing") }, { value: "hajdu", label: "Hajdu, ballon à serpentin / coil tank (photo)" }, { value: "tall_tank", label: "Cuve haute / Tall tank (40-80 gal)" }] } } },
            { name: "tank_volume", selector: { number: { min: 0, max: 1000, step: 1, mode: "box", unit_of_measurement: "L" } } }] : []),
          ...(["washer", "washer_dryer", "dryer", "dishwasher", "water_heater", "oven"].includes(kind) ? [
            { name: "cycle_gap", selector: { number: { min: 0, max: 240, step: 1, mode: "box", unit_of_measurement: "min" } } },
          ] : []),
          ...(d.fields.includes("energy") ? [{ name: "energy_period", selector: { select: { mode: "dropdown", options: [
            { value: "", label: tr(null, "energy") }, ...PERIODS.map((value) => ({ value, label: tr(null, `energy_${value}`) })),
            { value: "none", label: tr(null, "energy_none") }] } } }] : []), // none : pas de tuile énergie
          // période affichée dans l'en-tête des tuiles énergie / coût quand la valeur vient d'un capteur de l'utilisateur
          ...(d.fields.includes("energy") ? [{ name: "energy_tile_period", selector: { select: { mode: "dropdown", options: [
            { value: "", label: tr(null, "energy") }, ...TILE_PERIODS.map((value) => ({ value, label: tr(null, `energy_${value}`) }))] } } }] : []),
          ...(d.fields.includes("cost") ? [{ name: "cost_tile_period", selector: { select: { mode: "dropdown", options: [
            { value: "", label: tr(null, "cost") }, ...TILE_PERIODS.map((value) => ({ value, label: tr(null, `cost_${value}`) }))] } } }] : []),
          ...(d.fields.includes("energy") || ["washer", "washer_dryer", "dryer", "dishwasher"].includes(kind) ? [
            { name: "price_per_kwh", selector: { text: {} } },
            { name: "display", selector: { select: { mode: "dropdown", options: [
              { value: "", label: "kWh + €" }, { value: "both", label: tr(null, "display_both") }, { value: "energy", label: "kWh" }, { value: "cost", label: "€" }] } } },
          ] : []),
          { name: "illustration_size", selector: { number: { min: 30, max: 300, step: 5, mode: "slider", unit_of_measurement: "%" } } },
          { name: "transparent", selector: { boolean: {} } },
          { name: "vertical_align", selector: { select: { mode: "dropdown", options: [{ value: "top", label: tr(null, "valign_top") }, { value: "center", label: tr(null, "valign_center") }] } } },
          { name: "title_size", selector: { number: { min: 10, max: 28, step: 1, mode: "box", unit_of_measurement: "px" } } },
          { name: "title_bold", selector: { boolean: {} } },
          { name: "tile_size", selector: { number: { min: 8, max: 32, step: 1, mode: "box", unit_of_measurement: "px" } } },
          { name: "header_lines", selector: { number: { min: 1, max: 4, step: 1, mode: "box" } } },
          { name: "title_layout", selector: { select: { mode: "dropdown", options: [{ value: "inline", label: tr(null, "header_inline") }, { value: "stacked", label: tr(null, "header_stacked") }] } } },
          { name: "illustration_position", selector: { select: { mode: "dropdown", options: [{ value: "center", label: tr(null, "illus_pos_center") }, { value: "left", label: tr(null, "illus_pos_left") }, { value: "right", label: tr(null, "illus_pos_right") }] } } },
          ...(window.applianceTileFields ? window.applianceTileFields() : []), // absent tant que le morceau editor-labels n'est pas chargé
          { name: "icons", selector: { object: {} } },
          { name: "extra_tiles", selector: { object: {} } },
          ...(window.applianceControlFields || []), // extra_controls (#1027)
          { name: "animations", selector: { boolean: {} }, default: true },
          { name: "hide_when_inactive", selector: { boolean: {} } },
          { name: "hide_delay", selector: { number: { min: 0, max: 1440, step: 1, mode: "box", unit_of_measurement: "min" } } },
          ...(kind === "generic" ? [{ name: "image", selector: { text: {} } }, { name: "dim_when_off", selector: { boolean: {} }, default: true }, { name: "image_off", selector: { image: { original: true } } }, { name: "image_on", selector: { image: { original: true } } }, { name: "images", selector: { object: {} } }, { name: "ring_light", selector: { entity: { domain: "light" } } }, { name: "ring_style", selector: { select: { mode: "dropdown", options: [{ value: "halo", label: tr(null, "ring_halo") }, { value: "ring", label: tr(null, "ring_ring") }] } } }, { name: "ring_x", selector: { number: { min: 0, max: 100, step: 1, mode: "slider", unit_of_measurement: "%" } } }, { name: "ring_y", selector: { number: { min: 0, max: 100, step: 1, mode: "slider", unit_of_measurement: "%" } } }, { name: "ring_size", selector: { number: { min: 10, max: 150, step: 1, mode: "slider", unit_of_measurement: "%" } } }] : []),
          ...(kind === "printer_3d" ? [
            // model : photo de l'imprimante (vide = dessin d'origine)
            { name: "model", selector: { select: { mode: "dropdown", options: [
              { value: "", label: tr(null, "printer_drawing") }, { value: "neptune4pro", label: "Elegoo Neptune 4 Pro" }, { value: "kobrax", label: "Anycubic Kobra X" }, { value: "a1", label: "Bambu Lab A1" },
              { value: "p1s", label: "Bambu Lab P1S + AMS (photo)" }, { value: "x1c", label: "Bambu Lab X1 Carbon (photo)" }, { value: "x1c_svg", label: "Bambu Lab X1 Carbon (SVG)" },
              { value: "h2d", label: "Bambu Lab H2D (photo)" }, { value: "h2d_svg", label: "Bambu Lab H2D (SVG)" },
              { value: "a1_front_svg", label: "Bambu Lab A1, front (SVG)" }, { value: "p1s_front_svg", label: "Bambu Lab P1S, front (SVG)" }, { value: "x1c_front_svg", label: "Bambu Lab X1 Carbon, front (SVG)" }, { value: "h2d_front_svg", label: "Bambu Lab H2D, front (SVG)" },
              { value: "a1mini_svg", label: "Bambu Lab A1 mini (SVG)" }, { value: "a2l_svg", label: "Bambu Lab A2L (SVG)" }, { value: "p1p_svg", label: "Bambu Lab P1P (SVG)" }, { value: "p2s_svg", label: "Bambu Lab P2S (SVG)" },
              { value: "x1e_svg", label: "Bambu Lab X1E (SVG)" }, { value: "x2d_svg", label: "Bambu Lab X2D (SVG)" }, { value: "h2s_svg", label: "Bambu Lab H2S (SVG)" }, { value: "h2c_svg", label: "Bambu Lab H2C (SVG)" },
              { value: "h2dpro_svg", label: "Bambu Lab H2D Pro (SVG)" }, { value: "p3c_svg", label: "Bambu Lab P3C (SVG)" }, { value: "h3c_svg", label: "Bambu Lab H3C (SVG)" },
              { value: "k2_svg", label: "Creality K2 + CFS (SVG)" }, { value: "k2_solo_svg", label: "Creality K2 (SVG)" },
              { value: "k2pro_svg", label: "Creality K2 Pro + CFS (SVG)" }, { value: "k2pro_solo_svg", label: "Creality K2 Pro (SVG)" },
              { value: "k2plus_svg", label: "Creality K2 Plus + CFS (SVG)" }, { value: "k2plus_solo_svg", label: "Creality K2 Plus (SVG)" },
              { value: "ender3v3_svg", label: "Creality Ender-3 V3 (SVG)" }, { value: "ender3v3plus_svg", label: "Creality Ender-3 V3 Plus (SVG)" }, { value: "ender3v3ke_svg", label: "Creality Ender-3 V3 KE (SVG)" },
              { value: "centauricarbon_svg", label: "Elegoo Centauri Carbon (SVG)" }, { value: "centauricarbon_canvas_svg", label: "Elegoo Centauri Carbon + CANVAS (SVG)" },
              { value: "centauricarbon2_svg", label: "Elegoo Centauri Carbon 2 (SVG)" }, { value: "centauricarbon2_combo_svg", label: "Elegoo Centauri Carbon 2 Combo, CANVAS (SVG)" },
              { value: "neptune4_svg", label: "Elegoo Neptune 4 (SVG)" }, { value: "neptune4pro_svg", label: "Elegoo Neptune 4 Pro (SVG)" }, { value: "neptune4plus_svg", label: "Elegoo Neptune 4 Plus (SVG)" },
              { value: "mars5_svg", label: "Elegoo Mars 5 (SVG)" }, { value: "mars5ultra_svg", label: "Elegoo Mars 5 Ultra (SVG)" }, { value: "saturn4_svg", label: "Elegoo Saturn 4 (SVG)" },
              { value: "saturn4ultra_svg", label: "Elegoo Saturn 4 Ultra (SVG)" }, { value: "saturn4ultra16k_svg", label: "Elegoo Saturn 4 Ultra 16K (SVG)" },
              { value: "mars3_svg", label: "Elegoo Mars 3 (SVG)" }, { value: "mars4ultra_svg", label: "Elegoo Mars 4 Ultra (SVG)" }, { value: "saturn2_svg", label: "Elegoo Saturn 2 (SVG)" }, { value: "saturn3ultra_svg", label: "Elegoo Saturn 3 Ultra (SVG)" },
              { value: "jupiter_svg", label: "Elegoo Jupiter (SVG)" }, { value: "jupiterse_svg", label: "Elegoo Jupiter SE (SVG)" }, { value: "jupiter2_svg", label: "Elegoo Jupiter 2 (SVG)" },
              { value: "mk4", label: "Prusa MK4 / MK4S" }, { value: "mk3", label: "Prusa i3 MK3 / MK3S+" },
              { value: "mk4s_svg", label: "Prusa MK4S (SVG)" }, { value: "mk39s_svg", label: "Prusa MK3.9S (SVG)" }, { value: "mk39_svg", label: "Prusa MK3.9 (SVG)" },
              { value: "mk35s_svg", label: "Prusa MK3.5S (SVG)" }, { value: "mini_svg", label: "Prusa MINI+ (SVG)" }, { value: "coreone_svg", label: "Prusa CORE One (SVG)" },
              { value: "coreoneplus_svg", label: "Prusa CORE One+ Gen 2 (SVG)" }, { value: "coreoneplus_indx_svg", label: "Prusa CORE One+ INDX, 8 tools (SVG)" }, { value: "coreoneplus_indx4_svg", label: "Prusa CORE One+ INDX, 4 tools (SVG)" },
              { value: "coreonelplus_svg", label: "Prusa CORE One L+ (SVG)" }, { value: "coreonelplus_indx_svg", label: "Prusa CORE One L+ INDX, 8 tools (SVG)" }, { value: "coreonelplus_indx4_svg", label: "Prusa CORE One L+ INDX, 4 tools (SVG)" },
              { value: "xl_svg", label: "Prusa XL (SVG)" }, { value: "xl2_svg", label: "Prusa XL, 2 toolheads (SVG)" }, { value: "xl5_svg", label: "Prusa XL, 5 toolheads (SVG)" },
              { value: "xlplus_svg", label: "Prusa XL+ (SVG)" }, { value: "xlplus2_svg", label: "Prusa XL+, 2 toolheads (SVG)" }, { value: "xlplus5_svg", label: "Prusa XL+, 5 toolheads (SVG)" }] } } },
            { name: "nozzle_temperatures", selector: { entity: { multiple: true, domain: "sensor" } } },
            { name: "filament_color", selector: { text: {} } },
            { name: "ams", selector: { entity: { multiple: true, domain: "sensor" } } }, { name: "camera", selector: { entity: { domain: "camera" } } },
            // ams_model : AMS dessiné avec les imprimantes Bambu Lab ; vide = celui vendu avec l'imprimante, dès que des bobines sont choisies
            { name: "ams_model", selector: { select: { mode: "dropdown", options: [{ value: "", label: tr(null, "ams_auto") }, { value: "none", label: tr(null, "ams_none") }, { value: "ams", label: "AMS" }, { value: "ams2pro", label: "AMS 2 Pro" }, { value: "ams2pro_ht", label: "AMS 2 Pro + AMS HT" },
              { value: "ams_ht", label: "AMS HT" }, { value: "ams_lite", label: "AMS lite" }, { value: "ams3p", label: "AMS 3P" }, { value: "ams3h", label: "AMS 3H" }, { value: "mmu3", label: "Prusa MMU3" }] } } },
            { name: "ams_active", selector: { entity: { multiple: true, domain: ["binary_sensor", "sensor"] } } }, { name: "ams_colors", selector: { entity: { multiple: true, domain: "sensor" } } },
            { name: "ams_humidity", selector: { entity: { multiple: true, domain: "sensor" } } }, { name: "ams_temperature", selector: { entity: { multiple: true, domain: "sensor" } } },
            { name: "ams_drying", selector: { entity: { multiple: true, domain: "binary_sensor" } } }, { name: "ams_drying_time", selector: { entity: { multiple: true, domain: "sensor" } } },
            { name: "fans", selector: { entity: { multiple: true, domain: ["fan", "sensor"] } } },
            // resin printers
            { name: "release_film", selector: { entity: { domain: "sensor" } } }, { name: "release_film_max", selector: { entity: { domain: "sensor" } } }, { name: "vat_target", selector: { entity: { domain: "sensor" } } }, { name: "vat_heating", selector: { entity: { domain: "binary_sensor" } } },
          ] : []),
          ...(["radiator", "towel_dryer", "ac_split"].includes(kind) ? [
            { name: "lcd_value", selector: { select: { mode: "dropdown", options: [
              { value: "target", label: edLabel("lcd_value_target") }, { value: "current", label: edLabel("lcd_value_current") }] } } },
            { name: "lcd_big", selector: { boolean: {} }, default: false },
          ] : []),
          ...(kind === "ac_split" ? [{ name: "lcd_humidity", selector: { boolean: {} }, default: true }] : []),
          ...(["ac_split", "heat_pump"].includes(kind) ? [{ name: "show_temperature", selector: { boolean: {} }, default: true }, { name: "show_target", selector: { boolean: {} }, default: true }] : []),
          ...(["ac_split", "heat_pump"].includes(kind) ? [
            { name: "hvac", selector: { select: { mode: "dropdown", options: [
              { value: "auto", label: "Auto (saison) / Auto (season)" }, { value: "cool", label: "Climatisation / Cooling" }, { value: "heat", label: "Chauffage / Heating" }] } } },
          ] : []),
          ...(kind === "ceiling_fan" ? [
            ...lgCareForm(kind),
            { name: "show_controls", selector: { boolean: {} }, default: true },
            { name: "show_light", selector: { boolean: {} }, default: true },
            { name: "mid_threshold", selector: { number: { min: 5, max: 200, step: 1, mode: "box", unit_of_measurement: "W" } } },
            { name: "high_threshold", selector: { number: { min: 5, max: 300, step: 1, mode: "box", unit_of_measurement: "W" } } },
          ] : []),
          ...(kind === "fan" ? [
            { name: "oscillating", selector: { boolean: {} }, default: true },
            { name: "mid_threshold", selector: { number: { min: 5, max: 200, step: 1, mode: "box", unit_of_measurement: "W" } } },
            { name: "high_threshold", selector: { number: { min: 5, max: 300, step: 1, mode: "box", unit_of_measurement: "W" } } },
          ] : []),
          ...(kind === "air_purifier" ? [
            { name: "mid_threshold", selector: { number: { min: 1, max: 200, step: 0.5, mode: "box", unit_of_measurement: "W" } } },
            { name: "high_threshold", selector: { number: { min: 1, max: 300, step: 0.5, mode: "box", unit_of_measurement: "W" } } },
            { name: "pm25_max", selector: { number: { min: 5, max: 500, step: 1, mode: "box", unit_of_measurement: "µg/m³" } } },
            { name: "filter_alert", selector: { number: { min: 0, max: 50, step: 1, mode: "box", unit_of_measurement: "%" } } },
          ] : []),
          ...(["washer", "dryer", "washer_dryer", "dishwasher"].includes(kind) ? [
            { name: "show_door_alert", selector: { boolean: {} }, default: true },
            // linge à étendre / vaisselle à ranger (#967) : interrupteur allumé en fin de cycle, éteint par un appui sur la carte
            { name: "unload_entity", selector: { entity: { domain: ["input_boolean", "switch", "binary_sensor"] } } },
            { name: "unload_label", selector: { text: {} } },
            { name: "unload_tap", selector: { boolean: {} }, default: true },
          ] : []),
          ...(kind === "tool_charger" ? [
            { name: "standby_threshold", selector: { number: { min: 0, max: 20, step: 0.1, mode: "box", unit_of_measurement: "W" } } },
          ] : []),
          ...(kind === "av_receiver" ? [
            { name: "model", label: edLabel("f_thermomix_model"), selector: { select: { mode: "dropdown", options: [
              { value: "", label: tr(null, "printer_drawing") },
              { value: "denon_avr_x1800h", label: "Denon AVR-X1800H" },
              { value: "denon_avr_x2800h", label: "Denon AVR-X2800H" },
              { value: "denon_avr_x3800h", label: "Denon AVR-X3800H" },
            ] } } },
            { name: "max_power", selector: { number: { min: 50, max: 2000, step: 10, mode: "box", unit_of_measurement: "W" } } },
            { name: "show_controls", selector: { boolean: {} }, default: true },
            { name: "show_source", selector: { boolean: {} }, default: true },
            { name: "show_sound_mode", selector: { boolean: {} }, default: true },
            { name: "show_media", selector: { boolean: {} }, default: true },
            { name: "show_volume_slider", selector: { boolean: {} }, default: true },
            { name: "volume_step", selector: { number: { min: 0.01, max: 0.2, step: 0.01, mode: "box" } } },
          ] : []),
          ...(kind === "smart_speaker" ? [
            // model : photo de l'enceinte (vide = devinée depuis l'entité : Sonos, Google Nest, sinon Echo Dot)
            { name: "model", selector: { select: { mode: "dropdown", options: [
              { value: "echo_pop", label: "Amazon Echo Pop" }, { value: "echo_dot", label: "Amazon Echo Dot (5e gén. avec horloge / 5th gen, clock)" }, { value: "echo_dot_5", label: "Amazon Echo Dot (5e gén. sans horloge / 5th gen, no clock)" }, { value: "echo_flex", label: "Amazon Echo Flex" }, { value: "echo_dot_3", label: "Amazon Echo Dot (3e gén. / 3rd gen)" }, { value: "echo_plus_2", label: "Amazon Echo Plus (2e gén. / 2nd gen)" },
              { value: "echo_show_5", label: "Amazon Echo Show 5" }, { value: "echo_show_8", label: "Amazon Echo Show 8" },
              { value: "echo_show_10", label: "Amazon Echo Show 10" }, { value: "echo_show_11", label: "Amazon Echo Show 11" },
              { value: "echo_show_15", label: "Amazon Echo Show 15" }, { value: "echo_spot", label: "Amazon Echo Spot" },
              { value: "fire_tv_cube", label: "Amazon Fire TV Cube (3e gén. / 3rd gen)" }, { value: "fire_tv_cube_2", label: "Amazon Fire TV Cube (2e gén. / 2nd gen)" },
              { value: "nest_mini", label: "Google Nest Mini" }, { value: "nest_audio", label: "Google Nest Audio" },
              { value: "nest_hub", label: "Google Nest Hub (7\")" }, { value: "nest_hub_2", label: "Google Nest Hub (2e gén. / 2nd gen)" },
              { value: "nest_hub_max", label: "Google Nest Hub Max" },
              { value: "symfonisk_frame", label: "IKEA SYMFONISK (cadre / picture frame)" }, { value: "symfonisk_lamp", label: "IKEA SYMFONISK (lampe / table lamp)" }, { value: "symfonisk_bookshelf", label: "IKEA SYMFONISK (étagère / bookshelf)" },
              { value: "sonos_play_1", label: "Sonos Play:1" }, { value: "sonos_play_3", label: "Sonos Play:3" }, { value: "sonos_play_5", label: "Sonos Play:5" },
              { value: "sonos_one", label: "Sonos One" }, { value: "sonos_one_sl", label: "Sonos One SL" },
              { value: "sonos_era_100", label: "Sonos Era 100" }, { value: "sonos_era_300", label: "Sonos Era 300" },
              { value: "sonos_five", label: "Sonos Five" }, { value: "sonos_roam", label: "Sonos Roam" },
              { value: "sonos_beam", label: "Sonos Beam / Arc" }, { value: "sonos_sub_mini", label: "Sonos Sub Mini" }, { value: "sonos_sub", label: "Sonos Sub" },
              { value: "devialet_phantom", label: "Devialet Phantom (1re gén. / 1st gen)" }, { value: "devialet_phantom_reactor", label: "Devialet Phantom Reactor" },
              { value: "devialet_phantom_i", label: "Devialet Phantom I" }, { value: "devialet_phantom_ii", label: "Devialet Phantom II" },
              { value: "devialet_phantom_ultimate", label: "Devialet Phantom Ultimate" },
              { value: "samsung_hw_q800c", label: "Samsung HW-Q800C (photo)" }, { value: "samsung_hw_q800c_svg", label: "Samsung HW-Q800C (SVG)" },
              { value: "homepod", label: "Apple HomePod (2e gén. / 2nd gen)" }, { value: "homepod_mini", label: "Apple HomePod mini 2" },
              { value: "unifi_poweramp", label: "Ubiquiti UniFi PowerAmp" }, { value: "unifi_audio_port", label: "Ubiquiti UniFi Audio Port" }] } } },
            // UniFi PowerAmp and Audio Port: the other entities of the UniFi Play integration
            { type: "expandable", name: "", title: "UniFi", flatten: true, schema: [["connectivity", "binary_sensor"], ["announcing", "binary_sensor"], ["in_zone", "binary_sensor"], ["zone_broadcast", "binary_sensor"], ["admin_lock", "binary_sensor"], ["upgrade_status", "sensor"], ["led_brightness", "number"], ["led_color", "text"], ["restart_button", "button"]].map(([name, domain]) => ({ name, selector: { entity: { domain } } })) },
            // finish : couleur de l'enceinte (Devialet : blanc / noir ; HomePod : minuit / blanc ; HomePod mini : 6 couleurs ; Nest Mini : craie / charbon / corail / ciel)
            { name: "finish", selector: { select: { mode: "dropdown", options: [
              { value: "white", label: "Blanc / White" }, { value: "black", label: "Noir / Black" }, { value: "midnight", label: "Minuit / Midnight" },
              { value: "pink", label: "Rose / Pink" }, { value: "green", label: "Vert / Green" }, { value: "blue", label: "Bleu / Blue" }, { value: "yellow", label: "Jaune / Yellow" },
              { value: "chalk", label: "Nest Mini : Craie / Chalk" }, { value: "charcoal", label: "Nest Mini : Charbon / Charcoal" }, { value: "coral", label: "Nest Mini : Corail / Coral" }, { value: "sky", label: "Nest Mini : Ciel / Sky" }] } } },
            { name: "show_controls", selector: { boolean: {} }, default: true },
            { name: "show_volume_slider", selector: { boolean: {} }, default: true },
            // buttons : boutons affichés, dans l'ordre choisi (glisser pour réordonner)
            { name: "buttons", selector: { select: { multiple: true, reorder: true, mode: "list", options: [
              { value: "power", label: "Marche / arrêt / Power" }, { value: "vol_down", label: "Volume − / Volume down" }, { value: "play_pause", label: "Lecture / pause / Play / pause" },
              { value: "vol_up", label: "Volume + / Volume up" }, { value: "mute", label: "Sourdine / Mute" }, { value: "prev_track", label: "Piste précédente / Previous track" }, { value: "next_track", label: "Piste suivante / Next track" }] } } },
            { name: "show_media", selector: { boolean: {} }, default: true },
            { name: "volume_step", selector: { number: { min: 0.01, max: 0.2, step: 0.01, mode: "box" } } },
          ] : []),
          ...(kind === "tv" ? [
            // model : vidéoprojecteur en photo (vide = télé dessinée)
            { name: "model", selector: { select: { mode: "dropdown", options: [
              { value: "", label: "Télé (dessin) / TV (drawing)" },
              { value: "projector", label: "Vidéoprojecteur classique / Projector (short throw)" },
              { value: "projector_compact", label: "Vidéoprojecteur compact laser / Compact laser projector" }, ...LG_T_MODELS.map(([v, l]) => ({ value: `lg_${v}`, label: `LG ${l} (drawing)` }))] } } },
            { name: "finish", selector: { select: { mode: "dropdown", options: [{ value: "black", label: "Noir / Black" }, { value: "white", label: "Blanc / White" }, { value: "snow_white", label: "Snow White" }, { value: "warm_walnut", label: "Warm Walnut" }] } } }, // LG LQ63, Gallery TV
            { name: "screen_switch", selector: { entity: { domain: ["switch", "binary_sensor", "input_boolean"] } } }, // LG televisions: on = the screen is lit
            { name: "style", selector: { select: { mode: "dropdown", options: [
              { value: "wall", label: "Murale, sans pied / Wall-mounted, no stand" }, { value: "stand", label: "Pied central / Center stand" }, { value: "feet", label: "Deux pieds / Two feet" }] } } },
            // source à l'écran, pavé de navigation, raccourcis (#1093)
            { name: "screen", selector: { select: { mode: "dropdown", options: [
              { value: "home", label: "Accueil animé / Animated home screen" }, { value: "source", label: "Source, appli ou chaîne / Source, app or channel" }] } } },
            { name: "source_icons", selector: { object: {} } },
            { name: "show_navigation", selector: { boolean: {} }, default: false },
            { name: "shortcuts", selector: { object: {} } },
            // Ambilight (#1100) : côtés éclairés, couleurs de l'écran ou couleur de l'entité
            { name: "ambilight_sides", selector: { select: { mode: "dropdown", options: [
              { value: "3", label: "3 : gauche, haut, droite / left, top, right" }, { value: "4", label: "4 : + bas / + bottom" }] } } },
            { name: "ambilight_mode", selector: { select: { mode: "dropdown", options: [
              { value: "video", label: "Couleurs de l'écran / Screen colours" }, { value: "light", label: "Couleur de la lampe / Colour of the light" }] } } },
            // fonctions à afficher (cases à cocher) : boutons de commande, source, volume, lampe, mode d'image, température
            { name: "show_controls", selector: { boolean: {} } },
            { name: "show_source", selector: { boolean: {} } },
            { name: "show_volume", selector: { boolean: {} } },
            { name: "show_media", selector: { boolean: {} }, default: true },
            { name: "show_lamp", selector: { boolean: {} }, default: true },
            { name: "show_picture_mode", selector: { boolean: {} }, default: true },
            { name: "show_temperature", selector: { boolean: {} }, default: true },
            { name: "volume_step", selector: { number: { min: 0.01, max: 0.2, step: 0.01, mode: "box" } } },
          ] : []),
          ...(kind === "switch2" ? [{ name: "model", selector: { select: { mode: "dropdown", options: [{ value: "", label: "Nintendo Switch 2 (photo)" }, { value: "switch", label: "Nintendo Switch" }, { value: "switch_oled", label: "Nintendo Switch OLED" }] } } }] : []),
          ...(kind === "ps5" ? [{ name: "model", selector: { select: { mode: "dropdown", options: [{ value: "", label: "PlayStation 5" }, { value: "ps4", label: "PlayStation 4" }] } } }] : []),
          ...(kind === "xbox_one" ? [{ name: "model", selector: { select: { mode: "dropdown", options: [{ value: "", label: "Xbox One S" },
            { value: "series_x", label: "Xbox Series X" }, { value: "series_x_white", label: "Xbox Series X, Robot White (all-digital)" },
            { value: "series_x_galaxy", label: "Xbox Series X, Galaxy Black Special Edition" }, { value: "series_x_halo", label: "Xbox Series X, Halo Infinite Limited Edition" },
            { value: "series_x_25", label: "Xbox Series X25, 25th anniversary Limited Edition" },
            { value: "series_s", label: "Xbox Series S, Robot White" }, { value: "series_s_black", label: "Xbox Series S, Carbon Black" }] } } }] : []),
          ...(["ps5", "switch2", "xbox_one"].includes(kind) ? [
            { name: "standby_threshold", selector: { number: { min: 0, max: 20, step: 0.1, mode: "box", unit_of_measurement: "W" } } },
            { name: "gaming_threshold", selector: { number: { min: 5, max: 400, step: 1, mode: "box", unit_of_measurement: "W" } } },
          ] : []),
          ...(kind === "desktop_pc" ? [
            { name: "style", selector: { select: { mode: "dropdown", options: [
              { value: "full", label: "Écran + unité centrale / Monitor + tower" }, { value: "tower", label: "Unité centrale seule / Tower only" }] } } },
          ] : []),
          ...(kind === "monitor" ? [
            { name: "screens", selector: { select: { mode: "dropdown", options: [
              { value: "1", label: "1" }, { value: "2", label: "2" }, { value: "3", label: "3" }] } } },
            { name: "standby_threshold", selector: { number: { min: 0, max: 10, step: 0.1, mode: "box", unit_of_measurement: "W" } } },
          ] : []),
          ...(kind === "range_hood" ? [
            {name:"view",selector:{select:{mode:"dropdown",options:[{value:"front",label:"Vue de face / Front view"},{value:"angled",label:"Vue oblique / Angled (generic)"}]}}},
            { name: "high_threshold", selector: { number: { min: 40, max: 600, step: 5, mode: "box", unit_of_measurement: "W" } } },
          ] : []),
          ...(kind === "deep_fryer" ? [
            { name: "model", selector: { select: { mode: "dropdown", options: [{ value: "", label: "Tristar PD-8950 (photo)" }, { value: "drawing", label: tr(null, "printer_drawing") }] } } },
            { name: "preheat_minutes", selector: { number: { min: 1, max: 30, step: 1, mode: "box", unit_of_measurement: "min" } } },
            { name: "ready_minutes", selector: { number: { min: 0, max: 120, step: 1, mode: "box", unit_of_measurement: "min" } } },
          ] : []),
          ...(kind === "contact_grill" ? [
            { name: "preheat_minutes", selector: { number: { min: 1, max: 30, step: 1, mode: "box", unit_of_measurement: "min" } } },
            { name: "ready_minutes", selector: { number: { min: 0, max: 120, step: 1, mode: "box", unit_of_measurement: "min" } } },
          ] : []),
          ...(kind === "projector_lift" ? [{ name: "show_buttons", selector: { boolean: {} }, default: true }, { name: "show_position_slider", selector: { boolean: {} }, default: true }, { name: "invert_position", selector: { boolean: {} }, default: false }] : []),
          ...(kind === "projector_screen" ? [{ name: "show_buttons", selector: { boolean: {} }, default: true }, { name: "invert_position", selector: { boolean: {} }, default: false }] : []),
          ...(kind === "iron" || kind === "steam_station" ? [
            { name: "preheat_minutes", selector: { number: { min: 1, max: 30, step: 1, mode: "box", unit_of_measurement: "min" } } },
            { name: "ready_minutes", selector: { number: { min: 0, max: 120, step: 1, mode: "box", unit_of_measurement: "min" } } },
            { name: "water_low", selector: { number: { min: 0, max: 100, step: 5, mode: "box", unit_of_measurement: "%" } } },
          ] : []),
          ...(kind === "air_fryer" ? [
            { name: "model", selector: { select: { mode: "dropdown", options: [{ value: "", label: tr(null, "printer_drawing") }, { value: "cosori_turbo_tower", label: "Cosori Turbo Tower Pro Smart (blanc / white, photo)" }, { value: "cosori_turbo_tower_black", label: "Cosori Turbo Tower Pro Smart (noir / black, photo)" }, { value: "cosori_twinfry", label: "Cosori Dual Blaze TwinFry 10 L (photo)" }] } } },
            // deux bacs : une ligne par bac (anciennes versions de Home Assistant : champ YAML)
            { name: "baskets", selector: { object: { multiple: true, label_field: "entity", fields: {
              name: { label: edLabel("f_name"), selector: { text: {} } }, entity: { label: edLabel("f_entity"), required: true, selector: { entity: { domain: ["sensor", "binary_sensor", "input_boolean", "select"] } } },
              remaining: { label: edLabel("f_remaining"), selector: SEL.remaining }, temperature: { label: edLabel("f_temperature"), selector: { entity: { domain: ["sensor", "input_number"] } } },
              target_temperature: { label: edLabel("f_target_temperature"), selector: { entity: { domain: ["sensor", "number", "input_number"] } } }, duration: { label: edLabel("f_bk_duration"), selector: { entity: { domain: ["sensor", "number", "input_number"] } } },
              ...Object.fromEntries([["pause", "pause"], ["resume", "resume"], ["stop", "btn_stop"]].map(([k, l]) => [k, { label: tr(null, l), selector: { entity: { domain: ["button", "input_button", "script"] } } }])),
            } } } },
            { name: "active_basket", selector: { entity: { domain: ["sensor", "select", "input_select"] } } },
            { name: "sync", selector: { entity: { domain: ["binary_sensor", "switch", "input_boolean"] } } },
          ] : []),
          ...(kind === "microwave" ? [
            { name: "model", selector: { select: { mode: "dropdown", options: [{ value: "", label: tr(null, "printer_drawing") }, { value: "samsung_ms23f301tak", label: "Samsung MS23F301TAK (photo)" }, ...lgKitchenModels(kind)] } } },
          ] : []),
          ...(kind === "coffee_maker" ? [
            { name: "style", selector: { select: { mode: "dropdown", options: [
              { value: "filtre", label: "Filtre / Drip" }, { value: "dosette", label: "Dosettes / Pods" }, { value: "expresso", label: "Expresso / Bean-to-cup" }, { value: "e61", label: "Porte-filtre E61 / Portafilter E61" }, { value: "latte", label: "Philips 5400 LatteGo (photo)" }, { value: "eletta_explore", label: "De'Longhi Eletta Explore (photo)" }, ...dlCoffeeOptions(), ...Object.entries(LM_PROFILES).map(([value,p])=>({value,label:p.label})), { value: "sage_oracle_dual_boiler_bss", label: "Sage Oracle Dual Boiler SES995BSS4GUK1 (Brushed Stainless Steel)" }, { value: "sage_oracle_dual_boiler_btr", label: "Sage Oracle Dual Boiler SES995BTR4GUK1 (Black Truffle)" }, { value: "jura_s8_eb_piano_black", label: "JURA S8 EB – Piano Black" }, { value: "jura_giga6_ea_aluminium", label: "JURA GIGA 6 EA – Aluminium" }, { value: "jura_giga10_ea_diamond_black", label: "JURA GIGA 10 EA – Diamond Black" }, { value: "jura_z10_inta_aluminium_white", label: "JURA Z10 INTA – Aluminium White" }, { value: "jura_z10_inta_diamond_black", label: "JURA Z10 INTA – Diamond Black" }, ...Array.from(MELITTA_STYLES, ([value, label]) => ({ value, label })), { value:"bosch_ctl7181b0",label:"Bosch CTL7181B0 · Black" },{ value:"bosch_ctl636es6",label:"Bosch CTL636ES6 · Stainless steel" },...Object.entries(NEFF_COFFEE).map(([value,m])=>({value,label:"NEFF "+m[0]})),...Object.entries(SIEMENS_COFFEE).map(([value,m])=>({value,label:"Siemens "+m[0]})),...Object.entries(MIELE_COFFEE).map(([value,m])=>({value,label:"Miele "+m[0]+" · "+MIELE_COFFEE_FINISHES[m[2]]})),...cfGagOptions(kind),
              ...Array.from(EQ700,([value,{sku,finish}])=>({value,label:`Siemens EQ700 ${sku} · ${finish}`})),
              ...Array.from(EQ900,([value,{sku,finish}])=>({value,label:`Siemens EQ900 ${sku} · ${finish}`})),
              ...Array.from(EQ9_PLUS,([value,{sku,finish,dual}])=>({value,label:`Siemens EQ.9 plus connect ${dual?"s700":"s500"} ${sku} · ${finish}`}))] } } },            { name: "dl_connection", selector: { entity: { domain: ["sensor", "device_tracker"] } } },
            { name: "dl_dispensing", selector: { entity: { domain: "binary_sensor" } } },
            { name: "dl_descale", selector: { entity: { domain: "binary_sensor" } } },
            { name: "dl_filter", selector: { entity: { domain: "binary_sensor" } } },
            { name: "dl_counter", selector: { entity: { domain: "sensor" } } },
            ...["lm_brew","lm_tank","lm_backflush","lm_steam"].map(name=>({name,selector:{entity:{domain:name==="lm_steam"?"switch":"binary_sensor"}}})),
            ...SAGE_FIELDS.map(name => ({ name, only: "sagecoffee", selector: { entity: { domain: name === "sage_water_fault" ? "binary_sensor" : "sensor" } } })),
            {name:"finish",selector:{select:{mode:"dropdown",options:[{value:"deep_black",label:"NEFF Flex: Deep Black"},{value:"anthracite_grey",label:"NEFF Flex: Anthracite Grey"},{value:"metallic_silver",label:"NEFF Flex: Metallic Silver"},{value:"brushed_bronze",label:"NEFF Flex: Brushed Bronze"}]}}},
            ...cfGagFields(kind).map(name => ({ name, only:"home_connect", selector:{entity:{domain:cfGagDomains(name)}} })),
            { name: "warm_threshold", selector: { number: { min: 0, max: 300, step: 1, mode: "box", unit_of_measurement: "W" } } },
          ] : []),
          ...(kind === "cookeo" ? [
            { name: "style", selector: { select: { mode: "dropdown", options: [{ value: "photo", label: "Photo" }, { value: "drawing", label: "Dessin / Drawing" }] } } },
            { name: "standby_threshold", selector: { number: { min: 0, max: 20, step: 0.1, mode: "box", unit_of_measurement: "W" } } },
            { name: "heat_threshold", selector: { number: { min: 200, max: 1500, step: 10, mode: "box", unit_of_measurement: "W" } } },
          ] : []),
          ...(kind === "thermomix" ? [
            { name: "model", selector: { select: { mode: "dropdown", options: [{ value: "tm6", label: "TM6 (blanc / white)" }, { value: "tm7", label: "TM7 (noir / black)" }] } } },
            { name: "standby_threshold", selector: { number: { min: 0, max: 20, step: 0.1, mode: "box", unit_of_measurement: "W" } } },
            { name: "turbo_threshold", selector: { number: { min: 50, max: 900, step: 10, mode: "box", unit_of_measurement: "W" } } },
            { name: "heat_threshold", selector: { number: { min: 200, max: 1500, step: 10, mode: "box", unit_of_measurement: "W" } } },
          ] : []),
          { name: "show_power", selector: { boolean: {} }, default: true },
          ...(d.fields.includes("energy") ? [{ name: "show_energy", selector: { boolean: {} }, default: true }] : []),
          ...(d.fields.includes("cost") || d.fields.includes("energy") ? [{ name: "show_cost", selector: { boolean: {} }, default: true }] : []),
          ...(d.fields.includes("switch") ? [{ name: "show_toggle", selector: { boolean: {} }, default: true }] : []),
          { name: "hide_zero_power", selector: { boolean: {} }, default: true },
          { name: "show_sparklines", selector: { boolean: {} }, default: false },
          ...(["radiator", "towel_dryer", "pellet_stove", "kettle"].includes(kind) ? [{ name: "show_modes", selector: { boolean: {} }, default: true }] : []),
          ...(kind === "kettle" ? [{ name: "show_selector", selector: { boolean: {} }, default: true }, { name: "show_buttons", selector: { boolean: {} }, default: true }, { name: "show_slider", selector: { boolean: {} }, default: true }] : []),
          ...(USAGE_KINDS.includes(kind) ? [{ name: "show_usage_time", selector: { boolean: {} }, default: true }] : []),
          ...(FIT_KINDS.includes(kind) ? [
            { name: "max_power", selector: { number: { min: 20, max: 1000, step: 5, mode: "box", unit_of_measurement: "W" } } },
          ] : []),
          ...(kind === "server_rack" ? [
            { name: "max_power", selector: { number: { min: 50, max: 3000, step: 10, mode: "box", unit_of_measurement: "W" } } },
          ] : []),
          ...(kind === "radiator" ? [
            { name: "style", selector: { select: { mode: "dropdown", options: [
              { value: "inertia", label: "Inertie / Inertia radiator" }, { value: "convector", label: "Convecteur mural / Wall convector" }, { value: "baseboard", label: "Plinthe / Baseboard heater" },
              { value: "convector_photo", label: "Convecteur (photo) / Wall convector (photo)" }, { value: "baseboard_photo", label: "Plinthe (photo) / Baseboard heater (photo)" }] } } },
            { name: "max_power", selector: { number: { min: 100, max: 5000, step: 50, mode: "box", unit_of_measurement: "W" } } },
          ] : []),
          ...(kind === "hob" ? [
            {name:"view",selector:{select:{mode:"dropdown",options:[{value:"top",label:"Vue de dessus / Front-on cooking surface"},{value:"angled",label:"Vue oblique / Angled (generic)"}]}}},
            { name: "zone_power", selector: { number: { min: 500, max: 4000, step: 50, mode: "box", unit_of_measurement: "W" } } },
            { name: "residual_minutes", selector: { number: { min: 0, max: 60, step: 1, mode: "box", unit_of_measurement: "min" } } },
          ] : []),
          ...(kind === "power_strip" ? [
            { name: "outlets", selector: { entity: { multiple: true, domain: ["switch", "light", "input_boolean"] } } },
            { name: "sockets", selector: { number: { min: 2, max: 6, step: 1, mode: "box" } } },
          ] : []),
          ...(kind === "printer" ? [
            { name: "model", selector: { select: { mode: "dropdown", options: [
              { value: "", label: tr(null, "printer_drawing") }, { value: "samsung_c480", label: "Samsung Xpress C480W (photo)" }, { value: "brother_mfcj5955dw", label: "Brother MFC-J5955DW (photo)" }, { value: "brother_hl3270cdw", label: "Brother HL-L3270CDW (photo)" }, { value: "epson_et2850", label: "Epson EcoTank ET-2850 (photo)" }, { value: "hp_3202dw", label: "HP Color LaserJet Pro 3202dw (photo)" }, { value: "hp_3201dw", label: "HP Color LaserJet Pro 3201dw (photo)" }] } } },
            // niveaux d'encre (tous les modèles), message d'état (Brother) et seuil d'encre faible
            ...["ink_black", "ink_cyan", "ink_magenta", "ink_yellow", "ink_color", "status_message"].map((name) => ({ name, selector: { entity: { domain: "sensor" } } })),
            { name: "ink_low", selector: { number: { min: 1, max: 100, step: 1, mode: "box", unit_of_measurement: "%" } } },
            { name: "scan_threshold", selector: { number: { min: 1, max: 500, step: 1, mode: "box", unit_of_measurement: "W" } } },
            { name: "standby_threshold", selector: { number: { min: 0, max: 20, step: 0.1, mode: "box", unit_of_measurement: "W" } } },
          ] : []),
          ...(kind === "smart_plug" ? [
            // appareil branché derrière la prise : image (URL) et / ou icône ; voyants d'état au choix
            { name: "image", selector: { text: {} } },
            { name: "icon", selector: { icon: {} } },
            { name: "plug_type", selector: { select: { mode: "dropdown", options: [
              { value: "eu", label: tr(null, "plug_eu") }, { value: "us", label: tr(null, "plug_us") }] } } },
            { name: "indicators", selector: { select: { multiple: true, mode: "list", options: [
              { value: "led", label: tr(null, "ind_led") }, { value: "bolt", label: tr(null, "ind_bolt") }, { value: "ring", label: tr(null, "ind_ring") },
              { value: "glow", label: tr(null, "ind_glow") }, { value: "flow", label: tr(null, "ind_flow") }] } } },
          ] : []),
          ...(kind === "phone_charger" ? [{ name: "always_on_screen", selector: { boolean: {} }, default: true }] : []),
          ...(kind === "phone_charger" ? [{ name: "model", selector: { select: { mode: "dropdown", options: [{ value: "", label: "iPhone / " + tr(null, "printer_drawing") }, { value: "ipad", label: "iPad" }, { value: "apple_watch", label: "Apple Watch" }] } } }] : []),
          ...(["phone_charger", "piano"].includes(kind) ? [
            { name: "standby_threshold", selector: { number: { min: 0, max: 10, step: 0.1, mode: "box", unit_of_measurement: "W" } } },
          ] : []),
          ...(kind === "garland" ? [{ name: "multicolor", selector: { boolean: {} }, default: true }] : []),
          ...(kind === "kettle" ? [
            { name: "hot_minutes", selector: { number: { min: 0, max: 60, step: 1, mode: "box", unit_of_measurement: "min" } } },
          ] : []),
          ...(kind === "toaster" ? [
            { name: "ready_minutes", selector: { number: { min: 0, max: 30, step: 1, mode: "box", unit_of_measurement: "min" } } },
          ] : []),
          ...(kind === "wet_vacuum" ? [
            { name: "selfclean_threshold", selector: { number: { min: 5, max: 1000, step: 1, mode: "box", unit_of_measurement: "W" } } },
            { name: "battery_low", selector: { number: { min: 0, max: 100, step: 1, mode: "box", unit_of_measurement: "%" } } },
          ] : []),
          ...(kind === "dehumidifier" ? [
            { name: "humidity_max", selector: { number: { min: 40, max: 100, step: 1, mode: "box", unit_of_measurement: "%" } } },
          ] : []),
          ...(kind === "vmc" ? [
            { name: "model", selector: { select: { mode: "dropdown", options: [{ value: "", label: tr(null, "printer_drawing") }, { value: "ventoxx", label: "Ventoxx Harmony" }] } } },
            { name: "high_threshold", selector: { number: { min: 5, max: 300, step: 1, mode: "box", unit_of_measurement: "W" } } },
            { name: "humidity_max", selector: { number: { min: 40, max: 100, step: 1, mode: "box", unit_of_measurement: "%" } } },
          ] : []),
          ...(kind === "solar" ? [
            { name: "max_power", selector: { number: { min: 100, max: 50000, step: 50, mode: "box", unit_of_measurement: "Wc" } } },
            { name: "sun_entity", selector: { entity: { domain: "sun" } } },
          ] : []),
          ...(kind === "pool_pump" ? [
            // mesures affichées en tuiles : chacune se coche / décoche (affichée si le capteur est renseigné)
            ...["temperature", "ph", "orp", "pressure", "tds", "salt", "chlorine"].map((k) => ({ name: `show_${k}`, selector: { boolean: {} }, default: true })),
            { name: "max_power", selector: { number: { min: 100, max: 3000, step: 10, mode: "box", unit_of_measurement: "W" } } },
          ] : []),
          ...(kind === "pellet_stove" ? [
            { name: "ignition_threshold", selector: { number: { min: 50, max: 1000, step: 10, mode: "box", unit_of_measurement: "W" } } },
            { name: "pellet_alert", selector: { number: { min: 0, max: 50, step: 1, mode: "box", unit_of_measurement: "%" } } },
          ] : []),
          ...(["washer", "washer_dryer", "dryer", "dishwasher", "pellet_stove", "printer_3d", "chest_freezer", "drawer_freezer", "desktop_pc", "server_rack", "ps5", "switch2", "xbox_one", "thermomix", "cookeo"].includes(kind) ? [{ name: "confirm_off", selector: { boolean: {} }, default: true }] : []),
          // case à cocher : 2e clic obligatoire dès que la prise est allumée, quel que soit l'appareil
          ...(d.fields.includes("switch") || kind === "power_strip" ? [{ name: "confirm_always", selector: { boolean: {} } }] : []),
          { name: "tap_action", selector: { ui_action: { actions: ["more-info", "toggle", "navigate", "url", "perform-action", "none"] } } },
          { name: "hold_action", selector: { ui_action: { actions: ["more-info", "toggle", "navigate", "url", "perform-action", "none"] } } },
          { name: "confirm_action", selector: { boolean: {} } },
          { name: "confirm_text", selector: { text: {} } },
          { name: "color", selector: { text: {} } },
          ...(d.fields.includes("switch") || kind === "power_strip" ? [{ name: "toggle_color", selector: { text: {} } }] : []),
          { name: "show_state", selector: { boolean: {} }, default: true },
          { name: "state_labels", selector: { object: {} } },
        ],
      },
    ],
    computeHelper: (s) => (s.name === "device" ? edLabel("f_device_help") : undefined),
    computeLabel: (s) => (s.name==="samsung_power_cool"?"Samsung Power Cool":s.name==="samsung_power_freeze"?"Samsung Power Freeze":/^(zone_state|compartment)_\d$/.test(s.name) ? `${edLabel(`f_${s.name.slice(0, -2)}`)} ${s.name.slice(-1)}` : s.name ? edLabel(kind === "printer" && s.name === "counter" ? "f_page_counter" : kind === "solar" && s.name === "max_power" ? "f_max_power_solar" : kind === "wine_cooler" && s.name === "max_temperature" ? "f_max_temperature_wine" : kind === "air_compressor" && s.name === "pressure" ? "f_pressure_tank" : ["contact_grill", "iron", "steam_station"].includes(kind) && s.name === "ready_minutes" ? "f_grill_ready_minutes" : kind === "cookeo" && s.name === "style" ? "f_cookeo_style" : kind === "fridge" && s.name === "style" ? "f_fridge_style" : kind === "fridge" && s.name === "finish" ? "f_fridge_finish" : kind === "tv" && s.name === "style" ? "f_tv_style" : kind === "tv" && s.name === "model" ? "f_tv_model" : kind === "ceiling_fan" && s.name === "show_controls" ? "f_show_fan_controls" : kind === "tv" && s.name === "show_controls" ? "f_show_controls_tv" : kind === "tv" && s.name === "show_media" ? "f_show_media_tv" : kind === "desktop_pc" && s.name === "style" ? "f_pc_style" : ["thermomix", "microwave", "vmc", "kettle", "phone_charger", "deep_fryer", "switch2"].includes(kind) && s.name === "model" ? "f_thermomix_model" : kind === "air_fryer" && s.name === "model" ? "f_thermomix_model" : kind === "smart_speaker" && s.name === "model" ? "f_speaker_model" : kind === "smart_speaker" && s.name === "finish" ? "f_speaker_finish" : ["printer_3d", "printer"].includes(kind) && s.name === "model" ? "f_printer_model" : ["monitor", "phone_charger", "piano", "thermomix", "printer"].includes(kind) && s.name === "standby_threshold" ? "f_standby_threshold_monitor" : ["ps5", "xbox_one"].includes(kind) && s.name === "standby_threshold" ? "f_standby_threshold_ps5" : kind === "switch2" && s.name === "standby_threshold" ? "f_standby_threshold_switch2" : kind === "server_rack" && s.name === "max_power" ? "f_max_power_rack" : kind === "radiator" && s.name === "max_power" ? "f_max_power_rad" : kind === "radiator" && s.name === "style" ? "f_radiator_style" : s.name === "view" ? "f_view" : `f_${s.name}`) : undefined),
  }, ["fridge","oven","drawer_freezer","hob","range_hood"].includes(kind) ? (c)=>deviceRules(kind,c) : deviceRules(kind));
}

/* ------------------------------------------------------------------ */
/* Stub config: auto-detect entities by name                           */
/* ------------------------------------------------------------------ */
function stubFor(kind, hass) {
  const keys = DEF[kind].keys;
  const ids = Object.keys(hass?.states || {});
  const match = (i) => keys.some((k) => i.split(".")[1].includes(k));
  const pick = (pred) => ids.find((i) => match(i) && pred(i, hass.states[i]));
  const dc = (st) => st.attributes.device_class;
  const cfg = {};
  const power = pick((i, st) => i.startsWith("sensor.") && dc(st) === "power");
  const energy = pick((i, st) => i.startsWith("sensor.") && dc(st) === "energy" && /(daily|jour|today|day)/.test(i))
    || pick((i, st) => i.startsWith("sensor.") && dc(st) === "energy");
  const cost = pick((i) => i.startsWith("sensor.") && /(cout|cost|prix)/.test(i) && /(jour|daily|today|day)/.test(i))
    || pick((i, st) => i.startsWith("sensor.") && dc(st) === "monetary");
  const sw = pick((i) => i.startsWith("switch.") && !/(child_lock|lock|led|indicator)/.test(i));
  const wh = kind === "water_heater" ? pick((i) => i.startsWith("water_heater.")) : ["tv", "av_receiver", "ps5", "xbox_one", "smart_speaker"].includes(kind) ? pick((i) => i.startsWith("media_player.")) : ["fan", "ceiling_fan", "air_purifier"].includes(kind) ? pick((i) => i.startsWith("fan.")) : ["ac_split", "heat_pump"].includes(kind) ? pick((i) => i.startsWith("climate.")) : kind === "dehumidifier" ? pick((i) => i.startsWith("humidifier.")) : ["projector_screen", "projector_lift"].includes(kind) ? pick((i) => i.startsWith("cover.")) : null;
  const temp = pick((i, st) => i.startsWith("sensor.") && dc(st) === "temperature");
  const flag = ["washer", "washer_dryer", "dryer", "dishwasher", "microwave"].includes(kind)
    ? pick((i) => /^(input_boolean|binary_sensor)\./.test(i) && /(running|en_cours|marche|cycle)/.test(i)) : null;
  if (wh) cfg.entity = wh;
  if (flag) cfg.entity = flag;
  if (power) cfg.power = power;
  // prise connectée : intensité (A) et tension (V) si la prise les expose
  if (kind === "smart_plug") {
    const cur = pick((i, st) => i.startsWith("sensor.") && dc(st) === "current"), vol = pick((i, st) => i.startsWith("sensor.") && dc(st) === "voltage");
    if (cur) cfg.current = cur;
    if (vol) cfg.voltage = vol;
  }
  if (energy) cfg.energy = energy;
  if (cost) cfg.cost = cost;
  if (sw && ["water_heater", "oven", "microwave", "pool_pump", "dosing_pump", "elliptical", "exercise_bike", "rowing_machine", "treadmill", "air_fryer", "coffee_maker", "thermomix", "cookeo", "tv", "range_hood", "ac_split", "heat_pump", "towel_dryer", "server_rack", "desktop_pc", "ps5", "switch2", "xbox_one", "laptop", "monitor", "kettle", "toaster", "iron", "steam_station", "infrared_panel", "power_strip", "smart_plug", "printer", "phone_charger", "piano", "garland", "wine_cooler", "beer_tap", "av_receiver", "fan", "tool_charger", "ceiling_fan", "dehumidifier", "air_purifier", "airbowl"].includes(kind)) cfg.switch = sw;
  else if (sw && !cfg.entity) cfg.entity = sw;
  const clim = kind === "radiator" ? pick((i) => i.startsWith("climate.")) : null;
  if (clim) cfg.entity = clim;
  if (temp && ["kettle", "iron", "steam_station", "infrared_panel", "cookeo", "fridge", "water_heater", "oven", "air_fryer", "beer_tap", "pellet_stove", "pool_pump", "printer_3d", "chest_freezer", "drawer_freezer", "radiator", "towel_dryer", "server_rack", "wine_cooler"].includes(kind)) cfg.temperature = temp;
  if (kind === "dehumidifier") {
    const hum = pick((i, st) => i.startsWith("sensor.") && dc(st) === "humidity");
    const tank = pick((i) => i.startsWith("binary_sensor.") && /(tank|bac|reservoir|full|plein)/.test(i));
    if (hum) cfg.humidity = hum;
    if (tank) cfg.tank_full = tank;
    if (temp) cfg.temperature = temp;
  }
  if (kind === "air_purifier") {
    const pm = pick((i, st) => i.startsWith("sensor.") && (dc(st) === "pm25" || /pm2_?5/.test(i)));
    const flt = pick((i) => /^(sensor|binary_sensor)\./.test(i) && /(filter|filtre)/.test(i));
    if (pm) cfg.pm25 = pm;
    if (flt) cfg.filter = flt;
  }
  if (kind === "wet_vacuum") {
    // statut (vacuum ou capteur texte), réservoirs et mode
    const st = pick((i) => i.startsWith("vacuum.")) || pick((i) => /^(sensor|select)\./.test(i) && /(status|statut|etat|state|mode_de_travail|work)/.test(i));
    const cl = pick((i) => /^(sensor|binary_sensor)\./.test(i) && /(clean_water|eau_propre|clear_water|fresh_water|clean_tank)/.test(i));
    const dt = pick((i) => /^(sensor|binary_sensor)\./.test(i) && /(dirty|sale|sewage|waste_water|dirty_tank)/.test(i));
    const md = pick((i) => /^(select|sensor)\./.test(i) && /(mode|suction|aspiration|power_mode)/.test(i) && !/(status|statut)/.test(i));
    if (st) cfg.entity = st;
    if (cl) cfg.clean_water = cl;
    if (dt) cfg.dirty_water = dt;
    if (md) cfg.mode = md;
  }
  const batt = ["tool_charger", "wet_vacuum"].includes(kind) ? pick((i, st) => i.startsWith("sensor.") && dc(st) === "battery") : null;
  if (batt) cfg.battery_level = batt;
  // enceinte connectée : nouvelles cartes sans tuiles puissance / énergie / coût (cases décochées) ; les cartes existantes ne changent pas
  if (kind === "smart_speaker") Object.assign(cfg, { show_power: false, show_energy: false, show_cost: false });
  if (!cfg.entity && !cfg.power && !cfg.switch && !cfg.temperature) cfg.power = "sensor.example_power";
  return cfg;
}
