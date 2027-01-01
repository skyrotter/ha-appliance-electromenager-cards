/* Carte « Interrupteur simple » — custom:appliance-simple-switch-card
 * Interrupteur mural à bascule (style interrupteur de lumière) pour tout appareil qu'on allume / éteint sans se soucier de ce
 * qu'il commande (ballon d'eau chaude sur prise Zigbee, VMC, pompe…). Appui sur la bascule = marche / arrêt.
 * Tout est facultatif sauf l'interrupteur (entity) : puissance, programmation (état marche / arrêt), temps depuis le dernier
 * changement (last_changed de l'entité). Variantes : bascule seule ou avec voyant lumineux.
 */
(() => {
  const TAG = 'appliance-simple-switch-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"input_event":"Last input event","input_state":"Input state","view":"View","v_side":"Side","v_front":"Front","unknown":"Unknown","name":"Simple switch","on":"On","off":"Off","unavailable":"Unavailable","power":"Power","since":"Since","on_since":"On for","off_since":"Off for","schedule":"Schedule","schedule_on":"Active","schedule_off":"Paused","next":"Next change","btn_on":"Turn on","btn_off":"Turn off"},"cs":{"input_event":"Poslední událost vstupu","input_state":"Stav vstupu","view":"Pohled","v_side":"Z boku","v_front":"Zepředu","unknown":"Neznámé","name":"Jednoduchý spínač","on":"Zapnuto","off":"Vypnuto","unavailable":"Nedostupné","power":"Výkon","since":"Od","on_since":"Zapnuto již","off_since":"Vypnuto již","schedule":"Plán","schedule_on":"Aktivní","schedule_off":"Pozastaveno","next":"Další změna","btn_on":"Zapnout","btn_off":"Vypnout"},"da":{"input_event":"Seneste inputhændelse","input_state":"Inputstatus","view":"Visning","v_side":"Fra siden","v_front":"Forfra","unknown":"Ukendt","name":"Simpel switch","on":"Tændt","off":"Slukket","unavailable":"Utilgængelig","power":"Effekt","since":"Siden","on_since":"Tændt i","off_since":"Slukket i","schedule":"Tidsplan","schedule_on":"Aktiv","schedule_off":"På pause","next":"Næste skift","btn_on":"Tænd","btn_off":"Sluk"},"de":{"input_event":"Letztes Eingabeereignis","input_state":"Eingangszustand","view":"Ansicht","v_side":"Seite","v_front":"Vorne","unknown":"Unbekannt","name":"Einfacher Schalter","on":"An","off":"Aus","unavailable":"Nicht verfügbar","power":"Leistung","since":"Seit","on_since":"An seit","off_since":"Aus seit","schedule":"Zeitplan","schedule_on":"Aktiv","schedule_off":"Pausiert","next":"Nächster Wechsel","btn_on":"Einschalten","btn_off":"Ausschalten"},"es":{"input_event":"Último evento de entrada","input_state":"Estado de entrada","view":"Vista","v_side":"Lateral","v_front":"Frente","unknown":"Desconocido","name":"Interruptor simple","on":"Encendido","off":"Apagado","unavailable":"No disponible","power":"Potencia","since":"Desde","on_since":"Encendido desde","off_since":"Apagado desde","schedule":"Programación","schedule_on":"Activa","schedule_off":"En pausa","next":"Próximo cambio","btn_on":"Encender","btn_off":"Apagar"},"fr":{"input_event":"Dernier événement d’entrée","input_state":"État de l’entrée","view":"Vue","v_side":"Côté","v_front":"Face","unknown":"Inconnu","name":"Interrupteur simple","on":"Marche","off":"Arrêt","unavailable":"Indisponible","power":"Puissance","since":"Depuis","on_since":"Allumé depuis","off_since":"Éteint depuis","schedule":"Programmation","schedule_on":"Active","schedule_off":"En pause","next":"Prochain changement","btn_on":"Allumer","btn_off":"Éteindre"},"hu":{"input_event":"Utolsó bemeneti esemény","input_state":"Bemeneti állapot","view":"Nézet","v_side":"Oldalról","v_front":"Elölről","unknown":"Ismeretlen","name":"Egyszerű kapcsoló","on":"Be","off":"Ki","unavailable":"Nem elérhető","power":"Teljesítmény","since":"Mióta","on_since":"Bekapcsolva","off_since":"Kikapcsolva","schedule":"Ütemezés","schedule_on":"Aktív","schedule_off":"Szüneteltetve","next":"Következő váltás","btn_on":"Bekapcsolás","btn_off":"Kikapcsolás"},"it":{"input_event":"Ultimo evento di ingresso","input_state":"Stato ingresso","view":"Vista","v_side":"Lato","v_front":"Fronte","unknown":"Sconosciuto","name":"Interruttore semplice","on":"Acceso","off":"Spento","unavailable":"Non disponibile","power":"Potenza","since":"Da","on_since":"Acceso da","off_since":"Spento da","schedule":"Programmazione","schedule_on":"Attiva","schedule_off":"In pausa","next":"Prossimo cambio","btn_on":"Accendi","btn_off":"Spegni"},"nb":{"input_event":"Siste inngangshendelse","input_state":"Inngangsstatus","view":"Visning","v_side":"Fra siden","v_front":"Forfra","unknown":"Ukjent","name":"Enkel bryter","on":"På","off":"Av","unavailable":"Utilgjengelig","power":"Effekt","since":"Siden","on_since":"På i","off_since":"Av i","schedule":"Tidsplan","schedule_on":"Aktiv","schedule_off":"På pause","next":"Neste endring","btn_on":"Slå på","btn_off":"Slå av"},"nl":{"input_event":"Laatste invoergebeurtenis","input_state":"Ingangsstatus","view":"Aanzicht","v_side":"Zijkant","v_front":"Voorkant","unknown":"Onbekend","name":"Eenvoudige schakelaar","on":"Aan","off":"Uit","unavailable":"Niet beschikbaar","power":"Vermogen","since":"Sinds","on_since":"Aan sinds","off_since":"Uit sinds","schedule":"Schema","schedule_on":"Actief","schedule_off":"Gepauzeerd","next":"Volgende wijziging","btn_on":"Inschakelen","btn_off":"Uitschakelen"},"pl":{"input_event":"Ostatnie zdarzenie wejścia","input_state":"Stan wejścia","view":"Widok","v_side":"Bok","v_front":"Przód","unknown":"Nieznany","name":"Prosty przełącznik","on":"Włączony","off":"Wyłączony","unavailable":"Niedostępny","power":"Moc","since":"Od","on_since":"Włączony od","off_since":"Wyłączony od","schedule":"Harmonogram","schedule_on":"Aktywny","schedule_off":"Wstrzymany","next":"Następna zmiana","btn_on":"Włącz","btn_off":"Wyłącz"},"pt-BR":{"input_event":"Último evento de entrada","input_state":"Estado da entrada","view":"Vista","v_side":"Lateral","v_front":"Frente","unknown":"Desconhecido","name":"Interruptor simples","on":"Ligado","off":"Desligado","unavailable":"Indisponível","power":"Potência","since":"Desde","on_since":"Ligado há","off_since":"Desligado há","schedule":"Programação","schedule_on":"Ativa","schedule_off":"Em pausa","next":"Próxima alteração","btn_on":"Ligar","btn_off":"Desligar"},"pt-PT":{"input_event":"Último evento de entrada","input_state":"Estado da entrada","view":"Vista","v_side":"Lado","v_front":"Frente","unknown":"Desconhecido","name":"Interruptor simples","on":"Ligado","off":"Desligado","unavailable":"Indisponível","power":"Potência","since":"Desde","on_since":"Ligado há","off_since":"Desligado há","schedule":"Programação","schedule_on":"Ativa","schedule_off":"Em pausa","next":"Próxima alteração","btn_on":"Ligar","btn_off":"Desligar"},"ro":{"input_event":"Ultimul eveniment de intrare","input_state":"Starea intrării","view":"Vedere","v_side":"Lateral","v_front":"Față","unknown":"Necunoscut","name":"Comutator simplu","on":"Pornit","off":"Oprit","unavailable":"Indisponibil","power":"Putere","since":"Din","on_since":"Pornit de","off_since":"Oprit de","schedule":"Program","schedule_on":"Activ","schedule_off":"Pauză","next":"Următoarea schimbare","btn_on":"Pornește","btn_off":"Oprește"},"ru":{"input_event":"Последнее событие входа","input_state":"Состояние входа","view":"Вид","v_side":"Сбоку","v_front":"Спереди","unknown":"Неизвестно","name":"Простой выключатель","on":"Вкл","off":"Выкл","unavailable":"Недоступно","power":"Мощность","since":"С","on_since":"Включён","off_since":"Выключен","schedule":"Расписание","schedule_on":"Активно","schedule_off":"Приостановлено","next":"Следующее изменение","btn_on":"Включить","btn_off":"Выключить"},"sr":{"input_event":"Последњи улазни догађај","input_state":"Стање улаза","view":"Поглед","v_side":"Са стране","v_front":"Спреда","unknown":"Непознато","name":"Једноставан прекидач","on":"Укључено","off":"Искључено","unavailable":"Недоступно","power":"Снага","since":"Од","on_since":"Укључено већ","off_since":"Искључено већ","schedule":"Распоред","schedule_on":"Активно","schedule_off":"Паузирано","next":"Следећа промена","btn_on":"Укључи","btn_off":"Искључи"},"sr-Latn":{"input_event":"Poslednji ulazni događaj","input_state":"Stanje ulaza","view":"Pogled","v_side":"Sa strane","v_front":"Spreda","unknown":"Nepoznato","name":"Jednostavan prekidač","on":"Uključeno","off":"Isključeno","unavailable":"Nedostupno","power":"Snaga","since":"Od","on_since":"Uključeno već","off_since":"Isključeno već","schedule":"Raspored","schedule_on":"Aktivno","schedule_off":"Pauzirano","next":"Sledeća promena","btn_on":"Uključi","btn_off":"Isključi"},"sv":{"input_event":"Senaste ingångshändelse","input_state":"Ingångsstatus","view":"Vy","v_side":"Från sidan","v_front":"Framifrån","unknown":"Okänd","name":"Enkel strömbrytare","on":"På","off":"Av","unavailable":"Otillgänglig","power":"Effekt","since":"Sedan","on_since":"På i","off_since":"Av i","schedule":"Schema","schedule_on":"Aktiv","schedule_off":"Pausad","next":"Nästa ändring","btn_on":"Slå på","btn_off":"Slå av"},"tr":{"input_event":"Son giriş olayı","input_state":"Giriş durumu","view":"Görünüm","v_side":"Yandan","v_front":"Önden","unknown":"Bilinmiyor","name":"Basit anahtar","on":"Açık","off":"Kapalı","unavailable":"Kullanılamıyor","power":"Güç","since":"Başlangıç","on_since":"Açık kalma","off_since":"Kapalı kalma","schedule":"Zamanlama","schedule_on":"Etkin","schedule_off":"Duraklatıldı","next":"Sonraki değişiklik","btn_on":"Aç","btn_off":"Kapat"},"uk":{"input_event":"Остання подія входу","input_state":"Стан входу","view":"Вигляд","v_side":"Збоку","v_front":"Спереду","unknown":"Невідомо","name":"Простий вимикач","on":"Увімк","off":"Вимк","unavailable":"Недоступно","power":"Потужність","since":"З","on_since":"Увімкнено","off_since":"Вимкнено","schedule":"Розклад","schedule_on":"Активний","schedule_off":"Призупинено","next":"Наступна зміна","btn_on":"Увімкнути","btn_off":"Вимкнути"}};
  const ON_RE = /^(on|true|open|opening|heat|cool|auto|heat_cool|fan_only|playing|home|active)$/i;

  const CSS = `
.compact>svg.sw.shelly-input-art{flex:1 1 0;min-height:0;height:0;width:100%;max-width:100%;margin:0 auto;align-self:center}.compact>.shelly-input-readout{flex:0 0 auto;font-size:10px;line-height:13px}.compact>.shelly-input-readout b{font-size:12px;line-height:15px}

.shelly-input-art .si-input-mark{opacity:.08;transition:opacity .24s}.input-on .si-input-mark{opacity:1}.input-event .si-input-mark{animation:si-event .7s ease-out}@keyframes si-event{0%{opacity:1}100%{opacity:.08}}.unavailable .shelly-input-art,.unknown .shelly-input-art{opacity:.5}.noanim .si-input-mark{animation:none!important;transition:none!important}@media(prefers-reduced-motion:reduce){.si-input-mark{animation:none!important;transition:none!important}}.shelly-input-readout{text-align:center;font-size:12px;color:var(--secondary-text-color)}.shelly-input-readout b{display:block;color:var(--primary-text-color);font-size:14px}

:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--ss-on:var(--appliance-ok-color,#43a047);--ss-glow:#ffd45a;--ss-plate:#f3f1ec}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.on .badge{background:color-mix(in srgb,var(--ss-on) 22%,transparent);color:var(--ss-on)}
.body{display:flex;flex-direction:column;align-items:stretch;gap:8px;margin-top:4px}
svg.sw{display:block;flex:0 1 calc(120px * var(--illus-scale,1));width:calc(120px * var(--illus-scale,1));max-width:100%;height:auto;margin:0 auto;overflow:visible}
svg.sw .rk{cursor:pointer}
.side{flex:none;min-width:0}
.ctl{display:flex;justify-content:center;margin-bottom:6px}.ctl.hide{display:none}
.ctl button{display:flex;align-items:center;gap:5px;border:0;border-radius:10px;padding:6px 14px;cursor:pointer;background:var(--secondary-background-color);color:var(--primary-text-color);font:500 12px/16px var(--paper-font-body1_-_font-family,inherit)}
.ctl button ha-icon{--mdc-icon-size:16px}.ctl button:disabled{opacity:.5;cursor:default}
.on .ctl button{background:color-mix(in srgb,var(--ss-on) 28%,var(--secondary-background-color))}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}
/* ---- compact : petits emplacements fixes ---- */
ha-card.compact{display:flex;flex-direction:column;padding:6px}
.compact .head{flex:none;gap:4px}.compact .title{font-size:12px;line-height:16px}.compact .badge{font-size:10px;padding:0 6px}
.compact .body{flex:1 1 auto;min-height:0;flex-direction:row;gap:6px;margin-top:3px;align-items:stretch}
.compact svg.sw{flex:1 1 0;min-width:0;width:auto;height:100%;max-width:none;margin:0}
.compact .side{flex:0 0 46%;display:flex;flex-direction:column;justify-content:center}
.compact .ctl{margin-bottom:3px}.compact .ctl button{padding:3px 10px}.compact .tiles{grid-template-columns:1fr;gap:3px}
.compact .tile{padding:2px 5px;border-radius:8px}.compact .tile .l ha-icon{--mdc-icon-size:12px}.compact .tile .v{font-size:12px;line-height:15px;margin-top:0}
/* ---- illustration : plaque, bascule (haut enfoncé = marche), voyant et halo ---- */
.plate{fill:var(--ss-plate);stroke:#cfcac0;stroke-width:1.4}.plate2{fill:none;stroke:#fff;stroke-opacity:.8;stroke-width:1}
.well{fill:#dedad1;stroke:#c7c2b7;stroke-width:1}
.rk .face{transition:fill .25s}.rk .top{fill:#fbfaf7}.rk .bot{fill:#e7e3da}
.rk .shade{fill:#000;opacity:0;transition:opacity .25s}
.rk .top,.rk .bot{transition:fill .25s}
.on .rk .top{fill:#e7e3da}.on .rk .bot{fill:#fbfaf7}
.on .rk .shade.t{opacity:.12}.off .rk .shade.b,.unavailable .rk .shade.b{opacity:.12}
.rk .mark{fill:none;stroke:#8a857a;stroke-width:2;stroke-linecap:round;transition:stroke .25s}
.on .rk .mark.i{stroke:var(--ss-on)}
.led{fill:#bdb8ad;transition:fill .3s}.on .led{fill:var(--ss-on)}
.ledg{fill:var(--ss-on);opacity:0;transition:opacity .3s}.on .ledg{opacity:.55;animation:sspulse 2.4s ease-in-out infinite alternate}
.halo{fill:url(#sshalo);opacity:0;transition:opacity .5s}.on .halo{opacity:.9}
.off svg.sw .plate,.unavailable svg.sw .plate{filter:brightness(.98)}.unavailable svg.sw{opacity:.55}
.noanim *{animation:none!important}
@keyframes sspulse{to{opacity:.25}}
`;

  const WAVE_RELAYS=Object.freeze({"shelly_wave_1_au":{"label":"Wave 1 AU","type":"relay","shape":"compact","case":"#208dd1","pm":false,"channels":1,"n":6,"codes":["QNSW-001X16AU"],"lr":false},"shelly_wave_1_eu":{"label":"Wave 1 EU (mesh/LR)","type":"relay","shape":"compact","case":"#208dd1","pm":false,"channels":1,"n":6,"codes":["QLSW-001X16EU","QNSW-001X16EU"],"lr":false},"shelly_wave_1_mini":{"label":"Wave 1 Mini","type":"relay","shape":"mini","case":"#208dd1","pm":false,"channels":1,"n":5,"codes":["QMSW-0A1X8EU","QMSW-0A1X8US","QMSW-0A1X8AU"],"lr":false},"shelly_wave_1_mini_lr":{"label":"Wave 1 Mini LR","type":"relay","shape":"mini","case":"#208dd1","pm":false,"channels":1,"n":5,"codes":["QTSW-0A1X8US","QTSW-0A1X8EU"],"lr":false},"shelly_wave_1_us":{"label":"Wave 1 US (mesh/LR)","type":"relay","shape":"compact","case":"#208dd1","pm":false,"channels":1,"n":6,"codes":["QNSW-001X15US","QLSW-001X15US"],"lr":false},"shelly_wave_1pm_au":{"label":"Wave 1PM AU","type":"relay","shape":"compact","case":"#e32c37","pm":true,"channels":1,"n":7,"codes":["QNSW-001P16AU"],"lr":false},"shelly_wave_1pm_eu":{"label":"Wave 1PM EU (mesh/LR)","type":"relay","shape":"compact","case":"#e32c37","pm":true,"channels":1,"n":7,"codes":["QLSW-001P16EU","QNSW-001P16EU"],"lr":false},"shelly_wave_1pm_mini":{"label":"Wave 1PM Mini","type":"relay","shape":"mini","case":"#e32c37","pm":true,"channels":1,"n":4,"codes":["QMSW-0A1P8EU","QMSW-0A1P8US","QMSW-0A1P8AU"],"lr":false},"shelly_wave_1pm_mini_lr":{"label":"Wave 1PM Mini LR","type":"relay","shape":"mini","case":"#e32c37","pm":true,"channels":1,"n":4,"codes":["QTSW-0A1P8EU","QTSW-0A1P8US"],"lr":false},"shelly_wave_1pm_us":{"label":"Wave 1PM US (mesh/LR)","type":"relay","shape":"compact","case":"#e32c37","pm":true,"channels":1,"n":7,"codes":["QNSW-001P15US","QLSW-001P15US"],"lr":false},"shelly_wave_2pm_au":{"label":"Wave 2PM AU","type":"relay","shape":"compact","case":"#222426","pm":true,"channels":2,"n":7,"codes":["QNSW-002P16AU"],"lr":false},"shelly_wave_2pm_eu":{"label":"Wave 2PM EU (mesh/LR)","type":"relay","shape":"compact","case":"#222426","pm":true,"channels":2,"n":7,"codes":["QLSW-002P16EU","QNSW-002P16EU"],"lr":false},"shelly_wave_2pm_us":{"label":"Wave 2PM US (mesh/LR)","type":"relay","shape":"compact","case":"#222426","pm":true,"channels":2,"n":7,"codes":["QNSW-002P14US","QLSW-002P14US"],"lr":false},"shelly_wave_pro_1":{"label":"Wave Pro 1","type":"relay","shape":"pro","case":"#2084cc","pm":false,"channels":1,"n":3,"codes":["QPSW-0A1X16EU","QPSW-0A1X16US","QPSW-0A1X16AU"],"lr":false},"shelly_wave_pro_1_lr":{"label":"Wave Pro 1 LR","type":"relay","shape":"pro","case":"#2084cc","pm":false,"channels":1,"n":3,"codes":["QUSW-0A1X15US"],"lr":true},"shelly_wave_pro_1pm":{"label":"Wave Pro 1PM","type":"relay","shape":"pro","case":"#df3039","pm":true,"channels":1,"n":3,"codes":["QPSW-0A1P16EU","QPSW-0A1P16US","QPSW-0A1P16AU"],"lr":false},"shelly_wave_pro_1pm_lr":{"label":"Wave Pro 1PM LR","type":"relay","shape":"pro","case":"#df3039","pm":true,"channels":1,"n":3,"codes":["QUSW-0A1P15US"],"lr":true},"shelly_wave_pro_2":{"label":"Wave Pro 2","type":"relay","shape":"pro","case":"#4a4d50","pm":false,"channels":2,"n":3,"codes":["QPSW-0A2X16EU","QPSW-0A2X16US","QPSW-0A2X16AU"],"lr":false},"shelly_wave_pro_2_lr":{"label":"Wave Pro 2 LR","type":"relay","shape":"pro","case":"#4a4d50","pm":false,"channels":2,"n":3,"codes":["QUSW-0A2X25US"],"lr":true},"shelly_wave_pro_2pm":{"label":"Wave Pro 2PM","type":"relay","shape":"pro","case":"#282b2d","pm":true,"channels":2,"n":3,"codes":["QPSW-0A2P16EU","QPSW-0A2P16US","QPSW-0A2P16AU"],"lr":false},"shelly_wave_pro_2pm_lr":{"label":"Wave Pro 2PM LR","type":"relay","shape":"pro","case":"#282b2d","pm":true,"channels":2,"n":3,"codes":["QUSW-0A2P16EU","QUSW-0A2P25US"],"lr":true},"shelly_wave_pro_3":{"label":"Wave Pro 3","type":"relay","shape":"pro3","case":"#282b2d","pm":false,"channels":3,"n":3,"codes":["QPSW-0A3X16EU","QPSW-0A3X16US","QPSW-0A3X16AU"],"lr":false},"shelly_wave_pro_3_lr":{"label":"Wave Pro 3 LR","type":"relay","shape":"pro3","case":"#282b2d","pm":false,"channels":3,"n":3,"codes":["QUSW-0A3X16US","QUSW-0A3X16EU"],"lr":true}});
  const waveRelay=c=>{const k=String(c?.model||"").toLowerCase();return Object.hasOwn(WAVE_RELAYS,k)?WAVE_RELAYS[k]:Object.values(WAVE_RELAYS).find(m=>m.codes.some(x=>x.toLowerCase()===k))||null;};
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

  const waveRelayState=(s)=>s&&String(s.entity_id||'').startsWith('switch.')&&['on','off'].includes(s.state)?s.state:'unavailable';
  const waveRelayMeasure=(s)=>{const a=s?.attributes||{},raw=String(s?.state??'');if(!s||!String(s.entity_id||'').startsWith('sensor.')||(a.device_class&&a.device_class!=='power')||!['W','kW'].includes(a.unit_of_measurement)||!/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][-+]?\d+)?$/.test(raw))return NaN;const v=Number(raw)*(a.unit_of_measurement==='kW'?1000:1);return Number.isFinite(v)?v:NaN;};
  const WAVE_RELAY_CSS=`
svg.wave-relay{max-width:calc(150px * var(--illus-scale,1));width:100%}
.compact svg.wave-relay{max-width:none;flex:1 1 0;min-width:0;width:auto;height:100%}
.unavailable svg.wave-relay{opacity:1}
.wr-ind{opacity:0;transition:opacity .35s;fill:var(--ss-on)}.on .wr-ind{opacity:1}
.wr-neutral{fill:#79818a;opacity:.7}.on .wr-neutral{opacity:.25}.unavailable .wr-neutral{opacity:.25}
.noanim .wave-relay *,.unavailable .wave-relay *{transition:none!important;animation:none!important}
@media(prefers-reduced-motion:reduce){.wave-relay *{transition:none!important;animation:none!important}}
`;
  const waveRelayArt=(m,label,c)=>'<svg class="sw wave-relay" role="img" data-view="front" data-model="'+m.label+'" data-order-codes="'+m.codes.join(' ')+'" viewBox="0 0 168 160" aria-label="'+String(label).replace(/[&<>"]/g,'')+'"><g class="rk" role="button" tabindex="0">'+wrModuleArt(m)+'</g>'+(c.show_led!==false?'<rect class="wr-neutral" x="67" y="143" width="34" height="4" rx="2"/><rect class="wr-ind" x="67" y="143" width="34" height="4" rx="2"/>':'')+'</svg>';

  const WAVE_PLUGS=Object.freeze({
    shelly_wave_plug_s:{label:'Wave Plug S EU',code:'QNPL-0A112EU',role:'F',fin:['white']},
    shelly_wave_plug_s_lr:{label:'Wave Plug S EU LR',code:'QLPL-0A112EU',role:'F',fin:['white','black']},
    shelly_wave_plug_uk:{label:'Wave Plug UK',code:'QNPL-001X12UK',role:'G',fin:['white']},
    shelly_wave_plug_uk_lr:{label:'Wave Plug UK LR',code:'QLPL-001X12UK',role:'G',fin:['white']},
    shelly_wave_plug_us:{label:'Wave Plug US',code:'QNPL-001X16US',role:'B',fin:['white']},
    shelly_wave_plug_us_lr:{label:'Wave Plug US LR',code:'QLPL-001X16US',role:'B',fin:['white']},
    shelly_wave_outdoor_plug_s_lr:{label:'Wave Outdoor Plug S EU LR',code:'QLPL-2A112EU',role:'outdoor',fin:['beige']},
  });
  const wavePlug=c=>{const k=String(c?.model||'').toLowerCase();return Object.hasOwn(WAVE_PLUGS,k)?WAVE_PLUGS[k]:Object.values(WAVE_PLUGS).find(m=>m.code.toLowerCase()===k)||null;};
  const wavePlugState=s=>s&&['on','off'].includes(s.state)&&['switch','input_boolean','light'].includes(String(s.entity_id||'').split('.')[0])?s.state:'unavailable';
  const wavePlugPower=s=>{
    if(!s||!String(s.entity_id||'').startsWith('sensor.')||!['W','kW'].includes(s.attributes?.unit_of_measurement)||!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(String(s.state)))return NaN;
    const n=Number(s.state);return Number.isFinite(n)?n*(s.attributes.unit_of_measurement==='kW'?1000:1):NaN;
  };
  const wavePlugFinish=(m,finish)=>m.fin.includes(finish)?finish:m.fin[0];
  const WAVE_CSS=`
svg.wave-plug{max-width:calc(155px * var(--illus-scale,1));width:100%;overflow:visible}
.compact svg.wave-plug{max-width:none;flex:1 1 0;min-width:0;width:auto;height:100%}
.unavailable svg.wave-plug{opacity:1}
.wave-output{opacity:0;transition:opacity .35s;fill:var(--ss-on)}.on .wave-output{opacity:1}
.wave-neutral{fill:#7c858f;opacity:.65}.on .wave-neutral{opacity:.3}.unavailable .wave-neutral{opacity:.25}
.noanim .wave-plug *,.unavailable .wave-plug *{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.wave-plug *{animation:none!important;transition:none!important}}
`;
  const wavePlugArt=(m,label,finish,show=true)=>{
    const f=wavePlugFinish(m,finish),dark=f==='black',out=m.role==='outdoor',us=m.role==='B',uk=m.role==='G',shell=dark?'#282a2e':out?'#b6a89a':'#e5e7e9',lip=dark?'#797d80':out?'#b7ac9f':'#c7ccd0',face=dark?'#35383b':out?'#c1b6ac':'#e7e8e9',inner=dark?'#151719':'#a7adb2',cover=out?'#b0a092':null;
    const rect=(x,y,w,h,r,fill,stroke='none')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width=".8"/>';
    const circle=(x,y,r,col,stroke='none')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'" stroke="'+stroke+'" stroke-width=".9"/>';
    let art='';
    if(us){
      art=rect(13,47,142,64,31,shell,'#a7acb0')+rect(15,49,138,60,29,face,'#edf0f1')+rect(58,66,6,13,1,'#51555b')+rect(82,66,5,12,1,'#51555b')+'<path d="M69 88v-3a5 5 0 0 1 10 0v3Z" fill="#565b61"/>'+circle(125,79,8,'none','#c0c5ca')+'<path d="M125 74v5m-3 -4a4 4 0 1 0 6 0" stroke="#b1b6ba" fill="none" stroke-width=".9"/>'+circle(32,79,1.2,'#91969c');
    }else if(uk){
      art=circle(84,79,56,shell,'#b1b6bc')+circle(84,79,53.5,'none','#c6cbd2')+circle(84,79,49,face,'#e9eaeb')+rect(80,43,8,18,0.6,'#55595e')+rect(57,87,13,7,0.7,'#55595e')+rect(99,87,13,7,0.7,'#55595e')+'<path d="M84 74v5m-3 -3a4 4 0 1 0 6 0" fill="none" stroke="#bdc0c4" stroke-width=".8"/>';
    }else{
      // Type-F frontal recessed socket with visible earth clips, not a rear plug pin drawing.
      const x=out?99:84,r=out?46:53;
      art=(out?'<g><rect x="19" y="69" width="28" height="20" rx="8" fill="'+cover+'" stroke="#91867c"/><ellipse cx="24" cy="79" rx="14" ry="42" fill="'+cover+'" stroke="#91867c"/><path d="M24 42Q17 79 24 117" stroke="#c6b9aa" stroke-width="1.3" fill="none"/></g>':'')+circle(x,79,r,shell,lip)+circle(x,79,r-4,'none',lip)+circle(x,79,r-8,inner,lip)+circle(x,79,r-15,face,inner)+rect(x-3,79-r+9,6,11,1,'#9ca1a2','#73787d')+rect(x-3,79+r-20,6,11,1,'#9ca1a2','#73787d')+circle(x-18,79,5.7,'#45474a','#74797e')+circle(x+18,79,5.7,'#45474a','#74797e');
    }
    return '<svg class="sw wave-plug" viewBox="0 0 168 160" role="img" aria-label="'+String(label).replace(/[&<>"]/g,'')+'" data-view="front" data-variant="'+m.code+'" data-finish="'+f+'"><g class="rk" role="button" tabindex="0">'+art+'</g>'+(show?'<g aria-hidden="true"><rect class="wave-neutral" x="69" y="145" width="30" height="3" rx="1.5"/><rect class="wave-output" x="69" y="145" width="30" height="3" rx="1.5"/></g>':'')+'</svg>';
  };


  const WAVE_INPUTS=Object.freeze({"shelly_wave_i4":{"label":"Wave i4","type":"input","shape":"compact","case":"#e88a29","n":6,"channels":4,"codes":["QNSN-0A24XEU","QNSN-0A24XUS","QNSN-0A24XAU"]},"shelly_wave_i4_dc":{"label":"Wave i4 DC","type":"input","shape":"compact","case":"#f2c629","n":6,"channels":4,"codes":["QNSN-0D24XEU","QNSN-0D24XUS","QNSN-0D24XAU"]},"shelly_wave_i4_dc_lr":{"label":"Wave i4 DC LR","type":"input","shape":"compact","case":"#f2c629","n":6,"channels":4,"codes":["QLSN-0D24XEU","QLSN-0D24XUS"]},"shelly_wave_i4_lr":{"label":"Wave I4 LR","type":"input","shape":"compact","case":"#e88a29","n":6,"channels":4,"codes":["QLSN-0A24XEU","QLSN-0A24XUS"]}});
  const waveInput=c=>{const k=String(c?.model||"").toLowerCase();return Object.hasOwn(WAVE_INPUTS,k)?WAVE_INPUTS[k]:Object.values(WAVE_INPUTS).find(m=>m.codes.some(x=>x.toLowerCase()===k))||null;};
  // Physically front-on, not an electrical diagram. The surrounding indicator is card telemetry,
  // not the printed LEDs or relay contacts. Regional aliases are documented separately.
  const wiModuleArt=(m,cx=84,cy=75,maxH=112)=>{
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

  const waveInputBinary=s=>s&&String(s.entity_id||'').startsWith('binary_sensor.')&&['on','off'].includes(s.state)?s.state:'unknown';
  const waveInputEvent=s=>{
    if(!s||!String(s.entity_id||'').startsWith('event.')||typeof s.attributes?.event_type!=='string'||!s.attributes.event_type||!Number.isFinite(Date.parse(s.state)))return null;
    return {time:s.state,event:s.attributes.event_type};
  };
  const WAVE_INPUT_CSS=`
svg.wave-input{display:block;max-width:calc(140px * var(--illus-scale,1));width:100%;margin:auto}
.wave-input-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}
.wave-input-line{min-width:0;display:flex;align-items:center;gap:5px;padding:5px 6px;background:var(--secondary-background-color);border-radius:6px;font-size:11px}
.wave-input-line span{overflow-wrap:anywhere}.wave-input-line i{width:6px;height:6px;flex:none;border-radius:50%;background:#8c949d;transition:background .2s}
.wave-input-line.on i{background:var(--ss-on)}.wave-input-line.off i{background:#64717c}.wave-input-line.unknown i{background:#a1a6aa}
.wave-input-line.new-event{animation:wave-input-event .8s ease-out 1}
@keyframes wave-input-event{from{background:color-mix(in srgb,var(--ss-on) 38%,transparent)}}
.compact svg.wave-input{max-width:90px;min-width:0}
.compact .wave-input-grid{grid-template-columns:1fr}
.noanim .wave-input-line{animation:none!important;transition:none!important}.noanim .wave-input-line *{transition:none!important}
@media(prefers-reduced-motion:reduce){.wave-input-line,.wave-input-line *{animation:none!important;transition:none!important}}
`;
  const waveInputArt=(m,label)=>'<svg class="sw wave-input" data-model="'+m.label+'" data-view="front" data-order-codes="'+m.codes.join(' ')+'" viewBox="0 0 168 148" role="img" aria-label="'+String(label).replace(/[&<>"]/g,'')+'">'+wiModuleArt(m,84,69,118)+'</svg>';


  /* Ring Outdoor Smart Plug (two sockets: entity and entity_2) and low-voltage transformer of Ring Smart Lighting (model: ring_…) */
  const RK = window.applianceRing || { css: '', models: () => [], finish: () => [], fields: () => [], label: (n) => n }; // card-helpers périmé (cache)
  const g = (id, x1, y1, x2, y2, ...st) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${st.map(([p, k]) => `<stop offset="${p}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  // both straight from the front, 1 unit = 1 mm of the data sheets: Smart Lighting Transformer (20 x 15.2 x 7.1 cm), Outdoor Smart Plug (8 x 12.5 x 5 cm)
  const TRAFO = (F, S) => `<defs>${g('rkfr', -100, 0, 100, 0, [0, '#39393b'], [.05, '#29292a'], [.5, '#2b2b2c'], [.57, '#1f1f20'], [.61, '#0f0f10'], [.645, '#171718'], [.668, '#505052'], [.7, '#1d1d1e'], [.73, '#111112'], [.765, '#343436'], [.8, '#29292a'], [.96, '#2b2b2c'], [1, '#19191a'])}${g('rkvt', 0, -76, 0, 76, [0, '#ffffff'], [.16, '#808080'], [1, '#000000'])}<filter id="rks1" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter><filter id="rks2" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2.6"/></filter><clipPath id="rkfc"><rect x="-98.4" y="-74.4" width="196.8" height="148.8" rx="15.6"/></clipPath></defs>
      <g transform="translate(121 98) scale(.985)"><rect x="-96" y="-68" width="192" height="152" rx="16" fill="#000" opacity=".4" filter="url(#rks1)"/><rect x="-100" y="-76" width="200" height="152" rx="17" fill="#101011" stroke="#4a4a4c" stroke-width=".7"/><g clip-path="url(#rkfc)"><rect x="-100" y="-76" width="200" height="152" fill="url(#rkfr)"/><rect x="-100" y="-76" width="200" height="152" fill="url(#rkvt)" opacity=".09"/><path d="M34 80V28H102V80Z" fill="#2e2e2f" opacity=".5"/><path d="M34 80V30Q34 28 36 28H102" fill="none" stroke="#000" stroke-width="1.6"/><path d="M35.7 80V31.4Q35.7 29.8 37.3 29.8H102" fill="none" stroke="#6e6e70" stroke-width=".8"/></g><rect x="-98" y="-74" width="196" height="148" rx="15.4" fill="none" stroke="#77777a" stroke-width=".9" opacity=".8"/>${S.logo('#adadaf', 'translate(-86 -50) scale(1.24)', 1.25)}
      <g class="rk" role="button" tabindex="0" transform="translate(76 -49)"><circle r="19" fill="transparent"/><circle class="rk-aura" r="12.4" filter="url(#rks2)"/><circle r="12.4" fill="none" stroke="#0b0b0c" stroke-width="5"/><circle class="rk-rim" r="12.4"/></g></g>`;
  const PLUG = (F, S) => `<defs>${g('rkbd', -40, 0, 40, 0, [0, '#1b1b1c'], [.035, '#5b5b5d'], [.075, '#343436'], [.12, '#262627'], [.125, '#303031'], [.5, '#343435'], [.875, '#2e2e2f'], [.88, '#252526'], [.93, '#39393b'], [.965, '#58585a'], [1, '#161617'])}${g('rkcb', -4.6, 0, 4.6, 0, [0, '#161617'], [.25, '#4a4a4c'], [.5, '#2a2a2b'], [1, '#0d0d0e'])}${g('rkcf', 0, -100, 0, -84, [0, '#000'], [1, '#fff'])}<filter id="rks1" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4.4"/></filter><filter id="rks2" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2"/></filter><mask id="rkcm" maskUnits="userSpaceOnUse" x="-20" y="-100" width="40" height="50"><rect x="-20" y="-100" width="40" height="50" fill="url(#rkcf)"/></mask></defs>
      <g transform="translate(120 118) scale(1.18)"><rect x="-37" y="-56" width="74" height="124" rx="6" fill="#000" opacity=".42" filter="url(#rks1)"/><g mask="url(#rkcm)"><rect x="-4.6" y="-100" width="9.2" height="24" fill="url(#rkcb)"/></g>
      <path d="M-15 -62V-64.4A5.4 5.4 0 0 1 -9.6 -69.8H9.6A5.4 5.4 0 0 1 15 -64.4V-62Z" fill="#202021" stroke="#5a5a5d" stroke-width=".6"/>${[-9.6, 9.6].map((x) => `<circle cx="${x}" cy="-64.4" r="2.5" fill="var(--ha-card-background,var(--card-background-color,#1c1c1c))" stroke="#0a0a0a" stroke-width="1"/>`).join('')}<path d="M-6.8 -62L-5.6 -69H5.6L6.8 -62Z" fill="url(#rkcb)"/><rect x="-6" y="-78" width="12" height="9.4" fill="#141415"/>${[-83.6, -80.4, -77.2, -74, -70.8].map((y) => `<rect x="-6.6" y="${y}" width="13.2" height="2.2" rx="1" fill="url(#rkcb)" stroke="#0b0b0c" stroke-width=".4"/>`).join('')}
      <rect x="-40" y="-62.5" width="80" height="125" rx="3.4" fill="url(#rkbd)" stroke="#4c4c4e" stroke-width=".6"/><path d="M-30.6 -62V56.6M30.6 -62V56.6" stroke="#1a1a1b" stroke-width=".5"/><path d="M-36.6 -61.6H36.6" stroke="#78787b" stroke-width=".7"/>${S.logo('#c9c9cb', 'translate(-33.1 -52.6) rotate(90) scale(.44)', 1.7)}
      <path d="M-39.7 56.6H39.7M0 56.6V62.2" stroke="#000" stroke-width="1"/><path d="M-39.7 57.5H-.8M.8 57.5H39.7" stroke="#67676a" stroke-width=".6"/>${[1, 2].map((i) => `<g class="rk-live o${i}"><path d="M${i === 1 ? -36 : 4} 60.4h32" stroke="#ffb52e" stroke-width="5" filter="url(#rks2)"/><path d="M${i === 1 ? -35 : 5} 60.2h30" stroke="#ffd271" stroke-width="1.8" stroke-linecap="round"/></g>`).join('')}
      <g class="rk" role="button" tabindex="0" transform="translate(0 -2.5)"><circle r="17.2" fill="#2f2f31" stroke="#000" stroke-width="1"/><path d="M-12 12.9A17.6 17.6 0 0 0 12 12.9" fill="none" stroke="#66666a" stroke-width=".8"/><circle class="rk-aura" r="5.4" filter="url(#rks2)"/><circle class="rk-rim" r="5.4" style="stroke-width:1.9"/></g>${[1, 2].map((i) => `<circle class="rk-live o${i}" cx="${i === 1 ? -12 : 12}" cy="-2.5" r="3.6" fill="#fff" filter="url(#rks2)"/><circle class="rk-dot o${i}" cx="${i === 1 ? -12 : 12}" cy="-2.5" r="1.5"/>`).join('')}</g>`;
  const RINGS = {
    ring_outdoor_plug: { n: 'Outdoor Smart Plug', f: ['black'], two: 1, cls: 'rkr', draw: PLUG },
    ring_transformer: { n: 'Smart Lighting Transformer', f: ['black'], cls: 'rkr', draw: TRAFO },
  };
  const RING_CSS = RK.css + `svg.rkv{max-width:calc(240px * var(--illus-scale,1));width:100%}.unavailable svg.rkv{opacity:1}.rkv .rk{cursor:pointer;outline:none}.rk-rim{fill:none;stroke:#454548;stroke-width:3;transition:stroke .3s}.on .rk-rim{stroke:#38b6f5}.unknown .rk-rim{stroke-dasharray:4 5}.rk-aura{fill:none;stroke:#1fb0ff;stroke-width:6;opacity:0;transition:opacity .3s}.on .rk-aura{opacity:.85}.unavailable .rk-aura{opacity:0}.rk-dot{fill:#4d4d50;transition:fill .3s}.rk-live{opacity:0;transition:opacity .3s}
.a1 .rk-dot.o1,.a2 .rk-dot.o2{fill:#fff}.a1 .rk-live.o1,.a2 .rk-live.o2{opacity:1;animation:rkpulse 2.6s infinite}`;
  // Front views. The moving contact below the case belongs to the UI, never the device LED.
  // Outlet face is independent of relay state. Network lights and configurable rings stay unlit.
  const PLUGS = {
    shelly_plug_cn_gen3:['Shelly Plug CN Gen3','I'],
    shelly_plug_gen1:['Shelly Plug (Gen1)','F'],
    shelly_outdoor_plug_s_gen3:['Shelly Outdoor Plug S Gen3','F'],
    shelly_power_strip_gen4_white:['Shelly Power Strip 4 Gen4 White (selected output)','F'],
    shelly_power_strip_gen4_black:['Shelly Power Strip 4 Gen4 Black (selected output)','F'],
    shelly_plug_m_gen3_black: ['Shelly Plug M Gen3 Black', 'F'],
    shelly_plug_m_gen3_white: ['Shelly Plug M Gen3 White', 'F'],
    shelly_plus_plug_s_black: ['Shelly Plus Plug S Black', 'F'],

    shelly_plug_s: ['Shelly Plug S', 'F'],
    shelly_plug_s_gen3_white: ['Shelly Plug S MTR Gen3 White', 'F'],
    shelly_plug_s_gen3_black: ['Shelly Plug S MTR Gen3 Black', 'F'],
    shelly_plug_us: ['Shelly Plug US / Plus Plug US', 'B'],
    shelly_plug_us_gen4: ['Shelly Plug US Gen4', 'B'],

    shelly_plus_plug_it: ['Shelly Plus Plug IT', 'L'],
    shelly_plus_plug_s_white: ['Shelly Plus Plug S White', 'F'],
    shelly_plus_plug_uk: ['Shelly Plus Plug UK', 'G'],
  };
  function socketFace(model, side, finish) {
    const region = PLUGS[model][1], us = region === 'B', italian = region === 'L';
    const aperture = (x,y,w,h,r=0) => `<g class="slot" transform="translate(${x} ${y})">
      <rect x="-1.5" y="-1.5" width="${w+3}" height="${h+3}" rx="${r+1}" fill="url(#rm-lip)"/>
      <rect width="${w}" height="${h}" rx="${r}" fill="url(#rm-bore)"/>
      ${us?'':`<rect x=".9" y="${h*.32}" width="${w-1.8}" height="${h*.68}" fill="#9a948b" opacity=".9" rx="${r*.55}"/>`}
      <path d="M0 0H${w}V${h}" stroke="#0002" stroke-width=".8" fill="none"/></g>`;
    const shell = italian ? '<rect x="27" y="6" width="114" height="114" rx="32"/>' : '<circle cx="84" cy="63" r="56"/>';
    const casing = `<g fill="url(#rm-porcelain)" stroke="#bebfc2" stroke-width=".65">${shell}</g>
      <g transform="translate(2.52 1.89) scale(.97)" fill="none" stroke="#fffc" stroke-width="1.15">${shell}</g>`;
    const british = () => `${casing}
      <circle cx="84" cy="63" r="53" fill="url(#rm-porcelain)" stroke="url(#rm-haloOff)" stroke-width="6"/>
      <circle cx="84" cy="63" r="49.5" fill="none" stroke="#fff9" stroke-width=".9"/>
      ${aperture(80,27,8,18)}${aperture(54,74,14,9)}${aperture(100,74,14,9)}
      <circle cx="84" cy="61" r="6" fill="none" stroke="#ccc"/><path d="M86 58q-6 0 -2 3t-2 3" stroke="#ccc" fill="none"/>`;
    const schuko = () => `${casing}
      <circle cx="84" cy="63" r="52" fill="url(#rm-haloOff)"/>
      <circle cx="84" cy="63" r="44.5" fill="url(#rm-recess)"/>
      <circle cx="84" cy="63" r="38" fill="#c9cbd0" stroke="#0002" stroke-width=".9"/>
      ${[0,180].map(a=>`<g transform="rotate(${a} 84 63)">
        <path d="M77 19H91V30L87 35H81L77 30Z" fill="#0003"/>
        <path d="M81 18H87V24L86 32H82L81 24Z" stroke="#515255" stroke-width=".6" fill="url(#rm-nickel)"/>
        <path d="M47 38L54 44M121 38L114 44" stroke="#0003" stroke-width="4"/>
      </g>`).join('')}
      ${[63,105].map(x=>`<circle class="slot" cx="${x}" cy="63" r="6.2" fill="url(#rm-bore)" stroke="#8889" stroke-width="1.3"/>
        <path d="M${x-4} 65h8" stroke="#6a645c" stroke-width="2"/>`).join('')}
      <path d="M36 42A53 53 0 0 1 107 15" stroke="#fff7" stroke-width="1.8" fill="none"/>`;
    const italy = () => `${casing}
      <circle cx="84" cy="63" r="34" fill="url(#rm-porcelain)" stroke="#bbb" stroke-width=".65"/>
      ${[61,84,107].map(x=>`<circle class="slot" cx="${x}" cy="63" r="4.7" fill="url(#rm-bore)" stroke="url(#rm-lip)" stroke-width="1.2"/>`).join('')}
      <g text-anchor="middle" fill="#45474a" font-weight="bold"><text x="84" y="78" font-size="7">2300 W</text><text x="84" y="84" font-size="4">Max</text>
      <text x="84" y="24" font-size="8" font-style="italic">S</text></g>`;
    const face = italian ? italy() : region==='G' ? british() : schuko();
    const defs = `<defs>
      <linearGradient id="rm-s26wall" x2=".1" y2="1"><stop stop-color="#d6d6db"/><stop offset=".38" stop-color="#f4f4f7"/><stop offset=".81" stop-color="#d2d3d8"/><stop offset="1" stop-color="#97999f"/></linearGradient>
      <linearGradient id="rm-darkwall" x2=".18" y2="1"><stop stop-color="#46484c"/><stop offset=".36" stop-color="#2f3236"/><stop offset=".83" stop-color="#1f2225"/><stop offset="1" stop-color="#111215"/></linearGradient>
      <linearGradient id="rm-porcelain" x2=".23" y2="1"><stop stop-color="#fcfcfd"/><stop offset=".55" stop-color="#eeeef0"/><stop offset=".93" stop-color="#e2e2e6"/><stop offset="1" stop-color="#c8c8ce"/></linearGradient>
      <linearGradient id="rm-cap" x2=".1" y2="1"><stop stop-color="#909093"/><stop offset=".6" stop-color="#515154"/><stop offset="1" stop-color="#626267"/></linearGradient>
      <linearGradient id="rm-lip" x2=".4" y2="1"><stop stop-color="#b6b6b8"/><stop offset="1" stop-color="white"/></linearGradient>
      <linearGradient id="rm-haloOff" x2=".75" y2="1"><stop stop-color="#a5a9b0"/><stop offset=".24" stop-color="#f3f3fa"/><stop offset=".62" stop-color="#a7b0bf"/><stop offset=".9" stop-color="#dddfe6"/><stop offset="1" stop-color="#a0a6b0"/></linearGradient>
      ${[['bore','#000','#595654'],['recess','#747881','#eeeef2'],['carbon','#151516','#626265']].map(([k,a,b])=>`<radialGradient id="rm-${k}" cy=".26" r=".76"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`).join('')}
    </defs>`;
    if(model==='shelly_plug_cn_gen3'){
      const face=`<rect x="27" y="6" width="114" height="114" rx="25" fill="#f0f1f2" stroke="#b8bcc0"/><rect x="29" y="8" width="110" height="110" rx="23" fill="none" stroke="#fff"/><circle cx="43" cy="20" r="1.5" fill="#777b7e"/>${[63,84,105].map(x=>`<rect class="slot" x="${x-2.6}" y="41" width="5.2" height="21" rx="1.2" fill="#383b3e" stroke="#aeb0b1"/>`).join('')}<rect class="slot" x="62" y="80" width="5.5" height="20" rx="1.1" fill="#3b3d3f" stroke="#aeb0b1" transform="rotate(-28 65 90)"/><rect class="slot" x="100" y="80" width="5.5" height="20" rx="1.1" fill="#3b3d3f" stroke="#aeb0b1" transform="rotate(28 103 90)"/>`;
      return `${defs}<g data-finish="white" transform="${side?'matrix(.79 .04 0 .96 25 2)':'translate(0 0)'}">${side?`<path d="M27 12L0 19Q-7 24 -7 40V91Q-7 110 27 119Z" fill="#d7d9da" stroke="#b4b8bb"/><ellipse cx="8" cy="65" rx="6.8" ry="11" fill="none" stroke="#b9bdbe"/>`:''}${face}</g>`;
    }
    if(model==='shelly_plug_gen1'||model==='shelly_outdoor_plug_s_gen3'||model.startsWith('shelly_power_strip_gen4_')){
      const strip=model.startsWith('shelly_power_strip'),outdoor=model==='shelly_outdoor_plug_s_gen3',black=model.endsWith('_black'),color=black?'#24262a':outdoor?'#d7ceb4':'#eeeef0',edge=black?'#090b0c':'#b6b4b1';
      const socket=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#92918b" stroke="${edge}"/><circle cx="${x}" cy="${y}" r="${r*.80}" fill="${color}"/><path d="M${x-3} ${y-r*.85}h6m-6 ${r*1.7}h6" stroke="#aaa9a1" stroke-width="3"/>${[-1,1].map(i=>`<circle cx="${x+i*r*.42}" cy="${y}" r="${r*.14}" fill="#27282a"/>`).join('')}`;
      const face=strip?`<rect x="10" y="37" width="148" height="49" rx="14" fill="${color}" stroke="${edge}"/><path d="M10 62H2" stroke="${color}" stroke-width="5"/><circle cx="24" cy="61" r="7" fill="#aaa3" stroke="${edge}"/>${[47,77,107,137].map(x=>socket(x,61,13)).join('')}`
        :outdoor?`<circle cx="100" cy="63" r="45" fill="${color}" stroke="${edge}"/>${socket(100,63,36)}<path d="M52 63H60" stroke="${color}" stroke-width="9"/><ellipse cx="30" cy="63" rx="21" ry="40" fill="${color}" stroke="${edge}"/><ellipse cx="30" cy="63" rx="16" ry="34" fill="none" stroke="#ad9e7f" stroke-width="2"/>`
        :`<rect x="44" y="6" width="80" height="114" rx="26" fill="${color}" stroke="${edge}"/><rect x="50" y="11" width="68" height="104" rx="23" fill="none" stroke="#fff"/><circle cx="84" cy="30" r="8" fill="#dadcdd" stroke="#c0c1c1"/>${socket(84,79,33)}`;
      return `${defs}<g data-finish="${black?'black':outdoor?'ivory':'white'}" transform="${side?'matrix(.85 .05 0 .94 0 2)':'translate(0 0)'}">${side?`<rect x="${strip?22:outdoor?65:57}" y="${strip?29:outdoor?14:1}" width="${strip?148:outdoor?90:80}" height="${strip?49:outdoor?90:114}" rx="${strip?14:26}" fill="${color}" stroke="${edge}"/>`:''}${face}</g>`;
    }
    if (model.startsWith('shelly_plug_m_gen3_') || model === 'shelly_plus_plug_s_black') {
      const square = model.startsWith('shelly_plug_m_'), dark = model.endsWith('_black');
      const enamel = dark ? 'url(#rm-darkwall)' : 'url(#rm-porcelain)';
      const face = dark ? '#222328' : '#f4f4fa', edge = dark ? '#15151a' : '#bfc0c8';
      const lip = dark ? '#44454b' : '#dfe0ea';
      return `${defs}<g ${side?'class="module-side" transform="matrix(.75 .044 0 .95 0 1)"':''}>
        ${side?`<path d="${square?'M50 7L92 1H165Q185 1 185 21V92Q185 112 165 112L120 119H50Z':'M84 7L128 1A56 56 0 0 1 128 113L84 119Z'}" fill="${dark?'url(#rm-darkwall)':'url(#rm-s26wall)'}" stroke="${edge}"/>
        ${square?'<ellipse cx="162" cy="60" rx="6" ry="8" fill="#a2afc1" stroke="#868e99" stroke-width=".75"/>':''}`:''}
        ${square?`<rect x="28" y="7" width="112" height="112" rx="18" fill="${enamel}" stroke="${edge}"/>
          <rect x="30" y="9" width="108" height="108" rx="16" fill="none" stroke="#fff2"/>`
          :'<circle cx="84" cy="63" r="56" fill="url(#rm-haloOff)" stroke="#777"/><circle cx="84" cy="63" r="52" fill="#25252c" stroke="#ffffff88" stroke-width="2"/>'}
        <circle cx="84" cy="63" r="48" fill="${dark?'url(#rm-bore)':'url(#rm-recess)'}" stroke="${edge}" stroke-width=".6"/>
        <circle cx="84" cy="63" r="39" fill="${face}" opacity=".9"/>
        ${[0,180].map(a=>`<g transform="rotate(${a} 84 63)">
          <path d="M76 15h16v12H76Z" fill="#15141a"/>
          <path d="M80 15h8l-1 12h-6Z" fill="url(#rm-nickel)" stroke="#555" stroke-width=".7"/>
          <path d="M36 56H46V70H36" fill="${lip}" stroke="${edge}"/>
        </g>`).join('')}
        ${[61,107].map(x=>`<circle class="slot" cx="${x}" cy="63" r="6" fill="#0b0c0f" stroke="${lip}" stroke-width="1.2"/><path d="M${x-4} 66q4 3 8 0" fill="none" stroke="#423e40"/>`).join('')}
        ${square?`<g text-anchor="middle" font-weight="bold" fill="${dark?'#ddd':'#3374a8'}">
          <text x="84" y="45" font-size="10" font-style="italic">Shelly</text>
          <text x="84" y="54" font-size="6.4" fill="${dark?'#bbb':'#555'}">Plug M</text></g>`:''}
        <path d="M40 44A48 48 0 0 1 68 18" fill="none" stroke="#fff4" stroke-width="1.2"/>
      </g>`;
    }
    if (model.startsWith('shelly_plug_us')) {
      const gen4 = model.endsWith('gen4'), black = gen4 && finish==='black', rx = gen4?12:33;
      const key = gen4?30:133;
      const bevel = black?'#121315':'#bdbfc6';
      return `${defs}<g data-finish="${black?'black':'white'}" ${side?'class="module-side" transform="matrix(.81 .07 0 .93 2 -2)"':''}>
        ${side?`<path d="M25 20L63 14H${191-rx}Q191 14 191 ${14+rx}V${99-rx}Q191 99 ${191-rx} 99L130 105H25Z" fill="${black?'url(#rm-darkwall)':'url(#rm-s26wall)'}" stroke="${bevel}"/>`:''}
        <rect x="9" y="20" width="150" height="85" rx="${rx}" fill="${black?'url(#rm-darkwall)':'url(#rm-porcelain)'}" stroke="${bevel}" stroke-width=".85"/>
        <rect x="11" y="22" width="146" height="81" rx="${rx-1}" fill="none" stroke="${black?'#fff2':'#fff9'}"/>
        <circle cx="${gen4?30:19}" cy="${gen4?43:62}" r="1.8" fill="#68696c"/>
        <g transform="translate(${key} 62)" stroke="${bevel}" stroke-width=".9">
          <rect x="-12" y="-12" width="24" height="24" rx="${gen4?6:12}" fill="${black?'#34373b':'url(#rm-button)'}"/>
          ${gen4?'':'<path d="M0 -6v6M-3 -4a5 5 0 1 0 6 0" fill="none"/>'}</g>
        <g transform="translate(${gen4?3:-6} 0)">
          ${aperture(67,40,5,23,1)}${aperture(95,42,5,19,1)}
          <path class="slot" d="M78 83V76A6 6 0 0 1 90 76V83Z" fill="url(#rm-bore)" stroke="${bevel}" stroke-width="1.1"/>
        </g></g>`;
    }
    if (model.startsWith('shelly_plug_s')) {
      const classic = model==='shelly_plug_s', black = model.endsWith('_black');
      return `${defs}<g ${side?'class="module-side" transform="matrix(.78 -.043 0 .96 1 7)"':''}>
        ${side?`<path d="M84 7L127 1A56 56 0 0 1 127 113L84 119Z" fill="${black?'url(#rm-darkwall)':'url(#rm-s26wall)'}" stroke="#8889"/>
          ${classic?Array.from({length:15},(_,i)=>{
            const y=(i-7)*7, x=84+Math.sqrt(56*56-y*y);
            return `<path d="M${x} ${63+y}l42 -5.9" stroke="#aaa9" stroke-width="1.25"/>`;
          }).join(''):'<ellipse cx="164" cy="61" rx="5" ry="7" fill="none" stroke="#8889"/>'}`:''}
        <circle cx="84" cy="63" r="56" fill="url(#rm-haloOff)" stroke="#a5a8ac"/>
        <circle cx="84" cy="63" r="52" fill="${black?'url(#rm-darkwall)':'url(#rm-recess)'}" stroke="#fff9" stroke-width="2"/>
        <circle cx="84" cy="63" r="42" fill="${black?'#24262a':'#eff0f6'}" stroke="#0002"/>
        ${[0,180].map(a=>`<g transform="rotate(${a} 84 63)">
          <path d="M77 13H91V26H77Z" fill="#0005"/><path d="M80 13H88L87 25H81Z" stroke="#62656c" fill="url(#rm-nickel)"/>
          <path d="M33 55H45V71H33" fill="${black?'#3d3e40':'#d7d8e1'}" stroke="#8886"/>
        </g>`).join('')}
        ${[60,108].map(x=>`<circle class="slot" cx="${x}" cy="63" r="6.5" fill="url(#rm-bore)" stroke="#999"/>`).join('')}
        <g text-anchor="middle" fill="${black?'#ccc':'#4a5361'}">
        <text x="84" y="40" fill="${black?'#bbb':'#35669c'}" font-size="10" font-style="italic" font-weight="bold">Shelly</text>
        ${classic?'<text x="84" y="88" font-size="7">2500W</text>':'<text x="84" y="49" font-size="6">Plug S MTR</text><text x="102" y="78" font-size="5">12A</text>'}
        </g><path d="M32 71A53 53 0 0 1 94 11" fill="none" stroke="#fffa" stroke-width="1.8"/>
      </g>`;
    }
    if (!side) return defs+face;
    const left = region === 'G';
    const extrusion = italian ? 'M58 6L101 0H152Q184 0 184 32V82Q184 114 152 114L109 120H58Z'
      : 'M84 7L127 .12A56 56 0 0 1 127 112.12L84 119Z';
    const ribs = left ? Array.from({length:9},(_,i)=>{
      const y = (i-4)*11, x = 84+Math.sqrt(56*56-y*y);
      return `<path d="M${x} ${63+y}l42 -6.72" stroke="#afb0b6" stroke-width=".73"/>
        <path d="M${x} ${64+y}l42 -6.72" stroke="#fff8" stroke-width=".6"/>`;
    }).join('') : '';
    const projection = left ? '.78 .045 0 .96 36 0' : '.78 -.045 0 .96 0 7';
    return `${defs}<g class="module-side" transform="matrix(${projection})">
      <g transform="${left?'translate(168 0) scale(-1 1)':'translate(0 0)'}">
        <linearGradient id="rm-barrel" x2=".1" y2="1">
          <stop stop-color="#c6c7cc"/><stop offset=".25" stop-color="#f5f5f7"/><stop offset=".46" stop-color="#e8e8ea"/>
          <stop offset=".76" stop-color="#d3d4d9"/><stop offset="1" stop-color="#a5a6ac"/>
        </linearGradient>
        <path d="${extrusion}" fill="url(#rm-barrel)" stroke="#b5b6bc" stroke-width=".55"/>
        <g transform="translate(6 -1)" fill="none" stroke="#aaabb1" stroke-width=".58">${shell}</g>
        ${ribs}
        ${left?`<g transform="translate(162 60) skewY(-9)">
          <rect x="-11" y="-12" width="22" height="24" rx="8" fill="url(#rm-porcelain)" stroke="#a6a7ae" stroke-width=".65"/>
          <path d="M0 -5v5M-3 -3a4 5 0 1 0 6 0" stroke="#898a8c" fill="none" stroke-width=".8"/></g>`:''}
      </g>
      ${face}</g>`;
  }

  const SHELLY_INPUTS={
    shelly_plus_i4:['Shelly Plus i4','#f17a21','#217fc1'],
    shelly_plus_i4dc:['Shelly Plus i4DC','#f4b044','#247ab0'],
    shelly_i4_gen3:['Shelly i4 Gen3','#f38819','#25262b'],
    shelly_i4_gen4:['Shelly i4 Gen4','#fd864c','#a4a6ac']
  };
  const SHELLY_REMOTE_INPUTS = {"shelly_blu_button1_white": ["Shelly BLU Button1 White", "key", "#f3f3f2", "white"], "shelly_blu_button1_black": ["Shelly BLU Button1 Black", "key", "#22252a", "black"], "shelly_blu_button1_red": ["Shelly BLU Button1 Red", "key", "#c82738", "red"], "shelly_blu_button1_blue": ["Shelly BLU Button1 Blue", "key", "#147cd2", "blue"], "shelly_blu_tough1_ivory": ["Shelly BLU Button Tough 1 Ivory", "tough", "#e9e3cf", "ivory"], "shelly_blu_tough1_black": ["Shelly BLU Button Tough 1 Black", "tough", "#242425", "black"], "shelly_blu_tough1_mocha": ["Shelly BLU Button Tough 1 Mocha", "tough", "#c7b29a", "mocha"], "shelly_blu_tough1_zb_ivory": ["Shelly BLU Button Tough 1 ZB Ivory", "tough", "#e9e3cf", "ivory"], "shelly_blu_tough1_zb_black": ["Shelly BLU Button Tough 1 ZB Black", "tough", "#242425", "black"], "shelly_blu_tough1_zb_mocha": ["Shelly BLU Button Tough 1 ZB Mocha", "tough", "#c7b29a", "mocha"], "shelly_button1_gen1_black": ["Shelly Button 1 Black", "legacy", "#292b2d", "black"], "shelly_button1_gen1_white": ["Shelly Button 1 White", "legacy", "#efefef", "white"], "shelly_blu_remote_zb_white": ["Shelly BLU Remote Control ZB White", "remote", "#e9e9e8", "white"], "shelly_blu_remote_zb_black": ["Shelly BLU Remote Control ZB Black", "remote", "#28292a", "black"], "shelly_i3_gen1": ["Shelly i3", "i3", "#ee711d", "orange"], "shelly_blu_rc4": ["Shelly BLU RC Button 4", "rc", "#ebebeb", "white"], "shelly_blu_rc4_zb": ["Shelly BLU RC Button 4 ZB", "rc", "#ebebeb", "white"], "shelly_blu_wall_switch4": ["Shelly BLU Wall Switch 4", "wall", "#eeede6", "white"], "shelly_blu_wall_switch4_zb": ["Shelly BLU Wall Switch 4 ZB", "wall", "#eeede6", "white"], "shelly_blu_wall_switch4_zb_dk_white": ["Shelly BLU Wall Switch 4 ZB DK White", "dk", "#f1f1f0", "white"]};
  Object.assign(SHELLY_INPUTS,SHELLY_REMOTE_INPUTS);
  const shellyRemoteInput = (model,view)=>{
    const [name,kind,color,finish]=SHELLY_REMOTE_INPUTS[model],side=view==='side',dark=finish==='black'||finish==='red'||finish==='blue';
    const outline=dark?'#111416':'#acadae',ink=dark?'#e4e7ec':'#3b4246';
    let front='',depth='';
    const casing=(x,y,w,h,rx)=>{depth=side?`<rect x="${x+12}" y="${y-4}" width="${w}" height="${h}" rx="${rx}" fill="${color}" stroke="${outline}"/>`:'';return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${color}" stroke="${outline}"/><rect x="${x+2}" y="${y+2}" width="${w-4}" height="${h-4}" rx="${Math.max(1,rx-2)}" fill="none" stroke="#fff5"/>`;};
    if(kind==='key'||kind==='tough'||kind==='legacy'){
      front=casing(30,11,108,108,kind==='tough'?32:22);
      if(kind==='key')front+=`<circle cx="53" cy="35" r="13" fill="#0001" stroke="${ink}" stroke-width="2"/><path d="M53 30v5" stroke="${ink}" stroke-width="1.3"/><path d="M35 105q-18 20-25 3q-3-12 17-8" fill="none" stroke="#a5a9ac" stroke-width="3"/>`;
      if(kind==='tough')front+=`<circle cx="49" cy="31" r="8" fill="#e5d8c5" stroke="#93918c"/><circle cx="49" cy="31" r="5" fill="#606268"/><circle cx="84" cy="69" r="23" fill="#0001" stroke="#0001"/>`;
      if(kind==='legacy')front+=`<circle cx="84" cy="65" r="31" fill="#0002" stroke="#9ea7ad" stroke-width="2"/><circle cx="84" cy="65" r="28" fill="${color}" stroke="#60727d" stroke-width="1"/>`;
    }else if(kind==='remote'){
      front=casing(54,3,60,121,15)+`<g fill="#0002" stroke="${outline}" stroke-width=".6"><circle cx="84" cy="40" r="19"/><circle cx="84" cy="40" r="9"/><circle cx="70" cy="68" r="8"/><circle cx="98" cy="68" r="8"/></g><path d="M84 25v7m0 16v7M69 40h7m16 0h7" stroke="${ink}" fill="none"/><g fill="${ink}">${[66,78,90,102].map(x=>`<circle cx="${x}" cy="14" r="1.3"/>`).join('')}</g>`;
    }else if(kind==='rc'){
      front=casing(45,4,78,120,4)+`<g fill="${color}" stroke="${outline}" stroke-width=".8">${[0,1,2,3].map(i=>`<rect x="54" y="${12+i*26}" width="60" height="25" rx="2"/>`).join('')}</g>`;
    }else if(kind==='i3'){
      front=casing(26,19,116,100,6)+`<path d="M43 19V4M63 19V4M83 19V4M103 19V4M123 19V4" stroke="#777" stroke-width="4"/><rect x="36" y="38" width="3" height="14" rx="1.5" fill="#303030"/><circle cx="32" cy="45" r="1.6" fill="#b7a180"/>`;
    }else{
      front=casing(kind==='dk'?24:18,13,kind==='dk'?120:132,110,kind==='dk'?9:4)+`<rect x="34" y="24" width="100" height="88" rx="2" fill="${color}" stroke="${outline}"/><path d="M84 24V112" stroke="${outline}"/>`;
    }
    return `<svg class="sw shelly-input-art" data-view="${side?'side':'front'}" data-finish="${finish}" viewBox="0 0 168 144" role="img" aria-label="${name}"><g transform="${side?'matrix(.88 .04 0 .94 2 4)':'translate(0 0)'}">${depth}${front}</g><path class="si-input-mark" d="M61 135h46" stroke="var(--ss-on)" stroke-width="3.1" stroke-linecap="round"/></svg>`;
  };
  const shellyInputArt=(model,view)=>{
    if(Object.hasOwn(SHELLY_REMOTE_INPUTS,model))return shellyRemoteInput(model,view);
    const [name,body,block]=SHELLY_INPUTS[model],side=view==='side';
    const shape='M30 5H138Q150 5 150 17V87L122 120H46L18 87V17Q18 5 30 5Z';
    const face=`<path d="${shape}" fill="${body}" stroke="#9a5b24"/><path d="M20 29V17Q20 7 30 7H138" fill="none" stroke="#fff5" stroke-width="1.2"/>
    <rect x="27" y="4" width="114" height="23" rx="2.5" fill="${block}" stroke="#34383c" stroke-opacity=".5"/>
    ${Array.from({length:7},(_,i)=>`<g><circle cx="${35+i*16.4}" cy="15.5" r="5.3" fill="#8b8f94" stroke="#33383a" stroke-width=".6"/><circle cx="${35+i*16.4}" cy="15.5" r="3.65" fill="#d9dbdc"/><path d="M${32+i*16.4} 15.5h6" stroke="#63666a" stroke-width="1.3"/></g>`).join('')}
    <text x="84" y="48" fill="${model==='shelly_plus_i4dc'?'#3d3227':'#fff'}" text-anchor="middle" font-size="9">${name}</text>
    <text x="84" y="108" fill="${model==='shelly_plus_i4dc'?'#3d3227':'#fff'}" font-style="italic" font-weight="bold" text-anchor="middle" font-size="17">Shelly</text>`;
    return `<svg class="sw shelly-input-art" data-view="${side?'side':'front'}" viewBox="0 0 168 144" role="img" aria-label="${name}">
       <g transform="${side?'matrix(.87 .06 0 .94 0 4)':'translate(0 0)'}">${side?`<path d="M30 5L53 -2H163Q174 -2 174 11V80L150 108L122 120H46Z" fill="${body}"/><path d="M150 17L174 11V80L150 108L122 120L150 87Z" fill="#0003"/>`:''}${face}</g>
       <path class="si-input-mark" d="M61 135h46" stroke="var(--ss-on)" stroke-width="3.1" stroke-linecap="round"/>
    </svg>`;
  };
  const SHELLY_UL_MODELS={"shelly_plus_1_ul": ["Shelly Plus 1 UL", "#1486c7", 6, "plus"], "shelly_plus_1pm_ul": ["Shelly Plus 1PM UL", "#ed4438", 7, "plus"], "shelly_plus_2pm_ul": ["Shelly Plus 2PM UL", "#222427", 7, "plus"], "shelly_1_gen4_ul": ["Shelly 1 Gen4 UL", "#1484cf", 6, "gen4"], "shelly_1pm_gen4_ul": ["Shelly 1PM Gen4 UL", "#e94851", 7, "gen4"], "shelly_2pm_gen4_ul": ["Shelly 2PM Gen4 UL", "#363b3f", 7, "gen4"], "shelly_pro_1_ul": ["Shelly Pro 1 UL", "#226fab", 3, "pro"], "shelly_pro_1pm_ul": ["Shelly Pro 1PM UL", "#cf3b42", 3, "pro"], "shelly_pro_2_ul": ["Shelly Pro 2 UL", "#636569", 3, "pro"], "shelly_pro_2pm_ul": ["Shelly Pro 2PM UL", "#34373a", 3, "pro"]};
  const MODULES = { ...PLUGS, ...SHELLY_UL_MODELS,
    shelly_2_gen1:['Shelly 2 (selected output; common meter)','#292c2e'],
    shelly_1_gen1:['Shelly 1','#214ea3'],
    shelly_1pm_gen1:['Shelly 1PM','#b92529'],
    shelly_1l_gen1:['Shelly 1L','#007eb7'],
    shelly_25_gen1:['Shelly 2.5','#242629'],
    shelly_pro_1:['Shelly Pro 1','#1767b0'],
    shelly_pro_1pm:['Shelly Pro 1PM','#da3042'],
    shelly_pro_2:['Shelly Pro 2','#5d626a'],
    shelly_pro_2pm:['Shelly Pro 2PM','#26292c'],
    shelly_pro_3:['Shelly Pro 3','#25272a'],
    shelly_pro_4pm:['Shelly Pro 4PM','#232529'],
    shelly_uni:['Shelly Uni','#16704f'],
    shelly_plus_uni:['Shelly Plus Uni','#e7e6e9'],
    shelly_the_pill:['The Pill by Shelly','#f0f0f2'],
    shelly_1l_gen3: ['Shelly 1L Gen3', '#078dcc'],
    shelly_2l_gen3: ['Shelly 2L Gen3', '#008dbf'],
    shelly_2l_gen4: ['Shelly 2L Gen4', '#0099d3'],
    shelly_1l_gen4: ['Shelly 1L Gen4', '#0091cd'],
    shelly_plus_1: ['Shelly Plus 1', '#008bf3'],
    shelly_plus_1pm: ['Shelly Plus 1PM', '#f23834'],
    shelly_plus_2pm: ['Shelly Plus 2PM', '#17181d'],
    shelly_plus_1_mini: ['Shelly Plus 1 Mini', '#5362b0'],
    shelly_plus_1pm_mini: ['Shelly Plus 1PM Mini', '#b54741'],
    shelly_1_gen3: ['Shelly 1 Gen3', '#194a93'],
    shelly_1_gen4: ['Shelly 1 Gen4', '#008ef6'],
    shelly_1pm_gen3: ['Shelly 1PM Gen3', '#a10010'],
    shelly_1pm_gen4: ['Shelly 1PM Gen4', '#ef3948'],
    shelly_2pm_gen3: ['Shelly 2PM Gen3', '#28282c'],
    shelly_2pm_gen4: ['Shelly 2PM Gen4', '#343b40'],
    shelly_mini_1_gen3: ['Shelly 1 Mini Gen3', '#06449c'],
    shelly_mini_1_gen4: ['Shelly 1 Mini Gen4', '#008fff'],
    shelly_mini_1pm_gen3: ['Shelly 1PM Mini Gen3', '#b10016'],
    shelly_mini_1pm_gen4: ['Shelly 1PM Mini Gen4', '#e6394c'],
  };
  const moduleCSS = `
    ha-card:not(.compact) svg.module{width:min(100%,calc(208px * var(--illus-scale,1)));flex:0 0 auto}
    .module .rk:focus-visible{outline:2px solid var(--primary-color);outline-offset:3px}
    .module .rk[aria-disabled=true]{cursor:default}
    .module .contact{color:var(--secondary-text-color);transform-origin:84px 131px}
    .on .module .contact{color:var(--ss-on);transform:rotate(0deg)}
    .off .module .contact{transform:rotate(-21deg)}
    .unavailable .module .contact{visibility:hidden}
    @media(prefers-reduced-motion:no-preference){
      ha-card:not(.noanim) .module .contact{transition:transform .32s cubic-bezier(.2,.65,.25,1),color .26s}
    }
  `;
  const moduleSVG = (model, cue, view, finish) => {
    const [label, body] = MODULES[model], sonoff = false;
    const noNeutral = false, pm = model.includes('1pm'), g4 = model.endsWith('gen4');
    const pins = pm ? ['SW','O','','L','N'] : ['SW','O','I','L','N'];
    const linear = (k, colors, axis='x2="0" y2="1"') => `<linearGradient id="rm-${k}" ${axis}>${colors.map((v,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${v}"/>`).join('')}</linearGradient>`;
    const screw = (x,y,i,r) => `<g class="terminal" transform="translate(${x} ${y}) scale(${r/6})">
      <circle cy=".36" r="6.25" fill="#fff" opacity=".33"/>
      <circle r="6" fill="url(#rm-well)" stroke="#080d10" stroke-opacity=".46" stroke-width=".65"/>
      <circle cy=".4" r="4.38" fill="url(#rm-nickel)" stroke="#37454b" stroke-width=".5"/>
      <path d="M-3.55-.9A3.7 3.7 0 0 1 2-2.7" fill="none" stroke="white" opacity=".84" stroke-width=".62"/>
      <g transform="rotate(${[11,-13,7,-6,17,3,-8][i]})">
        <path d="M-4.18 .91H4.18M0 -2.8V3.65" stroke="#fff" opacity=".65" stroke-width="1.2"/>
        <path d="M-4.18 .1H4.18${noNeutral?'':'M0 -3V3.2'}" stroke="#30353a" stroke-width="1.55"/>
      </g></g>`;
    const pinsSVG = pins.map((text,i)=>{
      const x = 84 + (i-(pins.length-1)/2)*(sonoff?18.6:23);
      return `<g>${text?screw(x,sonoff?105:g4?26:21,i,sonoff?6.5:8):''}
        <text x="${x}" y="${sonoff?77:45}" fill="${sonoff?'#505255':'#fff'}" font-size="${sonoff?6.5:7.5}" text-anchor="middle">${text}</text>
        ${sonoff ? `<path transform="translate(${x} 80)" d="${text.startsWith('S')?'M-2 0H2V6H-2ZM-1 1H1':'M1 0L-1 3H1L-1 6'}" stroke="#66686a" stroke-width=".75" fill="none"/>` : ''}</g>`;
    }).join('');
    const shelly = `<rect x="16" y="5" width="136" height="115" rx="11" fill="${body}"/>
      <rect x="16" y="5" width="136" height="115" rx="11" fill="url(#rm-edge)"/>
      <rect x="17" y="6" width="134" height="112" rx="10" fill="url(#rm-round)"/>
      <rect x="32" y="4" width="104" height="32" rx="3" fill="url(#rm-block)" stroke="#0005"/>
      ${g4?`<path d="M33 17H135M34 5H133" stroke="#fff" stroke-width="1.15"/>
      ${pins.map((v,i)=>v?`<rect x="${33+i*23}" y="6" width="9.9" height="9" rx="1" fill="#444"/><rect x="${35+i*23}" y="7.4" width="6" height="6" fill="#ad7251"/>`:'').join('')}`:''}
      <path d="M17 39Q17 34 24 34H144Q151 34 151 39" fill="none" stroke="#fff" opacity=".35" stroke-width="1.1"/>
      <path d="M27 36V48H141V36M50 36V48M73 36V48M95 36V48M118 36V48" stroke="#fff" opacity=".59" fill="none" stroke-width=".64"/>
      ${pinsSVG}
      <g fill="#fff" opacity=".85" text-anchor="middle" font-size="6.55">
        <text x="84" y="60">${label}</text>
        <text x="84" y="72">110–240 VAC, 50/60 Hz</text>
        <text x="84" y="83">max. 8 A / 2000 W at 240 VAC</text>
        ${pm?'':'<text x="84" y="93">max. 5 A / 150 W at 30 VDC</text>'}
        <text x="68" y="111" font-weight="bold" font-family="Georgia,serif" font-style="italic" font-size="17">Shelly</text>
        <rect x="102" y="100" width="30" height="12" rx="4"/><text x="117" y="109" font-weight="bold" fill="${body}" font-size="8">Gen${g4?4:3}</text>
      </g>`;
    // A shallow three-quarter view of the two casing halves. The contact stays in card space.
    const side = view === 'side';
    const depth = noNeutral ? 33 : 30;
    // Full-size modules. The printed diagrams are static identification marks.
    const fullCase = () => {
      const two = model.includes('2pm'), metered = two || pm;
      const legends = two ? ['O1','L','','O2','S1','S2','N'] : pm ? ['O','SW','','L','','N',''] : ['O','I','','SW','12V','L','N'];
      const slab = 'M27 6H141Q148 6 148 14V87Q148 90 145 93L121 117Q118 120 114 120H54Q50 120 47 117L23 93Q20 90 20 87V14Q20 6 27 6Z';
      const face = `<path d="${slab}" fill="${body}"/><path d="${slab}" fill="url(#rm-edge)"/>
        <path d="M21 16L30 7V28H20M147 16L138 7V28H148" fill="#0002"/>
        <path d="M20 28H148M22 87L51 117H117L146 87" fill="none" stroke="#fff3"/>
        <rect x="29" y="5" width="110" height="22" rx="2" fill="url(#rm-block)" stroke="#0007"/>
        ${legends.map((v,i)=>(!metered && i===2)?'':screw(37+i*15.65,17,i,6)).join('')}
        <g fill="#fff" opacity=".91" text-anchor="middle" font-size="7.4">
        ${legends.map((v,i)=>`<text x="${37+i*15.65}" y="39">${v}</text>`).join('')}
        <g stroke="#fff" stroke-width=".56" fill="none">
          ${(two?[[0,1,3],[3,4,5,6,7]]:pm?[[0,1,2,5,7]]:[[0,1,2],[3,4,5,6,7]]).map(row=>`<path d="M${29+row[0]*15.65} 41H${29+row.at(-1)*15.65}${row.map(j=>'M'+(29+j*15.65)+' 33v8').join('')}"/>`).join('')}
          <path d="M37 41V72H${metered?131:53}V41M34 52l6 6m0 -6l-6 6"/><circle cx="37" cy="55" r="4"/>
          <path d="${two?'M84 41V72M100 41V56l-3 -5M100 56H68V41M115 41V56H107l-4 -5':pm?'M53 41V51L58 58H84V41':'M84 41V51L89 58H115V41'}"/>
          ${two?'<circle cx="84" cy="55" r="4"/><path d="M81 52l6 6m0 -6l-6 6M37 41V87H84V41" stroke-dasharray="1 1"/>':''}
        </g>
        <rect x="${metered?60:99}" y="41" width="${metered?79:40}" height="9" fill-opacity=".78"/>
        <text x="115" y="49" fill="${body}">⊥　 +</text>
        ${two?'<circle cx="60" cy="87" r="7" fill="none" stroke="#fff" stroke-dasharray="1 1"/><text x="60" y="90">M</text>':`<text x="48" y="81">16A / 240V~</text><text x="48" y="91">10A / 30V⎓</text>`}
        <text x="110" y="81">110-240V~</text>
        <rect x="87" y="84" width="46" height="9"/><text x="110" y="91" fill="${body}">${two?'24':pm?'24-30':'24-48'}V⎓</text>
        <text x="71" y="109" font-family="Georgia,serif" font-size="15" font-style="italic" font-weight="bold">Shelly</text>
        <rect x="95" y="101" width="24" height="8" rx="4"/><text x="107" y="107" font-size="6" fill="${body}">Gen${model.slice(-1)}</text></g>`;
      return side ? `<g class="module-side" transform="matrix(.87 .095 0 .86 -1 4)">
        <path d="M25 7L51 -4H165Q172 -4 172 4V78L145 106L116 120H55Z" fill="${body}"/>
        <path d="M145 8L169 -3Q172 0 172 4V78L145 106L116 120L145 90Z" fill="url(#rm-flank)"/>
        <path d="M154 5V87L128 115" fill="none" stroke="#0004"/>
        <path d="M29 6L52 -4H162L139 6Z" fill="${g4?'#aaaeb2':'#2b2b2c'}"/>
        ${legends.map((v,i)=>!metered&&i===2?'':`<path d="M${33+i*15.65} 5l15 -7h9l-15 7Z" fill="#17191b" stroke="#fff4" stroke-width=".5"/>`).join('')}
        ${face}</g>` : face;
    };

    // OEM Plus product faces: five independently identified products, not alternate Gen3/4 colours.
    // Omit fine electrical markings rather than imply an installation diagram.
    const plusCase = () => {
      const mini = model.endsWith('_mini'), two = model === 'shelly_plus_2pm';
      const shape = mini ? 'M24 10H144Q154 10 154 20V110Q154 120 144 120H24Q14 120 14 110V20Q14 10 24 10Z' : 'M30 6H138Q150 6 150 18V88Q150 94 145 99L124 119H44L23 99Q18 94 18 88V18Q18 6 30 6Z';
      const terminals = mini ? (pm ? ['SW','O','','L','N'] : ['SW','O','I','L','N']) : two ? ['N','O1','L','L','O2','S1','S2'] : pm ? ['O','SW','L','L','N','N',''] : ['O','I','','SW','12V','L','N'];
      // Exact visible positions for model identification; not functional wiring instructions.
      const labels = !mini && pm && !two ? ['O','SW','','L','','N',''] : terminals;
      const xs = terminals.map((_,i)=>84+(i-(terminals.length-1)/2)*(mini?22:16));
      const face = `<path d="${shape}" fill="${body}" stroke="#363941" stroke-opacity=".42"/>
        <path d="${shape}" fill="url(#rm-edge)"/><path d="M21 39H147" stroke="#fff4" fill="none"/>
        <rect x="${mini?27:25}" y="${mini?9:5}" width="${mini?114:118}" height="29" rx="3" fill="${mini?'#6978bb':'#2187cd'}" stroke="#3338"/>
        ${xs.map((x,i)=>terminals[i]?screw(x,mini?24:20,i,mini?7:5.6):'').join('')}
        <g fill="#f7f7f5" text-anchor="middle" font-size="${mini?7:6.7}">${labels.map((v,i)=>`<text x="${xs[i]}" y="47">${v}</text>`).join('')}
        <text x="84" y="65" font-size="9">${label}</text>
        <text x="84" y="106" font-size="21" font-style="italic" font-weight="bold">Shelly</text></g>`;
      return side ? `<g class="module-side" transform="matrix(.86 .075 0 .9 -1 6)">
        <path d="M25 10L53 0H168Q178 0 178 10V88L150 111L126 119H44Z" fill="${body}"/>
        <path d="M148 10L177 0V88L150 111L126 119L148 92Z" fill="url(#rm-flank)"/>
        <path d="M26 10L53 0H168L143 10Z" fill="#fff3"/>${face}</g>` : face;
    };

    // Actual 1L/2L product faces: blue cases with five/six visible screw recesses.
    // No connection diagram or implied onboard measurement.
    const lCase = () => {
      const two = model.startsWith('shelly_2l_');
      const shape = 'M34 6H134L151 23V87L122 118H46L17 87V23Z';
      const count = two?6:5;
      const face = `<path d="${shape}" fill="${body}"/><path d="${shape}" fill="url(#rm-edge)"/>
      <rect x="29" y="5" width="110" height="25" fill="${g4?'#abaeb4':'#25272b'}" stroke="#3337"/>
      ${Array.from({length:count},(_,i)=>screw(84+(i-(count-1)/2)*(two?18:21),17,i,7)).join('')}
      <g fill="#f6f6f7" text-anchor="middle"><text x="84" y="58" font-size="10">${label}</text>
      <text x="70" y="106" font-size="19" font-weight="bold" font-style="italic">Shelly</text>
      <rect x="105" y="95" width="30" height="12" rx="3" fill="#f4f4f6"/>
      <text x="120" y="104" fill="${body}" font-size="8">Gen${g4?4:3}</text></g>`;
      return side?`<g class="module-side" transform="matrix(.85 .05 0 .91 0 4)">
        <path d="M34 6L56 0H162L176 17V84L148 108L122 118H46L17 87V23Z" fill="${body}"/>
        <path d="M151 23L176 17V84L148 108L122 118L151 87Z" fill="url(#rm-flank)"/>${face}</g>`:face;
    };

    const pillCase=()=>{
      const face=`<rect x="56" y="20" width="56" height="86" rx="22" fill="#f4f4f6" stroke="#c4c6cd"/><rect x="60" y="24" width="48" height="77" rx="20" fill="none" stroke="#fff"/><path d="M84 106v9q-29 10-43-7" fill="none" stroke="#34373d" stroke-width="3.5"/><rect x="22" y="97" width="25" height="12" rx="2" fill="#24262b"/><rect x="12" y="99" width="12" height="8" rx="1" fill="#a9abb0"/>`;
      return side?`<g class="module-side" transform="matrix(.86 .05 0 .94 0 3)"><rect x="69" y="16" width="56" height="86" rx="22" fill="#bfc1c8"/>${face}</g>`:face;
    };

    // Earlier compact bodies: true circular blue/red front, blue chamfered 1L and black 2.5.
    // Identifying marks only; terminal slots illustrated without a circuit diagram.
    const gen1Case=()=>{
      const round=model==='shelly_1_gen1'||model==='shelly_1pm_gen1',two=model==='shelly_25_gen1',count=two?7:model==='shelly_1l_gen1'?6:5;
      const shell=round?'M39 7H129Q151 18 151 64Q151 112 99 122H69Q17 112 17 64Q17 18 39 7Z':'M31 6H137Q150 6 150 17V86L120 121H48L18 86V17Q18 6 31 6Z';
      const face=`<path d="${shell}" fill="${body}" stroke="#233441" stroke-width=".6"/><path d="${shell}" fill="url(#rm-edge)"/>
      <rect x="${round?39:27}" y="7" width="${round?90:114}" height="26" rx="2" fill="${two?'#2679bc':'#2268a4'}" stroke="#0006"/>
      ${Array.from({length:count},(_,i)=>screw(84+(i-(count-1)/2)*(round?18.2:16.5),20,i,6.4)).join('')}
      <text x="84" y="52" text-anchor="middle" fill="#e5e6eb" font-size="11">${label}</text>
      <text x="84" y="77" text-anchor="middle" fill="#f0f1f3" font-size="14" font-style="italic" font-weight="bold">Shelly</text>
      ${round?'<rect x="67" y="108" width="34" height="10" rx="2" fill="#0002" stroke="#ffffff22"/>':''}
      `;
      return side?`<g class="module-side" transform="matrix(.85 .06 0 .93 1 4)">${round?`<path d="${shell}" transform="translate(23 -8)" fill="${body}" opacity=".64"/>`:`<path d="M31 6l20 -8h109q13 0 13 13v76l-23 27-30 7H48Z" fill="${body}"/>`}
        <path d="M150 17L173 10V86L150 108L120 121L150 86Z" fill="url(#rm-flank)"/>${face}</g>`:face;
    };
    // Rack/DIN native relay cases. Pro 1/1PM/2/2PM use the narrow shell,
    // Pro 3/4PM the wider shell. Screen/physical status indicators remain neutral.
    const proRelayCase=()=>{
      const wide=/_(3|4pm)$/.test(model),display=model==='shelly_pro_4pm',count=model==='shelly_pro_1'||model==='shelly_pro_1pm'?1:model==='shelly_pro_2'||model==='shelly_pro_2pm'?2:model==='shelly_pro_3'?3:4;
      const w=wide?92:34,x=84-w/2,h=117,front=`<rect x="${x}" y="3" width="${w}" height="${h}" rx="3" fill="${body}" stroke="#1d2429"/>
      <path d="M${x+3} 5H${x+w-3}" stroke="#fff3"/><rect x="${x+2}" y="4" width="${w-4}" height="17" rx="1.5" fill="${wide?'#161a1e':'#39805c'}"/>
      ${Array.from({length:wide?count+2:3},(_,i)=>screw(x+5+i*(w-10)/(wide?count+1:2),13,i,wide?4:3.7)).join('')}
      <rect x="${x-1}" y="32" width="${w+2}" height="72" rx="2" fill="${body}" stroke="#0005"/>
      ${display?`<rect x="${x+7}" y="39" width="${w-14}" height="45" rx="2" fill="#1d2a34" stroke="#444a52"/><path d="M${x+12} 43h${w-24}" stroke="#fff2"/>`:`<g fill="#9ba3a0">${Array.from({length:count+2},(_,i)=>`<circle cx="${x+7}" cy="${40+i*7}" r="1.35"/>`).join('')}</g>`}
      <text x="84" y="${display?92:83}" fill="#f0f0f2" text-anchor="middle" font-size="${wide?13:7}" font-style="italic" font-weight="bold">Shelly</text>
      <text x="84" y="${display?99:94}" fill="#ddd" text-anchor="middle" font-size="${wide?8:5}">${label.replace('Shelly ','')}</text>
      <rect x="${x+3}" y="106" width="${w-6}" height="12" rx="1.3" fill="#161a1e"/><rect x="${x+5}" y="108" width="${w-10}" height="7" fill="${wide?'#2679ad':'#2075ad'}"/>`;
      return side?`<g class="module-side" transform="matrix(.87 .05 0 .94 -1 2)">
        <path d="M${x} 35l26 -12V9L${x+26} 0H${x+w+27}V98L${x+w} 120H${x}Z" fill="${body}"/><path d="M${x+w} 4l27 -4V98L${x+w} 120Z" fill="url(#rm-flank)"/>${front}</g>`:front;
    };
    // Programmable low-voltage boards only for an actually configured switch output.
    const uniCase=()=>{
      const plus=model==='shelly_plus_uni',pcb=plus?'#e7e6e9':'#247457';
      const face=`<rect x="31" y="20" width="106" height="86" rx="1.4" fill="${pcb}" stroke="#a1aaac"/>
      <rect x="33" y="34" width="12" height="53" rx="1.5" fill="#d7d5c7"/><rect x="60" y="32" width="30" height="30" rx="2.2" fill="#21262a"/>
      <rect x="99" y="24" width="25" height="23" rx="1.5" fill="#262b31"/><rect x="99" y="70" width="25" height="23" rx="1.5" fill="#30353a"/>
      ${[51,75,81,94].map((x,i)=>`<rect x="${x}" y="${72+(i%2)*10}" width="6" height="3" rx=".7" fill="#b7b4a1"/>`).join('')}
      <g stroke="#b9ae7f" stroke-width="1.2">${Array.from({length:8},(_,i)=>`<path d="M35 ${36+i*6}H42"/>`).join('')}</g>
      <text x="84" y="100" text-anchor="middle" font-size="6.8" font-style="italic" fill="${plus?'#454a50':'#d6ece1'}">${label}</text>`;
      return side?`<g class="module-side" transform="matrix(.87 .08 0 .9 2 4)"><rect x="47" y="15" width="106" height="86" rx="1.5" fill="#838e8c"/>${face}</g>`:face;
    };
    // Exact OEM UL regional case profiles. Identification only: no simulated wiring/ratings/active hardware lights.
    const ulCase=()=>{
      const [,color,count,kind]=SHELLY_UL_MODELS[model],pro=kind==='pro';
      const slab=pro?'M65 6H103Q107 6 107 10V119H61V10Q61 6 65 6Z':'M29 6H139L149 16V87L121 119H47L19 87V16Z';
      const terminal=kind==='plus'?'#177db5':kind==='gen4'?'#adb2b5':'#398163';
      const w=pro?38:118,x=84-w/2;
      const face=`<path d="${slab}" fill="${color}" stroke="#182330" stroke-opacity=".65"/><path d="${slab}" fill="url(#rm-edge)"/>
        <rect x="${x}" y="7" width="${w}" height="${pro?18:25}" rx="2" fill="${terminal}" stroke="#0004"/>
        ${Array.from({length:count},(_,i)=>screw(x+6+i*(w-12)/(count-1),pro?15:19,i,pro?3.8:6.4)).join('')}
        ${pro?`<rect x="59" y="33" width="50" height="68" rx="2" fill="${color}" stroke="#fff3"/><g fill="#bdbfc0" opacity=".75">${[41,49,57].map(y=>`<circle cx="66" cy="${y}" r="1.25"/>`).join('')}</g><rect x="64" y="105" width="40" height="12" fill="#226ba2" stroke="#0004"/>`:''}
        <text x="84" y="${pro?75:62}" text-anchor="middle" font-size="${pro?7:10}" fill="#fff" font-weight="bold" font-style="italic">Shelly</text>
        <text x="84" y="${pro?87:79}" text-anchor="middle" font-size="${pro?6:9}" fill="#fff">${label.replace('Shelly ','')}</text>`;
      return side?`<g class="module-side" transform="matrix(.85 .06 0 .93 1 3)"><path d="${slab}" transform="translate(28 -6)" fill="${color}" stroke="#0004"/><path d="M${pro?107:149} 14l28 -6V86L${pro?107:121} 119" fill="#0003"/>${face}</g>`:face;
    };
    // Historical SHSW-21 sealed case, corroborated OEM dimensions and original 2018 labelled review photo.
    // Opposite terminal openings are visible as openings only; no exposed PCB, wiring diagram or rating claims.
    const original2Case=()=>{
      const slab='M39 8Q84 -2 129 8L143 19V108L129 120Q84 132 39 120L25 108V19Z';
      const face=`<path d="${slab}" fill="#34383a" stroke="#1b1e20"/><path d="${slab}" fill="url(#rm-edge)"/><rect x="44" y="11" width="80" height="13" rx="1.4" fill="#151719" stroke="#65686b"/><rect x="66" y="104" width="36" height="12" rx="1.5" fill="#111315" stroke="#575a5c"/><rect x="45" y="30" width="78" height="68" rx="3" fill="#55595b" stroke="#333739"/><text x="84" y="56" fill="#e8e8e5" font-size="13" text-anchor="middle" font-weight="bold">Shelly 2</text><text x="84" y="72" fill="#bbb" font-size="7" text-anchor="middle">SHSW-21</text>`;
      return side?`<g class="module-side" transform="matrix(.84 .06 0 .94 0 3)"><path d="${slab}" transform="translate(25 -5)" fill="#202426" stroke="#131719"/>${face}</g>`:face;
    };
    const housing = model==='shelly_2_gen1'?original2Case():Object.hasOwn(SHELLY_UL_MODELS,model)?ulCase():/^shelly_(?:1|1pm|1l|25)_gen1$/.test(model)?gen1Case():/^shelly_pro_[1234]/.test(model)?proRelayCase():/^shelly_(?:plus_)?uni$/.test(model)?uniCase():model==='shelly_the_pill'?pillCase():Object.hasOwn(PLUGS, model) ? socketFace(model, side, finish)
      : /^shelly_[12]l_/.test(model) ? lCase()
      : model.startsWith('shelly_plus_') ? plusCase()
      : model.startsWith('shelly_1') || model.startsWith('shelly_2') ? fullCase()
      : !side ? shelly : `<g class="module-side" transform="matrix(.86 .056 0 .91 -7 7)">
      <rect x="39" y="-4" width="136" height="115" rx="11" fill="${body}"/>
      <path d="M21 7L45 -3Q48 -4 52 -4H165Q175 -4 175 7V100Q175 108 168 110L147 119L148 10Z" fill="${body}"/>
      <path d="M21 7L45 -3Q48 -4 52 -4H165Q170 -4 172 -1L149 9Z" fill="#fff3"/>
      <path d="M148 9L172 -1Q175 1 175 7V100Q175 108 168 110L147 119Z" fill="url(#rm-flank)"/>
      <path d="M29 5L53 -4M153 6Q158 8 158 17V107Q158 114 153 116" stroke="#0005" fill="none" stroke-width=".8"/>
      <path d="M33 5L53 -3H156L136 5Z" fill="${g4?'#aeb1b5':'#16191d'}"/>
      ${pins.map((pin,i)=>pin?`<ellipse cx="${46+i*23}" cy="1" rx="6" ry="2.1" transform="skewX(-43)" fill="#17171b" stroke="#fff5" stroke-width=".65"/>`:'').join('')}
      ${shelly}</g>`;
    return `<svg class="sw module" data-view="${side ? 'side' : 'front'}" viewBox="0 0 168 138" role="group" aria-label="${label}" font-family="Arial,sans-serif">
      <defs>
        ${linear('glass',['#343538','#555658','#474849'],'x2=".35" y2="1"')}
        ${linear('flank',['#0005','#fff2','#0002','#0004'],'x2="1" y2="0"')}
        ${linear('ivory',['#fafafa','#ececee','#dadadd'],'x2=".22" y2="1"')}
        ${linear('button',['#d6d6d6','#fafafa','#e0dfe0'],'x2=".8" y2=".7"')}
        ${linear('round',['#ffffff20','#ffffff05','#0000000a','#00000013','#00000052'])}
        ${linear('edge',['#0006','#fff1','#fff0','#fff0','#fff0','#fff3','#0003'],'x2="1" y2="0"')}
        ${linear('block',g4?['#8c8d91','#dadbdd','#9ea2a4']:['#0d1116','#24272c','#08090a'])}
        ${linear('well',['#05080b','#242733','#5e5853'])}
        ${linear('nickel',['#495662','#f8ffff','#828f97','#d3dee2','#485760'],'x2=".65" y2=".8"')}
        <radialGradient id="rm-shadow"><stop stop-opacity=".3"/><stop offset="1" stop-opacity="0"/></radialGradient>
      </defs>
      <ellipse cx="84" cy="${120}" rx="80" ry="6" fill="url(#rm-shadow)"/>
      <g class="rk" role="button" tabindex="0">${housing}</g>
      ${cue?`<g aria-hidden="true" fill="var(--secondary-text-color)"><circle cx="84" cy="131" r="1.9"/><circle cx="103" cy="131" r="1.9"/>
        <path d="M65 131H84M103 131H116" stroke="var(--secondary-text-color)" stroke-width="1.15"/>
        <path class="contact" d="M84 131H103" stroke="currentColor" stroke-linecap="round" stroke-width="2.5"/></g>`:''}
    </svg>`;
  };

  const SVG = (label, led) => `<svg class="sw" viewBox="0 0 120 160" role="img" aria-label="${String(label).replace(/[&<>"]/g, '')}"><defs>
      <radialGradient id="sshalo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe08a" stop-opacity=".9"/><stop offset=".6" stop-color="#ffd45a" stop-opacity=".25"/><stop offset="1" stop-color="#ffd45a" stop-opacity="0"/></radialGradient>
      <linearGradient id="ssface" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity=".06"/></linearGradient>
      <clipPath id="ssclip"><rect x="30" y="30" width="60" height="100" rx="7"/></clipPath></defs>
      <ellipse class="halo" cx="60" cy="80" rx="58" ry="76"/>
      <rect class="plate" x="14" y="12" width="92" height="136" rx="12"/><rect class="plate2" x="17" y="15" width="86" height="130" rx="10"/>
      <circle cx="60" cy="22" r="2.2" fill="#b8b3a8"/><circle cx="60" cy="138" r="2.2" fill="#b8b3a8"/>
      <rect class="well" x="26" y="26" width="68" height="108" rx="9"/>
      <g class="rk" role="button" tabindex="0">
        <g clip-path="url(#ssclip)">
          <rect class="top" x="30" y="30" width="60" height="50"/><rect class="bot" x="30" y="80" width="60" height="50"/>
          <rect class="shade t" x="30" y="30" width="60" height="50"/><rect class="shade b" x="30" y="80" width="60" height="50"/>
          <rect x="30" y="30" width="60" height="100" fill="url(#ssface)"/><path d="M30 80h60" stroke="#000" stroke-opacity=".18" stroke-width="1.2"/>
        </g>
        <rect x="30" y="30" width="60" height="100" rx="7" fill="none" stroke="#bdb8ad" stroke-width="1.2"/>
        <path class="mark i" d="M60 46v14"/><circle class="mark o" cx="60" cy="108" r="6"/>
      </g>
      ${led ? '<circle class="ledg" cx="60" cy="140" r="5" style="filter:blur(2.5px)"/><circle class="led" cx="60" cy="140" r="2.6"/>' : ''}
    </svg>`;

  const TILES = [['power', 'mdi:flash', 'show_power'], ['since', 'mdi:clock-outline', 'show_since'], ['schedule', 'mdi:calendar-clock', 'show_schedule'], ['next', 'mdi:calendar-arrow-right', 'show_next']];
  const ENT = { power: 'entity_power', since: 'entity', schedule: 'entity_schedule', next: 'entity_next' };

  function nativeSwitchConfig(c) {
    const aliases={shelly_plus_plug_us:'shelly_plug_us',shelly_1_gen4_anz:'shelly_1_gen4',shelly_1pm_gen4_anz:'shelly_1pm_gen4',shelly_2pm_gen4_anz:'shelly_2pm_gen4',shelly_mini_1_gen4_anz:'shelly_mini_1_gen4'};
    if(c&&Object.hasOwn(aliases,c.model))return {...c,model:aliases[c.model]};
    const raw=String(c?.model||'').toLowerCase(),plug=Object.entries(WAVE_PLUGS).find(([key,m])=>m.code.toLowerCase()===raw);return plug?{...c,model:plug[0]}:c;
  }
  class ApplianceSimpleSwitchCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'power', entity: '$relay',
      };
    }
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {});
      return { entity: ids.find((i) => /^(switch|input_boolean)\./.test(i)) || '' };
    }
    setConfig(c) {
      c = nativeSwitchConfig(c);this._inputStamp=null;clearTimeout(this._inputPulse);
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { off_threshold: 0.5, show_status: true, show_buttons: true, show_led: true, ...Object.fromEntries(TILES.map(([, , o]) => [o, true])), ...c };
      if(Object.hasOwn(SHELLY_INPUTS,this._c.model)){for(const k of ['extra_controls','tap_action','hold_action','double_tap_action'])delete this._c[k];}
      if(waveInput(this._c)){for(const k of ['extra_controls','tap_action','hold_action','double_tap_action','entity','entity_power','entity_schedule'])delete this._c[k];}
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 3; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { return (T[this._lang()] || {})[k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass.states[id]; }
    _ok(s) { return !!s && !/^(unavailable|unknown)$/i.test(String(s.state)); }
    _num(id) { return window.applianceNum(this._st(id)); }
    _unit(id, d) { const s = this._st(id); return String((s && s.attributes && s.attributes.unit_of_measurement) || d).trim(); }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    // durée écoulée depuis le dernier changement d'état de l'entité (« 3 h », « 12 min »…)
    _dur(s) {
      const t = s && Date.parse(s.last_changed); if (!t) return '--';
      const sec = Math.max(0, (Date.now() - t) / 1000);
      const [n, u] = sec < 60 ? [sec, 'second'] : sec < 3600 ? [sec / 60, 'minute'] : sec < 86400 ? [sec / 3600, 'hour'] : [sec / 86400, 'day'];
      try { return new Intl.NumberFormat(window.applianceLocale(this._c, this._hass, true), { style: 'unit', unit: u, unitDisplay: 'short', maximumFractionDigits: 0 }).format(Math.floor(n)); }
      catch (e) { return `${Math.floor(n)} ${u[0]}`; }
    }
    // prochain changement : horodatage (date / heure) ou texte tel quel
    _when(id) {
      const s = this._st(id); if (!this._ok(s)) return '--';
      const d = new Date(s.state);
      if (isNaN(d) || !/\d{4}-\d\d-\d\d|T\d\d:/.test(String(s.state))) return String(s.state);
      const loc = window.applianceLocale(this._c, this._hass, true), same = d.toDateString() === new Date().toDateString();
      try { return d.toLocaleString(loc, same ? { hour: '2-digit', minute: '2-digit' } : { weekday: 'short', hour: '2-digit', minute: '2-digit' }); } catch (e) { return String(s.state); }
    }
    _isOn(id) { const s = this._st(id); return this._ok(s) ? ON_RE.test(String(s.state)) : null; }

    _moduleOutput() {
      const { entity, model } = this._c;
      return /^switch[.][a-z0-9_]+$/.test(entity)
        || (model.startsWith('shelly_') && !model.startsWith('shelly_power_strip_') && /^light[.][a-z0-9_]+$/.test(entity));
    }
    _moduleTarget() {
      if(Object.hasOwn(SHELLY_INPUTS,this._c.model))return false;
      const id = this._c.entity;
      // Device suggestions can supply status. Only a manually selected relay is actionable.
      return this._c.show_buttons !== false && this._moduleOutput()
        && (!this._dvIn || this._dvIn.entity === id) && ['on','off'].includes(this._st(id)?.state);
    }

    _compute() {
      const c = this._c, s = this._st(c.entity), wr=waveRelay(c);
      if(wavePlug(c))return {st:wavePlugState(s),pw:wavePlugPower(this._st(c.entity_power))};
      if(wr){const explicit=!this._dvIn||this._dvIn.entity===c.entity,mapped=!this._dvIn||this._dvIn.entity_power===c.entity_power;return {st:explicit?waveRelayState(s):'unavailable',pw:wr.pm&&mapped?waveRelayMeasure(this._st(c.entity_power)):NaN};}
      if (Object.hasOwn(MODULES, c.model)) {
        const active = this._moduleOutput() && ['on','off'].includes(s?.state);
        const mapped = !this._dvIn || this._dvIn.entity_power === c.entity_power;
        const meter = mapped && /^sensor[.][a-z0-9_]+$/.test(c.entity_power) ? this._st(c.entity_power) : null;
        const attrs = meter?.attributes || {};
        const raw = String(meter?.state ?? '').trim();
        const unit = String(attrs.unit_of_measurement ?? '').trim();
        const valid = (attrs.device_class == null || attrs.device_class === 'power')
          && (unit === 'W' || unit === 'kW') && /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(raw);
        const watts = valid ? Number(raw) * (unit === 'kW' ? 1000 : 1) : NaN;
        return { st: active ? s.state : 'unavailable', pw: Number.isFinite(watts) ? watts : NaN };
      }
      const pw = this._num(c.entity_power) * (/^kw$/i.test(this._unit(c.entity_power, 'W')) ? 1000 : 1);
      if (this._ok(s)) return { st: ON_RE.test(String(s.state)) ? 'on' : 'off', pw };
      // entité absente ou indisponible : sans entité, l'état suit la puissance (au-dessus du seuil = en marche)
      if (!c.entity && isFinite(pw)) return { st: pw > Number(c.off_threshold) ? 'on' : 'off', pw };
      return { st: 'unavailable', pw };
    }


    _buildInput(){
      const c=this._c,root=this.shadowRoot||this.attachShadow({mode:'open'});
      root.innerHTML=`<style>${CSS}</style><ha-card><div class="head"><div class="title" id="sstitle"></div><div class="badge" id="ssbadge"></div></div>
      ${shellyInputArt(c.model,c.view)}<div class="shelly-input-readout"><span id="ssinputlabel"></span><b id="ssinputevent"></b></div></ha-card>`;
      this._root=root;this._card=root.querySelector('ha-card');this._built=true;
    }
    _renderInput(){
      if(!this._built)this._buildInput();
      const c=this._c,id=c.entity,r=this._root,card=this._card,s=this._st(id),raw=String(s?.state??'');
      const eventOnly=Object.hasOwn(SHELLY_REMOTE_INPUTS,c.model)&&c.model!=='shelly_i3_gen1';
      const ev=/^event[.][a-z0-9_]+$/.test(id),binary=!eventOnly&&/^binary_sensor[.][a-z0-9_]+$/.test(id);
      const a=s?.attributes||{},ts=ev?Date.parse(raw):NaN,eventType=typeof a.event_type==='string'&&a.event_type.length<100?a.event_type:'';
      const eventValid=ev&&/^\d{4}-\d{2}-\d{2}T/.test(raw)&&Number.isFinite(ts)&&ts<=Date.now()+1000&&eventType&&(!Array.isArray(a.event_types)||a.event_types.includes(eventType));
      const binaryValid=binary&&['on','off'].includes(raw);
      const st=eventValid?'event':binaryValid?'input-'+raw:raw==='unknown'?'unknown':'unavailable';
      card.className=st+(c.compact?' compact':'')+(c.animations===false?' noanim':'');card.dataset.state=st;
      r.getElementById('sstitle').textContent=c.name||SHELLY_INPUTS[c.model][0];
      const badge=r.getElementById('ssbadge');badge.textContent=eventValid?this._t('input_event'):binaryValid?this._t(raw):this._t(st);badge.style.display=c.show_status===false?'none':'';
      r.getElementById('ssinputlabel').textContent=eventValid?this._t('input_event'):this._t('input_state');
      r.getElementById('ssinputevent').textContent=eventValid?eventType:binaryValid?this._t(raw):'--';
      if(eventValid){
        if(this._inputStamp!=null&&this._inputStamp!==raw&&Date.now()-ts>=0&&Date.now()-ts<3000){
          clearTimeout(this._inputPulse);card.classList.add('input-event');this._inputPulse=setTimeout(()=>card.classList.remove('input-event'),750);
        }
        this._inputStamp=raw;
      }else if(!binaryValid)this._inputStamp=null;
    }
    _buildWaveInput(m) {
      const c=this._c,root=this.shadowRoot||this.attachShadow({mode:'open'});
      root.innerHTML=`<style>${CSS}${WAVE_INPUT_CSS}</style><ha-card><div class="head"><div class="title" id="wititle"></div><div class="badge" id="wibadge"></div></div><div class="body">${waveInputArt(m,c.name||m.label)}<div class="wave-input-grid">${[1,2,3,4].map(i=>`<div class="wave-input-line unknown" id="wi${i}"><i></i><b>${i}</b><span></span></div>`).join('')}</div></div></ha-card>`;
      this._root=root;this._card=root.querySelector('ha-card');this._waveInputSeen={};this._built=true;
    }
    _renderWaveInput(m){
      const c=this._c,r=this._root,card=this._card;
      card.className=`${c.animations===false?'noanim ':''}${c.compact===true?'compact':''}`;
      r.getElementById('wititle').textContent=c.name||('Shelly '+m.label);
      let available=0;
      for(const i of [1,2,3,4]){
        const b=waveInputBinary(this._st(c['entity_input_'+i])),event=waveInputEvent(this._st(c['entity_event_'+i])),el=r.getElementById('wi'+i);
        if(b!=='unknown'||event)available++;
        const before=this._waveInputSeen[i],fresh=event&&before!==undefined&&before!==event.time&&Math.abs(Date.now()-Date.parse(event.time))<3000;this._waveInputSeen[i]=event?event.time:null;
        el.className='wave-input-line '+b;
        el.querySelector('span').textContent=(b==='unknown'?(event?'': '--'):this._t(b))+(event?((b==='unknown'?'':' · ')+event.event):'');
        if(event)el.title=event.time;else el.removeAttribute('title');
        if(fresh&&c.animations!==false){void el.offsetWidth;el.classList.add('new-event');}
      }
      const badge=r.getElementById('wibadge');badge.textContent=available?available+'/4':this._t('unavailable');badge.style.display=c.show_status===false?'none':'';
    }
    _build() {
      const c = this._c;const wi=waveInput(c);if(wi){this._buildWaveInput(wi);return;}
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const ring = RINGS[c.model],module=Object.hasOwn(MODULES,c.model),wr=waveRelay(c),wave=wavePlug(c);
      root.innerHTML = `<style>${CSS}${module?moduleCSS:''}${ring ? RING_CSS : ''}${wr?WAVE_RELAY_CSS:''}${wave?WAVE_CSS:''}</style><ha-card>
        <div class="head"><div class="title" id="sstitle"></div><div class="badge" id="ssbadge"></div></div>
        <div class="body">${module?moduleSVG(c.model,c.show_led!==false,c.view,c.finish):ring ? RK.svg(c.name || this._t('name'), ring, c.finish, ' sw') : wr?waveRelayArt(wr,c.name||this._t('name'),c):wave?wavePlugArt(wave,c.name||this._t('name'),c.finish,c.show_led!==false):SVG(c.name || this._t('name'), c.show_led !== false)}
          <div class="side"><div class="ctl" id="ssctl"><button type="button" class="pw"><ha-icon icon="mdi:power"></ha-icon><span></span></button></div>
            <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div></div>
        </div></ha-card>`;
      const toggle = () => { if (this._hass && c.entity&&(!module||(this._c===c&&this._moduleTarget()))&&(!wave||(this._c===c&&wavePlugState(this._st(c.entity))!=='unavailable'))&&(!wr||(this._c===c&&c.show_buttons!==false&&(!this._dvIn||this._dvIn.entity===c.entity)&&waveRelayState(this._st(c.entity))!=='unavailable'))) window.applianceToggle(this._hass, c.entity); };
      // la bascule bascule ; le reste de l'illustration ouvre la fenêtre d'info (ou tap_action / hold_action)
      if(!wr)window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(c.entity || c.entity_power));
      const rk = root.querySelector('.rk');
      rk.addEventListener('click', (ev) => { if(c.tap_action&&!wr)return;ev.stopPropagation();toggle(); });
      rk.addEventListener('keydown', (ev) => { if(wave&&c.tap_action)return; if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); if (!module || (!ev.repeat && !c.tap_action)) toggle(); } });
      root.querySelector('.pw').addEventListener('click', toggle);
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more(c[ENT[el.dataset.k]] || c.entity)));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    _render() {
      if(Object.hasOwn(SHELLY_INPUTS,this._c.model))return this._renderInput();
      if (!this._built) this._build();
      if(waveInput(this._c)){this._renderWaveInput(waveInput(this._c));return;}
      const c = this._c, r = this._root, card = this._card, { st, pw } = this._compute();
      card.className = `${st}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}`;
      const ring = RINGS[c.model], module = Object.hasOwn(MODULES, c.model);
      if (ring) {
        const id2 = ring.two && c.entity_2, on2 = this._isOn(id2), raw = String((this._st(c.entity) || {}).state);
        card.classList.toggle('a1', st === 'on'); card.classList.toggle('a2', on2); card.classList.toggle('unknown', raw === 'unknown');
        if (on2 && st !== 'on') card.classList.replace(st, 'on'); // one of the two sockets is on
        window.applianceMarks(r.querySelector('.marks'), this._hass, [['link', c.entity], ['link', id2], ['battery', c.entity_battery, RK.battery(this._hass, c)], ['tamper', c.entity_tamper], ['comm', c.entity_info]]);
      }
      r.getElementById('sstitle').textContent = c.name || (module ? MODULES[c.model][0] : this._t('name'));
      const badge = r.getElementById('ssbadge'); badge.textContent = this._t(module && this._st(c.entity)?.state === 'unknown' ? 'unknown' : st); badge.style.display = c.show_status === false ? 'none' : '';
      const rk = r.querySelector('.rk'); rk.setAttribute('aria-label', this._t(st === 'on' ? 'btn_off' : 'btn_on')); rk.setAttribute('aria-pressed', String(st === 'on'));

      const sch = this._st(c.entity_schedule), schOn = this._isOn(c.entity_schedule);
      const V = {
        power: [c.entity_power&&(!waveRelay(c)||waveRelay(c).pm), isNaN(pw) ? '--' : (pw >= 1000 ? this._fmt(pw / 1000, 2) : this._fmt(pw, pw < 10 ? 1 : 0)), isNaN(pw) ? '' : (pw >= 1000 ? 'kW' : 'W')],
        since: [c.entity && (ring || this._ok(this._st(c.entity))), this._ok(this._st(c.entity)) ? this._dur(this._st(c.entity)) : '--', ''],
        schedule: [c.entity_schedule, !this._ok(sch) ? '--' : this._t(schOn ? 'schedule_on' : 'schedule_off'), ''],
        next: [c.entity_next, this._when(c.entity_next), ''],
      };
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`), [show, val, unit] = V[k];
        el.classList.toggle('hide', !show || c[opt] === false);
        // « depuis » : allumé / éteint depuis…
        el.querySelector('.lbl').textContent = k === 'since' ? this._l(st === 'on' ? 'on_since' : 'off_since') : this._l(k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });

      const id = c.entity, b = r.querySelector('.pw'), vis = !!id && c.show_buttons !== false;
      r.getElementById('ssctl').classList.toggle('hide', !vis);
      b.disabled = module ? !this._moduleTarget() : (waveRelay(c)||wavePlug(c))?st==='unavailable':!this._ok(this._st(id));
      if (module) {
        const passive = b.disabled || !!c.tap_action;
        rk.setAttribute('aria-disabled', String(passive));
        rk.tabIndex = passive ? -1 : 0;
        if (st === 'unavailable') rk.removeAttribute('aria-pressed');
        if (passive) rk.setAttribute('aria-label', MODULES[c.model][0] + ' ' + badge.textContent);
      }
      if(waveRelay(c)||wavePlug(c))rk.setAttribute('aria-disabled',String(st==='unavailable'));
      b.querySelector('span').textContent = this._t(st === 'on' ? 'btn_off' : 'btn_on');
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceSimpleSwitchCard);

  /* ---- éditeur visuel ---- */
  class ApplianceSimpleSwitchCardEditor extends HTMLElement {
    setConfig(c) { this._c = nativeSwitchConfig(c); this._draw(); }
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
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      const num = (name, min, max, step, unit) => ({ name, selector: { number: { min, max, step, mode: 'box', ...(unit ? { unit_of_measurement: unit } : {}) } } });
      const module = Object.hasOwn(MODULES, this._c.model);
      const views = module;
      const defaultView = 'front';
      const locale = T[window.applianceLang(T, this._c, this._hass)] || T.en;
      this._form.hass = this._hass; this._form.data = views ? { ...this._c, view: ['front', 'side'].includes(this._c.view) ? this._c.view : defaultView } : { ...this._c };
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'model', selector: { select: { mode: 'dropdown', options: [{ value: '', label: (T[window.applianceLang(T, null, this._hass)] || T.en).name || T.en.name }, ...RK.models(RINGS), ...Object.entries(MODULES).map(([value, [label]]) => ({ value, label })), ...Object.entries(SHELLY_INPUTS).map(([value,[label]])=>({value,label})),...Object.entries(WAVE_RELAYS).map(([value,m])=>({value,label:'Shelly '+m.label})),...Object.entries(WAVE_PLUGS).map(([value,m])=>({value,label:'Shelly '+m.label})),...Object.entries(WAVE_INPUTS).map(([value,m])=>({value,label:'Shelly '+m.label}))] } } },
        ...RK.finish({ shelly_plug_us_gen4: { f: ['white','black'] } }, this._c),
        ...(views ? [{ name: 'view', selector: { select: { mode: 'dropdown', options: ['side', 'front'].map(value => ({ value, label: locale['v_' + value] })) } } }] : []),
        ...(wavePlug(this._c)&&wavePlug(this._c).fin.length>1?[{name:'finish',selector:{select:{mode:'dropdown',options:wavePlug(this._c).fin.map(value=>({value,label:window.applianceEditorLabel('finish_'+value,this._hass)}))}}}]:[]),
        ...(waveInput(this._c)?[1,2,3,4].flatMap(i=>[ent('entity_input_'+i,'binary_sensor'),ent('entity_event_'+i,'event')]):[]),
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(waveInput(this._c)?[]:(window.applianceControlFields || [])), // extra_controls (#1027)
        ent('entity', waveRelay(this._c)?['switch']:wavePlug(this._c)?['switch','light','input_boolean']:module ? (this._c.model.startsWith('shelly_')&&!this._c.model.startsWith('shelly_power_strip_') ? ['switch', 'light'] : ['switch']) : ['switch', 'input_boolean', 'light', 'fan', 'climate', 'binary_sensor']),
        ...(RINGS[this._c.model] ? [...(RINGS[this._c.model].two ? RK.fields('2') : []), { name: 'entity_battery', selector: { entity: { domain: ['sensor', 'binary_sensor'] } } }, ...RK.fields('tamper info')] : []),
        ent('entity_power', 'sensor'),
        ent('entity_schedule', ['schedule', 'switch', 'input_boolean', 'binary_sensor']),
        ent('entity_next', 'sensor'),
        ...(module ? [] : [num('off_threshold', 0, 50, 0.1, 'W')]),
        window.applianceLanguageField(T),
        ...(waveInput(this._c)?[]:window.applianceActionFields),
        { type: 'grid', name: '', schema: [bool('compact', false), bool('show_status'), bool('show_buttons'), bool('show_led'), ...TILES.map(([, , o]) => bool(o)), bool('animations')] },
      ];
      if(Object.hasOwn(SHELLY_INPUTS,this._c.model)){
        this._form.data={...this._c,view:this._c.view==='side'?'side':'front'};
        this._form.schema=[...this._form.schema.filter(f=>['name','model','labels','illustration_size','transparent'].includes(f.name)),
          {name:'view',selector:{select:{mode:'dropdown',options:['front','side'].map(value=>({value,label:locale['v_'+value]}))}}},
          ent('entity',Object.hasOwn(SHELLY_REMOTE_INPUTS,this._c.model)&&this._c.model!=='shelly_i3_gen1'?['event']:['event','binary_sensor']),bool('compact',false),bool('show_status'),bool('animations'),window.applianceLanguageField(T)];
      }
      if(waveInput(this._c)){
        this._form.schema=[...this._form.schema.filter(f=>['name','model','labels','illustration_size','transparent'].includes(f.name)||/^entity_(input|event)_[1-4]$/.test(f.name)),bool('compact',false),bool('show_status'),bool('animations'),window.applianceLanguageField(T)];
      }
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => s.name === 'view' ? locale.view : window.applianceEditorLabel(RK.label(s.name, 1), this._hass);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceSimpleSwitchCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Interrupteur mural à bascule pour tout appareil sans détail : marche / arrêt, temps depuis le dernier changement, programmation, puissance.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/simple-switch.md',
  });
})();
