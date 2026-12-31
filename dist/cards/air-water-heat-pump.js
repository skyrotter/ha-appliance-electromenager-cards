/* Carte « PAC air/eau 2 zones » — custom:appliance-air-water-heat-pump-card
 * Pompe à chaleur air/eau : unité extérieure (ventilateur, flux d'air), module intérieur,
 * puis deux circuits de chauffage avec leur circulateur : zone 1 (radiateurs) et zone 2 (plancher chauffant).
 * Le compresseur tourne si la fréquence ou la puissance dépasse le seuil ; chaque zone s'anime quand son
 * circulateur tourne ; la vanne 3 voies en position « eau chaude » arrête les zones et affiche l'ECS.
 */
(() => {
  const TAG = 'appliance-air-water-heat-pump-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Air-to-water heat pump","off":"Off","standby":"Standby","heating":"Heating","dhw":"Hot water","cooling":"Cooling","alarm":"Fault","heat":"Heat output","power":"Electric","cop":"COP","freq":"Compressor","demand":"Demand","flow":"Flow","ret":"Return","delta":"ΔT","dhw_temp":"Hot water tank","buffer":"Buffer tank","outdoor":"Outdoor","energy":"Elec. energy","heat_energy":"Heat energy","backup":"Backup heater","immersion":"Immersion heater","boiler":"Boiler","zone1":"Zone 1","zone2":"Zone 2","on":"On","dhw_target":"Setpoint"},"cs":{"name":"Air-to-water heat pump","off":"Off","standby":"Standby","heating":"Heating","dhw":"Hot water","cooling":"Cooling","alarm":"Fault","heat":"Heat output","power":"Electric","cop":"COP","freq":"Compressor","demand":"Demand","flow":"Flow","ret":"Return","delta":"ΔT","dhw_temp":"Hot water tank","buffer":"Buffer tank","outdoor":"Outdoor","energy":"Elec. energy","heat_energy":"Heat energy","backup":"Backup heater","immersion":"Immersion heater","boiler":"Boiler","zone1":"Zone 1","zone2":"Zone 2","on":"On","dhw_target":"Nastavená teplota"},"da":{"name":"Air-to-water heat pump","off":"Off","standby":"Standby","heating":"Heating","dhw":"Hot water","cooling":"Cooling","alarm":"Fault","heat":"Heat output","power":"Electric","cop":"COP","freq":"Compressor","demand":"Demand","flow":"Flow","ret":"Return","delta":"ΔT","dhw_temp":"Hot water tank","buffer":"Buffer tank","outdoor":"Outdoor","energy":"Elec. energy","heat_energy":"Heat energy","backup":"Backup heater","immersion":"Immersion heater","boiler":"Boiler","zone1":"Zone 1","zone2":"Zone 2","on":"On","dhw_target":"Setpunkt"},"de":{"name":"Luft-Wasser-Wärmepumpe","off":"Aus","standby":"Standby","heating":"Heizen","dhw":"Warmwasser","cooling":"Kühlen","alarm":"Störung","heat":"Wärmeleistung","power":"Elektrisch","cop":"COP","freq":"Verdichter","demand":"Anforderung","flow":"Vorlauf","ret":"Rücklauf","delta":"ΔT","dhw_temp":"Warmwasserspeicher","buffer":"Pufferspeicher","outdoor":"Außen","energy":"Strom","heat_energy":"Wärmeenergie","backup":"Zusatzheizung","immersion":"Heizstab","boiler":"Kessel","zone1":"Zone 1","zone2":"Zone 2","on":"An","dhw_target":"Sollwert"},"es":{"name":"Bomba de calor aire-agua","off":"Apagado","standby":"En espera","heating":"Calefacción","dhw":"Agua caliente","cooling":"Refrigeración","alarm":"Fallo","heat":"Potencia térmica","power":"Eléctrica","cop":"COP","freq":"Compresor","demand":"Demanda","flow":"Ida","ret":"Retorno","delta":"ΔT","dhw_temp":"Depósito ACS","buffer":"Depósito de inercia","outdoor":"Exterior","energy":"Energía eléc.","heat_energy":"Energía térmica","backup":"Apoyo","immersion":"Resistencia","boiler":"Caldera","zone1":"Zona 1","zone2":"Zona 2","on":"Marcha","dhw_target":"Consigna"},"fr":{"name":"PAC air/eau","off":"Arrêt","standby":"Veille","heating":"Chauffage","dhw":"Eau chaude","cooling":"Rafraîchissement","alarm":"Défaut","heat":"Puissance thermique","power":"Électrique","cop":"COP","freq":"Compresseur","demand":"Demande","flow":"Départ","ret":"Retour","delta":"ΔT","dhw_temp":"Ballon ECS","buffer":"Ballon tampon","outdoor":"Extérieur","energy":"Énergie élec.","heat_energy":"Énergie thermique","backup":"Appoint","immersion":"Résistance","boiler":"Chaudière","zone1":"Zone 1","zone2":"Zone 2","on":"Marche","dhw_target":"Consigne"},"hu":{"name":"Air-to-water heat pump","off":"Off","standby":"Standby","heating":"Heating","dhw":"Hot water","cooling":"Cooling","alarm":"Fault","heat":"Heat output","power":"Electric","cop":"COP","freq":"Compressor","demand":"Demand","flow":"Flow","ret":"Return","delta":"ΔT","dhw_temp":"Hot water tank","buffer":"Buffer tank","outdoor":"Outdoor","energy":"Elec. energy","heat_energy":"Heat energy","backup":"Backup heater","immersion":"Immersion heater","boiler":"Boiler","zone1":"Zone 1","zone2":"Zone 2","on":"On","dhw_target":"Célérték"},"it":{"name":"Pompa di calore aria-acqua","off":"Spento","standby":"Standby","heating":"Riscaldamento","dhw":"Acqua calda","cooling":"Raffrescamento","alarm":"Guasto","heat":"Potenza termica","power":"Elettrica","cop":"COP","freq":"Compressore","demand":"Richiesta","flow":"Mandata","ret":"Ritorno","delta":"ΔT","dhw_temp":"Bollitore ACS","buffer":"Puffer","outdoor":"Esterno","energy":"Energia elett.","heat_energy":"Energia termica","backup":"Integrazione","immersion":"Resistenza","boiler":"Caldaia","zone1":"Zona 1","zone2":"Zona 2","on":"Acceso","dhw_target":"Setpoint"},"nb":{"name":"Air-to-water heat pump","off":"Off","standby":"Standby","heating":"Heating","dhw":"Hot water","cooling":"Cooling","alarm":"Fault","heat":"Heat output","power":"Electric","cop":"COP","freq":"Compressor","demand":"Demand","flow":"Flow","ret":"Return","delta":"ΔT","dhw_temp":"Hot water tank","buffer":"Buffer tank","outdoor":"Outdoor","energy":"Elec. energy","heat_energy":"Heat energy","backup":"Backup heater","immersion":"Immersion heater","boiler":"Boiler","zone1":"Zone 1","zone2":"Zone 2","on":"On","dhw_target":"Settpunkt"},"nl":{"name":"Lucht-water-warmtepomp","off":"Uit","standby":"Stand-by","heating":"Verwarmen","dhw":"Warm water","cooling":"Koelen","alarm":"Storing","heat":"Warmtevermogen","power":"Elektrisch","cop":"COP","freq":"Compressor","demand":"Vraag","flow":"Aanvoer","ret":"Retour","delta":"ΔT","dhw_temp":"Warmwaterboiler","buffer":"Buffervat","outdoor":"Buiten","energy":"Elektr. energie","heat_energy":"Warmte-energie","backup":"Bijverwarming","immersion":"Elektrisch element","boiler":"Ketel","zone1":"Zone 1","zone2":"Zone 2","on":"Aan","dhw_target":"Setpoint"},"pl":{"name":"Air-to-water heat pump","off":"Off","standby":"Standby","heating":"Heating","dhw":"Hot water","cooling":"Cooling","alarm":"Fault","heat":"Heat output","power":"Electric","cop":"COP","freq":"Compressor","demand":"Demand","flow":"Flow","ret":"Return","delta":"ΔT","dhw_temp":"Hot water tank","buffer":"Buffer tank","outdoor":"Outdoor","energy":"Elec. energy","heat_energy":"Heat energy","backup":"Backup heater","immersion":"Immersion heater","boiler":"Boiler","zone1":"Zone 1","zone2":"Zone 2","on":"On","dhw_target":"Nastawa"},"pt-BR":{"name":"Bomba de calor ar-água","off":"Desligado","standby":"Em espera","heating":"Aquecimento","dhw":"Água quente","cooling":"Arrefecimento","alarm":"Avaria","heat":"Potência térmica","power":"Elétrica","cop":"COP","freq":"Compressor","demand":"Procura","flow":"Ida","ret":"Retorno","delta":"ΔT","dhw_temp":"Depósito AQS","buffer":"Depósito de inércia","outdoor":"Exterior","energy":"Energia elét.","heat_energy":"Energia térmica","backup":"Apoio","immersion":"Resistência","boiler":"Caldeira","zone1":"Zona 1","zone2":"Zona 2","on":"Ligado","dhw_target":"Setpoint"},"pt-PT":{"name":"Bomba de calor ar-água","off":"Desligado","standby":"Em espera","heating":"Aquecimento","dhw":"Água quente","cooling":"Arrefecimento","alarm":"Avaria","heat":"Potência térmica","power":"Elétrica","cop":"COP","freq":"Compressor","demand":"Procura","flow":"Ida","ret":"Retorno","delta":"ΔT","dhw_temp":"Depósito AQS","buffer":"Depósito de inércia","outdoor":"Exterior","energy":"Energia elét.","heat_energy":"Energia térmica","backup":"Apoio","immersion":"Resistência","boiler":"Caldeira","zone1":"Zona 1","zone2":"Zona 2","on":"Ligado","dhw_target":"Setpoint"},"ro":{"name":"Air-to-water heat pump","off":"Off","standby":"Standby","heating":"Heating","dhw":"Hot water","cooling":"Cooling","alarm":"Fault","heat":"Heat output","power":"Electric","cop":"COP","freq":"Compressor","demand":"Demand","flow":"Flow","ret":"Return","delta":"ΔT","dhw_temp":"Hot water tank","buffer":"Buffer tank","outdoor":"Outdoor","energy":"Elec. energy","heat_energy":"Heat energy","backup":"Backup heater","immersion":"Immersion heater","boiler":"Boiler","zone1":"Zone 1","zone2":"Zone 2","on":"On","dhw_target":"Valoare setată"},"ru":{"name":"Air-to-water heat pump","off":"Off","standby":"Standby","heating":"Heating","dhw":"Hot water","cooling":"Cooling","alarm":"Fault","heat":"Heat output","power":"Electric","cop":"COP","freq":"Compressor","demand":"Demand","flow":"Flow","ret":"Return","delta":"ΔT","dhw_temp":"Hot water tank","buffer":"Buffer tank","outdoor":"Outdoor","energy":"Elec. energy","heat_energy":"Heat energy","backup":"Backup heater","immersion":"Immersion heater","boiler":"Boiler","zone1":"Zone 1","zone2":"Zone 2","on":"On","dhw_target":"Уставка"},"sr":{"name":"Топлотна пумпа ваздух-вода","off":"Искључено","standby":"Приправност","heating":"Грејање","dhw":"Топла вода","cooling":"Хлађење","alarm":"Квар","heat":"Топлотни учинак","power":"Ел. снага","cop":"COP","freq":"Компресор","demand":"Потражња","flow":"Полаз","ret":"Поврат","delta":"ΔТ","dhw_temp":"Резервоар топле воде","buffer":"Акумулациони резервоар","outdoor":"Споља","energy":"Ел. енергија","heat_energy":"Топлотна енергија","backup":"Помоћни грејач","immersion":"Уроњени грејач","boiler":"Котао","zone1":"Зона 1","zone2":"Зона 2","on":"Укључено","dhw_target":"Задата вредност"},"sr-Latn":{"name":"Toplotna pumpa vazduh-voda","off":"Isključeno","standby":"Pripravnost","heating":"Grejanje","dhw":"Topla voda","cooling":"Hlađenje","alarm":"Kvar","heat":"Toplotni učinak","power":"El. snaga","cop":"COP","freq":"Kompresor","demand":"Potražnja","flow":"Polaz","ret":"Povrat","delta":"ΔT","dhw_temp":"Rezervoar tople vode","buffer":"Akumulacioni rezervoar","outdoor":"Spolja","energy":"El. energija","heat_energy":"Toplotna energija","backup":"Pomoćni grejač","immersion":"Uronjeni grejač","boiler":"Kotao","zone1":"Zona 1","zone2":"Zona 2","on":"Uključeno","dhw_target":"Zadata vrednost"},"sv":{"name":"Luft/vatten-värmepump","off":"Av","standby":"Standby","heating":"Värmer","dhw":"Varmvatten","cooling":"Kyler","alarm":"Fel","heat":"Värmeeffekt","power":"Elektrisk","cop":"COP","freq":"Kompressor","demand":"Behov","flow":"Framledning","ret":"Returledning","delta":"ΔT","dhw_temp":"Varmvattenberedare","buffer":"Ackumulatortank","outdoor":"Ute","energy":"El-energi","heat_energy":"Värmeenergi","backup":"Reservvärmare","immersion":"Elpatron","boiler":"Panna","zone1":"Zon 1","zone2":"Zon 2","on":"På","dhw_target":"Börvärde"},"tr":{"name":"Hava-su ısı pompası","off":"Kapalı","standby":"Beklemede","heating":"Isıtıyor","dhw":"Sıcak su","cooling":"Soğutuyor","alarm":"Arıza","heat":"Isı çıkışı","power":"Elektrik","cop":"COP","freq":"Kompresör","demand":"Talep","flow":"Gidiş","ret":"Dönüş","delta":"ΔT","dhw_temp":"Sıcak su tankı","buffer":"Denge tankı","outdoor":"Dış ortam","energy":"Elek. enerjisi","heat_energy":"Isı enerjisi","backup":"Yedek ısıtıcı","immersion":"Daldırma ısıtıcı","boiler":"Kazan","zone1":"Bölge 1","zone2":"Bölge 2","on":"Açık","dhw_target":"Ayar değeri"},"uk":{"name":"Тепловий насос повітря-вода","off":"Вимк.","standby":"Режим очікування","heating":"Нагрівання","dhw":"Гаряча вода","cooling":"Охолодження","alarm":"Несправність","heat":"Теплова потужність","power":"Електрика","cop":"COP","freq":"Компресор","demand":"Запит","flow":"Подача","ret":"Зворот","delta":"ΔT","dhw_temp":"Бак гарячої води","buffer":"Буферна ємність","outdoor":"Надворі","energy":"Ел. енергія","heat_energy":"Теплова енергія","backup":"Резервний нагрівач","immersion":"Занурювальний нагрівач","boiler":"Котел","zone1":"Зона 1","zone2":"Зона 2","on":"Увімк.","dhw_target":"Уставка"}};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); // texte → HTML sûr

  const CSS = `
:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--ah-heat:var(--appliance-heat-color,#ff8a3d);--ah-cold:var(--appliance-cold-color,#2b9af9);
  --ah-alert:var(--appliance-alert-color,#db4437)}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.heating .badge{background:color-mix(in srgb,var(--ah-heat) 22%,transparent);color:var(--ah-heat)}
.dhw .badge,.cooling .badge{background:color-mix(in srgb,var(--ah-cold) 22%,transparent);color:var(--ah-cold)}
.alarm .badge{background:color-mix(in srgb,var(--ah-alert) 22%,transparent);color:var(--ah-alert)}
svg{display:block;width:100%;max-width:calc(100% * var(--illus-scale,1));height:var(--appliance-illustration-height,auto);margin:2px auto 0;overflow:visible}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(76px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
/* libellé long : passe sur 2 lignes au lieu d'être coupé (le libellé complet est aussi en infobulle) */
.tile .l span{min-width:0;overflow:hidden;white-space:normal;overflow-wrap:anywhere;text-align:center;line-height:12px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}

/* ---- illustration ---- */
.fan{transform-box:fill-box;transform-origin:50% 50%}
.run .fan{animation:spin var(--ah-spin,.7s) linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.air{opacity:.3}
.run .air{animation:air 1.1s ease-in-out infinite}
.run .air.b{animation-delay:.18s}.run .air.c{animation-delay:.36s}
@keyframes air{0%{opacity:.15;transform:translateX(-4px)}50%{opacity:.95}100%{opacity:.15;transform:translateX(5px)}}
.dash{stroke-dasharray:4 7;opacity:0}
.run .dash.pri,.z1 .dash.z1,.z2 .dash.z2{opacity:.95;animation:flow 1s linear infinite}
@keyframes flow{to{stroke-dashoffset:-11}}
.pump .tri{fill:#e6ebf0;transform-box:fill-box;transform-origin:50% 50%}
.z1 .pump.p1 .tri,.z2 .pump.p2 .tri{fill:#7fe3a0}
.led{fill:#6b7480}
.heating .led{fill:#ff8a3d}.dhw .led{fill:#3fa3ff}.cooling .led{fill:#4dd0e1}.standby .led{fill:#43a047}.alarm .led{fill:#db4437;animation:blink .8s steps(2) infinite}
@keyframes blink{50%{opacity:.15}}
.dsp{fill:#7fe3ff;font:700 11px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif);text-anchor:middle}
.alarm .dsp{fill:#ffb74d}.off .dsp{fill:#3b4a5c}
.off .body-shade{opacity:.55}
.zlabel{fill:var(--secondary-text-color);font:600 9px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif);text-anchor:middle}
.rad{fill:#e9edf1;transition:fill .8s}
.z1 .rad1{fill:color-mix(in srgb,var(--ah-flowc,#e5533d) 38%,#f4f6f8)}.z2 .rad2{fill:color-mix(in srgb,var(--ah-flowc,#e5533d) 38%,#f4f6f8)}
.one [data-z="2"]{display:none}
.em[hidden]{display:none}
.zoff{transition:opacity .6s}
.dhwmode .zone{opacity:.45}
.hasdhw.dhwmode .zone{opacity:1}.hasdhw .zone.zdim{opacity:.45}
.hasdhw2 .flo2{display:none}
.tk-water{fill:var(--ah-tk,#7fb4e8);transition:fill .8s}
.tk-t{fill:#fff;font:700 9px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif);text-anchor:middle;paint-order:stroke;stroke:rgba(0,0,0,.35);stroke-width:2px}
.noanim *{animation:none!important}
`;

  // Schéma : unité extérieure (g.), module intérieur (m.), collecteurs départ / retour, 2 circulateurs, 2 émetteurs
  const SVG = `
<svg viewBox="0 0 330 190" role="img" aria-label="air water heat pump">
 <defs>
  <linearGradient id="ah-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d9dfe6"/></linearGradient>
  <linearGradient id="ah-mod" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f4f6f9"/><stop offset="1" stop-color="#d3d9e0"/></linearGradient>
 </defs>
 <!-- flux d'air -->
 <g fill="none" stroke="#8fd0f7" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
  <path class="air a" d="M6 78 Q16 76 24 82 M19 76 L25 82 L17 85"/>
  <path class="air b" d="M6 92 Q16 90 24 96 M19 90 L25 96 L17 99"/>
  <path class="air c" d="M6 106 Q16 104 24 110 M19 104 L25 110 L17 113"/>
 </g>
 <!-- unité extérieure -->
 <rect x="34" y="60" width="84" height="76" rx="7" fill="#000" opacity=".12" transform="translate(2 3)"/>
 <rect class="body-shade" x="32" y="58" width="84" height="76" rx="7" fill="url(#ah-body)" stroke="#aeb6c0" stroke-width="1.2"/>
 <rect x="38" y="64" width="48" height="64" rx="5" fill="#cfd6de"/>
 <circle cx="62" cy="96" r="25" fill="#1b232d" stroke="#2c3744" stroke-width="1.5"/>
 <g class="fan" fill="#59636f" stroke="#2c3744" stroke-width=".6">
  <path d="M62 96 C56 84 60 74 66 72 C70 80 68 90 62 96Z"/>
  <path d="M62 96 C73 90 83 92 85 98 C77 103 67 102 62 96Z"/>
  <path d="M62 96 C64 109 58 118 51 118 C49 110 54 101 62 96Z"/>
  <path d="M62 96 C50 101 40 98 39 91 C47 87 57 89 62 96Z"/>
  <path d="M62 96 C56 90 52 80 56 74 C63 77 66 88 62 96Z" transform="rotate(30 62 96)"/>
  <path d="M62 96 C70 86 78 84 82 88 C80 95 72 100 62 96Z" transform="rotate(-40 62 96)"/>
 </g>
 <circle cx="62" cy="96" r="5" fill="#9aa3ad" stroke="#2c3744"/>
 <rect x="92" y="70" width="18" height="9" rx="2" fill="#7a8a9c"/>
 <rect x="36" y="134" width="12" height="4" rx="1" fill="#9aa3ad"/><rect x="100" y="134" width="12" height="4" rx="1" fill="#9aa3ad"/>
 <!-- liaisons unité extérieure → module intérieur -->
 <g fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
  <path d="M116 80 H128 L134 76 H152" style="stroke:var(--ah-flowc,#e5533d)"/>
  <path d="M116 104 H128 L134 108 H152" style="stroke:var(--ah-retc,#3b8fe8)"/>
 </g>
 <g stroke="#fff" stroke-width="1.8" stroke-linecap="round" fill="none">
  <path class="dash pri" d="M116 80 H128 L134 76 H152"/><path class="dash pri" d="M152 108 H134 L128 104 H116"/>
 </g>
 <!-- module intérieur -->
 <rect x="154" y="52" width="46" height="90" rx="7" fill="#000" opacity=".12" transform="translate(2 3)"/>
 <rect class="body-shade" x="152" y="50" width="46" height="90" rx="7" fill="url(#ah-mod)" stroke="#aeb6c0" stroke-width="1.2"/>
 <rect x="160" y="58" width="30" height="44" rx="4" fill="#0e1b2c" stroke="#27394f"/>
 <text class="dsp" id="dsp" x="175" y="84">--</text>
 <circle class="led" cx="175" cy="93" r="2.6"/>
 <rect x="160" y="108" width="30" height="26" rx="3" fill="#aab2bb"/>
 <!-- collecteurs : départ (rouge) à gauche, retour (bleu) à droite -->
 <g class="zone zoff" fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
  <path d="M198 108 H222 V70 H302 V62" style="stroke:var(--ah-retc,#3b8fe8)"/>
  <path data-z="2" d="M222 108 V166 H292 V158" style="stroke:var(--ah-retc,#3b8fe8)"/>
  <path d="M198 76 H210 V40 H238" style="stroke:var(--ah-flowc,#e5533d)"/>
  <path data-z="2" d="M210 76 V134 H238" style="stroke:var(--ah-flowc,#e5533d)"/>
  <path d="M262 40 H284" style="stroke:var(--ah-flowc,#e5533d)"/>
  <path data-z="2" d="M262 134 H286" style="stroke:var(--ah-flowc,#e5533d)"/>
 </g>
 <!-- zone 1 : circulateur + émetteur (radiateur ou plancher chauffant, option zone1_type) -->
 <g class="zone" id="em1">
  <g class="pump p1"><circle cx="250" cy="40" r="12" fill="#cfd6de" stroke="#8f99a4" stroke-width="1.6"/><circle cx="250" cy="40" r="8.6" fill="#2b3440"/><path class="tri" d="M247 35 L255 40 L247 45Z"/></g>
  <g class="em" data-em="radiator" transform="translate(286 20)">
   <rect x="1" y="1" width="40" height="40" rx="4" fill="#000" opacity=".1"/>
   <g class="rad rad1" stroke="#aab3bd" stroke-width="1">
    <rect x="0" y="0" width="40" height="6" rx="2.5"/><rect x="0" y="34" width="40" height="6" rx="2.5"/>
    <rect x="3" y="3" width="5" height="34" rx="2.5"/><rect x="11" y="3" width="5" height="34" rx="2.5"/>
    <rect x="19" y="3" width="5" height="34" rx="2.5"/><rect x="27" y="3" width="5" height="34" rx="2.5"/><rect x="35" y="3" width="3" height="34" rx="1.5"/>
   </g>
  </g>
  <g class="em" data-em="dhw" transform="translate(286 18)">
   <rect x="3" y="3" width="36" height="42" rx="9" fill="#000" opacity=".12"/>
   <rect x="2" y="2" width="36" height="42" rx="9" fill="#e9edf1" stroke="#aab3bd" stroke-width="1.2"/>
   <rect class="tk-water" x="5" y="6" width="30" height="35" rx="7"/>
   <path d="M0 22 H30 V26 H10 V30 H30 V34 H10 V38 H16" fill="none" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="stroke:var(--ah-flowc,#e5533d)" opacity=".85"/>
   <path d="M16 38 V44" fill="none" stroke-width="2.4" stroke-linecap="round" style="stroke:var(--ah-retc,#3b8fe8)"/>
   <text class="tk-t" id="tk1" x="20" y="17">--</text>
  </g>
  <g class="em" data-em="floor"><rect x="284" y="19" width="44" height="42" rx="4" fill="#2a3340" opacity=".12"/>
  <path d="M286 40 H320 V28 H292 V34 H314 V46 H294 V52 H320 V60 H294" fill="none" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" style="stroke:var(--ah-flowc,#e5533d)"/></g>
 </g>
 <!-- zone 2 : circulateur + émetteur (plancher chauffant ou radiateur, option zone2_type) -->
 <g class="zone" id="em2" data-z="2">
  <g class="pump p2"><circle cx="250" cy="134" r="12" fill="#cfd6de" stroke="#8f99a4" stroke-width="1.6"/><circle cx="250" cy="134" r="8.6" fill="#2b3440"/><path class="tri" d="M247 129 L255 134 L247 139Z"/></g>
  <g class="em" data-em="radiator" transform="translate(286 114)">
   <rect x="1" y="1" width="40" height="40" rx="4" fill="#000" opacity=".1"/>
   <g class="rad rad2" stroke="#aab3bd" stroke-width="1">
    <rect x="0" y="0" width="40" height="6" rx="2.5"/><rect x="0" y="34" width="40" height="6" rx="2.5"/>
    <rect x="3" y="3" width="5" height="34" rx="2.5"/><rect x="11" y="3" width="5" height="34" rx="2.5"/>
    <rect x="19" y="3" width="5" height="34" rx="2.5"/><rect x="27" y="3" width="5" height="34" rx="2.5"/><rect x="35" y="3" width="3" height="34" rx="1.5"/>
   </g>
  </g>
  <g class="em" data-em="dhw" transform="translate(286 114)">
   <rect x="3" y="3" width="36" height="42" rx="9" fill="#000" opacity=".12"/>
   <rect x="2" y="2" width="36" height="42" rx="9" fill="#e9edf1" stroke="#aab3bd" stroke-width="1.2"/>
   <rect class="tk-water" x="5" y="6" width="30" height="35" rx="7"/>
   <path d="M0 20 H30 V24 H10 V28 H30 V32 H10 V36 H6" fill="none" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="stroke:var(--ah-flowc,#e5533d)" opacity=".85"/>
   <path d="M6 36 V44" fill="none" stroke-width="2.4" stroke-linecap="round" style="stroke:var(--ah-retc,#3b8fe8)"/>
   <text class="tk-t" id="tk2" x="20" y="15">--</text>
  </g>
  <g class="em" data-em="floor"><rect x="284" y="116" width="44" height="42" rx="4" fill="#2a3340" opacity=".12"/>
  <path d="M286 134 H320 V122 H292 V128 H314 V140 H294 V146 H320 V154 H294" fill="none" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" style="stroke:var(--ah-flowc,#e5533d)"/></g>
 </g>
 <!-- animation de l'eau dans les deux zones -->
 <g class="zone" stroke="#fff" stroke-width="1.8" stroke-linecap="round" fill="none">
  <path class="dash z1" d="M198 76 H210 V40 H238 M262 40 H286"/>
  <path class="dash z1" d="M302 62 V70 H222 V108 H198"/>
  <path class="dash z2" data-z="2" d="M210 76 V134 H238 M262 134 H286 M292 158 V166 H222"/>
  <path class="dash z2 flo2" data-z="2" d="M320 122 H292 M294 154 H292 V158"/>
 </g>
 <text class="zlabel" id="zl1" x="306" y="14">Zone 1</text>
 <text class="zlabel" data-z="2" id="zl2" x="306" y="180">Zone 2</text>
</svg>`;

  const TILES = [
    ['heat', 'mdi:heat-wave', 'show_heat', 'entity_heat_power'],
    ['power', 'mdi:flash', 'show_power', 'entity_power'],
    ['cop', 'mdi:speedometer', 'show_cop', 'entity_cop'],
    ['freq', 'mdi:fan', 'show_compressor', 'entity_frequency'],
    ['demand', 'mdi:gauge', 'show_compressor', 'entity_demand'],
    ['flow', 'mdi:thermometer-chevron-up', 'show_temps', 'entity_flow_temp'],
    ['ret', 'mdi:thermometer-chevron-down', 'show_temps', 'entity_return_temp'],
    ['delta', 'mdi:delta', 'show_temps', 'entity_flow_temp'],
    ['dhw_temp', 'mdi:water-boiler', 'show_temps', 'entity_dhw_temp'],
    ['dhw_target', 'mdi:target', 'show_temps', 'entity_dhw_target'],
    ['buffer', 'mdi:storage-tank', 'show_temps', 'entity_buffer_temp'],
    ['outdoor', 'mdi:thermometer', 'show_temps', 'entity_outdoor_temp'],
    ['energy', 'mdi:lightning-bolt-circle', 'show_energy', 'entity_energy'],
    ['heat_energy', 'mdi:fire-circle', 'show_energy', 'entity_heat_energy'],
    ['backup', 'mdi:heating-coil', 'show_backup', 'entity_backup'],
    ['immersion', 'mdi:water-boiler-alert', 'show_backup', 'entity_immersion'],
    ['boiler', 'mdi:water-boiler', 'show_backup', 'entity_boiler'],
  ];
  const SHOW = ['show_status', 'show_heat', 'show_power', 'show_cop', 'show_compressor', 'show_temps', 'show_energy', 'show_backup', 'animations'];

  class ApplianceAirWaterHeatPumpCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        entity_status: 'climate;sensor:heat_pump_state', entity_power: 'sensor@power:power_input;sensor@power!output|heat|energy|production|produced|compressor_power|apparent|reactive|max|min+one',
        entity_heat_power: 'sensor@power:power_output', entity_cop: 'sensor:cop', entity_frequency: 'sensor:fan_frequency', entity_demand: 'sensor:demand_percentage',
        entity_outdoor_temp: 'sensor:outside_temperature|outdoor_temperature',
        entity_flow_temp: 'sensor:water_outlet_temperature|secondary_circuit_supply_temperature|flow_temperature|supply_temperature!primary|target|set|boiler',
        entity_return_temp: 'sensor:water_inlet_temperature|secondary_circuit_return_temperature|return_temperature!primary|boiler',
        entity_dhw_temp: 'sensor:dhw_top_temperature|tank_temperature|tank_water_temperature|dhw_storage_temperature!mixing', entity_dhw_target: 'sensor:dhw_target_temperature',
        entity_buffer_temp: 'sensor:buffer_top_temperature|mixing_tank_temperature', entity_energy: 'sensor@energy:electricity_used|energy_consumed;$energy',
        entity_heat_energy: 'sensor@energy:energy_output', entity_pump_1: 'binary_sensor:indoor_unit_water_pump_state|water_pump_status|circulation_pump!domestic|dhw',
        entity_pump_2: 'binary_sensor:indoor_unit_auxiliary_pump_state', entity_valve: 'binary_sensor:valve_3way_status|indoor_unit_dhw_valve_or_pump_state',
        entity_backup: 'binary_sensor:booster_heater_status|indoor_unit_electric_heater_state', entity_immersion: 'binary_sensor:immersion_heater_status',
        entity_boiler: 'binary_sensor:boiler_status|indoor_unit_gas_boiler_state',
      };
    }

    // config exposée sous le nom standard : card-mod (findConfig) lit node.config / node._config
    get _config() { return this._c; }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {});
      const f = (re, dom) => ids.find((i) => (!dom || i.startsWith(dom + '.')) && re.test(i)) || '';
      return {
        entity_status: f(/pac|heat_?pump|pompe_a_chaleur|aerothermie/i, 'climate'),
        entity_heat_power: f(/(pac|heat_?pump|pompe_a_chaleur).*(power|puissance|produite)/i, 'sensor'),
        entity_flow_temp: f(/(pac|heat_?pump|pompe_a_chaleur).*(flow|depart|départ)/i, 'sensor'),
      };
    }
    static getConfigForm() {
      const ent = (name, domain, extra = {}) => ({ name, selector: { entity: { domain, ...extra } } });
      const EMITTERS = (h) => [{ value: 'radiator', label: window.applianceEditorLabel('emitter_radiator', h) }, { value: 'floor', label: window.applianceEditorLabel('emitter_floor', h) }, { value: 'dhw', label: window.applianceEditorLabel('emitter_dhw', h) }];
      const RELAY = ['binary_sensor', 'switch', 'input_boolean', 'sensor'];
      return {
        schema: [
          { name: 'device', selector: { device: { multiple: true } } },
          { name: 'name', selector: { text: {} } },
          ...(window.applianceLgForm ? window.applianceLgForm('air_water_heat_pump') : []),
          { name: 'labels', selector: { object: {} } },
          { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
          { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
          ent('entity_status', ['climate', 'sensor', 'select', 'input_select', 'water_heater']),
          { type: 'grid', name: '', schema: [ent('entity_heat_power', 'sensor'), ent('entity_power', 'sensor'), ent('entity_cop', 'sensor')] },
          { type: 'grid', name: '', schema: [ent('entity_frequency', 'sensor'), ent('entity_demand', 'sensor'), ent('entity_outdoor_temp', 'sensor')] },
          { type: 'grid', name: '', schema: [ent('entity_flow_temp', 'sensor'), ent('entity_return_temp', 'sensor')] },
          { type: 'grid', name: '', schema: [ent('entity_dhw_temp', ['sensor', 'water_heater']), ent('entity_dhw_target', ['sensor', 'number', 'input_number', 'water_heater']), ent('entity_buffer_temp', 'sensor')] },
          { type: 'grid', name: '', schema: [ent('entity_energy', 'sensor'), ent('entity_heat_energy', 'sensor')] },
          { type: 'grid', name: '', schema: [ent('entity_pump_1', RELAY), ent('entity_pump_2', RELAY), ent('entity_valve', RELAY)] },
          { type: 'grid', name: '', schema: [ent('entity_backup', RELAY), ent('entity_immersion', RELAY), ent('entity_boiler', RELAY)] },
          { type: 'grid', name: '', schema: [
            { name: 'threshold', selector: { number: { min: 0, max: 5000, step: 5, mode: 'box', unit_of_measurement: 'W' } } },
            { name: 'frequency_threshold', selector: { number: { min: 0, max: 200, step: 1, mode: 'box', unit_of_measurement: 'Hz' } } },
            { name: 'standby_threshold', selector: { number: { min: 0, max: 5000, step: 1, mode: 'box', unit_of_measurement: 'W' } } },
          ] },
          { type: 'grid', name: '', schema: [
            { name: 'zones', selector: { number: { min: 1, max: 2, step: 1, mode: 'box' } } },
            { name: 'zone1_type', selector: { select: { mode: 'dropdown', options: EMITTERS(this._hass) } } },
            { name: 'zone2_type', selector: { select: { mode: 'dropdown', options: EMITTERS(this._hass) } } },
          ] },
          { type: 'grid', name: '', schema: SHOW.map((name) => ({ name, selector: { boolean: {} }, default: true })) },
          window.applianceTempField,
          ...window.applianceActionFields,
          { name: 'language', selector: { select: { options: Object.keys(T) } } },
        ],
        computeHelper: (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help') : undefined),
        computeLabel: (s) => window.applianceEditorLabel(s.name),
      };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { ...Object.fromEntries(SHOW.map((k) => [k, true])), threshold: 100, frequency_threshold: 0, standby_threshold: 0, zones: 2, zone1_type: 'radiator', zone2_type: 'floor', ...c };
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 12, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    // libellé perso (option labels) sinon traduction
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass.states[id]; }
    _num(id) { return window.applianceNum(this._st(id)); }
    _watts(id) { return window.applianceWatts(this._st(id)); }
    // relais (binary_sensor, switch…) : on / off ; capteur numérique : marche au-dessus de 0
    _on(id) {
      const s = this._st(id); if (!s) return false;
      const v = this._num(id);
      return isNaN(v) ? /^(on|true|running|marche|en cours|activ|heat|cool)/i.test(String(s.state)) : v > 0;
    }
    _unit(id, d) { const s = this._st(id); return (s && s.attributes && s.attributes.unit_of_measurement) || d; }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    _kw(w) { return isNaN(w) ? ['--', ''] : w >= 1000 ? [this._fmt(w / 1000, 2), 'kW'] : [this._fmt(w, 0), 'W']; }
    // Compteurs d'énergie toujours en kWh (Wh et MWh convertis), sans décimale au-delà de 1000 kWh
    _kwh(id) {
      const v = this._num(id), u = String(this._unit(id, 'kWh'));
      const k = isNaN(v) ? NaN : /^wh$/i.test(u) ? v / 1000 : /^mwh$/i.test(u) ? v * 1000 : /^gwh$/i.test(u) ? v * 1e6 : v;
      return [this._fmt(k, Math.abs(k) >= 1000 ? 0 : 1), 'kWh'];
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${CSS}</style><ha-card><div class="wrap">
        <div class="head"><div class="title" id="title"></div><div class="badge" id="badge"></div></div>
        ${SVG}
        <div class="tiles" id="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </div></ha-card>`;
      if (window.applianceLgArt) window.applianceLgArt(this, 'air_water_heat_pump', this._c, root.querySelector('svg')); // LG: drawing in the file of the LG models
      window.applianceBindIllus(this, root.querySelector('svg'), () => { const c = this._c; window.applianceMore(this, c.entity_status || c.entity_heat_power || c.entity_flow_temp); });
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    // État : entité climate / texte si fournie, sinon fréquence du compresseur, puissance électrique ou circulateurs
    _compute() {
      const c = this._c, pw = this._watts(c.entity_power), heat = this._watts(c.entity_heat_power), freq = this._num(c.entity_frequency);
      const s = this._st(c.entity_status);
      const state = s ? String(s.state).toLowerCase() : '';
      const action = s ? String((s.attributes || {}).hvac_action || '').toLowerCase() : '';
      const txt = `${state} ${action}`, key = action || state;
      // compresseur : fréquence au-dessus du seuil, sinon puissance électrique, sinon puissance thermique
      const run = !isNaN(freq) ? freq > (+c.frequency_threshold || 0)
        : !isNaN(pw) ? pw > c.threshold : !isNaN(heat) ? heat > 0 : false;
      const valve = c.entity_valve ? this._on(c.entity_valve) : false; // vanne 3 voies : activée = eau chaude sanitaire
      const p1 = c.entity_pump_1 ? this._on(c.entity_pump_1) : run && (this._zt(1) === 'dhw' || !valve);
      const p2 = c.entity_pump_2 ? this._on(c.entity_pump_2) : run && (this._zt(2) === 'dhw' || !valve);
      let st;
      if (/alarm|alarme|error|erreur|fault|défaut|defaut|lock|verrou/.test(txt)) st = 'alarm';
      else if (s && /^(unavailable|unknown|off|arr[eê]t|eteint|éteint)$/.test(state)) st = 'off';
      else if (/idle|standby|veille|attente/.test(action)) st = 'standby';
      else if (/dhw|ecs|hot.?water|eau.?chaude|sanitaire/.test(txt) || (s && String(c.entity_status).startsWith('water_heater.'))) st = 'dhw';
      else if (/cool|rafra|froid/.test(key) && key !== 'heat_cool') st = 'cooling';
      else if (/heat|chauff|compress|running|marche|^on/.test(key)) st = 'heating';
      else if (s) st = 'standby';
      else if (run) st = valve ? 'dhw' : 'heating';
      else if (p1 || p2) st = 'standby';
      // sous tension sans demande (ex. 27 W en saison de chauffe) : « Veille » plutôt qu'« Arrêt »
      else if (+c.standby_threshold > 0 && !isNaN(pw) && pw > +c.standby_threshold) st = 'standby';
      else st = 'off';
      // en mode eau chaude, la vanne 3 voies ferme les zones : seul le circuit primaire est animé
      const dhw = st === 'dhw' || valve;
      // zone ballon (zoneN_type: dhw, #1009) : circulée en mode eau chaude (circulateur réglé, sinon compresseur en marche ou état « eau chaude »),
      // à l'arrêt en chauffage ; les autres zones s'arrêtent en mode eau chaude
      const zt = (n) => this._zt(n), zon = (n, p) => (zt(n) === 'dhw' ? dhw && st !== 'off' && (c['entity_pump_' + n] ? p : run || st === 'dhw') : p && !dhw);
      return { st, run: run && st !== 'off', z1: zon(1, p1), z2: zon(2, p2), dhw, pw, heat, freq };
    }

    // type de la zone n : radiator, floor ou dhw (ballon d'eau chaude, #1009)
    _zt(n) { const v = this._c['zone' + n + '_type']; return ['floor', 'radiator', 'dhw'].includes(v) ? v : n === 1 ? 'radiator' : 'floor'; }
    // température du ballon : capteur, ou attribut current_temperature d'une entité water_heater
    _dhwT(id) {
      const s = this._st(id); if (!s) return NaN;
      if (String(id).startsWith('water_heater.')) { const v = Number((s.attributes || {}).current_temperature); return Number.isFinite(v) ? v : NaN; }
      return this._num(id);
    }
    _dhwSet(id) {
      const s = this._st(id); if (!s) return NaN;
      if (String(id).startsWith('water_heater.')) { const v = Number((s.attributes || {}).temperature); return Number.isFinite(v) ? v : NaN; }
      return this._num(id);
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, card = this._card, r = this._root;
      const { st, run, z1, z2, dhw, pw, heat, freq } = this._compute();
      // températures dans l'unité d'affichage (°C / °F)
      const tu = window.applianceTemp(this._hass, c), tv = (id) => tu.conv(this._num(id), this._st(id));
      const flow = tv(c.entity_flow_temp), ret = tv(c.entity_return_temp);
      const zones = +c.zones === 1 ? [1] : [1, 2], hasDhw = zones.some((n) => this._zt(n) === 'dhw');
      card.className = `${st} ${run ? 'run' : ''} ${z1 ? 'z1' : ''} ${z2 ? 'z2' : ''} ${dhw ? 'dhwmode' : ''} ${hasDhw ? 'hasdhw' : ''} ${this._zt(2) === 'dhw' ? 'hasdhw2' : ''} ${+c.zones === 1 ? 'one' : ''} ${c.animations === false ? 'noanim' : ''}`;
      // émetteur de chaque zone : radiateur, plancher chauffant ou ballon d'eau chaude
      const dT = tu.conv(this._dhwT(c.entity_dhw_temp), this._st(c.entity_dhw_temp));
      // couleur de l'eau du ballon, froide bleue (25 °C) → chaude rouge (60 °C)
      const dC = tu.unit === '°F' ? (dT - 32) / 1.8 : dT, fr = isNaN(dC) ? null : Math.max(0, Math.min(1, (dC - 25) / 35));
      [1, 2].forEach((n) => {
        const ty = this._zt(n), g = r.getElementById('em' + n);
        g.querySelectorAll('.em').forEach((el) => el.toggleAttribute('hidden', el.dataset.em !== ty));
        // en mode eau chaude, la zone de chauffage est grisée ; en chauffage, le ballon reste net mais sans circulation
        g.classList.toggle('zdim', hasDhw && ty !== 'dhw' && dhw);
        if (ty === 'dhw') {
          g.style.setProperty('--ah-tk', fr == null ? '#7fb4e8' : `color-mix(in srgb, #e5533d ${Math.round(fr * 100)}%, #3b8fe8)`);
          r.getElementById('tk' + n).textContent = isNaN(dT) ? '--' : `${Math.round(dT)}°`;
        }
      });
      // départ chaud (rouge-orangé) et retour froid (bleu), comme sur le schéma d'une PAC
      card.style.setProperty('--ah-flowc', '#ee5a3a');
      card.style.setProperty('--ah-retc', '#3b8fe8');
      // le ventilateur accélère avec la demande / fréquence du compresseur
      const dem = this._num(c.entity_demand);
      card.style.setProperty('--ah-spin', `${(1.1 - 0.7 * Math.max(0, Math.min(1, (isNaN(dem) ? 100 : dem) / 100))).toFixed(2)}s`);

      r.getElementById('title').textContent = c.name || this._t('name');
      const badge = r.getElementById('badge'); badge.textContent = this._t(st); badge.style.display = c.show_status === false ? 'none' : '';
      r.getElementById('dsp').textContent = st === 'off' ? 'OFF' : st === 'alarm' ? 'Err' : isNaN(flow) ? '--' : `${Math.round(flow)}°`;
      // zone ballon sans libellé perso : « Eau chaude »
      const zl = (n) => { const L = c.labels && c.labels['zone' + n]; return L != null && L !== '' ? String(L) : this._zt(n) === 'dhw' ? this._t('dhw') : this._t('zone' + n); };
      r.getElementById('zl1').textContent = zl(1);
      r.getElementById('zl2').textContent = zl(2);

      if (this._lgOwn) this._lgOwn({ hass: this._hass, c, badge, st, flow, ret, dhw: dT, dhwSet: tu.conv(this._dhwSet(c.entity_dhw_target), this._st(c.entity_dhw_target)), run: c.entity_frequency || c.entity_power || c.entity_heat_power ? run : null });

      // COP : capteur si fourni, sinon puissance thermique / puissance électrique quand le compresseur tourne
      let cop = this._num(c.entity_cop);
      if (!c.entity_cop && run && heat > 0 && pw > 0) cop = heat / pw;
      const hasCop = c.entity_cop || (c.entity_heat_power && c.entity_power);
      const onoff = (id) => [id, this._t(this._on(id) ? 'on' : 'off'), ''];
      const V = {
        heat: [c.entity_heat_power, ...this._kw(heat)],
        power: [c.entity_power, ...this._kw(pw)],
        cop: [hasCop, this._fmt(cop, 1), ''],
        freq: [c.entity_frequency, this._fmt(freq, 0), this._unit(c.entity_frequency, 'Hz')],
        demand: [c.entity_demand, this._fmt(dem, 0), this._unit(c.entity_demand, '%')],
        flow: [c.entity_flow_temp, this._fmt(flow, 1), tu.unit],
        ret: [c.entity_return_temp, this._fmt(ret, 1), tu.unit],
        delta: [c.entity_flow_temp && c.entity_return_temp, this._fmt(flow - ret, 1), tu.unit === '°F' ? '°F' : 'K'],
        dhw_temp: [c.entity_dhw_temp, this._fmt(dT, 1), tu.unit],
        dhw_target: [c.entity_dhw_target, this._fmt(tu.conv(this._dhwSet(c.entity_dhw_target), this._st(c.entity_dhw_target)), 1), tu.unit],
        buffer: [c.entity_buffer_temp, this._fmt(tv(c.entity_buffer_temp), 1), tu.unit],
        outdoor: [c.entity_outdoor_temp, this._fmt(tv(c.entity_outdoor_temp), 1), tu.unit],
        energy: [c.entity_energy, ...this._kwh(c.entity_energy)],
        heat_energy: [c.entity_heat_energy, ...this._kwh(c.entity_heat_energy)],
        backup: onoff(c.entity_backup),
        immersion: onoff(c.entity_immersion),
        boiler: onoff(c.entity_boiler),
      };
      TILES.forEach(([k, , opt, more]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`); const [shown, val, unit] = V[k];
        el.classList.toggle('hide', !shown || c[opt] === false);
        el.querySelector('.lbl').textContent = this._l(k); el.title = this._l(k);
        // valeur + unité en texte (l'unité vient de l'entité ou de la config)
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
        const id = k === 'cop' && !c.entity_cop ? c.entity_heat_power : c[more];
        el.onclick = () => { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); };
      });
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceAirWaterHeatPumpCard);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: 'Appliance – Air-to-water heat pump / PAC air/eau', names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Animated air-to-water heat pump with two zones: outdoor fan, compressor, circulators, radiators and underfloor heating.', preview: true,
  });
})();
