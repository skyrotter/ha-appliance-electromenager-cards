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

  const T = {"en":{"name":"UPS","online":"On mains","charging":"Charging","on_battery":"On battery","low_battery":"Low battery","offline":"Off","unavailable":"Unavailable","charge":"Battery","runtime":"Runtime","load":"Load","power":"Power","input":"Input","output":"Output","energy":"Energy","battery_voltage":"Battery voltage","nominal_power":"Rated power","beeper":"Buzzer","overload":"Overload","replace_battery":"Replace the battery","output_current":"Output current","power_factor":"Power factor","bypass":"Bypass"},"cs":{"name":"UPS","online":"Ze sítě","charging":"Nabíjí se","on_battery":"Z baterie","low_battery":"Slabá baterie","offline":"Vypnuto","unavailable":"Nedostupné","charge":"Baterie","runtime":"Výdrž","load":"Zatížení","power":"Výkon","input":"Vstup","output":"Výstup","energy":"Energie","battery_voltage":"Napětí baterie","nominal_power":"Jmenovitý výkon","beeper":"Bzučák","overload":"Přetížení","replace_battery":"Vyměňte baterii","output_current":"Výstupní proud","power_factor":"Účiník","bypass":"Bypass"},"da":{"name":"UPS","online":"På elnettet","charging":"Oplader","on_battery":"På batteri","low_battery":"Lavt batteri","offline":"Slukket","unavailable":"Utilgængelig","charge":"Batteri","runtime":"Driftstid","load":"Belastning","power":"Effekt","input":"Indgang","output":"Udgang","energy":"Energi","battery_voltage":"Batterispænding","nominal_power":"Mærkeeffekt","beeper":"Summer","overload":"Overbelastning","replace_battery":"Skift batteriet","output_current":"Udgangsstrøm","power_factor":"Effektfaktor","bypass":"Bypass"},"de":{"name":"USV","online":"Netzbetrieb","charging":"Lädt","on_battery":"Batteriebetrieb","low_battery":"Batterie schwach","offline":"Aus","unavailable":"Nicht verfügbar","charge":"Batterie","runtime":"Laufzeit","load":"Last","power":"Leistung","input":"Eingang","output":"Ausgang","energy":"Energie","overload":"Überlast","replace_battery":"Batterie ersetzen","battery_voltage":"Akkuspannung","nominal_power":"Nennleistung","beeper":"Summer","output_current":"Ausgangsstrom","power_factor":"Leistungsfaktor","bypass":"Bypass"},"es":{"name":"SAI","online":"En red","charging":"Cargando","on_battery":"Con batería","low_battery":"Batería baja","offline":"Apagado","unavailable":"No disponible","charge":"Batería","runtime":"Autonomía","load":"Carga","power":"Potencia","input":"Entrada","output":"Salida","energy":"Energía","battery_voltage":"Tensión batería","nominal_power":"Potencia nominal","beeper":"Zumbador","overload":"Sobrecarga","replace_battery":"Cambia la batería","output_current":"Corriente de salida","power_factor":"Factor de potencia","bypass":"Bypass"},"fr":{"name":"Onduleur","online":"Sur secteur","charging":"En charge","on_battery":"Sur batterie","low_battery":"Batterie faible","offline":"Éteint","unavailable":"Indisponible","charge":"Batterie","runtime":"Autonomie","load":"Charge","power":"Puissance","input":"Entrée","output":"Sortie","energy":"Énergie","battery_voltage":"Tension batterie","nominal_power":"Puissance nominale","beeper":"Alarme sonore","overload":"Surcharge","replace_battery":"Batterie à remplacer","output_current":"Courant de sortie","power_factor":"Facteur de puissance","bypass":"Bypass"},"hu":{"name":"UPS","online":"Hálózatról","charging":"Töltés","on_battery":"Akkuról","low_battery":"Alacsony akkuszint","offline":"Ki","unavailable":"Nem elérhető","charge":"Akkumulátor","runtime":"Futási idő","load":"Terhelés","power":"Teljesítmény","input":"Bemenet","output":"Kimenet","energy":"Energia","battery_voltage":"Akkumulátorfeszültség","nominal_power":"Névleges teljesítmény","beeper":"Hangjelző","overload":"Túlterhelés","replace_battery":"Cseréld az akkut","output_current":"Kimeneti áram","power_factor":"Teljesítménytényező","bypass":"Bypass"},"it":{"name":"UPS","online":"Da rete","charging":"In carica","on_battery":"A batteria","low_battery":"Batteria scarica","offline":"Spento","unavailable":"Non disponibile","charge":"Batteria","runtime":"Autonomia","load":"Carico","power":"Potenza","input":"Ingresso","output":"Uscita","energy":"Energia","battery_voltage":"Tensione batteria","nominal_power":"Potenza nominale","beeper":"Cicalino","overload":"Sovraccarico","replace_battery":"Sostituire la batteria","output_current":"Corrente in uscita","power_factor":"Fattore di potenza","bypass":"Bypass"},"nb":{"name":"UPS","online":"På strømnett","charging":"Lader","on_battery":"På batteri","low_battery":"Lavt batteri","offline":"Av","unavailable":"Utilgjengelig","charge":"Batteri","runtime":"Driftstid","load":"Belastning","power":"Effekt","input":"Inngang","output":"Utgang","energy":"Energi","battery_voltage":"Batterispenning","nominal_power":"Nominell effekt","beeper":"Summer","overload":"Overbelastning","replace_battery":"Bytt batteriet","output_current":"Utgangsstrøm","power_factor":"Effektfaktor","bypass":"Bypass"},"nl":{"name":"UPS","online":"Op net","charging":"Laden","on_battery":"Op batterij","low_battery":"Batterij bijna leeg","offline":"Uit","unavailable":"Niet beschikbaar","charge":"Batterij","runtime":"Looptijd","load":"Belasting","power":"Vermogen","input":"Ingang","output":"Uitgang","energy":"Energie","battery_voltage":"Accuspanning","nominal_power":"Nominaal vermogen","beeper":"Zoemer","overload":"Overbelasting","replace_battery":"Vervang de batterij","output_current":"Uitgangsstroom","power_factor":"Vermogensfactor","bypass":"Bypass"},"pl":{"name":"UPS","online":"Zasilanie sieciowe","charging":"Ładowanie","on_battery":"Praca z baterii","low_battery":"Niski poziom baterii","offline":"Wył.","unavailable":"Niedostępny","charge":"Bateria","runtime":"Czas pracy","load":"Obciążenie","power":"Moc","input":"Wejście","output":"Wyjście","energy":"Energia","battery_voltage":"Napięcie baterii","nominal_power":"Moc znamionowa","beeper":"Brzęczyk","overload":"Przeciążenie","replace_battery":"Wymień baterię","output_current":"Prąd wyjściowy","power_factor":"Współczynnik mocy","bypass":"Obejście"},"pt-BR":{"name":"Nobreak","online":"Alimentação pela rede","charging":"Carregando","on_battery":"Alimentação pela bateria","low_battery":"Bateria fraca","offline":"Desligado","unavailable":"Indisponível","charge":"Bateria","runtime":"Autonomia","load":"Carga","power":"Potência","input":"Entrada","output":"Saída","energy":"Energia","battery_voltage":"Tensão da bateria","nominal_power":"Potência nominal","beeper":"Avisador sonoro","overload":"Sobrecarga","replace_battery":"Substitua a bateria","output_current":"Corrente de saída","power_factor":"Fator de potência","bypass":"Bypass"},"pt-PT":{"name":"UPS","online":"Alimentação pela rede","charging":"A carregar","on_battery":"Alimentação pela bateria","low_battery":"Bateria fraca","offline":"Desligado","unavailable":"Indisponível","charge":"Bateria","runtime":"Autonomia","load":"Carga","power":"Potência","input":"Entrada","output":"Saída","energy":"Energia","battery_voltage":"Tensão da bateria","nominal_power":"Potência nominal","beeper":"Avisador sonoro","overload":"Sobrecarga","replace_battery":"Substitua a bateria","output_current":"Corrente de saída","power_factor":"Fator de potência","bypass":"Bypass"},"ro":{"name":"UPS","online":"Pe rețea","charging":"Se încarcă","on_battery":"Pe baterie","low_battery":"Baterie descărcată","offline":"Oprit","unavailable":"Indisponibil","charge":"Baterie","runtime":"Autonomie","load":"Sarcină","power":"Putere","input":"Intrare","output":"Ieșire","energy":"Energie","battery_voltage":"Tensiune baterie","nominal_power":"Putere nominală","beeper":"Sonerie","overload":"Suprasarcină","replace_battery":"Înlocuiți bateria","output_current":"Curent de ieșire","power_factor":"Factor de putere","bypass":"Bypass"},"ru":{"name":"ИБП","online":"От сети","charging":"Зарядка","on_battery":"От батареи","low_battery":"Низкий заряд","offline":"Выкл.","unavailable":"Недоступно","charge":"Батарея","runtime":"Автономия","load":"Нагрузка","power":"Мощность","input":"Вход","output":"Выход","energy":"Энергия","battery_voltage":"Напряжение АКБ","nominal_power":"Номинальная мощность","beeper":"Зуммер","overload":"Перегрузка","replace_battery":"Замените батарею","output_current":"Выходной ток","power_factor":"Коэффициент мощности","bypass":"Байпас"},"sr":{"name":"UPS","online":"Мрежно напајање","charging":"Пуњење","on_battery":"Напајање из батерије","low_battery":"Слаба батерија","offline":"Искључено","unavailable":"Недоступно","charge":"Батерија","runtime":"Време рада","load":"Оптерећење","power":"Снага","input":"Улаз","output":"Излаз","energy":"Енергија","battery_voltage":"Напон батерије","nominal_power":"Називна снага","beeper":"Зујалица","overload":"Преоптерећење","replace_battery":"Замените батерију","output_current":"Излазна струја","power_factor":"Фактор снаге","bypass":"Бајпас"},"sr-Latn":{"name":"UPS","online":"Mrežno napajanje","charging":"Punjenje","on_battery":"Napajanje iz baterije","low_battery":"Slaba baterija","offline":"Isključeno","unavailable":"Nedostupno","charge":"Baterija","runtime":"Vreme rada","load":"Opterećenje","power":"Snaga","input":"Ulaz","output":"Izlaz","energy":"Energija","battery_voltage":"Napon baterije","nominal_power":"Nazivna snaga","beeper":"Zujalica","overload":"Preopterećenje","replace_battery":"Zamenite bateriju","output_current":"Izlazna struja","power_factor":"Faktor snage","bypass":"Bajpas"},"sv":{"name":"UPS","online":"På elnät","charging":"Laddar","on_battery":"På batteri","low_battery":"Lågt batteri","offline":"Av","unavailable":"Otillgänglig","charge":"Batteri","runtime":"Gångtid","load":"Last","power":"Effekt","input":"Ingång","output":"Utgång","energy":"Energi","battery_voltage":"Batterispänning","nominal_power":"Märkeffekt","beeper":"Summer","overload":"Överbelastning","replace_battery":"Byt batteri","output_current":"Utström","power_factor":"Effektfaktor","bypass":"Förbikoppling"},"tr":{"name":"UPS","online":"Şebekede","charging":"Şarj oluyor","on_battery":"Aküde","low_battery":"Düşük akü","offline":"Kapalı","unavailable":"Kullanılamıyor","charge":"Akü","runtime":"Çalışma süresi","load":"Yük","power":"Güç","input":"Giriş","output":"Çıkış","energy":"Enerji","battery_voltage":"Akü gerilimi","nominal_power":"Anma gücü","beeper":"Sesli uyarı","overload":"Aşırı yük","replace_battery":"Aküyü değiştirin","output_current":"Çıkış akımı","power_factor":"Güç faktörü","bypass":"Baypas"},"uk":{"name":"ДБЖ","online":"Від мережі","charging":"Заряджається","on_battery":"Від акумулятора","low_battery":"Низький заряд","offline":"Вимк.","unavailable":"Недоступно","charge":"Акумулятор","runtime":"Час роботи","load":"Навантаження","power":"Потужність","input":"Вхід","output":"Вихід","energy":"Енергія","battery_voltage":"Напруга акумулятора","nominal_power":"Номінальна потужність","beeper":"Зумер","overload":"Перевантаження","replace_battery":"Замініть акумулятор","output_current":"Вихідний струм","power_factor":"Коефіцієнт потужності","bypass":"Байпас"}};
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

    _t(k) { const l = this._lang(); return T[l][k] ?? T.en[k] ?? UF.t(l, k) ?? k; }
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
      const c = this._c, uf = UNIFI[ufKey(c.model)], outs = uf && Array.isArray(c.outlets) ? c.outlets.slice(0, uf.pdu ? 20 : 14) : [];
      this._uf = uf; this._outs = outs; this._pow = Array.isArray(c.outlets_power) ? c.outlets_power : []; if (uf && uf.pdu) this._pow = outletPower(outs, this._pow);
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="uptitle"></div><div class="badge" id="upbadge"></div></div>
        ${uf ? UFSVG(c.name || uf.label, uf, outs.length, outs) : SVG(c.name || this._t('name'), c.model)}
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
      let load = this._num(c.entity_load); if (this._uf && this._uf.pdu && isNaN(load)) load = this._watts(c.entity_power) / (this._watts(c.entity_nominal_power) || NaN) * 100; // the USP PDU Pro reports watts only
      const charge = this._num(c.entity_charge), vin = this._num(c.entity_input_voltage);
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

      r.getElementById('uptitle').textContent = c.name || (this._uf ? this._uf.label : this._t('name'));
      const badge = r.getElementById('upbadge'); badge.textContent = this._uf ? this._unifi(st, charge) : this._t(st); badge.style.display = c.show_status === false ? 'none' : '';
      const al = r.getElementById('upalert'); al.textContent = alerts.map((a) => this._t(a)).join(' · '); if (this._uf) al.title = al.textContent; al.classList.toggle('on', alerts.length > 0);

      const pw = this._watts(c.entity_power), vout = this._num(c.entity_output_voltage), energy = this._num(c.entity_energy);
      const vbat = this._num(c.entity_battery_voltage), pnom = this._watts(c.entity_nominal_power);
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
        output_current: [c.entity_output_current, this._fmt(this._num(c.entity_output_current), 1), 'A'],
        power_factor: [c.entity_power_factor, this._fmt(this._num(c.entity_power_factor), 2), this._unit(c.entity_power_factor, '')],
        bypass: [c.entity_bypass_voltage, this._fmt(this._num(c.entity_bypass_voltage), 0), 'V'],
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
        { name: 'model', selector: { select: { mode: 'dropdown', custom_value: true, options: [['cyberpower_vp1000', 'CyberPower VP1000ELCD'], ['apc_bx950', 'APC Back-UPS 950'], ['eaton_5sc', 'Eaton 5SC'], ['eaton_3s', 'Eaton 3S'], ...Object.entries(UNIFI).map(([k, m]) => [k, m.label])].map(([value, label]) => ({ value, label })) } } },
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
      if ((UNIFI[ufKey(this._c.model)] || {}).pdu) { // no battery, and only its power is measured
        const own = (l) => l.filter((f) => !/^(entity|show)_(charge|runtime|load|battery_voltage|input_voltage|output_\w+|voltage|power_factor|bypass_voltage|energy|beeper)$|^(battery_low|mains_min)$/.test(f.name)).map((f) => (f.schema ? { ...f, schema: own(f.schema) } : f));
        this._form.schema = own(this._form.schema);
      }
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => ['entity_runtime', 'show_runtime'].includes(s.name)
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
