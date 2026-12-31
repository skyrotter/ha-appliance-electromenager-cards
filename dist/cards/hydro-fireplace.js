/* Carte « Insert bouilleur » — custom:appliance-hydro-fireplace-card
 * Foyer / insert à bois hydro (bouilleur) qui chauffe l'eau des radiateurs et du ballon d'eau chaude sanitaire.
 * Illustration : insert à grande vitre (bûches, flammes), conduit de fumée, départ vers un circulateur, un ballon ECS
 * et un radiateur, retour en bas. États : arrêt (froid), chauffe (feu), braises (feu tombé, eau encore chaude), surchauffe.
 * Tout est facultatif : sans entité d'état, l'état se déduit du circulateur et de la température de départ.
 */
(() => {
  const TAG = 'appliance-hydro-fireplace-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Hydro fireplace","off":"Off","heating":"Burning","cooling":"Embers","alarm":"Overheat","supply":"Supply","return":"Return","dhw":"Hot water","pump":"Circulator","pump_on":"On","pump_off":"Off","power":"Heat output","energy":"Energy","hours":"Runtime","overheat":"Water overheating"},"cs":{"name":"Vodní krb","off":"Vypnuto","heating":"Hoří","cooling":"Žhavé uhlíky","alarm":"Přehřátí","supply":"Přívod","return":"Zpátečka","dhw":"Teplá voda","pump":"Oběhové čerpadlo","pump_on":"Zapnuto","pump_off":"Vypnuto","power":"Tepelný výkon","energy":"Energie","hours":"Doba chodu","overheat":"Voda se přehřívá"},"da":{"name":"Vandbåren pejs","off":"Slukket","heating":"Brænder","cooling":"Gløder","alarm":"Overophedning","supply":"Fremløb","return":"Returløb","dhw":"Varmt vand","pump":"Cirkulationspumpe","pump_on":"Tændt","pump_off":"Slukket","power":"Varmeeffekt","energy":"Energi","hours":"Driftstid","overheat":"Vandet overophedes"},"de":{"name":"Wassergeführter Kamin","off":"Aus","heating":"Brennt","cooling":"Glut","alarm":"Überhitzung","supply":"Vorlauf","return":"Rücklauf","dhw":"Warmwasser","pump":"Umwälzpumpe","pump_on":"An","pump_off":"Aus","power":"Heizleistung","energy":"Energie","hours":"Laufzeit","overheat":"Wasser überhitzt"},"es":{"name":"Chimenea hidro","off":"Apagada","heating":"Encendida","cooling":"Brasas","alarm":"Sobrecalentamiento","supply":"Ida","return":"Retorno","dhw":"ACS","pump":"Bomba","pump_on":"En marcha","pump_off":"Parada","power":"Potencia","energy":"Energía","hours":"Funcionamiento","overheat":"Agua sobrecalentada"},"fr":{"name":"Insert bouilleur","off":"Arrêt","heating":"En feu","cooling":"Braises","alarm":"Surchauffe","supply":"Départ","return":"Retour","dhw":"Ballon ECS","pump":"Circulateur","pump_on":"Marche","pump_off":"Arrêt","power":"Puissance","energy":"Énergie","hours":"Fonctionnement","overheat":"Surchauffe de l'eau"},"hu":{"name":"Vízkörös kandalló","off":"Ki","heating":"Ég","cooling":"Parázs","alarm":"Túlmelegedés","supply":"Előremenő","return":"Visszatérő","dhw":"Melegvíz","pump":"Keringető","pump_on":"Be","pump_off":"Ki","power":"Hőteljesítmény","energy":"Energia","hours":"Üzemidő","overheat":"A víz túlmelegszik"},"it":{"name":"Camino idro","off":"Spento","heating":"Acceso","cooling":"Brace","alarm":"Surriscaldamento","supply":"Mandata","return":"Ritorno","dhw":"Acqua calda","pump":"Circolatore","pump_on":"Acceso","pump_off":"Spento","power":"Potenza termica","energy":"Energia","hours":"Ore di funzionamento","overheat":"Acqua in surriscaldamento"},"nb":{"name":"Vannbåren peis","off":"Av","heating":"Brenner","cooling":"Glør","alarm":"Overoppheting","supply":"Tilløp","return":"Retur","dhw":"Varmtvann","pump":"Sirkulasjonspumpe","pump_on":"På","pump_off":"Av","power":"Varmeeffekt","energy":"Energi","hours":"Driftstid","overheat":"Vannet overopphetes"},"nl":{"name":"Hydro-haard","off":"Uit","heating":"Brandt","cooling":"Gloeiende as","alarm":"Oververhitting","supply":"Aanvoer","return":"Retour","dhw":"Warm water","pump":"Circulatiepomp","pump_on":"Aan","pump_off":"Uit","power":"Warmteafgifte","energy":"Energie","hours":"Looptijd","overheat":"Water oververhit"},"pl":{"name":"Kominek z płaszczem wodnym","off":"Wyłączony","heating":"Pali się","cooling":"Żar","alarm":"Przegrzanie","supply":"Zasilanie","return":"Powrót","dhw":"Ciepła woda","pump":"Pompa obiegowa","pump_on":"Włączona","pump_off":"Wyłączona","power":"Moc cieplna","energy":"Energia","hours":"Czas pracy","overheat":"Przegrzanie wody"},"pt-BR":{"name":"Lareira hidro","off":"Desligada","heating":"Acesa","cooling":"Brasas","alarm":"Superaquecimento","supply":"Ida","return":"Retorno","dhw":"Água quente","pump":"Bomba","pump_on":"Ligada","pump_off":"Desligada","power":"Potência","energy":"Energia","hours":"Funcionamento","overheat":"Água superaquecida"},"pt-PT":{"name":"Recuperador de calor a água","off":"Desligado","heating":"Lume aceso","cooling":"Brasas","alarm":"Sobreaquecimento","supply":"Ida","return":"Retorno","dhw":"AQS","pump":"Circulador","pump_on":"Ligado","pump_off":"Desligado","power":"Potência","energy":"Energia","hours":"Funcionamento","overheat":"Água em sobreaquecimento"},"ro":{"name":"Șemineu hidro","off":"Oprit","heating":"Arde","cooling":"Jar","alarm":"Supraîncălzire","supply":"Tur","return":"Retur","dhw":"Apă caldă","pump":"Pompă de circulație","pump_on":"Pornit","pump_off":"Oprit","power":"Putere termică","energy":"Energie","hours":"Timp de funcționare","overheat":"Apa se supraîncălzește"},"ru":{"name":"Водяной камин","off":"Выкл","heating":"Горит","cooling":"Угли","alarm":"Перегрев","supply":"Подача","return":"Обратка","dhw":"Горячая вода","pump":"Насос","pump_on":"Вкл","pump_off":"Выкл","power":"Тепловая мощность","energy":"Энергия","hours":"Наработка","overheat":"Перегрев воды"},"sr":{"name":"Камин за централно грејање","off":"Искључено","heating":"Гори","cooling":"Жар","alarm":"Прегревање","supply":"Полаз","return":"Поврат","dhw":"Топла вода","pump":"Циркулациона пумпа","pump_on":"Укључено","pump_off":"Искључено","power":"Топлотни учинак","energy":"Енергија","hours":"Време рада","overheat":"Прегревање воде"},"sr-Latn":{"name":"Kamin za centralno grejanje","off":"Isključeno","heating":"Gori","cooling":"Žar","alarm":"Pregrevanje","supply":"Polaz","return":"Povrat","dhw":"Topla voda","pump":"Cirkulaciona pumpa","pump_on":"Uključeno","pump_off":"Isključeno","power":"Toplotni učinak","energy":"Energija","hours":"Vreme rada","overheat":"Pregrevanje vode"},"sv":{"name":"Vattenkamin","off":"Av","heating":"Eldar","cooling":"Glöd","alarm":"Överhettning","supply":"Tillopp","return":"Retur","dhw":"Varmvatten","pump":"Cirkulationspump","pump_on":"På","pump_off":"Av","power":"Värmeeffekt","energy":"Energi","hours":"Gångtid","overheat":"Vattnet överhettas"},"tr":{"name":"Sulu şömine","off":"Kapalı","heating":"Yanıyor","cooling":"Köz","alarm":"Aşırı ısınma","supply":"Gidiş","return":"Dönüş","dhw":"Sıcak su","pump":"Sirkülatör","pump_on":"Açık","pump_off":"Kapalı","power":"Isı çıkışı","energy":"Enerji","hours":"Çalışma süresi","overheat":"Su aşırı ısınıyor"},"uk":{"name":"Водяний камін","off":"Вимк","heating":"Горить","cooling":"Жар","alarm":"Перегрів","supply":"Подача","return":"Зворотна","dhw":"Гаряча вода","pump":"Насос","pump_on":"Увімк","pump_off":"Вимк","power":"Теплова потужність","energy":"Енергія","hours":"Напрацювання","overheat":"Перегрів води"}};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); // texte → HTML sûr

  const CSS = `

:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--hf-heat:var(--appliance-heat-color,#ff8a3d);--hf-cold:var(--appliance-cold-color,#2b9af9);
  --hf-alert:var(--appliance-alert-color,#db4437)}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.heating .badge{background:color-mix(in srgb,var(--hf-heat) 22%,transparent);color:var(--hf-heat)}
.cooling .badge{background:color-mix(in srgb,#c0602a 22%,transparent);color:#c0602a}
.alarm .badge{background:color-mix(in srgb,var(--hf-alert) 22%,transparent);color:var(--hf-alert)}
.alert{display:none;margin-top:4px;font-size:11px;color:var(--hf-alert);font-weight:500;text-align:center}
.alert.on{display:block}
svg{display:block;width:100%;max-width:calc(230px * var(--illus-scale,1));height:var(--appliance-illustration-height,auto);margin:2px auto 0;overflow:visible}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(76px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}
.tile.bad .v{color:var(--hf-alert)}

/* ---- illustration ---- */
.flames{opacity:0;transform-box:fill-box;transform-origin:50% 100%;transform:scaleY(.1);transition:opacity .6s,transform .6s}
.heating .flames,.alarm .flames{opacity:1;transform:scaleY(1)}
.fl{transform-box:fill-box;transform-origin:50% 100%}
.heating .fl,.alarm .fl{animation:hflick .55s ease-in-out infinite alternate}
.fl.f2{animation-duration:.4s!important;animation-delay:-.15s!important}
.fl.f3{animation-duration:.32s!important;animation-delay:-.22s!important}
.fl.f4{animation-duration:.47s!important;animation-delay:-.3s!important}
@keyframes hflick{0%{transform:scale(1,1)}100%{transform:scale(.9,.84) translate(1px,0)}}
.glow{opacity:0;transition:opacity .6s}
.heating .glow,.alarm .glow{opacity:.85;animation:hfpulse 1.7s ease-in-out infinite alternate}
@keyframes hfpulse{to{opacity:.5}}
.embers{opacity:0}
.cooling .embers{animation:hfember 3.6s ease-in-out infinite alternate}
@keyframes hfember{0%{opacity:.85}100%{opacity:.25}}
.log{fill:url(#hflog)}
.heating .log,.alarm .log,.cooling .log{fill:url(#hflogh)}
.puff{opacity:0;transform-box:fill-box;transform-origin:center}
.heating .puff,.alarm .puff{animation:hfrise 3.6s ease-out infinite}
.cooling .puff{animation:hfrise 6s ease-out infinite;fill:#f2f4f6}
.puff:nth-child(2){animation-delay:-1.2s!important}.puff:nth-child(3){animation-delay:-2.4s!important}
@keyframes hfrise{0%{opacity:0;transform:translate(0,8px) scale(.5)}20%{opacity:.55}100%{opacity:0;transform:translate(8px,-30px) scale(1.9)}}
.imp{transform-box:fill-box;transform-origin:50% 50%}
.pumpon .imp{animation:hfspin .5s linear infinite}
@keyframes hfspin{to{transform:rotate(360deg)}}
.pled{fill:#6b7480}.pumpon .pled{fill:#43d36b}
.flow{fill:none;stroke:#fff;stroke-width:1.4;stroke-linecap:round;stroke-dasharray:3 9;opacity:0}
.pumpon .flow{opacity:.75;animation:hfflow 1s linear infinite}
@keyframes hfflow{to{stroke-dashoffset:-12}}
.shim{fill:none;stroke:#ffb36b;stroke-width:1.3;stroke-linecap:round;opacity:0}
.warm .shim{animation:hfshim 2.6s ease-in-out infinite}
.shim:nth-child(2){animation-delay:-.9s!important}.shim:nth-child(3){animation-delay:-1.7s!important}
@keyframes hfshim{0%{opacity:0;transform:translateY(4px)}40%{opacity:.75}100%{opacity:0;transform:translateY(-8px)}}
.alarm .supply{animation:hfblink .8s steps(2) infinite}
@keyframes hfblink{50%{opacity:.35}}
.dsp{fill:#7fe3ff;font:700 9px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif);text-anchor:middle}
.alarm .dsp{fill:#ff6a5a}
.noanim *{animation:none!important}
.noanim .fl{transform:none}
`;

  const SVG = (label) => `
<svg viewBox="0 0 260 200" role="img" aria-label="${esc(label)}">
 <defs>
  <linearGradient id="hfbody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c4148"/><stop offset=".5" stop-color="#2a2e34"/><stop offset="1" stop-color="#1b1e22"/></linearGradient>
  <linearGradient id="hfsteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2b3036"/><stop offset=".35" stop-color="#5b636c"/><stop offset=".6" stop-color="#3b4249"/><stop offset="1" stop-color="#22262b"/></linearGradient>
  <linearGradient id="hftank" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9c1ca"/><stop offset=".3" stop-color="#f3f5f8"/><stop offset=".7" stop-color="#dfe4e9"/><stop offset="1" stop-color="#a9b2bc"/></linearGradient>
  <linearGradient id="hfrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9dee3"/><stop offset=".45" stop-color="#ffffff"/><stop offset="1" stop-color="#c9d0d7"/></linearGradient>
  <linearGradient id="hflog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a5232"/><stop offset="1" stop-color="#4a2f1b"/></linearGradient>
  <linearGradient id="hflogh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a2e16"/><stop offset=".7" stop-color="#2a150b"/><stop offset="1" stop-color="#ff6a1f"/></linearGradient>
  <linearGradient id="hfo" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff4d14"/><stop offset=".6" stop-color="#ff8f2e"/><stop offset="1" stop-color="#ffc061" stop-opacity=".9"/></linearGradient>
  <linearGradient id="hfm" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff9a24"/><stop offset=".7" stop-color="#ffd24a"/><stop offset="1" stop-color="#fff0a0"/></linearGradient>
  <linearGradient id="hfi" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff2b5"/><stop offset="1" stop-color="#ffffff"/></linearGradient>
  <radialGradient id="hfgl" cx=".5" cy="1" r=".9"><stop offset="0" stop-color="#ffb04a" stop-opacity=".95"/><stop offset=".55" stop-color="#ff6a1f" stop-opacity=".35"/><stop offset="1" stop-color="#ff6a1f" stop-opacity="0"/></radialGradient>
  <radialGradient id="hfem" cx=".5" cy="1" r=".7"><stop offset="0" stop-color="#ff4a1a" stop-opacity=".9"/><stop offset="1" stop-color="#ff4a1a" stop-opacity="0"/></radialGradient>
  <clipPath id="hfglass"><rect x="18" y="102" width="114" height="56" rx="2"/></clipPath>
  <clipPath id="hfwin"><rect x="167" y="92" width="26" height="80" rx="9"/></clipPath>
 </defs>
 <ellipse cx="130" cy="192" rx="124" ry="6" fill="#000" opacity=".15"/>
 <!-- retour (bas) : radiateur → ballon → insert -->
 <path id="hfret" d="M231 176 V186 H128 V178" fill="none" stroke="#3f8fd6" stroke-width="4" stroke-linejoin="round"/>
 <path d="M180 178 V186" fill="none" stroke="#3f8fd6" stroke-width="4"/>
 <path class="flow" d="M231 176 V186 H128 V178"/>
 <!-- départ (haut) : insert → circulateur → ballon / radiateur -->
 <g class="supply">
  <path id="hfsup" d="M124 92 V40 H231 V104" fill="none" stroke="#c87f4a" stroke-width="4" stroke-linejoin="round"/>
  <path id="hfsup2" d="M180 40 V70" fill="none" stroke="#c87f4a" stroke-width="4"/>
 </g>
 <path class="flow" d="M124 92 V40 H231 V104"/>
 <path class="flow" d="M180 40 V70"/>
 <circle cx="180" cy="40" r="3.2" fill="#9c6236"/>
 <!-- conduit de fumée -->
 <rect x="66" y="12" width="18" height="76" fill="url(#hfsteel)"/>
 <rect x="63" y="44" width="24" height="5" rx="2" fill="url(#hfsteel)"/>
 <ellipse cx="75" cy="12" rx="9" ry="3" fill="#15181b"/>
 <g fill="#e2e6ea"><circle class="puff" cx="75" cy="9" r="5"/><circle class="puff" cx="73" cy="9" r="4"/><circle class="puff" cx="78" cy="9" r="4.5"/></g>
 <!-- circulateur -->
 <rect x="143" y="24" width="14" height="10" rx="2" fill="#2d343b"/>
 <circle class="pled" cx="150" cy="29" r="1.8"/>
 <circle cx="150" cy="40" r="9" fill="#1f2a35" stroke="#0e1419" stroke-width="1.2"/>
 <circle cx="150" cy="40" r="6.3" fill="#3a4a5a"/>
 <g class="imp"><path d="M150 40 L150 34.5 Q153.5 36 152 39Z M150 40 L155.5 40 Q154 43.5 151 42Z M150 40 L150 45.5 Q146.5 44 148 41Z M150 40 L144.5 40 Q146 36.5 149 38Z" fill="#c4cdd6"/></g>
 <circle cx="150" cy="40" r="1.3" fill="#1f2a35"/>
 <!-- ballon d'eau chaude sanitaire -->
 <rect x="162" y="68" width="36" height="112" rx="14" fill="url(#hftank)" stroke="#8f99a4" stroke-width="1.2"/>
 <rect x="167" y="74" width="26" height="13" rx="3" fill="#0e1b2c" stroke="#27394f"/>
 <text class="dsp" x="180" y="84" id="hfdsp">--</text>
 <rect x="167" y="92" width="26" height="80" rx="9" fill="#cfd6dd"/>
 <g clip-path="url(#hfwin)">
  <rect id="hfwater" x="167" y="92" width="26" height="80" fill="#7fb6e6" opacity=".9"/>
  <path d="M170 160 q10 -4 20 0 M170 152 q10 -4 20 0 M170 144 q10 -4 20 0 M170 136 q10 -4 20 0 M170 128 q10 -4 20 0" fill="none" stroke="#b5763f" stroke-width="2.2" stroke-linecap="round"/>
  <rect x="169" y="92" width="4" height="80" fill="#fff" opacity=".25"/>
 </g>
 <!-- radiateur -->
 <g class="radg">
  <g fill="none"><path class="shim" d="M216 98 q3 -4 0 -8 q-3 -4 0 -8"/><path class="shim" d="M231 98 q3 -4 0 -8 q-3 -4 0 -8"/><path class="shim" d="M246 98 q3 -4 0 -8 q-3 -4 0 -8"/></g>
  <rect x="210" y="104" width="42" height="5" rx="2" fill="#c9d0d7"/>
  <rect x="210" y="171" width="42" height="5" rx="2" fill="#c9d0d7"/>
  <g fill="url(#hfrad)" stroke="#aab3bc" stroke-width=".8">
   <rect x="211" y="102" width="9" height="76" rx="3.5"/><rect x="221.5" y="102" width="9" height="76" rx="3.5"/><rect x="232" y="102" width="9" height="76" rx="3.5"/><rect x="242.5" y="102" width="9" height="76" rx="3.5"/>
  </g>
 </g>
 <!-- insert à bois -->
 <rect x="4" y="86" width="142" height="8" rx="2" fill="#30353b"/>
 <rect x="8" y="92" width="134" height="88" rx="3" fill="url(#hfbody)" stroke="#111417" stroke-width="1.2"/>
 <rect x="14" y="98" width="122" height="64" rx="3" fill="#15181b" stroke="#454c54" stroke-width="1.2"/>
 <rect x="18" y="102" width="114" height="56" rx="2" fill="#0c0e11"/>
 <g clip-path="url(#hfglass)">
  <rect class="glow" x="18" y="102" width="114" height="56" fill="url(#hfgl)"/>
  <rect class="embers" x="18" y="122" width="114" height="36" fill="url(#hfem)"/>
  <!-- bûches -->
  <rect class="log" x="34" y="146" width="62" height="9" rx="4.5" transform="rotate(-6 65 150)"/>
  <rect class="log" x="58" y="147" width="62" height="9" rx="4.5" transform="rotate(7 89 151)"/>
  <ellipse cx="34.5" cy="153" rx="3.5" ry="4.5" fill="#a77a4c"/>
  <g class="flames" id="hfflames">
   <path class="fl f1" d="M42 152 C28 152 30 138 36 132 C36 138 39 137 42 120 C46 136 50 138 50 132 C56 140 56 152 42 152Z" fill="url(#hfo)"/>
   <path class="fl f2" d="M66 152 C50 152 52 134 60 126 C60 134 64 132 66 110 C71 132 74 134 74 127 C82 136 82 152 66 152Z" fill="url(#hfo)"/>
   <path class="fl f3" d="M90 152 C76 152 77 137 84 130 C84 136 87 135 90 116 C94 134 97 136 97 130 C104 139 104 152 90 152Z" fill="url(#hfo)"/>
   <path class="fl f4" d="M112 152 C102 152 103 142 107 137 C107 141 110 140 112 128 C115 140 117 141 117 137 C122 143 122 152 112 152Z" fill="url(#hfo)"/>
   <path class="fl f3" d="M66 152 C57 152 58 142 62 138 C62 142 64 141 66 128 C68 141 70 142 70 138 C75 143 75 152 66 152Z" fill="url(#hfm)"/>
   <path class="fl f2" d="M90 152 C82 152 83 144 86 140 C86 143 88 142 90 132 C92 142 94 143 94 140 C97 144 98 152 90 152Z" fill="url(#hfm)"/>
   <path class="fl f1" d="M66 152 C62 152 62 147 64 145 C64 147 65 146 66 140 C67 146 68 147 68 145 C70 147 70 152 66 152Z" fill="url(#hfi)"/>
  </g>
  <path d="M18 102 L58 102 L18 140Z" fill="#fff" opacity=".07"/>
 </g>
 <!-- tiroir à cendres et grilles d'air -->
 <rect x="20" y="166" width="110" height="10" rx="2" fill="#23272c" stroke="#3b4249" stroke-width=".8"/>
 <g stroke="#0d0f12" stroke-width="2" stroke-linecap="round"><path d="M26 171 H50 M100 171 H124"/></g>
 <rect x="68" y="169" width="14" height="4" rx="1.5" fill="#6b737c"/>
</svg>`;

  const TILES = [
    ['supply', 'mdi:thermometer-chevron-up', 'show_supply'],
    ['return', 'mdi:thermometer-chevron-down', 'show_return'],
    ['dhw', 'mdi:water-boiler', 'show_dhw'],
    ['pump', 'mdi:pump', 'show_circulator'],
    ['power', 'mdi:fire', 'show_power'],
    ['energy', 'mdi:lightning-bolt-circle', 'show_energy'],
    ['hours', 'mdi:timer-outline', 'show_runtime'],
  ];
  const ENT = { supply: 'entity_supply_temp', return: 'entity_return_temp', dhw: 'entity_dhw_temp', pump: 'entity_circulator', power: 'entity_power',
    energy: 'entity_energy', hours: 'entity_runtime' };

  // couleur de l'eau selon la température (°C) : bleu froid (≤ 20) → orange tiède (45) → rouge chaud (≥ 75)
  const STOPS = [[20, [74, 155, 224]], [45, [240, 146, 58]], [75, [226, 60, 40]]];
  const waterColor = (t) => {
    if (isNaN(t)) return null;
    let i = 0; while (i < STOPS.length - 2 && t > STOPS[i + 1][0]) i++;
    const [t0, a] = STOPS[i], [t1, b] = STOPS[i + 1], k = Math.max(0, Math.min(1, (t - t0) / (t1 - t0)));
    return `rgb(${a.map((v, j) => Math.round(v + (b[j] - v) * k)).join(',')})`;
  };

  class ApplianceHydroFireplaceCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'power energy', entity_status: 'climate', entity_return_temp: 'sensor:return_water_temperature|return_temperature', entity_dhw_temp: 'sensor:tank_water_temperature',
      };
    }
    // config exposée sous le nom standard : card-mod (findConfig) lit node.config / node._config
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {});
      const f = (re, dom) => ids.find((i) => (!dom || i.startsWith(dom + '.')) && re.test(i)) || '';
      const fp = /insert|fireplace|chemin|bouilleur|hydro|kamin|recuperador|lareira|chimenea|wood|bois/i;
      return {
        entity_supply_temp: ids.find((i) => i.startsWith('sensor.') && fp.test(i) && /(supply|flow|depart|départ|vorlauf|ida|temp)/i.test(i)) || '',
        entity_circulator: f(/(circulat|circul|pump|pompe|bomba|umwälz)/i, 'switch') || f(/(circulat|circul|pump|pompe|bomba)/i, 'binary_sensor'),
        entity_dhw_temp: f(/(dhw|ecs|ballon|boiler|tank|warmwasser|acs|aqs).*temp/i, 'sensor'),
      };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { ...Object.fromEntries(TILES.map(([, , o]) => [o, true])), show_status: true, circulator_threshold: 5, ...c };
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
    _unit(id, d) { const s = this._st(id); return (s && s.attributes && s.attributes.unit_of_measurement) || d; }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }

    // circulateur : interrupteur / binary_sensor (on/off) ou capteur de puissance (W au-dessus de circulator_threshold)
    _pump() {
      const s = this._st(this._c.entity_circulator);
      if (!s || /^(unavailable|unknown)$/.test(String(s.state))) return { on: null, w: NaN };
      const w = window.applianceWatts(s);
      if (!isNaN(w)) return { on: w > Number(this._c.circulator_threshold), w };
      return { on: /^(on|running|true|1|heat|heating)$/i.test(String(s.state)), w: NaN };
    }

    _compute(sup, ret, act, cool, over) {
      const c = this._c, pump = this._pump();
      const stObj = this._st(c.entity_status);
      let txt = '';
      if (stObj) {
        const a = stObj.attributes || {};
        // climate : hvac_action décrit l'état réel, l'état « heat » n'est que le mode demandé
        txt = a.hvac_action ? String(a.hvac_action).toLowerCase() : String(stObj.state).toLowerCase();
      }
      let st;
      if (/overheat|surchauf|[üu]berhitz|sobrecalent|sobreaquec|alarm|fault|error|erreur|d[ée]faut|st[öo]rung/.test(txt)) st = 'alarm';
      else if (/cool|ember|braise|glut|brasa|refroid|abk[üu]hl/.test(txt)) st = 'cooling';
      else if (/^(on|heat|heating|burning|burn|fire|active|running|true)$|chauff|feu|brenn|heiz|aquec|calent|fuego|lume/.test(txt)) st = 'heating';
      else if (txt && !/^(unavailable|unknown)$/.test(txt)) st = !isNaN(sup) && sup >= cool ? 'cooling' : 'off'; // « off » mais eau encore chaude : braises
      else if (!isNaN(sup)) st = sup >= act || pump.on === true ? 'heating' : (sup >= cool ? 'cooling' : 'off');
      else st = pump.on === true ? 'heating' : 'off';
      // surchauffe : départ ou retour au-dessus de overheat_temp
      if (Math.max(isNaN(sup) ? -Infinity : sup, isNaN(ret) ? -Infinity : ret) > over) st = 'alarm';
      return { st, pump };
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const c = this._c;
      root.innerHTML = `<style>${CSS}</style><ha-card><div class="wrap">
        <div class="head"><div class="title" id="hftitle">${esc(c.name || this._t('name'))}</div><div class="badge" id="hfbadge"></div></div>
        ${SVG(c.name || this._t('name'))}
        <div class="alert" id="hfalert"></div>
        <div class="tiles" id="hftiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${esc(k)}"><div class="l"><ha-icon icon="${esc(ic)}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </div></ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => { const c = this._c; window.applianceMore(this, c.entity_status || c.entity_supply_temp || c.entity_circulator); });
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, card = this._card, r = this._root;
      // températures dans l'unité d'affichage (°C / °F) ; seuils par défaut : 40 / 30 / 90 °C
      const tc = window.applianceTemp(this._hass, c), tv = (id) => tc.conv(this._num(id), this._st(id));
      const sup = tv(c.entity_supply_temp), ret = tv(c.entity_return_temp), dhw = tv(c.entity_dhw_temp);
      const act = Number(c.active_temp ?? tc.c(40)), cool = Number(c.cool_temp ?? tc.c(30)), over = Number(c.overheat_temp ?? tc.c(90));
      const { st, pump } = this._compute(sup, ret, act, cool, over);
      // le circulateur tourne s'il est connu « on », ou par défaut pendant la chauffe
      const pumpRun = pump.on === true || (pump.on === null && (st === 'heating' || st === 'alarm'));
      const warm = st !== 'off';
      card.className = `${st}${pumpRun ? ' pumpon' : ''}${warm ? ' warm' : ''}${c.animations === false ? ' noanim' : ''}`;

      r.getElementById('hftitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('hfbadge'); badge.textContent = this._t(st); badge.style.display = c.show_status === false ? 'none' : '';

      // couleurs de l'eau (°C) : départ, retour, ballon
      const col = (v) => waterColor(tc.toC(v));
      const supCol = col(sup) || (warm ? '#e0603a' : '#c87f4a'), retCol = col(ret) || (warm ? '#5aa0dc' : '#3f8fd6');
      ['hfsup', 'hfsup2'].forEach((id) => r.getElementById(id).setAttribute('stroke', supCol));
      r.getElementById('hfret').setAttribute('stroke', retCol);
      r.getElementById('hfwater').setAttribute('fill', col(dhw) || '#7fb6e6');
      r.getElementById('hfdsp').textContent = !isNaN(dhw) ? `${Math.round(dhw)}°` : (st === 'alarm' ? 'HOT' : '--');

      // alerte de surchauffe
      const hot = Math.max(isNaN(sup) ? -Infinity : sup, isNaN(ret) ? -Infinity : ret);
      const al = st === 'alarm' ? this._t('overheat') + (isFinite(hot) ? ` (${this._fmt(hot, 0)} ${tc.unit})` : '') : '';
      const ae = r.getElementById('hfalert'); ae.textContent = al; ae.classList.toggle('on', !!al);

      // tuiles
      const pw = this._num(c.entity_power), pwU = this._unit(c.entity_power, 'W');
      const pumpV = !isNaN(pump.w) ? this._fmt(pump.w, 0) : (pump.on === null ? '--' : this._t(pump.on ? 'pump_on' : 'pump_off'));
      const V = {
        supply: [c.entity_supply_temp, this._fmt(sup, 1), tc.unit],
        return: [c.entity_return_temp, this._fmt(ret, 1), tc.unit],
        dhw: [c.entity_dhw_temp, this._fmt(dhw, 1), tc.unit],
        pump: [c.entity_circulator, pumpV, !isNaN(pump.w) ? 'W' : ''],
        power: [c.entity_power, /^w$/i.test(pwU) && pw >= 1000 ? this._fmt(pw / 1000, 2) : this._fmt(pw, 1), /^w$/i.test(pwU) && pw >= 1000 ? 'kW' : pwU],
        energy: [c.entity_energy, this._fmt(this._num(c.entity_energy), 1), this._unit(c.entity_energy, 'kWh')],
        hours: [c.entity_runtime, this._fmt(this._num(c.entity_runtime), 0), this._unit(c.entity_runtime, 'h')],
      };
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`); const [ent, val, unit] = V[k];
        el.classList.toggle('hide', !ent || c[opt] === false);
        el.classList.toggle('bad', (k === 'supply' && sup > over) || (k === 'return' && ret > over));
        el.querySelector('.lbl').textContent = this._l(k);
        // valeur + unité en texte (l'unité vient de l'entité ou de la config)
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
        el.onclick = () => { const id = c[ENT[k]]; if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); };
      });
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceHydroFireplaceCard);

  /* ---- éditeur visuel ---- */
  class ApplianceHydroFireplaceCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          this._c = e.detail.value;
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const ent = (name, domain) => ({ name, selector: { entity: domain ? { domain } : {} } });
      const num = (name, min, max, step, unit) => ({ name, selector: { number: { min, max, step, mode: 'box', ...(unit ? { unit_of_measurement: unit } : {}) } } });
      const bool = (name) => ({ name, selector: { boolean: {} }, default: true });
      this._form.hass = this._hass;
      this._form.data = this._c;
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ent('entity_status'),
        ent('entity_supply_temp', ['sensor', 'climate', 'water_heater']), ent('entity_return_temp', 'sensor'), ent('entity_dhw_temp', ['sensor', 'water_heater']),
        ent('entity_circulator', ['switch', 'binary_sensor', 'sensor', 'input_boolean', 'fan']),
        ent('entity_power', 'sensor'), ent('entity_energy', 'sensor'), ent('entity_runtime', 'sensor'),
        { type: 'grid', name: '', schema: [num('active_temp', 0, 200, 1), num('cool_temp', 0, 200, 1), num('overheat_temp', 0, 250, 1), num('circulator_threshold', 0, 500, 0.5, 'W')] },
        window.applianceTempField,
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), ...[...new Set(TILES.map(([, , o]) => o))].map(bool), bool('animations')] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => window.applianceEditorLabel(s.name, this._hass);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceHydroFireplaceCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Insert bouilleur (foyer bois hydro) animé : flammes, circulateur, départ / retour, ballon ECS, radiateur, alerte de surchauffe.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/hydro-fireplace.md',
  });
})();
