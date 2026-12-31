/* Carte « Chaudière fioul » — custom:appliance-oil-furnace-card
 * Chaudière / chauffage au fioul (mazout) en volume : caisson avec hublot de flamme, brûleur à moteur et ventilateur sur le côté,
 * conduit de fumée, cuve à fioul avec niveau. États : arrêt, veille, allumage, chauffe, post-ventilation, défaut (verrouillage).
 * Tout est facultatif : une prise / un compteur de puissance suffit. Niveau de cuve en % ou en litres (avec tank_capacity).
 */
(() => {
  const TAG = 'appliance-oil-furnace-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Oil furnace","off":"Off","standby":"Standby","ignition":"Igniting","heating":"Heating","cooldown":"Post-purge","alarm":"Fault","power":"Electric","energy":"Elec. energy","oil":"Oil tank","used":"Oil used","cost":"Cost","temp":"Boiler","room":"Room","flue":"Flue","pressure":"Pressure","hours":"Burner hours","starts":"Burner starts","lowoil":"Low heating oil","hotflue":"Flue too hot","lowpressure":"Low water pressure","lockout":"Burner lockout: press the reset button"},"cs":{"name":"Olejový kotel","off":"Vypnuto","standby":"Pohotovost","ignition":"Zapaluje","heating":"Topí","cooldown":"Dobíhání","alarm":"Porucha","power":"Elektřina","energy":"El. energie","oil":"Olejová nádrž","used":"Spotřebovaný olej","cost":"Cena","temp":"Kotel","room":"Místnost","flue":"Spaliny","pressure":"Tlak","hours":"Hodiny hořáku","starts":"Starty hořáku","lowoil":"Málo topného oleje","hotflue":"Příliš horké spaliny","lowpressure":"Nízký tlak vody","lockout":"Blokace hořáku: stiskněte tlačítko reset"},"da":{"name":"Oliefyr","off":"Slukket","standby":"Standby","ignition":"Tænder","heating":"Opvarmer","cooldown":"Efterventilation","alarm":"Fejl","power":"Elektrisk","energy":"El-energi","oil":"Olietank","used":"Olieforbrug","cost":"Pris","temp":"Kedel","room":"Rum","flue":"Røggas","pressure":"Tryk","hours":"Brændertimer","starts":"Brænderstarter","lowoil":"Lav fyringsolie","hotflue":"Røggassen er for varm","lowpressure":"Lavt vandtryk","lockout":"Brænderen er låst: tryk på nulstillingsknappen"},"de":{"name":"Ölheizung","off":"Aus","standby":"Bereit","ignition":"Zündung","heating":"Heizt","cooldown":"Nachlüftung","alarm":"Störung","power":"Strom","energy":"Strom-Energie","oil":"Öltank","used":"Ölverbrauch","cost":"Kosten","temp":"Kessel","room":"Raum","flue":"Abgas","pressure":"Druck","hours":"Brennerstunden","starts":"Brennerstarts","lowoil":"Heizöl niedrig","hotflue":"Abgas zu heiß","lowpressure":"Wasserdruck niedrig","lockout":"Brennerstörung: Entstörtaste drücken"},"es":{"name":"Caldera de gasóleo","off":"Apagado","standby":"En espera","ignition":"Encendido","heating":"Calentando","cooldown":"Postventilación","alarm":"Fallo","power":"Eléctrico","energy":"Energía elec.","oil":"Depósito","used":"Gasóleo usado","cost":"Coste","temp":"Caldera","room":"Habitación","flue":"Humos","pressure":"Presión","hours":"Horas quemador","starts":"Arranques","lowoil":"Gasóleo bajo","hotflue":"Humos demasiado calientes","lowpressure":"Presión de agua baja","lockout":"Quemador bloqueado: pulsa el botón de rearme"},"fr":{"name":"Chaudière fioul","off":"Arrêt","standby":"Veille","ignition":"Allumage","heating":"Chauffe","cooldown":"Post-ventilation","alarm":"Défaut","power":"Électrique","energy":"Énergie élec.","oil":"Cuve fioul","used":"Fioul utilisé","cost":"Coût","temp":"Chaudière","room":"Pièce","flue":"Fumées","pressure":"Pression","hours":"Heures brûleur","starts":"Démarrages","lowoil":"Fioul bas","hotflue":"Fumées trop chaudes","lowpressure":"Pression d'eau basse","lockout":"Brûleur en sécurité : appuie sur le bouton de réarmement"},"hu":{"name":"Olajkazán","off":"Ki","standby":"Készenlét","ignition":"Gyújtás","heating":"Fűtés","cooldown":"Utánszellőztetés","alarm":"Hiba","power":"Elektromos","energy":"Elektromos energia","oil":"Olajtartály","used":"Felhasznált olaj","cost":"Költség","temp":"Kazán","room":"Szoba","flue":"Füstgáz","pressure":"Nyomás","hours":"Égő üzemórái","starts":"Égő indításai","lowoil":"Kevés fűtőolaj","hotflue":"Túl meleg a füstgáz","lowpressure":"Alacsony víznyomás","lockout":"Égő zárolva: nyomd meg a visszaállító gombot"},"it":{"name":"Caldaia a gasolio","off":"Spenta","standby":"Standby","ignition":"Accensione","heating":"Riscaldamento","cooldown":"Post-ventilazione","alarm":"Guasto","power":"Elettrica","energy":"Energia el.","oil":"Serbatoio gasolio","used":"Gasolio usato","cost":"Costo","temp":"Caldaia","room":"Ambiente","flue":"Fumi","pressure":"Pressione","hours":"Ore bruciatore","starts":"Avviamenti bruciatore","lowoil":"Gasolio in esaurimento","hotflue":"Fumi troppo caldi","lowpressure":"Pressione dell'acqua bassa","lockout":"Blocco del bruciatore: premi il pulsante di reset"},"nb":{"name":"Oljekjel","off":"Av","standby":"Hvile","ignition":"Tenner","heating":"Varmer opp","cooldown":"Etterventilering","alarm":"Feil","power":"Elektrisk","energy":"Elektr. energi","oil":"Oljetank","used":"Olje brukt","cost":"Kostnad","temp":"Kjel","room":"Rom","flue":"Røykgass","pressure":"Trykk","hours":"Brennertimer","starts":"Brennerstarter","lowoil":"Lite fyringsolje","hotflue":"Røykgassen er for varm","lowpressure":"Lavt vanntrykk","lockout":"Brennersperre: trykk på tilbakestillingsknappen"},"nl":{"name":"Oliestookketel","off":"Uit","standby":"Stand-by","ignition":"Ontsteking","heating":"Verwarmt","cooldown":"Naspoeling","alarm":"Storing","power":"Elektrisch","energy":"Elektr. energie","oil":"Olietank","used":"Olieverbruik","cost":"Kosten","temp":"Ketel","room":"Kamer","flue":"Rookgas","pressure":"Druk","hours":"Branderuren","starts":"Brandercycli","lowoil":"Weinig stookolie","hotflue":"Rookgas te heet","lowpressure":"Lage waterdruk","lockout":"Brandervergrendeling: druk op de resetknop"},"pl":{"name":"Kocioł olejowy","off":"Wyłączony","standby":"Czuwanie","ignition":"Zapłon","heating":"Grzanie","cooldown":"Przedmuch końcowy","alarm":"Usterka","power":"Elektryczna","energy":"Energia el.","oil":"Zbiornik oleju","used":"Zużyty olej","cost":"Koszt","temp":"Kocioł","room":"Pokój","flue":"Spaliny","pressure":"Ciśnienie","hours":"Godziny palnika","starts":"Starty palnika","lowoil":"Mało oleju opałowego","hotflue":"Spaliny zbyt gorące","lowpressure":"Niskie ciśnienie wody","lockout":"Blokada palnika: naciśnij przycisk reset"},"pt-BR":{"name":"Caldeira a óleo","off":"Desligado","standby":"Em espera","ignition":"Ignição","heating":"Aquecendo","cooldown":"Pós-ventilação","alarm":"Falha","power":"Elétrico","energy":"Energia elét.","oil":"Tanque","used":"Óleo usado","cost":"Custo","temp":"Caldeira","room":"Ambiente","flue":"Fumaça","pressure":"Pressão","hours":"Horas do queimador","starts":"Partidas","lowoil":"Óleo baixo","hotflue":"Fumaça muito quente","lowpressure":"Pressão da água baixa","lockout":"Queimador travado: aperte o botão de rearme"},"pt-PT":{"name":"Caldeira a gasóleo","off":"Desligado","standby":"Em espera","ignition":"Ignição","heating":"A aquecer","cooldown":"Pós-ventilação","alarm":"Avaria","power":"Elétrico","energy":"Energia elét.","oil":"Depósito","used":"Gasóleo usado","cost":"Custo","temp":"Caldeira","room":"Divisão","flue":"Fumos","pressure":"Pressão","hours":"Horas do queimador","starts":"Arranques","lowoil":"Gasóleo baixo","hotflue":"Fumos demasiado quentes","lowpressure":"Pressão da água baixa","lockout":"Queimador bloqueado: prima o botão de rearme"},"ro":{"name":"Centrală pe păcură","off":"Oprit","standby":"Repaus","ignition":"Aprindere","heating":"Încălzire","cooldown":"Postventilare","alarm":"Defect","power":"Electric","energy":"Energie el.","oil":"Rezervor de păcură","used":"Păcură consumată","cost":"Cost","temp":"Cazan","room":"Cameră","flue":"Gaze arse","pressure":"Presiune","hours":"Ore arzător","starts":"Porniri arzător","lowoil":"Păcură puțină","hotflue":"Gaze arse prea fierbinți","lowpressure":"Presiune scăzută a apei","lockout":"Arzător blocat: apasă butonul de resetare"},"ru":{"name":"Жидкотопливный котёл","off":"Выкл","standby":"Ожидание","ignition":"Розжиг","heating":"Нагрев","cooldown":"Продувка","alarm":"Неисправность","power":"Электричество","energy":"Эл. энергия","oil":"Топливный бак","used":"Расход топлива","cost":"Стоимость","temp":"Котёл","room":"Комната","flue":"Дымоход","pressure":"Давление","hours":"Часы горелки","starts":"Запуски горелки","lowoil":"Мало топлива","hotflue":"Дымоход слишком горячий","lowpressure":"Низкое давление воды","lockout":"Блокировка горелки: нажмите кнопку сброса"},"sr":{"name":"Котао на лож-уље","off":"Искључено","standby":"Приправност","ignition":"Паљење","heating":"Грејање","cooldown":"Завршно продувавање","alarm":"Квар","power":"Ел. снага","energy":"Ел. енергија","oil":"Резервоар за лож-уље","used":"Потрошено лож-уље","cost":"Трошак","temp":"Котао","room":"Просторија","flue":"Димњак","pressure":"Притисак","hours":"Сати рада горионика","starts":"Покретања горионика","lowoil":"Мало лож-уља","hotflue":"Димњак преврућ","lowpressure":"Низак притисак воде","lockout":"Блокада горионика: притисните дугме за ресетовање"},"sr-Latn":{"name":"Kotao na lož-ulje","off":"Isključeno","standby":"Pripravnost","ignition":"Paljenje","heating":"Grejanje","cooldown":"Završno produvavanje","alarm":"Kvar","power":"El. snaga","energy":"El. energija","oil":"Rezervoar za lož-ulje","used":"Potrošeno lož-ulje","cost":"Trošak","temp":"Kotao","room":"Prostorija","flue":"Dimnjak","pressure":"Pritisak","hours":"Sati rada gorionika","starts":"Pokretanja gorionika","lowoil":"Malo lož-ulja","hotflue":"Dimnjak prevruć","lowpressure":"Nizak pritisak vode","lockout":"Blokada gorionika: pritisnite dugme za resetovanje"},"sv":{"name":"Oljepanna","off":"Av","standby":"Viloläge","ignition":"Tänder","heating":"Värmer","cooldown":"Efterblåsning","alarm":"Fel","power":"Elektrisk","energy":"El-energi","oil":"Oljetank","used":"Förbrukad olja","cost":"Kostnad","temp":"Panna","room":"Rum","flue":"Rökgas","pressure":"Tryck","hours":"Brännartimmar","starts":"Brännarstarter","lowoil":"Lite eldningsolja","hotflue":"För varm rökgas","lowpressure":"Lågt vattentryck","lockout":"Brännaren spärrad: tryck på återställningsknappen"},"tr":{"name":"Fuel-oil kazanı","off":"Kapalı","standby":"Beklemede","ignition":"Ateşleniyor","heating":"Isıtıyor","cooldown":"Son süpürme","alarm":"Arıza","power":"Elektrik","energy":"Elek. enerjisi","oil":"Yakıt tankı","used":"Kullanılan yakıt","cost":"Maliyet","temp":"Kazan","room":"Oda","flue":"Baca","pressure":"Basınç","hours":"Brülör saati","starts":"Brülör başlatma","lowoil":"Yakıt az","hotflue":"Baca çok sıcak","lowpressure":"Düşük su basıncı","lockout":"Brülör kilitlendi: sıfırlama düğmesine basın"},"uk":{"name":"Дизельний котел","off":"Вимк","standby":"Очікування","ignition":"Розпалювання","heating":"Нагрівання","cooldown":"Продування","alarm":"Несправність","power":"Електрика","energy":"Ел. енергія","oil":"Паливний бак","used":"Витрата пального","cost":"Вартість","temp":"Котел","room":"Кімната","flue":"Димохід","pressure":"Тиск","hours":"Години пальника","starts":"Запуски пальника","lowoil":"Мало пального","hotflue":"Димохід занадто гарячий","lowpressure":"Низький тиск води","lockout":"Блокування пальника: натисніть кнопку скидання"}};
  const GAL = 3.78541; // litres dans un gallon US
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); // texte → HTML sûr

  const CSS = `

:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--of-heat:var(--appliance-heat-color,#ff8a3d);--of-cold:var(--appliance-cold-color,#2b9af9);
  --of-alert:var(--appliance-alert-color,#db4437);--of-ok:var(--appliance-ok-color,#43a047);--mod:1}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.heating .badge,.ignition .badge{background:color-mix(in srgb,var(--of-heat) 22%,transparent);color:var(--of-heat)}
.cooldown .badge{background:color-mix(in srgb,var(--of-cold) 22%,transparent);color:var(--of-cold)}
.alarm .badge{background:color-mix(in srgb,var(--of-alert) 22%,transparent);color:var(--of-alert)}
.alert{display:none;margin-top:4px;font-size:11px;color:var(--of-alert);font-weight:500;text-align:center}
.alert.on{display:block}
svg{display:block;width:100%;max-width:calc(190px * var(--illus-scale,1));height:var(--appliance-illustration-height,auto);margin:2px auto 0;overflow:visible}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(76px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}
.tile.bad .v{color:var(--of-alert)}

/* ---- illustration ---- */
.flames{opacity:0;transform-box:fill-box;transform-origin:50% 100%;transform:scaleY(.1);transition:opacity .5s,transform .5s}
.ignition .flames{opacity:.9;transform:scaleY(.38)}
.heating .flames{opacity:1;transform:scaleY(calc(.6 + .4*var(--mod)))}
.fl{transform-box:fill-box;transform-origin:50% 100%}
.ignition .fl,.heating .fl{animation:offlick .5s ease-in-out infinite alternate}
.ignition .fl.f2,.heating .fl.f2{animation-duration:.36s;animation-delay:-.12s}
.ignition .fl.f3,.heating .fl.f3{animation-duration:.27s;animation-delay:-.2s}
@keyframes offlick{0%{transform:scale(1,1)}100%{transform:scale(.9,.86) translate(1px,0)}}
.glow{opacity:0;transition:opacity .6s}
.ignition .glow{opacity:.3}
.heating .glow{opacity:calc(.4 + .45*var(--mod));animation:ofpulse 1.6s ease-in-out infinite alternate}
@keyframes ofpulse{to{opacity:calc(.25 + .3*var(--mod))}}
.embers{opacity:0}
.cooldown .embers{animation:ofember 4s ease-in-out infinite alternate}
@keyframes ofember{0%{opacity:.7}100%{opacity:.15}}
.puff{opacity:0;transform-box:fill-box;transform-origin:center}
.heating .puff,.ignition .puff,.cooldown .puff{animation:ofrise 3.4s ease-out infinite}
.puff:nth-child(2){animation-delay:-1.1s!important}.puff:nth-child(3){animation-delay:-2.2s!important}
.cooldown .puff{fill:#f4f7fa}
@keyframes ofrise{0%{opacity:0;transform:translate(0,8px) scale(.5)}20%{opacity:.6}100%{opacity:0;transform:translate(9px,-34px) scale(1.9)}}
.blades{transform-box:fill-box;transform-origin:50% 50%}
.ignition .blades{animation:ofspin .7s linear infinite}
.heating .blades{animation:ofspin .45s linear infinite}
.cooldown .blades{animation:ofspin .22s linear infinite}
@keyframes ofspin{to{transform:rotate(360deg)}}
.purge{fill:none;stroke:#bfe3ff;stroke-width:1.6;stroke-linecap:round;stroke-dasharray:6 9;opacity:0}
.cooldown .purge{opacity:.85;animation:ofpurge .6s linear infinite}
@keyframes ofpurge{to{stroke-dashoffset:-15}}
.spark{opacity:0}.ignition .spark{animation:ofspark .25s steps(2) infinite}
@keyframes ofspark{50%{opacity:1}}
.led{fill:#6b7480}
.heating .led{fill:#ff8a3d}.ignition .led{fill:#ffd24a;animation:ofblink .7s steps(2) infinite}.cooldown .led{fill:#3fa3ff;animation:ofblink 1.2s steps(2) infinite}
.standby .led{fill:#43a047}.alarm .led{fill:#db4437;animation:ofblink .8s steps(2) infinite}
.rst{fill:#8a2a22}.alarm .rst{fill:#ff3d2e;animation:ofblink .8s steps(2) infinite}
@keyframes ofblink{50%{opacity:.15}}
.dsp{fill:#7fe3ff;font:700 11px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif);text-anchor:middle}
.alarm .dsp{fill:#ffb74d}.off .dsp{fill:#3b4a5c}.ignition .dsp{fill:#ffd24a}
.oilfill{fill:url(#ofoil)}
.low .oilfill{fill:var(--of-alert)}
.off .cab{filter:brightness(.97)}
.noanim *{animation:none!important}
.noanim .fl{transform:none}
`;

  const SVG = (label) => `
<svg viewBox="0 0 240 200" role="img" aria-label="${esc(label)}">
 <defs>
  <linearGradient id="ofsteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8c96a1"/><stop offset=".3" stop-color="#eef2f6"/><stop offset=".55" stop-color="#b4bdc7"/><stop offset="1" stop-color="#707a86"/></linearGradient>
  <linearGradient id="ofcab" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfd6de"/><stop offset=".25" stop-color="#f1f4f7"/><stop offset=".7" stop-color="#e2e7ec"/><stop offset="1" stop-color="#b9c1ca"/></linearGradient>
  <linearGradient id="ofpanel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b4854"/><stop offset="1" stop-color="#252d35"/></linearGradient>
  <linearGradient id="ofburn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b5560"/><stop offset=".5" stop-color="#2f3740"/><stop offset="1" stop-color="#1c2228"/></linearGradient>
  <linearGradient id="ofo" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff5a1f"/><stop offset=".6" stop-color="#ff9a3c"/><stop offset="1" stop-color="#ffc766"/></linearGradient>
  <linearGradient id="ofm" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff9d28"/><stop offset=".7" stop-color="#ffd24a"/><stop offset="1" stop-color="#fff0a0"/></linearGradient>
  <linearGradient id="ofi" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff2b5"/><stop offset="1" stop-color="#ffffff"/></linearGradient>
  <radialGradient id="ofgl" cx=".5" cy="1" r=".95"><stop offset="0" stop-color="#ffb04a" stop-opacity=".9"/><stop offset=".55" stop-color="#ff6a1f" stop-opacity=".3"/><stop offset="1" stop-color="#ff6a1f" stop-opacity="0"/></radialGradient>
  <radialGradient id="ofem" cx=".5" cy="1" r=".8"><stop offset="0" stop-color="#ff4a1a" stop-opacity=".85"/><stop offset="1" stop-color="#ff4a1a" stop-opacity="0"/></radialGradient>
  <linearGradient id="ofoil" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9930e"/><stop offset=".5" stop-color="#f6bd3c"/><stop offset="1" stop-color="#bf820a"/></linearGradient>
  <clipPath id="ofportc"><circle cx="116" cy="128" r="15"/></clipPath>
  <clipPath id="oftankc"><rect x="182" y="100" width="48" height="78" rx="9"/></clipPath>
 </defs>
 <ellipse cx="120" cy="188" rx="112" ry="7" fill="#000" opacity=".16"/>
 <!-- tuyau d'alimentation cuve → brûleur (passe derrière le caisson) -->
 <path d="M182 172 H46 V150" fill="none" stroke="#3a424b" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
 <path d="M182 172 H46 V150" fill="none" stroke="#8a949f" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" opacity=".6"/>
 <!-- conduit de fumée -->
 <rect x="138" y="12" width="18" height="46" fill="url(#ofsteel)"/>
 <rect x="135" y="34" width="24" height="5" rx="2" fill="url(#ofsteel)" stroke="#8a949f" stroke-width=".6"/>
 <ellipse cx="147" cy="12" rx="9" ry="3" fill="#2a3138"/>
 <g fill="#e8eef4"><circle class="puff" cx="147" cy="9" r="5"/><circle class="puff" cx="145" cy="9" r="4"/><circle class="puff" cx="150" cy="9" r="4.5"/></g>
 <!-- caisson de la chaudière -->
 <g class="cab">
  <rect x="62" y="50" width="108" height="132" rx="6" fill="url(#ofcab)" stroke="#a7b0ba" stroke-width="1.2"/>
  <rect x="62" y="50" width="108" height="34" rx="6" fill="url(#ofpanel)"/><rect x="62" y="74" width="108" height="10" fill="url(#ofpanel)"/>
  <rect x="62" y="84" width="108" height="3" fill="#000" opacity=".15"/>
  <path d="M66 54 H166" stroke="#fff" stroke-opacity=".18" stroke-width="1"/>
  <!-- bandeau : écran, voyant, bouton -->
  <rect x="72" y="58" width="42" height="15" rx="3" fill="#0e1b2c" stroke="#27394f"/>
  <text class="dsp" x="93" y="69" id="ofdsp">--</text>
  <circle class="led" cx="126" cy="65.5" r="3.2"/>
  <circle cx="148" cy="65.5" r="6" fill="#8a949f" stroke="#c4ccd5"/><line x1="148" y1="65.5" x2="151.5" y2="61.5" stroke="#1d2329" stroke-width="1.6" stroke-linecap="round"/>
  <!-- grille basse -->
  <g stroke="#a7b0ba" stroke-width="2" stroke-linecap="round"><path d="M76 166 H156 M76 172 H156"/></g>
 </g>
 <!-- hublot de flamme -->
 <circle cx="116" cy="128" r="19" fill="#6b7580" stroke="#4a535d" stroke-width="2"/>
 <circle cx="116" cy="128" r="15" fill="#0f1217"/>
 <g clip-path="url(#ofportc)">
  <rect class="glow" x="100" y="112" width="32" height="32" fill="url(#ofgl)"/>
  <rect class="embers" x="100" y="112" width="32" height="32" fill="url(#ofem)"/>
  <g class="flames" id="offlames">
   <path class="fl f1" d="M116 144 C98 144 100 130 108 124 C107 131 111 129 116 112 C121 129 125 131 124 124 C132 130 134 144 116 144Z" fill="url(#ofo)"/>
   <path class="fl f2" d="M116 143 C105 143 106 134 111 130 C110 135 113 134 116 121 C119 134 122 135 121 130 C126 134 127 143 116 143Z" fill="url(#ofm)"/>
   <path class="fl f3" d="M116 141 C110 141 111 136 114 134 C114 137 115 136 116 129 C117 136 118 137 118 134 C121 136 122 141 116 141Z" fill="url(#ofi)"/>
  </g>
  <path d="M102 116 L116 116 L102 130Z" fill="#fff" opacity=".08"/>
 </g>
 <circle cx="116" cy="128" r="15" fill="none" stroke="#2a3138" stroke-width="1"/>
 <!-- brûleur : collerette, corps, moteur et ventilateur -->
 <rect x="62" y="122" width="14" height="22" rx="3" fill="#59636e" stroke="#3a424b"/>
 <rect x="26" y="108" width="40" height="44" rx="8" fill="url(#ofburn)" stroke="#12161a" stroke-width="1.2"/>
 <rect x="8" y="114" width="22" height="32" rx="7" fill="url(#ofburn)" stroke="#12161a" stroke-width="1.2"/>
 <circle cx="19" cy="130" r="8.5" fill="#12161a" stroke="#6c7682"/>
 <g class="blades"><path d="M19 130 L19 123.5 Q23 125 21.5 129Z M19 130 L25.5 130 Q24 134 20.5 132Z M19 130 L19 136.5 Q15 135 16.5 131Z M19 130 L12.5 130 Q14 126 17.5 128Z" fill="#9aa4b0"/></g>
 <circle cx="19" cy="130" r="1.6" fill="#2a3138"/>
 <circle class="rst" cx="46" cy="115" r="4.2" stroke="#12161a" stroke-width=".8"/>
 <rect x="38" y="138" width="16" height="5" rx="2" fill="#12161a" opacity=".7"/>
 <path class="spark" d="M70 128 l-4 4 h4 l-4 4" fill="none" stroke="#ffe27a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
 <g><path class="purge" d="M30 106 q-6 -3 -10 4"/><path class="purge" d="M38 104 q-6 -5 -12 2" style="animation-delay:-.2s"/></g>
 <!-- cuve à fioul -->
 <rect x="182" y="100" width="48" height="78" rx="9" fill="#e6eaee" stroke="#9aa4b0" stroke-width="1.6"/>
 <g clip-path="url(#oftankc)"><rect class="oilfill" id="ofoilr" x="182" y="139" width="48" height="39"/></g>
 <rect x="182" y="100" width="48" height="78" rx="9" fill="#fff" opacity=".12"/>
 <path d="M188 106 v66" stroke="#fff" stroke-width="2" opacity=".35"/>
 <g stroke="#6b7480" stroke-width="1" opacity=".7"><path d="M222 116 h6 M222 128 h4 M222 139 h6 M222 151 h4 M222 162 h6"/></g>
 <rect x="198" y="94" width="16" height="7" rx="2" fill="#4a535d"/><rect x="202" y="90" width="8" height="5" rx="1.5" fill="#2a3138"/>
 <rect x="178" y="166" width="8" height="12" rx="2" fill="#59636e"/>
</svg>`;

  const TILES = [
    ['power', 'mdi:flash', 'show_power'],
    ['energy', 'mdi:lightning-bolt-circle', 'show_energy'],
    ['oil', 'mdi:barrel', 'show_oil'],
    ['used', 'mdi:water', 'show_oil_used'],
    ['cost', 'mdi:cash', 'show_cost'],
    ['temp', 'mdi:thermometer', 'show_temps'],
    ['room', 'mdi:home-thermometer', 'show_room'],
    ['flue', 'mdi:chimney', 'show_temps'],
    ['pressure', 'mdi:gauge', 'show_pressure'],
    ['hours', 'mdi:timer-outline', 'show_hours'],
    ['starts', 'mdi:counter', 'show_starts'],
  ];
  const ENT = { power: 'entity_power', energy: 'entity_energy', oil: 'entity_oil_level', used: 'entity_oil_used', cost: 'entity_cost', temp: 'entity_temp', room: 'entity_room_temp',
    flue: 'entity_flue_temp', pressure: 'entity_pressure', hours: 'entity_burner_hours', starts: 'entity_burner_starts' };

  class ApplianceOilFurnaceCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'power energy cost', entity_status: 'climate', entity_flame: 'binary_sensor:burner|flame|flame_state|is_burning',
        entity_temp: 'sensor:boiler_temperature|supply_temperature|central_heating_temperature_n!target|max|min|set', entity_room_temp: 'sensor:room_temperature',
        entity_flue_temp: 'sensor:exhaust_temperature', entity_pressure: 'sensor@pressure;sensor:water_pressure', entity_modulation: 'sensor:modulation_level|relative_mod_level!max',
        entity_burner_hours: 'sensor:total_burner_hours|burner_hours', entity_burner_starts: 'sensor:total_burner_starts|burner_starts',
      };
    }
    // config exposée sous le nom standard : card-mod (findConfig) lit node.config / node._config
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {});
      const f = (re, dom) => ids.find((i) => (!dom || i.startsWith(dom + '.')) && re.test(i)) || '';
      return {
        entity_status: f(/fioul|mazout|oil|heizöl|heizoel|gasoleo|gasóleo|chaudiere|boiler|furnace/i, 'climate') || f(/(fioul|mazout|oil|heiz).*(status|etat|state)/i, 'sensor'),
        entity_power: f(/(fioul|mazout|oil|burner|brul|heiz).*(power|puissance)/i, 'sensor'),
        entity_oil_level: f(/(fioul|mazout|oil|heiz|tank|cuve).*(level|niveau|fill)/i, 'sensor'),
      };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { ...Object.fromEntries(TILES.map(([, , o]) => [o, true])), show_status: true, threshold: 15, ignition_threshold: 60, off_threshold: 0.5, oil_alert: 15, pressure_low: 0.8, ...c };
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
    _unit(id, d) { const s = this._st(id); return (s && s.attributes && s.attributes.unit_of_measurement) || d; }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    // unité d'affichage des volumes : volume_unit (L / gal), sinon celle de Home Assistant (système impérial US → gallons)
    _gal() { const c = this._c, us = this._hass && this._hass.config && this._hass.config.unit_system; return c.volume_unit ? c.volume_unit === 'gal' : !!us && /^gal/i.test(String(us.volume || '')); }
    // litres → unité d'affichage ; une valeur d'entité en L / gal / m³ → litres
    _vol(L) { return this._gal() ? L / GAL : L; }
    _toL(v, u) { return /^gal/i.test(u) ? v * GAL : /^m[³3]$/i.test(u) ? v * 1000 : v; }
    // niveau de cuve : % direct, ou litres / gallons / m³ ramenés à tank_capacity (dans l'unité d'affichage) ; renvoie { pct, liters } (en litres)
    _oil() {
      const c = this._c, id = c.entity_oil_level, v = this._num(id), cap = Number(c.tank_capacity) > 0 ? Number(c.tank_capacity) * (this._gal() ? GAL : 1) : NaN;
      if (isNaN(v)) return { pct: NaN, liters: NaN };
      const u = String(this._unit(id, '%')).trim();
      if (/^(l|liters?|litres?|gal|gallons?)$/i.test(u) || /^m[³3]$/i.test(u)) {
        const L = this._toL(v, u);
        return { pct: isNaN(cap) ? NaN : Math.max(0, Math.min(100, (L / cap) * 100)), liters: L };
      }
      const pct = Math.max(0, Math.min(100, v));
      return { pct, liters: isNaN(cap) ? NaN : (cap * pct) / 100 };
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const c = this._c;
      root.innerHTML = `<style>${CSS}</style><ha-card><div class="wrap">
        <div class="head"><div class="title" id="oftitle">${esc(c.name || this._t('name'))}</div><div class="badge" id="ofbadge"></div></div>
        ${SVG(c.name || this._t('name'))}
        <div class="alert" id="ofalert"></div>
        <div class="tiles" id="oftiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${esc(k)}"><div class="l"><ha-icon icon="${esc(ic)}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </div></ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => { const c = this._c; window.applianceMore(this, c.entity_temp || c.entity_power || c.entity_oil_level); });
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    _compute() {
      const c = this._c;
      const pw = this._watts(c.entity_power);
      const stObj = this._st(c.entity_status);
      let txt = '';
      if (stObj) {
        const a = stObj.attributes || {};
        // climate : hvac_action décrit l'état réel, l'état « heat » n'est que le mode demandé
        txt = a.hvac_action ? String(a.hvac_action).toLowerCase() + (/^off$/i.test(String(stObj.state)) ? ' off' : '') : String(stObj.state).toLowerCase();
      }
      const flameEnt = this._st(c.entity_flame);
      const flame = flameEnt ? flameEnt.state === 'on' : null;
      let st;
      if (/alarm|alarme|error|erreur|fault|défaut|defaut|lock|verrou|lockout|st[öo]rung/.test(txt)) st = 'alarm';
      else if (/cool|purge|refroid|extingu|shut|arr[eê]t en cours|stopping|post.?run|nachlauf/.test(txt)) st = 'cooldown';
      else if (/unavailable|unknown|^off| off$|arr[eê]t|eteint|éteint|aus$/.test(txt) && flame !== true) st = 'off';
      else if (/ignit|allum|start|glow|pr[eé]chauff|prehe|zünd|zund/.test(txt)) st = 'ignition';
      else if (/heat|chauff|burn|brûl|brul|running|^on|heiz/.test(txt) || flame === true) st = 'heating';
      else if (txt) st = 'standby';
      else if (flame === false) st = 'standby';
      else if (!isNaN(pw)) st = pw > c.ignition_threshold ? 'ignition' : (pw > c.threshold ? 'heating' : (pw > c.off_threshold ? 'standby' : 'off'));
      else st = 'standby';
      if (flame === false && st === 'heating' && /standby|idle|veille/.test(txt)) st = 'standby';
      return { st, pw };
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, card = this._card, r = this._root;
      const { st, pw } = this._compute();
      // températures dans l'unité d'affichage (°C / °F) ; flue_temp_max par défaut : 300 °C
      const tc = window.applianceTemp(this._hass, c), tv = (id) => tc.conv(this._num(id), this._st(id));
      const temp = tv(c.entity_temp), room = tv(c.entity_room_temp), flue = tv(c.entity_flue_temp), flueMax = c.flue_temp_max ?? tc.c(300);
      const oil = this._oil(), low = !isNaN(oil.pct) && oil.pct < Number(c.oil_alert);
      const bar = this._num(c.entity_pressure), lowP = !isNaN(bar) && bar < Number(c.pressure_low) && /^bar$/i.test(String(this._unit(c.entity_pressure, 'bar')).trim());
      let mod = this._num(c.entity_modulation); mod = isNaN(mod) ? 1 : Math.max(0, Math.min(100, mod)) / 100;
      card.className = `${st} ${low ? 'low' : ''} ${c.animations === false ? 'noanim' : ''}`;
      card.style.setProperty('--mod', mod);

      r.getElementById('oftitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('ofbadge'); badge.textContent = this._t(st); badge.style.display = c.show_status === false ? 'none' : '';
      const dsp = st === 'off' ? 'OFF' : st === 'alarm' ? 'Err' : st === 'ignition' ? 'IGN' : st === 'cooldown' ? 'PURG' : (!isNaN(temp) ? `${Math.round(temp)}°` : '--');
      r.getElementById('ofdsp').textContent = dsp;

      // cuve : 78 px de haut, de y=100 (pleine) à y=178 (vide)
      const lvl = isNaN(oil.pct) ? 0.5 : oil.pct / 100, h = Math.max(2, 78 * lvl);
      const fe = r.getElementById("ofoilr"); fe.setAttribute('y', (178 - h).toFixed(1)); fe.setAttribute('height', h.toFixed(1));

      // alertes
      let al = '';
      if (st === 'alarm') al = this._t('lockout');
      else if (low) al = `${this._t('lowoil')} (${this._fmt(oil.pct, 0)} %)`;
      else if (lowP) al = `${this._t('lowpressure')} (${this._fmt(bar, 1)} bar)`;
      else if (!isNaN(flue) && flue > flueMax) al = this._t('hotflue');
      const ae = r.getElementById('ofalert'); ae.textContent = al; ae.classList.toggle('on', !!al);

      // tuiles
      const energy = this._num(c.entity_energy), used = this._num(c.entity_oil_used);
      let cost = this._num(c.entity_cost), costU = this._unit(c.entity_cost, window.applianceCurrency(c, this._hass));
      if (isNaN(cost) && !isNaN(used) && (c.price_per_gallon || c.price_per_liter)) {
        const uL = this._toL(used, String(this._unit(c.entity_oil_used, 'L')).trim());
        cost = c.price_per_gallon ? (uL / GAL) * Number(c.price_per_gallon) : uL * Number(c.price_per_liter); costU = window.applianceCurrency(c, this._hass);
      }
      // niveau : pourcentage, et litres en plus quand on les connaît
      const vu = this._gal() ? 'gal' : 'L', vd = this._gal() ? 1 : 0;
      const oilV = !isNaN(oil.pct) ? this._fmt(oil.pct, 0) : this._fmt(this._vol(oil.liters), vd);
      const oilU = !isNaN(oil.pct) ? (!isNaN(oil.liters) ? `% · ${this._fmt(this._vol(oil.liters), vd)} ${vu}` : '%') : vu;
      // consommation : convertie dans l'unité d'affichage quand l'entité est dans l'autre (L ↔ gal)
      const uu = String(this._unit(c.entity_oil_used, 'L')).trim(), usedL = /^(l|liters?|litres?|gal|gallons?|m[³3])$/i.test(uu) ? this._toL(used, uu) : NaN;
      const usedV = isNaN(usedL) ? this._fmt(used, 1) : this._fmt(this._vol(usedL), 1), usedU = isNaN(usedL) ? uu : vu;
      const V = {
        power: [c.entity_power, isNaN(pw) ? '--' : (pw >= 1000 ? this._fmt(pw / 1000, 2) : this._fmt(pw, 0)), isNaN(pw) ? '' : (pw >= 1000 ? 'kW' : 'W')],
        energy: [c.entity_energy, this._fmt(energy, 2), this._unit(c.entity_energy, 'kWh')],
        oil: [c.entity_oil_level, oilV, oilU],
        used: [c.entity_oil_used, usedV, usedU],
        cost: [c.entity_cost || ((c.price_per_liter || c.price_per_gallon) && c.entity_oil_used), this._fmt(cost, 2), costU],
        temp: [c.entity_temp, this._fmt(temp, 1), tc.unit],
        room: [c.entity_room_temp, this._fmt(room, 1), tc.unit],
        flue: [c.entity_flue_temp, this._fmt(flue, 0), tc.unit],
        pressure: [c.entity_pressure, this._fmt(bar, 1), this._unit(c.entity_pressure, 'bar')],
        hours: [c.entity_burner_hours, this._fmt(this._num(c.entity_burner_hours), 0), this._unit(c.entity_burner_hours, 'h')],
        starts: [c.entity_burner_starts, this._fmt(this._num(c.entity_burner_starts), 0), ''],
      };
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`); const [ent, val, unit] = V[k];
        el.classList.toggle('hide', !ent || c[opt] === false);
        el.classList.toggle('bad', (k === 'oil' && low) || (k === 'flue' && !isNaN(flue) && flue > flueMax) || (k === 'pressure' && lowP));
        el.querySelector('.lbl').textContent = this._l(k);
        // valeur + unité en texte (l'unité vient de l'entité ou de la config)
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
        el.onclick = () => { const id = c[ENT[k]] || (k === 'cost' ? c.entity_oil_used : ''); if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); };
      });
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceOilFurnaceCard);

  /* ---- éditeur visuel ---- */
  class ApplianceOilFurnaceCardEditor extends HTMLElement {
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
        ent('entity_status'), ent('entity_flame', 'binary_sensor'), ent('entity_power', 'sensor'), ent('entity_energy', 'sensor'),
        ent('entity_oil_level', 'sensor'), num('tank_capacity', 0, 20000, 10), { name: 'volume_unit', selector: { select: { mode: 'dropdown', options: [{ value: 'L', label: 'L' }, { value: 'gal', label: 'gal' }] } } }, ent('entity_oil_used', 'sensor'), ent('entity_cost', 'sensor'),
        { name: 'price_per_liter', selector: { number: { min: 0, step: 0.0001, mode: 'box' } } },
        { name: 'price_per_gallon', selector: { number: { min: 0, step: 0.0001, mode: 'box' } } },
        ent('entity_temp', ['sensor', 'climate', 'water_heater']), ent('entity_room_temp', ['sensor', 'climate']), ent('entity_flue_temp', 'sensor'),
        ent('entity_pressure', 'sensor'), ent('entity_modulation', 'sensor'), ent('entity_burner_hours', 'sensor'), ent('entity_burner_starts', 'sensor'),
        { type: 'grid', name: '', schema: [num('threshold', 0, 2000, 1, 'W'), num('ignition_threshold', 0, 2000, 1, 'W'), num('off_threshold', 0, 500, 0.1, 'W'),
          num('oil_alert', 0, 100, 1, '%'), num('pressure_low', 0, 5, 0.1, 'bar'), num('flue_temp_max', 50, 600, 5)] },
        window.applianceTempField,
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), ...[...new Set(TILES.map(([, , o]) => o))].map(bool), bool('animations')] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => window.applianceEditorLabel(s.name, this._hass);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceOilFurnaceCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Chaudière fioul animée : flamme au hublot, brûleur à ventilateur, allumage, post-ventilation, cuve avec niveau, conso élec, pression.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/oil-furnace.md',
  });
})();
