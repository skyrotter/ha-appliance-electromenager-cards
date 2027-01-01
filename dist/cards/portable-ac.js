/* Carte « Climatiseur mobile » — custom:appliance-portable-ac-card
 * Climatiseur monobloc portable avec gaine d'évacuation (Tuya / Smart Life / Midea / De'Longhi…) : dessin SVG du bloc sur roulettes,
 * écran avec la consigne, grille de soufflage, réservoir de condensats et gaine qui part vers la fenêtre.
 * Entités (toutes facultatives) : climate (mode, consigne, température, ventilation) ou simple interrupteur ; température, consigne,
 * ventilation, minuterie, réservoir (plein / niveau), puissance, énergie du jour (kWh), coût (capteur ou price_per_kwh). Boutons : marche / arrêt, consigne − / +, mode.
 * Animations : air froid bleu qui sort de la grille (orange en chauffage, gris en ventilation), air chaud orange qui part par la gaine
 * vers l'extérieur, gouttes qui tombent dans le réservoir en déshumidification, réservoir plein qui clignote en rouge, écran qui
 * s'éteint à l'arrêt. La vitesse des flux suit la ventilation.
 * États : off, cooling, dry, fan, heating, idle, unavailable. Alerte : réservoir plein.
 */
(() => {
  const TAG = 'appliance-portable-ac-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Portable air conditioner","off":"Off","cooling":"Cooling","dry":"Dehumidifying","fan":"Fan","heating":"Heating","idle":"At target","unavailable":"Unavailable","lcd_cooling":"COOL","lcd_dry":"DRY","lcd_fan":"FAN","lcd_heating":"HEAT","lcd_idle":"READY","tank_full":"Water tank full: empty it","temperature":"Temperature","target":"Target","fan_label":"Fan","timer":"Timer","tank":"Tank","power":"Power","energy":"Elec. energy","cost":"Cost","full":"Full","ok":"OK","temp_down":"Lower","temp_up":"Raise","mode":"Mode","fan_low":"Low","fan_medium":"Medium","fan_high":"High","fan_auto":"Auto","selected_mode":"Selected mode","reported_enabled":"Reported enabled","native_humidity":"Humidity"},"cs":{"name":"Mobilní klimatizace","off":"Vypnuto","cooling":"Chladí","dry":"Odvlhčuje","fan":"Ventilátor","heating":"Topí","idle":"Cíle dosaženo","unavailable":"Nedostupné","lcd_cooling":"CHLAD","lcd_dry":"SUCH","lcd_fan":"VENT","lcd_heating":"TOPÍ","lcd_idle":"PŘIPRAV","tank_full":"Nádrž na vodu je plná: vyprázdněte ji","temperature":"Teplota","target":"Cíl","fan_label":"Ventilátor","timer":"Časovač","tank":"Nádrž","power":"Výkon","energy":"El. energie","cost":"Cena","full":"Plná","ok":"OK","temp_down":"Snížit","temp_up":"Zvýšit","mode":"Režim","fan_low":"Nízká","fan_medium":"Střední","fan_high":"Vysoká","fan_auto":"Auto","selected_mode":"Zvolený režim","reported_enabled":"Hlášeno zapnuto","native_humidity":"Vlhkost"},"da":{"name":"Mobil aircondition","off":"Slukket","cooling":"Køler","dry":"Affugter","fan":"Ventilator","heating":"Opvarmer","idle":"På mål","unavailable":"Utilgængelig","lcd_cooling":"KØL","lcd_dry":"TØR","lcd_fan":"VENT","lcd_heating":"VARME","lcd_idle":"KLAR","tank_full":"Vandtanken er fuld: tøm den","temperature":"Temperatur","target":"Mål","fan_label":"Ventilator","timer":"Timer","tank":"Tank","power":"Effekt","energy":"El-energi","cost":"Pris","full":"Fuld","ok":"OK","temp_down":"Sænk","temp_up":"Hæv","mode":"Tilstand","fan_low":"Lav","fan_medium":"Middel","fan_high":"Høj","fan_auto":"Auto","selected_mode":"Valgt tilstand","reported_enabled":"Rapporteret aktiveret","native_humidity":"Luftfugtighed"},"de":{"name":"Mobile Klimaanlage","off":"Aus","cooling":"Kühlt","dry":"Entfeuchtet","fan":"Lüften","heating":"Heizt","idle":"Soll erreicht","unavailable":"Nicht verfügbar","lcd_cooling":"KÜHLEN","lcd_dry":"TROCKEN","lcd_fan":"LÜFTEN","lcd_heating":"HEIZEN","lcd_idle":"BEREIT","tank_full":"Wassertank voll: bitte leeren","temperature":"Temperatur","target":"Soll","fan_label":"Lüfter","timer":"Timer","tank":"Tank","power":"Leistung","energy":"Strom","cost":"Kosten","full":"Voll","ok":"OK","temp_down":"Senken","temp_up":"Erhöhen","mode":"Modus","fan_low":"Niedrig","fan_medium":"Mittel","fan_high":"Hoch","fan_auto":"Auto","selected_mode":"Gewählter Modus","reported_enabled":"Als eingeschaltet gemeldet","native_humidity":"Luftfeuchtigkeit"},"es":{"name":"Aire acondicionado portátil","off":"Apagado","cooling":"Enfriando","dry":"Deshumidificando","fan":"Ventilación","heating":"Calentando","idle":"En objetivo","unavailable":"No disponible","lcd_cooling":"FRÍO","lcd_dry":"DESHUM","lcd_fan":"VENT","lcd_heating":"CALOR","lcd_idle":"LISTO","tank_full":"Depósito de agua lleno: vacíalo","temperature":"Temperatura","target":"Objetivo","fan_label":"Ventilador","timer":"Temporizador","tank":"Depósito","power":"Potencia","energy":"Energía eléct.","cost":"Coste","full":"Lleno","ok":"OK","temp_down":"Bajar","temp_up":"Subir","mode":"Modo","fan_low":"Baja","fan_medium":"Media","fan_high":"Alta","fan_auto":"Auto","selected_mode":"Modo seleccionado","reported_enabled":"Activado según estado","native_humidity":"Humedad"},"fr":{"name":"Climatiseur mobile","off":"Arrêt","cooling":"Froid","dry":"Déshumidification","fan":"Ventilation","heating":"Chauffage","idle":"Consigne atteinte","unavailable":"Indisponible","lcd_cooling":"FROID","lcd_dry":"SEC","lcd_fan":"VENT","lcd_heating":"CHAUD","lcd_idle":"OK","tank_full":"Réservoir plein : à vider","temperature":"Température","target":"Consigne","fan_label":"Ventilation","timer":"Minuteur","tank":"Réservoir","power":"Puissance","energy":"Énergie élec.","cost":"Coût","full":"Plein","ok":"OK","temp_down":"Baisser","temp_up":"Monter","mode":"Mode","fan_low":"Basse","fan_medium":"Moyenne","fan_high":"Haute","fan_auto":"Auto","selected_mode":"Mode sélectionné","reported_enabled":"Activé selon état","native_humidity":"Humidité"},"hu":{"name":"Mobil klíma","off":"Ki","cooling":"Hűtés","dry":"Párátlanítás","fan":"Ventilátor","heating":"Fűtés","idle":"Célnál","unavailable":"Nem elérhető","lcd_cooling":"COOL","lcd_dry":"DRY","lcd_fan":"FAN","lcd_heating":"HEAT","lcd_idle":"READY","tank_full":"A víztartály tele van: ürítsd ki","temperature":"Hőmérséklet","target":"Cél","fan_label":"Ventilátor","timer":"Időzítő","tank":"Tartály","power":"Teljesítmény","energy":"Elektromos energia","cost":"Költség","full":"Tele","ok":"OK","temp_down":"Csökkentés","temp_up":"Növelés","mode":"Mód","fan_low":"Alacsony","fan_medium":"Közepes","fan_high":"Magas","fan_auto":"Auto","selected_mode":"Kiválasztott mód","reported_enabled":"Jelentett bekapcsolt állapot","native_humidity":"Páratartalom"},"it":{"name":"Condizionatore portatile","off":"Spento","cooling":"Raffrescamento","dry":"Deumidificazione","fan":"Ventilazione","heating":"Riscaldamento","idle":"In temperatura","unavailable":"Non disponibile","lcd_cooling":"COOL","lcd_dry":"DRY","lcd_fan":"FAN","lcd_heating":"HEAT","lcd_idle":"READY","tank_full":"Serbatoio dell'acqua pieno: svuotalo","temperature":"Temperatura","target":"Impostata","fan_label":"Ventola","timer":"Timer","tank":"Serbatoio","power":"Potenza","energy":"Energia el.","cost":"Costo","full":"Pieno","ok":"OK","temp_down":"Abbassa","temp_up":"Alza","mode":"Modalità","fan_low":"Bassa","fan_medium":"Media","fan_high":"Alta","fan_auto":"Auto","selected_mode":"Modalità selezionata","reported_enabled":"Attivo secondo lo stato","native_humidity":"Umidità"},"nb":{"name":"Mobil klimaanlegg","off":"Av","cooling":"Kjøler","dry":"Avfukter","fan":"Vifte","heating":"Varmer opp","idle":"På mål","unavailable":"Utilgjengelig","lcd_cooling":"COOL","lcd_dry":"DRY","lcd_fan":"FAN","lcd_heating":"HEAT","lcd_idle":"READY","tank_full":"Vanntanken er full: tøm den","temperature":"Temperatur","target":"Mål","fan_label":"Vifte","timer":"Timer","tank":"Tank","power":"Effekt","energy":"Elektr. energi","cost":"Kostnad","full":"Full","ok":"OK","temp_down":"Senk","temp_up":"Øk","mode":"Modus","fan_low":"Lav","fan_medium":"Middels","fan_high":"Høy","fan_auto":"Auto","selected_mode":"Valgt modus","reported_enabled":"Rapportert aktivert","native_humidity":"Luftfuktighet"},"nl":{"name":"Mobiele airco","off":"Uit","cooling":"Koelen","dry":"Ontvochtigen","fan":"Ventilator","heating":"Verwarmen","idle":"Op temperatuur","unavailable":"Niet beschikbaar","lcd_cooling":"KOEL","lcd_dry":"DROOG","lcd_fan":"FAN","lcd_heating":"WARM","lcd_idle":"KLAAR","tank_full":"Watertank vol: leegmaken","temperature":"Temperatuur","target":"Doel","fan_label":"Ventilator","timer":"Timer","tank":"Tank","power":"Vermogen","energy":"Elektr. energie","cost":"Kosten","full":"Vol","ok":"OK","temp_down":"Lager","temp_up":"Hoger","mode":"Modus","fan_low":"Laag","fan_medium":"Midden","fan_high":"Hoog","fan_auto":"Auto","selected_mode":"Geselecteerde modus","reported_enabled":"Gemeld ingeschakeld","native_humidity":"Luchtvochtigheid"},"pl":{"name":"Klimatyzator przenośny","off":"Wyłączony","cooling":"Chłodzenie","dry":"Osuszanie","fan":"Wentylator","heating":"Grzanie","idle":"Cel osiągnięty","unavailable":"Niedostępny","lcd_cooling":"CHŁOD.","lcd_dry":"OSUSZ.","lcd_fan":"WENT.","lcd_heating":"GRZANIE","lcd_idle":"GOTOWY","tank_full":"Zbiornik na wodę pełny: opróżnij go","temperature":"Temperatura","target":"Cel","fan_label":"Wentylator","timer":"Timer","tank":"Zbiornik","power":"Moc","energy":"Energia el.","cost":"Koszt","full":"Pełny","ok":"OK","temp_down":"Zmniejsz","temp_up":"Zwiększ","mode":"Tryb","fan_low":"Niski","fan_medium":"Średni","fan_high":"Wysoki","fan_auto":"Auto","selected_mode":"Wybrany tryb","reported_enabled":"Zgłoszono włączenie","native_humidity":"Wilgotność"},"pt-BR":{"name":"Ar-condicionado portátil","off":"Desligado","cooling":"Resfriando","dry":"Desumidificando","fan":"Ventilador","heating":"Aquecendo","idle":"Temperatura desejada atingida","unavailable":"Indisponível","lcd_cooling":"FRIO","lcd_dry":"SECAR","lcd_fan":"VENT.","lcd_heating":"AQUECER","lcd_idle":"PRONTO","tank_full":"Reservatório de água cheio: esvazie-o","temperature":"Temperatura","target":"Desejada","fan_label":"Ventilador","timer":"Temporizador","tank":"Reservatório","power":"Potência","energy":"Energia elét.","cost":"Custo","full":"Cheio","ok":"OK","temp_down":"Diminuir","temp_up":"Aumentar","mode":"Modo","fan_low":"Baixo","fan_medium":"Médio","fan_high":"Alto","fan_auto":"Auto","selected_mode":"Modo selecionado","reported_enabled":"Ativado conforme estado","native_humidity":"Umidade"},"pt-PT":{"name":"Ar condicionado portátil","off":"Desligado","cooling":"A arrefecer","dry":"A desumidificar","fan":"Ventoinha","heating":"A aquecer","idle":"Temperatura pretendida atingida","unavailable":"Indisponível","lcd_cooling":"FRIO","lcd_dry":"SECAR","lcd_fan":"VENT.","lcd_heating":"AQUECER","lcd_idle":"PRONTO","tank_full":"Depósito de água cheio: esvazie-o","temperature":"Temperatura","target":"Pretendida","fan_label":"Ventoinha","timer":"Temporizador","tank":"Depósito","power":"Potência","energy":"Energia elét.","cost":"Custo","full":"Cheio","ok":"OK","temp_down":"Diminuir","temp_up":"Aumentar","mode":"Modo","fan_low":"Baixo","fan_medium":"Médio","fan_high":"Alto","fan_auto":"Auto","selected_mode":"Modo selecionado","reported_enabled":"Ativado conforme estado","native_humidity":"Humidade"},"ro":{"name":"Aer condiționat portabil","off":"Oprit","cooling":"Răcire","dry":"Dezumidificare","fan":"Ventilator","heating":"Încălzire","idle":"La țintă","unavailable":"Indisponibil","lcd_cooling":"COOL","lcd_dry":"DRY","lcd_fan":"FAN","lcd_heating":"HEAT","lcd_idle":"READY","tank_full":"Rezervor de apă plin: golește-l","temperature":"Temperatură","target":"Țintă","fan_label":"Ventilator","timer":"Temporizator","tank":"Rezervor","power":"Putere","energy":"Energie el.","cost":"Cost","full":"Plin","ok":"OK","temp_down":"Scade","temp_up":"Crește","mode":"Mod","fan_low":"Slab","fan_medium":"Mediu","fan_high":"Puternic","fan_auto":"Auto","selected_mode":"Mod selectat","reported_enabled":"Raportat activat","native_humidity":"Umiditate"},"ru":{"name":"Мобильный кондиционер","off":"Выключен","cooling":"Охлаждение","dry":"Осушение","fan":"Вентилятор","heating":"Обогрев","idle":"Цель достигнута","unavailable":"Недоступно","lcd_cooling":"COOL","lcd_dry":"DRY","lcd_fan":"FAN","lcd_heating":"HEAT","lcd_idle":"READY","tank_full":"Бак полон: слейте воду","temperature":"Температура","target":"Цель","fan_label":"Вентилятор","timer":"Таймер","tank":"Бак","power":"Мощность","energy":"Эл. энергия","cost":"Стоимость","full":"Полон","ok":"ОК","temp_down":"Ниже","temp_up":"Выше","mode":"Режим","fan_low":"Низкая","fan_medium":"Средняя","fan_high":"Высокая","fan_auto":"Авто","selected_mode":"Выбранный режим","reported_enabled":"Сообщено о включении","native_humidity":"Влажность"},"sr":{"name":"Преносни клима-уређај","off":"Искључено","cooling":"Хлађење","dry":"Одвлаживање","fan":"Вентилатор","heating":"Грејање","idle":"Задато достигнуто","unavailable":"Недоступно","lcd_cooling":"ХЛАДИ","lcd_dry":"СУШИ","lcd_fan":"ВЕНТ","lcd_heating":"ГРЕЈЕ","lcd_idle":"СПРЕМНО","tank_full":"Резервоар за воду је пун: испразните га","temperature":"Температура","target":"Задато","fan_label":"Вентилатор","timer":"Тајмер","tank":"Резервоар","power":"Снага","energy":"Ел. енергија","cost":"Трошак","full":"Пуно","ok":"OK","temp_down":"Спусти","temp_up":"Подигни","mode":"Режим","fan_low":"Ниско","fan_medium":"Средње","fan_high":"Високо","fan_auto":"Аутоматски","selected_mode":"Изабрани режим","reported_enabled":"Пријављено укључено","native_humidity":"Влажност"},"sr-Latn":{"name":"Prenosni klima-uređaj","off":"Isključeno","cooling":"Hlađenje","dry":"Odvlaživanje","fan":"Ventilator","heating":"Grejanje","idle":"Zadato dostignuto","unavailable":"Nedostupno","lcd_cooling":"HLADI","lcd_dry":"SUŠI","lcd_fan":"VENT","lcd_heating":"GREJE","lcd_idle":"SPREMNO","tank_full":"Rezervoar za vodu je pun: ispraznite ga","temperature":"Temperatura","target":"Zadato","fan_label":"Ventilator","timer":"Tajmer","tank":"Rezervoar","power":"Snaga","energy":"El. energija","cost":"Trošak","full":"Puno","ok":"OK","temp_down":"Spusti","temp_up":"Podigni","mode":"Režim","fan_low":"Nisko","fan_medium":"Srednje","fan_high":"Visoko","fan_auto":"Automatski","selected_mode":"Izabrani režim","reported_enabled":"Prijavljeno uključeno","native_humidity":"Vlažnost"},"sv":{"name":"Portabel luftkonditionering","off":"Av","cooling":"Kyler","dry":"Avfuktar","fan":"Fläkt","heating":"Värmer","idle":"Vid börvärde","unavailable":"Otillgänglig","lcd_cooling":"KYLA","lcd_dry":"TORK","lcd_fan":"FLÄKT","lcd_heating":"VÄRME","lcd_idle":"REDO","tank_full":"Vattentanken full: töm den","temperature":"Temperatur","target":"Mål","fan_label":"Fläkt","timer":"Timer","tank":"Tank","power":"Effekt","energy":"El-energi","cost":"Kostnad","full":"Full","ok":"OK","temp_down":"Sänk","temp_up":"Höj","mode":"Läge","fan_low":"Låg","fan_medium":"Medel","fan_high":"Hög","fan_auto":"Auto","selected_mode":"Valt läge","reported_enabled":"Rapporterat aktiverad","native_humidity":"Luftfuktighet"},"tr":{"name":"Mobil klima","off":"Kapalı","cooling":"Soğutuyor","dry":"Nem alıyor","fan":"Fan","heating":"Isıtıyor","idle":"Hedefte","unavailable":"Kullanılamıyor","lcd_cooling":"SOĞUT","lcd_dry":"NEM","lcd_fan":"FAN","lcd_heating":"ISIT","lcd_idle":"HAZIR","tank_full":"Su haznesi dolu: boşaltın","temperature":"Sıcaklık","target":"Hedef","fan_label":"Fan","timer":"Zamanlayıcı","tank":"Hazne","power":"Güç","energy":"Elek. enerjisi","cost":"Maliyet","full":"Dolu","ok":"Tamam","temp_down":"Düşür","temp_up":"Yükselt","mode":"Mod","fan_low":"Düşük","fan_medium":"Orta","fan_high":"Yüksek","fan_auto":"Otomatik","selected_mode":"Seçilen mod","reported_enabled":"Etkin olarak bildirildi","native_humidity":"Nem"},"uk":{"name":"Мобільний кондиціонер","off":"Вимк.","cooling":"Охолодження","dry":"Осушення","fan":"Вентилятор","heating":"Нагрівання","idle":"Ціль досягнуто","unavailable":"Недоступно","lcd_cooling":"ХОЛОД","lcd_dry":"ОСУШ.","lcd_fan":"ВЕНТ.","lcd_heating":"ТЕПЛО","lcd_idle":"ГОТОВО","tank_full":"Бак для води повний: спорожніть його","temperature":"Температура","target":"Ціль","fan_label":"Вентилятор","timer":"Таймер","tank":"Бак","power":"Потужність","energy":"Ел. енергія","cost":"Вартість","full":"Повний","ok":"ОК","temp_down":"Знизити","temp_up":"Підвищити","mode":"Режим","fan_low":"Низька","fan_medium":"Середня","fan_high":"Висока","fan_auto":"Авто","selected_mode":"Вибраний режим","reported_enabled":"Повідомлено про увімкнення","native_humidity":"Вологість"}};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const FULL_RE = /^(on|true|full|plein|1)$/i;

  const CSS = `
:host{display:block;height:100%}ha-card{height:100%;box-sizing:border-box;display:block;padding:10px 12px 12px;overflow:hidden;
  --pa-ok:var(--appliance-ok-color,#43a047);--pa-alert:var(--appliance-alert-color,#db4437);--cold:#4db6ff;--hot:#ff8a3d;--spd:1.6s;--tank:.2}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.cooling .badge{background:color-mix(in srgb,var(--cold) 24%,transparent);color:var(--cold)}
.heating .badge{background:color-mix(in srgb,var(--hot) 24%,transparent);color:var(--hot)}
.dry .badge,.fan .badge,.idle .badge{background:color-mix(in srgb,var(--pa-ok) 20%,transparent);color:var(--pa-ok)}
.alert{display:none;margin-top:4px;font-size:11px;color:var(--pa-alert);font-weight:500;text-align:center}
.tankfull .alert{display:block}
svg{display:block;width:100%;max-width:calc(300px * var(--illus-scale,1));height:var(--appliance-illustration-height,auto);margin:2px auto 0;overflow:visible;cursor:pointer}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(70px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}.tile.bad .v{color:var(--pa-alert)}
.ctrls{display:flex;justify-content:center;gap:6px;margin-top:6px;flex-wrap:wrap}
.ctrls.hide{display:none}
.ctrls button{width:34px;height:34px;border-radius:50%;border:0;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;color:var(--primary-text-color);
  background:var(--secondary-background-color,rgba(127,127,127,.18));transition:transform .15s,background .3s,box-shadow .3s;--mdc-icon-size:19px;padding:0}
.ctrls button:hover{transform:scale(1.08)}.ctrls button:active{transform:scale(.92)}
.ctrls button.on{background:var(--cold);color:#fff;box-shadow:0 0 12px color-mix(in srgb,var(--cold) 55%,transparent)}
.heating .ctrls button.on{background:var(--hot);box-shadow:0 0 12px color-mix(in srgb,var(--hot) 55%,transparent)}
.ctrls button:disabled{opacity:.35;cursor:default;transform:none}

/* ---- appareil ---- */
.body{fill:url(#pa-body);stroke:#c9ccd2;stroke-width:1.2}
.screen{fill:#0d1013;transition:fill .4s}
.dt{fill:var(--cold);font:700 17px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif);text-anchor:middle;transition:opacity .4s,fill .4s}
.dm{fill:#9fb0c0;font:600 5.5px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif);text-anchor:middle;letter-spacing:.08em;transition:opacity .4s}
.off .dt,.off .dm,.unavailable .dt,.unavailable .dm{opacity:0}
.heating .dt{fill:var(--hot)}.dry .dt,.fan .dt,.idle .dt{fill:#8be0a4}
.led{fill:#555;transition:fill .3s}.cooling .led{fill:var(--cold)}.heating .led{fill:var(--hot)}.dry .led,.fan .led,.idle .led{fill:#43d17a}.tankfull .led{fill:var(--pa-alert);animation:pablink .8s steps(2) infinite}
.slat{stroke:#9aa0aa;stroke-width:1.4;stroke-linecap:round}
.air{fill:none;stroke:var(--cold);stroke-width:2.4;stroke-linecap:round;stroke-dasharray:7 9;opacity:0}
.cooling .air{opacity:.9;animation:paair var(--spd) linear infinite}
.heating .air{stroke:var(--hot);opacity:.9;animation:paair var(--spd) linear infinite}
.fan .air{stroke:#aab4c0;opacity:.8;animation:paair var(--spd) linear infinite}
.dry .air{stroke:#9fe0c4;opacity:.6;animation:paair calc(var(--spd) * 1.6) linear infinite}
.idle .air{opacity:.35;animation:paair calc(var(--spd) * 3) linear infinite}
.air:nth-child(2){animation-delay:-.4s!important}.air:nth-child(3){animation-delay:-.8s!important}
@keyframes paair{to{stroke-dashoffset:-32}}
.hose{fill:none;stroke:#cfd3d9;stroke-width:9;stroke-linecap:round}
.hoseribs{fill:none;stroke:#9ea4ad;stroke-width:9;stroke-dasharray:1.4 3.2;stroke-linecap:butt}
.exh{fill:none;stroke:var(--hot);stroke-width:2.6;stroke-linecap:round;stroke-dasharray:3 10;opacity:0}
.cooling .exh,.dry .exh,.heating .exh{opacity:.95;animation:paexh calc(var(--spd) * .9) linear infinite}
.heating .exh{stroke:#ffb86b;opacity:.35}
.fan .exh{stroke:#aab4c0;opacity:.6;animation:paexh var(--spd) linear infinite}
.idle .exh{opacity:.3;animation:paexh calc(var(--spd) * 3) linear infinite}
@keyframes paexh{to{stroke-dashoffset:-26}}
.wave{fill:none;stroke:var(--hot);stroke-width:1.6;stroke-linecap:round;opacity:0;transform-box:fill-box;transform-origin:50% 100%}
.cooling .wave,.dry .wave{animation:pawave 2.4s ease-in-out infinite}
.wave.w2{animation-delay:.8s!important}.wave.w3{animation-delay:1.6s!important}
@keyframes pawave{0%{opacity:0;transform:translateY(5px)}30%{opacity:.8}100%{opacity:0;transform:translateY(-10px)}}
.sun{fill:#ffcc4d;opacity:.75}.cooling .sun,.dry .sun{filter:drop-shadow(0 0 4px #ffb300)}
.tankwin{fill:#e8f4ff;stroke:#b7bfc9;stroke-width:1}
.water{fill:#58b8ff;opacity:.85;transform-box:fill-box;transform-origin:50% 100%;transform:scaleY(var(--tank));transition:transform 1s,fill .4s}
.tankfull .water{fill:#ff5a4d;animation:pablink 1s steps(2) infinite}
.drop{fill:#7cc8ff;opacity:0}
.dry .drop{animation:padrop 1.3s ease-in infinite}
.drop.d2{animation-delay:.45s!important}.drop.d3{animation-delay:.85s!important}
@keyframes padrop{0%{opacity:0;transform:translateY(0)}15%{opacity:.95}85%{opacity:.95}100%{opacity:0;transform:translateY(12px)}}
@keyframes pablink{50%{opacity:.25}}
.noanim *{animation:none!important;transition:none!important}

/* ---- compact ---- */
ha-card.compact{display:flex;flex-direction:column;padding:6px}
.compact .head{flex:none;gap:4px}
.compact .title{font-size:12px;line-height:16px}
.compact .badge{font-size:10px;padding:0 6px}
.compact .alert{flex:none;font-size:10px;margin-top:2px}
.compact .tiles{flex:none;gap:4px;margin-top:4px;grid-template-columns:repeat(auto-fit,minmax(56px,1fr))}
.compact .tile{padding:2px 5px;border-radius:8px}
.compact .tile .l ha-icon{--mdc-icon-size:12px}
.compact .tile .v{font-size:12px;line-height:15px;margin-top:0}
.compact > svg{flex:1 1 0;min-height:40px;width:calc(100% * min(1, var(--illus-scale,1)));max-width:none;height:auto;margin-top:3px}
.compact .ctrls{flex:none;gap:2px;margin-top:4px;flex-wrap:nowrap}
.compact .ctrls button{width:21px;height:21px;--mdc-icon-size:13px}
`;

  const SVG = (label) => `
<svg viewBox="0 0 300 180" role="img" aria-label="${esc(label)}">
 <defs>
  <linearGradient id="pa-body" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e4e7ec"/><stop offset=".4" stop-color="#fbfbfc"/><stop offset="1" stop-color="#d4d8de"/></linearGradient>
  <linearGradient id="pa-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0ff"/><stop offset="1" stop-color="#dff2ff"/></linearGradient>
  <radialGradient id="pa-shadow"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
 </defs>
 <!-- mur et fenêtre -->
 <rect x="236" y="0" width="64" height="170" fill="var(--secondary-background-color)" opacity=".6"/>
 <rect x="244" y="14" width="48" height="98" rx="3" fill="url(#pa-sky)" stroke="#b4bcc6" stroke-width="2"/>
 <circle class="sun" cx="276" cy="32" r="8"/>
 <path d="M244 112 H292" stroke="#b4bcc6" stroke-width="3"/>
 <g class="waves"><path class="wave" d="M262 50 q-4 -6 0 -12 q4 -6 0 -12"/><path class="wave w2" d="M272 54 q-4 -6 0 -12 q4 -6 0 -12"/><path class="wave w3" d="M282 50 q-4 -6 0 -12 q4 -6 0 -12"/></g>
 <ellipse cx="133" cy="168" rx="52" ry="5" fill="url(#pa-shadow)"/>
 <line x1="0" y1="168" x2="300" y2="168" stroke="currentColor" stroke-opacity=".12"/>
 <!-- gaine d'évacuation -->
 <path class="hose" d="M176 78 C214 78 206 70 244 66"/><path class="hoseribs" d="M176 78 C214 78 206 70 244 66"/>
 <path class="exh" d="M176 78 C214 78 206 70 246 66"/>
 <rect x="240" y="58" width="9" height="16" rx="2" fill="#aeb5be"/>
 <!-- appareil -->
 <g class="unit">
  <rect class="body" x="90" y="16" width="86" height="146" rx="12"/>
  <rect x="98" y="22" width="70" height="12" rx="5" fill="#e4e7ec" stroke="#c9ccd2"/>
  <path class="slat" d="M104 28 H162 M104 31 H162"/>
  <rect class="screen" x="102" y="42" width="62" height="34" rx="6"/>
  <text class="dt" id="padt" x="133" y="62">--</text>
  <text class="dm" id="padm" x="133" y="71"></text>
  <circle class="led" cx="156" cy="48" r="1.8"/>
  <g stroke="#c4c8cf" stroke-width="1.6" stroke-linecap="round"><path d="M104 88 H162 M104 94 H162 M104 100 H162 M104 106 H162 M104 112 H162"/></g>
  <rect class="tankwin" x="106" y="124" width="54" height="22" rx="4"/>
  <rect class="water" x="108" y="126" width="50" height="18" rx="3"/>
  <g class="drops"><circle class="drop" cx="120" cy="116" r="1.8"/><circle class="drop d2" cx="133" cy="116" r="1.8"/><circle class="drop d3" cx="146" cy="116" r="1.8"/></g>
  <circle cx="104" cy="166" r="3.6" fill="#4b4f57"/><circle cx="162" cy="166" r="3.6" fill="#4b4f57"/>
 </g>
 <!-- air soufflé par la grille du haut -->
 <g class="airs"><path class="air" d="M110 20 C102 12 88 10 72 17"/><path class="air" d="M126 18 C122 8 100 4 80 11"/><path class="air" d="M142 18 C142 5 116 1 90 5"/></g>
</svg>`;

  class AppliancePortableAcCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'power energy cost', entity: 'climate', entity_tank: 'binary_sensor:tank_full|tankfull|ac_water_full',
      };
    }
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {});
      const cl = ids.find((i) => i.startsWith('climate.') && /portable|mobile|clim|ac_|aircon|monobloc/i.test(i)) || ids.find((i) => i.startsWith('climate.')) || '';
      return cl ? { entity: cl } : {};
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { show_status: true, show_controls: true, show_temperature: true, show_target: true, show_fan: true, show_timer: true, show_power: true, show_energy: true, show_cost: true, temp_step: 1, ...c };
      if (window.applianceMideaNative?.profile(this._c,false)) {
        // The exact native profiles are intentionally read-only, even with old generic controls in YAML.
        this._c.extra_controls = []; this._c.extra_tiles = [];
      }
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 12, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass && this._hass.states[id]; }
    _num(id) { const s = this._st(id); if (!s) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    _more(id) { if (window.applianceMore) window.applianceMore(this, id); }
    _unit() { return (this._hass && this._hass.config && this._hass.config.unit_system && this._hass.config.unit_system.temperature) || '°C'; }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="patitle"></div><div class="badge" id="pabadge"></div></div>
        <div class="alert" id="paalert"></div>
        ${SVG(this._c.name || this._t('name'))}
        <div class="ctrls" id="pactrls"></div>
        <div class="tiles">
          <div class="tile hide" data-k="temperature"><div class="l"><ha-icon icon="mdi:thermometer"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="target"><div class="l"><ha-icon icon="mdi:target"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="fan"><div class="l"><ha-icon icon="mdi:fan"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="timer"><div class="l"><ha-icon icon="mdi:timer-outline"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="tank"><div class="l"><ha-icon icon="mdi:water"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="power"><div class="l"><ha-icon icon="mdi:flash"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="energy"><div class="l"><ha-icon icon="mdi:lightning-bolt-circle"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="cost"><div class="l"><ha-icon icon="mdi:cash"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
        </div>
      </ha-card>`;
      this._card = root.querySelector('ha-card');
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity));
      const tgt = { temperature: 'entity_temperature', target: 'entity_target', fan: 'entity_fan', timer: 'entity_timer', tank: 'entity_tank', power: 'entity_power', energy: 'entity_energy', cost: 'entity_cost' };
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more(this._c[tgt[el.dataset.k]] || (el.dataset.k === 'cost' ? this._c.entity_energy : '') || this._c.entity)));
      root.getElementById('pactrls').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { e.stopPropagation(); this._cmd(b.dataset.k); } });
      this._root = root; this._built = true;
    }

    // mode affiché : off, cooling, dry, fan, heating, idle, unavailable
    _mode() {
      const c = this._c, s = this._st(c.entity);
      if (!s || /^(unavailable|unknown)$/i.test(String(s.state))) return 'unavailable';
      const raw = String(s.state).toLowerCase(), a = s.attributes || {}, act = String(a.hvac_action || '').toLowerCase();
      if (raw === 'off' || act === 'off') return 'off';
      if (act === 'idle') return 'idle';
      const m = { cooling: 'cooling', drying: 'dry', fan: 'fan', heating: 'heating' }[act];
      if (m) return m;
      return { cool: 'cooling', dry: 'dry', fan_only: 'fan', heat: 'heating', auto: 'cooling', heat_cool: 'cooling', on: 'cooling' }[raw] || 'cooling';
    }

    _cmd(k) {
      const c = this._c, h = this._hass, s = this._st(c.entity); if (!h || !s) return;
      const d = c.entity.split('.')[0], a = s.attributes || {}, off = String(s.state).toLowerCase() === 'off';
      if (k === 'power') {
        if (d === 'climate') h.callService('climate', off ? 'turn_on' : 'turn_off', { entity_id: c.entity });
        else h.callService('homeassistant', 'toggle', { entity_id: c.entity });
      } else if ((k === 'up' || k === 'down') && d === 'climate' && a.temperature != null) {
        // consigne du climate ; sans consigne (temperature null) on se rabat sur entity_target ci-dessous
        const step = Number(c.temp_step) || 1, cur = Number(a.temperature);
        if (isFinite(cur)) h.callService('climate', 'set_temperature', { entity_id: c.entity, temperature: Math.max(Number(a.min_temp) || 16, Math.min(Number(a.max_temp) || 30, cur + (k === 'up' ? step : -step))) });
      } else if ((k === 'up' || k === 'down') && c.entity_target) {
        const t = this._st(c.entity_target), v = this._num(c.entity_target), st = Number(t && t.attributes && t.attributes.step) || Number(c.temp_step) || 1;
        if (!isNaN(v)) h.callService('number', 'set_value', { entity_id: c.entity_target, value: v + (k === 'up' ? st : -st) });
      } else if (k === 'mode' && d === 'climate') {
        const modes = (a.hvac_modes || []).filter((m) => m !== 'off');
        if (modes.length) h.callService('climate', 'set_hvac_mode', { entity_id: c.entity, hvac_mode: modes[(modes.indexOf(s.state) + 1) % modes.length] });
      }
    }

    _render() {
      if (window.applianceMideaNative?.profile(this._c, false)) {
        if (!this._built) { window.applianceMideaNative.build(this, this._c, false); this._built = true; }
        window.applianceMideaNative.render(this, this._c, this._hass, false);
        return;
      }
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card, s = this._st(c.entity), a = (s && s.attributes) || {};
      const mode = this._mode();
      const tankS = this._st(c.entity_tank);
      const tankFull = !!tankS && (FULL_RE.test(String(tankS.state)) || (!isNaN(this._num(c.entity_tank)) && this._num(c.entity_tank) >= 100));
      const tankPct = !tankS ? NaN : /^(on|off|true|false)$/i.test(String(tankS.state)) ? (tankFull ? 100 : 15) : this._num(c.entity_tank);
      card.className = `${mode}${tankFull ? ' tankfull' : ''}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}`;
      card.style.setProperty('--tank', String(isNaN(tankPct) ? (mode === 'dry' ? 0.45 : 0.2) : Math.max(0.08, Math.min(1, tankPct / 100))));

      // ventilation : vitesse des flux (low / medium / high / auto, ou nombre)
      const fanS = this._st(c.entity_fan), fanRaw = String((fanS && fanS.state) ?? a.fan_mode ?? '').toLowerCase();
      const spd = /high|haut|fort|3|max|turbo/.test(fanRaw) ? 0.9 : /med|moy|2/.test(fanRaw) ? 1.4 : /low|bas|faible|1|quiet|silent/.test(fanRaw) ? 2.1 : 1.5;
      card.style.setProperty('--spd', spd + 's');

      const cur = c.entity_temperature ? this._num(c.entity_temperature) : Number(a.current_temperature);
      const tgt = c.entity_target ? this._num(c.entity_target) : Number(a.temperature);
      const unit = this._unit(), u = String(unit).replace(/^°?/, '°');
      r.getElementById('patitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('pabadge'); badge.textContent = this._t(mode); badge.style.display = c.show_status === false ? 'none' : '';
      r.getElementById('paalert').textContent = tankFull ? this._t('tank_full') : '';
      r.getElementById('padt').textContent = isFinite(tgt) ? this._fmt(tgt, tgt % 1 ? 1 : 0) + '°' : isFinite(cur) ? this._fmt(cur, 1) + '°' : '--';
      r.getElementById('padm').textContent = mode === 'off' || mode === 'unavailable' ? '' : this._t(`lcd_${mode}`);

      // boutons
      const isClimate = !!c.entity && c.entity.startsWith('climate.');
      const canTemp = (isClimate && a.temperature != null) || (!!c.entity_target && !!this._st(c.entity_target));
      const modes = isClimate ? (a.hvac_modes || []).filter((m) => m !== 'off') : [];
      const on = mode !== 'off' && mode !== 'unavailable';
      const btns = [
        ['power', 'mdi:power', 'power', on, !!s],
        ['down', 'mdi:minus', 'temp_down', null, canTemp],
        ['up', 'mdi:plus', 'temp_up', null, canTemp],
        ['mode', 'mdi:sun-snowflake-variant', 'mode', null, modes.length > 1],
      ].filter((b) => b[4] && c.show_controls !== false);
      const ctr = r.getElementById('pactrls');
      ctr.classList.toggle('hide', !btns.length);
      const sig = btns.map((b) => b.join('|')).join(';') + mode;
      if (ctr._sig !== sig) {
        ctr._sig = sig;
        ctr.innerHTML = btns.map(([k, icon, lbl, onb]) => `<button class="${onb ? 'on' : ''}" data-k="${k}" title="${esc(this._t(lbl))}" aria-label="${esc(this._t(lbl))}"${mode === 'unavailable' || (!on && k !== 'power') ? ' disabled' : ''}><ha-icon icon="${icon}"></ha-icon></button>`).join('');
      }

      const tm = this._num(c.entity_timer), pw = this._num(c.entity_power);
      const fanTxt = fanRaw && fanRaw !== 'unknown' ? (this._t(`fan_${fanRaw}`) !== `fan_${fanRaw}` ? this._t(`fan_${fanRaw}`) : fanRaw) : '';
      // énergie du jour (kWh) et coût : capteur de coût, ou énergie × price_per_kwh (capteur en Wh / MWh converti en kWh)
      const en = this._num(c.entity_energy), eu = String(this._st(c.entity_energy)?.attributes?.unit_of_measurement || 'kWh').trim();
      const ekwh = /^wh$/i.test(eu) ? en / 1000 : /^mwh$/i.test(eu) ? en * 1000 : en;
      let cost = this._num(c.entity_cost), costU = this._st(c.entity_cost)?.attributes?.unit_of_measurement || window.applianceCurrency(c, this._hass);
      const price = c.price_per_kwh ? window.appliancePrice(this._hass, c.price_per_kwh, this, c.entity_energy) : NaN;
      if (isNaN(cost) && !isNaN(ekwh) && Number.isFinite(price)) { cost = ekwh * price; costU = window.applianceCurrency(c, this._hass); }
      const V = {
        temperature: [isFinite(cur) && c.show_temperature !== false, this._fmt(cur, 1), u],
        target: [isFinite(tgt) && c.show_target !== false, this._fmt(tgt, tgt % 1 ? 1 : 0), u],
        fan: [!!fanTxt && c.show_fan !== false, fanTxt, ''],
        timer: [!isNaN(tm) && c.show_timer !== false, this._fmt(tm, 0), this._st(c.entity_timer)?.attributes?.unit_of_measurement || 'min'],
        tank: [!!tankS && c.show_tank !== false, tankFull ? this._t('full') : isNaN(tankPct) ? this._t('ok') : `${this._fmt(tankPct, 0)} %`, ''],
        power: [!!this._st(c.entity_power) && c.show_power !== false, this._fmt(pw, pw < 10 ? 1 : 0), this._st(c.entity_power)?.attributes?.unit_of_measurement || 'W'],
        energy: [!!this._st(c.entity_energy) && c.show_energy !== false, this._fmt(en, 2), eu],
        cost: [(!!this._st(c.entity_cost) || (!!c.price_per_kwh && !!this._st(c.entity_energy))) && c.show_cost !== false, this._fmt(cost, 2), costU],
      };
      Object.entries(V).forEach(([k, [show, val, un]]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`);
        el.classList.toggle('hide', !show);
        el.classList.toggle('bad', k === 'tank' && tankFull);
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = un;
        el.querySelector('.v').replaceChildren(String(val), small);
      });
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, AppliancePortableAcCard);

  /* ---- éditeur visuel ---- */
  class AppliancePortableAcCardEditor extends HTMLElement {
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
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      this._form.hass = this._hass;
      this._form.data = this._c;
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'model', selector: { select: { mode: 'dropdown', options: [{value:'',label:'Generic'}, ...window.applianceMideaNative.options(false)] } } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        { name: 'entity', selector: { entity: { domain: ['climate', 'switch', 'input_boolean'] } } },
        ent('entity_temperature', 'sensor'), ent('entity_target', 'number'), ent('entity_fan'), ent('entity_timer'), ent('entity_tank'), ent('entity_power', 'sensor'), ent('entity_energy', 'sensor'), ent('entity_cost', 'sensor'),
        { name: 'price_per_kwh', selector: { text: {} } },
        { name: 'temp_step', default: 1, selector: { number: { min: 0.5, max: 5, step: 0.5, mode: 'box' } } },
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('compact', false), bool('show_controls'), bool('show_temperature'), bool('show_target'), bool('show_fan'), bool('show_timer'), bool('show_tank'), bool('show_power'), bool('show_energy'), bool('show_cost'), bool('animations')] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => window.applianceEditorLabel(s.name, this._hass);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', AppliancePortableAcCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Climatiseur mobile (monobloc avec gaine) en dessin SVG : air froid, gaine d\'évacuation, réservoir de condensats, consigne, ventilation, minuterie.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards',
  });
})();
