/* Carte « Couverture chauffante » — custom:appliance-heated-blanket-card
 * Couverture chauffante électrique vue de dessus : tissu matelassé, ourlet replié, fils chauffants en serpentin qui rougeoient
 * (intensité selon le niveau), halo de chaleur et ondulations au-dessus. Télécommande en bas : voyant (rouge = chauffe,
 * vert = température atteinte, clignotant = défaut) et rangée de LED pour le niveau. États : arrêt, chauffe, prête, défaut.
 * Tout est facultatif : une prise connectée avec mesure de puissance suffit. Facultatifs : interrupteur, niveau (réglable − / +
 * ou curseur), température et consigne (réglables), minuterie, arrêt automatique, puissance, énergie, coût, alarme.
 * Double couverture : deuxième zone (interrupteur, niveau, température, consigne, puissance, énergie) dessinée à droite ;
 * avec deux prises, chaque zone a sa propre puissance (état, intensité, « prête »). show_sparklines : mini-courbes 24 h
 * dans les tuiles de puissance et de température.
 */
(() => {
  const TAG = 'appliance-heated-blanket-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Heated blanket","off":"Off","heating":"Heating","ready":"Ready","alarm":"Fault","unavailable":"Unavailable","power":"Electric","energy":"Elec. energy","cost":"Cost","temp":"Temperature","target":"Target","level":"Level","timer":"Time left","auto_off":"Auto shut-off","temp2":"Temp. zone 2","target2":"Target zone 2","level2":"Level zone 2","zone1":"Zone 1","zone2":"Zone 2","btn_on":"Turn on","btn_off":"Turn off","level_minus":"Lower level","level_plus":"Higher level","target_minus":"Lower target","target_plus":"Higher target","alarm_alert":"Overheat or fault protection triggered"},"cs":{"name":"Vyhřívaná deka","off":"Vypnuto","heating":"Ohřívá","ready":"Připraveno","alarm":"Porucha","unavailable":"Nedostupné","power":"Elektřina","energy":"El. energie","cost":"Cena","temp":"Teplota","target":"Cíl","level":"Úroveň","timer":"Zbývá","auto_off":"Automatické vypnutí","temp2":"Teplota zóny 2","target2":"Cíl zóny 2","level2":"Úroveň zóny 2","zone1":"Zóna 1","zone2":"Zóna 2","btn_on":"Zapnout","btn_off":"Vypnout","level_minus":"Nižší úroveň","level_plus":"Vyšší úroveň","target_minus":"Nižší cíl","target_plus":"Vyšší cíl","alarm_alert":"Aktivovala se ochrana proti přehřátí nebo poruše"},"da":{"name":"Varmetæppe","off":"Slukket","heating":"Opvarmer","ready":"Klar","alarm":"Fejl","unavailable":"Utilgængelig","power":"Elektrisk","energy":"El-energi","cost":"Pris","temp":"Temperatur","target":"Mål","level":"Niveau","timer":"Tid tilbage","auto_off":"Automatisk slukning","temp2":"Temp. zone 2","target2":"Mål zone 2","level2":"Niveau zone 2","zone1":"Zone 1","zone2":"Zone 2","btn_on":"Tænd","btn_off":"Sluk","level_minus":"Lavere niveau","level_plus":"Højere niveau","target_minus":"Lavere mål","target_plus":"Højere mål","alarm_alert":"Beskyttelse mod overophedning eller fejl er udløst"},"de":{"name":"Heizdecke","off":"Aus","heating":"Heizt","ready":"Bereit","alarm":"Störung","unavailable":"Nicht verfügbar","power":"Strom","energy":"Energie","cost":"Kosten","temp":"Temperatur","target":"Soll","level":"Stufe","timer":"Restzeit","auto_off":"Auto-Aus","temp2":"Temp. Zone 2","target2":"Soll Zone 2","level2":"Stufe Zone 2","zone1":"Zone 1","zone2":"Zone 2","btn_on":"Einschalten","btn_off":"Ausschalten","level_minus":"Stufe verringern","level_plus":"Stufe erhöhen","target_minus":"Soll senken","target_plus":"Soll erhöhen","alarm_alert":"Überhitzungs- oder Fehlerschutz ausgelöst"},"es":{"name":"Manta eléctrica","off":"Apagada","heating":"Calentando","ready":"Lista","alarm":"Fallo","unavailable":"No disponible","power":"Potencia","energy":"Energía","cost":"Coste","temp":"Temperatura","target":"Objetivo","level":"Nivel","timer":"Tiempo restante","auto_off":"Apagado auto","temp2":"Temp. zona 2","target2":"Objetivo zona 2","level2":"Nivel zona 2","zone1":"Zona 1","zone2":"Zona 2","btn_on":"Encender","btn_off":"Apagar","level_minus":"Bajar nivel","level_plus":"Subir nivel","target_minus":"Bajar objetivo","target_plus":"Subir objetivo","alarm_alert":"Protección por sobrecalentamiento o fallo activada"},"fr":{"name":"Couverture chauffante","off":"Arrêt","heating":"Chauffe","ready":"Prête","alarm":"Défaut","unavailable":"Indisponible","power":"Électrique","energy":"Énergie élec.","cost":"Coût","temp":"Température","target":"Consigne","level":"Niveau","timer":"Temps restant","auto_off":"Arrêt auto","temp2":"Temp. zone 2","target2":"Consigne zone 2","level2":"Niveau zone 2","zone1":"Zone 1","zone2":"Zone 2","btn_on":"Allumer","btn_off":"Éteindre","level_minus":"Baisser le niveau","level_plus":"Monter le niveau","target_minus":"Baisser la consigne","target_plus":"Monter la consigne","alarm_alert":"Protection surchauffe ou défaut déclenchée"},"hu":{"name":"Fűthető takaró","off":"Ki","heating":"Fűtés","ready":"Kész","alarm":"Hiba","unavailable":"Nem elérhető","power":"Elektromos","energy":"Elektromos energia","cost":"Költség","temp":"Hőmérséklet","target":"Cél","level":"Szint","timer":"Hátralévő idő","auto_off":"Automatikus kikapcsolás","temp2":"2. zóna hőm.","target2":"2. zóna cél","level2":"2. zóna szint","zone1":"1. zóna","zone2":"2. zóna","btn_on":"Bekapcsolás","btn_off":"Kikapcsolás","level_minus":"Alacsonyabb szint","level_plus":"Magasabb szint","target_minus":"Alacsonyabb cél","target_plus":"Magasabb cél","alarm_alert":"Túlmelegedés vagy hibavédelem lépett működésbe"},"it":{"name":"Coperta elettrica","off":"Spenta","heating":"Riscaldamento","ready":"Pronta","alarm":"Guasto","unavailable":"Non disponibile","power":"Elettrica","energy":"Energia el.","cost":"Costo","temp":"Temperatura","target":"Impostata","level":"Livello","timer":"Tempo rimasto","auto_off":"Spegnimento auto","temp2":"Temp. zona 2","target2":"Imposta zona 2","level2":"Livello zona 2","zone1":"Zona 1","zone2":"Zona 2","btn_on":"Accendi","btn_off":"Spegni","level_minus":"Abbassa il livello","level_plus":"Alza il livello","target_minus":"Abbassa la temperatura","target_plus":"Alza la temperatura","alarm_alert":"Protezione da surriscaldamento o guasto attivata"},"nb":{"name":"Varmeteppe","off":"Av","heating":"Varmer opp","ready":"Klar","alarm":"Feil","unavailable":"Utilgjengelig","power":"Elektrisk","energy":"Elektr. energi","cost":"Kostnad","temp":"Temperatur","target":"Mål","level":"Nivå","timer":"Tid igjen","auto_off":"Automatisk avslåing","temp2":"Temp. sone 2","target2":"Mål sone 2","level2":"Nivå sone 2","zone1":"Sone 1","zone2":"Sone 2","btn_on":"Slå på","btn_off":"Slå av","level_minus":"Lavere nivå","level_plus":"Høyere nivå","target_minus":"Lavere mål","target_plus":"Høyere mål","alarm_alert":"Vern mot overoppheting eller feil utløst"},"nl":{"name":"Elektrische deken","off":"Uit","heating":"Verwarmt","ready":"Klaar","alarm":"Storing","unavailable":"Niet beschikbaar","power":"Vermogen","energy":"Energie","cost":"Kosten","temp":"Temperatuur","target":"Doel","level":"Stand","timer":"Resterend","auto_off":"Automatisch uit","temp2":"Temp. zone 2","target2":"Doel zone 2","level2":"Stand zone 2","zone1":"Zone 1","zone2":"Zone 2","btn_on":"Aanzetten","btn_off":"Uitzetten","level_minus":"Lagere stand","level_plus":"Hogere stand","target_minus":"Lagere doeltemperatuur","target_plus":"Hogere doeltemperatuur","alarm_alert":"Oververhittings- of storingsbeveiliging geactiveerd"},"pl":{"name":"Koc elektryczny","off":"Wyłączony","heating":"Grzanie","ready":"Gotowy","alarm":"Usterka","unavailable":"Niedostępny","power":"Elektryczna","energy":"Energia el.","cost":"Koszt","temp":"Temperatura","target":"Cel","level":"Poziom","timer":"Pozostały czas","auto_off":"Auto wyłączenie","temp2":"Temp. strefa 2","target2":"Cel strefa 2","level2":"Poziom strefa 2","zone1":"Strefa 1","zone2":"Strefa 2","btn_on":"Włącz","btn_off":"Wyłącz","level_minus":"Niższy poziom","level_plus":"Wyższy poziom","target_minus":"Niższy cel","target_plus":"Wyższy cel","alarm_alert":"Zadziałało zabezpieczenie przed przegrzaniem lub usterką"},"pt-BR":{"name":"Cobertor elétrico","off":"Desligado","heating":"Aquecendo","ready":"Pronto","alarm":"Falha","unavailable":"Indisponível","power":"Elétrica","energy":"Energia elét.","cost":"Custo","temp":"Temperatura","target":"Alvo","level":"Nível","timer":"Tempo restante","auto_off":"Desl. automático","temp2":"Temp. zona 2","target2":"Alvo zona 2","level2":"Nível zona 2","zone1":"Zona 1","zone2":"Zona 2","btn_on":"Ligar","btn_off":"Desligar","level_minus":"Diminuir nível","level_plus":"Aumentar nível","target_minus":"Diminuir alvo","target_plus":"Aumentar alvo","alarm_alert":"Proteção contra superaquecimento ou falha acionada"},"pt-PT":{"name":"Manta elétrica","off":"Desligada","heating":"A aquecer","ready":"Pronta","alarm":"Avaria","unavailable":"Indisponível","power":"Elétrica","energy":"Energia elét.","cost":"Custo","temp":"Temperatura","target":"Alvo","level":"Nível","timer":"Tempo restante","auto_off":"Deslig. automático","temp2":"Temp. zona 2","target2":"Alvo zona 2","level2":"Nível zona 2","zone1":"Zona 1","zone2":"Zona 2","btn_on":"Ligar","btn_off":"Desligar","level_minus":"Diminuir nível","level_plus":"Aumentar nível","target_minus":"Diminuir alvo","target_plus":"Aumentar alvo","alarm_alert":"Proteção contra sobreaquecimento ou avaria ativada"},"ro":{"name":"Pătură electrică","off":"Oprit","heating":"Încălzire","ready":"Gata","alarm":"Defect","unavailable":"Indisponibil","power":"Electric","energy":"Energie el.","cost":"Cost","temp":"Temperatură","target":"Țintă","level":"Nivel","timer":"Timp rămas","auto_off":"Oprire automată","temp2":"Temp. zona 2","target2":"Țintă zona 2","level2":"Nivel zona 2","zone1":"Zona 1","zone2":"Zona 2","btn_on":"Pornește","btn_off":"Oprește","level_minus":"Nivel mai mic","level_plus":"Nivel mai mare","target_minus":"Țintă mai mică","target_plus":"Țintă mai mare","alarm_alert":"Protecția la supraîncălzire sau defect a fost declanșată"},"ru":{"name":"Одеяло с подогревом","off":"Выкл","heating":"Нагрев","ready":"Готово","alarm":"Неисправность","unavailable":"Недоступно","power":"Электричество","energy":"Эл. энергия","cost":"Стоимость","temp":"Температура","target":"Цель","level":"Уровень","timer":"Осталось","auto_off":"Автоотключение","temp2":"Темп. зоны 2","target2":"Цель зоны 2","level2":"Уровень зоны 2","zone1":"Зона 1","zone2":"Зона 2","btn_on":"Включить","btn_off":"Выключить","level_minus":"Уровень ниже","level_plus":"Уровень выше","target_minus":"Цель ниже","target_plus":"Цель выше","alarm_alert":"Сработала защита от перегрева или неисправности"},"sr":{"name":"Електрично ћебе","off":"Искључено","heating":"Грејање","ready":"Спремно","alarm":"Квар","unavailable":"Недоступно","power":"Ел. снага","energy":"Ел. енергија","cost":"Трошак","temp":"Температура","target":"Задато","level":"Ниво","timer":"Преостало време","auto_off":"Аутоматско искључивање","temp2":"Темп. зоне 2","target2":"Задато, зона 2","level2":"Ниво, зона 2","zone1":"Зона 1","zone2":"Зона 2","btn_on":"Укључи","btn_off":"Искључи","level_minus":"Нижи ниво","level_plus":"Виши ниво","target_minus":"Смањи задато","target_plus":"Повећај задато","alarm_alert":"Активирана заштита од прегревања или квара"},"sr-Latn":{"name":"Električno ćebe","off":"Isključeno","heating":"Grejanje","ready":"Spremno","alarm":"Kvar","unavailable":"Nedostupno","power":"El. snaga","energy":"El. energija","cost":"Trošak","temp":"Temperatura","target":"Zadato","level":"Nivo","timer":"Preostalo vreme","auto_off":"Automatsko isključivanje","temp2":"Temp. zone 2","target2":"Zadato, zona 2","level2":"Nivo, zona 2","zone1":"Zona 1","zone2":"Zona 2","btn_on":"Uključi","btn_off":"Isključi","level_minus":"Niži nivo","level_plus":"Viši nivo","target_minus":"Smanji zadato","target_plus":"Povećaj zadato","alarm_alert":"Aktivirana zaštita od pregrevanja ili kvara"},"sv":{"name":"Värmefilt","off":"Av","heating":"Värmer","ready":"Redo","alarm":"Fel","unavailable":"Otillgänglig","power":"Elektrisk","energy":"El-energi","cost":"Kostnad","temp":"Temperatur","target":"Mål","level":"Nivå","timer":"Tid kvar","auto_off":"Automatisk avstängning","temp2":"Temp. zon 2","target2":"Mål zon 2","level2":"Nivå zon 2","zone1":"Zon 1","zone2":"Zon 2","btn_on":"Slå på","btn_off":"Slå av","level_minus":"Lägre nivå","level_plus":"Högre nivå","target_minus":"Lägre mål","target_plus":"Högre mål","alarm_alert":"Skydd mot överhettning eller fel har utlösts"},"tr":{"name":"Elektrikli battaniye","off":"Kapalı","heating":"Isıtıyor","ready":"Hazır","alarm":"Arıza","unavailable":"Kullanılamıyor","power":"Elektrik","energy":"Elek. enerjisi","cost":"Maliyet","temp":"Sıcaklık","target":"Hedef","level":"Seviye","timer":"Kalan süre","auto_off":"Otomatik kapanma","temp2":"Sıc. bölge 2","target2":"Hedef bölge 2","level2":"Seviye bölge 2","zone1":"Bölge 1","zone2":"Bölge 2","btn_on":"Aç","btn_off":"Kapat","level_minus":"Seviyeyi düşür","level_plus":"Seviyeyi artır","target_minus":"Hedefi düşür","target_plus":"Hedefi artır","alarm_alert":"Aşırı ısınma veya arıza koruması devreye girdi"},"uk":{"name":"Ковдра з підігрівом","off":"Вимк","heating":"Нагрівання","ready":"Готово","alarm":"Несправність","unavailable":"Недоступно","power":"Електрика","energy":"Ел. енергія","cost":"Вартість","temp":"Температура","target":"Ціль","level":"Рівень","timer":"Залишилось","auto_off":"Автовимкнення","temp2":"Темп. зони 2","target2":"Ціль зони 2","level2":"Рівень зони 2","zone1":"Зона 1","zone2":"Зона 2","btn_on":"Увімкнути","btn_off":"Вимкнути","level_minus":"Рівень нижче","level_plus":"Рівень вище","target_minus":"Ціль нижче","target_plus":"Ціль вище","alarm_alert":"Спрацював захист від перегріву або несправності"}};
  const ALARM_RE = /(alarm|alarme|error|erreur|fault|d[ée]faut|overheat|surchauffe|st[öo]rung|fallo|falha|avaria)/i;
  const READY_RE = /^(idle|standby|veille|ready|reached|pr[êe]t|pr[êe]te|bereit|lista|pronto|pronta|warm)$/i;

  const CSS = `
:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--hb-heat:var(--appliance-heat-color,#ff6a2a);--hb-ok:var(--appliance-ok-color,#43a047);
  --hb-alert:var(--appliance-alert-color,#db4437);--hb-fabric:#c9b9a8}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:var(--ac-title-size,14px);line-height:1.3;font-weight:var(--ac-title-weight,500);color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.heating .badge{background:color-mix(in srgb,var(--hb-heat) 22%,transparent);color:var(--hb-heat)}
.ready .badge{background:color-mix(in srgb,var(--hb-ok) 22%,transparent);color:var(--hb-ok)}
.alarm .badge{background:color-mix(in srgb,var(--hb-alert) 22%,transparent);color:var(--hb-alert)}
.alert{display:none;margin-top:2px;font-size:11px;color:var(--hb-alert);font-weight:500;text-align:center}.alert.on{display:block}
.body{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin-top:4px}
svg.blk{display:block;flex:0 1 calc(240px * var(--illus-scale,1));width:calc(240px * var(--illus-scale,1));max-width:100%;height:auto;margin:0 auto;cursor:pointer;overflow:visible}
.side{flex:1 1 140px;min-width:0}
.ctl{display:flex;justify-content:center;gap:6px;margin-bottom:6px}.ctl.hide{display:none}
.ctl button{display:flex;align-items:center;gap:5px;border:0;border-radius:10px;padding:6px 14px;cursor:pointer;background:var(--secondary-background-color);color:var(--primary-text-color);font:500 12px/16px var(--paper-font-body1_-_font-family,inherit)}
.ctl button ha-icon{--mdc-icon-size:16px}.ctl button.hide{display:none}
.ctl button.on{background:color-mix(in srgb,var(--hb-heat) 28%,var(--secondary-background-color))}
.stp{display:grid;grid-template-columns:auto 1fr auto auto auto;align-items:center;gap:4px;margin-bottom:6px;padding:3px 6px;border-radius:10px;background:var(--ac-tile-bg,rgba(127,127,127,.09))}
.stp.hide{display:none}
.stp>ha-icon{--mdc-icon-size:15px;color:var(--secondary-text-color)}
.stp .zn{font-size:10px;line-height:14px;color:var(--secondary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.stp .val{min-width:44px;text-align:center;font-size:13px;font-weight:600;color:var(--primary-text-color);white-space:nowrap;cursor:pointer}
.stp .val small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.stp .tb{flex:none;width:24px;height:24px;padding:0;border:0;border-radius:50%;background:var(--secondary-background-color,rgba(127,127,127,.2));color:var(--primary-text-color);font:600 15px/24px inherit;cursor:pointer}
.stp .tb:hover{background:color-mix(in srgb,var(--hb-heat) 25%,transparent)}.stp .tb:disabled{opacity:.4;cursor:default}
.stp .tr{grid-column:1/-1;width:100%;margin:2px 0 0;accent-color:var(--hb-heat);cursor:pointer}.stp .tr[hidden]{display:none}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:6px}
.tile{position:relative;box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
.tile .l,.tile .v{position:relative;z-index:1}
.tile .spk{position:absolute;left:0;right:0;bottom:0;width:100%;height:62%;pointer-events:none;z-index:0;display:block}.tile .spk:empty{display:none}
.tile .spk .sa{fill:var(--spk-c);opacity:.14}.tile .spk .sl{fill:none;stroke:var(--spk-c);stroke-width:1.6;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke;opacity:.75}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:var(--ac-tile-label-size,10px);line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:var(--ac-tile-value-size,14px);line-height:1.3;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}.tile.warn .v{color:var(--hb-heat)}
/* ---- compact : petits emplacements fixes ; l'illustration prend la hauteur restante, tuiles en colonne, sans réglages ---- */
ha-card.compact{display:flex;flex-direction:column;padding:6px}
.compact .head{flex:none;gap:4px}.compact .title{font-size:var(--ac-title-size,12px);line-height:1.3}.compact .badge{font-size:10px;padding:0 6px}
.compact .body{flex:1 1 auto;min-height:0;flex-wrap:nowrap;gap:6px;margin-top:3px;align-items:stretch}
.compact svg.blk{flex:1 1 0;min-width:0;width:auto;height:100%;max-width:none;margin:0}
.compact .side{flex:0 0 42%;display:flex;flex-direction:column;justify-content:center}
.compact .stp{display:none}.compact .ctl{margin-bottom:3px}.compact .ctl button{padding:3px 10px}
.compact .tiles{grid-template-columns:1fr;gap:3px}
.compact .tile{padding:2px 5px;border-radius:8px}.compact .tile .l ha-icon{--mdc-icon-size:12px}.compact .tile .v{font-size:var(--ac-tile-value-size,12px);line-height:1.25;margin-top:0}
/* ---- illustration ---- */
.fab{fill:url(#hbfab)}.hem{fill:var(--hb-fabric);filter:brightness(1.12)}.edge{fill:var(--hb-fabric);filter:brightness(.72)}
.qt{fill:none;stroke:#fff;stroke-opacity:.38;stroke-width:1;stroke-dasharray:3 3}
.seam{fill:none;stroke:#7a6a5a;stroke-opacity:.5;stroke-width:1.4;stroke-dasharray:4 3}
.zg .wire{fill:none;stroke:#8f847a;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;opacity:.5;transition:opacity .6s,stroke .6s}
.zg .wg{fill:none;stroke:#ff7a3a;stroke-width:7;stroke-linecap:round;stroke-linejoin:round;opacity:0;transition:opacity .6s}
.zg .haze{fill:url(#hbhaze);opacity:0;transition:opacity .8s}
.zg .shim{fill:none;stroke:#ffb380;stroke-width:1.6;stroke-linecap:round;opacity:0}
.zg.h .wire{stroke:#ff4d17;stroke-width:2.1;opacity:calc(.6 + .4 * var(--i,1));animation:hbpulse 2.2s ease-in-out infinite alternate}
.zg.h .wg{opacity:calc(.25 + .5 * var(--i,1));animation:hbglow 2.2s ease-in-out infinite alternate}
.zg.h .haze{opacity:calc(.3 + .55 * var(--i,1))}
.zg.h .shim{animation:hbshim 2.6s ease-in-out infinite}.zg.h .shim.s2{animation-delay:-.9s}.zg.h .shim.s3{animation-delay:-1.8s}
.zg.r .wire{stroke:#d98a50;opacity:.75}.zg.r .wg{opacity:.14}.zg.r .haze{opacity:.12}
.lr .led{fill:#cfcac1;transition:fill .3s}.lr.h .led.on{fill:#ff5a2a}.lr.r .led.on{fill:#43a047}
.pilot{fill:#6b2b24;transition:fill .3s}.pilotg{fill:#ff3d2e;opacity:0;transition:opacity .3s}
.heating .pilot{fill:#ff3d2e}.heating .pilotg{opacity:.55}
.ready .pilot{fill:#43d14f}.ready .pilotg{fill:#43d14f;opacity:.5}
.alarm .pilot{fill:#ff2e2e;animation:hbblink .6s steps(2) infinite}.alarm .pilotg{opacity:.55;animation:hbblink .6s steps(2) infinite}
.warn{opacity:0}.alarm .warn{opacity:1;animation:hbblink .6s steps(2) infinite}
.off svg.blk,.unavailable svg.blk{filter:grayscale(.45) brightness(.97)}.unavailable svg.blk{opacity:.6}
.noanim *{animation:none!important}
@keyframes hbpulse{to{opacity:calc(.45 + .35 * var(--i,1))}}
@keyframes hbglow{to{opacity:calc(.12 + .3 * var(--i,1))}}
@keyframes hbblink{50%{opacity:.15}}
@keyframes hbshim{0%{opacity:0;transform:translateY(4px)}40%{opacity:.7}100%{opacity:0;transform:translateY(-12px)}}
`;

  // Perspective de la couverture : trapèze (haut étroit, bas large), p(u, v) = point à u (0 gauche → 1 droite) et v (0 haut → 1 bas)
  const TL = [46, 34], TR = [194, 34], BL = [20, 134], BR = [220, 134];
  const lerp = (a, b, t) => a + (b - a) * t;
  const P = (u, v) => [lerp(lerp(TL[0], TR[0], u), lerp(BL[0], BR[0], u), v), lerp(TL[1], BL[1], v)];
  const pt = (u, v) => { const [x, y] = P(u, v); return `${x.toFixed(1)} ${y.toFixed(1)}`; };
  // serpentin de fils chauffants dans la zone [u0, u1]
  const wire = (u0, u1) => {
    const rows = 7, a = u0 + 0.05, b = u1 - 0.05; let d = '';
    for (let i = 0; i < rows; i++) {
      const v = 0.27 + (0.66 * i) / (rows - 1), l = i % 2 === 0 ? [a, b] : [b, a];
      d += `${i ? 'L' : 'M'}${pt(l[0], v)} L${pt(l[1], v)} `;
    }
    return d.trim();
  };
  // surpiqûres du matelassage
  const quilt = (() => {
    let s = '';
    for (let i = 1; i < 6; i++) s += `<path d="M${pt(0, 0.16 + i * 0.14)} L${pt(1, 0.16 + i * 0.14)}"/>`;
    for (let i = 1; i < 9; i++) s += `<path d="M${pt(i / 9, 0.16)} L${pt(i / 9, 1)}"/>`;
    return s;
  })();
  const poly = (a, b, c, d) => `M${pt(...a)} L${pt(...b)} L${pt(...c)} L${pt(...d)} Z`;

  const SVG = (label, dual, leds) => {
    const zones = dual ? [[0, 0.5], [0.5, 1]] : [[0, 1]];
    const zg = zones.map(([u0, u1], k) => `<g class="zg" data-z="${k + 1}">
      <path class="haze" d="${poly([u0, 0.16], [u1, 0.16], [u1, 1], [u0, 1])}"/>
      <path class="wg" d="${wire(u0, u1)}"/><path class="wire" d="${wire(u0, u1)}"/>
      <path class="shim" d="M${pt(u0 + (u1 - u0) * 0.25, 0.08)}q4-6 0-12"/><path class="shim s2" d="M${pt(u0 + (u1 - u0) * 0.55, 0.08)}q4-6 0-12"/><path class="shim s3" d="M${pt(u0 + (u1 - u0) * 0.8, 0.08)}q4-6 0-12"/>
    </g>`).join('');
    // rangée de LED de niveau par zone (sur la télécommande)
    const sp = leds <= 5 ? 8 : 5.4, r = leds <= 5 ? 2.7 : 2.1, x0 = 179 - ((leds - 1) * sp) / 2;
    const row = (z, y) => `<g class="lr" data-z="${z}">${Array.from({ length: leds }, (_, i) => `<circle class="led" data-i="${i}" cx="${(x0 + i * sp).toFixed(1)}" cy="${y}" r="${r}"/>`).join('')}</g>`;
    return `<svg class="blk" viewBox="0 0 240 200" role="img" aria-label="${String(label).replace(/[&<>"]/g, '')}"><defs>
      <linearGradient id="hbfab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--hb-fabric)"/><stop offset="1" stop-color="var(--hb-fabric)" stop-opacity=".82"/></linearGradient>
      <radialGradient id="hbhaze" cx=".5" cy=".5" r=".7"><stop offset="0" stop-color="#ffb066"/><stop offset=".6" stop-color="#ff6a2a" stop-opacity=".55"/><stop offset="1" stop-color="#ff3d00" stop-opacity="0"/></radialGradient>
      <radialGradient id="hbsh"><stop offset="0" stop-color="#000" stop-opacity=".32"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
      <clipPath id="hbclip"><path d="${poly([0, 0], [1, 0], [1, 1], [0, 1])}"/></clipPath></defs>
      <ellipse cx="120" cy="146" rx="108" ry="8" fill="url(#hbsh)"/>
      <path class="edge" d="M${pt(0, 1)} L${pt(1, 1)} L${(BR[0] - 1).toFixed(1)} ${BR[1] + 8} L${(BL[0] + 1).toFixed(1)} ${BL[1] + 8} Z"/>
      <path class="fab" d="${poly([0, 0], [1, 0], [1, 1], [0, 1])}" stroke="#a89787" stroke-width="1.2" stroke-linejoin="round"/>
      <g clip-path="url(#hbclip)"><g class="qt">${quilt}</g></g>
      ${zg}
      <path class="hem" d="${poly([0, 0], [1, 0], [1, 0.16], [0, 0.16])}" stroke="#a89787" stroke-width="1" stroke-linejoin="round"/>
      <path d="M${pt(0, 0.16)} L${pt(1, 0.16)}" stroke="#000" stroke-opacity=".14" stroke-width="2.2"/>
      ${dual ? `<path class="seam" d="M${pt(0.5, 0.16)} L${pt(0.5, 1)}"/>` : ''}
      <!-- cordon, télécommande, fiche -->
      <path d="M${pt(0.86, 1)} C196 150 178 146 178 156" fill="none" stroke="#5b5650" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M208 176 C224 176 220 192 232 190" fill="none" stroke="#5b5650" stroke-width="2.4" stroke-linecap="round"/>
      <rect x="228" y="185" width="10" height="11" rx="2" fill="#3a3733"/>
      <rect x="150" y="154" width="58" height="42" rx="9" fill="#f3f0ea" stroke="#cdc6bb" stroke-width="1.2"/>
      <circle class="pilotg" cx="161" cy="164" r="6" style="filter:blur(3px)"/><circle class="pilot" cx="161" cy="164" r="3.4"/>
      <rect x="171" y="161" width="28" height="6" rx="3" fill="#e3ded5"/>
      ${row(1, dual ? 177 : 181)}${dual ? row(2, 188) : ''}
      <g class="warn"><path d="M214 14l14 24h-28z" fill="#ffb300" stroke="#8a5a00" stroke-width="1.5" stroke-linejoin="round"/><path d="M214 23v8" stroke="#3a2600" stroke-width="2.4" stroke-linecap="round"/><circle cx="214" cy="35" r="1.6" fill="#3a2600"/></g>
    </svg>`;
  };

  const TILES = [['power', 'mdi:flash', 'show_power'], ['power2', 'mdi:flash', 'show_power'], ['energy', 'mdi:lightning-bolt-circle', 'show_energy'], ['energy2', 'mdi:lightning-bolt-circle', 'show_energy'], ['cost', 'mdi:cash', 'show_cost'],
    ['temp', 'mdi:thermometer', 'show_temp'], ['temp2', 'mdi:thermometer', 'show_temp'], ['target', 'mdi:thermometer-check', 'show_target'], ['target2', 'mdi:thermometer-check', 'show_target'],
    ['level', 'mdi:fire', 'show_level'], ['level2', 'mdi:fire', 'show_level'], ['timer', 'mdi:timer-outline', 'show_timer'], ['auto_off', 'mdi:timer-off-outline', 'show_auto_off']];
  const ENT = { power: 'entity_power', power2: 'entity_power2', energy: 'entity_energy', energy2: 'entity_energy2', cost: 'entity_cost', temp: 'entity_temp', temp2: 'entity_temp2', target: 'entity_target_temp', target2: 'entity_target_temp2',
    level: 'entity_heat_level', level2: 'entity_heat_level2', timer: 'entity_timer', auto_off: 'entity_auto_off' };
  const ZONE2 = ['entity_switch2', 'entity_heat_level2', 'entity_temp2', 'entity_target_temp2', 'entity_power2', 'entity_energy2'];
  // mini-courbes (show_sparklines) : tuiles de puissance et de température, couleur de la courbe
  const SPARK = { power: '#ffb74d', power2: '#ffb74d', temp: '#00e5ff', temp2: '#00e5ff' };

  class ApplianceHeatedBlanketCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'power energy cost', entity_status: 'climate', entity_temp: 'climate', entity_target_temp: 'climate',
      };
    }
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {});
      return { entity_status: ids.find((i) => /^(switch|climate|input_boolean)\./.test(i) && /(blanket|couverture|heizdecke|manta|coperta|cobertor|heated)/i.test(i)) || '' };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { max_level: 5, ready_threshold: 3, off_threshold: 0.5, power_max: 150, ready_margin: 0.5, show_status: true, show_buttons: true, ...Object.fromEntries(TILES.map(([, , o]) => [o, true])), show_slider: false, ...c };
      this._built = false; this._hist = null; this._histAt = 0; this._histKey = ''; this._live = {};
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass.states[id]; }
    _ok(s) { return !!s && !/^(unavailable|unknown)$/i.test(String(s.state)); }
    _num(id) { return window.applianceNum(this._st(id)); }
    _unit(id, d) { const s = this._st(id); return String((s && s.attributes && s.attributes.unit_of_measurement) || d).trim(); }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    // coût : précision d'affichage de l'entité (HA : hass.entities[id].display_precision) si elle existe, sinon 2 décimales,
    // jusqu'à 4 pour un montant sous 1 (coûts journaliers : 0,0312 et non 0)
    _fmtCost(v, id) {
      if (isNaN(v)) return '--';
      const e = id && this._hass.entities && this._hass.entities[id], dp = e && e.display_precision != null ? Number(e.display_precision) : NaN;
      const loc = window.applianceLocale(this._c, this._hass);
      if (isFinite(dp) && dp >= 0 && dp <= 6) return v.toLocaleString(loc, { minimumFractionDigits: dp, maximumFractionDigits: dp });
      return v.toLocaleString(loc, { minimumFractionDigits: 2, maximumFractionDigits: Math.abs(v) > 0 && Math.abs(v) < 1 ? 4 : 2 });
    }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    _dual() { const c = this._c; return c.dual === true || (c.dual !== false && ZONE2.some((k) => c[k])); }
    _switchId(z = 1) { const c = this._c; return z === 2 ? c.entity_switch2 || '' : c.entity_switch || (/^(switch|input_boolean|fan|climate|light)\./.test(c.entity_status || '') ? c.entity_status : ''); }
    _zn(z) { return this._l(`zone${z}`); }
    // minuterie : nombre (min / h / s), texte H:MM ou aide « timer » (temps restant)
    _timer(id) {
      const s = this._st(id); if (!this._ok(s)) return '--';
      if (/^timer\./.test(id)) { const r = s.state === 'active' || s.state === 'paused' ? (s.attributes || {}).remaining : ''; return r ? String(r).replace(/^0?(\d+):(\d\d):\d\d(\.\d+)?$/, (m, h, mi) => (Number(h) ? `${Number(h)} h ${mi}` : `${Number(mi)} min`)) : '--'; }
      const v = parseFloat(String(s.state).replace(',', '.')), u = this._unit(id, 'min');
      if (!isFinite(v) || /:/.test(String(s.state))) return String(s.state);
      const min = /^h/i.test(u) ? v * 60 : /^s/i.test(u) ? v / 60 : v;
      return min >= 60 ? `${Math.floor(min / 60)} h ${String(Math.round(min % 60)).padStart(2, '0')}` : `${Math.round(min)} min`;
    }
    // niveau de chauffe d'une zone : nombre (number / input_number / capteur), select à options, ou texte faible / moyen / fort
    _level(z) {
      const c = this._c, id = z === 2 ? c.entity_heat_level2 : c.entity_heat_level, s = this._st(id);
      if (!id || !this._ok(s)) return null;
      const a = s.attributes || {}, raw = String(s.state), f = parseFloat(raw.replace(',', '.')), cmax = Number(c.max_level) || 5;
      if (isFinite(f)) return { n: f, max: isFinite(parseFloat(a.max)) && parseFloat(a.max) > 0 ? parseFloat(a.max) : cmax, text: this._fmt(f, f % 1 ? 1 : 0) };
      if (Array.isArray(a.options) && a.options.length > 1) {
        const i = a.options.indexOf(s.state), off = /^(off|aus|arr[eê]t|[ée]teint|apagad|desligad)/i.test(String(a.options[0]));
        return { n: i < 0 ? 0 : off ? i : i + 1, max: off ? a.options.length - 1 : a.options.length, text: raw };
      }
      const t = raw.toLowerCase();
      if (/^(off|aus|arr[eê]t|0)$/.test(t)) return { n: 0, max: cmax, text: raw };
      const n = /low|faible|bas|niedrig|bajo|baixo|min/.test(t) ? 1 : /med|moy|mittel|medio|m[eé]dio/.test(t) ? Math.ceil(cmax / 2) : /high|fort|haut|hoch|alto|max/.test(t) ? cmax : NaN;
      return isNaN(n) ? null : { n, max: cmax, text: raw };
    }
    _tempOf(z) { const c = this._c, tc = window.applianceTemp(this._hass, c), id = z === 2 ? c.entity_temp2 : c.entity_temp, s = this._st(id); return tc.conv(this._num(id), s); }
    _targetOf(z) {
      const c = this._c, tc = window.applianceTemp(this._hass, c), id = z === 2 ? c.entity_target_temp2 : c.entity_target_temp, s = this._st(id);
      if (s && /^climate\./.test(s.entity_id)) { const t = Number(s.attributes && s.attributes.temperature); return tc.conv(isFinite(t) && s.attributes.temperature != null ? t : NaN, s); }
      return tc.conv(this._num(id), s);
    }

    // les deux zones sur une seule prise : entity_switch2 identique à l'interrupteur de la zone 1 et pas de entity_power2
    _sharedPlug() { const c = this._c, s2 = this._switchId(2); return !c.entity_power2 && !!s2 && s2 === this._switchId(1); }
    // puissance en W d'une entité (kW converti)
    _watts(id) { return this._num(id) * (/^kw$/i.test(this._unit(id, 'W')) ? 1000 : 1); }

    // état d'une zone : off / heating / ready (z = 1 ou 2). pw = puissance de la zone (zone 2 : entity_power2, NaN sans)
    _zone(z, pw, txt, alarm) {
      const c = this._c, sw = this._st(this._switchId(z)), lv = this._level(z);
      const swOn = this._ok(sw) ? /^(on|true|heat|fan_only|cool|auto|heat_cool)$/i.test(String(sw.state)) : null;
      const noMain = !c.entity_status && !c.entity_switch;
      // puissance seule (sans interrupteur ni état) : une puissance faible veut dire arrêt, pas « prête »
      const powerOnly = z === 1 ? noMain && !c.entity_switch2 : !c.entity_switch2;
      const ownPw = z === 1 || !!c.entity_power2 || this._sharedPlug(); // la zone a sa mesure de puissance (ou partage la prise de la zone 1)
      const explicitOff = /^(off|false|no|0|arr[eê]t|[ée]teint|aus|apagad[ao]|desligad[ao])$/i.test(z === 1 ? txt : '');
      let on;
      if (swOn === false || explicitOff) on = false;
      else if (z === 1 && txt) on = true;
      else if (swOn === true) on = true;
      else if (z === 2 && !this._switchId(2) && !c.entity_power2) on = null; // zone 2 sans interrupteur ni puissance : suit la zone 1
      else on = !isNaN(pw) && pw > Number(c.off_threshold);
      if (on && lv && lv.n <= 0) on = false; // niveau 0 = arrêt
      if (on === null) return null;
      const temp = this._tempOf(z), target = this._targetOf(z);
      let ready = false;
      if (on && !powerOnly) {
        ready = (z === 1 && READY_RE.test(txt))
          || (isFinite(temp) && isFinite(target) && temp >= target - Number(c.ready_margin))
          || (ownPw && isFinite(pw) && pw <= Number(c.ready_threshold) && (swOn === true || (z === 1 && !!txt)));
      }
      // intensité 0..1 : niveau, sinon puissance, sinon 0,8
      const frac = lv ? Math.max(0, Math.min(1, lv.n / lv.max)) : (ownPw && isFinite(pw) && pw > 0 ? Math.max(0.15, Math.min(1, pw / Number(c.power_max || 150))) : 0.8);
      return { st: !on ? 'off' : ready ? 'ready' : 'heating', frac: on ? frac : 0, lv };
    }

    _compute() {
      const c = this._c, s = this._st(c.entity_status);
      // zone 2 sur la même prise que la zone 1 (même interrupteur, sans entity_power2) : même puissance, même état
      const pw = this._watts(c.entity_power), pw2 = c.entity_power2 ? this._watts(c.entity_power2) : this._sharedPlug() ? pw : NaN;
      const known = [c.entity_status, c.entity_switch, c.entity_switch2, c.entity_power, c.entity_power2, c.entity_heat_level, c.entity_temp].some((i) => this._ok(this._st(i)));
      // texte d'état : climate → hvac_action (heating / idle / off), sinon l'état tel quel
      let txt = '';
      if (this._ok(s)) { const a = s.attributes || {}; txt = String(/^climate\./.test(s.entity_id) && /^off$/i.test(String(s.state)) ? 'off' : (a.hvac_action || s.state)).toLowerCase().trim(); }
      const al = this._st(c.entity_alarm);
      const alarm = (this._ok(al) && /^(on|true|alarm|problem|detected|triggered|fault)$/i.test(String(al.state))) || ALARM_RE.test(txt);
      const z1 = this._zone(1, pw, txt, alarm), z2 = this._dual() ? (this._zone(2, pw2, txt, alarm) || z1) : null;
      const zs = [z1, z2].filter(Boolean), any = (k) => zs.some((z) => z.st === k);
      const st = !known ? 'unavailable' : alarm ? 'alarm' : any('heating') ? 'heating' : any('ready') ? 'ready' : 'off';
      return { st, pw, pw2, z1, z2, alarm, on: zs.some((z) => z.st !== 'off') };
    }

    // réglage + / − / curseur : number / input_number (niveau, consigne), select (niveau), climate (consigne)
    _adj(kind, z) {
      const c = this._c, id = kind === 'level' ? (z === 2 ? c.entity_heat_level2 : c.entity_heat_level) : (z === 2 ? c.entity_target_temp2 : c.entity_target_temp);
      const st = id && this._st(id);
      if (!st || !this._ok(st) || c.show_buttons === false || c.compact === true) return null;
      const dom = id.split('.')[0], a = st.attributes || {}, num = (x, d) => (isFinite(parseFloat(x)) ? parseFloat(x) : d);
      if (dom === 'number' || dom === 'input_number') return { id, dom, st, min: num(a.min, 0), max: num(a.max, kind === 'level' ? 100 : 50), step: num(a.step, 1) > 0 ? num(a.step, 1) : 1, cur: num(st.state, NaN) };
      if (kind === 'level' && (dom === 'select' || dom === 'input_select') && Array.isArray(a.options) && a.options.length > 1) return { id, dom, st, min: 0, max: a.options.length - 1, step: 1, opts: a.options, cur: a.options.indexOf(st.state) };
      if (kind === 'target' && dom === 'climate') {
        const stp = num(a.target_temp_step, num(c.temp_step, 0.5));
        return { id, dom, st, min: num(a.min_temp, 5), max: num(a.max_temp, 40), step: stp > 0 ? stp : 0.5, cur: num(a.temperature, NaN) };
      }
      return null;
    }
    _clamp(a, v) { const k = Math.round((v - a.min) / a.step), d = (String(a.step).split('.')[1] || '').length; return Math.max(a.min, Math.min(a.max, Number((a.min + k * a.step).toFixed(d)))); }
    _show(key, kind, a, v) {
      const el = this._root.querySelector(`.stp[data-key="${key}"] .val`); if (!el) return;
      const small = document.createElement('small');
      if (kind === 'target') { small.textContent = window.applianceTemp(this._hass, this._c).unit; el.replaceChildren(this._fmt(window.applianceTemp(this._hass, this._c).conv(v, a.st), 1), small); }
      else { el.replaceChildren(a.opts ? String(a.opts[Math.max(0, Math.min(a.opts.length - 1, v))]) : this._fmt(v, v % 1 ? 1 : 0), small); }
    }
    // + / − : valeur affichée tout de suite, écrite une seule fois après 700 ms sans clic
    _step(kind, z, dir) {
      const key = kind + z, a = this._adj(kind, z); if (!a) return;
      const cur = this._pend[key] ?? a.cur; if (isNaN(cur)) return;
      this._pend[key] = this._clamp(a, cur + dir * a.step); this._show(key, kind, a, this._pend[key]);
      clearTimeout(this._tmr[key]); this._tmr[key] = setTimeout(() => this._send(kind, z, this._pend[key]), 700);
    }
    _send(kind, z, v) {
      const key = kind + z, a = this._adj(kind, z); if (!a || !isFinite(v)) return;
      clearTimeout(this._tmr[key]); v = this._clamp(a, v);
      if (a.dom === 'climate') this._hass.callService('climate', 'set_temperature', { entity_id: a.id, temperature: v });
      else if (a.opts) this._hass.callService(a.dom, 'select_option', { entity_id: a.id, option: a.opts[v] });
      else this._hass.callService(a.dom, 'set_value', { entity_id: a.id, value: v });
      setTimeout(() => { delete this._pend[key]; if (this._root) this._render(); }, 1500);
    }

    // ---- mini-courbes 24 h (show_sparklines) : historique chargé toutes les 10 min, complété par les valeurs reçues depuis ----
    _sparkIds() {
      const c = this._c, dual = this._dual();
      return Object.keys(SPARK).map((k) => (/2$/.test(k) && !dual ? '' : c[ENT[k]]))
        .filter((id, i, a) => id && a.indexOf(id) === i && !/^climate\./.test(id) && this._hass.states[id]);
    }
    _loadHist() {
      const h = this._hass, ids = this._sparkIds(), key = ids.join(',');
      if (!ids.length || this._histBusy || typeof h.callWS !== 'function') return;
      if (key === this._histKey && Date.now() - this._histAt < 10 * 60000) return;
      this._histBusy = true; this._histAt = Date.now(); this._histKey = key;
      const end = Date.now(), start = end - 24 * 3600e3;
      h.callWS({ type: 'history/history_during_period', start_time: new Date(start).toISOString(), end_time: new Date(end).toISOString(), entity_ids: ids, minimal_response: true, no_attributes: true, significant_changes_only: false })
        .then((r) => {
          const out = {};
          ids.forEach((id) => {
            const mul = /^kw$/i.test(this._unit(id, '')) ? 1000 : 1;
            out[id] = ((r && r[id]) || []).map((p) => ({ t: (p.lu ?? p.lc) * 1000, v: parseFloat(String(p.s).replace(',', '.')) * mul })).filter((p) => isFinite(p.v) && isFinite(p.t));
          });
          this._hist = out;
        }).catch(() => { this._hist = null; })
        .finally(() => { this._histBusy = false; if (this._hass && this._root) this._render(); });
    }
    _series(id) {
      const now = Date.now(), cur = /^kw$/i.test(this._unit(id, '')) ? this._num(id) * 1000 : this._num(id), L = (this._live[id] = this._live[id] || []);
      if (isFinite(cur) && (!L.length || now - L[L.length - 1].t > 60000 || L[L.length - 1].v !== cur)) L.push({ t: now, v: cur });
      while (L.length && L[0].t < now - 24 * 3600e3) L.shift();
      // historique gardé entier : l'échantillon d'avant la fenêtre (valeur au début, capteur inchangé) sert de point de départ à _bucket
      const H = (this._hist && this._hist[id]) || [];
      const lastH = H.length ? H[H.length - 1].t : 0;
      const pts = [...H, ...L.filter((p) => p.t > lastH)];
      if (isFinite(cur)) pts.push({ t: now, v: cur });
      return pts;
    }
    // 36 points sur 24 h : moyenne par tranche, dernière valeur connue quand une tranche est vide
    _bucket(pts, n = 36) {
      const end = Date.now(), start = end - 24 * 3600e3, step = (end - start) / n, out = [];
      let i = 0, last = null;
      while (i < pts.length && pts[i].t < start) { last = pts[i].v; i++; }
      for (let k = 0; k < n; k++) {
        const b1 = start + (k + 1) * step; let s = 0, cnt = 0;
        while (i < pts.length && pts[i].t < b1) { s += pts[i].v; cnt++; last = pts[i].v; i++; }
        out.push(cnt ? s / cnt : last);
      }
      return out;
    }
    _spark(id) {
      const b = this._bucket(this._series(id)), f = b.filter((v) => v != null && isFinite(v));
      if (f.length < 2) return '';
      const mn = Math.min(...f), mx = Math.max(...f), rg = mx - mn || 1;
      const P = b.map((v, i) => (v != null && isFinite(v) ? [i / (b.length - 1) * 100, 21 - (v - mn) / rg * 17] : null)).filter(Boolean);
      if (P.length < 2) return '';
      const poly = P.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
      const d = `M${P[0][0].toFixed(1)} 24 ${P.map(([x, y]) => `L${x.toFixed(1)} ${y.toFixed(1)}`).join(' ')} L${P[P.length - 1][0].toFixed(1)} 24 Z`;
      return `<path class="sa" d="${d}"/><polyline class="sl" points="${poly}"/>`;
    }

    // zone touchée (1 / 2) quand tap_action vaut « toggle » sans entité et que l'appui tombe sur la couverture (ourlet compris), sinon 0
    _zoneAt(ev) {
      const c = this._c, ta = c && c.tap_action, t = typeof ta === 'string' ? ta : ta && !ta.entity && ta.action;
      if (t !== 'toggle') return 0;
      const svg = ev.currentTarget, m = svg && svg.getScreenCTM && svg.getScreenCTM();
      if (!m) return 0;
      const q = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse());
      const v = (q.y - TL[1]) / (BL[1] - TL[1]);
      if (v < 0 || v > 1.08) return 0;
      const x0 = lerp(TL[0], BL[0], Math.min(1, v)), x1 = lerp(TR[0], BR[0], Math.min(1, v)), u = (q.x - x0) / (x1 - x0);
      if (u < 0 || u > 1) return 0;
      return this._dual() && u >= 0.5 ? 2 : 1;
    }

    _build() {
      const c = this._c, dual = this._dual(), root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const leds = Math.max(1, Math.min(9, Math.round(Number(c.max_level) || 5)));
      const rows = [['level', 1], ['level', 2], ['target', 1], ['target', 2]].filter(([, z]) => dual || z === 1);
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="hbtitle"></div><div class="badge" id="hbbadge"></div></div>
        <div class="alert" id="hbalert"></div>
        <div class="body">${SVG(c.name || this._t('name'), dual, leds)}
          <div class="side"><div class="ctl" id="hbctl">${[1, 2].filter((z) => dual || z === 1).map((z) => `<button type="button" class="pw" data-z="${z}"><ha-icon icon="mdi:power"></ha-icon><span></span></button>`).join('')}</div>
            ${rows.map(([k, z]) => `<div class="stp hide" data-key="${k}${z}" data-k="${k}" data-z="${z}"><ha-icon icon="${k === 'level' ? 'mdi:fire' : 'mdi:thermometer-check'}"></ha-icon><span class="zn"></span><button type="button" class="tb m">−</button><span class="val"></span><button type="button" class="tb p">+</button><input class="tr" type="range" hidden></div>`).join('')}
            <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div>${SPARK[k] ? `<svg class="spk" style="--spk-c:${SPARK[k]}" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true"></svg>` : ''}</div>`).join('')}</div></div>
        </div></ha-card>`;
      const svgEl = root.querySelector('svg');
      // tap_action « toggle » sans entité : un appui sur la couverture bascule la zone touchée (moitié gauche / droite,
      // toute la couverture avec une seule zone). Écouteur en capture, posé avant applianceBindIllus : il passe en premier
      // et arrête les autres ; ailleurs (télécommande, cordon) ou après un appui long, l'action normale s'applique.
      let downAt = 0;
      svgEl.addEventListener('pointerdown', () => { downAt = Date.now(); }, true);
      svgEl.addEventListener('click', (ev) => {
        const z = this._zoneAt(ev);
        if (!z || (this._c.hold_action && Date.now() - downAt >= 500)) return;
        const id = this._switchId(z); if (!this._hass || !id) return; // pas d'interrupteur : l'action normale (more-info) s'applique
        ev.stopImmediatePropagation();
        window.applianceConfirm(this, this._c.tap_action, () => window.applianceToggle(this._hass, id));
      }, true);
      window.applianceBindIllus(this, svgEl, () => this._more(c.entity_status || c.entity_switch || c.entity_power || c.entity_heat_level));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more(c[ENT[el.dataset.k]] || (el.dataset.k === 'cost' ? c.entity_energy : ''))));
      root.querySelectorAll('.pw').forEach((b) => b.addEventListener('click', () => {
        const id = this._switchId(Number(b.dataset.z)); if (!this._hass || !id) return;
        const dom = id.split('.')[0];
        this._hass.callService(['switch', 'input_boolean', 'fan', 'light'].includes(dom) ? dom : 'homeassistant', 'toggle', { entity_id: id });
      }));
      this._pend = {}; this._tmr = {}; this._drag = false;
      root.querySelectorAll('.stp').forEach((el) => {
        const k = el.dataset.k, z = Number(el.dataset.z), key = k + z, tr = el.querySelector('.tr');
        el.querySelector('.tb.m').addEventListener('click', () => this._step(k, z, -1));
        el.querySelector('.tb.p').addEventListener('click', () => this._step(k, z, 1));
        el.querySelector('.val').addEventListener('click', () => this._more(c[k === 'level' ? (z === 2 ? 'entity_heat_level2' : 'entity_heat_level') : (z === 2 ? 'entity_target_temp2' : 'entity_target_temp')]));
        tr.addEventListener('input', () => { const a = this._adj(k, z); if (!a) return; this._pend[key] = Number(tr.value); this._drag = true; this._show(key, k, a, this._pend[key]); });
        tr.addEventListener('change', () => { this._drag = false; this._send(k, z, Number(tr.value)); });
      });
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card, dual = this._dual();
      const { st, pw, pw2, z1, z2, alarm } = this._compute();
      if (c.show_sparklines === true) this._loadHist();
      card.className = `${st}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}`;
      if (c.fabric_color) card.style.setProperty('--hb-fabric', /^(#[0-9a-f]{3,8}|[a-z]+|(rgb|hsl)a?\([\d\s.,%/-]+\))$/i.test(String(c.fabric_color).trim()) ? String(c.fabric_color).trim() : '#c9b9a8');
      else card.style.removeProperty('--hb-fabric');
      r.getElementById('hbtitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('hbbadge'); badge.textContent = this._l(st); badge.style.display = c.show_status === false ? 'none' : '';
      const al = r.getElementById('hbalert'); al.textContent = alarm ? this._t('alarm_alert') : ''; al.classList.toggle('on', alarm);

      // zones de l'illustration : classe h / r / o et intensité --i, LED de niveau allumées
      const leds = Math.max(1, Math.min(9, Math.round(Number(c.max_level) || 5)));
      r.querySelectorAll('[data-z]').forEach((el) => {
        if (!el.matches('.zg,.lr')) return;
        const zz = el.dataset.z === '2' ? z2 : z1; if (!zz) return;
        el.setAttribute('class', `${el.classList.contains('zg') ? 'zg' : 'lr'} ${zz.st === 'heating' ? 'h' : zz.st === 'ready' ? 'r' : 'o'}`);
        el.style.setProperty('--i', zz.frac.toFixed(2));
        if (el.classList.contains('lr')) {
          const lit = zz.st === 'off' ? 0 : Math.max(1, Math.round(zz.frac * leds));
          el.querySelectorAll('.led').forEach((d, i) => d.classList.toggle('on', i < lit));
        }
      });

      const tc = window.applianceTemp(this._hass, c);
      const energy = this._num(c.entity_energy), en2 = dual && c.entity_energy2 ? c.entity_energy2 : '', energy2 = en2 ? this._num(en2) : NaN;
      // coût = énergie en kWh × prix (capteur en Wh / MWh converti), les deux zones additionnées avec entity_energy2
      const kwh = (id, v) => { const eu = String(this._unit(id, 'kWh')).trim(); return /^wh$/i.test(eu) ? v / 1000 : eu === 'MWh' ? v * 1000 : v; };
      let cost = this._num(c.entity_cost), costU = this._unit(c.entity_cost, window.applianceCurrency(c, this._hass));
      if (isNaN(cost) && c.price_per_kwh) {
        // coût de chaque zone avec sa propre énergie (tarif variable pondéré par la consommation de cette zone), puis somme
        const part = (id, v) => { if (!id || isNaN(v)) return NaN; const p = window.appliancePrice(this._hass, c.price_per_kwh, this, id); return Number.isFinite(p) ? kwh(id, v) * p : NaN; };
        const parts = [part(c.entity_energy, energy), part(en2, energy2)].filter((x) => !isNaN(x));
        if (parts.length) { cost = parts.reduce((a, b) => a + b, 0); costU = window.applianceCurrency(c, this._hass); }
      }
      const fW = (w) => [isNaN(w) ? '--' : (w >= 1000 ? this._fmt(w / 1000, 2) : this._fmt(w, w < 10 ? 1 : 0)), isNaN(w) ? '' : (w >= 1000 ? 'kW' : 'W')];
      // deux puissances / énergies : libellé suivi du nom de la zone (labels.power2 / energy2 pour le remplacer)
      const perZone = { power: dual && !!c.entity_power2, energy: !!en2 };
      const lblOf = (k) => {
        const base = k.replace(/2$/, ''), L = c.labels || {};
        if (!(base in perZone) || !perZone[base] || (L[k] != null && L[k] !== '')) return this._l(k);
        return `${this._l(base)} · ${this._zn(k === base ? 1 : 2)}`;
      };
      const lvT = (z) => { const l = this._level(z); return l ? [l.text, l.max <= 20 ? `/ ${this._fmt(l.max, 0)}` : ''] : ['--', '']; };
      const V = {
        power: [c.entity_power, ...fW(pw)],
        power2: [dual && c.entity_power2, ...fW(pw2)],
        energy: [c.entity_energy, this._fmt(energy, 2), this._unit(c.entity_energy, 'kWh')],
        energy2: [en2, this._fmt(energy2, 2), this._unit(en2, 'kWh')],
        cost: [c.entity_cost || (c.price_per_kwh && (c.entity_energy || en2)), this._fmtCost(cost, c.entity_cost), costU],
        temp: [c.entity_temp, this._fmt(this._tempOf(1), 1), tc.unit],
        temp2: [dual && c.entity_temp2, this._fmt(this._tempOf(2), 1), tc.unit],
        target: [c.entity_target_temp, this._fmt(this._targetOf(1), 1), tc.unit],
        target2: [dual && c.entity_target_temp2, this._fmt(this._targetOf(2), 1), tc.unit],
        level: [c.entity_heat_level, ...lvT(1)],
        level2: [dual && c.entity_heat_level2, ...lvT(2)],
        timer: [c.entity_timer, this._timer(c.entity_timer), ''],
        auto_off: [c.entity_auto_off, this._timer(c.entity_auto_off), ''],
      };
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`); const [show, val, unit] = V[k];
        el.classList.toggle('hide', !show || c[opt] === false);
        el.classList.toggle('warn', k === 'level' && st === 'heating');
        el.querySelector('.lbl').textContent = lblOf(k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
        const spk = el.querySelector('.spk');
        if (spk) {
          const id = c.show_sparklines === true && show && !el.classList.contains('hide') ? c[ENT[k]] : '';
          const svg = id && !/^climate\./.test(id) ? this._spark(id) : '';
          if (spk.innerHTML !== svg) spk.innerHTML = svg;
        }
      });

      // boutons marche / arrêt (un par zone si double couverture)
      const ctl = r.getElementById('hbctl'); let any = false;
      ctl.querySelectorAll('.pw').forEach((b) => {
        const z = Number(b.dataset.z), id = this._switchId(z), zz = z === 2 ? z2 : z1, onz = !!zz && zz.st !== 'off';
        const vis = !!id && c.show_buttons !== false; b.classList.toggle('hide', !vis); any = any || vis;
        b.classList.toggle('on', onz); b.disabled = !this._ok(this._st(id));
        b.querySelector('span').textContent = dual ? `${this._zn(z)} · ${this._t(onz ? 'btn_off' : 'btn_on')}` : this._t(onz ? 'btn_off' : 'btn_on');
      });
      ctl.classList.toggle('hide', !any);

      // réglages niveau / consigne
      r.querySelectorAll('.stp').forEach((el) => {
        const k = el.dataset.k, z = Number(el.dataset.z), key = k + z, a = this._adj(k, z);
        el.classList.toggle('hide', !a); if (!a) return;
        const pend = this._pend[key] != null ? this._pend[key] : a.cur;
        el.querySelector('.zn').textContent = dual ? this._zn(z) : '';
        const m = el.querySelector('.tb.m'), p = el.querySelector('.tb.p');
        m.setAttribute('aria-label', this._t(`${k}_minus`)); p.setAttribute('aria-label', this._t(`${k}_plus`));
        m.disabled = !isFinite(pend) || pend <= a.min; p.disabled = !isFinite(pend) || pend >= a.max;
        if (isFinite(pend)) this._show(key, k, a, pend); else el.querySelector('.val').textContent = '--';
        const tr = el.querySelector('.tr'); tr.hidden = !(k === 'level' && c.show_slider === true);
        if (!tr.hidden) { tr.min = a.min; tr.max = a.max; tr.step = a.step; if (!this._drag && isFinite(pend)) tr.value = pend; }
      });
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceHeatedBlanketCard);

  /* ---- éditeur visuel ---- */
  class ApplianceHeatedBlanketCardEditor extends HTMLElement {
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
      const num = (name, min, max, step, unit) => ({ name, selector: { number: { min, max, step, mode: 'box', ...(unit ? { unit_of_measurement: unit } : {}) } } });
      this._form.hass = this._hass; this._form.data = { ...this._c };
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        { name: 'title_size', selector: { number: { min: 10, max: 28, step: 1, mode: 'box', unit_of_measurement: 'px' } } },
        { name: 'title_bold', selector: { boolean: {} } },
        { name: 'tile_size', selector: { number: { min: 8, max: 32, step: 1, mode: 'box', unit_of_measurement: 'px' } } },
        { name: 'fabric_color', selector: { text: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ent('entity_status', ['switch', 'climate', 'input_boolean', 'fan', 'binary_sensor', 'sensor']), ent('entity_switch', ['switch', 'input_boolean', 'fan', 'light', 'climate']),
        ent('entity_power', 'sensor'), ent('entity_energy', 'sensor'), ent('entity_cost', 'sensor'),
        { name: 'price_per_kwh', selector: { text: {} } },
        ent('entity_heat_level', ['number', 'input_number', 'select', 'input_select', 'sensor']),
        ent('entity_temp', ['sensor', 'climate']), ent('entity_target_temp', ['climate', 'number', 'input_number', 'sensor']),
        ent('entity_timer', ['sensor', 'number', 'input_number', 'timer']), ent('entity_auto_off', ['sensor', 'number', 'input_number', 'timer']),
        ent('entity_alarm', ['binary_sensor', 'sensor', 'input_boolean']),
        bool('dual', false),
        ent('entity_switch2', ['switch', 'input_boolean', 'fan', 'light', 'climate']), ent('entity_heat_level2', ['number', 'input_number', 'select', 'input_select', 'sensor']),
        ent('entity_temp2', ['sensor', 'climate']), ent('entity_target_temp2', ['climate', 'number', 'input_number', 'sensor']),
        ent('entity_power2', 'sensor'), ent('entity_energy2', 'sensor'),
        { type: 'grid', name: '', schema: [num('max_level', 1, 9, 1), num('ready_threshold', 0, 50, 0.5, 'W'), num('off_threshold', 0, 50, 0.1, 'W'), num('power_max', 10, 500, 5, 'W'), num('temp_step', 0.1, 5, 0.1)] },
        window.applianceTempField,
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('compact', false), bool('show_status'), bool('show_buttons'), bool('show_slider', false), bool('show_sparklines', false), ...TILES.filter(([k]) => !/2$/.test(k)).map(([, , o]) => bool(o)), bool('animations')] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => window.applianceEditorLabel(s.name, this._hass);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceHeatedBlanketCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Couverture chauffante animée : fils chauffants qui rougeoient, télécommande à LED, niveau et consigne réglables, minuterie, arrêt automatique, double zone.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/heated-blanket.md',
  });
})();
