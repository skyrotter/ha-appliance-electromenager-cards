/* Carte « Onduleur » — custom:appliance-ups-card
 * Prise murale → onduleur tour → box et NAS protégés. Le courant circule dans les câbles ;
 * sur batterie, le secteur s'éteint (éclair barré), l'écran passe à l'orange, l'onduleur bipe
 * et le courant part de la batterie. La batterie visible sur le flanc suit la charge (--bat),
 * la barre de LED suit la charge connectée (--load).
 * États : online, charging, on_battery, low_battery, offline, unavailable. Lit le statut de
 * l'intégration NUT (codes « OL », « OB », « LB », « CHRG », « RB », « OVER » ou texte « Online »,
 * « On Battery »…), un binary_sensor (on = secteur présent) ou, à défaut, la tension d'entrée.
 */
(() => {
  const TAG = 'appliance-ups-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"UPS","online":"On mains","charging":"Charging","on_battery":"On battery","low_battery":"Low battery","offline":"Off","unavailable":"Unavailable","charge":"Battery","runtime":"Runtime","load":"Load","power":"Power","input":"Input","output":"Output","energy":"Energy","battery_voltage":"Battery voltage","nominal_power":"Rated power","beeper":"Buzzer","overload":"Overload","replace_battery":"Replace the battery"},"cs":{"name":"UPS","online":"Ze sítě","charging":"Nabíjí se","on_battery":"Z baterie","low_battery":"Slabá baterie","offline":"Vypnuto","unavailable":"Nedostupné","charge":"Baterie","runtime":"Výdrž","load":"Zatížení","power":"Výkon","input":"Vstup","output":"Výstup","energy":"Energie","battery_voltage":"Napětí baterie","nominal_power":"Jmenovitý výkon","beeper":"Bzučák","overload":"Přetížení","replace_battery":"Vyměňte baterii"},"da":{"name":"UPS","online":"På elnettet","charging":"Oplader","on_battery":"På batteri","low_battery":"Lavt batteri","offline":"Slukket","unavailable":"Utilgængelig","charge":"Batteri","runtime":"Driftstid","load":"Belastning","power":"Effekt","input":"Indgang","output":"Udgang","energy":"Energi","battery_voltage":"Batterispænding","nominal_power":"Mærkeeffekt","beeper":"Summer","overload":"Overbelastning","replace_battery":"Skift batteriet"},"de":{"name":"USV","online":"Netzbetrieb","charging":"Lädt","on_battery":"Batteriebetrieb","low_battery":"Batterie schwach","offline":"Aus","unavailable":"Nicht verfügbar","charge":"Batterie","runtime":"Laufzeit","load":"Last","power":"Leistung","input":"Eingang","output":"Ausgang","energy":"Energie","overload":"Überlast","replace_battery":"Batterie ersetzen","battery_voltage":"Akkuspannung","nominal_power":"Nennleistung","beeper":"Summer"},"es":{"name":"SAI","online":"En red","charging":"Cargando","on_battery":"Con batería","low_battery":"Batería baja","offline":"Apagado","unavailable":"No disponible","charge":"Batería","runtime":"Autonomía","load":"Carga","power":"Potencia","input":"Entrada","output":"Salida","energy":"Energía","battery_voltage":"Tensión batería","nominal_power":"Potencia nominal","beeper":"Zumbador","overload":"Sobrecarga","replace_battery":"Cambia la batería"},"fr":{"name":"Onduleur","online":"Sur secteur","charging":"En charge","on_battery":"Sur batterie","low_battery":"Batterie faible","offline":"Éteint","unavailable":"Indisponible","charge":"Batterie","runtime":"Autonomie","load":"Charge","power":"Puissance","input":"Entrée","output":"Sortie","energy":"Énergie","battery_voltage":"Tension batterie","nominal_power":"Puissance nominale","beeper":"Alarme sonore","overload":"Surcharge","replace_battery":"Batterie à remplacer"},"hu":{"name":"UPS","online":"Hálózatról","charging":"Töltés","on_battery":"Akkuról","low_battery":"Alacsony akkuszint","offline":"Ki","unavailable":"Nem elérhető","charge":"Akkumulátor","runtime":"Futási idő","load":"Terhelés","power":"Teljesítmény","input":"Bemenet","output":"Kimenet","energy":"Energia","battery_voltage":"Akkumulátorfeszültség","nominal_power":"Névleges teljesítmény","beeper":"Hangjelző","overload":"Túlterhelés","replace_battery":"Cseréld az akkut"},"it":{"name":"UPS","online":"Da rete","charging":"In carica","on_battery":"A batteria","low_battery":"Batteria scarica","offline":"Spento","unavailable":"Non disponibile","charge":"Batteria","runtime":"Autonomia","load":"Carico","power":"Potenza","input":"Ingresso","output":"Uscita","energy":"Energia","battery_voltage":"Tensione batteria","nominal_power":"Potenza nominale","beeper":"Cicalino","overload":"Sovraccarico","replace_battery":"Sostituire la batteria"},"nb":{"name":"UPS","online":"På strømnett","charging":"Lader","on_battery":"På batteri","low_battery":"Lavt batteri","offline":"Av","unavailable":"Utilgjengelig","charge":"Batteri","runtime":"Driftstid","load":"Belastning","power":"Effekt","input":"Inngang","output":"Utgang","energy":"Energi","battery_voltage":"Batterispenning","nominal_power":"Nominell effekt","beeper":"Summer","overload":"Overbelastning","replace_battery":"Bytt batteriet"},"nl":{"name":"UPS","online":"Op net","charging":"Laden","on_battery":"Op batterij","low_battery":"Batterij bijna leeg","offline":"Uit","unavailable":"Niet beschikbaar","charge":"Batterij","runtime":"Looptijd","load":"Belasting","power":"Vermogen","input":"Ingang","output":"Uitgang","energy":"Energie","battery_voltage":"Accuspanning","nominal_power":"Nominaal vermogen","beeper":"Zoemer","overload":"Overbelasting","replace_battery":"Vervang de batterij"},"pl":{"name":"UPS","online":"Zasilanie sieciowe","charging":"Ładowanie","on_battery":"Praca z baterii","low_battery":"Niski poziom baterii","offline":"Wył.","unavailable":"Niedostępny","charge":"Bateria","runtime":"Czas pracy","load":"Obciążenie","power":"Moc","input":"Wejście","output":"Wyjście","energy":"Energia","battery_voltage":"Napięcie baterii","nominal_power":"Moc znamionowa","beeper":"Brzęczyk","overload":"Przeciążenie","replace_battery":"Wymień baterię"},"pt-BR":{"name":"Nobreak","online":"Alimentação pela rede","charging":"Carregando","on_battery":"Alimentação pela bateria","low_battery":"Bateria fraca","offline":"Desligado","unavailable":"Indisponível","charge":"Bateria","runtime":"Autonomia","load":"Carga","power":"Potência","input":"Entrada","output":"Saída","energy":"Energia","battery_voltage":"Tensão da bateria","nominal_power":"Potência nominal","beeper":"Avisador sonoro","overload":"Sobrecarga","replace_battery":"Substitua a bateria"},"pt-PT":{"name":"UPS","online":"Alimentação pela rede","charging":"A carregar","on_battery":"Alimentação pela bateria","low_battery":"Bateria fraca","offline":"Desligado","unavailable":"Indisponível","charge":"Bateria","runtime":"Autonomia","load":"Carga","power":"Potência","input":"Entrada","output":"Saída","energy":"Energia","battery_voltage":"Tensão da bateria","nominal_power":"Potência nominal","beeper":"Avisador sonoro","overload":"Sobrecarga","replace_battery":"Substitua a bateria"},"ro":{"name":"UPS","online":"Pe rețea","charging":"Se încarcă","on_battery":"Pe baterie","low_battery":"Baterie descărcată","offline":"Oprit","unavailable":"Indisponibil","charge":"Baterie","runtime":"Autonomie","load":"Sarcină","power":"Putere","input":"Intrare","output":"Ieșire","energy":"Energie","battery_voltage":"Tensiune baterie","nominal_power":"Putere nominală","beeper":"Sonerie","overload":"Suprasarcină","replace_battery":"Înlocuiți bateria"},"ru":{"name":"ИБП","online":"От сети","charging":"Зарядка","on_battery":"От батареи","low_battery":"Низкий заряд","offline":"Выкл.","unavailable":"Недоступно","charge":"Батарея","runtime":"Автономия","load":"Нагрузка","power":"Мощность","input":"Вход","output":"Выход","energy":"Энергия","battery_voltage":"Напряжение АКБ","nominal_power":"Номинальная мощность","beeper":"Зуммер","overload":"Перегрузка","replace_battery":"Замените батарею"},"sr":{"name":"UPS","online":"Мрежно напајање","charging":"Пуњење","on_battery":"Напајање из батерије","low_battery":"Слаба батерија","offline":"Искључено","unavailable":"Недоступно","charge":"Батерија","runtime":"Време рада","load":"Оптерећење","power":"Снага","input":"Улаз","output":"Излаз","energy":"Енергија","battery_voltage":"Напон батерије","nominal_power":"Називна снага","beeper":"Зујалица","overload":"Преоптерећење","replace_battery":"Замените батерију"},"sr-Latn":{"name":"UPS","online":"Mrežno napajanje","charging":"Punjenje","on_battery":"Napajanje iz baterije","low_battery":"Slaba baterija","offline":"Isključeno","unavailable":"Nedostupno","charge":"Baterija","runtime":"Vreme rada","load":"Opterećenje","power":"Snaga","input":"Ulaz","output":"Izlaz","energy":"Energija","battery_voltage":"Napon baterije","nominal_power":"Nazivna snaga","beeper":"Zujalica","overload":"Preopterećenje","replace_battery":"Zamenite bateriju"},"sv":{"name":"UPS","online":"På elnät","charging":"Laddar","on_battery":"På batteri","low_battery":"Lågt batteri","offline":"Av","unavailable":"Otillgänglig","charge":"Batteri","runtime":"Gångtid","load":"Last","power":"Effekt","input":"Ingång","output":"Utgång","energy":"Energi","battery_voltage":"Batterispänning","nominal_power":"Märkeffekt","beeper":"Summer","overload":"Överbelastning","replace_battery":"Byt batteri"},"tr":{"name":"UPS","online":"Şebekede","charging":"Şarj oluyor","on_battery":"Aküde","low_battery":"Düşük akü","offline":"Kapalı","unavailable":"Kullanılamıyor","charge":"Akü","runtime":"Çalışma süresi","load":"Yük","power":"Güç","input":"Giriş","output":"Çıkış","energy":"Enerji","battery_voltage":"Akü gerilimi","nominal_power":"Anma gücü","beeper":"Sesli uyarı","overload":"Aşırı yük","replace_battery":"Aküyü değiştirin"},"uk":{"name":"ДБЖ","online":"Від мережі","charging":"Заряджається","on_battery":"Від акумулятора","low_battery":"Низький заряд","offline":"Вимк.","unavailable":"Недоступно","charge":"Акумулятор","runtime":"Час роботи","load":"Навантаження","power":"Потужність","input":"Вхід","output":"Вихід","energy":"Енергія","battery_voltage":"Напруга акумулятора","nominal_power":"Номінальна потужність","beeper":"Зумер","overload":"Перевантаження","replace_battery":"Замініть акумулятор"}};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); // texte → HTML sûr

  const CSS = `
:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--up-ok:var(--appliance-ok-color,#43a047);--up-warn:#ffa31a;
  --up-alert:var(--appliance-alert-color,#db4437);--up-cold:var(--appliance-cold-color,#2b9af9);--bat:1;--load:0}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.online .badge{background:color-mix(in srgb,var(--up-ok) 22%,transparent);color:var(--up-ok)}
.charging .badge{background:color-mix(in srgb,var(--up-cold) 22%,transparent);color:var(--up-cold)}
.on_battery .badge{background:color-mix(in srgb,var(--up-warn) 22%,transparent);color:var(--up-warn)}
.low_battery .badge,.offline .badge{background:color-mix(in srgb,var(--up-alert) 22%,transparent);color:var(--up-alert)}
.alert{display:none;margin-top:4px;font-size:11px;color:var(--up-alert);font-weight:500;text-align:center}
.alert.on{display:block}
svg{display:block;width:100%;max-width:calc(270px * var(--illus-scale,1));height:var(--appliance-illustration-height,auto);margin:2px auto 0;overflow:visible;cursor:pointer}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(76px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}
.tile.bad .v{color:var(--up-alert)}

/* ---- illustration ---- */
/* courant dans les câbles : depuis le secteur en temps normal, depuis la batterie en coupure */
.cable{fill:none;stroke:#3a4148;stroke-width:4;stroke-linecap:round}
.amp{fill:none;stroke:#ffd43b;stroke-width:2;stroke-linecap:round;stroke-dasharray:4 8;opacity:0;transition:opacity .4s}
.online .amp,.charging .amp{opacity:1;animation:upflow .7s linear infinite}
.on_battery .amp.out,.low_battery .amp.out{opacity:1;stroke:#ff9f1a;animation:upflow 1s linear infinite}
@keyframes upflow{to{stroke-dashoffset:-24}}
.mains{transition:opacity .4s}
.on_battery .mains,.low_battery .mains,.offline .mains{opacity:.35}
.cut{opacity:0;transition:opacity .3s}
.on_battery .cut,.low_battery .cut,.offline .cut{opacity:1}
/* batterie visible sur le flanc */
.batf{transform-box:fill-box;transform-origin:50% 100%;transform:scaleY(var(--bat));transition:transform 1.2s,fill .5s;fill:#43a047}
.lowbat .batf{fill:#e53935}.midbat .batf{fill:#fb8c00}
.charging .batf{animation:upchg 1.6s ease-in-out infinite}
@keyframes upchg{50%{opacity:.55}}
/* écran : vert sur secteur, orange sur batterie, rouge batterie faible */
.lcdbg{fill:#14301c;transition:fill .4s}
.on_battery .lcdbg{fill:#3d2a08}.low_battery .lcdbg{fill:#3d0f0c}.offline .lcdbg{fill:#111}
.lcd{fill:#7dff9a;font:700 11px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif);text-anchor:middle}
.lcds{fill:#7dff9a;font:600 6.5px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif);text-anchor:middle;opacity:.85}
.on_battery .lcd,.on_battery .lcds{fill:#ffb84d}.low_battery .lcd,.low_battery .lcds{fill:#ff6b5e}.offline .lcd,.offline .lcds{fill:#4a4f56}
.low_battery .lcd{animation:upblink .6s steps(2) infinite}
/* barre de charge connectée : 5 LED allumées selon --load */
.ld{fill:#2b3036}
.ld.on{fill:#43a047}.ld.on.hi{fill:#fb8c00}.ld.on.max{fill:#e53935}
.pwr{fill:#3a4148}
.online .pwr,.charging .pwr{fill:#3ddc5a;filter:drop-shadow(0 0 3px #3ddc5a)}
.on_battery .pwr{fill:#ffb31a;filter:drop-shadow(0 0 3px #ffb31a);animation:upblink 1s steps(2) infinite}
.low_battery .pwr{fill:#ff3b30;animation:upblink .5s steps(2) infinite}
/* bips de l'alarme sur batterie */
.beep{fill:none;stroke:#ffb31a;stroke-width:1.6;stroke-linecap:round;opacity:0}
.on_battery .beep,.low_battery .beep{animation:upbeep 1.2s ease-out infinite}
.low_battery .beep{stroke:#ff3b30;animation-duration:.6s}
.beep:nth-of-type(2){animation-delay:.2s!important}
@keyframes upbeep{0%{opacity:0;transform:translateX(0)}20%{opacity:1}100%{opacity:0;transform:translateX(5px)}}
.dev{transition:opacity .4s}
.offline .dev{opacity:.4}
.devled{fill:#3ddc5a;animation:upblink 1.4s steps(2) infinite}
.devled:nth-of-type(2n){animation-delay:-.5s}
.offline .devled{fill:#4a4f56;animation:none}
@keyframes upblink{50%{opacity:.3}}
.noanim *{animation:none!important}
`;

  // Photo détourée du CyberPower VP1000ELCD (172 × 300, fond transparent) : modèle « cyberpower_vp1000 »
  const IMG_VP1000 = window.__acImg("ups",0);

  // Photo détourée de l'APC Back-UPS 950 (230 × 300, fond transparent) : modèle « apc_bx950 »
  const IMG_APC950 = window.__acImg("ups",1);

  // Photos détourées des Eaton 5SC (tour à écran) et 3S (multiprise), fond transparent : modèles « eaton_5sc » et « eaton_3s »
  const IMG_5SC = window.__acImg("ups",2);
  const IMG_3S = window.__acImg("ups",3);

  const SVG = (label, model) => `
<svg viewBox="0 0 270 170" role="img" aria-label="${esc(label)}">
 <defs>
  <linearGradient id="upbody" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a2f35"/><stop offset=".5" stop-color="#3c434a"/><stop offset="1" stop-color="#23282d"/></linearGradient>
  <linearGradient id="upside" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1b1f23"/><stop offset="1" stop-color="#2a2f35"/></linearGradient>
 </defs>
 <ellipse cx="135" cy="160" rx="128" ry="5" fill="#000" opacity=".18"/>
 <!-- prise murale -->
 <g class="mains">
  <rect x="8" y="70" width="34" height="40" rx="5" fill="#eef1f4" stroke="#b9c1c8"/>
  <circle cx="25" cy="90" r="11" fill="#dfe4e8" stroke="#b9c1c8"/><circle cx="21" cy="90" r="1.8" fill="#5b636b"/><circle cx="29" cy="90" r="1.8" fill="#5b636b"/>
  <path d="M25 52 l-6 10 h5 l-3 8 l9 -12 h-5 l3 -6 z" fill="#ffd43b"/>
 </g>
 <g class="cut"><path d="M25 52 l-6 10 h5 l-3 8 l9 -12 h-5 l3 -6 z" fill="#8a9097"/><path d="M15 54 L36 70" stroke="#e53935" stroke-width="2.6" stroke-linecap="round"/></g>
 <!-- câble secteur → onduleur -->
 <path class="cable" d="M25 101 V140 Q25 148 33 148 H82 Q90 148 90 140 V132"/>
 <path class="amp" d="M25 101 V140 Q25 148 33 148 H82 Q90 148 90 140 V132"/>
 ${model === 'apc_bx950' ? `
  <!-- onduleur APC : photo détourée, le voyant « On Line » de la photo suit l'état (pas d'écran : textes cachés) -->
  <image href="${IMG_APC950}" x="62" y="18" width="103" height="134.4"/>
  <circle class="pwr" cx="93.9" cy="38.6" r="2.4"/>
  <g style="display:none"><text id="uplcd">--</text><text id="uplcds">UPS</text>
  <g id="upleds"><rect class="ld" x="0" y="0" width="1" height="1"/><rect class="ld" x="0" y="0" width="1" height="1"/><rect class="ld" x="0" y="0" width="1" height="1"/><rect class="ld" x="0" y="0" width="1" height="1"/><rect class="ld" x="0" y="0" width="1" height="1"/></g></g>
 ` : model === 'eaton_5sc' ? `
  <!-- onduleur Eaton 5SC : photo détourée, écran LCD bleu de la photo recouvert par le % de charge, bouton marche = voyant d'état -->
  <image href="${IMG_5SC}" x="60" y="32" width="107.7" height="120"/>
  <rect x="142.2" y="59.9" width="12.9" height="15.6" rx="1" class="lcdbg"/>
  <text class="lcd" id="uplcd" x="148.7" y="69.2" style="font-size:6px">--</text>
  <text class="lcds" id="uplcds" x="148.7" y="73.6" style="font-size:3px">UPS</text>
  <circle class="pwr" cx="160.5" cy="61.1" r="2.6"/>
  <g id="upleds" style="display:none"><rect class="ld" x="0" y="0" width="1" height="1"/><rect class="ld" x="0" y="0" width="1" height="1"/><rect class="ld" x="0" y="0" width="1" height="1"/><rect class="ld" x="0" y="0" width="1" height="1"/><rect class="ld" x="0" y="0" width="1" height="1"/></g>
 ` : model === 'eaton_3s' ? `
  <!-- onduleur Eaton 3S : photo détourée (multiprise), le voyant vert de la photo suit l'état (pas d'écran : textes cachés) -->
  <image href="${IMG_3S}" x="54" y="52" width="120" height="100"/>
  <circle class="pwr" cx="85.7" cy="107.2" r="2.2"/>
  <g style="display:none"><text id="uplcd">--</text><text id="uplcds">UPS</text>
  <g id="upleds"><rect class="ld" x="0" y="0" width="1" height="1"/><rect class="ld" x="0" y="0" width="1" height="1"/><rect class="ld" x="0" y="0" width="1" height="1"/><rect class="ld" x="0" y="0" width="1" height="1"/><rect class="ld" x="0" y="0" width="1" height="1"/></g></g>
 ` : model === 'cyberpower_vp1000' ? `
  <!-- onduleur : photo détourée, voyant sur le bouton, écran de la photo recouvert par le % de charge -->
  <image href="${IMG_VP1000}" x="68" y="18" width="77" height="134.4"/>
  <rect x="88.5" y="58" width="18" height="10" rx="1.5" class="lcdbg"/>
  <text class="lcd" id="uplcd" x="97.5" y="65.6" style="font-size:7px">--</text>
  <text class="lcds" id="uplcds" x="97.5" y="70.6" style="font-size:3.6px">UPS</text>
  <circle class="pwr" cx="98" cy="40.4" r="4.2"/>
  <g id="upleds" style="display:none"><rect class="ld" x="0" y="0" width="1" height="1"/><rect class="ld" x="0" y="0" width="1" height="1"/><rect class="ld" x="0" y="0" width="1" height="1"/><rect class="ld" x="0" y="0" width="1" height="1"/><rect class="ld" x="0" y="0" width="1" height="1"/></g>
 ` : `
 <!-- onduleur tour -->
 <path d="M126 30 L144 22 V142 L126 150 Z" fill="url(#upside)"/>
 <rect x="76" y="30" width="50" height="120" rx="5" fill="url(#upbody)" stroke="#16191c"/>
 <path d="M76 36 Q76 30 82 30 L100 22 H138 Q144 22 144 22 L126 30 Z" fill="#4a5158"/>
 <!-- batterie visible par la grille du flanc -->
 <rect x="130" y="50" width="10" height="64" rx="2" fill="#16191c" transform="skewY(-24) translate(0 58)"/>
 <g transform="skewY(-24) translate(0 58)"><rect x="131.5" y="52" width="7" height="60" rx="1.5" fill="#262b30"/><rect class="batf" x="131.5" y="52" width="7" height="60" rx="1.5"/></g>
 <rect x="84" y="42" width="34" height="26" rx="3" class="lcdbg" stroke="#0d0f11"/>
 <text class="lcd" id="uplcd" x="101" y="56">--</text>
 <text class="lcds" id="uplcds" x="101" y="64">UPS</text>
 <g id="upleds"><rect class="ld" x="86" y="76" width="5" height="4" rx="1"/><rect class="ld" x="92.5" y="76" width="5" height="4" rx="1"/><rect class="ld" x="99" y="76" width="5" height="4" rx="1"/><rect class="ld" x="105.5" y="76" width="5" height="4" rx="1"/><rect class="ld" x="112" y="76" width="5" height="4" rx="1"/></g>
 <circle cx="101" cy="98" r="8" fill="#1b1f23" stroke="#4a5158"/>
 <path d="M101 93 V98 M97.5 95 A5 5 0 1 0 104.5 95" fill="none" stroke="#8a9097" stroke-width="1.4" stroke-linecap="round"/>
 <circle class="pwr" cx="101" cy="112" r="2.4"/>
 <g stroke="#1b1f23" stroke-width="1.2"><path d="M84 122 H118 M84 127 H118 M84 132 H118 M84 137 H118"/></g>
 `}
 <path class="beep" d="M150 48 q5 6 0 12"/><path class="beep" d="M155 44 q7 10 0 20"/>
 <!-- câble onduleur → appareils protégés -->
 <path class="cable" d="M112 132 V140 Q112 148 120 148 H200 Q208 148 208 140 V128"/>
 <path class="amp out" d="M112 132 V140 Q112 148 120 148 H200 Q208 148 208 140 V128"/>
 <path class="cable" d="M208 140 Q208 148 216 148 H238 Q246 148 246 140 V86"/>
 <path class="amp out" d="M208 140 Q208 148 216 148 H238 Q246 148 246 140 V86"/>
 <!-- box internet -->
 <g class="dev">
  <rect x="180" y="106" width="56" height="22" rx="4" fill="#eef1f4" stroke="#b9c1c8"/>
  <path d="M190 106 V94 M226 106 V94" stroke="#b9c1c8" stroke-width="2" stroke-linecap="round"/>
  <circle class="devled" cx="190" cy="117" r="1.6"/><circle class="devled" cx="196" cy="117" r="1.6"/><circle class="devled" cx="202" cy="117" r="1.6"/>
 </g>
 <!-- NAS -->
 <g class="dev">
  <rect x="226" y="36" width="38" height="50" rx="4" fill="#2a2f35" stroke="#16191c"/>
  <rect x="231" y="42" width="28" height="9" rx="1.5" fill="#3c434a"/><rect x="231" y="54" width="28" height="9" rx="1.5" fill="#3c434a"/><rect x="231" y="66" width="28" height="9" rx="1.5" fill="#3c434a"/>
  <circle class="devled" cx="255" cy="46.5" r="1.4"/><circle class="devled" cx="255" cy="58.5" r="1.4"/><circle class="devled" cx="255" cy="70.5" r="1.4"/>
 </g>
</svg>`;

  const TILES = [
    ['charge', 'mdi:battery-high', 'show_charge'],
    ['runtime', 'mdi:timer-sand', 'show_runtime'],
    ['load', 'mdi:gauge', 'show_load'],
    ['power', 'mdi:flash', 'show_power'],
    ['input', 'mdi:power-plug', 'show_voltage'],
    ['output', 'mdi:power-socket-eu', 'show_voltage'],
    ['energy', 'mdi:lightning-bolt-circle', 'show_energy'],
    ['battery_voltage', 'mdi:current-dc', 'show_battery_voltage'],
    ['nominal_power', 'mdi:gauge-full', 'show_nominal_power'],
    ['beeper', 'mdi:volume-high', 'show_beeper'],
  ];

  class ApplianceUpsCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'energy', entity: 'sensor:ups_status|status!charger|battery|line|ambient|input|display',
        entity_charge: 'sensor@battery:battery_charge|ups_battery_charge|ups_battery_level|ups_battery;$battery',
        entity_runtime: 'sensor:battery_runtime|ups_battery_runtime|time_left|ups_runtime!low|restart', entity_load: 'sensor:ups_load|load_capacity',
        entity_power: 'sensor@power:ups_realpower|ups_output_power|ups_power!nominal', entity_input_voltage: 'sensor@voltage:input_voltage|line_voltage|ups_input_voltage!nominal|high|low',
        entity_output_voltage: 'sensor@voltage:output_voltage|ups_output_voltage!nominal', entity_battery_voltage: 'sensor@voltage:battery_voltage!nominal|high|low',
        entity_nominal_power: 'sensor@power:ups_realpower_nominal|nominal_output_power', entity_beeper: 'sensor:ups_beeper_status',
      };
    }

    // config exposée sous le nom standard : card-mod (findConfig) lit node.config / node._config

    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {});
      const f = (re, dom) => ids.find((i) => (!dom || i.startsWith(dom + '.')) && re.test(i)) || '';
      return {
        entity: f(/(ups|onduleur).*status_data/i, 'sensor') || f(/(ups|onduleur).*status/i, 'sensor'),
        entity_charge: f(/(ups|onduleur).*(battery_charge|batterie)/i, 'sensor'),
        entity_runtime: f(/(ups|onduleur).*runtime/i, 'sensor'),
        entity_load: f(/(ups|onduleur).*load/i, 'sensor'),
      };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { show_status: true, show_charge: true, show_runtime: true, show_load: true, show_power: true, show_voltage: true, show_energy: true, show_battery_voltage: true, show_nominal_power: true, show_beeper: true,
        battery_low: 20, load_max: 90, mains_min: 100, ...c };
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
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    // autonomie en minutes : NUT la donne en secondes
    _minutes(id) {
      const v = this._num(id); if (isNaN(v)) return NaN;
      const u = this._unit(id, 's').toLowerCase();
      return u === 'min' ? v : u === 'h' ? v * 60 : v / 60;
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const c = this._c;
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="uptitle"></div><div class="badge" id="upbadge"></div></div>
        ${SVG(c.name || this._t('name'), c.model)}
        <div class="alert" id="upalert"></div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${esc(k)}"><div class="l"><ha-icon icon="${esc(ic)}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity || this._c.entity_charge));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const cc = this._c, k = el.dataset.k;
        this._more({ charge: cc.entity_charge, runtime: cc.entity_runtime, load: cc.entity_load, power: cc.entity_power,
          input: cc.entity_input_voltage, output: cc.entity_output_voltage, energy: cc.entity_energy,
          battery_voltage: cc.entity_battery_voltage, nominal_power: cc.entity_nominal_power, beeper: cc.entity_beeper }[k]);
      }));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    _compute() {
      const c = this._c, s = this._st(c.entity);
      const charge = this._num(c.entity_charge), load = this._num(c.entity_load), vin = this._num(c.entity_input_voltage);
      const raw = s ? String(s.state) : '', up = raw.toUpperCase(), alerts = [];
      // codes NUT (OL, OB, LB, CHRG, RB, OVER…) et libellés en clair
      if (/\bRB\b|REPLACE/.test(up)) alerts.push('replace_battery');
      if (/\bOVER\b|OVERLOAD/.test(up) || (!isNaN(load) && load > Number(c.load_max))) alerts.push('overload');
      let st;
      if (s && /^(unavailable|unknown)$/.test(raw)) st = 'unavailable';
      else if (s && s.entity_id.startsWith('binary_sensor.')) st = raw === 'on' ? 'online' : 'on_battery';
      else if (s && /\bOFF\b|OFFLINE|\bFSD\b/.test(up)) st = 'offline';
      else if (s && /\bOB\b|ON ?BATT|DISCHRG|DISCHARG|SUR BATTERIE/.test(up)) st = 'on_battery';
      else if (s && /\bLB\b|LOW ?BATT/.test(up)) st = 'on_battery';
      else if (s && /\bOL\b|ONLINE|SECTEUR|\bCHRG\b|CHARGING/.test(up)) st = 'online';
      else if (!isNaN(vin)) st = vin < Number(c.mains_min) ? 'on_battery' : 'online';
      else if (!s && !isNaN(charge)) st = 'online';
      else st = s ? 'online' : 'unavailable';
      const low = /\bLB\b|LOW ?BATT/.test(up) || (!isNaN(charge) && charge < Number(c.battery_low));
      if (st === 'on_battery' && low) st = 'low_battery';
      if (st === 'online' && /\bCHRG\b|CHARGING/.test(up)) st = 'charging';
      if (st === 'low_battery') alerts.unshift('low_battery');
      return { st, charge, load, vin, alerts };
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card;
      const { st, charge, load, vin, alerts } = this._compute();
      const clamp = (x) => Math.max(0, Math.min(1, x));
      const bat = isNaN(charge) ? 1 : clamp(charge / 100);
      card.className = `${st} ${bat < 0.2 ? 'lowbat' : bat < 0.5 ? 'midbat' : ''} ${c.animations === false ? 'noanim' : ''}`;
      card.style.setProperty('--bat', bat.toFixed(3));
      // barre de LED : une LED par tranche de 20 % de charge connectée
      const n = isNaN(load) ? 0 : Math.ceil(clamp(load / 100) * 5);
      r.querySelectorAll('.ld').forEach((el, i) => el.setAttribute('class', `ld${i < n ? ' on' : ''}${i >= 3 ? ' hi' : ''}${i >= 4 ? ' max' : ''}`));

      const rt = this._minutes(c.entity_runtime);
      // minutes arrondies d'abord, puis découpées en h / min (évite « 1 h 60 »)
      const fmtRt = (m0) => { if (isNaN(m0)) return '--'; const m = Math.round(m0); return m >= 60 ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}` : `${m} min`; };
      r.getElementById('uplcd').textContent = st === 'offline' || st === 'unavailable' ? '- - -' : isNaN(charge) ? (st === 'online' ? 'AC' : 'BATT') : `${Math.round(charge)}%`;
      r.getElementById('uplcds').textContent = st === 'on_battery' || st === 'low_battery' ? (isNaN(rt) ? 'BATT' : fmtRt(rt)) : st === 'charging' ? 'CHARGE' : isNaN(vin) ? 'UPS' : `${Math.round(vin)} V`;

      r.getElementById('uptitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('upbadge'); badge.textContent = this._t(st); badge.style.display = c.show_status === false ? 'none' : '';
      const al = r.getElementById('upalert'); al.textContent = alerts.map((a) => this._t(a)).join(' · '); al.classList.toggle('on', alerts.length > 0);

      const pw = this._watts(c.entity_power), vout = this._num(c.entity_output_voltage), energy = this._num(c.entity_energy);
      const vbat = this._num(c.entity_battery_voltage), pnom = this._watts(c.entity_nominal_power);
      const bst = c.entity_beeper && this._hass.states[c.entity_beeper];
      const beeper = !bst || /^(unavailable|unknown)$/.test(String(bst.state)) ? '--' : (this._hass.formatEntityState ? this._hass.formatEntityState(bst) : String(bst.state));
      const V = {
        charge: [c.entity_charge, this._fmt(charge, 0), '%'],
        runtime: [c.entity_runtime, fmtRt(rt), ''],
        load: [c.entity_load, this._fmt(load, 0), '%'],
        power: [c.entity_power, isNaN(pw) ? '--' : this._fmt(pw, 0), 'W'],
        input: [c.entity_input_voltage, this._fmt(vin, 0), 'V'],
        output: [c.entity_output_voltage, this._fmt(vout, 0), 'V'],
        energy: [c.entity_energy, this._fmt(energy, 2), this._unit(c.entity_energy, 'kWh')],
        battery_voltage: [c.entity_battery_voltage, this._fmt(vbat, 1), 'V'],
        nominal_power: [c.entity_nominal_power, isNaN(pnom) ? '--' : this._fmt(pnom, 0), 'W'],
        beeper: [c.entity_beeper, beeper, ''],
      };
      const bad = { charge: alerts.includes('low_battery'), load: alerts.includes('overload'), input: st === 'on_battery' || st === 'low_battery' };
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`); const [show, val, unit] = V[k];
        el.classList.toggle('hide', !show || c[opt] === false);
        el.classList.toggle('bad', !!bad[k]);
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
      window.applianceExtraTiles(this, r.querySelector('.tiles'), c.extra_tiles, this._hass, c);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceUpsCard);

  /* ---- éditeur visuel ---- */
  class ApplianceUpsCardEditor extends HTMLElement {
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
      const num = (name, min, max, step, def, unit) => ({ name, default: def, selector: { number: { min, max, step, mode: 'box', ...(unit ? { unit_of_measurement: unit } : {}) } } });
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
        ent('entity'), ent('entity_charge', 'sensor'), ent('entity_runtime', 'sensor'), ent('entity_load', 'sensor'), ent('entity_power', 'sensor'),
        ent('entity_input_voltage', 'sensor'), ent('entity_output_voltage', 'sensor'), ent('entity_energy', 'sensor'),
        ent('entity_battery_voltage', 'sensor'), ent('entity_nominal_power', 'sensor'), ent('entity_beeper'),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        { type: 'grid', name: '', schema: [num('battery_low', 0, 100, 1, 20, '%'), num('load_max', 10, 100, 1, 90, '%'), num('mains_min', 0, 250, 1, 100, 'V')] },
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [
          bool('show_status'), bool('show_charge'), bool('show_runtime'), bool('show_load'), bool('show_power'), bool('show_voltage'), bool('show_energy'), bool('show_battery_voltage'), bool('show_nominal_power'), bool('show_beeper'), bool('animations'),
        ] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => ['entity_runtime', 'show_runtime'].includes(s.name)
        ? (T[window.applianceLang(T, null, this._hass)].runtime ?? T.en.runtime)
        : window.applianceEditorLabel(s.name, this._hass);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceUpsCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: 'Appliance – UPS / Onduleur', names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Onduleur animé : courant du secteur ou de la batterie, coupure de courant, bips, charge batterie, autonomie et charge connectée (NUT).', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards',
  });
})();
