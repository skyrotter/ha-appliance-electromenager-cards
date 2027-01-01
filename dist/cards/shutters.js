/* Cartes « Volets » — volet roulant, store vénitien, volets battants, rideaux coulissants, pergola bioclimatique
 * custom:appliance-roller-shutter-card, appliance-venetian-blind-card, appliance-swing-shutter-card,
 * appliance-sliding-curtain-card, appliance-pergola-card, appliance-window-card (fenêtre à deux vantaux motorisée ou à capteur).
 * Une entité cover donne l'état (open, closed, opening, closing) ; current_position (0 fermé → 100 ouvert)
 * et current_tilt_position (store vénitien) pilotent le dessin par des variables CSS (--p, --t) dont
 * les transformations sont animées. La vue extérieure passe en nuit quand sun.sun est sous l'horizon.
 * Boutons ouvrir / stop / fermer, curseurs de position et d'inclinaison, puissance du moteur.
 * Pergola : les lames pivotent selon l'inclinaison (sinon la position), redessinées image par image ;
 * en option pluie (entity_rain), éclairage LED (entity_light) et vent (entity_wind).
 * Capteurs externes (volet sans retour d'état) : entity_state (contact on/off ou cover) et entity_position (0-100) remplacent l'état de la cover.
 * Volet roulant : entity_window (contact ou groupe) anime une fenêtre ou une porte derrière le tablier (window_model, #1159).
 * same_height: true garde la hauteur de dessin d'une porte pour tous les modèles, afin d'aligner une rangée de cartes.
 * Fenêtre : entity_tilt (angle, contact ou état texte) ou l'état « tilted » d'un capteur bascule un vantail (oscillo-battant, #1209).
 * Fenêtre de toit (Velux) : l'ouvrant pivote sur son axe, volet roulant extérieur en option (entity_blind), pluie.
 */
