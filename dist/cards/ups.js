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

  const T = {"en":{"name":"UPS","online":"On mains","charging":"Charging","on_battery":"On battery","low_battery":"Low battery","offline":"Off","unavailable":"Unavailable","charge":"Battery","runtime":"Runtime","load":"Load","power":"Power","input":"Input","output":"Output","energy":"Energy","battery_voltage":"Battery voltage","nominal_power":"Rated power","beeper":"Buzzer","overload":"Overload","replace_battery":"Replace the battery","output_current":"Output current","power_factor":"Power factor","bypass":"Bypass","view":"View","v_front":"Front","v_side":"Side"},"cs":{"name":"UPS","online":"Ze sítě","charging":"Nabíjí se","on_battery":"Z baterie","low_battery":"Slabá baterie","offline":"Vypnuto","unavailable":"Nedostupné","charge":"Baterie","runtime":"Výdrž","load":"Zatížení","power":"Výkon","input":"Vstup","output":"Výstup","energy":"Energie","battery_voltage":"Napětí baterie","nominal_power":"Jmenovitý výkon","beeper":"Bzučák","overload":"Přetížení","replace_battery":"Vyměňte baterii","output_current":"Výstupní proud","power_factor":"Účiník","bypass":"Bypass","view":"Pohled","v_front":"Zepředu","v_side":"Z boku"},"da":{"name":"UPS","online":"På elnettet","charging":"Oplader","on_battery":"På batteri","low_battery":"Lavt batteri","offline":"Slukket","unavailable":"Utilgængelig","charge":"Batteri","runtime":"Driftstid","load":"Belastning","power":"Effekt","input":"Indgang","output":"Udgang","energy":"Energi","battery_voltage":"Batterispænding","nominal_power":"Mærkeeffekt","beeper":"Summer","overload":"Overbelastning","replace_battery":"Skift batteriet","output_current":"Udgangsstrøm","power_factor":"Effektfaktor","bypass":"Bypass","view":"Visning","v_front":"Forfra","v_side":"Fra siden"},"de":{"name":"USV","online":"Netzbetrieb","charging":"Lädt","on_battery":"Batteriebetrieb","low_battery":"Batterie schwach","offline":"Aus","unavailable":"Nicht verfügbar","charge":"Batterie","runtime":"Laufzeit","load":"Last","power":"Leistung","input":"Eingang","output":"Ausgang","energy":"Energie","overload":"Überlast","replace_battery":"Batterie ersetzen","battery_voltage":"Akkuspannung","nominal_power":"Nennleistung","beeper":"Summer","output_current":"Ausgangsstrom","power_factor":"Leistungsfaktor","bypass":"Bypass","view":"Ansicht","v_front":"Vorne","v_side":"Seite"},"es":{"name":"SAI","online":"En red","charging":"Cargando","on_battery":"Con batería","low_battery":"Batería baja","offline":"Apagado","unavailable":"No disponible","charge":"Batería","runtime":"Autonomía","load":"Carga","power":"Potencia","input":"Entrada","output":"Salida","energy":"Energía","battery_voltage":"Tensión batería","nominal_power":"Potencia nominal","beeper":"Zumbador","overload":"Sobrecarga","replace_battery":"Cambia la batería","output_current":"Corriente de salida","power_factor":"Factor de potencia","bypass":"Bypass","view":"Vista","v_front":"Frente","v_side":"Lateral"},"fr":{"name":"Onduleur","online":"Sur secteur","charging":"En charge","on_battery":"Sur batterie","low_battery":"Batterie faible","offline":"Éteint","unavailable":"Indisponible","charge":"Batterie","runtime":"Autonomie","load":"Charge","power":"Puissance","input":"Entrée","output":"Sortie","energy":"Énergie","battery_voltage":"Tension batterie","nominal_power":"Puissance nominale","beeper":"Alarme sonore","overload":"Surcharge","replace_battery":"Batterie à remplacer","output_current":"Courant de sortie","power_factor":"Facteur de puissance","bypass":"Bypass","view":"Vue","v_front":"Face","v_side":"Côté"},"hu":{"name":"UPS","online":"Hálózatról","charging":"Töltés","on_battery":"Akkuról","low_battery":"Alacsony akkuszint","offline":"Ki","unavailable":"Nem elérhető","charge":"Akkumulátor","runtime":"Futási idő","load":"Terhelés","power":"Teljesítmény","input":"Bemenet","output":"Kimenet","energy":"Energia","battery_voltage":"Akkumulátorfeszültség","nominal_power":"Névleges teljesítmény","beeper":"Hangjelző","overload":"Túlterhelés","replace_battery":"Cseréld az akkut","output_current":"Kimeneti áram","power_factor":"Teljesítménytényező","bypass":"Bypass","view":"Nézet","v_front":"Elölről","v_side":"Oldalról"},"it":{"name":"UPS","online":"Da rete","charging":"In carica","on_battery":"A batteria","low_battery":"Batteria scarica","offline":"Spento","unavailable":"Non disponibile","charge":"Batteria","runtime":"Autonomia","load":"Carico","power":"Potenza","input":"Ingresso","output":"Uscita","energy":"Energia","battery_voltage":"Tensione batteria","nominal_power":"Potenza nominale","beeper":"Cicalino","overload":"Sovraccarico","replace_battery":"Sostituire la batteria","output_current":"Corrente in uscita","power_factor":"Fattore di potenza","bypass":"Bypass","view":"Vista","v_front":"Fronte","v_side":"Lato"},"nb":{"name":"UPS","online":"På strømnett","charging":"Lader","on_battery":"På batteri","low_battery":"Lavt batteri","offline":"Av","unavailable":"Utilgjengelig","charge":"Batteri","runtime":"Driftstid","load":"Belastning","power":"Effekt","input":"Inngang","output":"Utgang","energy":"Energi","battery_voltage":"Batterispenning","nominal_power":"Nominell effekt","beeper":"Summer","overload":"Overbelastning","replace_battery":"Bytt batteriet","output_current":"Utgangsstrøm","power_factor":"Effektfaktor","bypass":"Bypass","view":"Visning","v_front":"Forfra","v_side":"Fra siden"},"nl":{"name":"UPS","online":"Op net","charging":"Laden","on_battery":"Op batterij","low_battery":"Batterij bijna leeg","offline":"Uit","unavailable":"Niet beschikbaar","charge":"Batterij","runtime":"Looptijd","load":"Belasting","power":"Vermogen","input":"Ingang","output":"Uitgang","energy":"Energie","battery_voltage":"Accuspanning","nominal_power":"Nominaal vermogen","beeper":"Zoemer","overload":"Overbelasting","replace_battery":"Vervang de batterij","output_current":"Uitgangsstroom","power_factor":"Vermogensfactor","bypass":"Bypass","view":"Aanzicht","v_front":"Voorkant","v_side":"Zijkant"},"pl":{"name":"UPS","online":"Zasilanie sieciowe","charging":"Ładowanie","on_battery":"Praca z baterii","low_battery":"Niski poziom baterii","offline":"Wył.","unavailable":"Niedostępny","charge":"Bateria","runtime":"Czas pracy","load":"Obciążenie","power":"Moc","input":"Wejście","output":"Wyjście","energy":"Energia","battery_voltage":"Napięcie baterii","nominal_power":"Moc znamionowa","beeper":"Brzęczyk","overload":"Przeciążenie","replace_battery":"Wymień baterię","output_current":"Prąd wyjściowy","power_factor":"Współczynnik mocy","bypass":"Obejście","view":"Widok","v_front":"Przód","v_side":"Bok"},"pt-BR":{"name":"Nobreak","online":"Alimentação pela rede","charging":"Carregando","on_battery":"Alimentação pela bateria","low_battery":"Bateria fraca","offline":"Desligado","unavailable":"Indisponível","charge":"Bateria","runtime":"Autonomia","load":"Carga","power":"Potência","input":"Entrada","output":"Saída","energy":"Energia","battery_voltage":"Tensão da bateria","nominal_power":"Potência nominal","beeper":"Avisador sonoro","overload":"Sobrecarga","replace_battery":"Substitua a bateria","output_current":"Corrente de saída","power_factor":"Fator de potência","bypass":"Bypass","view":"Vista","v_front":"Frente","v_side":"Lateral"},"pt-PT":{"name":"UPS","online":"Alimentação pela rede","charging":"A carregar","on_battery":"Alimentação pela bateria","low_battery":"Bateria fraca","offline":"Desligado","unavailable":"Indisponível","charge":"Bateria","runtime":"Autonomia","load":"Carga","power":"Potência","input":"Entrada","output":"Saída","energy":"Energia","battery_voltage":"Tensão da bateria","nominal_power":"Potência nominal","beeper":"Avisador sonoro","overload":"Sobrecarga","replace_battery":"Substitua a bateria","output_current":"Corrente de saída","power_factor":"Fator de potência","bypass":"Bypass","view":"Vista","v_front":"Frente","v_side":"Lado"},"ro":{"name":"UPS","online":"Pe rețea","charging":"Se încarcă","on_battery":"Pe baterie","low_battery":"Baterie descărcată","offline":"Oprit","unavailable":"Indisponibil","charge":"Baterie","runtime":"Autonomie","load":"Sarcină","power":"Putere","input":"Intrare","output":"Ieșire","energy":"Energie","battery_voltage":"Tensiune baterie","nominal_power":"Putere nominală","beeper":"Sonerie","overload":"Suprasarcină","replace_battery":"Înlocuiți bateria","output_current":"Curent de ieșire","power_factor":"Factor de putere","bypass":"Bypass","view":"Vedere","v_front":"Față","v_side":"Lateral"},"ru":{"name":"ИБП","online":"От сети","charging":"Зарядка","on_battery":"От батареи","low_battery":"Низкий заряд","offline":"Выкл.","unavailable":"Недоступно","charge":"Батарея","runtime":"Автономия","load":"Нагрузка","power":"Мощность","input":"Вход","output":"Выход","energy":"Энергия","battery_voltage":"Напряжение АКБ","nominal_power":"Номинальная мощность","beeper":"Зуммер","overload":"Перегрузка","replace_battery":"Замените батарею","output_current":"Выходной ток","power_factor":"Коэффициент мощности","bypass":"Байпас","view":"Вид","v_front":"Спереди","v_side":"Сбоку"},"sr":{"name":"UPS","online":"Мрежно напајање","charging":"Пуњење","on_battery":"Напајање из батерије","low_battery":"Слаба батерија","offline":"Искључено","unavailable":"Недоступно","charge":"Батерија","runtime":"Време рада","load":"Оптерећење","power":"Снага","input":"Улаз","output":"Излаз","energy":"Енергија","battery_voltage":"Напон батерије","nominal_power":"Називна снага","beeper":"Зујалица","overload":"Преоптерећење","replace_battery":"Замените батерију","output_current":"Излазна струја","power_factor":"Фактор снаге","bypass":"Бајпас","view":"Поглед","v_front":"Спреда","v_side":"Са стране"},"sr-Latn":{"name":"UPS","online":"Mrežno napajanje","charging":"Punjenje","on_battery":"Napajanje iz baterije","low_battery":"Slaba baterija","offline":"Isključeno","unavailable":"Nedostupno","charge":"Baterija","runtime":"Vreme rada","load":"Opterećenje","power":"Snaga","input":"Ulaz","output":"Izlaz","energy":"Energija","battery_voltage":"Napon baterije","nominal_power":"Nazivna snaga","beeper":"Zujalica","overload":"Preopterećenje","replace_battery":"Zamenite bateriju","output_current":"Izlazna struja","power_factor":"Faktor snage","bypass":"Bajpas","view":"Pogled","v_front":"Spreda","v_side":"Sa strane"},"sv":{"name":"UPS","online":"På elnät","charging":"Laddar","on_battery":"På batteri","low_battery":"Lågt batteri","offline":"Av","unavailable":"Otillgänglig","charge":"Batteri","runtime":"Gångtid","load":"Last","power":"Effekt","input":"Ingång","output":"Utgång","energy":"Energi","battery_voltage":"Batterispänning","nominal_power":"Märkeffekt","beeper":"Summer","overload":"Överbelastning","replace_battery":"Byt batteri","output_current":"Utström","power_factor":"Effektfaktor","bypass":"Förbikoppling","view":"Vy","v_front":"Framifrån","v_side":"Från sidan"},"tr":{"name":"UPS","online":"Şebekede","charging":"Şarj oluyor","on_battery":"Aküde","low_battery":"Düşük akü","offline":"Kapalı","unavailable":"Kullanılamıyor","charge":"Akü","runtime":"Çalışma süresi","load":"Yük","power":"Güç","input":"Giriş","output":"Çıkış","energy":"Enerji","battery_voltage":"Akü gerilimi","nominal_power":"Anma gücü","beeper":"Sesli uyarı","overload":"Aşırı yük","replace_battery":"Aküyü değiştirin","output_current":"Çıkış akımı","power_factor":"Güç faktörü","bypass":"Baypas","view":"Görünüm","v_front":"Önden","v_side":"Yandan"},"uk":{"name":"ДБЖ","online":"Від мережі","charging":"Заряджається","on_battery":"Від акумулятора","low_battery":"Низький заряд","offline":"Вимк.","unavailable":"Недоступно","charge":"Акумулятор","runtime":"Час роботи","load":"Навантаження","power":"Потужність","input":"Вхід","output":"Вихід","energy":"Енергія","battery_voltage":"Напруга акумулятора","nominal_power":"Номінальна потужність","beeper":"Зумер","overload":"Перевантаження","replace_battery":"Замініть акумулятор","output_current":"Вихідний струм","power_factor":"Коефіцієнт потужності","bypass":"Байпас","view":"Вигляд","v_front":"Спереду","v_side":"Збоку"}};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); // texte → HTML sûr

  const UF = window.applianceUnifi; // states of the UniFi devices (card-helpers.js)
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
.ups-range-model.unavailable .devled,.ups-range-model.offline .devled{fill:#4a4f56;animation:none}
.ups-range-model .devled{animation:none}
.ups-range-model .beep{display:none}
svg:has(.br1500) .devled{display:none}
svg:has(.br1500) .dev{opacity:.32}
.ups-range-model .devled,.ups-range-model .amp{display:none}
.ups-range-model .dev{opacity:.28}
.range-charge,.range-load{transform-box:fill-box;transform-origin:left center;transition:transform .45s ease}
.sc-cue{stroke:none}
.charging .sc-cue{stroke:var(--up-ok);animation:sc-charge 1.8s linear infinite}
.on_battery .sc-cue,.low_battery .sc-cue{stroke:var(--up-warn);animation:sc-charge 1.8s linear infinite reverse}
.low_battery .sc-cue{stroke:var(--up-alert)}
@keyframes sc-charge{to{stroke-dashoffset:-12}}
@media(prefers-reduced-motion:reduce){.sc-cue{animation:none!important}}
.range-charge{fill:var(--up-ok);transform:scaleX(var(--bat))}
.on_battery .range-charge{fill:var(--up-warn)}
.low_battery .range-charge{fill:var(--up-alert)}
.range-load{fill:var(--up-cold);transform:scaleX(var(--load))}
.no-load .range-load,.no-charge .range-charge,.unavailable .range-charge,.offline .range-charge,.unavailable .range-load,.offline .range-load{display:none}
.noanim .range-readings *{transition:none}
@media(prefers-reduced-motion:reduce){.range-readings *{transition:none}}
.br1500 .br-level{transition:transform .52s ease}
@media(prefers-reduced-motion:reduce){.br1500 .br-level{transition:none}}
.noanim .br1500 .br-level{transition:none}
.br1500 .lcdbg{fill:#101114}
.br1500 .lcd,.br1500 .lcds{fill:#e6e8ed}
.br-meter{color:#e6e8ed}
.br-level{transform-origin:0 50%;transform-box:fill-box;transform:scaleX(var(--bat))}
.no-charge .br-meter,.unavailable .br-meter,.offline .br-meter{display:none}
.on_battery .br-meter{color:#ffbc63}.low_battery .br-meter{color:#ef6169}
.ups-range-model.unavailable .mains,.ups-range-model.unavailable .dev{opacity:.4}
.ups-range-model.unavailable .cut{opacity:0}
.ups-range-model.unavailable .lcdbg{fill:#17191a}
.ups-range-model.unavailable .lcd,.ups-range-model.unavailable .lcds{fill:#7b7e80}
.ups-range-model.unavailable .ups-state-marker{fill:#777;animation:none}
@media(prefers-reduced-motion:reduce){.ups-range-model *{animation:none!important}}
${UF.css}/* UniFi: blue status light, flashing on battery, red when the battery is low; the charge on five lights or in the battery drawn beside it */
.uf .led{fill:var(--ledc,#2f9bff);filter:drop-shadow(0 0 2px var(--ledc,#2f9bff))}.uf .ledglow{fill:var(--ledc,#2f9bff);opacity:.75;filter:blur(1.6px)}
.uf.on_battery :is(.led,.ledglow){animation:upblink 1s steps(2) infinite}.uf.low_battery :is(.led,.ledglow){--ledc:#ff3b30;animation:upblink .5s steps(2) infinite}
.uf .ld{fill:#c3c9d0}.uf .ld.on{fill:#2f9bff;filter:drop-shadow(0 0 1.5px #2f9bff)}.uf.lowbat .ld.on{fill:#ff3b30}
.uf .batb{fill:none;stroke:var(--secondary-text-color,#8d97a3);stroke-width:2}.uf .batt{fill:var(--secondary-text-color,#8d97a3)}.uf.nobat .batf{opacity:0}
.uf.online .lcdbg,.uf.charging .lcdbg{fill:#0d2f73}.uf.online .lcd,.uf.online .lcds,.uf.charging .lcd,.uf.charging .lcds{fill:#fff}.ufs .lcdbg{fill:#080b13!important}.ufs .lcd,.ufs .lcds{display:none}
.body{transition:filter .4s}.lost .body{filter:saturate(.6) brightness(.85)}.lit.lit .body{filter:none}.uf-gone .body{filter:grayscale(1) brightness(.62)}.lost .sock.sock.sock{opacity:.35}.lost .mains{opacity:.35}.lost .dev{opacity:.4}.lost .devled{fill:#4a4f56;animation:none}.lost .batf{opacity:.35}
.tw .cable{stroke:#3b4046;stroke-width:2.2}.tw .amp{stroke-width:1.1}.upsh{fill:#000;opacity:.55;filter:blur(1.6px)}.upsh.soft{opacity:.2;filter:blur(5px)}.tw .ld{fill:#c9cfd3}.tw .ledglow{filter:blur(2.6px);opacity:.38}
/* off the network: case dark, lights and screen out, red cross */
.dead.dead :is(.body,.btn){filter:saturate(.5) brightness(.36)}.dead.dead.dead.dead :is(.led,.ledglow,.ld,.mini,.pct){opacity:0!important;animation:none!important}.dead .batf,.dead .dev,.dead .sock.sock.sock.sock{opacity:.16}
/* UPS 2U and 2U Pro; the screen of the Pro stands larger above it */
.rk .cable{stroke:#3b4046;stroke-width:2.6}.rk .amp{stroke-width:1.3}.rk .ledglow{filter:blur(1.8px)}.sock.sock .hit{fill:transparent;stroke:none!important}
.pct{fill:none}.uprs{--fg:#fff;--bar:#2f7dff}.on_battery .uprs{--fg:#ffb84d;--bar:#ff9f1a}.low_battery .uprs{--fg:#ff6b5e;--bar:#ff3b30}.uprs text{fill:var(--fg)!important;text-anchor:end;font-family:system-ui,-apple-system,sans-serif}.uprs .lcd{font-size:15.5px}.uprs .lcds{font-size:8.4px;opacity:1}.uprs .lcds.st{text-anchor:start}
.uf .uprs .lcdbg{fill:url(#upscr)}.uf.on_battery .uprs .lcdbg{fill:#2b1c05}.uf.low_battery .uprs .lcdbg{fill:#37100c}.ufs .uprs .lcdbg{fill:#080b13!important}.uprs .batb{stroke:var(--fg);stroke-width:1.3}.uprs .batt{fill:var(--fg)}.uprs .batf{transform-origin:0 50%;transform:scaleX(var(--bat))}
.uprs .trk{fill:#35355f}.uprs .lbar{fill:var(--bar);transform-origin:7px 0;transform:scaleX(var(--load,0));transition:transform .8s}.nold .uprs .ldl{opacity:0}.nobat .uprs .ubat{opacity:.35}
.tl .t{fill:none;stroke:#4d4d80;stroke-width:.8}.sock.tl.on .t{fill:#1a6dff;stroke:none}.sock.tl.off .t{fill:#33335c;stroke:none}.sock.tl.gone .t{stroke-dasharray:none}.sock.tl.tl path{stroke:none;fill:#fff}.sock.tl.tl:is(.off,.gone) path{fill:#a9abc8}.uprs .tl text{fill:#fff!important;opacity:.75;font-size:5.6px;text-anchor:start}
.ufs .uprs :is(.tls,.rd,.ldl){opacity:.2}.dead .uprs :is(.tls,.rd,.ldl),.uf-gone .uprs :is(.tls,.rd,.ldl){opacity:0}
/* USP PDU Pro: the outlets above and on the case */
.pd .led{fill:none;stroke:var(--ledc,#3d6be0);stroke-width:.6}.pscr{transition:opacity .4s}.dead .pscr,.uf-gone .pscr{opacity:0}
.pd .uprs .lcd{text-anchor:start}.pd .uprs .lbar{transform-box:fill-box;transform-origin:0 50%}.over .pd .uprs{--bar:#ff3b30}.over .pd .uprs .lcd{fill:#ff8a80!important}
.pd .uprs .tl text{font-size:7.6px;font-weight:600;opacity:.95}.pd .uprs .tl .pw{font-size:6.6px;text-anchor:middle;opacity:1}.pd .sock.tl.off .t{fill:#34364f}.pd .sock.tl.pow .t{fill:#c97800}.pd .sock.tl.gone .t{stroke-dasharray:2 1.6}.pd .sock.tl.off text{opacity:.6!important}
.free{opacity:.3}.free .hit{fill:none}.free .t{fill:none;stroke:#4d4d80;stroke-width:.8}.free path{fill:#a9abc8}.free text{font:600 7.6px/1 system-ui,-apple-system,sans-serif;text-anchor:start!important}
.sock.cs .rim{fill:none;stroke-width:1.5}.sock.cs.on .rim{fill:none;stroke:#2f8dff}.sock.cs.on.pow .rim{stroke:#ffa31a}.sock.cs.off .rim{stroke:none;fill:#8c8c8c;fill-opacity:.42}.sock.cs.gone .rim{stroke:#d5d5d5;stroke-width:1.1;stroke-dasharray:3 2.4}.sock.cs .no{stroke:#ff4b3e;stroke-width:2.4}
.dead.dead .pd .sock.cs.cs.cs,.uf-gone .pd .sock.cs.cs.cs{opacity:0}
/* the line of the warnings is kept when there is nothing to say: the card never changes height */
.alert.line{display:block;height:17px;line-height:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sock{cursor:pointer}.sock rect{fill:none;stroke:#8d97a3;stroke-width:1.3}.sock path{fill:none;stroke:#8d97a3;stroke-width:1.4;stroke-linecap:round}
.sock.on rect{fill:color-mix(in srgb,#2fbf5b 28%,transparent);stroke:#2fbf5b}.sock.on path{stroke:#2fbf5b}.sock .use{fill:none;stroke:none}.sock.on.pow .use{fill:#ffb31a}
.sock .no{display:none}.sock.off .no{display:inline;stroke:var(--up-alert)}.sock.gone{opacity:.5}.sock.gone rect{stroke-dasharray:2 1.6}
`;

  /* UniFi UPS (Ubiquiti), all from the front: the tower, see TOWER, and the 2U models (442.4 × 87.4 mm), see RACK. The USP PDU Pro has no battery: see PDU.
     Without a screen or lights for it on the case, the charge is shown by the battery beside the UPS */
  const hidden = '<g style="display:none"><text id="uplcd">--</text><text id="uplcds">UPS</text></g>';
  const UNIFI = {
    unifi_ups_tower: { label: 'UniFi UPS Tower', tower: true },
    unifi_ups_2u: { label: 'UniFi UPS 2U', rack: true }, unifi_ups_2u_pro: { label: 'UniFi UPS 2U Pro', rack: true, pro: true },
    unifi_usp_pdu_pro: { label: 'UniFi USP PDU Pro', rack: true, pdu: true, also: ['usppdup', 'pdupro', 'powerdistributionpro'] },
  };
  const ufKey = (m) => { const n = String(m || '').toLowerCase().replace(/[^a-z0-9]/g, '').replace(/^unifi/, ''); return Object.keys(UNIFI).find((k) => k.replace(/^unifi|_/g, '') === n || (UNIFI[k].also || []).includes(n)); };
  const sockets = (n, x, y, cols, k = 1) => Array.from({ length: n }, (_, i) => `<g class="sock" data-i="${i}" transform="translate(${x + (i % cols) * 13.6 * k} ${y + Math.floor(i / cols) * 14 * k})${k === 1 ? '' : ` scale(${k})`}"><title></title><rect class="hit" x="-1" y="-1.2" width="13.6" height="14"/><rect width="11.6" height="11.6" rx="2.6"/><path d="M4 3.4V6M7.6 3.4V6M5.8 8.4V8.5"/><circle class="use" cx="10.4" cy="1.2" r="2.3"/><path class="no" d="M1.5 10.1L10.1 1.5"/></g>`).join('');
  /* UniFi UPS Tower, from the front: 99 × 288 mm, corners of 16 mm. Its two front edges are cut and hollowed, with three air slots in each hollow; a seam below the panel with
     the button. Ring around the button: state of the device; five points below it: the charge. In mm */
  const TOWER = () => {
    const H = 288, slots = [[25, 95], [104, 183], [192, 262]], shape = (x0, x1, r, q) => `M${x0} ${q}C${x0} ${q * .38} ${x0 + r * .38} 0 ${x0 + r} 0H${x1 - r}C${x1 - r * .38} 0 ${x1} ${q * .38} ${x1} ${q}V${H - q}C${x1} ${H - q * .38} ${x1 - r * .38} ${H} ${x1 - r} ${H}H${x0 + r}C${x0 + r * .38} ${H} ${x0} ${H - q * .38} ${x0} ${H - q}Z`;
    const side = `<path d="M1.6 271V19.6A3 3 0 0 1 7.4 19.6V271A2.9 2.9 0 0 1 1.6 271Z" fill="url(#uphol)"/><path d="M1.6 271V19.6A3 3 0 0 1 4.5 16.8" fill="none" stroke="#a3a8aa" stroke-width=".5"/><path d="M7.4 20V271" stroke="#fff" stroke-width=".5"/>${slots.map(([a, b]) => `<rect x="3.1" y="${a - .3}" width="3.1" height="${b - a + .6}" rx="1.5" fill="#cfd3d4"/><rect x="3.4" y="${a}" width="2.5" height="${b - a}" rx="1.25" fill="#8d9294"/><rect x="3.4" y="${a}" width="2.5" height="${b - a}" rx="1.25" fill="url(#uphex)"/>`).join('')}`;
    return `<g class="body"><defs><pattern id="uphex" width="1.7" height="1.9" patternUnits="userSpaceOnUse" x="3.8"><path d="M.5 .1L.95 .35V.95L.5 1.2L.05 .95V.35ZM1.35 1.05L1.8 1.3V1.9H.9V1.3ZM1.35 -.85L1.8 -.6V0L1.35 .25L.9 0V-.6Z" fill="#1d2022"/></pattern>
   <linearGradient id="upbd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c3c7c8"/><stop offset=".02" stop-color="#e0e3e4"/><stop offset=".5" stop-color="#dfe2e3"/><stop offset=".97" stop-color="#cfd3d3"/><stop offset="1" stop-color="#adb2b2"/></linearGradient><linearGradient id="uppl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7f8f9"/><stop offset=".33" stop-color="#f2f4f6"/><stop offset=".36" stop-color="#eff1f3"/><stop offset=".9" stop-color="#f1f3f4"/><stop offset="1" stop-color="#f7f8f9"/></linearGradient>
   <linearGradient id="uphol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9bebf"/><stop offset=".03" stop-color="#dadddd"/><stop offset=".9" stop-color="#dfe2e2"/><stop offset="1" stop-color="#fff"/></linearGradient><radialGradient id="updish" cx=".42" cy=".36" r=".7"><stop offset="0" stop-color="#e6eaec"/><stop offset=".7" stop-color="#f8f9f9"/><stop offset="1" stop-color="#fff"/></radialGradient></defs>
   <path d="${shape(0, 99, 17, 17)}" fill="url(#upbd)"/><path d="${shape(3.3, 95.7, 15.5, 18)}" fill="url(#uppl)"/>${side}<g transform="translate(99 0) scale(-1 1)">${side}</g><path d="${shape(.2, 98.8, 17, 17)}" fill="none" stroke="#a9aeb0" stroke-width=".4" opacity=".8"/>
   <path d="M7.6 99.6H91.4V101.8H7.6Z" fill="#fdfdfd"/><path d="M7.6 102.1H91.4" stroke="#b4b9bb" stroke-width=".6"/><path d="M0 99.8L7.6 99.3H91.4L99 99.8" fill="none" stroke="#7f8588" stroke-width=".45"/>
   <g fill="none" stroke="#a3a9ad" transform="translate(49.5 268) scale(.68) translate(-53 -268)"><path d="M45.8 265.6H44.8A1.2 1.2 0 0 0 43.6 266.8V269.2A1.2 1.2 0 0 0 44.8 270.4H45.6M49.6 265.6H50.6A1.2 1.2 0 0 1 51.8 266.8V269.2A1.2 1.2 0 0 1 50.6 270.4H49.4M52.9 267V269" stroke-width=".7" transform="translate(-1.6 0)"/><path d="M46.6 265.2L44.6 268.2H47.4L45.6 270.8" stroke-width=".6"/><text x="52.6" y="270.2" fill="#a3a9ad" stroke="none" style="font:500 5.4px/1 system-ui,-apple-system,sans-serif">UPS</text></g></g>
  <g class="btn" transform="translate(49.5 48.7)"><path class="ledglow" fill-rule="evenodd" d="M-12.4 0a12.4 12.4 0 1 0 24.8 0a12.4 12.4 0 1 0 -24.8 0ZM-7.5 0a7.5 7.5 0 1 1 15 0a7.5 7.5 0 1 1 -15 0Z"/><circle r="9.4" fill="#d5dadc"/><circle class="led" r="8.6" style="fill:none;stroke:var(--ledc,#2f9bff);stroke-width:1.35"/><circle r="7.9" fill="url(#updish)"/><path d="M0 -3V.2M-1.9 -1.8A2.7 2.7 0 1 0 1.9 -1.8" fill="none" stroke="#a9aeb2" stroke-width=".7" stroke-linecap="round"/></g>
  <g id="upleds">${[-2, -1, 0, 1, 2].map((i) => `<circle class="ld" cx="${49.5 + i * 4.2}" cy="78.4" r="1"/>`).join('')}</g>${hidden}`;
  };
  // the tower and, small beside it: the socket, the battery, the outlets and the devices it protects
  const tower = (label, n) => {
    const S = .715, X = 57, Y = 8;
    return `
<svg viewBox="0 0 270 226" role="img" aria-label="${esc(label)}" class="tw" text-rendering="geometricPrecision">
 <ellipse class="upsh soft" cx="${X + 49.5 * S}" cy="214" rx="40" ry="4.4"/><ellipse class="upsh" cx="${X + 49.5 * S}" cy="213.8" rx="27" ry="1.5"/>
 ${wire('M246 52V66Q246 74 238 74H120')}${wire('M120 184H170Q178 184 178 188V188Q178 192 184 192H199', true)}${wire('M120 178H176Q184 178 184 184V199Q184 206 191 206H240Q246 206 246 200V196', true)}
 <g class="mains"><rect x="233" y="20" width="26" height="32" rx="4.5" fill="#eef1f4" stroke="#b9c1c8"/><circle cx="246" cy="36" r="8.6" fill="#dfe4e8" stroke="#b9c1c8" stroke-width=".8"/><circle cx="242.8" cy="36" r="1.5" fill="#5b636b"/><circle cx="249.2" cy="36" r="1.5" fill="#5b636b"/></g><g class="cut"><path d="M235 50L257 22" stroke="#e53935" stroke-width="2.6" stroke-linecap="round"/></g>
 <g class="ubat"><rect class="batt" x="205" y="20" width="7" height="3.4" rx="1"/><rect class="batb" x="200" y="23" width="17" height="29" rx="3"/><rect class="batf" x="202.4" y="25.4" width="12.2" height="24.2" rx="1.4"/></g>
 <g transform="translate(204 86)">${sockets(n, 0, 0, 4)}</g>
 <g class="dev"><path d="M202 184V175M224 184V175" stroke="#9aa3ab" stroke-width="1.5" stroke-linecap="round"/><rect x="197" y="184" width="32" height="12" rx="2.6" fill="#e6e9ec" stroke="#aeb6bd" stroke-width=".8"/>${[202, 206, 210].map((x) => `<circle class="devled" cx="${x}" cy="190" r="1.1"/>`).join('')}</g>
 <g class="dev"><rect x="236" y="164" width="22" height="32" rx="2.6" fill="#2f343a" stroke="#6a727a" stroke-width=".8"/>${[168, 175.5, 183].map((y) => `<rect x="239" y="${y}" width="16" height="5.4" rx="1" fill="#444b53"/><circle class="devled" cx="252.4" cy="${y + 2.7}" r=".9"/>`).join('')}</g>
 <g transform="translate(${X} ${Y}) scale(${S})">${TOWER()}</g><g transform="translate(-20 -6)"><path class="beep" d="M150 48 q5 6 0 12"/><path class="beep" d="M155 44 q7 10 0 20"/></g>${UF.chip(X + 88 * S, 17, X + 11 * S, 17, .85)}
</svg>`;
  };
  /* UniFi UPS 2U and 2U Pro, from the front, in mm: cut upper edge, a light strip with five air openings, grey strip with five more at the foot; button in a ring of light.
     The Pro has a touch screen of 91 × 22 mm in the middle */
  const RACK = (pro) => {
    const slot = [20.9, 102, 183.1, 264.2, 345.3], c = pro ? ['#d6d6d6', '#cbcbcb', '#8f8f8f', '#7f7f7f', '#fbfbfb', '#a2a2a2', '#1fa4ff'] : ['#bfbfbf', '#b0b0b0', '#787878', '#6b6b6b', '#dedede', '#8a8a8a', '#5080ff'];
    return `<g class="body"><defs><linearGradient id="upk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[1]}"/><stop offset=".2" stop-color="${c[0]}"/><stop offset=".95" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient><linearGradient id="upkt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[2]}"/><stop offset="1" stop-color="${c[3]}"/></linearGradient><linearGradient id="upks" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[5]}"/><stop offset=".45" stop-color="#8a8a8a"/><stop offset="1" stop-color="#5a5a5a"/></linearGradient><linearGradient id="upkd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3a3a" stop-opacity="0"/><stop offset=".45" stop-color="#2a2a2a"/><stop offset="1" stop-color="#0c0c0c"/></linearGradient><linearGradient id="upkf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4a4a"/><stop offset=".45" stop-color="#8d8d8d"/><stop offset="1" stop-color="#cdcdcd"/></linearGradient><linearGradient id="upkb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a4a4a4"/><stop offset="1" stop-color="#dddddd"/></linearGradient><linearGradient id="upke" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a4a4a" stop-opacity=".75"/><stop offset=".004" stop-color="#4a4a4a" stop-opacity="0"/><stop offset=".996" stop-color="#4a4a4a" stop-opacity="0"/><stop offset="1" stop-color="#4a4a4a" stop-opacity=".75"/></linearGradient></defs>
   <path d="M2.6 0H439.8Q440.8 0 441 .9L442.4 4.6V85.4Q442.4 87.4 440.4 87.4H2Q0 87.4 0 85.4V4.6L1.4 .9Q1.6 0 2.6 0Z" fill="url(#upk)"/>
   <path d="M2.6 0H439.8Q440.8 0 441 .9L442.2 4H430.8C427.6 3 424.6 2.2 421.4 2.2H21C17.8 2.2 14.8 3 11.6 4H.2L1.4 .9Q1.6 0 2.6 0Z" fill="url(#upkt)"/><path d="M.4 4.5H11.8M430.6 4.5H442" stroke="#fff" stroke-width=".9" opacity=".85"/>
   <path d="M11.6 4.2C14.8 3 17.8 2.2 21 2.2H421.4C424.6 2.2 427.6 3 430.8 4.2C427.6 9.6 424.2 11.7 420.4 11.7H22C18.2 11.7 14.8 9.6 11.6 4.2Z" fill="${c[4]}"/><path d="M22 11.8H420.4" stroke="#8d8d8d" stroke-width=".3" opacity=".6"/>
   ${slot.map((x) => `<rect x="${x}" y="4.2" width="76.7" height="5.6" rx="2.8" fill="url(#upks)"/><path d="M${x + 4.8} 9.8V7.2H${x + 72}V9.8Z" fill="url(#upkd)"/>${[27.4, 50.3].map((d) => `<path d="M${x + d - .5} 9.8L${x + d - .15} 7.4H${x + d + .15}L${x + d + .5} 9.8Z" fill="#b5b5b5"/>`).join('')}<path d="M${x + 2.6} 4.3H${x + 74}" stroke="#5a5a5a" stroke-width=".25"/>`).join('')}
   <path d="M11.6 81.6C14.8 77 18.2 75 22 75H420.4C424.2 75 427.6 77 430.8 81.6V84.2H11.6Z" fill="${pro ? '#969696' : '#8b8b8b'}"/><path d="M22 75H420.4" stroke="#6f6f6f" stroke-width=".35"/>${slot.map((x) => `<rect x="${x}" y="76.9" width="76.7" height="5.6" rx="2.8" fill="url(#upkf)"/><path d="M${x + 3} 82.4H${x + 73.7}" stroke="#e2e2e2" stroke-width=".35"/>`).join('')}
   <path d="M0 81.7H11.6C14.8 83.4 17.8 84.2 21 84.2H421.4C424.6 84.2 427.6 83.4 430.8 81.7H442.4V85.4Q442.4 87.4 440.4 87.4H2Q0 87.4 0 85.4Z" fill="url(#upkt)"/><path d="M.3 81.6H11.6" stroke="#fff" stroke-width=".35" opacity=".5"/><path d="M0 4.6H442.4V86H0Z" fill="url(#upke)"/>
   <circle cx="20.8" cy="43.1" r="8.7" fill="#777"/><circle cx="20.8" cy="43.1" r="8.5" fill="#d3d3d3"/><circle cx="20.8" cy="43.1" r="6.9" fill="url(#upkb)"/><path d="M14.2 45A6.9 6.9 0 0 0 27.4 45" fill="none" stroke="#fff" stroke-width=".4"/><path d="M20.8 40.2V43.2M18.9 41.3A2.8 2.8 0 1 0 22.7 41.3" fill="none" stroke="#6d6d6d" stroke-width=".75" stroke-linecap="round"/>
   <g fill="none" stroke="#7f7f7f" stroke-width=".45"><path d="M34.7 41.3H33.6A.9 .9 0 0 0 32.7 42.2V44A.9 .9 0 0 0 33.6 44.9H34.2M37 41.3H37.9A.9 .9 0 0 1 38.8 42.2V44A.9 .9 0 0 1 37.9 44.9H36.5M39.5 42.4V43.8"/><path d="M36.2 40.9L34.4 43.3H36.6L35 45.5" stroke-width=".4"/></g><text x="40.9" y="44.3" fill="#7f7f7f" style="font:600 3.4px/1 system-ui,-apple-system,sans-serif">UPS${pro ? '<tspan font-weight="400"> Pro</tspan>' : ''}</text>
   ${pro ? '<rect x="174.7" y="31.6" width="91.7" height="23" rx="2.8" fill="#f1f1f1"/><rect x="175" y="31.9" width="91.1" height="22.4" rx="2.5" fill="#131318"/>' : ''}</g>
  ${pro ? '<g class="mini uprs" transform="translate(175 31.9) scale(.39956 .4)"></g>' : ''}<path class="ledglow" fill-rule="evenodd" d="M10.6 43.1a10.2 10.2 0 1 0 20.4 0a10.2 10.2 0 1 0 -20.4 0ZM14 43.1a6.8 6.8 0 1 1 13.6 0a6.8 6.8 0 1 1 -13.6 0Z"/><circle class="led" cx="20.8" cy="43.1" r="7.7" style="fill:none;stroke:var(--ledc,${c[6]});stroke-width:1.6"/>`;
  };
  /* USP PDU Pro, from the front, in mm: 2U with its ears, 482.6 × 87.4. Outlets 1 to 4 are USB-C, 5 to 16 the row lying on its side, 17 to 20 stand below it; three network ports, reset.
     at: number of each outlet in the list of the card; the frame around an outlet on the case shows its state, see also PDUSVG */
  const PDU = (at) => {
    const row = Array.from({ length: 12 }, (_, i) => 71.8 + i * 27.52), low = [85.2, 177, 268.3, 360.1], usb = [[29.8, 8.4], [29.8, 25], [43.8, 8.4], [43.8, 25]], jack = 'M2.1 9.9V4H4.9V2.2L6 .9H9.4L10.6 2.2V4H14V9.9Z';
    const hole = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#010101"/><path d="M${x + .3} ${y + h + .3}H${x + w + .4}V${y + .5}" fill="none" stroke="#7d7d7d" stroke-width=".8"/>`, slot = (x, y) => `M${x + 3.55} ${y}H${x + 8.45}A3.55 3.55 0 0 1 ${x + 8.45} ${y + 7.1}H${x + 3.55}A3.55 3.55 0 0 1 ${x + 3.55} ${y}Z`;
    const print = (x, y, n) => `<text x="${x - .6}" y="${y}" text-anchor="end">${n}</text><circle cx="${x + 1.9}" cy="${y - 1.15}" r="1.35" fill="none" stroke="#4a4a4a" stroke-width=".4"/><path d="M${x + 1.9} ${y - 2.9}V${y - 1.1}" stroke="#3c3c3c" stroke-width=".5"/>`;
    const face = (x, y, i, body) => `<rect x="${x}" y="${y}" width="27.3" height="27.4" rx=".9" fill="#030303"/><path d="M${x + .4} ${y + 26.6}V${y + .5}H${x + 26.6}" fill="none" stroke="#6c6c6c" stroke-width=".7"/><rect x="${x + .8}" y="${y + .9}" width="25.4" height="25.6" fill="url(#uppo)"/><g transform="translate(${x} ${y})">${body}</g>`;
    const lying = `${hole(3.4, 5, 9.3, 4.6)}${hole(2.6, 17.8, 10.7, 4.5)}<path d="M23.4 9.8H20A3.85 3.85 0 0 0 20 17.5H23.4Z" fill="#010101"/><path d="M19.6 17.8H23.7V10.2" fill="none" stroke="#8c8c8c" stroke-width=".8"/>`, upright = `${hole(5.6, 2.9, 3.4, 10)}${hole(18.2, 3.7, 3.5, 8.4)}<path d="M10.3 23.2V19.8A3.45 3.45 0 0 1 17.2 19.8V23.2Z" fill="#010101"/><path d="M10.6 23.5H17.5V18.8" fill="none" stroke="#8c8c8c" stroke-width=".8"/>`;
    const rj = (x, y, flip) => `<g transform="translate(${x} ${y})${flip ? ' translate(0 11) scale(1 -1)' : ''}"><path d="${jack}" fill="#020202"/><path d="M10.9 1V3.7H14.5V9.8" fill="none" stroke="#c9c9c9" stroke-width=".45"/><rect x="11.8" y=".7" width="3.2" height="1.3" rx=".3" fill="#dedede"/></g>`;
    const mark = (n, x, y, w, h, X, Y, W, H, r) => { const i = at.indexOf(n); return i < 0 ? '' : `<g class="sock cs" data-c="cs " data-i="${i}"><title></title><rect class="hit" x="${X}" y="${Y}" width="${W}" height="${H}"/><rect class="rim" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>${n > 4 ? `<circle class="use" cx="${x + w - 3.6}" cy="${y + 3.6}" r="2.6"/>` : ''}<path class="no" d="M${x + w * .14} ${y + h * .86}L${x + w * .86} ${y + h * .14}"/></g>`; };
    return `<g class="body"><defs><linearGradient id="uppb" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="482.6" y2="0"><stop offset="0" stop-color="#b4b4b4"/><stop offset=".29" stop-color="#b1b1b1"/><stop offset=".51" stop-color="#a7a7a7"/><stop offset=".71" stop-color="#8d8d8d"/><stop offset=".84" stop-color="#777"/><stop offset="1" stop-color="#5d5d5d"/></linearGradient><linearGradient id="uppo" gradientUnits="userSpaceOnUse" x1="70" y1="0" x2="402" y2="0"><stop offset="0" stop-color="#363636"/><stop offset=".5" stop-color="#2a2a2a"/><stop offset="1" stop-color="#171717"/></linearGradient><radialGradient id="upps" cx=".5" cy=".5" r=".72"><stop offset="0" stop-color="#0d0a6e"/><stop offset=".55" stop-color="#05023a"/><stop offset="1" stop-color="#060114"/></radialGradient></defs>
   <path fill-rule="evenodd" d="M2.5 0H17.6V87.4H2.5A2.5 2.5 0 0 1 0 84.9V2.5A2.5 2.5 0 0 1 2.5 0Z${slot(2.5, 1.8)}${slot(2.5, 78.5)}M465 0H480.1A2.5 2.5 0 0 1 482.6 2.5V84.9A2.5 2.5 0 0 1 480.1 87.4H465Z${slot(468, 1.8)}${slot(468, 78.5)}" fill="url(#uppb)"/><path d="M.4 84V3.2M3 .3H17.4M465.4 .3H479.6" stroke="#fff" stroke-width=".4" opacity=".35"/>
   <rect x="17.4" y=".3" width="2.2" height="86.9" fill="#444"/><rect x="19.4" y=".4" width="443" height="87" fill="url(#uppb)"/><path d="M19.8 .8H462" stroke="#5f5f5f" stroke-width=".7" opacity=".7"/><path d="M19.7 87V1.4" stroke="#d2d2d2" stroke-width=".5"/><path d="M19.4 87.1H462.4" stroke="#4d4d4d" stroke-width=".8"/><rect x="462" y=".4" width="1.7" height="87" fill="#232323"/><rect x="463.7" y=".3" width="1.6" height="86.9" fill="#8f8f8f"/>
   ${usb.map(([x, y]) => `<rect x="${x}" y="${y}" width="3.9" height="9.5" rx="1.95" fill="#4c4c4c"/><path d="M${x + 3.9} ${y + 2.4}V${y + 7.5}A1.95 1.95 0 0 1 ${x + 1.2} ${y + 9.4}" fill="none" stroke="#e0e0e0" stroke-width=".4"/><rect x="${x + 1.25}" y="${y + 1.3}" width="2.3" height="7.1" rx="1.1" fill="#a2a2a2"/><rect x="${x + 2.05}" y="${y + 2.1}" width=".85" height="5.5" rx=".4" fill="#585858"/>`).join('')}
   ${row.map((x) => face(x, 8.1, 0, lying)).join('')}${low.map((x) => face(x, 52.1, 0, upright)).join('')}
   <g fill="#4a4a4a" style="font:500 3.2px/1 system-ui,-apple-system,sans-serif">${usb.map(([x, y], i) => `<text x="${x - 1.5}" y="${y + 5.9}" text-anchor="end">${i + 1}</text>`).join('')}${row.map((x, i) => print(x + 13.6, 40, i + 5)).join('')}${low.map((x, i) => print(x + 13.6, 84, i + 17)).join('')}<text x="36.2" y="82.6" text-anchor="middle" style="font-size:3px"><tspan font-weight="700">USP</tspan><tspan fill="#666"> PDU Pro</tspan></text><g fill="#333">${[[51.6, 22], [84, 23]].map(([y, n]) => `<text x="430.8" y="${y}" text-anchor="end">${n}</text><circle cx="433.3" cy="${y - 1.15}" r="1.6"/>`).join('')}<text x="409.6" y="84" text-anchor="middle">21</text><circle cx="447.6" cy="82.8" r=".95" fill="#111"/><text x="450" y="83.9" style="font-size:2.9px">RESET</text></g></g>
   <circle cx="432.9" cy="21.9" r="2.1" fill="#0a0a0a"/><path d="M431.7 27.9V26.6A1.2 1.2 0 0 1 434.1 26.6V27.9" fill="none" stroke="#3c3c3c" stroke-width=".7"/>
   <rect x="401.2" y="65.4" width="16.7" height="13.6" fill="#a0a0a0" stroke="#4e4e4e" stroke-width=".5"/>${rj(401.7, 66.1)}<rect x="424.3" y="53.5" width="17.2" height="25.9" fill="#8f8f8f"/><path d="M424.5 79.4V53.6H441.4" fill="none" stroke="#111" stroke-width=".7"/><path d="M424.6 79.4H441.5V54" fill="none" stroke="#505050" stroke-width=".5"/>${rj(424.9, 53.9)}${rj(424.9, 68.2, true)}
   <rect x="24.6" y="54.2" width="23.2" height="23.3" rx="1.8" fill="#04010f"/></g><g class="pscr"><rect class="scr" x="24.6" y="54.2" width="23.2" height="23.3" rx="1.8" fill="url(#upps)"/><path class="led" d="M36.2 54.4V60.1M36.2 71.5V77.3M24.8 65.8H30.5M41.9 65.8H47.6M30.5 65.8A5.7 5.7 0 1 1 41.9 65.8A5.7 5.7 0 1 1 30.5 65.8"/><g class="ic" fill="#fff"><circle cx="36.2" cy="65.8" r="2.8"/><rect x="27.4" y="56.8" width="4" height="3.7" rx=".9"/><path d="M41.4 58.2L43 56.9H44.4L45 58H45V60.6H41.4Z"/><circle cx="29.4" cy="72.8" r="2"/><circle cx="43.2" cy="72.8" r="2"/></g><g fill="#1a2bb0"><path d="M28.4 58.8A1.05 1.05 0 0 1 30.4 58.8V59.3H28.4Z"/><circle cx="29.4" cy="72.8" r="1.15"/><circle cx="43.2" cy="72.8" r="1.15" fill="#39a9c9"/></g></g>
   ${row.map((x, i) => mark(i + 5, x + .7, 8.8, 25.9, 26, x, .4, 27.52, 43.6, 1.2)).join('')}${low.map((x, i) => mark(i + 17, x + .7, 52.8, 25.9, 26, x - 8, 44.4, 43.3, 42.6, 1.2)).join('')}${usb.map(([x, y], i) => mark(i + 1, x - .7, y - .7, 5.3, 10.9, x - 5.1, i % 2 ? 21.5 : 4.8, 14, 16.7, 2.6)).join('')}`;
  };
  const wire = (d, out) => `<path class="cable" d="${d}"/><path class="amp${out ? ' out' : ''}" d="${d}"/>`;
  /* USP PDU Pro: above the case all its outlets again by number, large enough to read and to press (25 px on a phone); its power against the limit beside them.
     Without outlets in the list only the power is there */
  const PDUSVG = (label, at) => {
    const tile = (n) => { const i = at.indexOf(n), x = 1.7 + (n < 5 ? n - 1 : n < 15 ? n - 5 : n - 15) * 25.1, y = n < 5 ? 2.5 : n < 15 ? 29.5 : 56.5; return `<g class="${i < 0 ? 'free' : 'sock tl'}"${i < 0 ? '' : ` data-i="${i}"`} transform="translate(${x} ${y})"><title></title><rect class="hit" x="-.7" y="-1.2" width="25.1" height="27"/><rect class="t" x=".2" y=".2" width="23.4" height="24.2" rx="2.4"/>${n < 5 ? '<path fill-rule="evenodd" d="M7.3 14.2A2.7 2.7 0 0 1 10 11.5H15A2.7 2.7 0 0 1 15 17.9H10A2.7 2.7 0 0 1 7.3 15.2ZM10 13.6A1.1 1.1 0 0 0 10 15.8H15A1.1 1.1 0 0 0 15 13.6Z" transform="translate(.4 1.6)"/>' : '<path d="M14.4 3H15.9V7H14.4ZM19 3H20.5V6.6H19ZM16.3 8.6H18.6V11.6H16.3Z"/>'}<text x="2.2" y="10">${n}</text>${n < 5 ? '' : '<text class="pw" x="11.9" y="21.4"></text>'}</g>`; };
    return `
<svg viewBox="0 0 270 170" role="img" aria-label="${esc(label)}" class="rk pd" text-rendering="geometricPrecision">
 <ellipse class="upsh soft" cx="135" cy="160" rx="126" ry="4"/><ellipse class="upsh" cx="135" cy="158.4" rx="129" ry="1.3"/>
 <g class="uprs" transform="translate(8 9)"><defs><linearGradient id="upscr" x1="0" y1="0" x2="1" y2=".35"><stop offset="0" stop-color="#14163a"/><stop offset=".55" stop-color="#03034c"/><stop offset="1" stop-color="#020225"/></linearGradient></defs><rect x="-1.4" y="-1.4" width="256.8" height="87.3" rx="7" fill="#7d8289" opacity=".6"/><rect class="lcdbg" width="254" height="84.5" rx="6"/>
  <g class="tls">${at.length ? Array.from({ length: 20 }, (_, i) => tile(i + 1)).join('') : ''}</g><g${at.length ? '' : ' transform="translate(-51 13)"'}><g class="rd"><text class="lcd" id="uplcd" x="107" y="20"></text><text class="lcds" id="uplcds" x="249" y="20"></text></g>
  <g class="ldl"${at.length ? '' : ' transform="translate(0 -24)"'}><rect class="trk" x="${at.length ? 158 : 107}" y="67" width="${at.length ? 64 : 115}" height="4.4" rx="2.2"/><rect class="lbar" x="${at.length ? 158 : 107}" y="67" width="${at.length ? 64 : 115}" height="4.4" rx="2.2"/><text class="lcds" id="uplw" x="249" y="72.3"></text></g></g><g class="big"><g class="ufchip" transform="translate(127 42.2) scale(1.9)"><circle r="11"/><path/></g></g></g>
 <g transform="translate(4 108.6) scale(.5429)">${PDU(at)}</g>${UF.chip(0, 0, 14, 108, .85).replace(/^<g class="ufchip"[^]*?<\/g>/, '')}
</svg>`;
  };
  // Outlets keep the number at the end of their entity (switch.pdu_outlet_12, switch.pdu_usb_outlet_2); the others, renamed, get the free numbers in the order of the list
  const outletNo = (ids) => { const at = ids.map((e) => +(/outlet_(\d+)$/.exec(String(e)) || [])[1]).map((v, i, all) => (v >= 1 && v <= 20 && all.indexOf(v) === i ? v : 0)), free = Array.from({ length: 20 }, (_, i) => i + 1).filter((v) => !at.includes(v)); return at.map((v) => v || free.shift()); };
  // Its USB outlets have no power sensor: each sensor is found by the name of its switch (switch.pdu_outlet_5, sensor.pdu_outlet_5_outlet_power), else by the order of the list
  const outletPower = (ids, pw) => { const own = ids.map((e) => pw.find((p) => String(p).split('.')[1]?.startsWith(`${String(e).split('.')[1]}_`))); return own.some(Boolean) ? own : pw; };
  const UFSVG = (label, m, n, outs) => {
    if (m.tower) return tower(label, n);
    if (m.pdu) return PDUSVG(label, outletNo(outs));
    const plug = `<g class="mains"><rect width="26" height="32" rx="4.5" fill="#eef1f4" stroke="#b9c1c8"/><circle cx="13" cy="16" r="8.6" fill="#dfe4e8" stroke="#b9c1c8" stroke-width=".8"/><circle cx="9.8" cy="16" r="1.5" fill="#5b636b"/><circle cx="16.2" cy="16" r="1.5" fill="#5b636b"/></g><g class="cut"><path d="M2 30L24 2" stroke="#e53935" stroke-width="2.6" stroke-linecap="round"/></g>`;
    // outlets on the screen, numbered as on the device; eight in two rows of four, or up to fourteen in two rows of seven
    const cols = n > 8 ? 7 : 4, tiles = Array.from({ length: n }, (_, i) => `<g class="sock tl" data-i="${i}" transform="translate(${7 + (i % cols) * 21} ${3.4 + Math.floor(i / cols) * 21})"><title></title><rect class="hit" x="-1" y="-1.5" width="21" height="21"/><rect class="t" x=".4" y=".4" width="18.2" height="17.2" rx="2"/><path d="M7.3 5.4H8.7V9H7.3ZM11.7 5.4H13.1V9H11.7ZM9.2 10.6H11.2V13H9.2Z"/><text x="1.6" y="15.8">${i + 1}</text><circle class="use" cx="15.6" cy="3.4" r="1.7"/></g>`).join('');
    const screen = `<g class="uprs" transform="translate(38 30)"><defs><linearGradient id="upscr" x1="0" y1="0" x2="1" y2=".25"><stop offset="0" stop-color="#14163a"/><stop offset=".55" stop-color="#03034c"/><stop offset="1" stop-color="#020225"/></linearGradient></defs><rect x="-1.4" y="-1.4" width="230.8" height="58.8" rx="7" fill="#7d8289" opacity=".6"/>
  <g id="upscn"><rect class="lcdbg" width="228" height="56" rx="6"/><g class="tls">${tiles}</g>
   <g class="rd"${n ? '' : ' transform="translate(-45 0)"'}><g class="ubat"><rect class="batb" x="155.2" y="7" width="19" height="12.5" rx="2.6"/><rect class="batt" x="175.4" y="10.8" width="2" height="5" rx=".8"/><rect class="batf" x="157.2" y="9" width="15" height="8.5" rx="1.2"/></g><text class="lcd" id="uplcd" x="222" y="19">--</text><text class="lcds" id="uplcds" x="222" y="33">UPS</text></g>
   <g class="ldl"><rect class="trk" x="7" y="47.6" width="60" height="3" rx="1.5"/><rect class="lbar" x="7" y="47.6" width="60" height="3" rx="1.5"/><text class="lcds st" id="uplw" x="72" y="52"></text></g><g class="big"><g class="ufchip" transform="translate(114 28) scale(1.7)"><circle r="11"/><path/></g></g></g><path d="M6 0H140L84 56H6A6 6 0 0 1 0 50V6A6 6 0 0 1 6 0Z" fill="#fff" opacity=".06" pointer-events="none"/></g>`;
    const devs = `<g class="dev"><path d="M218 74V65M238 74V65" stroke="#9aa3ab" stroke-width="1.5" stroke-linecap="round"/><rect x="213" y="74" width="30" height="12" rx="2.6" fill="#e6e9ec" stroke="#aeb6bd" stroke-width=".8"/>${[218, 222, 226].map((x) => `<circle class="devled" cx="${x}" cy="80" r="1.1"/>`).join('')}</g><g class="dev"><rect x="246" y="54" width="20" height="32" rx="2.6" fill="#2f343a" stroke="#6a727a" stroke-width=".8"/>${[58, 65.5, 73].map((y) => `<rect x="249" y="${y}" width="14" height="5.4" rx="1" fill="#444b53"/><circle class="devled" cx="260.4" cy="${y + 2.7}" r=".9"/>`).join('')}</g>`;
    return `
<svg viewBox="0 0 270 170" role="img" aria-label="${esc(label)}" class="rk" text-rendering="geometricPrecision">
 <ellipse class="upsh soft" cx="135" cy="162.4" rx="126" ry="4"/><ellipse class="upsh" cx="135" cy="161" rx="129" ry="1.3"/>
 ${wire(`M17 ${m.pro ? 74 : 82}V110`)}${m.pro ? screen : `${wire('M228 110V86', true)}${wire('M256 110V86', true)}<g class="ubat"><rect class="batt" x="44" y="50" width="7" height="3.4" rx="1"/><rect class="batb" x="39" y="53" width="17" height="29" rx="3"/><rect class="batf" x="41.4" y="55.4" width="12.2" height="24.2" rx="1.4"/></g>${sockets(n, 63 + (147 - (n > 7 ? Math.ceil(n / 2) : n) * 21.08) / 2, n > 7 ? 40 : 56, n > 7 ? Math.ceil(n / 2) : 7, 1.55)}${devs}`}<g transform="translate(4 ${m.pro ? 42 : 50})">${plug}</g>
 <g transform="translate(4 109) scale(.5922)">${RACK(m.pro)}</g>${m.pro ? '' : hidden}<g transform="translate(${m.pro ? -119 : -108} ${m.pro ? 82 : 82})"><path class="beep" d="M150 48 q5 6 0 12"/><path class="beep" d="M155 44 q7 10 0 20"/></g>${UF.chip(254, 110, 16, 110, .85).replace(m.pro ? /^<g class="ufchip"[^]*?<\/g>/ : '', '')}
</svg>`;
  };

  // Photo détourée du CyberPower VP1000ELCD (172 × 300, fond transparent) : modèle « cyberpower_vp1000 »
  const IMG_VP1000 = window.__acImg("ups",0);

  // Photo détourée de l'APC Back-UPS 950 (230 × 300, fond transparent) : modèle « apc_bx950 »
  const IMG_APC950 = window.__acImg("ups",1);

  // Photos détourées des Eaton 5SC (tour à écran) et 3S (multiprise), fond transparent : modèles « eaton_5sc » et « eaton_3s »
  const IMG_5SC = window.__acImg("ups",2);
  const IMG_3S = window.__acImg("ups",3);

  // Original SVG front elevations; fixed OEM finishes, not simulated hardware LEDs.
  // Model geometry and protocol references: docs/cards/ups.md.
  // Eaton's tower manual gives D × W × H. All four fronts are 150 × 210 mm.
  const SC_RACK = {eaton_5sc1000ir:405, eaton_5sc1500ir:405, eaton_5sc2200irt:522, eaton_5sc3000irt:647};
  const isSCRack = model => Object.hasOwn(SC_RACK, model);
  const SC_DEPTH = {eaton_5sc500i:240, eaton_5sc750i:340, eaton_5sc1000i:340, eaton_5sc1500i:410, ...SC_RACK};
  const isSC = model => Object.hasOwn(SC_DEPTH, model);
  const scFields = new Set(['type','model','view','name','language','labels','illustration_size','transparent','animations',
    'entity','entity_charge','entity_load','show_status','show_charge','show_load','show_tiles','grid_options']);
  const scReport = (hass,c) => {
    const read = (id,key) => {
      const s=hass.states[id], reg=hass.entities?.[id], device=hass.entities?.[c.entity]?.device_id;
      if (!id || !s || !id.startsWith('sensor.') || s.attributes?.assumed_state || s.attributes?.restored ||
          (reg?.platform && reg.platform!=='nut') || (reg?.translation_key && reg.translation_key!==key) ||
          (device && reg?.device_id && reg.device_id!==device)) return null;
      return s;
    };
    const pct = (id,key) => {
      const s=read(id,key), v=String(s?.state??'').trim();
      if (id===c.entity || c.entity_charge===c.entity_load || s?.attributes?.unit_of_measurement!=='%' ||
          !/^\d+(?:\.\d+)?$/.test(v) || !Number.isFinite(Number(v))) return NaN;
      return key==='battery_charge' && Number(v)>100 ? NaN : Number(v);
    };
    const codes=String(read(c.entity,'ups_status')?.state??'').trim().toUpperCase().split(/\s+/);
    const has=code=>codes.includes(code), alerts=[];
    let st='unavailable';
    // Require explicit NUT flags. Charge and load thresholds never generate faults.
    if (codes.every(code=>['OL','OB','OFF','CHRG','DISCHRG','LB','RB','OVER','TRIM','BOOST'].includes(code)) &&
        ['OL','OB','OFF'].filter(has).length===1 && !(has('CHRG') && has('DISCHRG'))) {
      st=has('OFF')?'offline':has('OL')?(has('CHRG')?'charging':'online'):(has('LB')?'low_battery':'on_battery');
      if (has('LB')) alerts.push('low_battery');
      if (has('RB')) alerts.push('replace_battery');
      if (has('OVER')) alerts.push('overload');
    }
    return {st,alerts,charge:pct(c.entity_charge,'battery_charge'),load:pct(c.entity_load,'ups_load'),vin:NaN};
  };
  const UPS_RANGE = {
    __proto__: null,
    apc_bx500mi: ['APC BX500MI', 'bx-compact', '#26282b'],
    apc_bx750mi: ['APC BX750MI', 'bx-small', '#26282b'],
    apc_bx950mi: ['APC BX950MI', 'bx-small', '#26282b'],
    apc_bx1200mi: ['APC BX1200MI', 'bx', '#26282b'],
    apc_bx1600mi: ['APC BX1600MI', 'bx', '#26282b'],
    apc_bx2200mi: ['APC BX2200MI', 'bx', '#26282b'],
    apc_bx750mi_fr: ['APC BX750MI-FR', 'bx-small', '#26282b'],
    apc_bx750mi_gr: ['APC BX750MI-GR', 'bx-small', '#26282b'],
    apc_bx750mi_az: ['APC BX750MI-AZ', 'bx-small', '#26282b'],
    apc_bx750mi_ms: ['APC BX750MI-MS', 'bx-small', '#26282b'],
    apc_bx950mi_fr: ['APC BX950MI-FR', 'bx-small', '#26282b'],
    apc_bx950mi_gr: ['APC BX950MI-GR', 'bx-small', '#26282b'],
    apc_bx950mi_az: ['APC BX950MI-AZ', 'bx-small', '#26282b'],
    apc_bx950mi_ms: ['APC BX950MI-MS', 'bx-small', '#26282b'],
    apc_bx1200mi_fr: ['APC BX1200MI-FR', 'bx', '#26282b'],
    apc_bx1200mi_gr: ['APC BX1200MI-GR', 'bx', '#26282b'],
    apc_bx1200mi_az: ['APC BX1200MI-AZ', 'bx', '#26282b'],
    apc_bx1200mi_ms: ['APC BX1200MI-MS', 'bx', '#26282b'],
    apc_bx1200mi_ar: ['APC BX1200MI-AR', 'bx', '#26282b'],
    apc_bx1600mi_fr: ['APC BX1600MI-FR', 'bx', '#26282b'],
    apc_bx1600mi_gr: ['APC BX1600MI-GR', 'bx', '#26282b'],
    apc_bx1600mi_az: ['APC BX1600MI-AZ', 'bx', '#26282b'],
    apc_bx1600mi_ms: ['APC BX1600MI-MS', 'bx', '#26282b'],
    apc_bx1600mi_ar: ['APC BX1600MI-AR', 'bx', '#26282b'],
    apc_bx2200mi_fr: ['APC BX2200MI-FR', 'bx', '#26282b'],
    apc_bx2200mi_gr: ['APC BX2200MI-GR', 'bx', '#26282b'],
    apc_bx2200mi_az: ['APC BX2200MI-AZ', 'bx', '#26282b'],
    apc_bx2200mi_ms: ['APC BX2200MI-MS', 'bx', '#26282b'],
    apc_bx2200mi_ar: ['APC BX2200MI-AR', 'bx', '#26282b'],
    apc_br1500gi: ['APC BR1500GI', 'br', '#202225'],
    apc_br650mi: ['APC BR650MI', 'br-mi-small', '#202225'],
    apc_br900mi: ['APC BR900MI', 'br-mi-small', '#202225'],
    apc_br1300mi: ['APC BR1300MI', 'br-mi-large', '#202225'],
    apc_br1600mi: ['APC BR1600MI', 'br-mi-large', '#202225'],
    apc_br1200si: ['APC BR1200SI', 'br-si', '#202225'],
    apc_br1600si: ['APC BR1600SI', 'br-si', '#202225'],
    apc_be500g2_uk: ['APC BE500G2-UK', 'strip', '#242628'],
    apc_be500g2_fr: ['APC BE500G2-FR', 'strip', '#242628'],
    apc_be500g2_gr: ['APC BE500G2-GR', 'strip', '#242628'],
    apc_be500g2_it: ['APC BE500G2-IT', 'strip', '#242628'],
    apc_be650g2_uk: ['APC BE650G2-UK', 'strip', '#242628'],
    apc_be650g2_fr: ['APC BE650G2-FR', 'strip', '#242628'],
    apc_be650g2_gr: ['APC BE650G2-GR', 'strip', '#242628'],
    apc_be650g2_it: ['APC BE650G2-IT', 'strip', '#242628'],
    apc_be850g2_uk: ['APC BE850G2-UK', 'strip', '#242628'],
    apc_be850g2_fr: ['APC BE850G2-FR', 'strip', '#242628'],
    apc_be850g2_gr: ['APC BE850G2-GR', 'strip', '#242628'],
    apc_be850g2_it: ['APC BE850G2-IT', 'strip', '#242628'],
    apc_be1050g2_uk: ['APC BE1050G2-UK', 'strip', '#242628'],
    apc_be1050g2_fr: ['APC BE1050G2-FR', 'strip', '#242628'],
    apc_be1050g2_gr: ['APC BE1050G2-GR', 'strip', '#242628'],
    apc_be1050g2_it: ['APC BE1050G2-IT', 'strip', '#242628'],
    apc_smt750i: ['APC SMT750I', 'smt-small', '#25282d'],
    apc_smt750ic: ['APC SMT750IC', 'smt-small', '#25282d'],
    apc_smt1000i: ['APC SMT1000I', 'smt', '#25282d'],
    apc_smt1000ic: ['APC SMT1000IC', 'smt', '#25282d'],
    apc_smt1500i: ['APC SMT1500I', 'smt', '#25282d'],
    apc_smt1500ic: ['APC SMT1500IC', 'smt', '#25282d'],
    apc_smt2200i: ['APC SMT2200I', 'smt-large', '#25282d'],
    apc_smt2200ic: ['APC SMT2200IC', 'smt-large', '#25282d'],
    apc_smt3000i: ['APC SMT3000I', 'smt-large', '#25282d'],
    apc_smt3000ic: ['APC SMT3000IC', 'smt-large', '#25282d'],
    apc_smt750rmi2u: ['APC SMT750RMI2U', 'rack-apc-short', '#212427'],
    apc_smt750rmi2uc: ['APC SMT750RMI2UC', 'rack-apc-short', '#212427'],
    apc_smt750rmi2unc: ['APC SMT750RMI2UNC', 'rack-apc-short', '#212427'],
    apc_smt1000rmi2u: ['APC SMT1000RMI2U', 'rack-apc', '#212427'],
    apc_smt1000rmi2uc: ['APC SMT1000RMI2UC', 'rack-apc', '#212427'],
    apc_smt1500rmi2u: ['APC SMT1500RMI2U', 'rack-apc', '#212427'],
    apc_smt1500rmi2uc: ['APC SMT1500RMI2UC', 'rack-apc', '#212427'],
    apc_smt1500rmi2unc: ['APC SMT1500RMI2UNC', 'rack-apc', '#212427'],
    apc_smt2200rmi2u: ['APC SMT2200RMI2U', 'rack-apc-deep', '#212427'],
    apc_smt2200rmi2uc: ['APC SMT2200RMI2UC', 'rack-apc-deep', '#212427'],
    apc_smt2200rmi2unc: ['APC SMT2200RMI2UNC', 'rack-apc-deep', '#212427'],
    apc_smt3000rmi2u: ['APC SMT3000RMI2U', 'rack-apc-deep', '#212427'],
    apc_smt3000rmi2uc: ['APC SMT3000RMI2UC', 'rack-apc-deep', '#212427'],
    apc_smt3000rmi2unc: ['APC SMT3000RMI2UNC', 'rack-apc-deep', '#212427'],
    apc_smt1500rmi1u: ['APC SMT1500RMI1U', 'rack-apc-1u', '#212427'],
    apc_smx750i: ['APC SMX750I', 'smx-tower', '#212427'],
    apc_smx750inc: ['APC SMX750INC', 'smx-tower', '#212427'],
    apc_smx1000i: ['APC SMX1000I', 'smx-tower', '#212427'],
    apc_smx1500rmi2u: ['APC SMX1500RMI2U', 'rack-apc-x', '#212427'],
    apc_smx1500rmi2unc: ['APC SMX1500RMI2UNC', 'rack-apc-x', '#212427'],
    apc_srt1000xli: ['APC SRT1000XLI', 'srt-short', '#222225'],
    apc_srt1000rmxli: ['APC SRT1000RMXLI', 'rack-srt-short', '#222225'],
    apc_srt1500xli: ['APC SRT1500XLI', 'srt-short', '#222225'],
    apc_srt1500rmxli: ['APC SRT1500RMXLI', 'rack-srt-short', '#222225'],
    apc_srt2200xli: ['APC SRT2200XLI', 'srt', '#222225'],
    apc_srt2200rmxli: ['APC SRT2200RMXLI', 'rack-srt', '#222225'],
    apc_srt3000xli: ['APC SRT3000XLI', 'srt-long', '#222225'],
    apc_srt3000rmxli: ['APC SRT3000RMXLI', 'rack-srt-long', '#222225'],
    apc_srt1000rmxli_nc: ['APC SRT1000RMXLI-NC', 'rack-srt-short', '#222225'],
    apc_srt1500rmxli_nc: ['APC SRT1500RMXLI-NC', 'rack-srt-short', '#222225'],
    apc_srt2200rmxli_nc: ['APC SRT2200RMXLI-NC', 'rack-srt', '#222225'],
    apc_srt3000rmxli_nc: ['APC SRT3000RMXLI-NC', 'rack-srt-long', '#222225'],
    apc_srt5kxli: ['APC SRT5KXLI', 'srt-hv3', '#222225'],
    apc_srt5krmxli: ['APC SRT5KRMXLI', 'rack-srt-hv3', '#222225'],
    apc_srt6kxli: ['APC SRT6KXLI', 'srt-hv4', '#222225'],
    apc_srt6krmxli: ['APC SRT6KRMXLI', 'rack-srt-hv4', '#222225'],
    apc_srt8kxli: ['APC SRT8KXLI', 'srt-hv6', '#222225'],
    apc_srt8krmxli: ['APC SRT8KRMXLI', 'rack-srt-hv6', '#222225'],
    apc_srt10kxli: ['APC SRT10KXLI', 'srt-hv6', '#222225'],
    apc_srt10krmxli: ['APC SRT10KRMXLI', 'rack-srt-hv6', '#222225'],
    apc_smx2200hv: ['APC SMX2200HV', 'smx-hv4', '#212427'],
    apc_smx2200hvnc: ['APC SMX2200HVNC', 'smx-hv4', '#212427'],
    apc_smx3000hv: ['APC SMX3000HV', 'smx-hv4', '#212427'],
    apc_smx3000hvnc: ['APC SMX3000HVNC', 'smx-hv4', '#212427'],
    cyberpower_cp850pfclcd: ['CyberPower CP850PFCLCD', 'pfc-small', '#28292b'],
    cyberpower_cp1000pfclcd: ['CyberPower CP1000PFCLCD', 'pfc-small', '#28292b'],
    cyberpower_cp1350pfclcd: ['CyberPower CP1350PFCLCD', 'pfc', '#28292b'],
    cyberpower_cp1500pfclcd: ['CyberPower CP1500PFCLCD', 'pfc', '#28292b'],
    cyberpower_cp900epfclcd: ['CyberPower CP900EPFCLCD', 'cp-pfc-eu-small', '#24262a'],
    cyberpower_cp900epfclcd_uk: ['CyberPower CP900EPFCLCD-UK', 'cp-pfc-eu-small', '#24262a'],
    cyberpower_cp1300epfclcd: ['CyberPower CP1300EPFCLCD', 'cp-pfc-eu-large', '#24262a'],
    cyberpower_cp1300epfclcd_uk: ['CyberPower CP1300EPFCLCD-UK', 'cp-pfc-eu-large', '#24262a'],
    cyberpower_cp1500epfclcd: ['CyberPower CP1500EPFCLCD', 'cp-pfc-eu-large', '#24262a'],
    cyberpower_cp1500epfclcd_uk: ['CyberPower CP1500EPFCLCD-UK', 'cp-pfc-eu-large', '#24262a'],
    cyberpower_cp1350epfclcd: ['CyberPower CP1350EPFCLCD', 'pfc-eu-gen2', '#28292b'],
    cyberpower_cp1350epfclcd_uk: ['CyberPower CP1350EPFCLCD-UK', 'pfc-eu-gen2', '#28292b'],
    cyberpower_cp1600epfclcd: ['CyberPower CP1600EPFCLCD', 'pfc-eu-gen2', '#28292b'],
    cyberpower_cp1600epfclcd_uk: ['CyberPower CP1600EPFCLCD-UK', 'pfc-eu-gen2', '#28292b'],
    cyberpower_vp1200elcd: ['CyberPower VP1200ELCD', 'value', '#222427'],
    cyberpower_vp700elcd: ['CyberPower VP700ELCD', 'value-small', '#222427'],
    cyberpower_vp700elcd_fr: ['CyberPower VP700ELCD-FR', 'value-small', '#222427'],
    cyberpower_vp700eilcd: ['CyberPower VP700EILCD', 'value-small', '#222427'],
    cyberpower_vp1000elcd: ['CyberPower VP1000ELCD', 'value-small', '#222427'],
    cyberpower_vp1000elcd_fr: ['CyberPower VP1000ELCD-FR', 'value-small', '#222427'],
    cyberpower_vp1000eilcd: ['CyberPower VP1000EILCD', 'value-small', '#222427'],
    cyberpower_vp1200elcd_fr: ['CyberPower VP1200ELCD-FR', 'value', '#222427'],
    cyberpower_vp1200eilcd: ['CyberPower VP1200EILCD', 'value', '#222427'],
    cyberpower_vp1600elcd: ['CyberPower VP1600ELCD', 'value', '#222427'],
    cyberpower_vp1600elcd_fr: ['CyberPower VP1600ELCD-FR', 'value', '#222427'],
    cyberpower_vp1600eilcd: ['CyberPower VP1600EILCD', 'value', '#222427'],
    cyberpower_pr750elcd: ['CyberPower PR750ELCD', 'cp-pr-tower-small', '#25282c'],
    cyberpower_pr1000elcd: ['CyberPower PR1000ELCD', 'cp-pr-tower', '#25282c'],
    cyberpower_pr1500elcd: ['CyberPower PR1500ELCD', 'cp-pr-tower', '#25282c'],
    cyberpower_pr2200elcdsl: ['CyberPower PR2200ELCDSL', 'cp-pr-tower-sl', '#25282c'],
    cyberpower_pr3000elcdsl: ['CyberPower PR3000ELCDSL', 'cp-pr-tower-sl', '#25282c'],
    cyberpower_pr1500rt2u: ['CyberPower PR1500RT2U', 'rack-cp', '#25282c'],
    cyberpower_pr1000ert2u: ['CyberPower PR1000ERT2U', 'cp-pr-rack-old-short', '#25282c'],
    cyberpower_pr1500ert2u: ['CyberPower PR1500ERT2U', 'cp-pr-rack-old-short', '#25282c'],
    cyberpower_pr2200ert2u: ['CyberPower PR2200ERT2U', 'cp-pr-rack-old-short', '#25282c'],
    cyberpower_pr1500ertxl2u: ['CyberPower PR1500ERTXL2U', 'cp-pr-rack-old-long', '#25282c'],
    cyberpower_pr2200ertxl2u: ['CyberPower PR2200ERTXL2U', 'cp-pr-rack-old-long', '#25282c'],
    cyberpower_pr3000ert2u: ['CyberPower PR3000ERT2U', 'cp-pr-rack-old-long', '#25282c'],
    cyberpower_pr3000ertxl2u: ['CyberPower PR3000ERTXL2U', 'cp-pr-rack-old-long', '#25282c'],
    cyberpower_pr1000ert2uc: ['CyberPower PR1000ERT2UC', 'cp-pr-rack-c-short', '#25282c'],
    cyberpower_pr1500ert2uc: ['CyberPower PR1500ERT2UC', 'cp-pr-rack-c-short', '#25282c'],
    cyberpower_pr2200ert2uc: ['CyberPower PR2200ERT2UC', 'cp-pr-rack-c-short', '#25282c'],
    cyberpower_pr2200ertxl2uc: ['CyberPower PR2200ERTXL2UC', 'cp-pr-rack-c-long', '#25282c'],
    cyberpower_pr3000ert2uc: ['CyberPower PR3000ERT2UC', 'cp-pr-rack-c-long', '#25282c'],
    cyberpower_pr3000ertxl2uc: ['CyberPower PR3000ERTXL2UC', 'cp-pr-rack-c-long', '#25282c'],
    cyberpower_prl1500ert2uc: ['CyberPower PRL1500ERT2UC', 'cp-pr-rack-lithium-long', '#d0d1d4'],
    cyberpower_prl3000ert2uc: ['CyberPower PRL3000ERT2UC', 'cp-pr-rack-lithium-long', '#d0d1d4'],
    cyberpower_pr750ert2uc: ['CyberPower PR750ERT2UC', 'cp-pr-rack-c-short', '#25282c'],
    cyberpower_pr1000ertxl2uc: ['CyberPower PR1000ERTXL2UC', 'cp-pr-rack-c-short', '#25282c'],
    cyberpower_pr1500ertxl2uc: ['CyberPower PR1500ERTXL2UC', 'cp-pr-rack-c-long', '#25282c'],
    cyberpower_pr2000ert2uc: ['CyberPower PR2000ERT2UC', 'cp-pr-rack-c-short', '#25282c'],
    cyberpower_pr2000ertxl2uc: ['CyberPower PR2000ERTXL2UC', 'cp-pr-rack-c-long', '#25282c'],
    eaton_3s550b: ['Eaton 3S550B', 'eaton-3s-b-small', '#f0efee'],
    eaton_3s550d: ['Eaton 3S550D', 'eaton-3s-d-small', '#f0efee'],
    eaton_3s550f: ['Eaton 3S550F', 'eaton-3s-f-small', '#f0efee'],
    eaton_3s550i: ['Eaton 3S550I', 'eaton-3s-i-small', '#f0efee'],
    eaton_3s700b: ['Eaton 3S700B', 'eaton-3s-b-large', '#f0efee'],
    eaton_3s700d: ['Eaton 3S700D', 'eaton-3s-d-large', '#f0efee'],
    eaton_3s700f: ['Eaton 3S700F', 'eaton-3s-f-large', '#f0efee'],
    eaton_3s700i: ['Eaton 3S700I', 'eaton-3s-i-large', '#f0efee'],
    eaton_3s850b: ['Eaton 3S850B', 'eaton-3s-b-large', '#f0efee'],
    eaton_3s850d: ['Eaton 3S850D', 'eaton-3s-d-large', '#f0efee'],
    eaton_3s850f: ['Eaton 3S850F', 'eaton-3s-f-large', '#f0efee'],
    eaton_5e650iusbdin: ['Eaton 5E650iUSBDIN', '5e', '#24272b'],
    eaton_5e850iusb: ['Eaton 5E850iUSB', '5e', '#24272b'],
    eaton_5e850iusbdin: ['Eaton 5E850iUSBDIN', '5e', '#24272b'],
    eaton_5e1100iusb: ['Eaton 5E1100iUSB', 'eaton-5e-old-large', '#24272b'],
    eaton_5e1500iusb: ['Eaton 5E1500iUSB', 'eaton-5e-old-large', '#24272b'],
    eaton_5e2000iusb: ['Eaton 5E2000iUSB', 'eaton-5e-old-large', '#24272b'],
    eaton_5e700ui: ['Eaton 5E700UI', 'eaton-5e-g2-small', '#24272b'],
    eaton_5e700ub: ['Eaton 5E700UB', 'eaton-5e-g2-small', '#24272b'],
    eaton_5e700ud: ['Eaton 5E700UD', 'eaton-5e-g2-small', '#24272b'],
    eaton_5e700uf: ['Eaton 5E700UF', 'eaton-5e-g2-small', '#24272b'],
    eaton_5e900ui: ['Eaton 5E900UI', 'eaton-5e-g2-small', '#24272b'],
    eaton_5e900ub: ['Eaton 5E900UB', 'eaton-5e-g2-small', '#24272b'],
    eaton_5e900ud: ['Eaton 5E900UD', 'eaton-5e-g2-small', '#24272b'],
    eaton_5e900uf: ['Eaton 5E900UF', 'eaton-5e-g2-small', '#24272b'],
    eaton_5e1200ui: ['Eaton 5E1200UI', 'eaton-5e-g2-large', '#24272b'],
    eaton_5e1200ub: ['Eaton 5E1200UB', 'eaton-5e-g2-large', '#24272b'],
    eaton_5e1200ud: ['Eaton 5E1200UD', 'eaton-5e-g2-large', '#24272b'],
    eaton_5e1200uf: ['Eaton 5E1200UF', 'eaton-5e-g2-large', '#24272b'],
    eaton_5e1600ui: ['Eaton 5E1600UI', 'eaton-5e-g2-large', '#24272b'],
    eaton_5e1600ub: ['Eaton 5E1600UB', 'eaton-5e-g2-large', '#24272b'],
    eaton_5e1600ud: ['Eaton 5E1600UD', 'eaton-5e-g2-large', '#24272b'],
    eaton_5e1600uf: ['Eaton 5E1600UF', 'eaton-5e-g2-large', '#24272b'],
    eaton_5e2200ui: ['Eaton 5E2200UI', 'eaton-5e-g2-large', '#24272b'],
    eaton_5px2200irt: ['Eaton 5PX2200IRT', 'rack-eaton-5', '#272a2c'],
    eaton_5px3000irt2u: ['Eaton 5PX3000IRT2U', 'rack-eaton-5-long', '#272a2c'],
    eaton_5px3000irt3u: ['Eaton 5PX3000IRT3U', 'rack-eaton-5-3u', '#272a2c'],
    eaton_5px1000irt2ug2: ['Eaton 5PX1000IRT2UG2', 'rack-eaton-5-g2-short', '#272a2c'],
    eaton_5px1500irt2ug2: ['Eaton 5PX1500IRT2UG2', 'rack-eaton-5-g2-short', '#272a2c'],
    eaton_5px2200irt2ug2: ['Eaton 5PX2200IRT2UG2', 'rack-eaton-5-g2-long', '#272a2c'],
    eaton_5px3000irt2ug2: ['Eaton 5PX3000IRT2UG2', 'rack-eaton-5-g2-long', '#272a2c'],
    eaton_5px2200irt3ug2: ['Eaton 5PX2200IRT3UG2', 'rack-eaton-5-g2-3u', '#272a2c'],
    eaton_5px3000irt3ug2: ['Eaton 5PX3000IRT3UG2', 'rack-eaton-5-g2-3u', '#272a2c'],
    eaton_5px1000irtng2: ['Eaton 5PX1000IRTNG2', 'rack-eaton-5-g2-short', '#272a2c'],
    eaton_5px1500irtng2: ['Eaton 5PX1500IRTNG2', 'rack-eaton-5-g2-short', '#272a2c'],
    eaton_5px1000irtng2bs: ['Eaton 5PX1000IRTNG2BS', 'rack-eaton-5-g2-short', '#272a2c'],
    eaton_9px1000irt2u: ['Eaton 9PX1000IRT2U', 'rack-eaton-9', '#272a2c'],
    eaton_9px2200irt2u: ['Eaton 9PX2200IRT2U', 'rack-eaton-9-long', '#272a2c'],
    eaton_9px3000irt2u: ['Eaton 9PX3000IRT2U', 'rack-eaton-9-long', '#272a2c'],
    eaton_9px2200irt3u: ['Eaton 9PX2200IRT3U', 'rack-eaton-9-3u', '#272a2c'],
    eaton_9px3000irt3u: ['Eaton 9PX3000IRT3U', 'rack-eaton-9-3u', '#272a2c'],
    eaton_9px1000irt2u_l: ['Eaton 9PX1000IRT2U-L', 'rack-eaton-9', '#272a2c'],
    eaton_9px1500irt2u_l: ['Eaton 9PX1500IRT2U-L', 'rack-eaton-9', '#272a2c'],
    eaton_9px2200irt2u_l: ['Eaton 9PX2200IRT2U-L', 'rack-eaton-9-long', '#272a2c'],
    eaton_9px3000irt2u_l: ['Eaton 9PX3000IRT2U-L', 'rack-eaton-9-long', '#272a2c'],
    eaton_5px1500irtng2bs: ['Eaton 5PX1500IRTNG2BS', 'rack-eaton-5-g2-short', '#272a2c'],
    eaton_5px2200irtng2: ['Eaton 5PX2200IRTNG2', 'rack-eaton-5-g2-long', '#272a2c'],
    eaton_5px3000irtng2: ['Eaton 5PX3000IRTNG2', 'rack-eaton-5-g2-long', '#272a2c'],
    eaton_9px1000irtn: ['Eaton 9PX1000IRTN', 'rack-eaton-9', '#272a2c'],
    eaton_9px1500irtn: ['Eaton 9PX1500IRTN', 'rack-eaton-9', '#272a2c'],
    eaton_9px2200irtn: ['Eaton 9PX2200IRTN', 'rack-eaton-9-long', '#272a2c'],
    eaton_9px3000irtn: ['Eaton 9PX3000IRTN', 'rack-eaton-9-long', '#272a2c'],
    eaton_9px1500irtm: ['Eaton 9PX1500IRTM', 'rack-eaton-9', '#272a2c'],
    eaton_9px3000irtm: ['Eaton 9PX3000IRTM', 'rack-eaton-9-3u', '#272a2c'],
    eaton_9px5kirtng2: ['Eaton 9PX5KIRTNG2', 'rack-eaton-9-g2-3u', '#272a2c'],
    eaton_9px5kirtnbpg2: ['Eaton 9PX5KIRTNBPG2', 'rack-eaton-9-g2-3u', '#272a2c'],
    eaton_9px6kirtng2: ['Eaton 9PX6KIRTNG2', 'rack-eaton-9-g2-3u', '#272a2c'],
    eaton_9px6kirtnbpg2: ['Eaton 9PX6KIRTNBPG2', 'rack-eaton-9-g2-3u', '#272a2c'],
    eaton_9px8kirtng2: ['Eaton 9PX8KIRTNG2', 'rack-eaton-9-g2-4u', '#272a2c'],
    eaton_9px8kirtnbpg2: ['Eaton 9PX8KIRTNBPG2', 'rack-eaton-9-g2-4u', '#272a2c'],
    eaton_9px11kirtng2: ['Eaton 9PX11KIRTNG2', 'rack-eaton-9-g2-4u', '#272a2c'],
    eaton_9px11kirtnbpg2: ['Eaton 9PX11KIRTNBPG2', 'rack-eaton-9-g2-4u', '#272a2c'],
    eaton_5e650iusb: ['Eaton 5E650iUSB', '5e', '#24272b'],
    eaton_5px1500irt: ['Eaton 5PX1500IRT', 'rack-eaton-5', '#272a2c'],
    eaton_9px1500irt2u: ['Eaton 9PX1500IRT2U', 'rack-eaton-9', '#272a2c'],
    ...Object.fromEntries(Object.entries(SC_DEPTH).map(([key,depth])=>
      [key,['Eaton '+key.slice(6).toUpperCase(),(isSCRack(key)?'rack-5sc-':'5sc-')+depth,'#343437']])),
  };
  const rangeKey = m => {
    if (typeof m !== 'string') return m;
    if (UPS_RANGE[m]) return m;
    const key = m.toLowerCase().replace(/[^a-z0-9]/g,'');
    return Object.keys(UPS_RANGE).find(k => k.replace(/_/g,'') === key ||
      UPS_RANGE[k][0].toLowerCase().replace(/[^a-z0-9]/g,'') === key ||
      UPS_RANGE[k][0].split(' ').slice(1).join('').toLowerCase().replace(/[^a-z0-9]/g,'') === key) || m;
  };
  // BR1500GI upright tower, 112 × 301 mm front. Indicators follow NUT, never a mock runtime.
  const br1500 = (headOn=false) => `<g class="ups-range br1500" data-ups-sku="BR1500GI" data-ups-view="${headOn?'front':'side'}">
    <defs>
      <linearGradient id="br-side" x2="1" y2=".4"><stop stop-color="#27272a"/><stop offset=".52" stop-color="#535359"/><stop offset="1" stop-color="#28292c"/></linearGradient>
      <linearGradient id="br-rail"><stop stop-color="#1b1b1e"/><stop offset=".06" stop-color="#48484c"/><stop offset=".2" stop-color="#242427"/><stop offset=".8" stop-color="#252629"/><stop offset=".96" stop-color="#515157"/><stop offset="1" stop-color="#121316"/></linearGradient>
      <linearGradient id="br-glass" x2=".18" y2="1"><stop stop-color="#74757b"/><stop offset=".08" stop-color="#141417"/><stop offset=".38" stop-color="#08090b"/><stop offset=".83" stop-color="#18191c"/><stop offset="1" stop-color="#0c0c0d"/></linearGradient>
      <radialGradient id="br-key" cx=".33" cy=".28" r=".7"><stop stop-color="#65666b"/><stop offset="1" stop-color="#17181a"/></radialGradient>
    </defs>
    <defs>
      <linearGradient id="br-cap" x2=".4" y2="1"><stop stop-color="#1b1b1c"/><stop offset=".35" stop-color="#636368"/><stop offset="1" stop-color="#111113"/></linearGradient>
      <linearGradient id="br-flank" x2=".9" y2=".6"><stop stop-color="#141419"/><stop offset=".48" stop-color="#49494e"/><stop offset=".87" stop-color="#67676c"/><stop offset="1" stop-color="#2b2b30"/></linearGradient>
    </defs>
        ${headOn?'':`    <path d="M65 25L101 10Q104 9 108 9H153L121 25Z" fill="url(#br-cap)" stroke="#18191b"/>
    <path d="M77 23L109 10H144L111 23" fill="#18181b"/>
    <path d="M79 22L109 10H141L110 22Z" fill="#101012"/>
    <path d="M111 23L144 10H151L120 24" fill="#929295" opacity=".55"/>
    <path d="M120 24L153 9V116L120 153Z" fill="url(#br-flank)" stroke="#131417"/>
    <path d="M123 25L152 11V115L123 147Z" stroke="#131415" stroke-width=".58" fill="none"/>
    <path d="M126 125L151 99V115L126 143Z" fill="#19191b"/>
    ${Array.from({length:15},(_,i)=>`<path d="M${127+i*1.62} ${126-i*1.7}v14" stroke="#49494d" stroke-width=".83"/>`).join('')}
    <text transform="translate(130 86) skewY(-34) scale(.56 1)" fill="#25252a" opacity=".56" font-size="10" font-weight="bold">APC</text>
`}    <path d="M65 27Q65 24 68 24L119 24Q122 24 122 27V150L120 153H67L65 150Z" fill="url(#br-rail)" stroke="#151518"/>
    <rect x="76" y="23" width="35" height="130" rx="3" fill="url(#br-glass)" stroke="#09090b"/>
    <path d="M66 26Q67 23 76 24L75 27H67Z M111 24H120L121 27H111Z" fill="url(#br-cap)"/>
    <path d="M77 34H110M68 149H75M111 149H120" stroke="#65656a" stroke-width=".45"/>
    <path d="M77 28V148M110 28V148" stroke="#76777d" stroke-width=".4"/>
    ${[84,93.5,103].map(x=>`<circle cx="${x}" cy="28" r="3.35" fill="url(#br-key)" stroke="#0d0d10" stroke-width=".44"/>`).join('')}
    <path d="M82.6 28h.8l1-1v2l-1-1m2-1q1 1 0 2M102 27h2.1v2H102Z" stroke="#d7d9dc" stroke-width=".4" fill="none"/>
    <circle cx="93.5" cy="28.1" r="1.45" fill="none" stroke="#ddd" stroke-width=".41"/>
    <path d="M93.5 26.2V28" stroke="white" stroke-width=".42"/>
    <rect x="80" y="37" width="27" height="25" rx="1" class="lcdbg"/>
    <g class="br-meter" fill="none" stroke="currentColor" stroke-width=".4"><rect x="85" y="39" width="16" height="3.4" rx=".35"/><path d="M101.6 40v1.6" stroke-width=".85"/><rect x="85.6" y="39.6" width="14.8" height="2.2" class="br-level" fill="currentColor" stroke="none"/></g>
    <text id="uplcd" x="93.5" y="52" class="lcd" style="font-size:7px">—</text>
    <text id="uplcds" x="93.5" y="59" class="lcds" style="font-size:3.4px"></text>
    <text x="93.5" y="92" font-size="8.5" font-weight="800" fill="#bbbcc1" text-anchor="middle">APC</text>
    <text x="93.5" y="134" font-size="3.5" fill="#d4d4d7" text-anchor="middle">Back-UPS<tspan x="93.5" dy="4.4">Pro 1500</tspan></text>
  </g>`;

  // Original UPS front panels. The activity mark and meters belong to the card.
  const upsPortrait = (label, model, headOn=false) => {
    const [name, shape] = UPS_RANGE[model];
    const x = shape === 'rack-apc-x', sku = name.split(' ')[1];
    const repeat = (n, f) => Array.from({length:n}, (_, i) => f(i)).join('');
    const gradient = (id, values) => `<linearGradient id="a-${id}">${values.map((v,i)=>`<stop offset="${i/(values.length-1)}" stop-color="#${v}"/>`).join('')}</linearGradient>`;
    const word = (x,y,size) => `<text x="${x}" y="${y}" font-family="Arial,sans-serif" font-size="${size}" font-weight="900" fill="#f0f0f0" text-anchor="middle">APC</text>`;
    const panel = `<rect width="38" height="41" rx="1.5" fill="#101114" stroke="#444548"/>
      <path d="M3 3H35M4 4H34" stroke="#737577" stroke-width=".5"/>
      ${repeat(4,i=>`<circle cx="${7+8*i}" cy="8" r="1.2" fill="#67696b"/>`)}
      <rect x="3" y="11" width="32" height="14" rx="1" fill="#252c35"/>
      ${repeat(4,i=>`<rect x="${3+17*(i%2)}" y="${28+6*Math.floor(i/2)}" width="15" height="4.2" rx=".8" fill="url(#a-key)" stroke="#59595b" stroke-width=".65"/>`)}
      <path d="M8 30h5M24 31l3-2 3 2M24 35l3 2 3-2M8 36h5" fill="none" stroke="#ccc" stroke-width=".6"/>`;
    const ear = `<rect width="10" height="46" rx="1" fill="url(#a-edge)"/>${[5,22,40].map(y=>`<rect x="2" y="${y}" width="6" height="3" rx="1.5" fill="#959596" stroke="#080808"/>`).join('')}`;
    let body;
    const brand = (cx,cy,size,ink='#ddd') => `<text x="${cx}" y="${cy}" text-anchor="middle" fill="${ink}" font-size="${size}" font-family="Arial,sans-serif" font-weight="bold">${name.split(' ')[0]}</text>`;
    const vents = (rows,cols,dx,dy) => repeat(rows,j=>repeat(cols,i=>`<rect x="${i*dx}" y="${j*dy}" width="${dx*.72}" height="${dy*.61}" rx=".45" fill="#090a0c"/>`));
    const powerKey = `<circle r="4" fill="#111218" stroke="#65656a" stroke-width=".44"/><path d="M0 -2.7v2.8M-1.65 -1.6a2.35 2.35 0 1 0 3.3 0" stroke="#d7d7da" stroke-width=".6" fill="none"/>`;
    const lcd = `<rect width="38" height="40" rx=".9" fill="url(#a-glass)" stroke="#090a0e"/><rect x="3" y="4" width="32" height="30" fill="#12151c"/><path d="M4 5H34V10L4 28Z" fill="#fff" opacity=".035"/>`;
    const rack = (front,steel=false) => { const depth=shape==='rack-srt-short'?16:shape==='rack-srt-long'||shape==='rack-eaton-5-long'||shape==='rack-eaton-9-long'?26:20; return `<g transform="${headOn?'translate(24 62)':'translate(14 62) skewY(1)'}">
        ${headOn?'':`      <path d="M4 0L${24+depth} -24H${222+depth}L222 0Z" fill="url(#a-shell)" stroke="#222328"/>
      <path d="M222 0L${222+depth} -24V15L222 44Z" fill="url(#a-edge)"/>
`}      <rect width="222" height="44" rx="2" fill="url(#a-edge)" stroke="#131317"/>
      ${steel?'<path d="M2 1H220V2H2Z" fill="#999a9e"/>':''}
      ${front}</g>`; };
    if (isSCRack(model)) {
      // Rack orientation only. Two IR ratings share the short silver chassis.
      const depth=SC_DEPTH[model], short=depth===405, width=short?220:220.5;
      const dx=headOn?0:depth*.059, dy=dx*.61;
      body=`<g class="sc-case sc-rack" data-depth="${depth}" data-width="${width*2}" data-finish="black"
          transform="translate(${135-(width-dx)/2} ${headOn?66:69})">
        ${headOn?'':`<path d="M0 0L${-dx} ${-dy}h${width}L${width} 0Z" fill="${short?'url(#a-metal)':'url(#a-shell)'}" stroke="#27292b" stroke-width=".6"/>
          <path d="M0 0L${-dx} ${-dy}v43.1L0 43.1Z" fill="${short?'#a6a7aa':'url(#a-side)'}" stroke="#28292a" stroke-width=".6"/>
          ${short?'<path d="M-20 -5l6 4v18l-6 -4zm10 6l6 4v18l-6 -4z" stroke="#757779" fill="#bcbec2"/>':''}` }
        <rect width="${width}" height="43.1" rx="1.4" fill="#2b2b2e" stroke="#111214" stroke-width=".7"/>
        <rect x="2" y="1" width="57" height="41" rx=".7" fill="#37383b"/>
        <path d="M4 1H218M4 42H218" stroke="#68696c" stroke-width=".4"/>
        <rect x="60" y="2" width="106" height="39" fill="url(#a-dots)" stroke="#1b1c1d" stroke-width=".65"/>
        <rect x="102" y="16" width="22" height="11" rx="1" fill="#333538"/>
        <text x="113" y="23.4" font-size="5.4" font-family="Arial,sans-serif" font-weight="900" text-anchor="middle" fill="#eee">EATON</text>
        <path d="M171 1v41M217 1v41" stroke="#111214" stroke-width=".8"/>
        <rect x="177" y="10" width="30" height="22" rx="1.2" fill="#191a1c" stroke="#0c0c0e"/>
        <rect x="179" y="12" width="18" height="18" rx=".5" fill="url(#a-glass)" stroke="#484b51" stroke-width=".45"/>
        ${repeat(3,i=>`<circle cx="202" cy="${14.5+i*6.5}" r="2.5" fill="#141516" stroke="#47484b" stroke-width=".45"/>`)}
        <path d="M202 13v1.5m-.9-.8a1.25 1.25 0 1 0 1.8 0M201 21h2m-2 6l1 .7-1 .7" stroke="#ceced0" fill="none" stroke-width=".55"/>
      </g>`;
    } else if (isSC(model)) {
      const depth=SC_DEPTH[model], dx=headOn?0:depth*.135, dy=dx*.31;
      body=`<g class="sc-case" data-depth="${depth}" data-finish="black" transform="translate(${90+dx/2} 19)">
        ${headOn?'':`<path d="M0 0L${-dx} ${-dy}h90L90 0Z" fill="url(#a-shell)"/>
          <path d="M0 0L${-dx} ${-dy}v126L0 126Z" fill="url(#a-side)" stroke="#19191c"/>`}
        <rect width="90" height="126" rx="2" fill="url(#a-edge)" stroke="#121214"/>
        <rect x="2" y="3" width="86" height="121" rx="1" fill="#343437"/>
        <path d="M3 2H87" stroke="#69696c" stroke-width=".7"/>
        <rect x="3" y="40" width="84" height="49" rx="1" fill="url(#a-dots)" stroke="#1c1d1f"/>
        <rect x="35" y="59" width="20" height="10" rx="1" fill="#393a3c"/>
        <text x="45" y="65.8" font-size="5" font-family="Arial,sans-serif" font-weight="900" text-anchor="middle" fill="#eee">EATON</text>
        <rect x="54" y="7" width="32" height="28" rx="1" fill="#161618" stroke="#080809"/>
        <rect x="56" y="10" width="19" height="22" rx=".6" fill="url(#a-glass)" stroke="#414549" stroke-width=".45"/>
        ${repeat(3,i=>`<circle cx="80.5" cy="${13+i*8}" r="3.1" fill="#151517" stroke="#535456" stroke-width=".5"/>`)}
        <path d="M80.5 11v2m-1-1a1.6 1.6 0 1 0 2 0M79 21h3m-2 7l1.5 1-1.5 1" fill="none" stroke="#cbcccf" stroke-width=".6"/>
      </g>`;
    } else if (shape === 'pfc' || shape === 'pfc-small' || shape === 'value' || shape === 'pfc-eu-gen2') {
      const small = shape === 'pfc-small', vp = shape === 'value';
      const ports = shape==='pfc-eu-gen2' || ['cyberpower_cp1000pfclcd','cyberpower_cp1500pfclcd'].includes(model);
      const w = small ? 54 : 48, depth = small ? 23 : 32;
      body = `<g transform="translate(${135-(w+(headOn?0:depth))/2} 11)">
        ${headOn?'':`        <path d="M${w} 2l${depth} 16v107l-${depth} 9Z" fill="url(#a-side)" stroke="#1e1e23"/>
        <g transform="translate(${w+2} 11) skewY(25)">${vents(5,small?5:7,3.7,3.4)}</g>
        <g transform="translate(${w+2} 111) skewY(-12)">${vents(5,small?5:7,3.7,3.2)}</g>
`}        <path d="M0 4Q${w/2} -4 ${w} 3V133Q${w/2} 136 0 133Z" fill="url(#a-rail)" stroke="#1e2027"/>
        <g transform="translate(${(w-38)/2} 0)">
          <path d="M0 5Q19 2 38 5V131H0Z" fill="url(#a-glass)" stroke="#05060a"/>
          ${vp?`<g transform="translate(19 17)">${powerKey}</g>
          <rect x="4" y="25" width="30" height="23" fill="#1e2027"/>
          <path d="M4 51H34V56H4ZM19 51V56" fill="#18191e" stroke="#62646e" stroke-width=".5"/>`:
          `<g transform="translate(5 15)">${powerKey}</g>
          ${repeat(3,i=>`<rect x="${11+i*9}" y="11" width="8" height="8" fill="#101116" stroke="#56555d" stroke-width=".45"/>`)}
          <path d="M13 14h4l-2 2ZM22 16h4l-2 -2ZM30 15h5" fill="#ccc" stroke="#ccc" stroke-width=".5"/>
          <path d="M0 64H38V74L0 ${headOn?74:72}" fill="#050509"/>
          <g transform="translate(0 24)">${lcd}</g>
          <rect y="74" width="38" height="14" fill="#23232a" stroke="#0a0a0d" stroke-width=".55"/>
          ${ports?'<g class="pfc-ports" fill="#08080a" stroke="#a8a7aa" stroke-width=".6"><rect x="7" y="79" width="10" height="3.5"/><rect x="23" y="79" width="7" height="3.5" rx="1.6"/></g>':''}
          ${shape==='pfc-eu-gen2'?'':`<text x="19" y="126" text-anchor="middle" fill="#aaa" font-size="3.1">${name.match(/\d+/)[0]} VA</text>`}`}
          ${brand(19,119,5)}
        </g></g>`;
    } else if (shape.startsWith('cp-pfc-eu')) {
      // Gen.1 230 V front. UK and Schuko photos are byte-identical by size.
      // The physical LCD is blank: the card status/meter below is HA data.
      const small=shape==='cp-pfc-eu-small', w=small?48:49, h=small?114:137, d=small?25:31, y=149-h;
      const frontH=h-11;
      body = `<g class="cp-eu-pfc" transform="translate(${135-(w+(headOn?0:d))/2} ${y})">
        ${headOn?'':`        <path d="M4 5Q${w/2} -2 ${w} 5L${w+d} 18L${w+d} ${h-12}L${w} ${h}L1 ${h}Z" fill="url(#a-side)" stroke="#17181b"/>
        <path d="M3 5Q${w/2} -3 ${w} 5L${w+d} 18L${w+5} 9L${w-3} 6Q${w/2} 1 3 8Z" fill="#57585b" opacity=".62"/>
        <path d="M${w} 5L${w+d} 18V${h-12}L${w} ${h}Z" fill="url(#a-shell)" stroke="#16171b"/>
        <g transform="translate(${w+8} 16) skewY(27)">${vents(3,small?5:6,2.6,2.4)}</g>
        <g transform="translate(${w+7} ${h-19}) skewY(-20)">${vents(4,small?5:6,2.7,2.3)}</g>
`}        <path d="M0 7Q${w/2} -4 ${w} 7V${h-5}L${w-5} ${h}H5Q0 ${h-3} 0 ${h-8}Z" fill="url(#a-edge)" stroke="#18191b"/>
        <path d="M5 8Q${w/2} 1 ${w-6} 8V${h-12}H5Z" fill="url(#a-glass)" stroke="#141418"/>
        <g transform="translate(${w/2} 17)">${powerKey}</g>
        <rect x="9" y="27" width="${w-18}" height="22" rx=".6" fill="#12171d"/>
        <path d="M10 28H${w-10}L10 42Z" fill="#bfcdd9" opacity=".045"/>
        ${repeat(3,i=>`<rect class="cp-pfc-control" x="${9+i*(w-18)/3}" y="50" width="8" height="7" rx=".5" fill="#16171b" stroke="#76777a" stroke-width=".4"/><circle cx="${13+i*(w-18)/3}" cy="53" r=".9" fill="#a4a4a4"/>`)}
        ${small?'':`<g class="cp-usb-a-pair" fill="#060709" stroke="#96979a" stroke-width=".45"><rect x="12" y="77" width="10" height="3.5"/><rect x="${w-22}" y="77" width="10" height="3.5"/><path d="M14 78h6M${w-20} 78h6" stroke="#63666b"/></g>`}
        ${brand(w/2,frontH-12,5.5)}
      </g>`;
    } else if (shape === 'value-small') {
      const w=54, h=112, d=29;
      body=`<g class="cp-value-small" transform="translate(${135-(w+(headOn?0:d))/2} 35)">
        ${headOn?'':`       <path d="M0 4Q${w/2} -3 ${w} 4L${w+d} 16V${h-10}L${w} ${h}H0Z" fill="url(#a-side)" stroke="#16171a"/>
       <path d="M${w} 4L${w+d} 16V${h-10}L${w} ${h}Z" fill="url(#a-shell)"/>
       <g transform="translate(${w+3} 11) skewY(25)">${vents(6,7,3,2.7)}</g>
       <g transform="translate(${w+3} ${h-20}) skewY(-18)">${vents(5,7,3,2.7)}</g>
`}       <path d="M0 4Q${w/2} -3 ${w} 4V${h}H0Z" fill="url(#a-edge)" stroke="#18191d"/>
       <path d="M7 12Q27 8 47 12V105H7Z" fill="url(#a-glass)" stroke="#101014"/>
       <g transform="translate(27 18)">${powerKey}</g>
       <rect x="13" y="27" width="28" height="25" rx=".7" fill="#15191f"/>
       <path d="M14 28H40L14 43Z" fill="#ddd" opacity=".04"/>
       <rect x="12" y="55" width="14" height="6" rx=".4" fill="#17191d" stroke="#666"/>
       <rect x="28" y="55" width="14" height="6" rx=".4" fill="#17191d" stroke="#666"/>
       ${brand(27,99,5.5)}
      </g>`;
    } else if (shape.startsWith('cp-pr-tower')) {
      const small=shape==='cp-pr-tower-small', sl=shape==='cp-pr-tower-sl';
      const w=small?82:92, h=small?97:123, d=small?40:48, y=147-h, x=(270-w-(headOn?0:d))/2;
      body=`<g class="cp-pr-tower" transform="translate(${x} ${y})">
        ${headOn?'':`        <path d="M0 5L${d} -12H${w+d}L${w} 5Z" fill="url(#a-shell)" stroke="#27282a"/>
        <path d="M${w} 5L${w+d} -12V${h-13}L${w} ${h}Z" fill="url(#a-side)" stroke="#323436"/>
        <g transform="translate(${w+8} 10) skewY(-21)">${vents(13,small?8:10,3.5,3.3)}</g>
`}        <path d="M0 4H${w}V${h-3}H${w*.76}L${w*.72} ${h-9}H${w*.28}L${w*.24} ${h-3}H0Z" fill="url(#a-edge)" stroke="#18191b"/>
        <rect x="9" y="2" width="${w-18}" height="${h-10}" rx="2" fill="#313337" stroke="#16171a"/>
        <path d="M${w*.25} 2H${w*.75}V${sl?h*.55:h*.45}Q${w*.75} ${sl?h*.58:h*.48} ${w*.67} ${sl?h*.58:h*.48}H${w*.33}Q${w*.25} ${sl?h*.58:h*.48} ${w*.25} ${sl?h*.55:h*.45}Z" fill="url(#a-glass)" stroke="#121318"/>
        <g transform="translate(${w/2} 11)">${powerKey}</g>
        ${sl?'':`<g fill="#696b6c"><circle cx="${w*.32}" cy="10" r="1.1"/><circle cx="${w*.67}" cy="10" r="1.1"/><circle cx="${w*.67}" cy="16" r="1.1"/></g>`}
        <rect x="${w*.32}" y="20" width="${w*.36}" height="${sl?30:18}" rx="1.1" fill="#12171c" stroke="#5c5e66" stroke-width=".5"/>
        ${repeat(sl?3:5,i=>`<rect x="${w*.3+i*w*.4/(sl?3:5)}" y="${sl?53:42}" width="${w*.4/(sl?3:5)-1}" height="4.2" rx=".4" fill="#202126" stroke="#777" stroke-width=".4"/>`)}
        <g transform="translate(${w*.26} ${h*.63})">${repeat(5,j=>repeat(8,i=>`<rect x="${i*w*.06}" y="${j*2.2}" width="${w*.044}" height="1.4" rx=".75" fill="#17181a"/>`))}</g>
        <rect x="${w*.32}" y="${h*.79}" width="${w*.36}" height="9" rx="1" fill="#111216"/>${brand(w/2,h*.79+6.5,6)}
        <path d="M${w*.29} ${h-8}H${w*.71}L${w*.76} ${h}H${w*.24}Z" fill="#141518"/>
      </g>`;
    } else if (shape.startsWith('cp-pr-rack')) {
      const long=shape.endsWith('-long'), newer=shape.includes('-c-')||shape.includes('-lithium-'), lithium=shape.includes('-lithium-'), d=long?26:18,w=220;
      body=`<g class="cp-pr-rack" transform="translate(${(270-w-(headOn?0:d))/2} 62)${headOn?'':' skewY(1)'}">
        ${headOn?'':`        <path d="M0 0L${d} -23H${w+d}L${w} 0Z" fill="url(#a-shell)" stroke="#202125"/>
        <path d="M${w} 0L${w+d} -23V20L${w} 43Z" fill="url(#a-side)" stroke="#232427"/>
`}        <rect width="${w}" height="43" rx="1.8" fill="${lithium?'#c7c8cb':'url(#a-edge)'}" stroke="#151619"/>
        <rect x="3" y="3" width="138" height="37" fill="${lithium?'#d6d7d9':'#303237'}"/>
        <g transform="translate(5 5)">${repeat(7,j=>repeat(12,i=>`<rect x="${i*11.1+(j%2)*2}" y="${j*4.8}" width="8.4" height="2.8" rx="1.4" fill="#08090b"/>`))}</g>
        <rect x="6" y="14" width="41" height="12" fill="#121316" rx=".5"/>${brand(26.5,22,6.1)}
        <rect x="143" y="2" width="42" height="39" fill="#15171a" stroke="#515459" stroke-width=".48"/>
        <g transform="translate(164 9) scale(.68)">${powerKey}</g>
        <circle cx="149" cy="9" r="1" fill="#777"/><circle cx="178.5" cy="8" r="1" fill="#777"/><circle cx="178.5" cy="12" r="1" fill="#777"/>
        <rect x="146" y="15" width="36" height="${newer?14:13}" rx=".8" fill="#151a20" stroke="#62666c" stroke-width=".4"/>
        ${repeat(5,i=>`<rect x="${146+i*7.3}" y="33" width="6.1" height="4.2" rx=".48" fill="#1a1c21" stroke="#626569" stroke-width=".4"/>`)}
        <rect x="187" y="2" width="30" height="39" fill="${lithium?'#d9dade':'#15161a'}" stroke="#393a40" stroke-width=".45"/>
        <text x="202" y="19" text-anchor="middle" font-size="3.2" fill="${lithium?'#252529':'#e5e5e7'}" font-weight="bold">PROFESSIONAL</text>
        <path d="M193 21h18" stroke="#c34745" stroke-width="1.7"/>
        ${lithium?'<text x="202" y="27" text-anchor="middle" font-size="3.2" fill="#b33434">LITHIUM</text>':''}
      </g>`;
    } else if (shape.startsWith('br-mi') || shape==='br-si') {
      const si=shape==='br-si', small=shape==='br-mi-small', w=small?47:si?52:54, h=small?98:136, d=small?44:51, top=146-h, left=135-(w+(headOn?0:d))/2;
      const keys = y => repeat(3,i=>`<circle cx="${w/2+(i-1)*10}" cy="${y}" r="3.5" fill="url(#a-key)" stroke="#777" stroke-width=".45"/>`);
      body = `<g class="br-exterior ${si?'br-si':'br-mi'}" transform="translate(${left} ${top})">
        ${headOn?'':`        <path d="M0 0L${d} -13H${w+d}L${w} 0Z" fill="url(#a-shell)"/>
        <path d="M${w} 0L${w+d} -13V${h-25}L${w} ${h}Z" fill="url(#a-side)" stroke="#1c1d21"/>
        <g transform="translate(${w+4} ${h*.71}) skewY(-24)">${vents(5,Math.floor((d-8)/3),3,3)}</g>
`}        <rect width="${w}" height="${h}" rx="4" fill="url(#a-edge)" stroke="#1c1d21"/>
        <rect x="8" y="1" width="${w-16}" height="${h-2}" rx="3" fill="url(#a-glass)" stroke="#111215"/>
        ${!si?keys(8):''}<rect class="br-display" x="12" y="${si?8:17}" width="${w-24}" height="${si?27:22}" rx="1.3" fill="#101722" stroke="#57595e" stroke-width=".6"/>
        ${si?keys(42)+`<g class="br-usb-ports"><rect x="${w/2-13}" y="51" width="13" height="4.5" fill="#08080a" stroke="#78797c"/><rect x="${w/2+3}" y="51" width="8" height="4.5" rx="2" fill="#08080a" stroke="#78797c"/></g>`:''}
        ${word(w/2,h*.7,9)}<text x="${w/2}" y="${h-9}" text-anchor="middle" font-size="4" fill="#bbb">Back-UPS Pro</text>
        </g>`;
    } else if (shape === '5e') {
      body = `${headOn?'':`<path d="M55 27L141 10L218 15L132 36Z" fill="#343438"/>
        <path d="M132 36L218 15V108L132 144Z" fill="url(#a-side)"/>
        <g transform="translate(136 40) skewY(-14)">${vents(8,24,3.3,3)}</g>
        <g transform="translate(136 117) skewY(-21)">${vents(5,24,3.3,3)}</g>
`}        <g transform="${headOn?'translate(96.5 27)':'translate(55 27) skewY(6)'}">
          <rect width="77" height="109" rx="2" fill="url(#a-side)" stroke="#181819"/>
          <path d="M1 1H76V34H1Z" fill="url(#a-edge)"/>
          <rect x="16" y="8" width="10" height="10" rx="1" fill="#101114" stroke="#bababa"/>
          <path d="M18 16v-4l2-2h3l1 2v4Z" fill="#43444a"/>
          <g transform="translate(53 14) scale(1.45)">${powerKey}</g>
          <rect y="35" width="77" height="41" fill="url(#a-dots)"/>
          <rect x="25" y="49" width="27" height="13" fill="#232326"/>${brand(38,58,8)}
        </g>`;
    } else if (shape === 'rack-cp') {
      body = rack(`<rect x="3" y="3" width="146" height="38" fill="#45464b"/>
        <g transform="translate(6 5)" fill="#09090b">${repeat(8,j=>repeat(11,i=>`<rect x="${13*i}" y="${4.4*j}" width="10" height="3" rx="1.5"/>`))}</g>
        <rect x="10" y="17" width="40" height="10" fill="#28292d"/>${brand(30,24,6)}
        <rect x="151" y="2" width="69" height="40" rx="2" fill="#111216"/>
        <g transform="translate(182 10)">${powerKey}</g><rect x="156" y="16" width="35" height="15" fill="#1d2431"/>
        ${repeat(5,i=>`<rect x="${156+7*i}" y="33" width="6" height="4" rx=".7" fill="url(#a-key)"/>`)}
        <path d="M196 13h19M196 26h19M196 37h19" stroke="#717176" stroke-width="2"/>`);
    } else if (shape.startsWith('eaton-3s-')) {
      // 3S Gen2: physical outlets differ regionally. No outlet state shown.
      const [, ,region,size]=shape.split('-'),large=size==='large',iec=region==='i',n=iec||large?4:3;
      const w=202,h=large?103:88,x=headOn?34:28,y=headOn?(146-h)/2:large?20:27,dy=11,d=17;
      const socket=(cx,cy)=>{
        const holes=region==='b'?'<path d="M-1.7 -6H1.7V-.5H-1.7ZM-7.2 3H-1.2V6.3H-7.2ZM1.2 3H7.2V6.3H1.2Z" fill="#090b0d"/>':
          iec?'<path d="M-8 -6H8L11 -2V6H-11V-2Z" fill="#111215" stroke="#7a7c80" stroke-width=".6"/><path d="M-1.3 -4H1.3V-.8H-1.3ZM-6 1H-2.8V4H-6ZM2.8 1H6V4H2.8Z" fill="#b6b7b8"/>':
          `<circle r="9.5" fill="#33363a" stroke="#121316" stroke-width=".9"/><circle cx="-4" cy="2" r="1.7" fill="#090a0b"/><circle cx="4" cy="2" r="1.7" fill="#090a0b"/>${region==='f'?'<circle cy="-4" r="1.3" fill="#b1b2b4" stroke="#343639" stroke-width=".4"/>':'<path d="M-2 -8h4M-2 8h4" stroke="#a2a4a7" stroke-width="1.2"/>'}`;
        return `<g class="eaton-3s-socket ${region}" transform="translate(${cx} ${cy})">${iec?'':region==='b'?'<rect x="-11" y="-10" width="22" height="20" rx="2.2" fill="#424448" stroke="#1e2022"/>':''}${holes}</g>`;
      };
      body=`<g class="eaton-3s-case" transform="translate(${x} ${y})">
        ${headOn?'':`        <path d="M10 7H${w-4}Q${w+4} 7 ${w+4} 14V${h+d-3}Q${w+4} ${h+d} ${w-3} ${h+d}H10Q2 ${h+d} 2 ${h+d-6}V14Z" fill="url(#a-edge)" stroke="#17191d"/>
        <path d="M3 ${h-3}L${w} ${h-3}L${w+4} ${h+d-3}L7 ${h+d-3}Z" fill="#151619"/>
`}        <path d="M0 4Q0 -1 8 -1H${w-9}Q${w} -1 ${w} 7V${h-8}Q${w} ${h} ${w-8} ${h}H8Q0 ${h} 0 ${h-7}Z" fill="#f1f0ee" stroke="#b4b4b6"/>
        <path d="M3 7V${h-7}Q3 ${h-3} 8 ${h-3}H${w-8}" stroke="#fff" stroke-width="1.1" fill="none"/>
        <g transform="translate(12 ${h/2}) rotate(-90)">${brand(0,0,12,'#1f2225')}<text x="0" y="9" font-size="5" fill="#292b2d" text-anchor="middle">3S</text></g>
        ${[h*.27,h*.73].map((cy,row)=>`<rect x="46" y="${cy-14}" width="${w-57}" height="28" rx="4" fill="#303236" stroke="#1a1c1f" stroke-width=".6"/>${repeat(n,i=>socket(60+i*(w-80)/(n-1),cy))}<text x="39" y="${cy+3}" font-size="7" text-anchor="middle" fill="#282a2f">${row?'⊞':'ϟ'}</text>`).join('')}
        ${large?`<g class="eaton-3s-usb" fill="#101114" stroke="#707176" stroke-width=".6"><rect x="${w-21}" y="${h/2-3}" width="8" height="4.5"/><rect x="${w-31}" y="${h/2-3}" width="8" height="4.5"/></g>`:''}
        <rect x="${w-8}" y="${h/2-3}" width="3" height="7" rx="1.2" fill="#969898"/>
        ${headOn?'':`        <g transform="translate(${w-18} ${h+8}) scale(.8)">${powerKey}</g>
        <rect x="${w-31}" y="${h+5}" width="5" height="5" rx=".5" fill="#25272b" stroke="#66676a"/>
`}      </g>`;
    } else if (shape.startsWith('eaton-5e-')) {
      // Gen2 chassis uses smooth front, narrow cyan trim and combined USB/ON panel.
      const gen2=shape.includes('-g2-'),large=shape.endsWith('-large');
      const w=large?(gen2?81:92):70,h=large?(gen2?116:126):102,d=large?(gen2?63:90):55,y=146-h,x=(270-w-(headOn?0:d))/2;
      body=`<g class="eaton-5e-case" transform="translate(${x} ${y})">
        ${headOn?'':`        <path d="M0 0L${d} -15H${w+d}L${w} 0Z" fill="url(#a-shell)" stroke="#292a2e"/>
        <path d="M${w} 0L${w+d} -15V${h-15}L${w} ${h}Z" fill="url(#a-side)" stroke="#212227"/>
        ${gen2?'':`<g transform="translate(${w+3} 4) skewY(-13)">${vents(7,Math.floor(d/3.3),3,2.6)}</g><g transform="translate(${w+3} ${h-25}) skewY(-13)">${vents(6,Math.floor(d/3.3),3,2.6)}</g>`}
`}        <rect width="${w}" height="${h}" rx="3.2" fill="url(#a-edge)" stroke="#141519"/>
        ${gen2?`<path d="M2 ${h*.42}H${w-2}" stroke="#24252a" stroke-width=".95"/><rect x="${w*.28}" y="2" width="${w*.44}" height="21" rx="2" fill="#17191d" stroke="#3c3e43"/><rect class="eaton-5e-usb" x="${w*.32}" y="5" width="7" height="8" rx=".9" fill="#111215" stroke="#777"/><g transform="translate(${w*.63} 10) scale(.85)">${powerKey}</g><path d="M${w*.31} 17H${w*.69}" stroke="#298ba4" stroke-width="1.15"/>${brand(w/2,h*.89,8)}`:
          `<rect x="2" y="1" width="${w-4}" height="${h*.31}" fill="url(#a-edge)"/><rect class="eaton-5e-usb" x="${w*.24}" y="9" width="11" height="11" rx="1" fill="#15161a" stroke="#696a6d"/><g transform="translate(${w*.72} 14) scale(1.16)">${powerKey}</g><rect y="${h*.34}" width="${w}" height="${h*.4}" fill="url(#a-dots)"/><rect x="${w*.33}" y="${h*.5}" width="${w*.34}" height="12" fill="#292b2e"/>${brand(w/2,h*.5+8.5,8)}`}
      </g>`;
    } else if (shape.startsWith('rack-eaton-5-g2')||shape.startsWith('rack-eaton-9-g2')||shape==='rack-eaton-5-3u'||shape==='rack-eaton-9-3u') {
      const gen2=shape.includes('-g2'),nine=shape.includes('-9-'),tall=shape.endsWith('3u'),higher=shape.endsWith('4u'),large=shape.endsWith('long');
      const w=higher?205:222,h=higher?84:tall?64:44,d=nine&&gen2?(higher?33:30):large?29:21,x=(270-w-(headOn?0:d))/2,y=104-h/2;
      const grille=(xx,ww)=>`<rect x="${xx}" y="3" width="${ww}" height="${h-6}" rx="1.5" fill="${gen2?'#55585c':'url(#a-metal)'}" stroke="#8b8c8f" stroke-width=".5"/><rect x="${xx+1}" y="4" width="${ww-2}" height="${h-8}" fill="url(#a-perf)"/>`;
      const panelX=nine?(w-40)/2:177, cw=nine?40:39, ch=higher?50:tall?39:31, py=(h-ch)/2;
      const fascia=nine&&gen2?`${grille(3,(w-56)/2)}${grille((w+56)/2,(w-56)/2-3)}<rect x="${panelX-6}" y="3" width="${cw+12}" height="${h-6}" fill="#44474b" stroke="#93969a" stroke-width=".65"/><rect x="${w-43}" y="${h/2-5}" width="14" height="10" rx=".7" fill="#d8d9db"/>${brand(w-36,h/2+2.5,4.6,'#1b5077')}`:nine?`${grille(3,74)}${grille(145,74)}<path d="M79 ${h*.36}h4q9 8 0 16h-4ZM143 ${h*.36}h-4q-9 8 0 16h4Z" fill="url(#a-key)"/><rect x="169" y="${h/2-6}" width="28" height="12" rx="1" fill="#dedede"/>${brand(183,h/2+3,8,'#1b5077')}`:
        gen2?`${grille(3,169)}<rect x="13" y="${h/2-6}" width="25" height="12" rx="1" fill="#e9eaeb"/>${brand(25.5,h/2+3,7.5,'#23678d')}`:
          `<rect x="2" y="2" width="52" height="${h-4}" fill="#444649"/>${grille(55,115)}<rect x="97" y="${h/2-6}" width="29" height="12" rx=".6" fill="#303235"/>${brand(111.5,h/2+3,8)}`;
      body=`<g class="eaton-rack-exp" transform="translate(${x} ${y})${headOn?'':' skewY(1)'}">
        ${headOn?'':`        <path d="M0 0L${d} -23H${w+d}L${w} 0Z" fill="url(#a-shell)" stroke="#232429"/>
        <path d="M${w} 0L${w+d} -23V${h-23}L${w} ${h}Z" fill="url(#a-side)" stroke="#29292e"/>
`}        <rect width="${w}" height="${h}" rx="1.8" fill="url(#a-edge)" stroke="#191b1e"/>
        ${fascia}<g transform="translate(${panelX} ${py})">
        <rect width="${cw}" height="${ch}" rx="1.6" fill="#16191e" stroke="#6b6c70" stroke-width=".5"/>
        <rect x="3.5" y="4" width="${cw-7}" height="${ch-12}" rx="1" fill="#17202b" stroke="#101216"/>
        ${repeat(5,i=>`<rect x="${3+i*(cw-6)/5}" y="${ch-6.5}" width="${(cw-6)/5-1}" height="4.7" rx=".6" fill="url(#a-key)"/>`)}
        </g></g>`;
    } else if (shape.startsWith('rack-eaton')) {
      const nine = shape.startsWith('rack-eaton-9');
      const grille = (x,w) => `<rect x="${x}" y="2" width="${w}" height="40" fill="url(#a-metal)" stroke="#909092" stroke-width=".55"/>
        <rect x="${x+1}" y="3" width="${w-2}" height="38" fill="url(#a-perf)"/>`;
      const face = nine ? `${grille(2,73)}${grille(148,72)}
        <path d="M76 15h4q8 7 0 14h-4ZM147 15h-4q-8 7 0 14h4Z" fill="url(#a-key)"/>
        <rect x="170" y="16" width="28" height="12" rx="1" fill="#d5d5d6"/>${brand(184,25,8,'#1e5584')}`
        : `<rect x="1" y="2" width="54" height="40" fill="#434346"/>${grille(56,105)}
        <rect x="96" y="16" width="26" height="12" fill="#37383a"/>${brand(109,25,8)}`;
      body = rack(`${face}<g transform="translate(${nine?96:167} 6) scale(${nine?1:1.6} 1)">
        <rect width="31" height="32" rx="1" fill="#171718"/>
        <rect x="3" y="3" width="25" height="19" rx=".5" fill="#18202f" stroke="#090a0c"/>
        <path d="M4 4H27L4 14Z" fill="#515868" opacity=".23"/>
        ${repeat(5,i=>`<rect x="${2+i*5.6}" y="24" width="4.7" height="6" rx=".65" fill="url(#a-key)"/>`)}
      </g>`,true);
    } else if (shape.startsWith('rack-srt-hv')) {
      const ru=Number(shape.slice(-1)), h=ru===6?111:ru*21, w=ru===6?185:220, y=ru===6?22:Math.round(100-h/2), x=(270-w-(headOn?0:24))/2;
      const half=ru===6?h/2:h, ctr=ru===6?40:42;
      const mesh=(yy,hh,screen) => `<rect x="3" y="${yy+3}" width="${w-6}" height="${hh-6}" rx="1" fill="url(#a-edge)" stroke="#777" stroke-width=".6"/>
        <rect x="6" y="${yy+5}" width="${screen?w-ctr-9:w-12}" height="${hh-10}" fill="url(#a-dots)"/>
        ${word(22,yy+hh/2+3,8)}
        ${screen?`<g transform="translate(${w-ctr} ${yy+Math.max(3,(hh-41)/2)}) scale(.95 1)">${panel}</g>`:''}`;
      body=`<g class="srt-high-rack" transform="translate(${x} ${y})">
        ${headOn?'':`        <path d="M0 0L47 -21H${w+24}L${w} 0Z" fill="url(#a-shell)" stroke="#303035"/>
        <path d="M${w} 0L${w+24} -21V${h-22}L${w} ${h}Z" fill="url(#a-side)"/>
`}        <rect width="${w}" height="${h}" rx="3" fill="#24252a" stroke="#111"/>
        ${mesh(0,half,true)}${ru===6?mesh(half,half,false):''}
        ${[-6,w].map(xx=>`<rect x="${xx}" width="6" height="${h}" fill="#4e4f53"/>${repeat(ru,i=>`<circle cx="${xx+3}" cy="${(i+.5)*h/ru}" r="1.35" fill="#111115"/>`) }`).join('')}
        </g>`;
    } else if (shape.startsWith('rack-srt')) {
      body = rack(`<g transform="translate(-9 0)">${ear}</g><g transform="translate(221 0)">${ear}</g>
        <rect x="4" y="4" width="167" height="36" fill="url(#a-dots)" stroke="#101012"/>
        ${word(29,25,10)}<g transform="translate(177 2)">${panel}</g>`);
    } else if (shape === 'strip') {
      const region=sku.slice(-2), usbC=/^BE(?:850|1050)/.test(sku);
      const socket = (i) => {
        const x = 23 + (i===0 || i===4 ? 0 : 35+((i%4)-1)*33), y=22+30*Math.floor(i/4);
        if(region==='UK')return `<g class="be-socket uk" transform="translate(${x} ${y}) rotate(${i<4?0:180})">
          <path d="M-10 -6h6v3h-6ZM4 -6h6v3H4ZM-1.6 3h3.2v8h-3.2Z" fill="#0b0b0d" stroke="#878789" stroke-width=".55"/></g>`;
        const core = region==='IT' ? '<circle cx="-5.5" r="2"/><circle r="1.9"/><circle cx="5.5" r="2"/>' : '<circle cx="-4.6" r="2.2"/><circle cx="4.6" r="2.2"/>';
        return `<g class="be-socket ${region.toLowerCase()}" transform="translate(${x} ${y}) rotate(${region==='IT'?-35:0})">
          <circle r="13.5" fill="#303034" stroke="#9a9a9b" stroke-width=".8"/>
          <circle r="10.7" fill="#555559" stroke="#202025" stroke-width=".6"/>
          <g fill="#111116">${core}</g>
          ${region==='FR'?'<circle cy="-6" r="1.75" fill="#b9b9ba" stroke="#555" stroke-width=".3"/>':'<path d="M-3 -12h6v3h-6ZM-3 9h6v3h-6Z" fill="#c1c1c3" opacity=".75"/>'}</g>`;
      };
      body = `<g transform="${headOn?'translate(20.5 45)':'translate(18 56) skewY(-8)'}">
        ${headOn?'':`        <path d="M0 0H229V69Q228 76 221 76H7Q0 76 0 69Z" fill="url(#a-shell)" stroke="#151516"/>
        <path d="M0 48H229V60H0Z" fill="url(#a-slots)"/><path d="M3 70H226" stroke="#222"/>
`}        <g transform="${headOn?'':'skewX(9) scale(.95 .65)'}">
          <rect width="229" height="72" rx="6" fill="url(#a-edge)" stroke="#141416"/>
          <rect x="4" y="4" width="177" height="64" rx="2" fill="#333335" stroke="#171718"/>
          <rect x="6" y="6" width="142" height="60" fill="#6e6e70"/>
          ${repeat(8,socket)}
          <path d="M110 7V65" stroke="#aaa" stroke-width=".5"/>
          <rect x="154" y="8" width="21" height="16" rx="2" fill="#171719"/>
          <rect class="be-usb-a" x="158" y="10" width="13" height="4" rx=".3" fill="#08080a" stroke="#999" stroke-width=".7"/>
          ${usbC?'<rect class="be-usb-c" x="161" y="17" width="7" height="3" rx="1.5" fill="#08080a" stroke="#999" stroke-width=".65"/>':''}
          ${repeat(4,i=>`<circle cx="${158+4*i}" cy="28" r=".85" fill="#141416"/>`)}
          <circle cx="164" cy="36" r="3" fill="#131417"/><circle cx="164" cy="54" r="5" fill="#19191a" stroke="#777"/>
          <rect x="187" y="4" width="38" height="64" rx="3" fill="#434346" stroke="#151515"/>
          ${word(206,18,9)}
        </g></g>`;
    } else if (shape==='rack-apc-1u') {
      body = `<g transform="translate(${headOn?7.5:5} 67)">
        ${headOn?'':`        <path d="M6 0L53 -25H261L245 0Z" fill="url(#a-metal)" stroke="#46474c"/>
        <path d="M245 0L261 -25V-4L245 22Z" fill="#25262a"/>
`}        <rect x="8" width="237" height="22" rx="1" fill="url(#a-shell)" stroke="#111215"/>
        <rect x="12" y="3" width="145" height="16" rx="1" fill="#121316"/>${repeat(4,i=>`<path d="M14 ${5+3.5*i}H155" stroke="#35363b" stroke-width="2.5"/>`)}
        ${word(30,14,7)}<rect x="163" y="2" width="78" height="18" rx="1.3" fill="#13151a" stroke="#57585b"/>
        <rect x="171" y="5" width="34" height="10" rx="1" fill="#19202b"/>
        ${repeat(4,i=>`<rect x="${211+i*7}" y="7" width="5.5" height="8" rx=".5" fill="url(#a-key)" stroke="#777" stroke-width=".35"/>`)}
        <path d="M0 0H8V22H0ZM245 0H255V22H245Z" fill="#57585a"/>
        <circle cx="4" cy="11" r="2" fill="#16161a"/><circle cx="250" cy="11" r="2" fill="#16161a"/></g>`;
    } else if (shape.startsWith('rack-apc')) {
      body = `<g transform="${headOn?'translate(11 55)':'translate(5 55) skewY(2)'}">
        ${headOn?'':`        <path d="M8 0L${x?84:shape==='rack-apc-deep'?76:shape==='rack-apc-short'?47:55} -24H260L239 0Z" fill="${x?'url(#a-shell)':'url(#a-metal)'}" stroke="#474748"/>
        ${x?'':repeat(5,i=>`<ellipse cx="${49+i*33}" cy="-8" rx="5" ry="1.1" fill="#56585c"/>`)}
        <path d="M239 0L260 -24V19L239 45Z" fill="#28282b"/>
`}        ${ear}<g transform="translate(238 0)">${ear}</g>
        <rect x="9" width="230" height="46" rx="3" fill="url(#a-shell)" stroke="#111"/>
        <rect x="15" y="5" width="162" height="36" rx="1" fill="${x?'url(#a-dots)':'#111113'}" stroke="#49494d"/>
        ${x?'<path d="M15 5H177V41H15Z" fill="url(#a-metal)" opacity=".25"/>':repeat(6,i=>`<path d="M16 ${9+i*5.4}h160" stroke="#272729" stroke-width="3.6"/>`)}
        ${word(37,25,9)}<g transform="translate(183 2)">${panel}</g>
        <path d="M224 1V44M12 2H227" stroke="#828283" stroke-width=".7"/>
        </g>`;
    } else if (shape.startsWith('srt-hv')) {
      const ru=Number(shape.slice(-1)), w=ru===6?78:ru*12.8, h=128, d=ru===6?77:67, x=135-(w+(headOn?0:d))/2, y=16, split=ru===6?w/2:w;
      body=`<g class="srt-high-tower" transform="translate(${x} ${y})">
        ${headOn?'':`        <path d="M0 3L${d} -7H${w+d}L${w} 3Z" fill="url(#a-metal)"/>
        <path d="M${w} 3L${w+d} -7V104L${w} ${h+3}Z" fill="url(#a-side)" stroke="#222328"/>
`}        <rect y="3" width="${w}" height="${h}" rx="2.3" fill="url(#a-edge)" stroke="#111216"/>
        <rect x="2" y="29" width="${split-4}" height="100" rx="1" fill="url(#a-dots)"/>
        <g transform="translate(2 5) scale(${(split-4)/38} .60)">${panel}</g>
        ${word(split/2,120,6)}
        ${ru===6?`<rect x="${split+1}" y="5" width="${w-split-3}" height="124" rx="1" fill="url(#a-dots)" stroke="#606167" stroke-width=".6"/>${word(split+(w-split)/2,120,6)}<path d="M${split} 4V131" stroke="#101116" stroke-width="1.1"/>`:'<path d="M-9 130h'+(w+18)+'v4H-9Z" fill="#37383b"/>'}
        </g>`;
    } else if (shape.startsWith('srt')) {
      const d=shape==='srt-short'?43:shape==='srt-long'?56:50, far=133+d;
      body = `<g transform="translate(${headOn?15:0} 0)">${headOn?'<path d="M87 141H153L157 148H83Z" fill="url(#a-edge)" stroke="#292b30"/>':`<path d="M109 115Q98 142 83 144Q78 147 86 148H145Q151 147 145 144Q135 143 134 125L${far-3} 100Q${far} 112 ${far+12} 113Q${far+16} 117 ${far-2} 118L142 144Z" fill="url(#a-edge)"/>
        <path d="M107 17L${107+d} 6H${far}L133 17Z" fill="url(#a-metal)"/>
        <path d="M133 17L${far} 6V110L133 144Z" fill="url(#a-shell)"/>
        <path d="M141 103l${Math.max(18,d-21)}-14v4l-${Math.max(18,d-21)} 14Z" fill="#171718"/>
`}        <rect x="107" y="17" width="26" height="127" rx="2" fill="url(#a-edge)"/>
        <g transform="translate(109 20) scale(.58 .61)">${panel}</g>
        <rect x="109" y="47" width="22" height="94" fill="url(#a-dots)"/>${word(120,132,6)}</g>`;
    } else if (shape==='smt-large') {
      body = `<g transform="translate(${headOn?107.5:71} 11)">
        ${headOn?'':`        <path d="M0 16L57 0H112L55 16Z" fill="url(#a-metal)"/>
        <path d="M55 16L112 0V111L55 138Z" fill="url(#a-shell)" stroke="#111215"/>
        <g transform="translate(61 30) skewY(-17)">${vents(6,13,3.5,3)}</g>
`}        <rect y="16" width="55" height="122" rx="2.5" fill="url(#a-edge)" stroke="#16171b"/>
        <path d="M4 16H51V74H4ZM4 77H51V134H4Z" fill="url(#a-shell)"/>
        <path d="M13 17Q27.5 13 42 17V137H13Z" fill="url(#a-rail)" stroke="#141418"/><g transform="translate(14 20) scale(.74 .78)">${panel}</g>
        <path d="M4 74H51" stroke="#777" stroke-width=".75"/>
        ${word(27.5,66,9)}</g>`;
    } else if (shape==='smx-hv4') {
      body=`<g transform="translate(${headOn?108.5:63} 10)">
        ${headOn?'':`        <path d="M0 16L74 0H127L53 16Z" fill="url(#a-shell)"/>
        <path d="M53 16L127 0V111L53 138Z" fill="url(#a-side)"/>
`}        <rect y="16" width="53" height="122" rx="2" fill="url(#a-edge)" stroke="#1d1e22"/>
        <rect x="2" y="18" width="25" height="118" rx="1" fill="#121317"/><rect x="29" y="18" width="22" height="118" rx="1" fill="#15161a"/>
        <g transform="translate(3 20) scale(.61 .61)">${panel}</g>
        ${repeat(6,i=>`<path d="M${4+i*3.7} 47V133M${31+i*3} 21V133" stroke="#43464b" stroke-width="1.9"/>`)}
        ${word(39,26,5.5)}
        <path d="M-5 136h65v5H-5Z${headOn?'':'M110 115h23v4h-23Z'}" fill="#393b3e"/>
        </g>`;
    } else if (shape==='smx-tower') {
      body = `<g transform="translate(${headOn?121:99} 8)">
        ${headOn?'':`        <path d="M0 10L49 0H77L28 10Z" fill="url(#a-shell)"/>
        <path d="M28 10L77 0V103L28 139Z" fill="url(#a-side)"/>
`}        <rect y="10" width="28" height="129" rx="2" fill="url(#a-shell)" stroke="#17171a"/>
        <g transform="translate(2 14) scale(.63 .63)">${panel}</g>
        <rect x="2.5" y="44" width="23" height="90" rx="1" fill="url(#a-metal)" opacity=".54"/>
        <rect x="4" y="45" width="20" height="88" rx="1" fill="url(#a-dots)"/>
        ${word(14,125,6)}<path d="M-7 138h43v4H-7Z" fill="#34373c"/></g>`;
    } else if (shape.startsWith('smt')) {
      const small=shape==='smt-small';
      body = `<g transform="translate(${headOn?(small?48.6:27):small?25:0} ${small?39:0}) scale(${small?.8:1} ${small?.73:1})">${headOn?'':`<path d="M64 26L129 7H200L152 26Z" fill="url(#a-metal)"/>
        <path d="M152 26L200 7V108L152 141Z" fill="url(#a-shell)"/>
        ${repeat(13,i=>`<path d="M183 ${28+i*2.7}l11 -5" stroke="#131315" stroke-width="1.4"/>`)}
`}        <path d="M64 26Q108 21 152 26V141H64Z" fill="url(#a-edge)" stroke="#171719"/>
        <path d="M85 28Q108 21 131 28V142Q108 136 85 142Z" fill="url(#a-shell)" stroke="#171719"/>
        <g transform="translate(89 32)">${panel}</g>
        <path d="M90 78Q108 82 126 78V142Q108 136 90 142Z" fill="url(#a-edge)" stroke="#141415"/>
        ${word(108,106,11)}</g>`;
    } else {
      const [w,h,d] = shape==='bx-compact' ? [54,76,68] : shape==='bx-small' ? [66,88,78] : [77,105,86];
      const dx=d, dy=24, x0=135-(w+(headOn?0:dx))/2, y0=143-h, g=w*.67, gx=(w-g)/2;
      body = `<g class="bx-housing" transform="translate(${x0} ${y0})">
        ${headOn?'':`        <path d="M0 0L${dx} -${dy}H${w+dx}L${w} 0Z" fill="url(#a-shell)"/>
        <path d="M${w} 0L${w+dx} -${dy}V${h-42}L${w} ${h}Z" fill="url(#a-edge)"/>
        <path d="M${w+12} 3L${w+dx-9} -15V8L${w+12} 28ZM${w+12} ${h-38}L${w+dx-9} ${h-64}V${h-45}L${w+12} ${h-14}Z" fill="url(#a-slots)"/>
        <path d="M${w} ${h*.58}L${w+dx} ${h*.58-dy}" stroke="#717277" stroke-width=".5"/>
`}        <rect width="${w}" height="${h}" rx="6" fill="url(#a-edge)" stroke="#1a1a1e"/>
        <rect x="${gx}" y="1" width="${g}" height="${h-2}" rx="4" fill="url(#a-glass)" stroke="#08080c"/>
        <path d="M${gx} ${h*.27}L${gx+g} ${h*(headOn?.27:.31)}v5L${gx} ${h*.32}Z" fill="url(#a-metal)" opacity=".7"/>
        <circle cx="${w/2}" cy="${h*.15}" r="4.5" fill="#111214" stroke="#505155"/>
        <path d="M${w/2} ${h*.15-2.7}v2.8m-2 -1a3 3 0 1 0 4 0" fill="none" stroke="#929495" stroke-width=".7"/>
        <path d="M${gx-1} ${h*.34}V${h*.9}M${gx+g+1} ${h*.34}V${h*.9}" stroke="#46494c" stroke-width=".95"/>
        ${word(w/2,h-10,8)}</g>`;

    }
    // The face-on view is independently centered, without perspective projection or hidden faces.
    // Narrower/deeper rating siblings intentionally share the same front where the OEM face is identical.
    const faceShadowY = shape==='strip'?120:shape.startsWith('eaton-3s')?(shape.endsWith('large')?127:120):
      shape==='rack-apc-1u'?92:shape.startsWith('rack-apc')?104:
      shape.startsWith('rack-srt-hv')?(shape.endsWith('4')?145:shape.endsWith('6')?136:134):
      shape.startsWith('rack-eaton-9-g2')?(shape.endsWith('4u')?148:138):
      shape==='rack-eaton-5-3u'||shape==='rack-eaton-9-3u'||shape.endsWith('g2-3u')?138:
      shape.startsWith('rack-eaton-5-g2')?128:shape.startsWith('rack')||shape.startsWith('cp-pr-rack')?109:148;
    return `<svg class="range-panel" viewBox="0 0 270 170" role="img" aria-label="${esc(label+' '+name)}">
      <defs>
        ${gradient('side',['15161a','2e3036','202126','191a1e'])}
        ${gradient('rail',['242529','62636a','17181d','49494f','1d1d22'])}
        <pattern id="a-perf" width="3" height="3" patternUnits="userSpaceOnUse">
          <circle cx=".75" cy=".75" r=".7" fill="#191a1d"/><circle cx="2.25" cy="2.25" r=".7" fill="#191a1d"/>
        </pattern>
        ${gradient('edge',['1d1e22','505054','28292d','17181a','3d3d41'])}
        ${gradient('shell',['101013','303035','141416','3c3d40'])}
        ${gradient('metal',['67686c','efefee','939498','45464b'])}
        ${gradient('glass',['171820','262932','0a0b0e'])}
        ${gradient('key',['141416','66676b','1b1b1c'])}
        <pattern id="a-slots" width="2" height="4" patternUnits="userSpaceOnUse"><rect width="2" height="4" fill="#222328"/><path d="M0 0v4" stroke="#101113" stroke-width="1.2"/></pattern>
        <pattern id="a-dots" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#333336"/><circle cx="1" cy="1" r="1.2"/><circle cx="3" cy="3" r="1.2"/></pattern>
      </defs>
      <g data-ups-sku="${esc(name.split(" ")[1])}" data-ups-shape="${esc(shape)}" data-ups-view="${headOn?'front':'side'}" class="ups-range">
        <ellipse cx="134" cy="${headOn?faceShadowY:shape.startsWith('eaton-3s-')?(shape.endsWith('large')?142:134):shape.startsWith('rack-eaton-9-g2')?148:shape.startsWith('rack-eaton-5-g2-3u')||shape.endsWith('eaton-5-3u')||shape.endsWith('eaton-9-3u')?137:shape.startsWith('rack')||shape.startsWith('cp-pr-rack')?112:146}" rx="${headOn?(shape.startsWith('rack')||shape.startsWith('cp-pr-rack')||shape==='strip'||shape.startsWith('eaton-3s')?108:34):shape==='srt'?64:106}" ry="${headOn?2:5}" opacity=".12"/>
        ${body}
        <g class="range-readings"${isSCRack(model)?' transform="translate(0 -25)"':''} font-size="9" fill="var(--primary-text-color,#777)">
          ${isSC(model)?'<path class="sc-cue" d="M99 149H171" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="6 6"/>':''}
          <text x="82" y="164" text-anchor="end" id="uplcd"/><text x="188" y="164" id="uplcds"/>
          <rect x="90" y="154" width="90" height="4" rx="2" class="range-charge"/>
          <rect x="90" y="161" width="90" height="3" rx="1.5" class="range-load"/>
        </g>
      </g></svg>`;
  };

  const outputLead = model => {
    const start = 112;
    return `M${start} 132 V140 Q${start} 148 ${start + 8} 148 H200 Q208 148 208 140 V128`;
  };
  const brPortrait = (label,headOn=false) => `<svg class="range-panel" viewBox="0 0 270 170" role="img" aria-label="${esc(label)}">
    <ellipse cx="135" cy="157" rx="48" ry="4" opacity=".14"/>
    <g transform="translate(${headOn?41.5:25} 0)">${br1500(headOn)}</g></svg>`;
  const SVG = (label, model, view) => model === "apc_br1500gi" ? brPortrait(label, view==='front') : typeof model === 'string' && UPS_RANGE[model] ? upsPortrait(label, model, view==='front') : `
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
 <path class="cable" d="${outputLead(model)}"/>
 <path class="amp out" d="${outputLead(model)}"/>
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
    ['output_current', 'mdi:current-ac', 'show_voltage', 'output_current'],
    ['power_factor', 'mdi:angle-acute', 'show_voltage', 'power_factor'],
    ['bypass', 'mdi:debug-step-over', 'show_voltage', 'bypass_voltage'],
    ['firmware', 'mdi:package-up', 'show_status', 'firmware'],
  ]; // fourth item: there only when entity_… is set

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
      if (isSC(rangeKey(c?.model))) {
        c=Object.fromEntries(Object.entries(c).filter(([k])=>scFields.has(k)));
        c.view=c.view==='side'?'side':'front';
      }
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { show_status: true, show_charge: true, show_runtime: true, show_load: true, show_power: true, show_voltage: true, show_energy: true, show_battery_voltage: true, show_nominal_power: true, show_beeper: true,
        battery_low: 20, load_max: 90, mains_min: 100, ...c };
      this._c.model = rangeKey(this._c.model);
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 12, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { const l = this._lang(); return T[l][k] ?? T.en[k] ?? UF.t(l, k) ?? k; }
    // libellé perso (option labels) sinon traduction
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass.states[id]; }
    _num(id) {
      const st=this._st(id);
      if (!UPS_RANGE[this._c.model]) return window.applianceNum(st);
      // Explicitly mapped numeric sensors, not a number parsed from a text prefix.
      const raw=String(st?.state??'').trim().replace(',','.');
      const v=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(raw)?Number(raw):NaN;
      return Number.isFinite(v)&&v>=0?v:NaN;
    }
    _watts(id) {
      if (!UPS_RANGE[this._c.model]) return window.applianceWatts(this._st(id));
      const u=String(this._unit(id,'W')).trim();
      return /^kw$/i.test(u)?this._num(id)*1000:/^w$/i.test(u)?this._num(id):NaN;
    }
    _volts(id) {
      const v=this._num(id);
      if(!UPS_RANGE[this._c.model])return v;
      const u=String(this._unit(id,'V')).trim();
      return u==='mV'?v/1000:u==='kV'?v*1000:/^v$/i.test(u)?v:NaN;
    }
    _amps(id) {
      const v=this._num(id);
      if(!UPS_RANGE[this._c.model])return v;
      const u=String(this._unit(id,'A')).trim();
      return u==='mA'?v/1000:/^a$/i.test(u)?v:NaN;
    }
    _unit(id, d) { const s = this._st(id); return (s && s.attributes && s.attributes.unit_of_measurement) || d; }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    // autonomie en minutes : NUT la donne en secondes
    _minutes(id) {
      const v = this._num(id); if (isNaN(v)) return NaN;
      const u = String(this._unit(id, 's')).trim().toLowerCase();
      if(UPS_RANGE[this._c.model]&&!['s','sec','secs','second','seconds','min','mins','minute','minutes','h','hr','hrs','hour','hours'].includes(u))return NaN;
      return UPS_RANGE[this._c.model] ? (/^(min|mins|minute|minutes)$/.test(u) ? v : /^(h|hr|hrs|hour|hours)$/.test(u) ? v * 60 : v / 60) : u==='min'?v:u==='h'?v*60:v/60;
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const c = this._c, uf = UNIFI[ufKey(c.model)], outs = uf && Array.isArray(c.outlets) ? c.outlets.slice(0, uf.pdu ? 20 : 14) : [];
      this._uf = uf; this._outs = outs; this._pow = Array.isArray(c.outlets_power) ? c.outlets_power : []; if (uf && uf.pdu) this._pow = outletPower(outs, this._pow);
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="uptitle"></div><div class="badge" id="upbadge"></div></div>
        ${uf ? UFSVG(c.name || uf.label, uf, outs.length, outs) : SVG(c.name || this._t('name'), c.model, c.view)}
        <div class="alert${uf ? ' line' : ''}" id="upalert"></div>
        <div class="tiles">${TILES.filter((t) => !t[3] || this._c[`entity_${t[3]}`]).map(([k, ic]) => `<div class="tile hide" data-k="${esc(k)}"><div class="l"><ha-icon icon="${esc(ic)}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity || this._c.entity_charge));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const cc = this._c, k = el.dataset.k;
        this._more({ charge: cc.entity_charge, runtime: cc.entity_runtime, load: cc.entity_load, power: cc.entity_power,
          input: cc.entity_input_voltage, output: cc.entity_output_voltage, energy: cc.entity_energy,
          battery_voltage: cc.entity_battery_voltage, nominal_power: cc.entity_nominal_power, beeper: cc.entity_beeper,
          output_current: cc.entity_output_current, power_factor: cc.entity_power_factor, bypass: cc.entity_bypass_voltage, firmware: cc.entity_firmware }[k]);
      }));
      root.querySelectorAll('.sock').forEach((g) => g.addEventListener('click', (e) => { e.stopPropagation(); this._more(outs[g.dataset.i]); }));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    _compute() {
      const c = this._c, s = this._st(c.entity);
      if (isSC(c.model)) return scReport(this._hass,c);
      const scoped = !!UPS_RANGE[c.model];
      const percent = (id, max) => {
        const value = this._num(id);
        if (!scoped) return value;
        return String(this._unit(id, '%')).trim() === '%' && Number.isFinite(value) && value >= 0 && value <= max ? value : NaN;
      };
      const charge = percent(c.entity_charge,100), vin = this._volts(c.entity_input_voltage);
      let load = percent(c.entity_load,Infinity); if (this._uf && this._uf.pdu && isNaN(load)) load = this._watts(c.entity_power) / (this._watts(c.entity_nominal_power) || NaN) * 100; // the USP PDU Pro reports watts only
      const raw = s ? String(s.state) : '', up = raw.toUpperCase(), alerts = [], negated = scoped && /\b(?:NOT|NO|WITHOUT)\b/.test(up);
      // codes NUT (OL, OB, LB, CHRG, RB, OVER…) et libellés en clair
      if (!negated && /\bRB\b|REPLACE/.test(up)) alerts.push('replace_battery');
      if ((!negated && /\bOVER\b|OVERLOAD/.test(up)) || (!isNaN(load) && load > Number(c.load_max))) alerts.push('overload');
      let st;
      if (s && /^(unavailable|unknown)$/.test(raw)) st = 'unavailable';
      else if (s && s.entity_id.startsWith('binary_sensor.')) st = raw === 'on' ? 'online' : UPS_RANGE[c.model] && raw !== 'off' ? 'unavailable' : 'on_battery';
      else if (s && !negated && (scoped ? /\bOFF\b|\bOFFLINE\b/.test(up) : /\bOFF\b|OFFLINE|\bFSD\b/.test(up))) st = 'offline';
      else if (scoped && s) {
        // Source and charge direction are separate NUT facts.
        const line = /\bOL\b|\bON ?LINE\b|\bSECTEUR\b/.test(up);
        const battery = /\bOB\b|\bON ?BATT(?:ERY)?\b|\bSUR BATTERIE\b/.test(up);
        // FSD is a forced-shutdown flag, not proof that output is already off.
        st = negated || /\b(?:FSD|BYPASS|WAIT|TEST|ALARM)\b/.test(up) || line === battery ? 'unavailable' : line ? 'online' : 'on_battery';
      }
      else if (scoped) st = 'unavailable';
      else if (s && /\bOB\b|ON ?BATT|DISCHRG|DISCHARG|SUR BATTERIE/.test(up)) st = 'on_battery';
      else if (s && /\bLB\b|LOW ?BATT/.test(up)) st = 'on_battery';
      else if (s && /\bOL\b|ONLINE|SECTEUR|\bCHRG\b|CHARGING/.test(up)) st = 'online';
      else if (!isNaN(vin)) st = vin < Number(c.mains_min) ? 'on_battery' : 'online';
      else if (!UPS_RANGE[c.model] && !s && !isNaN(charge)) st = 'online';
      else st = UPS_RANGE[c.model] ? 'unavailable' : s ? 'online' : 'unavailable';
      const low = (!negated && /\bLB\b|LOW ?BATT/.test(up)) || (!isNaN(charge) && charge < Number(c.battery_low));
      if (st === 'on_battery' && low) st = 'low_battery';
      if (st === 'online' && (scoped ? /\bCHRG\b|\bCHARGING\b/ : /\bCHRG\b|CHARGING/).test(up) && (!scoped || !/\bDISCHRG\b|\bDISCHARGING\b/.test(up))) st = 'charging';
      if (st === 'low_battery' || (scoped && low)) alerts.unshift('low_battery');
      if(scoped&&!negated){if(/\bFSD\b/.test(up))alerts.push('FSD');if(/\bALARM\b/.test(up))alerts.push('ALARM');if(/\bBYPASS\b/.test(up))alerts.push('bypass');}
      return { st, charge, load, vin, alerts };
    }

    // UniFi: state of the device on the network, then its power. Off the network, nothing is known of the power any more
    _unifi(st, charge) {
      const c = this._c, r = this._root, card = this._card, m = this._c.entity, key = m ? UF.key(this._st(m), this._st(c.entity_reboot), this._st(c.entity_firmware)) : st === 'unavailable' ? 'unavailable' : 'connected';
      const base = UF.base(key), lost = base === 'offline' || base === 'unavailable' || key === 'restarting';
      card.classList.add('uf'); if (lost) { card.classList.remove(st); card.classList.add('lost'); }
      card.classList.toggle('lit', base === 'offline' && key !== 'disconnected'); card.classList.toggle('dead', key === 'disconnected'); card.classList.toggle('uf-gone', base === 'unavailable'); card.classList.toggle('nobat', isNaN(charge));
      UF.show(card, key); if (base === 'unavailable') card.classList.add('uf-gone'); UF.led(card, this._st(c.entity_led)); card.classList.toggle('fwnew', UF.firmware(this._st(c.entity_firmware))[0]);
      const n = isNaN(charge) || charge <= 0 ? 0 : Math.min(5, Math.floor(charge / 20) + 1);
      r.querySelectorAll('.ld').forEach((el, i) => el.setAttribute('class', `ld${i < n ? ' on' : ''}`));
      r.querySelectorAll('.sock').forEach((g) => {
        const i = g.dataset.i, s = this._st(this._outs[i]), p = this._st(this._pow[i]), v = s ? String(s.state) : '', w = this._watts(this._pow[i]);
        const k = v === 'on' ? 'on' : v === 'off' ? 'off' : 'gone'; g.setAttribute('class', `sock ${g.dataset.c || (this._uf.pro || this._uf.pdu ? 'tl ' : '')}${k}${w > .5 ? ' pow' : ''}`);
        const t = g.querySelector('.pw'); if (t) t.textContent = !p || isNaN(w) || k !== 'on' ? '' : w >= 999.5 ? `${this._fmt(w / 1000, 1)} kW` : `${this._fmt(w, 0)} W`;
        g.querySelector('title').textContent = [(s && s.attributes.friendly_name) || this._outs[i], p && !isNaN(w) ? `${this._fmt(w, 0)} W` : ''].filter(Boolean).join(' · ');
      });
      return key === 'connected' ? (this._uf.pdu ? UF.t(this._lang(), 'p_yes') : this._t(st)) : key === 'disconnected' ? UF.t(this._lang(), 'offline') : lost || st === 'online' ? this._t(key) : `${this._t(key)} · ${this._t(st)}`;
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card;
      const { st, charge, load, vin, alerts } = this._compute();
      const clamp = (x) => Math.max(0, Math.min(1, x));
      const bat = isNaN(charge) ? (UPS_RANGE[c.model] ? 0 : 1) : clamp(charge / 100);
      card.className = `${st}${UPS_RANGE[c.model] ? ' ups-range-model' : ''} ${!Number.isFinite(charge) ? '' : bat < 0.2 ? 'lowbat' : bat < 0.5 ? 'midbat' : ''} ${c.animations === false ? 'noanim' : ''}`;
      card.style.setProperty('--bat', bat.toFixed(3));
      card.style.setProperty('--load', Number.isFinite(load) ? String(clamp(load / 100)) : '0');
      card.classList.toggle('no-charge', !!UPS_RANGE[c.model] && !Number.isFinite(charge));
      card.classList.toggle('no-load', !!UPS_RANGE[c.model] && !Number.isFinite(load));
      // barre de LED : une LED par tranche de 20 % de charge connectée
      const n = isNaN(load) ? 0 : Math.ceil(clamp(load / 100) * 5);
      r.querySelectorAll('.ld').forEach((el, i) => el.setAttribute('class', `ld${i < n ? ' on' : ''}${i >= 3 ? ' hi' : ''}${i >= 4 ? ' max' : ''}`));

      const rt = this._minutes(c.entity_runtime);
      // minutes arrondies d'abord, puis découpées en h / min (évite « 1 h 60 »)
      const fmtRt = (m0) => { if (isNaN(m0)) return '--'; const m = Math.round(m0); return m >= 60 ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}` : `${m} min`; };
      r.getElementById('uplcd').textContent = st === 'offline' || st === 'unavailable' ? '- - -' : isNaN(charge) ? (st === 'online' || (UPS_RANGE[c.model] && st === 'charging') ? 'AC' : 'BATT') : `${Math.round(charge)}%`;
      r.getElementById('uplcds').textContent = st === 'on_battery' || st === 'low_battery' ? (isNaN(rt) ? 'BATT' : fmtRt(rt)) : st === 'charging' ? 'CHARGE' : isNaN(vin) ? 'UPS' : `${Math.round(vin)} V`;

      if (UPS_RANGE[c.model] && (st === 'offline' || st === 'unavailable')) {
        r.getElementById('uplcds').textContent = '';
        if (this._st(c.entity)?.state === 'unknown') r.getElementById('uplcd').textContent = '?';
      }
      r.getElementById('uptitle').textContent = c.name || (this._uf ? this._uf.label : UPS_RANGE[c.model]?.[0] || this._t('name'));
      const badge = r.getElementById('upbadge'); badge.textContent = this._uf ? this._unifi(st, charge) : this._t(st); badge.style.display = c.show_status === false ? 'none' : '';
      const al = r.getElementById('upalert'); al.textContent = alerts.map((a) => ['FSD','ALARM'].includes(a)?a:this._t(a)).join(' · '); if (this._uf) al.title = al.textContent; al.classList.toggle('on', alerts.length > 0);

      const pw = this._watts(c.entity_power), vout = this._volts(c.entity_output_voltage), energy = UPS_RANGE[c.model] && !/^(?:[kM]?Wh)$/i.test(this._unit(c.entity_energy,'kWh')) ? NaN : this._num(c.entity_energy);
      const vbat = this._volts(c.entity_battery_voltage), pnom = this._watts(c.entity_nominal_power);
      if (this._uf && this._uf.pro) { // its screen: outlets, load, charge; the same picture on the case
        card.style.setProperty('--load', isNaN(load) ? 0 : clamp(load / 100).toFixed(3)); card.classList.toggle('nold', isNaN(load) && isNaN(pw));
        r.getElementById('uplw').textContent = [isNaN(pw) ? '' : `${this._fmt(pw, 0)} W`, isNaN(load) ? '' : `${this._fmt(load, 0)} %`].filter(Boolean).join(' · ');
        const p = r.getElementById('upscn').cloneNode(true); p.querySelectorAll('[id],[data-i]').forEach((e) => { e.removeAttribute('id'); e.removeAttribute('data-i'); }); r.querySelector('.mini').replaceChildren(...p.childNodes);
      }
      if (this._uf && this._uf.pdu) { // its power, the limit, and the bar between them
        card.style.setProperty('--load', isNaN(load) ? 0 : clamp(load / 100).toFixed(3)); card.classList.toggle('nold', isNaN(load)); card.classList.toggle('over', alerts.includes('overload'));
        r.getElementById('uplcd').textContent = isNaN(pw) ? (c.entity_power ? '--' : '') : `${this._fmt(pw, 0)} W`; r.getElementById('uplcds').textContent = isNaN(pnom) ? '' : `/ ${this._fmt(pnom, 0)} W`; r.getElementById('uplw').textContent = isNaN(load) ? '' : `${this._fmt(load, 0)} %`;
      }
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
        output_current: [c.entity_output_current, this._fmt(this._amps(c.entity_output_current), 1), 'A'],
        power_factor: [c.entity_power_factor, this._fmt(this._num(c.entity_power_factor), 2), this._unit(c.entity_power_factor, '')],
        bypass: [c.entity_bypass_voltage, this._fmt(this._volts(c.entity_bypass_voltage), 0), 'V'],
        firmware: [this._uf && c.entity_firmware, UF.firmware(this._st(c.entity_firmware))[1], ''],
      };
      const bad = { charge: alerts.includes('low_battery'), load: alerts.includes('overload'), input: st === 'on_battery' || st === 'low_battery' };
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`); if (!el) return; const [show, val, unit] = V[k];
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
    setConfig(c) { const m=rangeKey(c.model); this._c = m===c.model ? c : {...c,model:m}; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          const prior=this._c.model; this._c = e.detail.value;
          if(this._c.model!==prior) this._draw();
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
        { name: 'model', selector: { select: { mode: 'dropdown', custom_value: true, options: [['cyberpower_vp1000', 'CyberPower VP1000ELCD (legacy photo)'], ['apc_bx950', 'APC Back-UPS 950'], ['eaton_5sc', 'Eaton 5SC'], ['eaton_3s', 'Eaton 3S'], ...Object.entries(UPS_RANGE).filter(([k])=>!isSC(k)).map(([value,[label]])=>[value,label]), ...Object.entries(UNIFI).map(([k, m]) => [k, m.label]), ...Object.keys(SC_DEPTH).map(k=>[k,UPS_RANGE[k][0]])].map(([value, label]) => ({ value, label })) } } },
        ...(UPS_RANGE[this._c.model] ? [{ name: 'view', default: isSC(this._c.model)?'front':'side', selector: { select: { mode: 'dropdown', options: ['front','side'].map(value=>({value,label:T[window.applianceLang(T,this._c,this._hass)]['v_'+value]})) } } }] : []),
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        ent('entity'), ent('entity_charge', 'sensor'), ent('entity_runtime', 'sensor'), ent('entity_load', 'sensor'), ent('entity_power', 'sensor'),
        ent('entity_input_voltage', 'sensor'), ent('entity_output_voltage', 'sensor'), ent('entity_energy', 'sensor'),
        ent('entity_battery_voltage', 'sensor'), ent('entity_nominal_power', 'sensor'), ent('entity_beeper'),
        ...(ufKey(this._c.model) ? [ent('entity_output_current', 'sensor'), ent('entity_power_factor', 'sensor'), ent('entity_bypass_voltage', 'sensor'), ent('entity_firmware', 'update'), ent('entity_led', 'light'), ent('entity_reboot', 'button'),
          { name: 'outlets', selector: { entity: { domain: 'switch', multiple: true } } }, { name: 'outlets_power', selector: { entity: { domain: 'sensor', multiple: true } } }] : []),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        { type: 'grid', name: '', schema: [num('battery_low', 0, 100, 1, 20, '%'), num('load_max', 10, 100, 1, 90, '%'), num('mains_min', 0, 250, 1, 100, 'V')] },
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [
          bool('show_status'), bool('show_charge'), bool('show_runtime'), bool('show_load'), bool('show_power'), bool('show_voltage'), bool('show_energy'), bool('show_battery_voltage'), bool('show_nominal_power'), bool('show_beeper'), bool('animations'),
        ] },
      ];
      if (isSC(this._c.model)) {
        this._form.schema=this._form.schema.map(f=>f.schema?{...f,schema:f.schema.filter(x=>scFields.has(x.name))}:f)
          .filter(f=>f.schema?f.schema.length:scFields.has(f.name));
      }
      if ((UNIFI[ufKey(this._c.model)] || {}).pdu) { // no battery, and only its power is measured
        const own = (l) => l.filter((f) => !/^(entity|show)_(charge|runtime|load|battery_voltage|input_voltage|output_\w+|voltage|power_factor|bypass_voltage|energy|beeper)$|^(battery_low|mains_min)$/.test(f.name)).map((f) => (f.schema ? { ...f, schema: own(f.schema) } : f));
        this._form.schema = own(this._form.schema);
      }
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => s.name==='view' ? (T[window.applianceLang(T, this._c, this._hass)].view ?? T.en.view) : ['entity_runtime', 'show_runtime'].includes(s.name)
        ? (T[window.applianceLang(T, null, this._hass)].runtime ?? T.en.runtime)
        : window.applianceEditorLabel(s.name === 'model' ? 'mini_pc_model' : s.name, this._hass);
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