(() => {
  if ((window.__acHasReal||customElements.get.bind(customElements))('appliance-roller-shutter-card')) return;

// Read-only native shades. The motor is concealed; Eve style is an honest
// representative window covering with user-selected size/fabric, not a fabric SKU.
const NATIVE_SHADE_MODELS = Object.fromEntries([
 ...['CM-03-E','CM-05-E','CM-06-E-R','CM-07-E-R','CM-45-E','CM-50-E-R'].map(id=>['eve_'+id.toLowerCase().replaceAll('-','_'),{label:'Eve Motionblinds '+id+' · Roller',type:'roller',eve:true}]),
 ...['CM-06-E-V','CM-07-E-V','CM-50-E-V'].map(id=>['eve_'+id.toLowerCase().replaceAll('-','_'),{label:'Eve Motionblinds '+id+' · Venetian',type:'venetian',eve:true}]),
 ['eve_cm_08_e',{label:'Eve Motionblinds CM-08-E · Honeycomb',type:'cellular',eve:true}],
 ['eve_cm_08_e_tdbu',{label:'Eve Motionblinds CM-08-E ×2 · Top-down bottom-up',type:'tdbu',eve:true}],
 ...[['fyrtur','FYRTUR','roller','#929397',false],['kadrilj','KADRILJ','roller','#77787a',true],['praktlysing','PRAKTLYSING','cellular','#f1eee8',true],['tredansen','TREDANSEN','cellular','#eeece8',false]].flatMap(([id,name,type,color,filter])=>[
   ...[60,80,100,120,140].map(w=>['ikea_'+id+'_'+w+'cm',{label:'IKEA '+name+' · '+w+' × 195 cm · '+(type==='roller'?'Grey':'White'),type,ikea:true,color,filter,w,h:195}]),
   ...(id==='kadrilj'?[]:[23,27,30,32,34,36,38,48].map(w=>['ikea_'+id+'_'+w+'in',{label:'IKEA '+name+' · '+w+' × 76¾ in · '+(type==='roller'?'Light grey':'White'),type,ikea:true,color,filter,w:w*2.54,h:76.75*2.54}]))
 ])
]);
const nativeShade=(c,kind,strict=false)=>{
 const m=c&&Object.hasOwn(NATIVE_SHADE_MODELS,c.model)&&NATIVE_SHADE_MODELS[c.model];
 return m&&(!strict||kind==='roller_shutter'&&m.type!=='venetian'||kind==='venetian_blind'&&m.type==='venetian')?m:null;
};
const shadePct=v=>{
 if(typeof v!=='number'&&typeof v!=='string'||!/^\d+(?:\.\d+)?$/.test(String(v)))return null;
 const n=Number(v);return isFinite(n)&&n>=0&&n<=100?n:null;
};
const shadeEntity=(h,id)=>typeof id==='string'&&/^cover\.[a-z0-9_]+$/.test(id)&&['open','closed','opening','closing'].includes(h?.states?.[id]?.state)&&h.states[id].attributes?.assumed_state!==true?h.states[id]:null;
const shadeDimension=(v,defaultValue)=>{
 const n=typeof v==='number'||typeof v==='string'&&/^\d+(?:\.\d+)?$/.test(v)?Number(v):NaN;
 return isFinite(n)&&n>=20&&n<=1000?n:defaultValue;
};
const shadeGeometry=(m,c)=>{
 const w=m.w||shadeDimension(c.shade_width_cm,120),h=m.h||shadeDimension(c.shade_height_cm,150),s=Math.min(206/w,222/h);
 return {w,h,x:(240-w*s)/2,y:37+(222-h*s)/2,W:w*s,H:h*s};
};
const shadeRead=(m,c,h)=>{
 if(m.type==='tdbu'){
  const t=shadeEntity(h,c.entity_top_rail),b=shadeEntity(h,c.entity_bottom_rail);
  // A regular cover's position may be relative to the other bar. Never use
  // it unless the installer explicitly confirms absolute full-window calibration.
  const distinct=!!c.entity_top_rail&&!!c.entity_bottom_rail&&c.entity_top_rail!==c.entity_bottom_rail,
    top=distinct&&c.shade_rails_absolute===true?shadePct(t?.attributes?.current_position):null,
    bottom=distinct&&c.shade_rails_absolute===true?shadePct(b?.attributes?.current_position):null;
  return {top,bottom,known:top!==null&&bottom!==null&&top>=bottom,st:(!t||!b||!distinct)?'unavailable':null,states:[t?.state,b?.state]};
 }
 const e=shadeEntity(h,c.entity),pos=shadePct(e?.attributes?.current_position),tilt=m.type==='venetian'?shadePct(e?.attributes?.current_tilt_position):null;
 return {pos,tilt,known:pos!==null&&(m.type!=='venetian'||tilt!==null),st:e?.state||'unavailable'};
};
const shadeFront=(m,c)=>{
 const g=shadeGeometry(m,c),{x,y,W,H}=g,roller=m.type==='roller',ven=m.type==='venetian',tdbu=m.type==='tdbu',rail=m.ikea&&roller?'#a4a6a8':'#deded9',
  fabric=m.eve&&typeof c.color==='string'&&/^#[0-9a-f]{6}$/i.test(c.color)?c.color:m.color|| (ven?'#b6a088':'#c9bfae'),
  trans=m.ikea&&m.filter?'.80':'.98',
  safeW=W.toFixed(3), safeH=H.toFixed(3),sx=x.toFixed(3),sy=y.toFixed(3);
 const folds=Array.from({length:40},(_,i)=>`<path d="M${sx} ${(y+(i+.5)*H/40).toFixed(3)}H${(x+W).toFixed(3)}" stroke="#74726e" stroke-opacity=".28" stroke-width=".65"/><path d="M${sx} ${(y+(i+.7)*H/40).toFixed(3)}H${(x+W).toFixed(3)}" stroke="#fff" stroke-opacity=".42" stroke-width=".6"/>`).join('');
 return `<svg viewBox="0 0 240 295" class="native-shade-art" data-type="${m.type}" data-width="${g.w}" data-height="${g.h}" role="img" aria-label="${esc(m.label)}">
 <defs><linearGradient id="ns-window" x2="0" y2="1"><stop stop-color="#dae8ec"/><stop offset="1" stop-color="#99b2ba"/></linearGradient>
 <linearGradient id="ns-rail" x2="0" y2="1"><stop stop-color="#fbfbfa"/><stop offset=".48" stop-color="${rail}"/><stop offset="1" stop-color="#7c7e7f"/></linearGradient>
 <linearGradient id="ns-fabric" x2="1" y2="0"><stop stop-color="${fabric}"/><stop offset=".48" stop-color="${fabric}"/><stop offset="1" stop-color="${fabric}"/></linearGradient>
 <pattern id="ns-weave" patternUnits="userSpaceOnUse" width="2.5" height="2.5"><path d="M0 0H2.5M0 0V2.5" stroke="#fff" stroke-opacity=".085" stroke-width=".55"/></pattern>
 <linearGradient id="ns-shade" x2="0" y2="1"><stop stop-color="#000" stop-opacity=".13"/><stop offset=".12" stop-color="#000" stop-opacity="0"/><stop offset=".86" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".09"/></linearGradient>
 <clipPath id="ns-aperture"><rect x="${sx}" y="${sy}" width="${safeW}" height="${safeH}"/></clipPath>
 <pattern id="ns-unknown" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#e5e7e9"/><path d="M0 0V8" stroke="#9fa4a9" stroke-opacity=".28" stroke-width="1"/></pattern></defs>
 <!-- Neutral schematic frame, not the user's actual room or sunlight. -->
 <rect x="${x-5}" y="${y-4}" width="${W+10}" height="${H+9}" rx="3" fill="#e7e6e2" stroke="#abaeaf" stroke-width="1"/>
 <rect x="${sx}" y="${sy}" width="${safeW}" height="${safeH}" fill="url(#ns-window)" stroke="#869ba2" stroke-opacity=".42"/>
 <g clip-path="url(#ns-aperture)" class="ns-known" hidden>
 <g class="ns-covering" style="transform-origin:${sx}px ${sy}px">
 ${ven?`<g>${Array.from({length:24},(_,i)=>{let yy=y+i*H/24,hh=H/24;return `<g class="ns-slat" style="transform-origin:${sx}px ${(yy+hh/2).toFixed(3)}px"><rect x="${sx}" y="${yy.toFixed(3)}" width="${safeW}" height="${(hh*.95).toFixed(3)}" rx=".65" fill="${fabric}" stroke="#6f6558" stroke-opacity=".53" stroke-width=".4"/><path d="M${sx} ${(yy+.6).toFixed(3)}H${x+W}" stroke="#fff" stroke-opacity=".5" stroke-width=".55"/></g>`}).join('')}</g><path d="M${x+W*.23} ${sy}V${y+H}M${x+W*.77} ${sy}V${y+H}" stroke="#827c71" stroke-width=".7" opacity=".65"/>`:
 `<rect x="${sx}" y="${sy}" width="${safeW}" height="${safeH}" fill="url(#ns-fabric)" opacity="${trans}"/><rect x="${sx}" y="${sy}" width="${safeW}" height="${safeH}" fill="url(#ns-shade)"/>${roller?`<rect x="${sx}" y="${sy}" width="${safeW}" height="${safeH}" fill="url(#ns-weave)"/>`:folds}`}
 </g>
 </g>
 <g class="ns-unknown"><rect x="${sx}" y="${sy}" width="${safeW}" height="${safeH}" fill="url(#ns-unknown)"/><text x="120" y="${y+H/2}" text-anchor="middle" font-size="18" font-family="system-ui" fill="#65707a">—</text></g>
 <g class="ns-rails" hidden>
 ${tdbu?`<rect class="ns-top-rail" x="${x-1}" y="${y-2}" width="${W+2}" height="4" rx="1.2" fill="url(#ns-rail)" stroke="#999a98" stroke-width=".4"/>`:''}
 <rect class="ns-bottom-rail" x="${x-1}" y="${y-2}" width="${W+2}" height="${roller?3.6:4.8}" rx="1.1" fill="url(#ns-rail)" stroke="#878a8a" stroke-width=".5"/>
 </g>
 <g><rect x="${x-3}" y="${y-10}" width="${W+6}" height="${roller?10:8}" rx="${roller?2:1}" fill="url(#ns-rail)" stroke="#a2a3a4" stroke-width=".7"/>
 ${m.ikea&&roller?`<rect x="${x-4}" y="${y-9}" width="5.5" height="8.5" rx="1.4" fill="#777a7d"/><path d="M${x-2.4} ${y-6.5}h2M${x-2.4} ${y-4}h2" stroke="#d7d7d8" stroke-width=".6"/><path d="M${x+3} ${y-1.8}H${x+W-2}" stroke="#494c4e" stroke-width="1.3"/>`:''}
 ${m.ikea&&!roller?`<path d="M${x+1} ${y-6.2}h3m-3 2.4h3" stroke="#b5b8b8" stroke-width=".8"/>`:''}</g>
 </svg>`;
};
const nativeShadeCSS=`
.native-shade-card .scene{cursor:default;max-width:calc(250px * var(--illus-scale,1))}
.native-shade-card [hidden]{display:none!important}
.native-shade-card .ns-covering,.native-shade-card .ns-slat,.native-shade-card .ns-top-rail,.native-shade-card .ns-bottom-rail{transition:transform .65s ease-in-out}
.native-shade-card .ns-slat{transform:scaleY(var(--ns-slat,1))}
.native-shade-card .badge{white-space:normal;overflow-wrap:anywhere}
.native-shade-card .tile{cursor:default}
.native-shade-card .tile .v{white-space:normal;overflow-wrap:anywhere}
.native-shade-card.noanim .ns-covering,.native-shade-card.noanim .ns-slat,.native-shade-card.noanim .ns-top-rail,.native-shade-card.noanim .ns-bottom-rail{transition:none!important}
.native-shade-card[data-known="false"] .ns-covering,.native-shade-card[data-known="false"] .ns-slat,.native-shade-card[data-known="false"] .ns-top-rail,.native-shade-card[data-known="false"] .ns-bottom-rail{transition:none!important}
@media(prefers-reduced-motion:reduce){.native-shade-card .ns-covering,.native-shade-card .ns-slat,.native-shade-card .ns-top-rail,.native-shade-card .ns-bottom-rail{transition:none!important}}
`;
  const T = {"en":{"sliding_curtain":"Sliding curtains","roller_shutter":"Roller shutter","venetian_blind":"Venetian blind","swing_shutter":"Swing shutters","open":"Open","closed":"Closed","opening":"Opening","closing":"Closing","partial":"Open","unavailable":"Unavailable","btn_open":"Open","btn_stop":"Stop","btn_close":"Close","btn_half":"Half-open","position":"Position","tilt":"Tilt","power":"Motor","since":"Last change","pergola":"Bioclimatic pergola","pg_open":"Open","pg_closed":"Closed","pg_partial":"Open","pg_position":"Louvres","rain":"Rain","wind":"Wind","yes":"Yes","no":"No","btn_light":"LED","roof_window":"Roof window","window":"Window","rw_open":"Open","rw_closed":"Closed","rw_partial":"Open","rw_position":"Opening","rw_tilted":"Tilted","blind":"Blind","blind_down":"Blind down","btn_blind":"Blind","awning":"Retractable awning","double_awning":"Free-standing double awning","aw_open":"Extended","aw_closed":"Retracted","aw_partial":"Extended","aw_opening":"Extending","aw_closing":"Retracting","aw_position":"Extension","aw_btn_open":"Extend","aw_btn_close":"Retract","aw_wind_alert":"Strong wind","lux":"Sunlight","temperature":"Temperature","wm_window":"Window, one leaf","wm_double_window":"Window, two leaves","wm_service_door":"Glazed balcony door","wm_sliding_door":"Sliding patio door","view":"View","v_front":"Front","v_side":"Side","unknown":"Unknown","shade_top_rail":"Top rail","shade_bottom_rail":"Bottom rail"},"cs":{"sliding_curtain":"Posuvné závěsy","roller_shutter":"Venkovní roleta","venetian_blind":"Žaluzie","swing_shutter":"Okenice","open":"Otevřeno","closed":"Zavřeno","opening":"Otevírá se","closing":"Zavírá se","partial":"Otevřeno","unavailable":"Nedostupné","btn_open":"Otevřít","btn_stop":"Stop","btn_close":"Zavřít","btn_half":"Napůl otevřeno","position":"Poloha","tilt":"Náklon","power":"Motor","since":"Poslední změna","pergola":"Bioklimatická pergola","pg_open":"Otevřeno","pg_closed":"Zavřeno","pg_partial":"Otevřeno","pg_position":"Lamely","rain":"Déšť","wind":"Vítr","yes":"Ano","no":"Ne","btn_light":"LED","roof_window":"Střešní okno","window":"Okno","rw_open":"Otevřeno","rw_closed":"Zavřeno","rw_partial":"Otevřeno","rw_position":"Otevření","rw_tilted":"Vyklopeno","blind":"Žaluzie","blind_down":"Žaluzie stažená","btn_blind":"Žaluzie","awning":"Markýza","double_awning":"Samostatně stojící dvojitá markýza","aw_open":"Vysunutá","aw_closed":"Zasunutá","aw_partial":"Vysunutá","aw_opening":"Vysouvá se","aw_closing":"Zasouvá se","aw_position":"Vysunutí","aw_btn_open":"Vysunout","aw_btn_close":"Zasunout","aw_wind_alert":"Silný vítr","lux":"Osvit","temperature":"Teplota","wm_window":"Jednokřídlé okno","wm_double_window":"Dvoukřídlé okno","wm_service_door":"Prosklené balkonové dveře","wm_sliding_door":"Posuvné dveře","view":"Pohled","v_front":"Zepředu","v_side":"Z boku","unknown":"Neznámé","shade_top_rail":"Horní lišta","shade_bottom_rail":"Dolní lišta"},"da":{"sliding_curtain":"Skydegardiner","roller_shutter":"Rulleskodde","venetian_blind":"Persienne","swing_shutter":"Skodder","open":"Åben","closed":"Lukket","opening":"Åbner","closing":"Lukker","partial":"Åben","unavailable":"Utilgængelig","btn_open":"Åbn","btn_stop":"Stop","btn_close":"Luk","btn_half":"Halvåben","position":"Position","tilt":"Vinkling","power":"Motor","since":"Seneste ændring","pergola":"Bioklimatisk pergola","pg_open":"Åben","pg_closed":"Lukket","pg_partial":"Åben","pg_position":"Lameller","rain":"Regn","wind":"Vind","yes":"Ja","no":"Nej","btn_light":"LED","roof_window":"Ovenlysvindue","window":"Vindue","rw_open":"Åben","rw_closed":"Lukket","rw_partial":"Åben","rw_position":"Åbning","rw_tilted":"På klem","blind":"Rullegardin","blind_down":"Rullegardin nede","btn_blind":"Rullegardin","awning":"Markise","double_awning":"Fritstående dobbelt markise","aw_open":"Rullet ud","aw_closed":"Rullet ind","aw_partial":"Rullet ud","aw_opening":"Ruller ud","aw_closing":"Ruller ind","aw_position":"Udrulning","aw_btn_open":"Rul ud","aw_btn_close":"Rul ind","aw_wind_alert":"Kraftig vind","lux":"Sollys","temperature":"Temperatur","wm_window":"Vindue, én ramme","wm_double_window":"Vindue, to rammer","wm_service_door":"Altandør med glas","wm_sliding_door":"Skydedør","view":"Visning","v_front":"Forfra","v_side":"Fra siden","unknown":"Ukendt","shade_top_rail":"Øverste skinne","shade_bottom_rail":"Nederste skinne"},"de":{"sliding_curtain":"Schiebevorhänge","roller_shutter":"Rollladen","venetian_blind":"Jalousie","swing_shutter":"Klappläden","open":"Offen","closed":"Geschlossen","opening":"Öffnet","closing":"Schließt","partial":"Offen","unavailable":"Nicht verfügbar","btn_open":"Öffnen","btn_stop":"Stopp","btn_close":"Schließen","btn_half":"Halb offen","position":"Position","tilt":"Neigung","power":"Motor","since":"Letzte Änderung","pergola":"Bioklimatische Pergola","pg_open":"Offen","pg_closed":"Geschlossen","pg_partial":"Offen","pg_position":"Lamellen","rain":"Regen","wind":"Wind","yes":"Ja","no":"Nein","btn_light":"LED","roof_window":"Dachfenster","window":"Fenster","rw_open":"Offen","rw_closed":"Geschlossen","rw_partial":"Offen","rw_position":"Öffnung","rw_tilted":"Gekippt","blind":"Rollladen","blind_down":"Rollladen unten","btn_blind":"Rollladen","awning":"Markise","double_awning":"Freistehende Doppelmarkise","aw_open":"Ausgefahren","aw_closed":"Eingefahren","aw_partial":"Ausgefahren","aw_opening":"Fährt aus","aw_closing":"Fährt ein","aw_position":"Ausfahrweite","aw_btn_open":"Ausfahren","aw_btn_close":"Einfahren","aw_wind_alert":"Starker Wind","lux":"Sonnenlicht","temperature":"Temperatur","wm_window":"Fenster, einflügelig","wm_double_window":"Fenster, zweiflügelig","wm_service_door":"Balkontür mit Glas","wm_sliding_door":"Schiebetür","view":"Ansicht","v_front":"Vorne","v_side":"Seite","unknown":"Unbekannt","shade_top_rail":"Oberschiene","shade_bottom_rail":"Unterschiene"},"es":{"sliding_curtain":"Cortinas correderas","roller_shutter":"Persiana enrollable","venetian_blind":"Persiana veneciana","swing_shutter":"Contraventanas","open":"Abierta","closed":"Cerrada","opening":"Abriendo","closing":"Cerrando","partial":"Abierta","unavailable":"No disponible","btn_open":"Abrir","btn_stop":"Parar","btn_close":"Cerrar","btn_half":"Media altura","position":"Posición","tilt":"Inclinación","power":"Motor","since":"Último cambio","pergola":"Pérgola bioclimática","pg_open":"Abierta","pg_closed":"Cerrada","pg_partial":"Abierta","pg_position":"Lamas","rain":"Lluvia","wind":"Viento","yes":"Sí","no":"No","btn_light":"LED","roof_window":"Ventana de tejado","window":"Ventana","rw_open":"Abierta","rw_closed":"Cerrada","rw_partial":"Abierta","rw_position":"Apertura","rw_tilted":"Abatida","blind":"Estor","blind_down":"Estor bajado","btn_blind":"Estor","awning":"Toldo retráctil","double_awning":"Toldo doble independiente","aw_open":"Extendido","aw_closed":"Recogido","aw_partial":"Extendido","aw_opening":"Extendiendo","aw_closing":"Recogiendo","aw_position":"Extensión","aw_btn_open":"Extender","aw_btn_close":"Recoger","aw_wind_alert":"Viento fuerte","lux":"Luz solar","temperature":"Temperatura","wm_window":"Ventana de una hoja","wm_double_window":"Ventana de dos hojas","wm_service_door":"Puerta de balcón acristalada","wm_sliding_door":"Puerta corredera","view":"Vista","v_front":"Frente","v_side":"Lateral","unknown":"Desconocido","shade_top_rail":"Riel superior","shade_bottom_rail":"Riel inferior"},"fr":{"sliding_curtain":"Rideaux coulissants","roller_shutter":"Volet roulant","venetian_blind":"Store vénitien","swing_shutter":"Volets battants","open":"Ouvert","closed":"Fermé","opening":"Ouverture","closing":"Fermeture","partial":"Ouvert à","unavailable":"Indisponible","btn_open":"Ouvrir","btn_stop":"Stop","btn_close":"Fermer","btn_half":"Mi-ouvert","position":"Position","tilt":"Inclinaison","power":"Moteur","since":"Depuis","pergola":"Pergola bioclimatique","pg_open":"Ouverte","pg_closed":"Fermée","pg_partial":"Ouverte à","pg_position":"Lames","rain":"Pluie","wind":"Vent","yes":"Oui","no":"Non","btn_light":"LED","roof_window":"Fenêtre de toit","window":"Fenêtre","rw_open":"Ouverte","rw_closed":"Fermée","rw_partial":"Ouverte à","rw_position":"Ouverture","rw_tilted":"Basculée","blind":"Volet","blind_down":"Volet baissé","btn_blind":"Volet","awning":"Store banne","double_awning":"Store double sur pied","aw_open":"Déployé","aw_closed":"Rentré","aw_partial":"Déployé","aw_opening":"Déploiement","aw_closing":"Rentrée","aw_position":"Déploiement","aw_btn_open":"Déployer","aw_btn_close":"Rentrer","aw_wind_alert":"Vent fort","lux":"Ensoleillement","temperature":"Température","wm_window":"Fenêtre à un vantail","wm_double_window":"Fenêtre à deux vantaux","wm_service_door":"Porte-fenêtre","wm_sliding_door":"Baie coulissante","view":"Vue","v_front":"Face","v_side":"Côté","unknown":"Inconnu","shade_top_rail":"Barre supérieure","shade_bottom_rail":"Barre inférieure"},"hu":{"sliding_curtain":"Elhúzható függönyök","roller_shutter":"Redőny","venetian_blind":"Reluxa","swing_shutter":"Nyíló zsalugáter","open":"Nyitva","closed":"Zárva","opening":"Nyitás","closing":"Zárás","partial":"Nyitva","unavailable":"Nem elérhető","btn_open":"Nyitás","btn_stop":"Stop","btn_close":"Zárás","btn_half":"Félig nyitva","position":"Pozíció","tilt":"Döntés","power":"Motor","since":"Utolsó változás","pergola":"Bioklimatikus pergola","pg_open":"Nyitva","pg_closed":"Zárva","pg_partial":"Nyitva","pg_position":"Lamellák","rain":"Eső","wind":"Szél","yes":"Igen","no":"Nem","btn_light":"LED","roof_window":"Tetőtéri ablak","window":"Ablak","rw_open":"Nyitva","rw_closed":"Zárva","rw_partial":"Nyitva","rw_position":"Nyitás","rw_tilted":"Bukóra nyitva","blind":"Reluxa","blind_down":"Reluxa le","btn_blind":"Reluxa","awning":"Kihúzható napellenző","double_awning":"Szabadon álló dupla napellenző","aw_open":"Kihúzva","aw_closed":"Behúzva","aw_partial":"Kihúzva","aw_opening":"Kihúzás","aw_closing":"Behútás","aw_position":"Kihúzás","aw_btn_open":"Kihúzás","aw_btn_close":"Behútás","aw_wind_alert":"Erős szél","lux":"Napfény","temperature":"Hőmérséklet","wm_window":"Egyszárnyú ablak","wm_double_window":"Kétszárnyú ablak","wm_service_door":"Üvegezett erkélyajtó","wm_sliding_door":"Tolóajtó","view":"Nézet","v_front":"Elölről","v_side":"Oldalról","unknown":"Ismeretlen","shade_top_rail":"Felső sín","shade_bottom_rail":"Alsó sín"},"it":{"sliding_curtain":"Tende scorrevoli","roller_shutter":"Tapparella","venetian_blind":"Veneziana","swing_shutter":"Persiane a battente","open":"Aperta","closed":"Chiusa","opening":"In apertura","closing":"In chiusura","partial":"Aperta al","unavailable":"Non disponibile","btn_open":"Apri","btn_stop":"Stop","btn_close":"Chiudi","btn_half":"Mezza apertura","position":"Posizione","tilt":"Inclinazione","power":"Motore","since":"Da","pergola":"Pergola bioclimatica","pg_open":"Aperta","pg_closed":"Chiusa","pg_partial":"Aperta al","pg_position":"Lamelle","rain":"Pioggia","wind":"Vento","yes":"Sì","no":"No","btn_light":"LED","roof_window":"Finestra da tetto","window":"Finestra","rw_open":"Aperta","rw_closed":"Chiusa","rw_partial":"Aperta al","rw_position":"Apertura","rw_tilted":"A ribalta","blind":"Tenda","blind_down":"Tenda abbassata","btn_blind":"Tenda","awning":"Tenda da sole","double_awning":"Doppia tenda da sole autoportante","aw_open":"Aperta","aw_closed":"Chiusa","aw_partial":"Aperta","aw_opening":"In apertura","aw_closing":"In chiusura","aw_position":"Estensione","aw_btn_open":"Apri","aw_btn_close":"Chiudi","aw_wind_alert":"Vento forte","lux":"Luminosità","temperature":"Temperatura","wm_window":"Finestra a un’anta","wm_double_window":"Finestra a due ante","wm_service_door":"Portafinestra","wm_sliding_door":"Porta scorrevole","view":"Vista","v_front":"Fronte","v_side":"Lato","unknown":"Sconosciuto","shade_top_rail":"Barra superiore","shade_bottom_rail":"Barra inferiore"},"nb":{"sliding_curtain":"Skyvegardiner","roller_shutter":"Rullegardin","venetian_blind":"Persienne","swing_shutter":"Vinduslemmer","open":"Åpen","closed":"Lukket","opening":"Åpner","closing":"Lukker","partial":"Åpen","unavailable":"Utilgjengelig","btn_open":"Åpne","btn_stop":"Stopp","btn_close":"Lukk","btn_half":"Halvåpen","position":"Posisjon","tilt":"Vinkel","power":"Motor","since":"Sist endret","pergola":"Bioklimatisk pergola","pg_open":"Åpen","pg_closed":"Lukket","pg_partial":"Åpen","pg_position":"Lameller","rain":"Regn","wind":"Vind","yes":"Ja","no":"Nei","btn_light":"LED","roof_window":"Takvindu","window":"Vindu","rw_open":"Åpent","rw_closed":"Lukket","rw_partial":"Åpent","rw_position":"Åpning","rw_tilted":"På klem","blind":"Rullegardin","blind_down":"Rullegardin nede","btn_blind":"Rullegardin","awning":"Markise","double_awning":"Frittstående dobbel markise","aw_open":"Utfelt","aw_closed":"Inntrukket","aw_partial":"Utfelt","aw_opening":"Trekker ut","aw_closing":"Trekker inn","aw_position":"Utfelling","aw_btn_open":"Trekk ut","aw_btn_close":"Trekk inn","aw_wind_alert":"Sterk vind","lux":"Sollys","temperature":"Temperatur","wm_window":"Vindu, én ramme","wm_double_window":"Vindu, to rammer","wm_service_door":"Balkongdør med glass","wm_sliding_door":"Skyvedør","view":"Visning","v_front":"Forfra","v_side":"Fra siden","unknown":"Ukjent","shade_top_rail":"Øvre skinne","shade_bottom_rail":"Nedre skinne"},"nl":{"sliding_curtain":"Schuifgordijnen","roller_shutter":"Rolluik","venetian_blind":"Jaloezie","swing_shutter":"Luiken","open":"Open","closed":"Gesloten","opening":"Gaat open","closing":"Sluit","partial":"Open","unavailable":"Niet beschikbaar","btn_open":"Openen","btn_stop":"Stop","btn_close":"Sluiten","btn_half":"Half open","position":"Positie","tilt":"Kanteling","power":"Motor","since":"Laatste wijziging","pergola":"Bioklimatische pergola","pg_open":"Open","pg_closed":"Gesloten","pg_partial":"Open","pg_position":"Lamellen","rain":"Regen","wind":"Wind","yes":"Ja","no":"Nee","btn_light":"LED","roof_window":"Dakraam","window":"Raam","rw_open":"Open","rw_closed":"Gesloten","rw_partial":"Open","rw_position":"Opening","rw_tilted":"Gekanteld","blind":"Rolluik","blind_down":"Rolluik dicht","btn_blind":"Rolluik","awning":"Zonnescherm","double_awning":"Vrijstaand dubbel zonnescherm","aw_open":"Uitgerold","aw_closed":"Ingerold","aw_partial":"Uitgerold","aw_opening":"Rolt uit","aw_closing":"Rolt in","aw_position":"Uitrolling","aw_btn_open":"Uitrollen","aw_btn_close":"Inrollen","aw_wind_alert":"Harde wind","lux":"Zonlicht","temperature":"Temperatuur","wm_window":"Raam, één vleugel","wm_double_window":"Raam, twee vleugels","wm_service_door":"Balkondeur met glas","wm_sliding_door":"Schuifpui","view":"Aanzicht","v_front":"Voorkant","v_side":"Zijkant","unknown":"Onbekend","shade_top_rail":"Bovenrail","shade_bottom_rail":"Onderrail"},"pl":{"sliding_curtain":"Zasłony przesuwne","roller_shutter":"Roleta zewnętrzna","venetian_blind":"Żaluzja","swing_shutter":"Okiennice skrzydłowe","open":"Otwarta","closed":"Zamknięta","opening":"Otwieranie","closing":"Zamykanie","partial":"Otwarta","unavailable":"Niedostępny","btn_open":"Otwarta","btn_stop":"Stop","btn_close":"Zamknij","btn_half":"Półotwarte","position":"Pozycja","tilt":"Pochylenie","power":"Silnik","since":"Ostatnia zmiana","pergola":"Pergola bioklimatyczna","pg_open":"Otwarta","pg_closed":"Zamknięta","pg_partial":"Otwarta","pg_position":"Lamele","rain":"Deszcz","wind":"Wiatr","yes":"Tak","no":"Nie","btn_light":"LED","roof_window":"Okno dachowe","window":"Okno","rw_open":"Otwarta","rw_closed":"Zamknięta","rw_partial":"Otwarta","rw_position":"Otwieranie","rw_tilted":"Uchylona","blind":"Roleta","blind_down":"Roleta opuszczona","btn_blind":"Roleta","awning":"Markiza","double_awning":"Wolnostojąca markiza podwójna","aw_open":"Rozwinięta","aw_closed":"Zwinięta","aw_partial":"Rozwinięta","aw_opening":"Rozwija się","aw_closing":"Zwija się","aw_position":"Rozwinięcie","aw_btn_open":"Rozwiń","aw_btn_close":"Zwiń","aw_wind_alert":"Silny wiatr","lux":"Nasłonecznienie","temperature":"Temperatura","wm_window":"Okno jednoskrzydłowe","wm_double_window":"Okno dwuskrzydłowe","wm_service_door":"Przeszklone drzwi balkonowe","wm_sliding_door":"Drzwi przesuwne","view":"Widok","v_front":"Przód","v_side":"Bok","unknown":"Nieznany","shade_top_rail":"Górna listwa","shade_bottom_rail":"Dolna listwa"},"pt-BR":{"sliding_curtain":"Cortinas deslizantes","roller_shutter":"Persiana de enrolar","venetian_blind":"Persiana veneziana","swing_shutter":"Persianas de abrir","open":"Aberta","closed":"Fechada","opening":"Abrindo","closing":"Fechando","partial":"Aberta","unavailable":"Indisponível","btn_open":"Abrir","btn_stop":"Parar","btn_close":"Fechar","btn_half":"Meio aberto","position":"Posição","tilt":"Inclinação","power":"Motor","since":"Última alteração","pergola":"Pérgula bioclimática","pg_open":"Aberta","pg_closed":"Fechada","pg_partial":"Aberta","pg_position":"Lâminas","rain":"Chuva","wind":"Vento","yes":"Sim","no":"Não","btn_light":"LED","roof_window":"Janela de telhado","window":"Janela","rw_open":"Aberta","rw_closed":"Fechada","rw_partial":"Aberta","rw_position":"Abertura","rw_tilted":"Basculada","blind":"Persiana","blind_down":"Persiana abaixada","btn_blind":"Persiana","awning":"Toldo retrátil","double_awning":"Toldo duplo autoportante","aw_open":"Estendido","aw_closed":"Retraído","aw_partial":"Estendido","aw_opening":"Estendendo","aw_closing":"Recolhendo","aw_position":"Extensão","aw_btn_open":"Estender","aw_btn_close":"Recolher","aw_wind_alert":"Vento forte","lux":"Luz solar","temperature":"Temperatura","wm_window":"Janela de uma folha","wm_double_window":"Janela de duas folhas","wm_service_door":"Porta de vidro da varanda","wm_sliding_door":"Porta de correr","view":"Vista","v_front":"Frente","v_side":"Lateral","unknown":"Desconhecido","shade_top_rail":"Trilho superior","shade_bottom_rail":"Trilho inferior"},"pt-PT":{"sliding_curtain":"Cortinas deslizantes","roller_shutter":"Estore de enrolar","venetian_blind":"Persiana veneziana","swing_shutter":"Portadas","open":"Aberto","closed":"Fechado","opening":"A abrir","closing":"A fechar","partial":"Aberto","unavailable":"Indisponível","btn_open":"Abrir","btn_stop":"Parar","btn_close":"Fechar","btn_half":"Meio aberto","position":"Posição","tilt":"Inclinação","power":"Motor","since":"Última alteração","pergola":"Pérgula bioclimática","pg_open":"Aberta","pg_closed":"Fechada","pg_partial":"Aberta","pg_position":"Lâminas","rain":"Chuva","wind":"Vento","yes":"Sim","no":"Não","btn_light":"LED","roof_window":"Janela de telhado","window":"Janela","rw_open":"Aberta","rw_closed":"Fechada","rw_partial":"Aberta","rw_position":"Abertura","rw_tilted":"Basculada","blind":"Estore","blind_down":"Estore descido","btn_blind":"Estore","awning":"Toldo retrátil","double_awning":"Toldo duplo autoportante","aw_open":"Estendido","aw_closed":"Recolhido","aw_partial":"Estendido","aw_opening":"A estender","aw_closing":"A recolher","aw_position":"Extensão","aw_btn_open":"Estender","aw_btn_close":"Recolher","aw_wind_alert":"Vento forte","lux":"Luz solar","temperature":"Temperatura","wm_window":"Janela de uma folha","wm_double_window":"Janela de duas folhas","wm_service_door":"Porta envidraçada da varanda","wm_sliding_door":"Porta de correr","view":"Vista","v_front":"Frente","v_side":"Lado","unknown":"Desconhecido","shade_top_rail":"Calha superior","shade_bottom_rail":"Calha inferior"},"ro":{"sliding_curtain":"Perdele glisante","roller_shutter":"Rulou exterior","venetian_blind":"Jaluzea","swing_shutter":"Obloane","open":"Deschis","closed":"Închis","opening":"Se deschide","closing":"Se închide","partial":"Deschis","unavailable":"Indisponibil","btn_open":"Deschide","btn_stop":"Stop","btn_close":"Închide","btn_half":"Pe jumătate","position":"Poziție","tilt":"Înclinare","power":"Motor","since":"Ultima schimbare","pergola":"Pergolă bioclimatică","pg_open":"Deschisă","pg_closed":"Închisă","pg_partial":"Deschisă","pg_position":"Lamele","rain":"Ploaie","wind":"Vânt","yes":"Da","no":"Nu","btn_light":"LED","roof_window":"Fereastră de mansardă","window":"Fereastră","rw_open":"Deschisă","rw_closed":"Închisă","rw_partial":"Deschisă","rw_position":"Deschidere","rw_tilted":"Rabatată","blind":"Rulou","blind_down":"Rulou coborât","btn_blind":"Rulou","awning":"Copertină retractabilă","double_awning":"Copertină dublă independentă","aw_open":"Desfăcută","aw_closed":"Strânsă","aw_partial":"Desfăcută","aw_opening":"Se desface","aw_closing":"Se strânge","aw_position":"Desfacere","aw_btn_open":"Desface","aw_btn_close":"Strânge","aw_wind_alert":"Vânt puternic","lux":"Luminozitate","temperature":"Temperatură","wm_window":"Fereastră cu un canat","wm_double_window":"Fereastră cu două canate","wm_service_door":"Ușă de balcon vitrată","wm_sliding_door":"Ușă glisantă","view":"Vedere","v_front":"Față","v_side":"Lateral","unknown":"Necunoscut","shade_top_rail":"Șină superioară","shade_bottom_rail":"Șină inferioară"},"ru":{"sliding_curtain":"Раздвижные шторы","roller_shutter":"Рольставни","venetian_blind":"Жалюзи","swing_shutter":"Распашные ставни","open":"Открыто","closed":"Закрыто","opening":"Открывание","closing":"Закрывание","partial":"Открыто","unavailable":"Недоступно","btn_open":"Открыть","btn_stop":"Стоп","btn_close":"Закрыть","btn_half":"Приоткрыть","position":"Позиция","tilt":"Наклон","power":"Мотор","since":"Последнее изменение","pergola":"Биоклиматическая пергола","pg_open":"Открыта","pg_closed":"Закрыта","pg_partial":"Открыта на","pg_position":"Ламели","rain":"Дождь","wind":"Ветер","yes":"Да","no":"Нет","btn_light":"LED","roof_window":"Мансардное окно","window":"Окно","rw_open":"Открыто","rw_closed":"Закрыто","rw_partial":"Открыто на","rw_position":"Открытие","rw_tilted":"Откинуто","blind":"Рольставня","blind_down":"Рольставня опущена","btn_blind":"Ставня","awning":"Маркиза","double_awning":"Отдельно стоящая двойная маркиза","aw_open":"Раскрыта","aw_closed":"Убрана","aw_partial":"Раскрыта","aw_opening":"Раскрывается","aw_closing":"Убирается","aw_position":"Вылет","aw_btn_open":"Раскрыть","aw_btn_close":"Убрать","aw_wind_alert":"Сильный ветер","lux":"Освещённость","temperature":"Температура","wm_window":"Одностворчатое окно","wm_double_window":"Двустворчатое окно","wm_service_door":"Остеклённая балконная дверь","wm_sliding_door":"Раздвижная дверь","view":"Вид","v_front":"Спереди","v_side":"Сбоку","unknown":"Неизвестно","shade_top_rail":"Верхняя планка","shade_bottom_rail":"Нижняя планка"},"sr":{"sliding_curtain":"Клизне завесе","roller_shutter":"Ролетна","venetian_blind":"Венецијанер","swing_shutter":"Крилни капци","open":"Отворено","closed":"Затворено","opening":"Отвара се","closing":"Затвара се","partial":"Отворено","unavailable":"Недоступно","btn_open":"Отвори","btn_stop":"Заустави","btn_close":"Затвори","btn_half":"Полуотворено","position":"Положај","tilt":"Нагиб","power":"Мотор","since":"Последња промена","pergola":"Биоклиматска пергола","pg_open":"Отворено","pg_closed":"Затворено","pg_partial":"Отворено","pg_position":"Ламеле","rain":"Киша","wind":"Ветар","yes":"Да","no":"Не","btn_light":"LED","roof_window":"Кровни прозор","window":"Прозор","rw_open":"Отворено","rw_closed":"Затворено","rw_partial":"Отворено","rw_position":"Отвореност","rw_tilted":"На кип","blind":"Завеса","blind_down":"Завеса спуштена","btn_blind":"Завеса","awning":"Тенда на увлачење","double_awning":"Самостојећа двострука тенда","aw_open":"Извучено","aw_closed":"Увучено","aw_partial":"Извучено","aw_opening":"Извлачи се","aw_closing":"Увлачи се","aw_position":"Извученост","aw_btn_open":"Извуци","aw_btn_close":"Увуци","aw_wind_alert":"Јак ветар","lux":"Сунчева светлост","temperature":"Температура","wm_window":"Једнокрилни прозор","wm_double_window":"Двокрилни прозор","wm_service_door":"Застакљена балконска врата","wm_sliding_door":"Клизна врата","view":"Поглед","v_front":"Спреда","v_side":"Са стране","unknown":"Непознато","shade_top_rail":"Горња шина","shade_bottom_rail":"Доња шина"},"sr-Latn":{"sliding_curtain":"Klizne zavese","roller_shutter":"Roletna","venetian_blind":"Venecijaner","swing_shutter":"Krilni kapci","open":"Otvoreno","closed":"Zatvoreno","opening":"Otvara se","closing":"Zatvara se","partial":"Otvoreno","unavailable":"Nedostupno","btn_open":"Otvori","btn_stop":"Zaustavi","btn_close":"Zatvori","btn_half":"Poluotvoreno","position":"Položaj","tilt":"Nagib","power":"Motor","since":"Poslednja promena","pergola":"Bioklimatska pergola","pg_open":"Otvoreno","pg_closed":"Zatvoreno","pg_partial":"Otvoreno","pg_position":"Lamele","rain":"Kiša","wind":"Vetar","yes":"Da","no":"Ne","btn_light":"LED","roof_window":"Krovni prozor","window":"Prozor","rw_open":"Otvoreno","rw_closed":"Zatvoreno","rw_partial":"Otvoreno","rw_position":"Otvorenost","rw_tilted":"Na kip","blind":"Zavesa","blind_down":"Zavesa spuštena","btn_blind":"Zavesa","awning":"Tenda na uvlačenje","double_awning":"Samostojeća dvostruka tenda","aw_open":"Izvučeno","aw_closed":"Uvučeno","aw_partial":"Izvučeno","aw_opening":"Izvlači se","aw_closing":"Uvlači se","aw_position":"Izvučenost","aw_btn_open":"Izvuci","aw_btn_close":"Uvuci","aw_wind_alert":"Jak vetar","lux":"Sunčeva svetlost","temperature":"Temperatura","wm_window":"Jednokrilni prozor","wm_double_window":"Dvokrilni prozor","wm_service_door":"Zastakljena balkonska vrata","wm_sliding_door":"Klizna vrata","view":"Pogled","v_front":"Spreda","v_side":"Sa strane","unknown":"Nepoznato","shade_top_rail":"Gornja šina","shade_bottom_rail":"Donja šina"},"sv":{"sliding_curtain":"Skjutgardiner","roller_shutter":"Rullgardin","venetian_blind":"Persienn","swing_shutter":"Svängluckor","open":"Öppen","closed":"Stängd","opening":"Öppnar","closing":"Stänger","partial":"Öppen","unavailable":"Otillgänglig","btn_open":"Öppna","btn_stop":"Stopp","btn_close":"Stäng","btn_half":"Halvöppen","position":"Position","tilt":"Lutning","power":"Motor","since":"Senaste ändring","pergola":"Bioklimatisk pergola","pg_open":"Öppen","pg_closed":"Stängd","pg_partial":"Öppen","pg_position":"Lameller","rain":"Regn","wind":"Vind","yes":"Ja","no":"Nej","btn_light":"LED","roof_window":"Takfönster","window":"Fönster","rw_open":"Öppen","rw_closed":"Stängd","rw_partial":"Öppen","rw_position":"Öppnar","rw_tilted":"På glänt","blind":"Rullgardin","blind_down":"Rullgardin nedfälld","btn_blind":"Rullgardin","awning":"Utdragbar markis","double_awning":"Fristående dubbelmarkis","aw_open":"Utfälld","aw_closed":"Indragen","aw_partial":"Utfälld","aw_opening":"Fälls ut","aw_closing":"Dras in","aw_position":"Utfällning","aw_btn_open":"Fäll ut","aw_btn_close":"Dra in","aw_wind_alert":"Kraftig vind","lux":"Solljus","temperature":"Temperatur","wm_window":"Fönster, en båge","wm_double_window":"Fönster, två bågar","wm_service_door":"Balkongdörr med glas","wm_sliding_door":"Skjutdörr","view":"Vy","v_front":"Framifrån","v_side":"Från sidan","unknown":"Okänd","shade_top_rail":"Övre skena","shade_bottom_rail":"Nedre skena"},"tr":{"sliding_curtain":"Sürgülü perdeler","roller_shutter":"Panjur","venetian_blind":"Jaluzi","swing_shutter":"Kanatlı panjur","open":"Açık","closed":"Kapalı","opening":"Açılıyor","closing":"Kapanıyor","partial":"Açık","unavailable":"Kullanılamıyor","btn_open":"Aç","btn_stop":"Durdur","btn_close":"Kapat","btn_half":"Yarı açık","position":"Konum","tilt":"Eğim","power":"Motor","since":"Son değişiklik","pergola":"Biyoklimatik pergola","pg_open":"Açık","pg_closed":"Kapalı","pg_partial":"Açık","pg_position":"Lameller","rain":"Yağmur","wind":"Rüzgar","yes":"Evet","no":"Hayır","btn_light":"LED","roof_window":"Çatı penceresi","window":"Pencere","rw_open":"Açık","rw_closed":"Kapalı","rw_partial":"Açık","rw_position":"Açıklık","rw_tilted":"Vasistas","blind":"Perde","blind_down":"Perde inik","btn_blind":"Perde","awning":"Tente","double_awning":"Çift açılır tente","aw_open":"Açık","aw_closed":"Kapalı","aw_partial":"Açık","aw_opening":"Açılıyor","aw_closing":"Kapanıyor","aw_position":"Açıklık","aw_btn_open":"Aç","aw_btn_close":"Kapat","aw_wind_alert":"Kuvvetli rüzgar","lux":"Güneş ışığı","temperature":"Sıcaklık","wm_window":"Tek kanatlı pencere","wm_double_window":"Çift kanatlı pencere","wm_service_door":"Camlı balkon kapısı","wm_sliding_door":"Sürgülü kapı","view":"Görünüm","v_front":"Önden","v_side":"Yandan","unknown":"Bilinmiyor","shade_top_rail":"Üst ray","shade_bottom_rail":"Alt ray"},"uk":{"sliding_curtain":"Розсувні штори","roller_shutter":"Рольставні","venetian_blind":"Жалюзі","swing_shutter":"Віконниці","open":"Відчинено","closed":"Зачинено","opening":"Відчиняється","closing":"Зачиняється","partial":"Відчинено","unavailable":"Недоступно","btn_open":"Відчинити","btn_stop":"Стоп","btn_close":"Зачинити","btn_half":"Напіввідкрито","position":"Положення","tilt":"Нахил","power":"Двигун","since":"Остання зміна","pergola":"Біокліматична пергола","pg_open":"Відчинено","pg_closed":"Зачинено","pg_partial":"Відчинено","pg_position":"Ламелі","rain":"Дощ","wind":"Вітер","yes":"Так","no":"Ні","btn_light":"LED","roof_window":"Мансардне вікно","window":"Вікно","rw_open":"Відчинено","rw_closed":"Зачинено","rw_partial":"Відчинено","rw_position":"Відкриття","rw_tilted":"Відкинуто","blind":"Штора","blind_down":"Штора опущена","btn_blind":"Штора","awning":"Висувна маркіза","double_awning":"Подвійна вільностояча маркіза","aw_open":"Висунуто","aw_closed":"Складено","aw_partial":"Висунуто","aw_opening":"Висувається","aw_closing":"Складається","aw_position":"Висування","aw_btn_open":"Висунути","aw_btn_close":"Скласти","aw_wind_alert":"Сильний вітер","lux":"Сонячне світло","temperature":"Температура","wm_window":"Одностулкове вікно","wm_double_window":"Двостулкове вікно","wm_service_door":"Засклені балконні двері","wm_sliding_door":"Розсувні двері","view":"Вигляд","v_front":"Спереду","v_side":"Збоку","unknown":"Невідомо","shade_top_rail":"Верхня планка","shade_bottom_rail":"Нижня планка"}};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); // texte → HTML sûr

  const CSS = `
ha-card.shelly-compact,ha-card.wave-cover-compact,ha-card.shelly-lock-compact{display:grid;grid-template-columns:minmax(0,43%) minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);gap:3px;padding:6px}ha-card.shelly-compact>.head,ha-card.wave-cover-compact>.head,ha-card.shelly-lock-compact>.head{grid-column:1/-1;grid-row:1;min-width:0}ha-card.shelly-compact>.scene,ha-card.wave-cover-compact>.scene,ha-card.shelly-compact>svg,ha-card.shelly-lock-compact>svg{grid-column:1;grid-row:2;min-height:0;height:100%;max-height:100%;width:100%;margin:0;align-self:center}ha-card.shelly-compact>.scene>svg,ha-card.wave-cover-compact>.scene>svg{width:100%;height:100%;max-height:100%}.shelly-layout-controls{display:contents}ha-card.shelly-compact>.shelly-layout-controls,ha-card.wave-cover-compact>.shelly-layout-controls,ha-card.shelly-lock-compact>.shelly-layout-controls{grid-row:2;grid-column:2;display:flex;flex-direction:column;gap:2px;min-height:0;min-width:0;overflow:auto;scrollbar-width:thin}ha-card.shelly-compact>.shelly-layout-controls>*,ha-card.wave-cover-compact>.shelly-layout-controls>*,ha-card.shelly-lock-compact>.shelly-layout-controls>*{flex:none;min-width:0;margin:0}ha-card.shelly-compact .shelly-layout-controls .ctl:not(.hide),ha-card.wave-cover-compact .shelly-layout-controls .ctl:not(.hide),ha-card.shelly-lock-compact .shelly-layout-controls .ctl:not(.hide){display:flex;flex-wrap:wrap;gap:2px}ha-card.shelly-compact .shelly-layout-controls .ctl button,ha-card.wave-cover-compact .shelly-layout-controls .ctl button,ha-card.shelly-lock-compact .shelly-layout-controls .ctl button{padding:3px 2px;min-width:0;font-size:10px;flex:1 1 43%}ha-card.shelly-compact .shelly-layout-controls .tile,ha-card.wave-cover-compact .shelly-layout-controls .tile,ha-card.shelly-lock-compact .shelly-layout-controls .tile{padding:2px 3px}
.shelly-layout-controls #shctl{order:-2}.shelly-layout-controls #shpos{order:-1}

:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--sh-move:var(--appliance-heat-color,#ff8a3d);--sh-ok:var(--appliance-ok-color,#43a047);
  --sh-cold:var(--appliance-cold-color,#2b9af9);--sc:#d5dbe1;--p:0;--t:100;--sh-d:1.2s}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.open .badge{background:color-mix(in srgb,var(--sh-ok) 22%,transparent);color:var(--sh-ok)}
.partial .badge,.tilted .badge{background:color-mix(in srgb,var(--sh-cold) 22%,transparent);color:var(--sh-cold)}
.opening .badge,.closing .badge{background:color-mix(in srgb,var(--sh-move) 22%,transparent);color:var(--sh-move)}
.scene{position:relative;max-width:calc(250px * var(--illus-scale,1));margin:4px auto 0;cursor:pointer}
.scene>svg{display:block;width:100%;height:auto}
.scene.somfy-view{max-width:calc(328px * var(--illus-scale,1))}

/* Named compact controller views stack at narrow auto-height widths; keep legacy layouts unchanged. */
:host{container-type:inline-size}
@container(max-width:220px){
ha-card.native-cover-device.shelly-compact,ha-card.native-cover-device.wave-cover-compact{display:flex;flex-direction:column;align-items:stretch;align-content:normal;height:auto;gap:4px}
ha-card.native-cover-device.shelly-compact>.scene,ha-card.native-cover-device.wave-cover-compact>.scene{grid-area:auto;flex:none;align-self:center;width:100%;height:auto;max-height:none;min-height:0;margin:2px auto 0}
ha-card.native-cover-device.shelly-compact>.scene>svg,ha-card.native-cover-device.wave-cover-compact>.scene>svg{width:100%;height:auto;max-height:none;min-height:0}
ha-card.native-cover-device.shelly-compact>.shelly-layout-controls,ha-card.native-cover-device.wave-cover-compact>.shelly-layout-controls{grid-area:auto;flex:none;min-width:0;min-height:0;height:auto;overflow:visible}
ha-card.native-cover-device.shelly-compact .tiles,ha-card.native-cover-device.wave-cover-compact .tiles{grid-template-columns:repeat(2,minmax(0,1fr))}
/* Narrow OEM DIN cover controller remains fully legible without distorting its aspect ratio. */
ha-card[data-native-model="shelly_pro_2pm_cover"].native-cover-device.shelly-compact .shelly-cover{transform-box:view-box;transform-origin:0 0;transform:translate(219px,3px) scale(1.4)}
}
.native-cover-device.noanim .scene *, .native-cover-device.native-cover-reset .scene *{transition:none!important;animation:none!important}
.native-cover-device.native-cover-unknown-art .scene svg>:not(defs):not(.shelly-cover):not(.wave-cover-front),.native-cover-device.native-cover-unknown-art .scene svg>:not(defs):not(.shelly-cover):not(.wave-cover-front) *{transition:none!important;animation:none!important}
@media(prefers-reduced-motion:reduce){.native-cover-device .scene *{transition:none!important;animation:none!important}}
.shelly-compact{padding:6px 7px}
.shelly-compact .title{font-size:12px}.shelly-compact .scene.somfy-view{max-width:calc(210px * var(--illus-scale,1));margin-top:2px}
.shelly-compact .ctl{gap:3px;margin-top:3px}.shelly-compact .ctl button{padding:3px 2px;font-size:11px}
.shelly-compact .tiles{gap:3px;margin-top:3px}.shelly-compact .tile{padding:3px 4px}
.shelly-compact .rng{margin-top:4px}.shelly-cover{pointer-events:none}
.opening .sh-up,.closing .sh-down{stroke:var(--sh-move);stroke-width:2.3}
.scene.pg{max-width:calc(360px * var(--illus-scale,1))}
.scene.pg>svg{border-radius:10px}
.ctl{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:6px}
.ctl.hide,.ctl button.hide{display:none}
.ctl button{flex:1 1 64px;max-width:110px;display:flex;align-items:center;justify-content:center;gap:4px;border:0;border-radius:10px;padding:6px 4px;cursor:pointer;
  background:var(--secondary-background-color);color:var(--primary-text-color);font:500 12px/16px var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
.ctl button ha-icon{--mdc-icon-size:16px}
.ctl button:hover{filter:brightness(1.12)}
.ctl button:disabled{opacity:.4;cursor:default;filter:none}
.rng{display:flex;align-items:center;gap:8px;margin:8px 2px 0;font-size:10px;color:var(--secondary-text-color)}
.rng.hide{display:none}
.rng span{min-width:56px;flex:none}
.rng input{flex:1;min-width:0;width:100%;accent-color:var(--sh-cold);margin:0;cursor:pointer}
.rng.tl input{accent-color:#c9a96b}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(68px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}

/* ---- commun : jour / nuit, voyant, flèche de mouvement ---- */
.day,.night{transition:opacity .8s}
.night{opacity:0}
.isnight .night{opacity:1}.isnight .day{opacity:0}
.led{fill:var(--sh-ok)}
.closed .led{fill:#db4437}
.opening .led,.closing .led{fill:var(--sh-move);animation:shblink .5s steps(2) infinite}
@keyframes shblink{50%{opacity:.25}}
.arrow{opacity:0;transition:opacity .3s}
.opening .arrow,.closing .arrow{opacity:1}
.arrow .dn{display:none}.closing .arrow .dn{display:inline}.closing .arrow .up{display:none}
.opening .arrow circle,.closing .arrow circle{animation:shpulse 1s ease-in-out infinite}
@keyframes shpulse{50%{opacity:.75}}
.beam{opacity:calc(var(--p) * .0022);transition:opacity var(--sh-d)}
.isnight .beam{opacity:0}
.unavailable .scene{filter:grayscale(.7) opacity(.7)}
.mv{transition:transform var(--sh-d) var(--sh-e,ease-in-out)}
.noanim .mv,.noanim .beam{transition:none}
.noanim .led,.noanim .arrow circle{animation:none}

/* ---- volet roulant : le tablier remonte dans le coffre ---- */
.tab{transform:translateY(calc(var(--p) * var(--tab-k,-1.12px)))}
.rs-open{opacity:0;transition:opacity .4s}.win-open.shut .rs-open{opacity:1}
.slit{fill:#ffe9a8;opacity:.55}
.isnight .slit{opacity:0}

/* ---- store vénitien : les lamelles se tassent en haut et s'inclinent (--t : 0 = fermées, 50 = ouvertes à plat, 100 = refermées dans l'autre sens) ----
   --sf = hauteur apparente d'une lamelle vue de face, --sd / --sl = face qui s'assombrit / s'éclaire, --lt = lumière qui passe (0-100) */
.lift{transform-box:view-box;transform-origin:100px 42px;transform:scaleY(calc(1 - var(--p) * .0092))}
.rail{transform:translateY(calc(var(--p) * -.94px))}
.sl{transform-box:fill-box;transform-origin:center;transform:scaleY(var(--sf,1));transition:transform 1.2s ease-in-out}
.sl .sd,.sl .sw{transition:opacity 1.2s ease-in-out}.sl .sd{opacity:var(--sd,0)}.sl .sw{opacity:var(--sl,0)}
.vb .beam{opacity:calc(max(var(--p), var(--lt,0) * .7) * .0022)}
/* inclinaison seule : les lamelles restent réparties sur toute la fenêtre, seul leur angle change */
.tonly .lift,.tonly .rail{transform:none}.tonly .vb .arrow{display:none}
.tonly .vb .beam{opacity:calc(var(--lt,0) * .0015)}
.isnight .vb .beam{opacity:0}

/* ---- rideaux : deux pans de tissu qui se replient horizontalement ---- */
.curtain-panel{transform-box:view-box;transform-origin:22px 31px;transform:scaleX(calc(1 - var(--p) * .0075))}
@media(prefers-reduced-motion:reduce){.curtain-panel{transition:none}}

/* ---- volets battants : deux vantaux en 3D, pivot sur les gonds ---- */
.sw{perspective:520px;perspective-origin:50% 45%}
.leaf{position:absolute;top:22.1%;height:60.5%;width:20%;transform-style:preserve-3d}
.leaf svg{display:block;width:100%;height:100%;overflow:visible}
.leaf.l{left:30%;transform-origin:0 50%;transform:rotateY(calc(var(--p) * 1.72deg))}
.leaf.r{left:50%;transform-origin:100% 50%;transform:rotateY(calc(var(--p) * -1.72deg))}
.leaf .sh{opacity:calc(var(--p) * .004);transition:opacity var(--sh-d)}

/* ---- pergola bioclimatique : pluie, nuit, éclairage LED ---- */
.pg-gap{fill:#8fd0f7;transition:fill .8s}.isnight .pg-gap{fill:#24305a}.rain .pg-gap{fill:#b9c4d0}
.pg-cloud,.pg-drops,.pg-drain{opacity:0;transition:opacity .8s}.rain .pg-cloud,.rain .pg-drops,.rain .pg-drain{opacity:1}
.rain .pg-sun{opacity:0}
.pg-dim{opacity:0;transition:opacity .8s}.isnight .pg-dim{opacity:.6}
.pg-roof{transition:filter .8s}.isnight .pg-roof{filter:brightness(.42)}
.pg-shadow{opacity:.22;transition:opacity .8s}.rain .pg-shadow{opacity:.1}.isnight .pg-shadow{opacity:0}
.pg-ray{opacity:calc(var(--a) * .004);animation:pgray 4s ease-in-out infinite}.isnight .pg-ray,.rain .pg-ray{opacity:0}
.pg-ray:nth-child(2){animation-delay:-1.2s}.pg-ray:nth-child(3){animation-delay:-2.4s}.pg-ray:nth-child(4){animation-delay:-3.1s}
@keyframes pgray{50%{fill-opacity:.45}}
.pg-strip,.pg-pool{opacity:0;transition:opacity .6s}.leds .pg-strip{opacity:1;filter:drop-shadow(0 0 2px #ffd27a)}.isnight.leds .pg-pool{opacity:1}
.pg-candle,.pg-glow{opacity:0}.isnight .pg-candle,.isnight .pg-glow{opacity:.7}
.pg-water path{animation:pgwave 3s ease-in-out infinite alternate}.pg-water path:nth-child(2n){animation-delay:-1.5s}
@keyframes pgwave{to{transform:translateX(6px)}}.pg-candle circle{animation:pgflick 1.3s ease-in-out infinite}
@keyframes pgflick{50%{opacity:.6}}
.pg-drops line{animation:pgdrop .7s linear infinite}
.pg-drops line:nth-child(3n){animation-delay:-.23s}.pg-drops line:nth-child(3n+1){animation-delay:-.47s}
@keyframes pgdrop{from{transform:translate(0,-40px)}to{transform:translate(-8px,150px)}}
.pg-drain circle{animation:pgdrain 1.4s linear infinite}.pg-drain circle:nth-child(2){animation-delay:-.7s}
@keyframes pgdrain{from{transform:translateY(0);opacity:1}to{transform:translateY(80px);opacity:.3}}
.ctl button.on{background:color-mix(in srgb,#ffc94a 35%,var(--secondary-background-color))}
.rw-blind{transform:translateY(calc((var(--bl,0) - 100) * .96px));transition:transform 1.2s ease-in-out}
.rw-in{transition:fill .8s}.isnight .rw-in{fill:#ffcf7a}.isnight .rw-in2{fill:#e9a85a}
.noanim .rw-blind{transition:none}
/* ---- store banne : ombre portée, éclairage LED, vent fort (la toile flotte), pluie ---- */
.aw-shadow{opacity:.24;transition:opacity .8s}.rain .aw-shadow{opacity:.1}.isnight .aw-shadow{opacity:0}
.aw-dyn{transition:filter .8s}.rain .aw-dyn{filter:brightness(.84) saturate(.8)}.isnight .aw-dyn{filter:brightness(.45)}.isnight.rain .aw-dyn{filter:brightness(.4) saturate(.8)}
.aw-strip,.aw-pool{opacity:0;transition:opacity .6s}.leds .aw-strip{opacity:1;filter:drop-shadow(0 0 2px #ffd27a)}.isnight.leds .aw-pool{opacity:1}
.aw-flap{transform-box:view-box;transform-origin:120px 38px}
.windy .aw-flap{animation:awflap .55s ease-in-out infinite alternate}
@keyframes awflap{from{transform:skewX(-1.6deg) translateY(-.6px)}to{transform:skewX(1.6deg) translateY(1px)}}
.aw-wind{opacity:0;transition:opacity .4s}.windy .aw-wind{opacity:.85}.windy .aw-wind path{animation:awgust 1.1s ease-in-out infinite}
.aw-wind path:nth-child(2){animation-delay:-.35s!important}.aw-wind path:nth-child(3){animation-delay:-.7s!important}
@keyframes awgust{from{transform:translateX(-6px);opacity:.3}to{transform:translateX(10px);opacity:1}}
.tile.warn{background:color-mix(in srgb,var(--sh-move) 30%,var(--secondary-background-color))}
.windy .badge{background:color-mix(in srgb,var(--sh-move) 28%,transparent);color:var(--sh-move)}
.aw-flap2{transform-box:view-box;transform-origin:50% 22%}
.windy .aw-flap2{animation:awflap2 .6s ease-in-out infinite alternate}
@keyframes awflap2{from{transform:skewX(-.7deg) translateY(-1px)}to{transform:skewX(.7deg) translateY(1.5px)}}
.isnight .ph-dyn{filter:none}.rain .ph-dyn{filter:brightness(.88) saturate(.85)}
.noanim .aw-flap,.noanim .aw-flap2,.noanim .aw-wind path{animation:none}
.noanim .pg-water path,.noanim .windy .aw-flap,.noanim .pg-ray,.noanim .pg-candle circle,.noanim .pg-drops line,.noanim .pg-drain circle{animation:none}
`;

  // ciel et paysage vus par la fenêtre (x0..x1, y0..y1), en version jour et nuit
  const outside = (x0, y0, x1, y1, id) => {
    const w = x1 - x0, h = y1 - y0, cx = x0 + w * .78, cy = y0 + h * .26;
    const hills = (c1, c2) => `<path d="M${x0} ${y0 + h * .76} Q${x0 + w * .27} ${y0 + h * .58} ${x0 + w * .53} ${y0 + h * .72} T${x1} ${y0 + h * .65} V${y1} H${x0}Z" fill="${c1}"/>
      <path d="M${x0} ${y0 + h * .87} Q${x0 + w * .4} ${y0 + h * .74} ${x1} ${y0 + h * .85} V${y1} H${x0}Z" fill="${c2}"/>`;
    return `<clipPath id="${id}"><rect x="${x0}" y="${y0}" width="${w}" height="${h}"/></clipPath>
    <g clip-path="url(#${id})">
      <g class="day"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="url(#shskyd)"/>
        <circle cx="${cx}" cy="${cy}" r="${w * .12}" fill="#ffe27a" opacity=".35"/><circle cx="${cx}" cy="${cy}" r="${w * .07}" fill="#ffd54a"/>${hills('#7fbf6a', '#5ea552')}</g>
      <g class="night"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="url(#shskyn)"/>
        <circle cx="${cx}" cy="${cy}" r="${w * .07}" fill="#f4f1d0"/><circle cx="${cx + w * .03}" cy="${cy - h * .03}" r="${w * .062}" fill="#16234a"/>
        ${[[.2, .15], [.47, .09], [.63, .35], [.29, .4], [.12, .3]].map(([a, b]) => `<circle cx="${x0 + w * a}" cy="${y0 + h * b}" r="1" fill="#fff"/>`).join('')}${hills('#13233d', '#0e1b30')}</g>
    </g>`;
  };
  const DEFS = `<defs>
    <linearGradient id="shskyd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc4ff"/><stop offset="1" stop-color="#d7f0ff"/></linearGradient>
    <linearGradient id="shskyn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1430"/><stop offset="1" stop-color="#1b2a55"/></linearGradient>
    <linearGradient id="shalu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f5f7f9"/><stop offset="1" stop-color="#bfc6cd"/></linearGradient>
    <linearGradient id="shrelief" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>
    <linearGradient id="shcurtainfold"><stop stop-color="#000" stop-opacity=".19"/><stop offset=".28" stop-color="#fff" stop-opacity=".13"/><stop offset=".6" stop-color="#fff" stop-opacity=".04"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>
    <pattern id="shcurtainfabric" width="12" height="130" patternUnits="userSpaceOnUse"><rect width="12" height="130" fill="var(--sc)"/><rect width="12" height="130" fill="url(#shcurtainfold)"/></pattern>
  </defs>`;
  const ARROW = (x, y) => `<g class="arrow" transform="translate(${x} ${y})"><circle r="9" fill="#ff8a3d"/>
    <path class="up" d="M-4 2 L0 -3 L4 2" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path class="dn" d="M-4 -2 L0 3 L4 -2" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;

  const X0 = 34, X1 = 166, Y0 = 36, Y1 = 146, W = X1 - X0, H = Y1 - Y0;
  /* ---- volet roulant avec capteur de fenêtre (#1159) : fenêtre ou porte derrière le tablier, sa position ne dépend que d'entity_window ---- */
  const RS_MODELS = {
    window: { X0: 58, X1: 142, Y1: 146, leaves: [-1] },
    double_window: { X0: 34, X1: 166, Y1: 146, leaves: [-1, 1] },
    service_door: { X0: 59, X1: 141, Y1: 168, leaves: [-1], door: true },
    sliding_door: { X0: 30, X1: 170, Y1: 168, slide: true, door: true },
  };
  const rsModel = (c) => (c && c.entity_window ? (Object.prototype.hasOwnProperty.call(RS_MODELS, c.window_model) ? RS_MODELS[c.window_model] : RS_MODELS.double_window) : null);
  // a : 0 fermé → 1 ouvert. Battant : le bord libre s'éloigne (largeur × cos) et rapetisse ; porte coulissante : le vantail gauche passe devant le droit.
  const rsSash = (M, a) => {
    const w = M.X1 - M.X0, h = M.Y1 - Y0, cy = (M.Y1 + Y0) / 2, n = M.slide ? 2 : M.leaves.length;
    const lw = M.slide ? w / 2 + 4 : w / n, m = 6 / lw, mb = (M.door ? 12 : 6) / h, mt = 6 / h; // montants, traverse basse, traverse haute
    const leaf = (hx, dir, ang, handle) => {
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const P = (u, v) => `${(hx + dir * u * lw * ca).toFixed(1)},${(cy + (v - .5) * h * (1 - .17 * u * sa)).toFixed(1)}`;
      const Q = (...p) => p.map(([u, v]) => P(u, v)).join(' '), R = (u0, v0, u1, v1) => Q([u0, v0], [u1, v0], [u1, v1], [u0, v1]), b = 1 - mb;
      // cadre évidé (vitre transparente : le paysage reste visible derrière)
      return `<path fill-rule="evenodd" d="M${R(0, 0, 1, 1)}ZM${R(m, mt, 1 - m, b)}Z" fill="#f3f5f7" stroke="#8d949b" stroke-width=".8"/>
        <polygon points="${R(m, mt, 1 - m, b)}" fill="#cfe8f7" opacity=".3"/>
        <polygon points="${Q([.24, mt], [.44, mt], [.28, b], [.12, b])}" fill="#fff" opacity=".3"/><polygon points="${Q([.52, mt], [.6, mt], [.44, b], [.36, b])}" fill="#fff" opacity=".2"/>
        ${handle ? `<polygon points="${R(1 - m * .75, .46, 1 - m * .25, .6)}" fill="#7d858d"/>` : ''}
        <path fill-rule="evenodd" d="M${R(0, 0, 1, 1)}ZM${R(m, mt, 1 - m, b)}Z" fill="#000" opacity="${(.35 * sa).toFixed(2)}"/>`;
    };
    if (M.slide) return `<g>${leaf(M.X1, -1, 0, false)}</g><g transform="translate(${(a * (w / 2 - 8)).toFixed(1)} 0)">${leaf(M.X0 + lw, -1, 0, true)}</g>`;
    return M.leaves.map((side) => `<g>${leaf(side < 0 ? M.X0 : M.X1, -side, a * 72 * Math.PI / 180, side < 0)}</g>`).join('');
  };
  const SVGS = {
    // Deux pans de tissu qui se replient vers les bords (panels: 2, défaut), ou un seul pan qui s'empile
    // à gauche ou à droite (panels: 1 + side), sans jamais s'enrouler verticalement.
    sliding_curtain: (c = {}) => {
      const waves = (d) => `t${d} 0`.repeat(12);
      const panel = '<path d="M22 31q6 3 12 0t12 0t12 0t12 0t12 0t12 0h6v117q-6 3-12 0t-12 0t-12 0t-12 0t-12 0t-12 0h-6Z" fill="url(#shcurtainfabric)"/>';
      // pan unique : 13 ondulations de 12 couvrent toute la largeur du rail (x 22 → 178)
      const single = `<path d="M22 31q6 3 12 0${waves(12)}v117q-6 3-12 0${waves(-12)}Z" fill="url(#shcurtainfabric)"/>`;
      const one = Number(c.panels) === 1;
      const curtains = one
        ? (c.side === 'right'
          ? `<g transform="translate(200 0) scale(-1 1)"><g class="curtain-right curtain-panel mv">${single}</g></g>`
          : `<g class="curtain-left curtain-panel mv">${single}</g>`)
        : `<g class="curtain-left curtain-panel mv">${panel}</g>
        <g transform="translate(200 0) scale(-1 1)"><g class="curtain-right curtain-panel mv">${panel}</g></g>`;
      return `<rect x="28" y="36" width="144" height="110" rx="2" fill="#8a96a2"/>
        <g class="day"><rect x="32" y="40" width="136" height="102" fill="url(#shskyd)"/><circle cx="142" cy="59" r="7" fill="#ffe27a"/></g>
        <g class="night"><rect x="32" y="40" width="136" height="102" fill="url(#shskyn)"/><path d="M140 53a7 7 0 1 0 8 9 8 8 0 0 1-8-9" fill="#d9e4e8"/></g>
        <path d="${one ? '' : 'M100 40v102'}M32 142h136" stroke="#7c8c9d" stroke-width="3"/>
        <rect x="24" y="145" width="152" height="4" rx="1" fill="#a7b1b9"/>
        ${curtains}
        <rect x="18" y="25" width="164" height="4" rx="1.5" fill="url(#shalu)"/>
        <path d="M20 29v3m160-3v3" stroke="#7c8791" stroke-width="2"/>`;
    },
    // tablier de lames alu (couleur --sc) qui remonte dans le coffre ; avec entity_window, la fenêtre ou la porte (window_model) est animée derrière
    roller_shutter: (c) => {
      const M = rsModel(c), { X0, X1, Y1 } = M || { X0: 34, X1: 166, Y1: 146 }, W = X1 - X0, H = Y1 - Y0;
      let sl = '';
      for (let y = Y0 - 2; y < Y1; y += 7) {
        sl += `<rect x="${X0}" y="${y}" width="${W}" height="7" fill="var(--sc)"/><rect x="${X0}" y="${y}" width="${W}" height="7" fill="url(#shrelief)"/>
          <line x1="${X0}" x2="${X1}" y1="${y + 6.5}" y2="${y + 6.5}" stroke="#00000055" stroke-width=".8"/>`;
        for (let x = X0 + 6; x < X1 - 4; x += 9) sl += `<rect class="slit" x="${x}" y="${y + 5.6}" width="4" height=".9"/>`;
      }
      return `<rect x="14" y="14" width="172" height="${c.same_height === true ? 168 : Y1}" rx="4" fill="#3a3f47"/>${outside(X0, Y0, X1, Y1, 'shwr')}
        ${M ? '<g clip-path="url(#shwr)"><g class="rs-win"></g></g>' : `<line x1="100" y1="${Y0}" x2="100" y2="${Y1}" stroke="#e9edf1" stroke-width="3"/>`}
        <g clip-path="url(#shwr)"><g class="tab mv"${M ? ` style="--tab-k:${-(H + 2) / 100}px"` : ''}>${sl}${ARROW(100, Y1 - 12)}</g></g>
        <rect x="${X0}" y="${Y0}" width="${W}" height="${H}" fill="none" stroke="#e9edf1" stroke-width="3"/>
        <rect x="${X0 - 6}" y="${Y0 - 2}" width="6" height="${H + 4}" fill="#9aa3ac"/><rect x="${X1}" y="${Y0 - 2}" width="6" height="${H + 4}" fill="#9aa3ac"/>
        <rect x="${X0 - 8}" y="18" width="${W + 16}" height="20" rx="3" fill="url(#shalu)"/><rect x="${X0 - 8}" y="35" width="${W + 16}" height="3" fill="#8d959d"/>
        <circle class="led" cx="${X1 + 2}" cy="28" r="2.2"/>
        <polygon class="beam" points="${X0},${Y1} ${X1},${Y1} ${X1 + 16},${Y1 + 26} ${X0 - 16},${Y1 + 26}" fill="#ffe9a8"/>
        <rect x="${X0 - 12}" y="${Y1 + 2}" width="${W + 24}" height="${M && M.door ? 4 : 7}" rx="2" fill="#d9dde1"/>
        ${M ? `<g class="rs-open" transform="translate(100 ${(Y0 + Y1) / 2})"><circle r="12" fill="#ffa000" stroke="#fff" stroke-width="1.5"/><path d="M-5.5 -6.5h11v13h-11z" fill="none" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/><path d="M-5.5 -6.5l6.5 2.6v13l-6.5 -2.6z" fill="#fff"/></g>` : ''}`;
    },
    // lamelles (couleur --sc) qui se tassent sous le caisson et pivotent sur elles-mêmes
    venetian_blind: () => {
      let sl = '';
      for (let y = Y0 + 8; y < Y1 - 4; y += 7) sl += `<g class="sl"><rect x="${X0 + 2}" y="${y - 3}" width="${W - 4}" height="6" rx=".6" fill="var(--sc)"/><rect x="${X0 + 2}" y="${y - 3}" width="${W - 4}" height="6" rx=".6" fill="url(#shrelief)"/><rect class="sd" x="${X0 + 2}" y="${y - 3}" width="${W - 4}" height="6" rx=".6" fill="#000"/><rect class="sw" x="${X0 + 2}" y="${y - 3}" width="${W - 4}" height="6" rx=".6" fill="#fff"/></g>`;
      const cords = [64, 136].map((x) => `<line x1="${x}" y1="${Y0 + 4}" x2="${x}" y2="${Y1 - 4}" stroke="#00000035" stroke-width=".8"/>`).join('');
      return `<g class="vb"><rect x="14" y="14" width="172" height="146" rx="4" fill="#3a3f47"/>${outside(X0, Y0, X1, Y1, 'shwv')}
        <line x1="100" y1="${Y0}" x2="100" y2="${Y1}" stroke="#e9edf1" stroke-width="3"/>
        <rect x="${X0}" y="${Y0}" width="${W}" height="${H}" fill="none" stroke="#e9edf1" stroke-width="3"/>
        <g class="lift mv">${cords}${sl}</g>
        <g class="rail mv"><rect x="${X0 + 1}" y="${Y1 - 5}" width="${W - 2}" height="4" rx="1.5" fill="var(--sc)"/><rect x="${X0 + 1}" y="${Y1 - 5}" width="${W - 2}" height="4" rx="1.5" fill="#000" opacity=".25"/>${ARROW(100, Y1 - 16)}</g>
        <rect x="${X0 - 4}" y="${Y0 - 4}" width="${W + 8}" height="8" rx="2" fill="var(--sc)"/><rect x="${X0 - 4}" y="${Y0 - 4}" width="${W + 8}" height="8" rx="2" fill="url(#shrelief)"/>
        <circle class="led" cx="${X1}" cy="${Y0}" r="2.2"/>
        <polygon class="beam" points="${X0},${Y1} ${X1},${Y1} ${X1 + 16},172 ${X0 - 16},172" fill="#ffe9a8"/>
        <rect x="${X0 - 12}" y="${Y1 + 2}" width="${W + 24}" height="7" rx="2" fill="#d9dde1"/></g>`;
    },
    // façade et fenêtre ; les deux vantaux sont des calques 3D posés par-dessus (voir LEAF)
    swing_shutter: () => `<rect x="6" y="14" width="188" height="146" rx="4" fill="#d8cbb5"/>${outside(62, 40, 138, 142, 'shws')}
        <line x1="100" y1="40" x2="100" y2="142" stroke="#f3eee6" stroke-width="3"/><rect x="62" y="40" width="76" height="102" fill="none" stroke="#f3eee6" stroke-width="3"/>
        <rect x="52" y="143" width="96" height="6" rx="2" fill="#efe9df"/>
        <circle class="led" cx="100" cy="26" r="2.2"/>${ARROW(100, 92)}`,
  };
  // un vantail à persiennes (couleur --sc), dessiné dans un rectangle 40 × 104
  const LEAF = (right) => {
    let lv = '';
    for (let y = 8; y < 100; y += 5.4) lv += `<line x1="4" y1="${y.toFixed(1)}" x2="36" y2="${(y + 2).toFixed(1)}" stroke="#00000048" stroke-width="1.3"/>`;
    const hx = right ? 36 : 0;
    return `<svg viewBox="0 0 40 104" preserveAspectRatio="none"><rect width="40" height="104" fill="var(--sc)"/>${lv}
      <rect x="1" y="1" width="38" height="102" fill="none" stroke="#00000055" stroke-width="2"/><rect x="2" y="48" width="36" height="4" fill="#00000030"/>
      <rect x="${hx}" y="14" width="4" height="4" fill="#30343a"/><rect x="${hx}" y="86" width="4" height="4" fill="#30343a"/>
      <rect class="sh" width="40" height="104" fill="#000"/></svg>`;
  };

  /* ---- pergola : repère 240 × 180 ; coins du toit (arrière / avant, gauche / droite), hauteur des poteaux, nombre de lames ---- */
  const PG = { BL: [62, 34], BR: [222, 34], FL: [22, 70], FR: [182, 70], H: 84, N: 9, SX: 16 };
  const lerp = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const pts = (a) => a.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ');
  // lames et leur ombre sur la terrasse pour un angle a (0 = fermée, à plat ; 100 = lames verticales)
  const pgBlades = (a) => {
    const th = a / 100 * Math.PI / 2, co = Math.cos(th), up = 1.2 * Math.sin(th);
    const dv = [(PG.FL[0] - PG.BL[0]) / PG.N / 2 * co, (PG.FL[1] - PG.BL[1]) / PG.N / 2 * co];
    let bl = '', sh = '';
    for (let i = 0; i < PG.N; i++) {
      const k = (i + .5) / PG.N, L = lerp(PG.BL, PG.FL, k), R = lerp(PG.BR, PG.FR, k);
      const q = [[L[0] - dv[0], L[1] - dv[1] + up], [R[0] - dv[0], R[1] - dv[1] + up], [R[0] + dv[0], R[1] + dv[1] - up], [L[0] + dv[0], L[1] + dv[1] - up]];
      // face qui fonce en pivotant, arête claire
      bl += `<polygon points="${pts(q)}" fill="var(--sc)" stroke="#8d969f" stroke-width=".5"/><polygon points="${pts(q)}" fill="#000" opacity="${(.3 * (1 - co)).toFixed(2)}"/>`;
      if (a > 8) bl += `<line x1="${q[3][0].toFixed(1)}" y1="${q[3][1].toFixed(1)}" x2="${q[2][0].toFixed(1)}" y2="${q[2][1].toFixed(1)}" stroke="#fff" stroke-width="1" opacity=".9"/>`;
      const f = (p) => [p[0] + PG.SX, p[1] + PG.H];
      sh += `<polygon points="${pts([f([L[0] - dv[0], L[1] - dv[1]]), f([R[0] - dv[0], R[1] - dv[1]]), f([R[0] + dv[0], R[1] + dv[1]]), f([L[0] + dv[0], L[1] + dv[1]])])}"/>`;
    }
    return [bl, sh];
  };
  // décor : maison contemporaine à toit plat (bardage bois, baie vitrée), terrasse en pierre, piscine au premier plan
  const PERGOLA = () => {
    const { BL, BR, FL, FR, H } = PG, gy = BL[1] + H, floor = [[BL[0], gy], [BR[0], gy], [FR[0], FR[1] + H], [FL[0], FL[1] + H]];
    const post = (x, y, w) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="${H}" fill="url(#pgalu)"/>`;
    const rays = [.18, .38, .58, .78].map((k) => { const P = lerp(lerp(BL, FL, k), lerp(BR, FR, k), .35); return `<path class="pg-ray" d="M${P[0].toFixed(1)} ${P[1].toFixed(1)}l${PG.SX} ${H}h12l${-PG.SX} ${-H}z"/>`; }).join('');
    const drops = [...Array(30)].map((_, k) => { const x = (k * 37.3) % 250, y = (k * 23) % 40; return `<line x1="${x.toFixed(1)}" y1="${y}" x2="${(x - 2).toFixed(1)}" y2="${y + 8}"/>`; }).join('');
    // bardage : lames verticales de teintes légèrement différentes
    const clad = [...Array(60)].map((_, k) => `<rect x="${k * 4}" y="22" width="4" height="${gy - 22}" fill="${['#b9834f', '#ad7845', '#c08b57', '#a87344'][(k * 7) % 4]}"/>`).join('')
      + [...Array(60)].map((_, k) => `<path d="M${k * 4} 22V${gy}" stroke="#7d522c" stroke-width=".35"/>`).join('');
    // claustra bois sur le côté gauche, entre les deux poteaux
    const screen = [...Array(9)].map((_, k) => {
      const y = 76 + k * 6.4, t = (y - FL[1]) / H;
      return `<polygon points="${pts([[FL[0] + 3, FL[1] + t * H], [BL[0] - 3, BL[1] + t * H], [BL[0] - 3, BL[1] + t * H + 4], [FL[0] + 3, FL[1] + t * H + 4]])}" fill="${k % 2 ? '#a5703f' : '#b27b48'}"/>`;
    }).join('');
    const lantern = (x, y) => `<g><rect x="${x - 3}" y="${y - 8}" width="6" height="8" rx="1.5" fill="none" stroke="#3a3027" stroke-width=".8"/>
      <path d="M${x - 3} ${y - 5}h6M${x - 3} ${y - 2.5}h6M${x} ${y - 8}v8" stroke="#3a3027" stroke-width=".5"/><circle class="pg-glow" cx="${x}" cy="${y - 4}" r="4.5" fill="#ffcf6a"/></g>`;
    return `<defs>
      <linearGradient id="pgsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6db7ef"/><stop offset="1" stop-color="#d6ecfb"/></linearGradient>
      <linearGradient id="pgglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3e5466"/><stop offset=".5" stop-color="#6f8ba0"/><stop offset="1" stop-color="#2f4252"/></linearGradient>
      <linearGradient id="pgwarm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd08a"/><stop offset="1" stop-color="#e8954a"/></linearGradient>
      <linearGradient id="pgstone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ddd7cc"/><stop offset="1" stop-color="#c9c2b5"/></linearGradient>
      <linearGradient id="pgwater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4cc3e6"/><stop offset="1" stop-color="#1f8fc4"/></linearGradient>
      <linearGradient id="pgalu" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3d434b"/><stop offset=".5" stop-color="#5b626b"/><stop offset="1" stop-color="#2e3339"/></linearGradient>
      <radialGradient id="pgpool" cx=".5" cy=".3" r=".7"><stop offset="0" stop-color="#ffd27a" stop-opacity=".7"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
      <clipPath id="pgfloor"><polygon points="${pts(floor)}"/></clipPath></defs>
      <g class="day"><rect width="240" height="180" fill="url(#pgsky)"/><g class="pg-sun"><circle cx="30" cy="9" r="11" fill="#ffe17a" opacity=".3"/><circle cx="30" cy="9" r="6.5" fill="#ffe17a"/></g></g>
      <g class="night"><rect width="240" height="180" fill="url(#shskyn)"/><circle cx="212" cy="8" r="4.5" fill="#f4f1d0"/><circle cx="214" cy="6.6" r="3.8" fill="#0b1430"/>
        ${[[50, 8], [80, 4], [130, 9], [165, 3], [110, 5]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".8" fill="#fff"/>`).join('')}</g>
      <g class="pg-cloud"><rect width="240" height="20" fill="#8d99a8"/><ellipse cx="70" cy="6" rx="40" ry="8" fill="#7d8896"/><ellipse cx="170" cy="5" rx="48" ry="8" fill="#86919f"/></g>
      <!-- maison : bardage bois, acrotère du toit plat, baie vitrée, appliques -->
      ${clad}
      <rect x="-2" y="16" width="244" height="7" fill="#3a3f46"/><rect x="-2" y="16" width="244" height="1.4" fill="#5b626b"/>
      <rect x="0" y="23" width="240" height="3" fill="#000" opacity=".15"/>
      <rect x="96" y="52" width="76" height="${gy - 52}" fill="#24292f"/>
      <rect x="99" y="55" width="34" height="${gy - 55}" fill="url(#pgglass)"/><rect x="135" y="55" width="34" height="${gy - 55}" fill="url(#pgglass)"/>
      <path d="M99 ${gy - 6}l14 -${gy - 61}h8l-14 ${gy - 61}zM135 ${gy - 10}l12 -${gy - 65}h5l-12 ${gy - 65}z" fill="#fff" opacity=".12"/>
      <rect x="88" y="62" width="2.6" height="5" rx=".8" fill="#2b2f35"/><rect x="178" y="62" width="2.6" height="5" rx=".8" fill="#2b2f35"/>
      <!-- terrasse en pierre, pelouse, piscine -->
      <rect x="0" y="${gy}" width="240" height="${180 - gy}" fill="#6fae58"/>
      <polygon points="${pts([[0, gy], [240, gy], [240, 164], [0, 164]])}" fill="url(#pgstone)"/>
      ${[0, 1, 2, 3].map((k) => `<path d="M0 ${gy + 11 + k * 11}H240" stroke="#b9b1a3" stroke-width=".5"/>`).join('')}
      <g clip-path="url(#pgfloor)"><g class="pg-shadow" fill="#000"></g></g>
      ${post(BL[0], BL[1], 6)}${post(BR[0], BR[1], 6)}
      <!-- tapis, canapé d'angle, fauteuil en rotin, table basse, plante -->
      <path d="M56 142l12-12h96l12 12z" fill="#cfc4b2"/>
      <rect x="66" y="110" width="88" height="15" rx="3" fill="#c49a62"/><rect x="66" y="110" width="88" height="15" rx="3" fill="#000" opacity=".08"/>
      ${[0, 1, 2, 3].map((k) => `<rect x="${69 + k * 21}" y="111" width="20" height="12" rx="3" fill="${k % 2 ? '#dcd9d3' : '#e6e3dd'}"/>`).join('')}
      <rect x="64" y="122" width="92" height="9" rx="2.5" fill="#c49a62"/><rect x="67" y="120.5" width="86" height="6" rx="2.5" fill="#efece6"/>
      <path d="M48 128l12-8h8v12l-14 7z" fill="#c49a62"/><path d="M51 127l10-6.5h6v7l-12 6z" fill="#efece6"/>
      <path d="M72 119q0-6 6-6q5 1 4 6z" fill="#9a8f80"/><path d="M134 119q0-6 6-6q6 1 4 6z" fill="#7d8a7a"/><path d="M142 120q0-5 5-5q5 1 3 5z" fill="#d6cdbd"/>
      <g transform="translate(166 116)"><path d="M0 4h18l-2 12h-14z" fill="#a98454"/>
        ${[0, 1, 2, 3, 4].map((k) => `<path d="M${1 + k * 3.6} 5l1 10" stroke="#8a683f" stroke-width=".5"/>`).join('')}
        <rect x="2" y="-2" width="14" height="8" rx="2.5" fill="#efece6"/><rect x="3" y="15" width="1.6" height="4" fill="#3a3027"/><rect x="13.4" y="15" width="1.6" height="4" fill="#3a3027"/></g>
      <ellipse cx="110" cy="146" rx="18" ry="2.2" fill="#000" opacity=".15"/>
      <ellipse cx="110" cy="135.5" rx="17" ry="3.4" fill="#2f3237"/><rect x="108.8" y="137" width="2.4" height="8" fill="#2f3237"/>
      <path d="M104 135l1-4h5l1 4z" fill="#d9d4ca"/><path d="M107.5 131q-4-5-1-9q3 3 1 9zM107.5 131q3-6 7-7q-1 5-7 7z" fill="#5c8f52"/>
      <rect x="114" y="132" width="3" height="3" rx=".5" fill="#f3efe6"/>
      <g transform="translate(205 102)"><path d="M-6 10h12l-1.5 14h-9z" fill="#5b5f66"/><circle cx="0" cy="2" r="9" fill="#5f8a55"/><circle cx="-4" cy="-3" r="5" fill="#6f9c63"/><circle cx="5" cy="-2" r="5" fill="#557d4c"/></g>
      ${lantern(36, 152)}${lantern(196, 150)}
      <rect class="pg-dim" x="0" y="0" width="240" height="180" fill="#0a1020"/>
      <!-- nuit : intérieur éclairé, appliques, halos -->
      <g class="night"><rect x="99" y="55" width="34" height="${gy - 55}" fill="url(#pgwarm)" opacity=".85"/><rect x="135" y="55" width="34" height="${gy - 55}" fill="url(#pgwarm)" opacity=".85"/>
        <circle cx="89.3" cy="64" r="5" fill="#ffcf6a" opacity=".45"/><circle cx="179.3" cy="64" r="5" fill="#ffcf6a" opacity=".45"/></g>
      <g clip-path="url(#pgfloor)"><ellipse class="pg-pool" cx="112" cy="135" rx="90" ry="28" fill="url(#pgpool)"/></g>
      <g class="pg-candle"><circle cx="115.5" cy="131" r="6" fill="#ffcf6a" opacity=".22"/><circle cx="115.5" cy="131" r="1.2" fill="#ffcf6a"/></g>
      <g fill="#fff6c8" fill-opacity=".3">${rays}</g>
      ${screen}
      <g class="pg-roof"><polygon class="pg-gap" points="${pts([BL, BR, FR, FL])}"/><g class="pg-blades"></g></g>
      <polyline points="${pts([FL, BL, BR])}" fill="none" stroke="#2b3036" stroke-width="3"/>
      <polyline points="${pts([BR, FR])}" fill="none" stroke="#3a4048" stroke-width="3.4"/>
      <rect x="${FL[0] - 2}" y="${FL[1] - 4}" width="${FR[0] - FL[0] + 4}" height="8" fill="url(#pgalu)"/>
      <rect class="pg-strip" x="${FL[0] + 2}" y="${FL[1] + 4}" width="${FR[0] - FL[0] - 4}" height="1.6" fill="#ffd27a"/>
      ${post(FL[0], FL[1], 7)}${post(FR[0], FR[1], 7)}
      <g class="pg-drain"><circle cx="${FR[0]}" cy="${FR[1] + 4}" r="1.4" fill="#9fd0ff"/><circle cx="${FR[0]}" cy="${FR[1] + 4}" r="1.2" fill="#9fd0ff"/></g>
      <!-- piscine au premier plan : margelle, eau, reflets -->
      <rect x="-2" y="162" width="176" height="20" fill="#e9e5dd"/>
      <rect x="4" y="166" width="164" height="16" fill="url(#pgwater)"/>
      <g class="pg-water" stroke="#bff0ff" stroke-width=".8" fill="none" opacity=".8">
        <path d="M10 170q6-2 12 0t12 0"/><path d="M60 173q6-2 12 0t12 0"/><path d="M118 169q6-2 12 0t12 0"/><path d="M30 177q6-2 12 0t12 0"/><path d="M95 178q6-2 12 0t12 0"/></g>
      <rect class="pg-dim" x="4" y="166" width="164" height="16" fill="#0a1020"/>
      <g class="night"><ellipse cx="86" cy="174" rx="60" ry="6" fill="#5fe1ff" opacity=".35"/></g>
      <g class="pg-drops" stroke="#dfeeff" stroke-width="1" opacity=".8">${drops}</g>
      <circle class="led" cx="${FL[0] + 8}" cy="${FL[1]}" r="1.8"/>${ARROW(FR[0] + 16, FR[1] - 14)}`;
  };

  /* ---- store banne : repère 240 × 180, vue de face (maison, terrasse en bois, pelouse) ; la toile, les bras et l'ombre sont
     redessinés image par image (awDyn) selon le déploiement (0-100) et l'inclinaison (0-100) ---- */
  const AW = { BL: [22, 38], BR: [218, 38], GY: 118 };
  const awDyn = (p, t) => {
    const e = Math.max(0, Math.min(1, p / 100)), tt = isNaN(t) ? 45 : t, { BL, BR, GY } = AW;
    const drop = e * (34 + tt * .28), grow = e * 14;
    const FL = [BL[0] - grow, BL[1] + 2 + drop], FR = [BR[0] + grow, BR[1] + 2 + drop], N = 10;
    let fab = '';
    if (e > .02) {
      for (let i = 0; i < N; i++) {
        const q = [lerp(BL, BR, i / N), lerp(BL, BR, (i + 1) / N), lerp(FL, FR, (i + 1) / N), lerp(FL, FR, i / N)];
        fab += `<polygon points="${pts(q)}" fill="var(--sc)"/>${i % 2 ? `<polygon points="${pts(q)}" fill="#fff" opacity=".14"/>` : ''}<polygon points="${pts(q)}" fill="none" stroke="#000" stroke-opacity=".1" stroke-width=".4"/>`;
      }
      fab += `<polygon points="${pts([BL, BR, FR, FL])}" fill="url(#ID-awfab)"/>`;
      // lambrequin festonné sous la barre de charge
      const y0 = FL[1] + 5, n = 16, w = FR[0] - FL[0];
      let d = `M${FL[0].toFixed(1)} ${y0.toFixed(1)}H${FR[0].toFixed(1)}`;
      for (let i = n - 1; i >= 0; i--) d += `Q${(FL[0] + w * (i + .5) / n).toFixed(1)} ${(y0 + 9).toFixed(1)} ${(FL[0] + w * i / n).toFixed(1)} ${y0.toFixed(1)}`;
      fab += `<path d="${d}Z" fill="var(--sc)"/><path d="${d}Z" fill="#000" opacity=".1"/>`;
    }
    fab += `<path d="M${FL[0].toFixed(1)} ${FL[1].toFixed(1)}H${FR[0].toFixed(1)}V${(FR[1] + 5).toFixed(1)}H${FL[0].toFixed(1)}Z" fill="#3b4047"/>
      <path d="M${FL[0].toFixed(1)} ${(FL[1] + .6).toFixed(1)}H${FR[0].toFixed(1)}" stroke="#9aa2aa" stroke-width="1"/>
      <circle cx="${FL[0].toFixed(1)}" cy="${(FL[1] + 2.5).toFixed(1)}" r="3" fill="#2c3136"/><circle cx="${FR[0].toFixed(1)}" cy="${(FR[1] + 2.5).toFixed(1)}" r="3" fill="#2c3136"/>`;
    // bras articulés : coude qui descend un peu quand le store est replié
    const arm = (A, F, side) => {
      const M = lerp(A, F, .5), E = [M[0] + side * 3 * (1 - e), M[1] + 7 + 9 * (1 - e)], P = pts([A, E, F]);
      return `<polyline points="${P}" fill="none" stroke="#2c3136" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>
        <polyline points="${P}" fill="none" stroke="#8a929a" stroke-width=".9" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${E[0].toFixed(1)}" cy="${E[1].toFixed(1)}" r="1.9" fill="#1e2226"/>`;
    };
    const arms = arm([BL[0] + 9, BL[1] + 3], [FL[0] + 8, FL[1] + 3], 1) + arm([BR[0] - 9, BR[1] + 3], [FR[0] - 8, FR[1] + 3], -1);
    const sy = GY + e * 46, sh = `<polygon points="${pts([[BL[0] - 6, GY], [BR[0] + 6, GY], [BR[0] + 6 + grow + 8, sy], [BL[0] - 6 - grow - 8, sy]])}"/>`;
    const led = e > .05 ? `<line x1="${(FL[0] + 7).toFixed(1)}" y1="${(FL[1] + 5.6).toFixed(1)}" x2="${(FR[0] - 7).toFixed(1)}" y2="${(FR[1] + 5.6).toFixed(1)}" stroke="#ffe08a" stroke-width="1.6" stroke-dasharray="3 2.2" class="aw-strip"/>
      <ellipse class="aw-pool" cx="120" cy="${(GY + e * 30 + 12).toFixed(1)}" rx="${(34 + e * 52).toFixed(1)}" ry="${(7 + e * 4).toFixed(1)}" fill="url(#ID-awpool)"/>` : '';
    return [`<g class="aw-flap">${fab}</g>${arms}`, sh, led];
  };
  const AWNING = () => {
    const { BL, BR, GY } = AW;
    const chair = (x, y, f) => `<g transform="translate(${x} ${y}) scale(${f} 1)"><rect x="-1" y="-11" width="3" height="11" rx="1" fill="#efece6" stroke="#cfc8b8" stroke-width=".4"/><rect x="-1" y="-11" width="12" height="3" rx="1.2" fill="#efece6" stroke="#cfc8b8" stroke-width=".4"/><rect x="-1" y="-3" width="12" height="3.2" rx="1.2" fill="#efece6" stroke="#cfc8b8" stroke-width=".4"/><rect x="0" y="0" width="1.6" height="7" fill="#b7ae9e"/><rect x="8" y="0" width="1.6" height="7" fill="#b7ae9e"/></g>`;
    const planks = [0, 1, 2, 3, 4].map((k) => `<path d="M0 ${GY + 6 + k * (6 + k * 1.4)}H240" stroke="#8a6338" stroke-width=".6" opacity=".7"/>`).join('')
      + [...Array(16)].map((_, k) => `<path d="M${(k * 31 + (k % 3) * 9) % 240} ${GY + 6 + (k % 4) * 8}v${5 + (k % 3)}" stroke="#8a6338" stroke-width=".5" opacity=".6"/>`).join('');
    const lantern = (x, y) => `<g><rect x="${x - 2.6}" y="${y - 7}" width="5.2" height="7" rx="1.4" fill="none" stroke="#2a2f35" stroke-width=".8"/><path d="M${x - 2.6} ${y - 3.5}h5.2M${x} ${y - 7}v7" stroke="#2a2f35" stroke-width=".5"/><circle class="pg-glow" cx="${x}" cy="${y - 3.5}" r="5" fill="#ffcf6a"/></g>`;
    const drops = [...Array(32)].map((_, k) => { const x = (k * 37.3) % 250, y = (k * 23) % 40; return `<line x1="${x.toFixed(1)}" y1="${y}" x2="${(x - 2).toFixed(1)}" y2="${y + 8}"/>`; }).join('');
    return `<defs>
      <linearGradient id="ID-awglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3e5466"/><stop offset=".5" stop-color="#6f8ba0"/><stop offset="1" stop-color="#2f4252"/></linearGradient>
      <linearGradient id="ID-awwarm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd08a"/><stop offset="1" stop-color="#e8954a"/></linearGradient>
      <linearGradient id="ID-awfab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset=".45" stop-color="#000" stop-opacity=".05"/><stop offset="1" stop-color="#fff" stop-opacity=".12"/></linearGradient>
      <radialGradient id="ID-awpool" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd27a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
      <clipPath id="ID-awg"><rect x="0" y="${GY}" width="240" height="${180 - GY}"/></clipPath></defs>
      <g class="day"><rect width="240" height="${GY}" fill="url(#shskyd)"/><g class="pg-sun"><circle cx="34" cy="7" r="13" fill="#ffe17a" opacity=".3"/><circle cx="34" cy="7" r="7" fill="#ffe17a"/></g></g>
      <g class="night"><rect width="240" height="${GY}" fill="url(#shskyn)"/><circle cx="206" cy="6" r="4.5" fill="#f4f1d0"/><circle cx="208" cy="4.6" r="3.8" fill="#0b1430"/>${[[50, 5], [90, 3], [140, 6], [170, 3]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".8" fill="#fff"/>`).join('')}</g>
      <g class="pg-cloud"><rect width="240" height="14" fill="#8d99a8"/><ellipse cx="60" cy="5" rx="38" ry="8" fill="#7d8896"/><ellipse cx="170" cy="4" rx="46" ry="8" fill="#86919f"/></g>
      <!-- maison : enduit clair, toit plat, baie vitrée coulissante, fenêtres, appliques -->
      <rect x="0" y="16" width="240" height="${GY - 16}" fill="#e9e3d6"/><rect x="0" y="${GY - 6}" width="240" height="6" fill="#cfc7b6"/>
      <rect x="-2" y="10" width="244" height="8" fill="#3a3f46"/><rect x="-2" y="10" width="244" height="1.5" fill="#5b626b"/>
      <rect x="88" y="50" width="92" height="${GY - 56}" fill="#2b3036"/>
      <rect x="91" y="53" width="41" height="${GY - 62}" fill="url(#ID-awglass)"/><rect x="136" y="53" width="41" height="${GY - 62}" fill="url(#ID-awglass)"/>
      <path d="M95 ${GY - 12}l16 -${GY - 70}h9l-16 ${GY - 70}zM140 ${GY - 12}l14 -${GY - 70}h6l-14 ${GY - 70}z" fill="#fff" opacity=".13"/>
      <rect x="14" y="60" width="46" height="40" fill="#f6f3ec" stroke="#cfc7b6" stroke-width=".8"/><rect x="17" y="63" width="40" height="34" fill="url(#ID-awglass)"/><path d="M37 63v34M17 80h40" stroke="#f6f3ec" stroke-width="1.6"/>
      <rect x="196" y="60" width="30" height="40" fill="#f6f3ec" stroke="#cfc7b6" stroke-width=".8"/><rect x="199" y="63" width="24" height="34" fill="url(#ID-awglass)"/><path d="M211 63v34" stroke="#f6f3ec" stroke-width="1.6"/>
      <g class="night"><rect x="91" y="53" width="41" height="${GY - 62}" fill="url(#ID-awwarm)" opacity=".85"/><rect x="136" y="53" width="41" height="${GY - 62}" fill="url(#ID-awwarm)" opacity=".85"/>
        <rect x="17" y="63" width="40" height="34" fill="url(#ID-awwarm)" opacity=".8"/><rect x="199" y="63" width="24" height="34" fill="url(#ID-awwarm)" opacity=".8"/></g>
      ${lantern(76, 84)}${lantern(192, 84)}
      <!-- terrasse en bois, pelouse, salon de jardin -->
      <rect x="0" y="${GY}" width="240" height="${180 - GY}" fill="#6fae58"/>
      <path d="M0 ${GY + 38}H240V180H0Z" fill="#5ea552" opacity=".55"/>
      <polygon points="0,${GY} 240,${GY} 240,${GY + 40} 0,${GY + 40}" fill="#b88a5c"/>${planks}
      <rect x="0" y="${GY + 40}" width="240" height="3" fill="#8f6a40"/>
      <g transform="translate(0 6)"><ellipse cx="120" cy="${GY + 28}" rx="30" ry="3.5" fill="#000" opacity=".16"/>
        ${chair(84, GY + 22, 1)}${chair(156, GY + 22, -1)}${chair(103, GY + 29, 1)}${chair(137, GY + 29, -1)}
        <rect x="118.4" y="${GY + 9}" width="3.2" height="17" fill="#cfc8b8"/><ellipse cx="120" cy="${GY + 26.5}" rx="9" ry="1.8" fill="#cfc8b8"/>
        <ellipse cx="120" cy="${GY + 9}" rx="24" ry="5.4" fill="#efece6" stroke="#cfc8b8" stroke-width=".6"/></g>
      <g transform="translate(212 ${GY - 12})"><path d="M-5 8h10l-1.4 12h-7.2z" fill="#5b5f66"/><circle cx="0" cy="2" r="8" fill="#5f8a55"/><circle cx="-3.5" cy="-2" r="4.5" fill="#6f9c63"/><circle cx="4.5" cy="-1.5" r="4.5" fill="#557d4c"/></g>
      <g clip-path="url(#ID-awg)"><g class="aw-shadow" fill="#000"></g></g>
      <rect class="pg-dim" x="0" y="0" width="240" height="180" fill="#0a1020"/>
      <g class="night"><circle cx="76" cy="80.5" r="6" fill="#ffcf6a" opacity=".45"/><circle cx="192" cy="80.5" r="6" fill="#ffcf6a" opacity=".45"/></g>
      <!-- caisson du store, toile et bras (redessinés par awDyn) -->
      <g class="aw-wind" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".0"><path d="M2 54q14 -5 30 0t26 -2"/><path d="M0 70q12 -4 24 0t22 -2"/><path d="M4 86q10 -3 20 0t18 -1"/></g>
      <g class="aw-dyn"></g>
      <rect x="${BL[0] - 6}" y="26" width="${BR[0] - BL[0] + 12}" height="13" rx="3.2" fill="#3b4047"/><rect x="${BL[0] - 6}" y="26" width="${BR[0] - BL[0] + 12}" height="13" rx="3.2" fill="url(#shrelief)"/>
      <rect x="${BL[0] - 6}" y="26" width="${BR[0] - BL[0] + 12}" height="2" rx="1" fill="#fff" opacity=".28"/>
      <rect x="${BL[0] - 9}" y="24" width="5" height="17" rx="1.6" fill="#2c3136"/><rect x="${BR[0] + 4}" y="24" width="5" height="17" rx="1.6" fill="#2c3136"/>
      <g class="aw-leds"></g>
      <g class="pg-drops" stroke="#dfeeff" stroke-width="1" opacity=".8">${drops}</g>
      <circle class="led" cx="${BR[0] + 10}" cy="32" r="1.9"/>${ARROW(BR[0] + 6, 58)}`;
  };

  /* ---- store double sur pied, d'après une photo : la photo (étiquettes retirées) sert de fond ; la toile (deux pans), les barres de charge et les bras
     sont redessinés image par image selon le déploiement (0-100) : la toile est découpée jusqu'à la barre, qui glisse avec ses bras articulés ---- */
  const PH = {"img":{"plate":window.__acImg("shutters",0),"canvas":window.__acImg("shutters",1),"fg":window.__acImg("shutters",2),"bars":window.__acImg("shutters",3)},"G":{"L":{"H0":[440,176],"H1":[905,383],"F0":[72,335],"F1":[626,462]},"R":{"H0":[480,157],"H1":[915,374],"F0":[1008,105],"F1":[1332,388]}},"barL":[[66,326],[640,458],[644,470],[636,500],[78,370],[75,342]],"barR":[[996,84],[1016,84],[1342,376],[1346,392],[1332,426],[1005,182],[1004,110]],"arms":{"Lt":{"A":[480,193],"E":[284,318],"F":[112,347]},"Lb":{"A":[912,392],"E":[716,457],"F":[628,470]},"Rt":{"A":[484,194],"E":[745,215],"F":[1003,143]},"Rb":{"A":[930,390],"E":[1100,410],"F":[1290,388]}}};
  const phDyn = (p) => {
  const e = Math.max(0, Math.min(1, p / 100)), G = PH.G, f = (n) => n.toFixed(1);
  const lerp2 = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const pts = (a) => a.map((q) => `${f(q[0])},${f(q[1])}`).join(' ');
  const H0 = { L: G.L.H0, R: G.R.H0 }, H1 = { L: G.L.H1, R: G.R.H1 }, F0 = { L: G.L.F0, R: G.R.F0 }, F1 = { L: G.L.F1, R: G.R.F1 };
  const side = (k) => {
    const a0 = lerp2(H0[k], F0[k], e), a1 = lerp2(H1[k], F1[k], e);
    return { a0, a1, clip: [H0[k], H1[k], a1, a0] };
  };
  const S = { L: side('L'), R: side('R') };
  // barre + retombée : transformation affine qui suit le bord avant
  const barM = (k) => {
    const s0 = F0[k], s1 = F1[k], d0 = S[k].a0, d1 = S[k].a1, u = [s1[0] - s0[0], s1[1] - s0[1]], U = [d1[0] - d0[0], d1[1] - d0[1]];
    // (u, v=(0,1)) -> (U, (0,1)) : x' = U0/u0 * dx + ..., on résout a,c : [U0 = a*u0 + c*0]... avec v=(0,1) fixe
    const a = U[0] / u[0], b = (U[1] - 0 * 0) / u[0] - 0, c = 0, d = 1;
    // a*u0 = U0 ; b*u0 + d*u1.. : on impose l'image de (0,1) = (0,1) donc c=0,d=1 ; b = (U1 - u1*d)/u0
    const bb = (U[1] - u[1]) / u[0];
    const tx = d0[0] - a * s0[0] - c * s0[1], ty = d0[1] - bb * s0[0] - d * s0[1];
    return `matrix(${a.toFixed(5)} ${bb.toFixed(5)} ${c} ${d} ${f(tx)} ${f(ty)})`;
  };
  // bras articulés : deux segments de longueurs fixes, le genou reste du même côté
  const barPt = (k, bar, pt) => { // pt (plein déploiement) -> position avec la barre déplacée
    const s0 = F0[k], s1 = F1[k], u = [s1[0] - s0[0], s1[1] - s0[1]], l2 = u[0] * u[0] + u[1] * u[1];
    const t = ((pt[0] - s0[0]) * u[0] + (pt[1] - s0[1]) * u[1]) / l2, base = [s0[0] + u[0] * t, s0[1] + u[1] * t], off = [pt[0] - base[0], pt[1] - base[1]];
    const n = lerp2(S[k].a0, S[k].a1, t);
    return [n[0] + off[0], n[1] + off[1]];
  };
  const arm = (key, k) => {
    const a = PH.arms[key], A = a.A, E0 = a.E, Fp = barPt(k, null, a.F);
    // le bras garde sa forme : même figure, réduite et tournée vers la barre ; le genou ressort un peu quand il est replié
    const w0 = [a.F[0] - A[0], a.F[1] - A[1]], w = [Fp[0] - A[0], Fp[1] - A[1]], d0 = Math.hypot(w0[0], w0[1]), d = Math.hypot(w[0], w[1]) || 1;
    const s = d / d0, ang = Math.atan2(w[1], w[0]) - Math.atan2(w0[1], w0[0]), c = Math.cos(ang), sn = Math.sin(ang), r = [E0[0] - A[0], E0[1] - A[1]];
    let E = [A[0] + s * (c * r[0] - sn * r[1]), A[1] + s * (sn * r[0] + c * r[1])];
    const u = [w[0] / d, w[1] / d], nrm = [-u[1], u[0]], q = (E[0] - A[0]) * nrm[0] + (E[1] - A[1]) * nrm[1], bulge = q * .45 * (1 - e);
    E = [E[0] + nrm[0] * bulge, E[1] + nrm[1] * bulge];
    const F = Fp, pl = pts([A, E, F]);
    return `<polyline points="${pl}" fill="none" stroke="#14161a" stroke-width="15" stroke-linejoin="round" stroke-linecap="round"/><polyline points="${pl}" fill="none" stroke="#2a2d33" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/><polyline points="${pts([[A[0], A[1] - 2.5], [E[0], E[1] - 2.5], [F[0], F[1] - 2.5]])}" fill="none" stroke="#5b626a" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" opacity=".8"/><circle cx="${f(E[0])}" cy="${f(E[1])}" r="9" fill="#14161a"/><circle cx="${f(E[0])}" cy="${f(E[1])}" r="4" fill="#7a8189"/>`;
  };
  const cv = (k) => `<g clip-path="url(#ID-phc${k})"><image href="${PH.img.canvas}" x="0" y="0" width="1388" height="1133"/></g>`;
  const bar = (k) => `<g transform="${barM(k)}"><g clip-path="url(#ID-phb${k})"><image href="${PH.img.bars}" x="0" y="0" width="1388" height="1133"/></g></g>`;
  const clips = `<clipPath id="ID-phcL"><polygon points="${pts(S.L.clip)}"/></clipPath><clipPath id="ID-phcR"><polygon points="${pts(S.R.clip)}"/></clipPath>`;
  return `<defs>${clips}</defs><g class="aw-flap2">${cv('L')}${cv('R')}${bar('L')}${bar('R')}${arm('Lt', 'L')}${arm('Lb', 'L')}${arm('Rt', 'R')}${arm('Rb', 'R')}</g>`;
};

  const DAWNING = () => `<defs><clipPath id="ID-phbL"><polygon points="${PH.barL.map((q) => q.join(',')).join(' ')}"/></clipPath><clipPath id="ID-phbR"><polygon points="${PH.barR.map((q) => q.join(',')).join(' ')}"/></clipPath></defs>
      <image href="${PH.img.plate}" x="0" y="0" width="1388" height="1133"/><g class="aw-shadow" fill="#000"></g>
      <g class="aw-dyn ph-dyn"></g>
      <image href="${PH.img.fg}" x="0" y="0" width="1388" height="1133"/><g class="aw-leds"></g>
      <rect class="pg-dim" x="0" y="0" width="1388" height="1133" fill="#0a1020"/>
      <g class="aw-wind" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".0"><path d="M90 190q70 -22 150 0t120 -8"/><path d="M60 260q60 -18 120 0t100 -6"/><path d="M110 330q50 -14 100 0t80 -4"/></g>
      <circle class="led" cx="1340" cy="130" r="9"/><g transform="scale(4.6)">${ARROW(1296 / 4.6, 190 / 4.6)}</g>`;

  /* ---- fenêtre de toit : pan de toit en tuiles, ouvrant à rotation (transform posé par JS), volet roulant extérieur ---- */
  const RW = { X: 58, Y: 40, W: 84, H: 96 };
  // ouvrant pour une ouverture a (0 à 100) : il pivote sur son axe médian, le bas sort vers l'extérieur
  const rwSash = (a) => {
    const { X, Y, W, H } = RW, ang = a / 100 * .9, cx = X + W / 2, cy = Y + H / 2;
    return `translate(0 ${(Math.sin(ang) * H * .22).toFixed(1)}) translate(${cx} ${cy}) scale(1 ${Math.cos(ang).toFixed(3)}) translate(${-cx} ${-cy})`;
  };
  const ROOF = () => {
    const { X, Y, W, H } = RW;
    // rangs de tuiles de plus en plus serrés vers le faîtage (effet de pente)
    const rows = []; let y = 26; for (let r = 0; r < 12; r++) { const h = 6 + r * 1.25; rows.push([y, h]); y += h; }
    const tiles = rows.map(([y, h], r) => {
      const w = 10 + r * .9, o = (r % 2) * w / 2; let d = '';
      for (let x = -w; x < 210; x += w) d += `M${(x + o).toFixed(1)} ${(y + h).toFixed(1)}q${(w / 2).toFixed(1)} ${(-h * .5).toFixed(1)} ${w.toFixed(1)} 0`;
      return `<path d="M0 ${y.toFixed(1)}h200" stroke="#8f3f2c" stroke-width=".5" opacity=".6"/><path d="${d}" stroke="#8f3f2c" stroke-width="1.1" fill="none"/>`;
    }).join('');
    const drops = [...Array(28)].map((_, k) => { const x = (k * 37.3) % 210, y = (k * 23) % 60; return `<line x1="${x.toFixed(1)}" y1="${y}" x2="${(x - 2).toFixed(1)}" y2="${y + 8}"/>`; }).join('');
    return `<defs><linearGradient id="rwtile" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c0573c"/><stop offset="1" stop-color="#a94a33"/></linearGradient>
      <linearGradient id="rwrefl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a9d6f5"/><stop offset=".5" stop-color="#e6f4fd"/><stop offset="1" stop-color="#7fb8e3"/></linearGradient>
      <clipPath id="rwclip"><rect x="${X}" y="${Y}" width="${W}" height="${H}"/></clipPath></defs>
      <g class="day"><rect width="200" height="172" fill="url(#shskyd)"/><g class="pg-sun"><circle cx="24" cy="10" r="7" fill="#ffd54a"/></g></g>
      <g class="night"><rect width="200" height="172" fill="url(#shskyn)"/><circle cx="130" cy="9" r="4.5" fill="#f4f1d0"/><circle cx="132" cy="7.6" r="3.8" fill="#0b1430"/></g>
      <g class="pg-cloud"><rect width="200" height="22" fill="#8d99a8"/><ellipse cx="60" cy="8" rx="36" ry="8" fill="#7d8896"/><ellipse cx="140" cy="6" rx="40" ry="8" fill="#86919f"/></g>
      <rect y="22" width="200" height="150" fill="url(#rwtile)"/>${tiles}
      <rect y="18" width="200" height="6" fill="#7d3524"/><path d="M0 18h200" stroke="#5a2a1d" stroke-width="1.2"/>
      <rect x="160" y="2" width="16" height="20" fill="#b9ad9c"/><rect x="158" y="0" width="20" height="4" fill="#9a8f80"/>
      <rect x="0" y="164" width="200" height="8" fill="#d6dadf"/><rect x="0" y="164" width="200" height="2" fill="#f1f3f5"/>
      <rect class="pg-dim" x="0" y="0" width="200" height="172" fill="#0a1020"/>
      <rect x="${X - 10}" y="${Y - 10}" width="${W + 20}" height="${H + 18}" rx="2" fill="#3e444c"/>
      <rect x="${X - 6}" y="${Y - 6}" width="${W + 12}" height="${H + 10}" rx="1.5" fill="#575e67"/>
      <rect x="${X}" y="${Y}" width="${W}" height="${H}" fill="#2a2f35"/>
      <g clip-path="url(#rwclip)"><rect class="rw-in" x="${X}" y="${Y}" width="${W}" height="${H}" fill="#4a3d33"/><rect class="rw-in rw-in2" x="${X}" y="${Y + H * .55}" width="${W}" height="${H * .45}" fill="#33291f"/>
        <!-- pièce vue par l'ouverture : plafond en pente et suspension allumée, pour ne pas confondre avec un store -->
        <path d="M${X} ${Y}h${W}l-${W * .18} ${H * .2}h-${W * .64}z" fill="#000" opacity=".25"/>
        <path d="M${X + W / 2} ${Y + H * .2}v${H * .12}" stroke="#1d1814" stroke-width="1"/><circle cx="${X + W / 2}" cy="${Y + H * .36}" r="7" fill="#ffd98a" opacity=".35"/><path d="M${X + W / 2 - 5} ${Y + H * .36}h10l-2 -4h-6z" fill="#ffcf7a"/></g>
      <g class="rw-sash">
        <rect x="${X}" y="${Y}" width="${W}" height="${H}" fill="var(--sc)"/>
        <rect x="${X + 4}" y="${Y + 4}" width="${W - 8}" height="${H - 8}" fill="url(#rwrefl)"/>
        <rect class="night" x="${X + 4}" y="${Y + 4}" width="${W - 8}" height="${H - 8}" fill="#1b2a55"/>
        <path d="M${X + 10} ${Y + H - 10}L${X + W - 30} ${Y + 8}h12L${X + 20} ${Y + H - 10}z" fill="#fff" opacity=".35"/>
        <rect x="${X}" y="${Y}" width="${W}" height="7" fill="#3e444c"/><rect x="${X + W / 2 - 12}" y="${Y + 1.5}" width="24" height="3" rx="1.5" fill="#22262b"/>
        <rect x="${X}" y="${Y + H - 3}" width="${W}" height="3" fill="#7b838d"/>
      </g>
      <g clip-path="url(#rwclip)"><g class="rw-blind">${[...Array(16)].map((_, k) => `<rect x="${X}" y="${Y + k * 6}" width="${W}" height="6" fill="#3a3f46" stroke="#22262b" stroke-width=".5"/>`).join('')}</g></g>
      <rect x="${X - 10}" y="${Y - 14}" width="${W + 20}" height="8" rx="2" fill="#3e444c"/>
      <circle class="led" cx="${X + W + 4}" cy="${Y - 10}" r="1.8"/>
      <g class="pg-drops" stroke="#e7f2ff" stroke-width="1" opacity=".85">${drops}</g>
      ${ARROW(X + W / 2, Y + H + 20)}`;
  };

  /* ---- fenêtre à deux vantaux : façade enduite, cadre PVC, deux battants qui s'ouvrent vers l'intérieur (redessinés par JS à chaque image), pièce vue par l'ouverture ---- */
  const WN = { X: 46, Y: 24, W: 108, H: 112 };
  // point du vantail : side -1 = vantail de gauche (charnière à gauche), 1 = vantail de droite ; u de 0 (charnière) à 1 (bord libre), v de 0 (haut) à 1 (bas)
  // à l'ouverture le bord libre s'éloigne (largeur × cos) et rapetisse un peu (perspective)
  // t de 0 à 1 : le vantail de droite bascule vers l'intérieur par le haut (oscillo-battant), charnière en bas
  const wnSash = (a, t = 0) => {
    const { X, Y, W, H } = WN, ang = a / 100 * 72 * Math.PI / 180, ca = Math.cos(ang), sa = Math.sin(ang), hw = W / 2, cy = Y + H / 2;
    const out = [-1, 1].map((side) => {
      const hx = side < 0 ? X : X + W, dir = side < 0 ? 1 : -1, k = side > 0 ? t : 0;
      const P = (u, v) => `${(hx + dir * (u + (.5 - u) * .2 * k * (1 - v)) * hw * ca).toFixed(1)},${(cy + (v - .5) * H * (1 - .17 * u * sa) + .11 * H * k * (1 - v)).toFixed(1)}`;
      const R = (u0, v0, u1, v1) => [P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)].join(' ');
      const shade = (1 - .45 * sa - .16 * k).toFixed(2);
      return `<g><polygon points="${R(0, 0, 1, 1)}" fill="var(--sc)" stroke="#aeb4bb" stroke-width=".8"/>
        <polygon points="${R(.09, .06, .91, .94)}" fill="url(#wnrefl)" stroke="#8d949b" stroke-width=".7"/>
        <polygon class="night" points="${R(.09, .06, .91, .94)}" fill="#1b2a55"/>
        <polygon points="${[P(.16, .06), P(.38, .06), P(.2, .94), P(.1, .94)].join(' ')}" fill="#fff" opacity=".32"/>
        <polygon points="${[P(.46, .06), P(.54, .06), P(.36, .94), P(.28, .94)].join(' ')}" fill="#fff" opacity=".2"/>
        <polygon points="${R(.935, .42, .985, .6)}" fill="#c9ced4" stroke="#7d858d" stroke-width=".7"/>
        <polygon points="${R(0, 0, 1, 1)}" fill="#000" opacity="${(1 - shade).toFixed(2)}"/></g>`;
    });
    return out.join('');
  };
  const WINDOW = () => {
    const { X, Y, W, H } = WN, drops = [...Array(28)].map((_, k) => { const x = (k * 37.3) % 210, y = (k * 23) % 172; return `<line x1="${x.toFixed(1)}" y1="${y}" x2="${(x - 2).toFixed(1)}" y2="${y + 8}"/>`; }).join('');
    const lines = [...Array(14)].map((_, k) => `<path d="M0 ${(12 + k * 12.4).toFixed(1)}h200" stroke="#d3ccbd" stroke-width=".5" opacity=".7"/>`).join('');
    return `<defs><linearGradient id="wnrefl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bfe0f6"/><stop offset=".5" stop-color="#eef7fd"/><stop offset="1" stop-color="#8fc2e6"/></linearGradient>
      <linearGradient id="wnwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ece6d9"/><stop offset="1" stop-color="#ddd5c4"/></linearGradient></defs>
      <rect width="200" height="172" fill="url(#wnwall)"/>${lines}
      <rect x="0" y="162" width="200" height="10" fill="#8d8a80"/><rect x="0" y="162" width="200" height="2" fill="#a6a398"/>
      <rect class="pg-dim" x="0" y="0" width="200" height="172" fill="#0a1020"/>
      <rect x="${X - 9}" y="${Y - 9}" width="${W + 18}" height="${H + 16}" rx="2" fill="#dfe3e8" stroke="#b4bac1" stroke-width=".8"/>
      <rect x="${X - 4}" y="${Y - 4}" width="${W + 8}" height="${H + 8}" fill="#f3f5f7" stroke="#c4c9cf" stroke-width=".7"/>
      <rect x="${X}" y="${Y}" width="${W}" height="${H}" fill="#2a2f35"/>
      <rect class="rw-in" x="${X}" y="${Y}" width="${W}" height="${H}" fill="#4a3d33"/><rect class="rw-in rw-in2" x="${X}" y="${Y + H * .62}" width="${W}" height="${H * .38}" fill="#33291f"/>
      <!-- pièce vue par l'ouverture : tringle à rideau, rideau et suspension allumée -->
      <rect x="${X}" y="${Y + 4}" width="${W}" height="2" fill="#2a2018"/><path d="M${X} ${Y + 6}q10 ${H * .45} 5 ${H * .62}h-5z" fill="#7b5a3e" opacity=".85"/><path d="M${X + W} ${Y + 6}q-10 ${H * .45} -5 ${H * .62}h5z" fill="#7b5a3e" opacity=".85"/>
      <path d="M${X + W / 2} ${Y + 6}v${H * .16}" stroke="#1d1814" stroke-width="1"/><circle cx="${X + W / 2}" cy="${Y + H * .28}" r="8" fill="#ffd98a" opacity=".3"/><path d="M${X + W / 2 - 6} ${Y + H * .28}h12l-2 -5h-8z" fill="#ffcf7a"/>
      <g class="wn-sash"></g>
      <rect x="${X + W / 2 - 1.5}" y="${Y}" width="3" height="${H}" fill="#e6e9ed" stroke="#b4bac1" stroke-width=".5"/>
      <rect x="${X - 14}" y="${Y + H + 7}" width="${W + 28}" height="7" rx="1.5" fill="#cfd3d8" stroke="#a9afb6" stroke-width=".7"/><rect x="${X - 14}" y="${Y + H + 14}" width="${W + 28}" height="3" fill="#000" opacity=".12"/>
      <circle class="led" cx="${X + W + 2}" cy="${Y - 6}" r="1.8"/>
      <g class="pg-drops" stroke="#e7f2ff" stroke-width="1" opacity=".85">${drops}</g>
      ${ARROW(X + W / 2, Y + H + 28)}`;
  };

  // couleur du tablier / des lamelles / des vantaux par défaut, et motifs de nom pour l'éditeur
  // Les commandes sont des repères visuels. Seule la cover fournit l'état et reçoit les actions.

  const SHELLY_COVERS={shelly_pro_dual_cover_pm:'Shelly Pro Dual Cover / Shutter PM',shelly_shutter_gen3:'Shelly Shutter Gen3',shelly_plus_2pm_cover:'Shelly Plus 2PM (cover profile)',shelly_2pm_gen3_cover:'Shelly 2PM Gen3 (cover profile)',shelly_2pm_gen4_cover:'Shelly 2PM Gen4 (cover profile)',shelly_pro_2pm_cover:'Shelly Pro 2PM (cover profile)',shelly_25_gen1_cover:'Shelly 2.5 (cover profile)',shelly_2_gen1_cover:'Shelly 2 (cover profile)'};
  const shellyCoverModel='shelly_pro_dual_cover_pm';
  const isShellyCover=(model)=>Object.hasOwn(SHELLY_COVERS,model);
  const shellyCoverRelayArt=(model,view)=>{
    const side=view==='side',g4=model==='shelly_2pm_gen4_cover',plus=model==='shelly_plus_2pm_cover',legacy=model==='shelly_25_gen1_cover',pro=model==='shelly_pro_2pm_cover';
    if(model==='shelly_2_gen1_cover')return `<g class="shelly-cover" data-view="${side?'side':'front'}" transform="translate(204 47)" aria-hidden="true"><g transform="${side?'matrix(.87 .05 0 .92 0 2)':'translate(0 0)'}">${side?'<path d="M15 5l12 -4h42l8 8v55l-8 11H27Z" fill="#222629"/>':''}<path d="M15 5Q34 -1 53 5L63 12V62L53 70Q34 76 15 70L5 62V12Z" fill="#34383a" stroke="#17191b"/><rect x="14" y="8" width="40" height="8" rx="1" fill="#141617"/><rect x="25" y="62" width="18" height="6" rx="1" fill="#141617"/><rect x="13" y="20" width="42" height="38" rx="2" fill="#55595b"/><text x="34" y="39" font-size="8" text-anchor="middle" fill="#eee" font-weight="bold">Shelly 2</text><text x="34" y="48" font-size="5" text-anchor="middle" fill="#ddd">SHSW-21</text></g></g>`;
    if(pro)return `<g class="shelly-cover" data-view="${side?'side':'front'}" transform="translate(219 25)" aria-hidden="true"><g transform="${side?'matrix(.87 .05 0 .93 0 2)':'translate(0 0)'}">${side?'<rect x="13" y="1" width="32" height="116" rx="2" fill="#171a1c"/>':''}<rect x="2" y="5" width="32" height="116" rx="2.5" fill="#303337" stroke="#151618"/><rect x="4" y="5" width="28" height="15" fill="#38845c"/><rect x="3" y="31" width="30" height="72" fill="#282b2e"/><text x="18" y="73" text-anchor="middle" font-size="7" font-style="italic" fill="#eee">Shelly</text><text x="18" y="84" text-anchor="middle" font-size="5" fill="#ccc">Pro 2PM</text><rect x="4" y="106" width="28" height="12" fill="#216ca6"/></g></g>`;
    return `<g class="shelly-cover" data-view="${side?'side':'front'}" transform="translate(204 47)" aria-hidden="true">
      <g transform="${side?'matrix(.87 .05 0 .92 0 2)':'translate(0 0)'}">
      ${side?'<path d="M7 5l12 -7h57v60l-18 19H18Z" fill="#1c2025"/>':''}
      <path d="M7 4H61Q65 4 65 9V58L51 74H17L3 58V9Q3 4 7 4Z" fill="#292d31" stroke="#141619"/>
      <rect x="5" y="3" width="58" height="16" rx="2" fill="${g4?'#a4a8ab':plus||legacy?'#217bc5':'#1d2025'}"/>
      ${Array.from({length:7},(_,i)=>`<circle cx="${9+i*8.3}" cy="11" r="2.8" fill="#b5b8bb" stroke="#686c71" stroke-width=".7"/>`).join('')}
      <text x="34" y="36" font-size="5.4" text-anchor="middle" fill="#ddd">${model==='shelly_shutter_gen3'?'Shutter':legacy?'2.5':plus?'Plus 2PM':'2PM '+(g4?'Gen4':'Gen3')}</text>
      <text x="34" y="65" font-size="12" text-anchor="middle" font-style="italic" font-weight="bold" fill="#f0f0f0">Shelly</text></g></g>`;
  };

  const shellyCoverArt = (view) => `<g class="shelly-cover" data-view="${view==='side'?'side':'front'}" transform="translate(204 25)" aria-hidden="true">
    ${view==='side'?'<path d="M2 2L15 -5H72V106L58 121H2Z" fill="#1b1d20" stroke="#555"/>':''}
    <g transform="${view==='side'?'matrix(.88 .06 0 .94 -1 1)':'translate(0 0)'}">
    <rect x="2" y="0" width="63" height="122" rx="2.5" fill="#242629" stroke="#4a4b4d"/>
    <rect x="4" y="4" width="59" height="15" fill="#17191c"/>
    ${Array.from({length:5},(_,i)=>`<circle cx="${10+i*11}" cy="11" r="3.2" fill="#111214" stroke="#66686b" stroke-width=".5"/>`).join('')}
    <rect x="0" y="21" width="65" height="82" rx="2" fill="#212325" stroke="#535458"/>
    <rect x="12" y="29" width="47" height="53" rx="1" fill="#121619" stroke="#393e41"/>
    <path d="M14 30H58V80H14Z" fill="#848a8a" opacity=".08"/>
    <text x="8" y="77" transform="rotate(-90 8 77)" text-anchor="middle" font-size="8.3" font-style="italic" fill="#e0e0df">Shelly</text>
    ${['⌃','⌄','OK'].map((v,i)=>`<g><rect x="${14+i*15}" y="86" width="13" height="9" rx="1.4" fill="#34363a"/><text x="${20.5+i*15}" y="92.5" font-size="5.5" text-anchor="middle" fill="#bbb">${v}</text></g>`).join('')}
    <rect x="4" y="105" width="59" height="14" fill="#141618"/>
    ${Array.from({length:5},(_,i)=>`<circle cx="${10+i*11}" cy="112" r="3" fill="#0e1012" stroke="#595b5e" stroke-width=".5"/>`).join('')}
    </g></g>`;
  const WAVE_COVERS=Object.freeze({"shelly_wave_pro_shutter_lr":{"label":"Wave Pro Shutter LR","type":"cover","shape":"pro","case":"#282b2d","pm":true,"channels":1,"n":3,"codes":["QUSH-0A1P10US","QUSH-0A1P10EU"],"lr":true},"shelly_wave_shutter_eu_au":{"label":"Wave Shutter EU/AU","type":"cover","shape":"compact","case":"#222426","pm":true,"channels":1,"n":7,"codes":["QNSH-001P10EU","QNSH-001P10AU"],"lr":false},"shelly_wave_shutter_eu_lr":{"label":"Wave Shutter EU LR","type":"cover","shape":"compact","case":"#222426","pm":true,"channels":1,"n":7,"codes":["QLSH-001P10EU"],"lr":false},"shelly_wave_shutter_us":{"label":"Wave Shutter US (mesh/LR)","type":"cover","shape":"compact","case":"#222426","pm":true,"channels":1,"n":7,"codes":["QNSH-001P07US","QLSH-001P07US"],"lr":false}});
  const waveCover=c=>{const k=String(c?.model||"").toLowerCase();return Object.hasOwn(WAVE_COVERS,k)?WAVE_COVERS[k]:Object.values(WAVE_COVERS).find(m=>m.codes.some(x=>x.toLowerCase()===k))||null;};
  // Physically front-on, not an electrical diagram. The surrounding indicator is card telemetry,
  // not the printed LEDs or relay contacts. Regional aliases are documented separately.
  const wrModuleArt=(m,cx=84,cy=75,maxH=112)=>{
    const mini=m.shape==='mini',pro=m.shape==='pro'||m.shape==='pro3',wide=m.shape==='pro3',compact=m.shape==='compact',h=pro?maxH:mini?maxH*.71:maxH*.81,w=pro?h*(wide?53/96:19/94):h*(mini?35/29:42/37),x=cx-w/2,y=cy-h/2;
    const color=m.case,dark=color==='#222426'||color==='#282b2d'||color==='#4a4d50';
    const rect=(x,y,w,h,r,fill,stroke='none')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width=".55"/>';
    const text=(x,y,t,sz,fill)=>'<text x="'+x+'" y="'+y+'" fill="'+fill+'" text-anchor="middle" font-size="'+sz+'">'+t+'</text>';
    const screws=(start,yy,ww,n)=>Array.from({length:n},(_,i)=>{const sx=start+(i+.5)*ww/n,r=Math.min(3.7,ww/n*.32);return '<circle cx="'+sx+'" cy="'+yy+'" r="'+r+'" fill="#d5d8d9" stroke="#73787c" stroke-width=".5"/><path d="M'+(sx-r*.65)+' '+(yy-r*.45)+'l'+(r*1.3)+' '+(r*.9)+'" stroke="#7a7f82" stroke-width=".65"/>';}).join('');
    let art='';
    if(pro){
      const n=wide?6:2,terminalW=w*.86;
      if(m.lr)art+='<path d="M'+x+' '+(y+h*.36)+'q-8 -3 -9 -11v-23" fill="none" stroke="#383c41" stroke-width="1.7" stroke-linecap="round"/>';
      art+=rect(x,y,w,h,1.7,color,'#64696d')+rect(x+w*.07,y+1,terminalW,h*.14,1,'#38945e','#3c4b45')+screws(x+w*.07,y+h*.07,terminalW,n)+rect(x+w*.07,y+h*.86,terminalW,h*.13,1,'#2f8856','#535d55')+screws(x+w*.07,y+h*.92,terminalW,wide?6:2)+rect(x+w*.05,y+h*.23,w*.9,h*.58,1,dark?'#24272a':color,'#60656b');
      art+=text(cx,y+h*.53,'Shelly',wide?10:6.3,'#e5e8ea')+text(cx,y+h*.60,m.label.includes('3')?'Pro 3':m.label.includes('2PM')?'2PM':m.label.includes('1PM')?'1PM':m.label.includes('Shutter')?'Shutter':m.label.includes('Pro 2')?'Pro 2':'Pro 1',wide?6:4,'#e2e6e7');
      art+=Array.from({length:m.channels||1},(_,i)=>'<circle cx="'+(cx+(i-(Math.max(m.channels,1)-1)/2)*Math.min(10,w*.2))+'" cy="'+(y+h*.34)+'" r="1.0" fill="#5e6368"/>').join('');
      art+='<circle cx="'+cx+'" cy="'+(y+h*.72)+'" r="'+(wide?3.5:2.8)+'" fill="#555a5e" stroke="#777c80" stroke-width=".5"/>';
    }else{
      art=(compact?'<path d="M'+x+' '+y+'H'+(x+w)+'V'+(y+h*.76)+'L'+(x+w*.78)+' '+(y+h)+'H'+(x+w*.22)+'L'+x+' '+(y+h*.76)+'Z" fill="'+color+'" stroke="#626c74" stroke-width=".8"/>':rect(x,y,w,h,4,color,'#7a848d'));
      art+=rect(x+3,y+3,w-6,h*.20,2,'#e9ebeb','#a1a7ab')+screws(x+5,y+3+h*.1,w-10,m.n);
      art+=text(cx,y+h*.46,m.label.replace(/^Wave /,'').replace(/ \(mesh\/LR\)/,''),Math.min(7,w*.082),color==='#d7dadd'?'#343b41':'#f7f7f7');
      art+=text(cx,y+h*.72,'Shelly',Math.min(13,w*.15),color==='#d7dadd'?'#343b41':'#f7f7f7');
      art+='<path d="M'+(x+4)+' '+(y+h*.29)+'H'+(x+w-4)+'" fill="none" stroke="#fff" stroke-opacity=".27" stroke-width=".7"/>';
    }
    return art;
  };

  const waveCoverKnown=(s)=>!!s&&String(s.entity_id||'').startsWith('cover.')&&['open','closed','opening','closing'].includes(s.state)&&s.attributes?.assumed_state!==true;
  const wavePct=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<=100;
  const waveCoverCap=(s,bit)=>waveCoverKnown(s)&&Number.isInteger(s.attributes?.supported_features)&&s.attributes.supported_features>0&&(s.attributes.supported_features&bit)===bit;
  const waveCoverMeasure=s=>{const a=s?.attributes||{},raw=String(s?.state??'');if(!s||!String(s.entity_id||'').startsWith('sensor.')||(a.device_class&&a.device_class!=='power')||!['W','kW'].includes(a.unit_of_measurement)||!/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][-+]?\d+)?$/.test(raw))return NaN;const x=Number(raw)*(a.unit_of_measurement==='kW'?1000:1);return Number.isFinite(x)?x:NaN;};
  const WAVE_COVER_CSS=`
.wave-cover-front{pointer-events:none}
.wave-cover-compact{padding:6px}.wave-cover-compact .scene{max-width:calc(210px * var(--illus-scale,1))}
.wave-cover-pos,.wave-cover-tilt{transform-box:fill-box;transform-origin:left center;transition:transform .35s;fill:var(--sh-move)}
.wave-cover-pos{transform:scaleX(var(--wave-pos,0))}.wave-cover-tilt{transform:scaleX(var(--wave-tilt,0))}
.wave-cover-moving{opacity:0;fill:none;stroke:var(--sh-move);stroke-width:2.1;stroke-linecap:round}
.opening .wave-cover-up,.closing .wave-cover-down{opacity:1;animation:wave-cover-pulse 1.2s ease-in-out infinite alternate}
@keyframes wave-cover-pulse{to{opacity:.3}}
.wave-no-pos .wave-pos-track,.wave-no-pos .wave-cover-pos,.wave-no-tilt .wave-tilt-track,.wave-no-tilt .wave-cover-tilt{opacity:0}
.noanim .wave-cover-front *,.unavailable .wave-cover-front *,.unknown .wave-cover-front *{transition:none!important;animation:none!important}
@media(prefers-reduced-motion:reduce){.wave-cover-front *{transition:none!important;animation:none!important}}
`;
  const waveCoverArt=(m)=>'<g class="wave-cover-front" data-view="front" data-model="'+m.label+'" data-order-codes="'+m.codes.join(' ')+'">'+wrModuleArt(m,138,70,112)+'<path class="wave-cover-moving wave-cover-up" d="M212 70v-22m-6 6 6-6 6 6"/><path class="wave-cover-moving wave-cover-down" d="M212 70v22m-6 -6 6 6 6-6"/><rect class="wave-pos-track" x="96" y="139" width="84" height="4" rx="2" fill="#808890" opacity=".4"/><rect class="wave-cover-pos" x="96" y="139" width="84" height="4" rx="2"/><rect class="wave-tilt-track" x="96" y="151" width="84" height="3" rx="1.5" fill="#808890" opacity=".4"/><rect class="wave-cover-tilt" x="96" y="151" width="84" height="3" rx="1.5"/></g>';

  const sonoffCovers = {
    "sonoff_6920075743449": [
        "SONOFF MINI-ZBRBS-E",
        true,
        true
    ],
    "sonoff_6920075743432": [
        "SONOFF MINI-RBS-E",
        true,
        false
    ],
    "sonoff_6920075743333": [
        "SONOFF MINI-ZBRBS",
        false,
        true
    ],
    "sonoff_6920075743180": [
        "SONOFF MINI-RBS",
        false,
        false
    ]
};
  const somfyKinds = ['roller_shutter', 'venetian_blind'];
  const somfyControl = (model) => {
    if (!['somfy_smoove_origin_io', 'somfy_situo_1_io'].includes(model)) return '';
    const wall = model === 'somfy_smoove_origin_io';
    return `<g class="somfy" transform="translate(237 86)" aria-hidden="true">
      <defs>
       <linearGradient id="shcase" x2=".8" y2="1"><stop stop-color="white"/><stop offset="1" stop-color="#d8dbe0"/></linearGradient>
       <pattern id="shdots" width="1.6" height="1.6" patternUnits="userSpaceOnUse"><circle cx=".6" cy=".6" r=".45" fill="#a8b0b7"/></pattern>
      </defs>
      ${wall ? `<rect x="-30" y="-29" width="62" height="62" rx="2" fill="#000" opacity=".15"/>
        <rect x="-31" y="-31" width="62" height="62" rx="2" fill="url(#shcase)" stroke="#b7bfc7"/>
        <rect x="-20" y="-21" width="40" height="40" rx="2" fill="#f4f6f9" stroke="#c2c8cc"/>
        <rect x="-20" y="-21" width="40" height="40" fill="url(#shdots)" opacity=".45"/>` :
        `<path d="M-16-59Q-16-63 0-63T16-59Q19 0 16 59Q16 63 0 63T-16 59Q-19 0-16-59" fill="url(#shcase)" stroke="#62686e"/>
        <rect x="-10" y="-54" width="20" height="109" rx="4" fill="white" stroke="#b4b8bd"/>
        <path d="M-10-48v-2q0-4 4-4H6q4 0 4 4v2" fill="#262c33"/>
        <path d="M-10 0h20" stroke="#92999f"/>
        <circle r="6.5" fill="white" stroke="#777"/>`}
      <g fill="none" stroke="#616774" stroke-width="1.6" stroke-linejoin="round">
        <path class="sh-up" d="M-3 ${wall ? -10 : -16}l3-4 3 4"/>
        <path class="sh-down" d="M-3 ${wall ? 8 : 16}l3 4 3-4"/>
      </g>
      <text y="1.4" font-size="5.5" text-anchor="middle" fill="#555b60" font-weight="bold">my</text>
      <circle class="led" cx="${wall ? -12 : 0}" cy="${wall ? -13 : 34}" r="1.35"/>
      <text y="${wall ? 26 : 48}" font-size="5" fill="#646a72" text-anchor="middle">somfy</text>
    </g>`;
  };

  const KINDS = {
    sliding_curtain: { color: '#b6a997', re: /curtain|drape|rideau|vorhang|cortina|tenda|gordijn/i, icon: 'mdi:curtains' },
    roller_shutter: { color: '#d5dbe1', re: /volet|shutter|roll|rollo|store/i, icon: 'mdi:window-shutter' },
    venetian_blind: { color: '#ece2cf', re: /venitien|vénitien|venetian|blind|jalousie|lamel|store/i, icon: 'mdi:blinds-horizontal' },
    swing_shutter: { color: '#4f7d5c', re: /volet|shutter|battant|persienne|swing/i, icon: 'mdi:window-shutter-open' },
    pergola: { color: '#d5dae0', re: /pergola|bioclim|lame|louvre|lamelle/i, icon: 'mdi:pergola' },
    double_awning: { color: '#c9bfa5', re: /double|autoport|pied|free|stand|sunsquare|store_banne|banne|awning/i, icon: 'mdi:umbrella-beach-outline' },
    awning: { color: '#b3a086', re: /store_banne|banne|awning|markise|toldo|tenda|luifel|markiza|markyza|store/i, icon: 'mdi:awning-outline' },
    roof_window: { color: '#4b525b', re: /velux|fenetre_toit|fenetre_de_toit|roof|skylight|dachfenster|tabatiere|fakro/i, icon: 'mdi:window-open-variant' },
    window: { color: '#f3f5f7', re: /fenetre|fenêtre|window|fenster|ventana|finestra|raam|okno|janela/i, icon: 'mdi:window-closed-variant' },
  };
  const TILES = [['position', 'mdi:arrow-expand-vertical', 'show_position'], ['tilt', 'mdi:rotate-3d-variant', 'show_tilt'],
    ['power', 'mdi:flash', 'show_power'], ['blind', 'mdi:window-shutter', 'show_blind'], ['rain', 'mdi:weather-pouring', 'show_rain'], ['wind', 'mdi:weather-windy', 'show_wind'], ['lux', 'mdi:white-balance-sunny', 'show_lux'], ['temperature', 'mdi:thermometer', 'show_temperature'], ['since', 'mdi:history', 'show_since']];

  const TILTED = /^(tilted|tilt|gekippt)$/i; // états texte d'une fenêtre basculée

  class ApplianceShutterCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'power', entity: 'cover+own',
        ...(/window|awning|pergola/.test(this.prototype.kind) ? { entity_rain: 'binary_sensor:rain_sensor' } : {}),
        ...(/awning|pergola/.test(this.prototype.kind) ? { entity_wind: 'sensor@wind_speed+one' } : {}),
        ...(/awning/.test(this.prototype.kind) ? { entity_lux: 'sensor@illuminance+one', entity_temperature: '$temperature' } : {}),
      };
    }

    // config exposée sous le nom standard : card-mod (findConfig) lit node.config / node._config

    get _config() { return this._c; }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { show_status: true, show_controls: true, show_slider: true, show_position: true, show_tilt: true, show_power: true, show_since: true,
        show_rain: true, show_wind: true, show_blind: true, show_lux: true, show_temperature: true, sun_entity: 'sun.sun', ...c };
      if (isShellyCover(this._c.model)) {
        for (const key of ['extra_controls','tap_action','hold_action','double_tap_action','entity_open','entity_close','entity_stop','entity_half','entity_state','entity_position','entity_blind','entity_light','entity_window','tilt_from_position','tilt_only']) delete this._c[key];
        if (!/^cover[.][a-z0-9_]+$/.test(this._c.entity)) delete this._c.entity;
      }
      if(waveCover(this._c)){for(const k of ['extra_controls','tap_action','hold_action','double_tap_action','entity_open','entity_close','entity_stop','entity_half','entity_state','entity_position','entity_blind','entity_light','entity_window','tilt_from_position','tilt_only'])delete this._c[k];if(!/^cover[.][a-z0-9_]+$/.test(this._c.entity||''))delete this._c.entity;}
      if (nativeShade(this._c,this.kind)) this._c={...this._c,extra_controls:[],extra_tiles:[]};
      if (nativeShade(this._c,this.kind)||Object.hasOwn(sonoffCovers,this._c.model)){this._c.extra_controls=[];this._c.extra_tiles=[];for(const key of ['tap_action','hold_action','double_tap_action','entity_open','entity_close','entity_stop','entity_half','entity_state','entity_position'])delete this._c[key];}
      // volet extérieur = la fenêtre elle-même : sans objet, on l'ignore (sinon bouton et tuile « Volet » en double)
      if (this._c.entity_blind && this._c.entity_blind === this._c.entity) delete this._c.entity_blind;
      // fenêtre de toit sans ouvrant motorisé, seulement un volet roulant (Velux solaire…) : les commandes pilotent le volet
      this._blindOnly = this.kind === 'roof_window' && !this._c.entity && !!this._c.entity_blind;
      // store vénitien « inclinaison seule » : ni montée ni descente, seulement l'angle des lames (curseur + préréglages)
      // tilt_from_position : moteur ordinaire (sans fonction d'inclinaison) branché sur le cordon d'inclinaison (Aqara E1…) :
      // la position de la cover (0-100) sert d'angle des lames ; implique l'inclinaison seule
      this._tiltFromPos = this.kind === 'venetian_blind' && !!this._c.tilt_from_position;
      this._tiltOnly = this.kind === 'venetian_blind' && (!!this._c.tilt_only || this._tiltFromPos);
      this._assume = undefined;
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 6; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) {
      // pergola : libellés au féminin (« Ouverte », « Fermée ») et « Lames » au lieu de « Position »
      const L = T[this._lang()], pre = { pergola: 'pg_', roof_window: 'rw_', window: 'rw_', awning: 'aw_', double_awning: 'aw_' }[this.kind], pk = pre ? `${pre}${k}` : null;
      return (pk && (L[pk] ?? T.en[pk])) ?? L[k] ?? T.en[k] ?? k;
    }
    // libellé perso (option labels) sinon traduction
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    get _aw() { return this.kind === 'awning' || this.kind === 'double_awning'; }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass.states[id]; }
    _num(id) { return window.applianceNum(this._st(id)); }
    _watts(id) {
      if(waveCover(this._c))return this._dvIn&&this._dvIn.entity_power!==id?NaN:waveCoverMeasure(this._st(id));
      if (isShellyCover(this._c.model)) {
        if ((this._dvIn && this._dvIn.entity_power!==id)||!/^sensor[.][a-z0-9_]+$/.test(id)) return NaN;
        const s=this._st(id),a=s?.attributes||{},u=a.unit_of_measurement,raw=String(s?.state??'').trim();
        if ((a.device_class!=null&&a.device_class!=='power')||!['W','kW'].includes(u)||!(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(raw)))return NaN;
        const n=Number(raw)*(u==='kW'?1000:1);return Number.isFinite(n)?n:NaN;
      }
      const v = this._num(id); return /^kw$/i.test(this._unit(id, 'W')) ? v * 1000 : v;
    }
    _unit(id, d) { const s = this._st(id); return (s && s.attributes && s.attributes.unit_of_measurement) || d; }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    // vitesse du vent en km/h, quelle que soit l'unité du capteur (m/s, mph, nœuds)
    _windKmh() {
      const id = this._c.entity_wind, v = this._num(id); if (isNaN(v)) return NaN;
      const u = String(this._unit(id, 'km/h')).toLowerCase().replace(/\s/g, '');
      return /^(m\/s|ms)$/.test(u) ? v * 3.6 : /mph|mi\/h/.test(u) ? v * 1.609 : /^(kn|kt|kts|knots?)$/.test(u) ? v * 1.852 : v;
    }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    _since(s) {
      const t = s && Date.parse(s.last_changed); if (!t) return '--';
      const sec = Math.max(0, (Date.now() - t) / 1000);
      const [n, u] = sec < 45 ? [0, 'second'] : sec < 3600 ? [Math.max(1, sec / 60), 'minute'] : sec < 86400 ? [sec / 3600, 'hour'] : [sec / 86400, 'day'];
      // durée courte (« 12 min », « 3 h ») : la tuile s'appelle déjà « Depuis » ; « maintenant » sous 45 s
      try { return n ? new Intl.NumberFormat(this._lang(), { style: 'unit', unit: u, unitDisplay: 'short' }).format(Math.floor(n)) : new Intl.RelativeTimeFormat(this._lang(), { numeric: 'auto' }).format(0, 'second'); }
      catch (e) { return `${Math.floor(n)} ${u[0]}`; }
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const wc=somfyKinds.includes(this.kind)?waveCover(this._c):null;
      const control = somfyKinds.includes(this.kind) ? (wc?waveCoverArt(wc):isShellyCover(this._c.model)?(this._c.model===shellyCoverModel?shellyCoverArt(this._c.view):shellyCoverRelayArt(this._c.model,this._c.view)):somfyControl(this._c.model)) : '';
      this._rs = !wc&&this.kind === 'roller_shutter' ? rsModel(this._c) : null; this._winA = null;
      const vh = (this._rs && this._rs.door) || (this.kind === 'roller_shutter' && this._c.same_height === true) ? 194 : 172; // porte, ou same_height : dessin plus haut (le mur descend, la fenêtre garde sa taille)
      const swing = this.kind === 'swing_shutter', pergola = this.kind === 'pergola', roof = this.kind === 'roof_window', win = this.kind === 'window', awning = this.kind === 'awning' || this.kind === 'double_awning', dbl = this.kind === 'double_awning', curtain = this.kind === 'sliding_curtain';
      root.innerHTML = `<style>${CSS}${wc?WAVE_COVER_CSS:''}</style><ha-card>
        <div class="head"><div class="title" id="shtitle"></div><div class="badge" id="shbadge"></div></div>
        <div class="scene${control ? ' somfy-view' : swing ? ' sw' : pergola || awning ? ' pg' : ''}"><svg viewBox="${control ? `0 0 276 ${vh}` : dbl ? '50 70 1338 930' : pergola || awning ? '0 0 240 180' : `0 0 200 ${vh}`}" role="img" aria-label="${esc(this._c.name || this._t(this.kind))}">${DEFS}${wc?'':pergola ? PERGOLA() : dbl ? DAWNING() : awning ? AWNING() : roof ? ROOF() : win ? WINDOW() : SVGS[this.kind](this._c)}${control}</svg>
          ${swing ? `<div class="leaf l mv">${LEAF(false)}</div><div class="leaf r mv">${LEAF(true)}</div>` : ''}</div>
        ${(wc||isShellyCover(this._c.model))?'<div class="shelly-layout-controls">':''}<div class="rng ps" id="shpos"><span></span><input type="range" min="0" max="100" step="1"></div>
        <div class="rng tl" id="shtilt"><span></span><input type="range" min="0" max="100" step="1"></div>
        <div class="ctl" id="shpre">${this._tiltPresets().map((v) => `<button data-tilt="${v}"><span>${v} %</span></button>`).join('')}</div>
        <div class="ctl" id="shtbt">
          <button data-k="open" data-a="open_cover_tilt"><ha-icon icon="mdi:blinds-open"></ha-icon><span></span></button>
          <button data-k="stop" data-a="stop_cover_tilt"><ha-icon icon="mdi:stop"></ha-icon><span></span></button>
          <button data-k="close" data-a="close_cover_tilt"><ha-icon icon="mdi:blinds-horizontal-closed"></ha-icon><span></span></button>
        </div>
        <div class="ctl" id="shctl">
          <button data-a="open"><ha-icon icon="${curtain ? 'mdi:arrow-expand-horizontal' : awning ? 'mdi:arrow-expand-down' : 'mdi:arrow-up'}"></ha-icon><span></span></button>
          <button data-a="half"><ha-icon icon="mdi:arrow-collapse-vertical"></ha-icon><span></span></button>
          <button data-a="stop"><ha-icon icon="mdi:stop"></ha-icon><span></span></button>
          <button data-a="close"><ha-icon icon="${curtain ? 'mdi:arrow-collapse-horizontal' : awning ? 'mdi:arrow-collapse-up' : 'mdi:arrow-down'}"></ha-icon><span></span></button>
          ${pergola || awning ? '<button data-a="light"><ha-icon icon="mdi:led-strip-variant"></ha-icon><span></span></button>' : ''}
          ${roof ? '<button data-a="blind"><ha-icon icon="mdi:window-shutter"></ha-icon><span></span></button>' : ''}
        </div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${curtain && k === 'position' ? 'mdi:arrow-expand-horizontal' : ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      ${(wc||isShellyCover(this._c.model))?'</div>':''}</ha-card>`;
      if (curtain) root.getElementById('shctl').after(root.getElementById('shpos'));
      if(wc)root.querySelector('.scene').addEventListener('click',()=>this._more(this._main()));else if(!isShellyCover(this._c.model))window.applianceBindIllus(this, root.querySelector('.scene'), () => this._more(this._main()));
      root.querySelectorAll('#shctl button').forEach((b) => b.addEventListener('click', () => {
        if (b.dataset.a === 'blind') {
          const id = this._c.entity_blind; if (!this._hass || !id) return;
          this._hass.callService('cover', this._blindDown > 0 ? 'open_cover' : 'close_cover', { entity_id: id }); return;
        }
        if (b.dataset.a === 'light') { if (this._hass && this._c.entity_light) this._hass.callService('homeassistant', 'toggle', { entity_id: this._c.entity_light }); return; }
        if (b.dataset.a === 'half') { this._half(); return; }
        // invert_buttons : moteur câblé à l'envers, « Ouvrir » ferme la cover et inversement (le dessin et la position ne changent pas)
        const a = this._c.invert_buttons ? { open: 'close', close: 'open' }[b.dataset.a] || b.dataset.a : b.dataset.a;
        // dispositifs indépendants : un bouton / script / interrupteur par commande (volets sans entité cover, ou commandes à part)
        const own = this._c['entity_' + a];
        if (own && ['open', 'close', 'stop'].includes(a)) { this._fire(own, a); this._remember(a); return; }
        if (this._hass && this._main()&&this._combinedCoverTarget({open:1,close:2,stop:8}[a]||0)) this._hass.callService('cover', `${a}_cover`, { entity_id: this._main() });
      }));
      root.querySelector('#shpos input').addEventListener('change', (e) => {
        if (!this._hass||!this._combinedCoverTarget(this._tiltDriven?128:4)||wc&&(!wavePct(Number(e.target.value))||!wavePct(this._st(this._c.entity)?.attributes?.current_position))) return;
        const v = this._c.invert ? 100 - Number(e.target.value) : Number(e.target.value);
        // pergola pilotée par l'inclinaison des lames
        if (this._tiltDriven) this._hass.callService('cover', 'set_cover_tilt_position', { entity_id: this._c.entity, tilt_position: v });
        else this._hass.callService('cover', 'set_cover_position', { entity_id: this._main(), position: this._blindOnly ? Number(e.target.value) : v });
      });
      // préréglages d'inclinaison (0 % = lames fermées, 50 % = mi-ouvertes, 100 % = refermées dans l'autre sens)
      root.querySelectorAll('#shpre button').forEach((b) => b.addEventListener('click', () => {
        this._setTilt(Number(b.dataset.tilt));
      }));
      // cover sans set_cover_tilt_position : commandes d'inclinaison ouvrir / stop / fermer
      root.querySelectorAll('#shtbt button').forEach((b) => b.addEventListener('click', () => {
        // angle porté par la position : ouvrir / stop / fermer la cover elle-même
        if (this._hass&&this._combinedCoverTarget(this._tiltFromPos?({open:1,close:2,stop:8}[b.dataset.k]||0):({open:16,close:32,stop:64}[b.dataset.k]||0))) this._hass.callService('cover', this._tiltFromPos ? `${b.dataset.k}_cover` : b.dataset.a, { entity_id: this._c.entity });
      }));
      root.querySelector('#shtilt input').addEventListener('change', (e) => {
        this._setTilt(Number(e.target.value));
      });
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const k = el.dataset.k; this._more({ position: this._c.entity_position, power: this._c.entity_power, rain: this._c.entity_rain, wind: this._c.entity_wind, blind: this._c.entity_blind, lux: this._c.entity_lux, temperature: this._c.entity_temperature }[k] || this._c.entity);
      }));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true; this._pos = null; this._ang = null;
    }

    // règle l'angle des lames : set_cover_tilt_position, ou set_cover_position quand l'angle est porté par la position (invert respecté)
    _setTilt(v) {
      if (!this._hass||!this._combinedCoverTarget(this._tiltFromPos?4:128)||waveCover(this._c)&&(!wavePct(v)||!wavePct(this._st(this._c.entity)?.attributes?.current_tilt_position))) return;
      if (this._tiltFromPos) this._hass.callService('cover', 'set_cover_position', { entity_id: this._c.entity, position: this._c.invert ? 100 - v : v });
      else this._hass.callService('cover', 'set_cover_tilt_position', { entity_id: this._c.entity, tilt_position: v });
    }

    // valeurs des boutons d'inclinaison : option tilt_presets (nombres 0-100), sinon 0 / 25 / 50 / 75 / 100
    _tiltPresets() {
      const l = Array.isArray(this._c.tilt_presets) ? this._c.tilt_presets.map(Number).filter((n) => isFinite(n)).map((n) => Math.max(0, Math.min(100, Math.round(n)))) : [];
      return l.length ? [...new Set(l)] : [0, 25, 50, 75, 100];
    }

    // commande par un dispositif : bouton (press), script / scène / interrupteur (turn_on), cover (open_cover)
    // a = commande demandée (open / close / stop / half) : pour une entité cover, close → close_cover, stop → stop_cover (sinon open_cover)
    _fire(id, a) {
      const h = this._hass; if (!h || !id) return;
      const d = id.split('.')[0];
      if (d === 'button' || d === 'input_button') h.callService(d, 'press', { entity_id: id });
      else if (d === 'cover') h.callService('cover', a === 'close' ? 'close_cover' : a === 'stop' ? 'stop_cover' : 'open_cover', { entity_id: id });
      else h.callService(['script', 'scene', 'switch', 'input_boolean'].includes(d) ? d : 'homeassistant', 'turn_on', { entity_id: id });
    }
    // volet commandé seulement par des dispositifs, sans cover ni capteur : l'état affiché est celui de la dernière commande
    _cmdOnly() { const c = this._c; return !this._main() && !c.entity_state && !c.entity_position && !!(c.entity_open || c.entity_close || c.entity_half); }
    _memKey() { const c = this._c; return `appliance-shutter:${c.entity_open || ''}|${c.entity_close || ''}|${c.entity_half || ''}`; }
    _remember(a) {
      if (!this._cmdOnly() || !['open', 'close', 'half'].includes(a)) return;
      this._assume = a; this._assumeAt = Date.now();
      try { localStorage.setItem(this._memKey(), a); } catch (e) { /* stockage indisponible */ }
      this._render();
    }
    // position mi-ouvert : entity_half (bouton / script), sinon set_cover_position à half_position (la cover doit savoir se placer)
    _half() {
      const c = this._c;
      if (c.entity_half&&!waveCover(c)&&!isShellyCover(c.model)) { this._fire(c.entity_half); this._remember('half'); return; }
      const hp = Number(c.half_position);
      if (this._hass && this._main() && isFinite(hp)&&this._combinedCoverTarget(4)&&(!waveCover(c)||(wavePct(hp)&&wavePct(this._st(c.entity)?.attributes?.current_position)))) this._hass.callService('cover', 'set_cover_position', { entity_id: this._main(), position: c.invert ? 100 - hp : hp });
    }
    // entité pilotée par les boutons et le curseur : l'ouvrant, ou le volet en mode « volet seul »
    _waveCoverTarget(bit){const c=this._c;if(!waveCover(c))return true;return c.show_controls!==false&&bit>0&&(!this._dvIn||this._dvIn.entity===c.entity)&&waveCoverCap(this._st(c.entity),bit);}
    _shellyTarget(bit) {
      if (!isShellyCover(this._c.model)) return true;
      const c=this._c,id=c.entity,s=this._st(id),sf=s?.attributes?.supported_features;
      return c.show_controls!==false && (!this._dvIn || this._dvIn.entity===id)
        && /^cover[.][a-z0-9_]+$/.test(id) && ['open','closed','opening','closing'].includes(s?.state)
        && s?.attributes?.assumed_state!==true && Number.isInteger(sf) && sf>0 && bit>0 && (sf&bit)===bit;
    }
    _combinedCoverTarget(bit){return this._waveCoverTarget(bit)&&this._shellyTarget(bit);}
    _main() { return this._c.entity || (this._blindOnly ? this._c.entity_blind : ''); }

    // fenêtre oscillo-battante (#1209) : true basculée, false non, null capteur absent ou indisponible
    // entity_tilt est un angle en degrés (au-dessus de tilt_threshold), un binary_sensor ou un état texte
    _tilted() {
      const c = this._c, s = this._st(c.entity_tilt), v = s ? String(s.state) : '';
      if (!s || /^(unavailable|unknown|)$/i.test(v)) return null;
      if (TILTED.test(v) || /^(on|true)$/i.test(v)) return true;
      const n = this._num(c.entity_tilt), th = c.tilt_threshold == null || c.tilt_threshold === '' ? NaN : Number(c.tilt_threshold);
      return !isNaN(n) && Math.abs(n) > (th >= 0 ? th : 2);
    }

    _compute() {
      const r = this._computeState(), c = this._c;
      if (this.kind !== 'window' || /ing$/.test(r.st)) return r;
      // un capteur à trois états qui annonce lui-même « basculée » prime sur tout le reste
      if ([c.entity_state, c.entity].some((id) => { const s = this._st(id); return s && TILTED.test(s.state); })) return { ...r, st: 'tilted' };
      if (!c.entity_tilt) return r;
      const t = this._tilted();
      if (c.entity || c.entity_state || c.entity_position) return t && (r.st === 'open' || r.st === 'partial') ? { ...r, st: 'tilted' } : r;
      // entity_tilt seul : il donne aussi l'état de la fenêtre
      const s = this._st(c.entity_tilt), open = !!s && /^(open|opened)$/i.test(s.state);
      return { ...r, st: t == null ? 'unavailable' : t ? 'tilted' : open ? 'open' : 'closed', pos: open ? 100 : 0, known: false, s };
    }

    _computeState() {
      const c = this._c;
      if (this._blindOnly) {
        // fenêtre dessinée fermée ; l'état affiché est celui du volet (voir _render)
        const b = this._st(c.entity_blind), ok = !!b && !/^(unavailable|unknown)$/i.test(String(b.state));
        this._tiltDriven = false;
        return { st: ok ? 'closed' : 'unavailable', pos: 0, known: true, tilt: NaN, s: b };
      }
      const s = this._st(c.entity);
      if(waveCover(c)){
        const good=(!this._dvIn||this._dvIn.entity===c.entity)&&waveCoverKnown(s),raw=s?.attributes?.current_position,rt=s?.attributes?.current_tilt_position,known=good&&wavePct(raw),tilt=good&&wavePct(rt)?rt:NaN;
        let st=good?s.state:s?.state==='unknown'?'unknown':'unavailable',pos=known?(c.invert?100-raw:raw):0;
        if(good&&c.invert&&['opening','closing'].includes(st))st=st==='opening'?'closing':'opening';
        if(known&&!['opening','closing'].includes(st))st=pos===0?'closed':pos===100?'open':'partial';
        return {st,pos,known,tilt,s:good?s:null,sensed:false};
      }
      if (isShellyCover(c.model)) {
        const raw=s?.attributes?.current_position, rt=s?.attributes?.current_tilt_position;
        const good=(!this._dvIn||this._dvIn.entity===c.entity)&&/^cover[.][a-z0-9_]+$/.test(c.entity||'')&&['open','closed','opening','closing'].includes(s?.state) && s?.attributes?.assumed_state!==true;
        const known=good&&wavePct(raw);
        const tilt=good&&wavePct(rt)?rt:NaN;
        let st=good?s.state:s?.state==='unknown'?'unknown':'unavailable';
        let pos=known?raw:0;
        if(c.invert&&good&&['opening','closing'].includes(st))st=st==='opening'?'closing':'opening';
        if(known&&c.invert)pos=100-pos;
        if (known && !['opening','closing'].includes(st)) st=pos===0?'closed':pos===100?'open':'partial';
        return {st,pos,known,tilt,s:good?s:null,sensed:false};
      }
      let st = 'unavailable', pos = NaN, tilt = NaN;
      // unknown : HA ne connaît pas l'état (ex. après redémarrage), mais la cover reste pilotable
      if (s && /^unknown$/i.test(String(s.state))) {
        st = 'unknown';
      } else if (s && !/^(unavailable|unknown)$/i.test(String(s.state))) {
        const v = String(s.state).toLowerCase(), a = s.attributes || {};
        st = ['open', 'closed', 'opening', 'closing'].includes(v) ? v : /^(on|true|1)$/.test(v) ? 'open' : 'closed';
        if (a.current_position != null && isFinite(Number(a.current_position))) pos = Math.max(0, Math.min(100, Number(a.current_position)));
        if (a.current_tilt_position != null && isFinite(Number(a.current_tilt_position))) tilt = Math.max(0, Math.min(100, Number(a.current_tilt_position)));
      }
      // capteurs externes (cover sans retour d'état natif) : entity_position (0-100) remplace current_position,
      // entity_state (binary_sensor contact : on = ouvert, off = fermé ; ou cover / sensor open|closed) remplace l'état.
      // Un mouvement annoncé par la cover (opening / closing) reste prioritaire.
      const es = this._st(c.entity_state), ev = es ? String(es.state).toLowerCase() : '', epv = this._num(c.entity_position);
      let sensed = false;
      if (!isNaN(epv)) { pos = Math.max(0, Math.min(100, epv)); sensed = true; }
      if (/^(on|true|1|open|opened|opening|unlocked)$/.test(ev) || /^(off|false|0|closed|closing|locked)$/.test(ev)) {
        sensed = true;
        if (st !== 'opening' && st !== 'closing') st = /^(on|true|1|open|opened|opening|unlocked)$/.test(ev) ? (ev === 'opening' ? 'opening' : 'open') : (ev === 'closing' ? 'closing' : 'closed');
      } else if (!isNaN(epv) && st !== 'opening' && st !== 'closing') {
        st = pos > 0 ? 'open' : 'closed'; // position seule : l'état en découle
      }
      if (!isNaN(epv) && st === 'closed' && pos > 0) st = 'open'; // capteurs contradictoires : la position prime
      if (!isNaN(epv) && st === 'open' && pos <= 0) st = 'closed';
      // pergola : l'angle des lames est dans current_tilt_position si la cover le donne, sinon dans current_position
      this._tiltDriven = this.kind === 'pergola' && !isNaN(tilt);
      if (this._tiltDriven) { pos = tilt; if (st === 'closed' && pos > 0) st = 'open'; }
      const known = !isNaN(pos); // position réelle fournie par la cover
      // invert : cover qui remonte sa position à l'envers (fréquent avec Tuya), 0 = ouvert et 100 = fermé.
      // L'état HA en découle et est donc faux lui aussi : on le recalcule depuis la position corrigée.
      if (c.invert && st !== 'unavailable' && st !== 'unknown') {
        if (st === 'opening' || st === 'closing') st = st === 'opening' ? 'closing' : 'opening';
        else if (known) st = 'open';
        else st = st === 'open' ? 'closed' : 'open';
        if (known) pos = 100 - pos;
      }
      if (!known) pos = st === 'open' || st === 'opening' ? 100 : 0;
      else if (st === 'open' && pos < 100) st = pos > 0 ? 'partial' : 'closed';
      // angle des lames porté par la position de la cover (tilt_from_position)
      if (this._tiltFromPos && st !== 'unavailable') tilt = pos;
      // commandes seules (aucune cover ni capteur) : état supposé d'après la dernière commande envoyée
      if (this._cmdOnly()) {
        if (this._assume === undefined) { try { this._assume = localStorage.getItem(this._memKey()) || null; } catch (e) { this._assume = null; } }
        const hp = Number(c.half_position), half = isFinite(hp) ? Math.max(1, Math.min(99, hp)) : 50;
        if (this._assume === 'open') return { st: 'open', pos: 100, known: true, tilt: NaN, s: null, sensed: false };
        if (this._assume === 'close') return { st: 'closed', pos: 0, known: true, tilt: NaN, s: null, sensed: false };
        if (this._assume === 'half') return { st: 'partial', pos: half, known: true, tilt: NaN, s: null, sensed: false };
        return { st: 'unknown', pos: 0, known: false, tilt: NaN, s: null, sensed: false };
      }
      return { st, pos, known, tilt, s: s || es, sensed };
    }

    // pergola : fait pivoter les lames de l'angle affiché vers la cible en dur secondes
    _tween(to, dur, linear) {
      const from = this._ang == null ? to : this._ang, t0 = performance.now(), card = this._card;
      cancelAnimationFrame(this._raf);
      const draw = (a) => {
        this._ang = a;
        if (this.kind === 'roof_window') { this._root.querySelector('.rw-sash').setAttribute('transform', rwSash(a)); return; }
        if (this.kind === 'window') { this._root.querySelector('.wn-sash').innerHTML = wnSash(a, this._winA || 0); return; }
        if (this._aw) {
          const [dyn, sh, led] = this.kind === 'double_awning' ? [phDyn(a), '', ''] : awDyn(a, this._awTilt);
          this._root.querySelector('.aw-dyn').innerHTML = dyn;
          this._root.querySelector('.aw-shadow').innerHTML = sh;
          this._root.querySelector('.aw-leds').innerHTML = led;
          card.style.setProperty('--a', a.toFixed(1));
          return;
        }
        const [bl, sh] = pgBlades(a);
        this._root.querySelector('.pg-blades').innerHTML = bl;
        this._root.querySelector('.pg-shadow').innerHTML = sh;
        card.style.setProperty('--a', a.toFixed(1));
      };
      if (!(dur > 0) || from === to) { draw(to); return; }
      const step = (now) => {
        const k = Math.min(1, (now - t0) / (dur * 1000)), e = linear ? k : k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
        draw(from + (to - from) * e);
        if (k < 1) this._raf = requestAnimationFrame(step);
      };
      this._raf = requestAnimationFrame(step);
    }

    // fenêtre derrière le volet roulant : ouvre ou ferme en 0,8 s, sans lien avec la course du volet
    // carte fenêtre : bascule ou redresse le vantail de droite
    _swing(to, dur) {
      const win = this.kind === 'window', el = this._root.querySelector(win ? '.wn-sash' : '.rs-win'), M = this._rs, from = this._winA == null ? to : this._winA, t0 = performance.now();
      cancelAnimationFrame(this._winRaf);
      const draw = (a) => { this._winA = a; el.innerHTML = win ? wnSash(this._ang || 0, a) : rsSash(M, a); };
      if (!(dur > 0) || from === to) { draw(to); return; }
      const step = (now) => {
        const k = Math.max(0, Math.min(1, (now - t0) / (dur * 1000)));
        draw(from + (to - from) * (k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2));
        if (k < 1) this._winRaf = requestAnimationFrame(step);
      };
      this._winRaf = requestAnimationFrame(step);
    }

    _sonoffCover() {
      const c=this._c, [name,plate,zig]=sonoffCovers[c.model], side=c.view==='side';
      const root=this.shadowRoot||this.attachShadow({mode:'open'}), id=c.entity;
      const state=()=>typeof id==='string' && /^cover\.[a-z0-9_]+$/.test(id) && (!this._dvIn||this._dvIn.entity===id) && this._hass.states[id];
      const valid=s=>['open','closed','opening','closing'].includes(s?.state);
      const commands=c.invert_buttons?[['close',2],['stop',8],['open',1]]:[['open',1],['stop',8],['close',2]];
      const allowed=bit=>{
        const s=state(), mask=s?.attributes?.supported_features;
        return this._c===c && c.entity===id && c.show_controls===true && valid(s) && Number.isInteger(mask) && mask>=0 && !!(mask&bit);
      };
      if(!this._built){
        const shell=plate?'<rect x="18" y="4" width="124" height="124" rx="2"':'<rect x="10" y="8" width="140" height="116" rx="15"';
        const face=plate?`<circle cx="80" cy="66" r="44" fill="url(#rim)"/><circle cx="80" cy="66" r="34" stroke="#9a999b" stroke-width=".7" fill="url(#cap)"/>
          <path d="M46 66h68M76 47l4-2 4 2M76 85l4 2 4-2" fill="none" stroke="#b9b8bd" stroke-width=".8"/>`:
          `<text x="21" y="35" font-weight="bold" font-size="13" fill="#979797">Sonoff</text>
          <circle cx="132" cy="31" r="9" fill="url(#cap)" stroke="#bbb"/>
          <path d="M10 95H150v14q0 15-15 15H25q-15 0-15-15Z" fill="${zig?'#bc323b':'#9266d1'}"/>
          ${['N','L','Lout1','Lout2','S1','S2'].map((v,i)=>`<g transform="translate(${35+18*i} 108)">
          <text y="-18" text-anchor="middle" font-size="5" fill="#626367">${v}</text>
          <circle r="6.6" fill="#383339"/><circle r="4.6" fill="url(#rim)"/><path d="M-4 0h8M0-4v8" stroke="#5e5552" transform="rotate(${19*i})"/></g>`).join('')}`;
        root.innerHTML=`<style>ha-card{display:grid;padding:12px;gap:8px;text-align:center;justify-items:center}strong{overflow-wrap:anywhere}svg{width:min(100%,${c.compact?128:194}px)}
        .rail{width:75%;height:5px;background:var(--divider-color,#ddd);border-radius:5px;overflow:hidden}.fill{height:100%;background:var(--primary-color,#2683ca)}
        @media(prefers-reduced-motion:no-preference){.known .fill{transition:width .3s}}
        button{background:var(--secondary-background-color,#eee);border:none;border-radius:14px;color:inherit;padding:10px;margin:2px}button:disabled{opacity:.48}</style>
        <ha-card><strong></strong><svg viewBox="0 0 160 134" data-view="${side?'side':'front'}" aria-hidden="true">
        <defs><linearGradient id="cap" x2=".22" y2="1"><stop stop-color="white"/><stop offset="1" stop-color="#dddde0"/></linearGradient>
        <linearGradient id="rim" x2=".75" y2=".9"><stop stop-color="#aaa"/><stop offset=".52" stop-color="white"/><stop offset="1" stop-color="#acabb0"/></linearGradient></defs>
        <g transform="${side?'matrix(.84 .07 0 .87 1 9)':''}">
        ${side?Array.from({length:29},(_,i)=>`${shell} transform="translate(${29-i} ${(i-29)*.27})" fill="${i===22?'#91929a':'#c5c5ca'}"/>`).join(''):''}
        ${shell} fill="url(#cap)" stroke="#c4c5c9" stroke-width=".7"/>${face}</g></svg>
        <span role="status"></span><div class="rail"><div class="fill"></div></div><div class="cmd"></div></ha-card>`;
        commands.forEach(([action,bit],i)=>{
          const b=document.createElement('button'); b.textContent=this._l('btn_'+['open','stop','close'][i]);
          b.onclick=()=>{if(root.contains(b)&&!b.disabled&&allowed(bit))this._hass.callService('cover',action+'_cover',{entity_id:id});};
          root.querySelector('.cmd').append(b);
        });
        this._built=true;
      }
      const s=state(), a=s?.attributes, raw=a?.current_position, p=c.invert&&Number.isFinite(raw)?100-raw:raw, ok=valid(s)&&!a?.assumed_state&&c.show_position&&Number.isFinite(p)&&p>=0&&p<=100;
      let status=valid(s)?s.state:s?.state==='unknown'?'unknown':'unavailable';
      if(c.invert&&valid(s)){
        if(status==='opening'||status==='closing')status=status==='opening'?'closing':'opening';
        else status=ok?(p===0?'closed':p===100?'open':'partial'):status==='open'?'closed':'open';
      }
      root.querySelector('strong').textContent=c.name||name;
      const badge=root.querySelector('span');badge.dataset.state=status;
      badge.textContent=this._l(status)+(ok?' · '+p+'%':'');
      const rail=root.querySelector('.rail');rail.classList.toggle('known',ok&&!rail.hidden&&c.animations!==false);rail.hidden=!ok;
      rail.firstChild.style.width=ok?p+'%':'';
      root.querySelectorAll('button').forEach((b,i)=>{b.disabled=!allowed(commands[i][1]);b.hidden=b.disabled;});
    }

    _renderNativeShade() {
      const c=this._c,m=nativeShade(c,this.kind),d=shadeRead(m,c,this._hass);
      if(!this._built){
        const root=this.shadowRoot||this.attachShadow({mode:'open'});
        root.innerHTML=`<style>${CSS}${nativeShadeCSS}</style><ha-card class="native-shade-card" data-known="false"><div class="head"><div class="title" id="shtitle"></div><div class="badge" id="shbadge"></div></div><div class="scene">${shadeFront(m,c)}</div><div class="tiles" id="native-shade-tiles"></div></ha-card>`;
        this._root=root;this._card=root.querySelector('ha-card');this._built=true;
      }
      const r=this._root,card=this._card,geom=shadeGeometry(m,c),tdbu=m.type==='tdbu';
      const wasKnown=card.dataset.known==='true';
      card.dataset.known=String(d.known);card.className='native-shade-card'+(c.animations===false?' noanim':'')+' '+(d.st||'');
      r.getElementById('shtitle').textContent=c.name||m.label;
      const badge=r.getElementById('shbadge');badge.hidden=c.show_status===false;
      badge.textContent=tdbu?(d.st?this._t(d.st):d.known?d.states.map(st=>this._t(st)).join(' / '):this._t('unknown')):this._t(d.st);
      badge.hidden=badge.hidden||!badge.textContent;
      r.querySelector('.ns-known').toggleAttribute('hidden',!d.known);r.querySelector('.ns-rails').toggleAttribute('hidden',!d.known);r.querySelector('.ns-unknown').toggleAttribute('hidden',d.known);
      const art=r.querySelector('.native-shade-art'),body=r.querySelector('.ns-covering'),bottom=r.querySelector('.ns-bottom-rail'),top=r.querySelector('.ns-top-rail');
      if(d.known){
        const from=tdbu?(100-d.top)/100:0,to=tdbu?(100-d.bottom)/100:(100-d.pos)/100;
        if(!wasKnown){body.style.transition='none';bottom.style.transition='none';if(top)top.style.transition='none';}
        body.style.transform=`translateY(${geom.H*from}px) scaleY(${Math.max(0,to-from)})`;
        bottom.style.transform=`translateY(${geom.H*to}px)`;if(top)top.style.transform=`translateY(${geom.H*from}px)`;
        if(m.type==='venetian')art.style.setProperty('--ns-slat',String(1-d.tilt/100*.82));
        if(!wasKnown){body.getBoundingClientRect();body.style.transition='';bottom.style.transition='';if(top)top.style.transition='';}
      }
      const rows=[];
      const put=(k,v,vis=true)=>{if(vis)rows.push([k,v]);};
      if(tdbu){put('shade_top_rail',d.top,c.show_position!==false);put('shade_bottom_rail',d.bottom,c.show_position!==false);}
      else {put('position',d.pos,c.show_position!==false);if(m.type==='venetian')put('tilt',d.tilt,c.show_tilt!==false);}
      r.getElementById('native-shade-tiles').innerHTML=rows.map(([k,v])=>`<div class="tile" data-k="${k}"><div class="l"><span>${esc(this._l(k))}</span></div><div class="v">${v===null?'—':esc(this._fmt(v,1))+' %'}</div></div>`).join('');
    }

    _render() {
      if(this.kind==='roller_shutter' && Object.hasOwn(sonoffCovers,this._c.model)) return this._sonoffCover();
      if(nativeShade(this._c,this.kind))return this._renderNativeShade();
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card;
      const { st, pos, known, tilt, s, sensed } = this._compute(),wc=waveCover(c);
      const sun = this._st(c.sun_entity), night = !!sun && sun.state === 'below_horizon';
      const rainS = this._st(c.entity_rain), rain = !!rainS && (/^(on|true|wet|rain|pluie|raining)$/i.test(String(rainS.state)) || this._num(c.entity_rain) > 0);
      const lightS = this._st(c.entity_light), leds = !!lightS && /^on$/i.test(String(lightS.state));
      const wk = this._aw ? this._windKmh() : NaN, windy = !isNaN(wk) && wk >= (Number(c.wind_max) > 0 ? Number(c.wind_max) : 40);
      card.className = `${st}${windy ? ' windy' : ''}${night ? ' isnight' : ''}${c.animations === false ? ' noanim' : ''}${this._tiltOnly ? ' tonly' : ''}${rain ? ' rain' : ''}${leds ? ' leds' : ''}`;
      const namedCover=!!wc||isShellyCover(c.model),knownArt=known&&(this.kind!=='venetian_blind'||wavePct(tilt)),priorKnownArt=card.dataset.nativeKnownArt==='true';
      if(namedCover){card.classList.add('native-cover-device');card.dataset.nativeModel=c.model;card.classList.toggle('native-cover-unknown-art',!knownArt);card.classList.toggle('native-cover-reset',knownArt&&!priorKnownArt);card.dataset.nativeKnownArt=String(knownArt);}
      if (isShellyCover(c.model)) {
        card.classList.toggle('shelly-compact',c.compact===true);
        const svg=r.querySelector('.scene svg');
        for (const el of svg.children) if (el.tagName.toLowerCase()!=='defs' && !el.classList.contains('shelly-cover')) el.style.visibility=knownArt?'':'hidden';
        card.classList.toggle('shelly-no-position',!known);
      }
      if(wc){card.classList.toggle('wave-cover-compact',c.compact===true);card.classList.toggle('wave-no-pos',!known);card.classList.toggle('wave-no-tilt',!wavePct(tilt));card.style.setProperty('--wave-pos',String(known?pos/100:0));card.style.setProperty('--wave-tilt',String(wavePct(tilt)?tilt/100:0));}
      if(wc){
        const svg=r.querySelector('.scene svg');
        for(const el of svg.children)if(el.tagName.toLowerCase()!=='defs'&&!el.classList.contains('wave-cover-front'))el.style.visibility=knownArt?'':'hidden';
      }
      if (this._rs) {
        // capteur absent ou indisponible : fenêtre dessinée fermée, sans voyant
        const ws = this._st(c.entity_window), wo = !!ws && /^(on|open|opening|closing)$/i.test(String(ws.state));
        card.classList.toggle('win-open', wo);
        card.classList.toggle('shut', st !== 'unavailable' && pos <= 5);
        if (wo !== this._winOpen || this._winA == null) { this._swing(wo ? 1 : 0, this._winA == null || c.animations === false ? 0 : .8); this._winOpen = wo; }
      }
      const blS = this._st(c.entity_blind), blA = (blS && blS.attributes) || {};
      const blPos = blS ? (isFinite(Number(blA.current_position)) && blA.current_position != null ? Number(blA.current_position) : /^(closed|closing)$/i.test(blS.state) ? 0 : 100) : 100;
      this._blindDown = 100 - Math.max(0, Math.min(100, blPos));
      card.style.setProperty('--bl', String(this._blindDown));

      // course : durée proportionnelle à l'écart si travel_time est donné, sinon 1,2 s
      // fenêtre basculée : les vantaux ne pivotent pas, quelle que soit la position annoncée
      const tilted = st === 'tilted', swing = tilted ? 0 : pos;
      if (swing !== this._pos) {
        const tt = Number(c.travel_time);
        const dur = this._pos == null || namedCover&&(!knownArt||!priorKnownArt) ? 0 : tt > 0 ? Math.abs(swing - this._pos) / 100 * tt : 1.2;
        card.style.setProperty('--sh-d', `${dur.toFixed(2)}s`);
        // avec un temps de course, la cover envoie sa position par paliers : mouvement linéaire pour enchaîner sans à-coups
        card.style.setProperty('--sh-e', tt > 0 ? 'linear' : 'ease-in-out');
        if (this.kind === 'pergola' || this.kind === 'roof_window' || this.kind === 'window' || this._aw) this._tween(swing, c.animations === false ? 0 : dur, tt > 0);
        this._pos = swing;
      }
      if (this.kind === 'window' && (tilted !== this._winOpen || this._winA == null)) { this._swing(tilted ? 1 : 0, this._winA == null || c.animations === false ? 0 : .8); this._winOpen = tilted; }
      // store banne : l'inclinaison change l'angle de la toile, sans déplacer le store
      if (this.kind === 'awning') {
        const aw = isNaN(tilt) ? NaN : tilt;
        if (aw !== this._awTilt && !(isNaN(aw) && isNaN(this._awTilt))) { this._awTilt = aw; if (this._ang != null) this._tween(this._ang, 0); }
      }
      card.style.setProperty('--p', String(pos));
      card.style.setProperty('--t', String(isNaN(tilt) ? (st === 'closed' ? 0 : 100) : tilt));
      // lamelles vues de face : hauteur apparente = sin(angle depuis l'horizontale), 80° au maximum quand elles sont fermées
      const tv = isNaN(tilt) ? (st === 'closed' ? 0 : 50) : tilt, dev = Math.abs(tv - 50) / 50;
      card.style.setProperty('--sf', Math.max(.12, Math.sin(dev * 80 * Math.PI / 180)).toFixed(3));
      card.style.setProperty('--sd', tv > 50 ? (dev * .35).toFixed(3) : '0');
      card.style.setProperty('--sl', tv < 50 ? (dev * .25).toFixed(3) : '0');
      card.style.setProperty('--lt', String(Math.round((1 - dev) * 100)));
      card.style.setProperty('--sc', /^[#a-z0-9(),.\s%]+$/i.test(String(c.color || '').trim()) ? String(c.color).trim() : KINDS[this.kind].color);

      if(namedCover&&card.classList.contains('native-cover-reset')){card.getBoundingClientRect();card.classList.remove('native-cover-reset');}
      const name = c.name || this._t(this.kind);
      r.getElementById('shtitle').textContent = name;
      const badge = r.getElementById('shbadge');
      const moving = st === 'opening' || st === 'closing';
      badge.textContent = st === 'partial' ? `${this._t('partial')} ${Math.round(pos)} %` : moving && known ? `${this._t(st)}… ${Math.round(pos)} %` : this._t(st);
      if (this.kind === 'roof_window' && this._blindDown >= 100 && !moving && !this._blindOnly) badge.textContent += ` · ${this._t('blind_down')}`;
      if (windy && st !== 'unavailable') badge.textContent += ` · ${this._t('wind_alert')}`;
      // volet seul : le badge donne l'état du volet (libellés sans le préfixe rw_ de la fenêtre)
      // état du volet en mode « volet seul » ; ouvert à moins de 100 % = partiel, comme pour la fenêtre (Ouvrir et Fermer restent actifs)
      let bst = this._blindOnly && blS ? String(blS.state).toLowerCase() : st;
      if (this._blindOnly && bst === 'open' && blPos < 100) bst = blPos > 0 ? 'partial' : 'closed';
      if (this._blindOnly && st !== 'unavailable') {
        const g = (k) => (T[this._lang()] || T.en)[k] ?? T.en[k] ?? k;
        badge.textContent = this._blindDown >= 100 ? g('blind_down') : this._blindDown <= 0 && !/ing$/.test(bst) ? `${g('blind')} · ${g('open')}`
          : /ing$/.test(bst) ? `${g('blind')} · ${g(bst)}… ${Math.round(blPos)} %` : `${g('blind')} · ${g('partial')} ${Math.round(blPos)} %`;
      }
      badge.style.display = c.show_status === false || (st === 'unknown' && !wc && !isShellyCover(c.model)) ? 'none' : '';

      // commandes et curseurs selon ce que la cover sait faire (supported_features)
      const isCover = this._main().startsWith('cover.');
      const sf = Number(s && s.attributes && s.attributes.supported_features);
      const has = (bit) => wc||isShellyCover(c.model)?this._combinedCoverTarget(bit):!isFinite(sf) || sf <= 0 || !!(sf & bit);
      const assumed = !!(s && s.attributes && s.attributes.assumed_state === true);
      const posKnown = this._blindOnly ? blA.current_position != null && isFinite(Number(blA.current_position)) : known || sensed;
      const ctl = r.getElementById('shctl');
      const dual = !!(c.entity_open || c.entity_close || c.entity_stop || c.entity_half);
      ctl.classList.toggle('hide', c.show_controls === false || !(isCover || dual) || this._tiltOnly);
      const tiltSet = this._tiltFromPos ? has(4) : has(128);
      const pre = r.getElementById('shpre');
      pre.classList.toggle('hide', !(this._tiltOnly && isCover && tiltSet && c.show_controls !== false));
      // sans set_cover_tilt_position, la carte ne reste pas vide : boutons ouvrir / stop / fermer l'inclinaison
      const tbt = r.getElementById('shtbt');
      tbt.classList.toggle('hide', !(this._tiltOnly && isCover && !tiltSet && c.show_controls !== false));
      tbt.querySelectorAll('button').forEach((b) => {
        b.querySelector('span').textContent = this._t(`btn_${b.dataset.k}`);
        // stop : tilt_from_position envoie stop_cover (STOP = 8), sinon stop_cover_tilt (STOP_TILT = 64)
        b.classList.toggle('hide', b.dataset.k === 'stop' && !has(this._tiltFromPos ? 8 : 64));
        b.disabled = st === 'unavailable';
      });
      pre.querySelectorAll('button').forEach((b) => { b.classList.toggle('on', !isNaN(tilt) && Math.abs(tilt - Number(b.dataset.tilt)) <= 2); b.disabled = st === 'unavailable'; });
      ctl.querySelectorAll('button').forEach((b) => {
        const a = b.dataset.a;
        b.querySelector('span').textContent = this._t(`btn_${a}`);
        if(wc){const ea=c.invert_buttons?({open:'close',close:'open'}[a]||a):a,bit={open:1,close:2,stop:8,half:4}[ea]||0,bad=!this._waveCoverTarget(bit)||(a==='half'&&(!known||!wavePct(Number(c.half_position))));b.classList.toggle('hide',bad);b.disabled=bad||(ea==='open'&&st==='open')||(ea==='close'&&st==='closed');return;}
        // stop : fonction STOP de la cover, ou entity_stop ; mi-ouvert : seulement si configuré (entity_half, ou half_position avec une cover qui se place)
        b.classList.toggle('hide', (a === 'stop' && !(c.entity_stop || (isCover && has(8)))) || (a === 'half' && !(c.entity_half || (isCover && has(4) && isFinite(Number(c.half_position))))) || (a === 'light' && !c.entity_light) || (a === 'blind' && (!c.entity_blind || this._blindOnly)));
        if (a === 'blind') { b.classList.toggle('on', this._blindDown > 0); b.disabled = !blS; return; }
        if (a === 'light') { b.classList.toggle('on', leds); b.disabled = !lightS; return; }
        // assumed_state (RFXCOM, Somfy RTS…) : l'état est supposé, pas mesuré, donc on laisse tout cliquable comme la carte HA,
        // sauf si la cover remonte une position (current_position) : on s'y fie et on grise Ouvrir à 100 %, Fermer à 0 %
        // Avec un capteur externe (entity_state / entity_position), l'état affiché est l'état réel du store : on grise selon le bouton affiché.
        // Sans capteur, l'état vient de la cover, qui suit la commande envoyée : on grise selon l'action réellement envoyée.
        if (a === 'half') { const hp = Number(c.half_position); b.classList.toggle('on', isFinite(hp) && known && Math.abs(pos - hp) <= 3); b.disabled = st === 'unavailable' || !this._shellyTarget(4); return; }
        // commandes seules, sans retour d'état : toujours cliquables (l'état affiché n'est que supposé)
        if (this._cmdOnly()) { b.disabled = false; return; }
        const ea = c.invert_buttons && !sensed ? { open: 'close', close: 'open' }[a] || a : a;
        b.disabled = !this._shellyTarget({open:1,close:2,stop:8,half:4}[ea]||0) || st === 'unavailable' || ((!assumed || posKnown) && ((ea === 'open' && (bst === 'open' || bst === 'opening')) || (ea === 'close' && (bst === 'closed' || bst === 'closing'))));
      });
      const rng = (id, show, label, val) => {
        const el = r.getElementById(id), inp = el.querySelector('input');
        el.classList.toggle('hide', !show);
        el.querySelector('span').textContent = label;
        if (this._root.activeElement !== inp) inp.value = String(Math.round(val));
      };
      rng('shpos', isCover && this._combinedCoverTarget(this._tiltDriven?128:4) && !this._tiltOnly && known && (this._tiltDriven ? has(128) : has(4)) && c.show_slider !== false && st !== 'unavailable', this._blindOnly ? this._l('blind') : this._l('position'), this._blindOnly ? blPos : pos);
      // en inclinaison seule le curseur reste affiché même si la cover ne remonte pas current_tilt_position
      rng('shtilt', isCover && this._combinedCoverTarget(this._tiltFromPos?4:128) && (this.kind === 'venetian_blind' || this.kind === 'awning') && (this._tiltOnly || !isNaN(tilt)) && (this._tiltOnly ? tiltSet : has(128)) && c.show_slider !== false && st !== 'unavailable', this._l('tilt'), isNaN(tilt) ? 0 : tilt);

      const pw = this._watts(c.entity_power);
      const V = {
        position: [known && st !== 'unavailable' && !this._blindOnly && !this._tiltOnly, this._fmt(pos, 0), '%'],
        tilt: [(this.kind === 'venetian_blind' || this.kind === 'awning') && !isNaN(tilt), this._fmt(tilt, 0), '%'],
        power: [c.entity_power, isNaN(pw) ? '--' : this._fmt(pw, 0), isNaN(pw) ? '' : 'W'],
        blind: [this.kind === 'roof_window' && blS, this._fmt(blPos, 0), '%'],
        rain: [['pergola', 'roof_window', 'window', 'awning', 'double_awning'].includes(this.kind) && rainS, this._t(rain ? 'yes' : 'no'), ''],
        wind: [(this.kind === 'pergola' || this._aw) && c.entity_wind, this._fmt(this._num(c.entity_wind), 0), this._unit(c.entity_wind, 'km/h')],
        lux: [this._aw && c.entity_lux, this._fmt(this._num(c.entity_lux), 0), this._unit(c.entity_lux, 'lx')],
        temperature: [this._aw && c.entity_temperature, this._fmt(this._num(c.entity_temperature), 1), this._unit(c.entity_temperature, '°C')],
        since: [s, this._since(s), ''],
      };
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`); const [show, val, unit] = V[k];
        el.classList.toggle('hide', !show || c[opt] === false);
        el.classList.toggle('warn', k === 'wind' && windy);
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
    }
  }

  /* ---- éditeur visuel ---- */
  class ApplianceShutterCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          const changed=this._c.model!==e.detail.value.model;
          this._c = e.detail.value;
          if(changed)this._draw();
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const ent = (name, domain) => ({ name, selector: { entity: domain ? { domain } : {} } });
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      const tr = { ...T.en, ...T[window.applianceLang(T, this._c, this._hass)] };
      this._form.hass = this._hass;
      this._form.data = isShellyCover(this._c.model) ? {...this._c,view:this._c.view==='side'?'side':'front'} : this._c;
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ...(somfyKinds.includes(this.kind) ? [{ name: 'model', selector: { select: { mode: 'dropdown', options: [
          { value: '', label: window.applianceEditorLabel('bulb_model_drawing', this._hass) },
          { value: 'somfy_smoove_origin_io', label: 'Somfy Smoove Origin io' },
          { value: 'somfy_situo_1_io', label: 'Somfy Situo 1 io Pure II' },
          ...Object.entries(SHELLY_COVERS).map(([value,label])=>({value,label})),
          ...Object.entries(WAVE_COVERS).map(([value,m])=>({value,label:'Shelly '+m.label})),
          ...Object.entries(NATIVE_SHADE_MODELS).filter(([value])=>nativeShade({model:value},this.kind,true)).map(([value,m])=>({value,label:m.label})),
        ] } } }] : []),
        ...(isShellyCover(this._c.model) ? [{name:'view',selector:{select:{mode:'dropdown',options:['front','side'].map(value=>({value,label:tr['v_'+value]}))}}}] : []),
        ...(nativeShade(this._c,this.kind)?.eve ? [{name:'shade_width_cm',selector:{number:{min:20,max:1000,mode:'box',unit_of_measurement:'cm'}}},{name:'shade_height_cm',selector:{number:{min:20,max:1000,mode:'box',unit_of_measurement:'cm'}}}] : []),
        ...(nativeShade(this._c,this.kind)?.type==='tdbu' ? [ent('entity_top_rail','cover'),ent('entity_bottom_rail','cover'),bool('shade_rails_absolute',false)] : []),
        ent('entity', 'cover'), ent('entity_open', ['button', 'input_button', 'script', 'switch', 'scene', 'input_boolean', 'cover']), ent('entity_close', ['button', 'input_button', 'script', 'switch', 'scene', 'input_boolean', 'cover']), ent('entity_stop', ['button', 'input_button', 'script', 'switch', 'scene', 'input_boolean', 'cover']), ent('entity_half', ['button', 'input_button', 'script', 'switch', 'scene', 'input_boolean', 'cover']),
        { name: 'half_position', selector: { number: { min: 1, max: 99, step: 1, mode: 'box', unit_of_measurement: '%' } } },
        ent('entity_state'), ent('entity_position', 'sensor'), ent('entity_power', 'sensor'), ent('sun_entity', 'sun'),
        ...(this.kind === 'pergola' ? [ent('entity_rain'), ent('entity_light'), ent('entity_wind', 'sensor')] : []),
        ...(this.kind === 'awning' || this.kind === 'double_awning' ? [ent('entity_wind', 'sensor'), ent('entity_rain'), ent('entity_light'), ent('entity_lux', 'sensor'), ent('entity_temperature', 'sensor'),
          { name: 'wind_max', selector: { number: { min: 5, max: 120, step: 1, mode: 'box', unit_of_measurement: 'km/h' } } }] : []),
        ...(this.kind === 'roof_window' ? [ent('entity_blind', 'cover'), ent('entity_rain')] : []),
        ...(this.kind === 'window' ? [ent('entity_tilt', ['sensor', 'binary_sensor']),
          ...(this._c.entity_tilt ? [{ name: 'tilt_threshold', selector: { number: { min: 0, max: 90, step: .5, mode: 'box', unit_of_measurement: '°' } } }] : []), ent('entity_rain')] : []),
        ...(this.kind === 'roller_shutter' ? [ent('entity_window', 'binary_sensor'),
          ...(this._c.entity_window ? [{ name: 'window_model', selector: { select: { mode: 'dropdown', options: ['window', 'double_window', 'service_door', 'sliding_door'].map((value) => ({ value, label: tr[`wm_${value}`] })) } } }] : []),
          bool('same_height', false)] : []),
        { type: 'grid', name: '', schema: [
          { name: 'color', selector: { text: {} } },
          { name: 'travel_time', selector: { number: { min: 0, max: 120, step: 1, mode: 'box', unit_of_measurement: 's' } } },
        ] },
        bool('invert', false),
        bool('invert_buttons', false),
        ...(this.kind === 'sliding_curtain' ? [{ name: 'panels', selector: { number: { min: 1, max: 2, step: 1, mode: 'box' } } }, { name: 'side', selector: { select: { mode: 'dropdown', options: ['left', 'right'] } } }] : []),
        ...(this.kind === 'venetian_blind' ? [bool('tilt_only', false), bool('tilt_from_position', false), { name: 'tilt_presets', selector: { object: {} } }] : []),
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [
          bool('show_status'), bool('show_controls'), bool('show_slider'), bool('show_position'),
          ...(this.kind === 'venetian_blind' || this.kind === 'awning' ? [bool('show_tilt')] : []), bool('show_power'),
          ...(this.kind === 'pergola' ? [bool('show_rain'), bool('show_wind')] : []),
          ...(this.kind === 'awning' || this.kind === 'double_awning' ? [bool('show_rain'), bool('show_wind'), bool('show_lux'), bool('show_temperature')] : []),
          ...(this.kind === 'roof_window' ? [bool('show_blind'), bool('show_rain')] : []), ...(this.kind === 'window' ? [bool('show_rain')] : []), bool('show_since'), bool('animations'),
        ] },
      ];
      if(this.kind==='roller_shutter'){
        const model=this._form.schema.find(x=>x.name==='model');
        model.selector.select.options.push(...Object.entries(sonoffCovers).map(([value,[label]])=>({value,label})));
        if(Object.hasOwn(sonoffCovers,this._c.model)){
          this._form.data={view:'front',...this._c};
          this._form.schema=[model,ent('entity','cover'),{name:'name',selector:{text:{}}},
            {name:'view',selector:{select:{options:['front','side'].map(value=>({value,label:tr['v_'+value]}))}}},
            bool('show_position'),bool('show_controls'),bool('animations'),bool('invert',false),bool('invert_buttons',false),bool('compact',false)];
          this._form.computeLabel=x=>x.name==='view'?tr.view:window.applianceEditorLabel(x.name==='model'?'mini_pc_model':x.name,this._hass);
          return;
        }
      }
      const shade=nativeShade(this._c,this.kind);
      if(shade){
        const keep=['model','name','labels','illustration_size','transparent','shade_width_cm','shade_height_cm','entity_top_rail','entity_bottom_rail','shade_rails_absolute','entity'];
        const main=this._form.schema.filter(f=>keep.includes(f.name)&&(shade.type==='tdbu'?f.name!=='entity':!['entity_top_rail','entity_bottom_rail','shade_rails_absolute'].includes(f.name)));
        this._form.schema=[...main,...(shade.eve?[{name:'color',selector:{text:{}}}]:[]),bool('show_status'),bool('show_position'),...(shade.type==='venetian'?[bool('show_tilt')]:[]),bool('animations'),window.applianceLanguageField(T)];
      }
      // « color » a le libellé « couleur de la lumière » pour les lampes : ici, couleur du volet
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      if (isShellyCover(this._c.model)) this._form.schema=[bool('compact',false),...this._form.schema].filter(field=>!['entity_open','entity_close','entity_stop','entity_half','entity_state','entity_position','device','extra_controls','tap_action','hold_action','double_tap_action'].includes(field.name));
      this._form.computeLabel = (s) => s.name==='view'?tr.view:window.applianceEditorLabel(s.name === 'model' ? 'mini_pc_model' : s.name === 'color' ? (this.kind === 'pergola' ? 'louvre_color' : this.kind === 'awning' || this.kind === 'double_awning' || this.kind === 'sliding_curtain' ? 'fabric_color' : 'shutter_color') : s.name === 'invert' ? 'invert_position' : s.name, this._hass);
    }
  }

  window.customCards = window.customCards || [];
  for (const kind of Object.keys(KINDS)) {
    const tag = `appliance-${kind.replace(/_/g, '-')}-card`;
    const K = KINDS[kind];
    (window.__acDefine||customElements.define.bind(customElements))(tag, class extends ApplianceShutterCard {
      get kind() { return kind; }
      static getConfigElement() { return document.createElement(tag + '-editor'); }
      static getStubConfig(hass) {
        const ids = Object.keys((hass && hass.states) || {});
        return { entity: ids.find((i) => i.startsWith('cover.') && K.re.test(i)) || ids.find((i) => i.startsWith('cover.')) || '' };
      }
    });
    (window.__acDefine||customElements.define.bind(customElements))(tag + '-editor', class extends ApplianceShutterCardEditor { get kind() { return kind; } });
    window.customCards.push({ type: tag, name: `Appliance – ${T.en[kind]} / ${T.fr[kind]}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l][kind] ?? T.en[kind]])), preview: true,
      description: kind === 'sliding_curtain' ? `Animated sliding curtains: one or two fabric panels, open / stop / close controls, position, and day / night view.` : kind === 'double_awning' ? `${T.fr[kind]} animé : toile des deux côtés, bras articulés, ombre, vent fort, pluie, éclairage LED et vue jour / nuit.` : kind === 'awning' ? `${T.fr[kind]} animé : toile qui se déploie, bras articulés, ombre sur la terrasse, vent fort, pluie, éclairage LED et vue jour / nuit.` : kind === 'roof_window' ? `${T.fr[kind]} animée : ouvrant à rotation, volet roulant extérieur, pluie et vue jour / nuit.` : kind === 'pergola' ? `${T.fr[kind]} animée : lames orientables, pluie, éclairage LED et vue jour / nuit.` : `${T.fr[kind]} animé : position, inclinaison, mouvement et vue jour / nuit.`,
      documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards' });
  }
})();
