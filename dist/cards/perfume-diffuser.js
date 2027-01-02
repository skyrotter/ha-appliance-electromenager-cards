/* Carte « Diffuseur de parfum » — custom:appliance-perfume-diffuser-card (#1059)
 * Pensée pour le Rituals Perfume Genie 3.0 (intégration officielle rituals_perfume_genie, photo détourée) mais utilisable avec tout diffuseur
 * branché sur un switch / fan / humidifier.
 * Dessin : le diffuseur, une brume parfumée qui sort du col ; plus l'intensité est forte, plus elle est dense, haute et rapide.
 * Boîtier noir ou doré (model: gold) ; illustration_position left / right : diffuseur réduit d'un côté, nom, état et boutons de l'autre (#1254).
 * Commandes : marche / arrêt, intensité (boutons 1 / 2 / 3 pour un number de quelques crans ou un select, sinon curseur).
 * Alertes : cartouche absente (plus de brume), parfum presque vide (low_level), batterie faible (battery_low).
 */
(() => {
  const TAG = 'appliance-perfume-diffuser-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Perfume diffuser","on":"On","off":"Off","unavailable":"Unavailable","turn_on":"Turn on","turn_off":"Turn off","intensity":"Intensity","perfume":"Perfume","level":"Perfume left","room":"Room size","battery":"Battery","charging":"Charging","battery_low":"Low battery","power":"Power","energy":"Energy","cartridge":"Cartridge","no_cartridge":"No cartridge","low":"Perfume almost empty","f_low":"Low perfume alert below (%)","f_model":"Housing colour","black":"Black","gold":"Gold","pos_left":"Left","pos_right":"Right","f_batt":"Low battery below (%)","f_show":"Show: {v}"},"cs":{"name":"Difuzér parfému","on":"Zapnuto","off":"Vypnuto","unavailable":"Nedostupné","turn_on":"Zapnout","turn_off":"Vypnout","intensity":"Intenzita","perfume":"Parfém","level":"Zbývá parfému","room":"Velikost místnosti","battery":"Baterie","charging":"Nabíjí se","battery_low":"Slabá baterie","power":"Výkon","energy":"Energie","cartridge":"Náplň","no_cartridge":"Chybí náplň","low":"Parfém téměř došel","f_low":"Upozornit na málo parfému pod (%)","f_model":"Barva těla","black":"Černá","gold":"Zlatá","pos_left":"Vlevo","pos_right":"Vpravo","f_batt":"Slabá baterie pod (%)","f_show":"Zobrazit: {v}"},"da":{"name":"Duftdiffuser","on":"Tændt","off":"Slukket","unavailable":"Utilgængelig","turn_on":"Tænd","turn_off":"Sluk","intensity":"Intensitet","perfume":"Duft","level":"Duft tilbage","room":"Rumstørrelse","battery":"Batteri","charging":"Oplader","battery_low":"Lavt batteri","power":"Effekt","energy":"Energi","cartridge":"Patron","no_cartridge":"Ingen patron","low":"Duft næsten tom","f_low":"Advarsel om lidt duft under (%)","f_model":"Kabinettets farve","black":"Sort","gold":"Guld","pos_left":"Til venstre","pos_right":"Til højre","f_batt":"Lavt batteri under (%)","f_show":"Vis: {v}"},"de":{"name":"Duftdiffusor","on":"Ein","off":"Aus","unavailable":"Nicht verfügbar","turn_on":"Einschalten","turn_off":"Ausschalten","intensity":"Intensität","perfume":"Duft","level":"Restduft","room":"Raumgröße","battery":"Akku","charging":"Lädt","battery_low":"Akku schwach","power":"Leistung","energy":"Energie","cartridge":"Kartusche","no_cartridge":"Keine Kartusche","low":"Duft fast leer","f_low":"Warnung bei wenig Duft unter (%)","f_model":"Gehäusefarbe","black":"Schwarz","gold":"Gold","pos_left":"Links","pos_right":"Rechts","f_batt":"Akku schwach unter (%)","f_show":"Anzeigen: {v}"},"es":{"name":"Difusor de perfume","on":"Encendida","off":"Apagada","unavailable":"No disponible","turn_on":"Encender","turn_off":"Apagar","intensity":"Intensidad","perfume":"Perfume","level":"Perfume restante","room":"Tamaño de la sala","battery":"Batería","charging":"Cargando","battery_low":"Batería baja","power":"Potencia","energy":"Energía","cartridge":"Cartucho","no_cartridge":"Sin cartucho","low":"Perfume casi agotado","f_low":"Aviso de poco perfume por debajo de (%)","f_model":"Color de la carcasa","black":"Negro","gold":"Dorado","pos_left":"Izquierda","pos_right":"Derecha","f_batt":"Batería baja por debajo de (%)","f_show":"Mostrar: {v}"},"fr":{"name":"Diffuseur de parfum","on":"Allumé","off":"Éteint","unavailable":"Indisponible","turn_on":"Allumer","turn_off":"Éteindre","intensity":"Intensité","perfume":"Parfum","level":"Parfum restant","room":"Taille de la pièce","battery":"Batterie","charging":"En charge","battery_low":"Batterie faible","power":"Puissance","energy":"Énergie","cartridge":"Cartouche","no_cartridge":"Cartouche absente","low":"Parfum presque vide","f_low":"Alerte parfum bas sous (%)","f_model":"Couleur du boîtier","black":"Noir","gold":"Doré","pos_left":"À gauche","pos_right":"À droite","f_batt":"Batterie faible sous (%)","f_show":"Afficher : {v}"},"hu":{"name":"Illatosító","on":"Be","off":"Ki","unavailable":"Nem elérhető","turn_on":"Bekapcsolás","turn_off":"Kikapcsolás","intensity":"Intenzitás","perfume":"Illat","level":"Maradék illat","room":"Helyiség mérete","battery":"Akkumulátor","charging":"Töltés","battery_low":"Alacsony akkuszint","power":"Teljesítmény","energy":"Energia","cartridge":"Patron","no_cartridge":"Nincs patron","low":"Az illat hamarosan elfogy","f_low":"Kevés illat figyelmeztetés ez alatt (%)","f_model":"Ház színe","black":"Fekete","gold":"Arany","pos_left":"Balra","pos_right":"Jobbra","f_batt":"Alacsony akkuszint alatt (%)","f_show":"Megjelenítés: {v}"},"it":{"name":"Diffusore di profumo","on":"Acceso","off":"Spento","unavailable":"Non disponibile","turn_on":"Accendi","turn_off":"Spegni","intensity":"Intensità","perfume":"Profumo","level":"Profumo rimasto","room":"Dimensione stanza","battery":"Batteria","charging":"In carica","battery_low":"Batteria scarica","power":"Potenza","energy":"Energia","cartridge":"Cartuccia","no_cartridge":"Cartuccia assente","low":"Profumo quasi finito","f_low":"Avviso profumo basso sotto (%)","f_model":"Colore della scocca","black":"Nero","gold":"Oro","pos_left":"A sinistra","pos_right":"A destra","f_batt":"Batteria scarica sotto (%)","f_show":"Mostra: {v}"},"nb":{"name":"Duftspreder","on":"På","off":"Av","unavailable":"Utilgjengelig","turn_on":"Slå på","turn_off":"Slå av","intensity":"Intensitet","perfume":"Duft","level":"Duft igjen","room":"Romstørrelse","battery":"Batteri","charging":"Lader","battery_low":"Lavt batteri","power":"Effekt","energy":"Energi","cartridge":"Patron","no_cartridge":"Ingen patron","low":"Duft nesten tom","f_low":"Varsel om lite duft under (%)","f_model":"Farge på kabinettet","black":"Svart","gold":"Gull","pos_left":"Til venstre","pos_right":"Til høyre","f_batt":"Lavt batteri under (%)","f_show":"Vis: {v}"},"nl":{"name":"Geurverspreider","on":"Aan","off":"Uit","unavailable":"Niet beschikbaar","turn_on":"Inschakelen","turn_off":"Uitschakelen","intensity":"Intensiteit","perfume":"Geur","level":"Resterende geur","room":"Kamergrootte","battery":"Accu","charging":"Opladen","battery_low":"Batterij bijna leeg","power":"Vermogen","energy":"Energie","cartridge":"Patroon","no_cartridge":"Geen patroon","low":"Geur bijna leeg","f_low":"Waarschuwing weinig geur onder (%)","f_model":"Kleur van de behuizing","black":"Zwart","gold":"Goud","pos_left":"Links","pos_right":"Rechts","f_batt":"Batterij bijna leeg onder (%)","f_show":"Tonen: {v}"},"pl":{"name":"Dyfuzor zapachu","on":"Włączona","off":"Wyłączona","unavailable":"Niedostępna","turn_on":"Włącz","turn_off":"Wyłącz","intensity":"Intensywność","perfume":"Zapach","level":"Pozostały zapach","room":"Wielkość pokoju","battery":"Bateria","charging":"Ładowanie","battery_low":"Niski poziom baterii","power":"Moc","energy":"Energia","cartridge":"Wkład","no_cartridge":"Brak wkładu","low":"Zapach prawie się skończył","f_low":"Alert o małej ilości zapachu poniżej (%)","f_model":"Kolor obudowy","black":"Czarny","gold":"Złoty","pos_left":"Po lewej","pos_right":"Po prawej","f_batt":"Niski poziom baterii poniżej (%)","f_show":"Pokaż: {v}"},"pt-BR":{"name":"Difusor de perfume","on":"Ligada","off":"Desligado","unavailable":"Indisponível","turn_on":"Ligar","turn_off":"Desligar","intensity":"Intensidade","perfume":"Perfume","level":"Perfume restante","room":"Tamanho do cômodo","battery":"Bateria","charging":"Carregando","battery_low":"Bateria fraca","power":"Potência","energy":"Energia","cartridge":"Cartucho","no_cartridge":"Sem cartucho","low":"Perfume quase no fim","f_low":"Alerta de pouco perfume abaixo de (%)","f_model":"Cor do corpo","black":"Preto","gold":"Dourado","pos_left":"À esquerda","pos_right":"À direita","f_batt":"Bateria fraca abaixo de (%)","f_show":"Mostrar: {v}"},"pt-PT":{"name":"Difusor de perfume","on":"Ligada","off":"Desligado","unavailable":"Indisponível","turn_on":"Ligar","turn_off":"Desligar","intensity":"Intensidade","perfume":"Perfume","level":"Perfume restante","room":"Tamanho da divisão","battery":"Bateria","charging":"A carregar","battery_low":"Bateria fraca","power":"Potência","energy":"Energia","cartridge":"Cartucho","no_cartridge":"Sem cartucho","low":"Perfume quase a acabar","f_low":"Alerta de pouco perfume abaixo de (%)","f_model":"Cor da caixa","black":"Preto","gold":"Dourado","pos_left":"À esquerda","pos_right":"À direita","f_batt":"Bateria fraca abaixo de (%)","f_show":"Mostrar: {v}"},"ro":{"name":"Difuzor de parfum","on":"Pornit","off":"Oprit","unavailable":"Indisponibil","turn_on":"Pornește","turn_off":"Oprește","intensity":"Intensitate","perfume":"Parfum","level":"Parfum rămas","room":"Mărimea camerei","battery":"Baterie","charging":"Se încarcă","battery_low":"Baterie descărcată","power":"Putere","energy":"Energie","cartridge":"Cartuș","no_cartridge":"Cartuș lipsă","low":"Parfum aproape gol","f_low":"Alertă parfum scăzut sub (%)","f_model":"Culoarea carcasei","black":"Negru","gold":"Auriu","pos_left":"Stânga","pos_right":"Dreapta","f_batt":"Baterie descărcată sub (%)","f_show":"Afișează: {v}"},"ru":{"name":"Ароматический диффузор","on":"Включена","off":"Выключена","unavailable":"Недоступно","turn_on":"Включить","turn_off":"Выключить","intensity":"Интенсивность","perfume":"Аромат","level":"Остаток аромата","room":"Размер комнаты","battery":"Батарея","charging":"Зарядка","battery_low":"Низкий заряд","power":"Мощность","energy":"Энергия","cartridge":"Картридж","no_cartridge":"Нет картриджа","low":"Аромат почти закончился","f_low":"Предупреждать, если аромата меньше (%)","f_model":"Цвет корпуса","black":"Чёрный","gold":"Золотой","pos_left":"Слева","pos_right":"Справа","f_batt":"Низкий заряд ниже (%)","f_show":"Показывать: {v}"},"sr":{"name":"Дифузор парфема","on":"Укључено","off":"Искључено","unavailable":"Недоступно","turn_on":"Укључи","turn_off":"Искључи","intensity":"Интензитет","perfume":"Парфем","level":"Преостало парфема","room":"Величина просторије","battery":"Батерија","charging":"Пуњење","battery_low":"Слаба батерија","power":"Снага","energy":"Енергија","cartridge":"Кертриџ","no_cartridge":"Нема кертриџа","low":"Парфем је скоро потрошен","f_low":"Упозорење на мало парфема испод (%)","f_model":"Боја кућишта","black":"Црна","gold":"Златна","pos_left":"Лево","pos_right":"Десно","f_batt":"Слаба батерија испод (%)","f_show":"Прикажи: {v}"},"sr-Latn":{"name":"Difuzor parfema","on":"Uključeno","off":"Isključeno","unavailable":"Nedostupno","turn_on":"Uključi","turn_off":"Isključi","intensity":"Intenzitet","perfume":"Parfem","level":"Preostalo parfema","room":"Veličina prostorije","battery":"Baterija","charging":"Punjenje","battery_low":"Slaba baterija","power":"Snaga","energy":"Energija","cartridge":"Kertridž","no_cartridge":"Nema kertridža","low":"Parfem je skoro potrošen","f_low":"Upozorenje na malo parfema ispod (%)","f_model":"Boja kućišta","black":"Crna","gold":"Zlatna","pos_left":"Levo","pos_right":"Desno","f_batt":"Slaba baterija ispod (%)","f_show":"Prikaži: {v}"},"sv":{"name":"Doftspridare","on":"På","off":"Av","unavailable":"Otillgänglig","turn_on":"Slå på","turn_off":"Slå av","intensity":"Intensitet","perfume":"Doft","level":"Doft kvar","room":"Rumsstorlek","battery":"Batteri","charging":"Laddar","battery_low":"Lågt batteri","power":"Effekt","energy":"Energi","cartridge":"Patron","no_cartridge":"Ingen patron","low":"Doften nästan slut","f_low":"Varning för lite doft under (%)","f_model":"Höljets färg","black":"Svart","gold":"Guld","pos_left":"Till vänster","pos_right":"Till höger","f_batt":"Lågt batteri under (%)","f_show":"Visa: {v}"},"tr":{"name":"Koku difüzörü","on":"Açık","off":"Kapalı","unavailable":"Kullanılamıyor","turn_on":"Aç","turn_off":"Kapat","intensity":"Yoğunluk","perfume":"Koku","level":"Kalan koku","room":"Oda boyutu","battery":"Pil","charging":"Şarj oluyor","battery_low":"Düşük pil","power":"Güç","energy":"Enerji","cartridge":"Kartuş","no_cartridge":"Kartuş yok","low":"Koku bitmek üzere","f_low":"Düşük koku uyarısı altında (%)","f_model":"Gövde rengi","black":"Siyah","gold":"Altın","pos_left":"Solda","pos_right":"Sağda","f_batt":"Düşük pil eşiği (%)","f_show":"Göster: {v}"},"uk":{"name":"Дифузор аромату","on":"Увімк.","off":"Вимк.","unavailable":"Недоступно","turn_on":"Увімкнути","turn_off":"Вимкнути","intensity":"Інтенсивність","perfume":"Аромат","level":"Залишок аромату","room":"Розмір кімнати","battery":"Батарея","charging":"Заряджається","battery_low":"Низький заряд","power":"Потужність","energy":"Енергія","cartridge":"Картридж","no_cartridge":"Немає картриджа","low":"Аромат майже закінчився","f_low":"Попереджати, якщо аромату менше (%)","f_model":"Колір корпусу","black":"Чорний","gold":"Золотий","pos_left":"Ліворуч","pos_right":"Праворуч","f_batt":"Низький заряд нижче (%)","f_show":"Показувати: {v}"}};
  const ON_RE = /^(on|true|1|open)$/i;
  const BAD_RE = /^(unavailable|unknown|none|)$/i;
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const IMG = {"img":window.__acImg("perfume-diffuser",0),"gold":window.__acImg("perfume-diffuser",1)};

  const CSS = `
:host{display:block;height:100%} ha-card{display:block;height:100%;box-sizing:border-box;padding:10px 12px 12px;overflow:hidden;--pd-c:217,178,124;--pd-i:.6;--pd-t:5.4s;--pd-warn:var(--appliance-warning-color,#ffa31a)}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:var(--ac-title-size,14px);line-height:1.3;font-weight:var(--ac-title-weight,500);color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.on .badge{background:rgba(var(--pd-c),.3);color:var(--primary-text-color)}
.alert{display:none;margin-top:4px;font-size:11px;font-weight:600;text-align:center;color:var(--pd-warn)}.alert.on{display:block}
svg{display:block;width:100%;max-width:calc(290px * var(--illus-scale,1));height:var(--appliance-illustration-height,auto);margin:2px auto 0;overflow:visible;cursor:pointer}
.ctl{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;margin-top:6px}
.ctl button{display:flex;align-items:center;justify-content:center;gap:3px;border:0;border-radius:18px;height:34px;min-width:34px;padding:0 10px;cursor:pointer;background:var(--secondary-background-color,rgba(127,127,127,.18));color:var(--primary-text-color);font:600 13px var(--paper-font-body1_-_font-family,Roboto,sans-serif);--mdc-icon-size:18px}
.ctl button.on{background:rgb(var(--pd-c));color:var(--pd-ink,#1b1b1b);box-shadow:0 0 10px rgba(var(--pd-c),.45)}
.ctl button:disabled{opacity:.4;cursor:default}
.seg{display:flex;gap:4px;--mdc-icon-size:15px}.seg button{min-width:40px}
.ctl input{flex:1 1 60px;min-width:50px;max-width:170px;accent-color:rgb(var(--pd-c));cursor:pointer}
.ctl.hide,.ctl .hide{display:none}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(76px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:var(--ac-tile-label-size,10px);line-height:1.4;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:var(--ac-tile-value-size,14px);line-height:1.3;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}
.tile{position:relative}.tile .bar{position:absolute;left:0;bottom:0;height:3px;width:var(--w,0%);background:rgb(var(--pd-c));transition:width .8s}
.tile[data-k="perfume"] .v{white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;font-size:var(--ac-tile-value-size,13px);line-height:1.2;overflow-wrap:anywhere}
.tile.bad .v{color:var(--pd-warn)}.tile.bad .bar{background:var(--pd-warn)}
/* tuiles à droite ou à gauche : les commandes se rangent avec elles, à côté du diffuseur */
:host([tiles-pos="right"]) ha-card.ac-tp>.ac-ill,:host([tiles-pos="left"]) ha-card.ac-tp>.ac-ill{grid-row:2/4}
:host([tiles-pos="right"]) ha-card.ac-tp>.ctl{grid-column:2;grid-row:2}:host([tiles-pos="left"]) ha-card.ac-tp>.ctl{grid-column:1;grid-row:2}
:host([tiles-pos="right"]) ha-card.ac-tp>.ac-tl,:host([tiles-pos="left"]) ha-card.ac-tp>.ac-tl{grid-row:3;margin-top:6px;grid-template-columns:repeat(auto-fit,minmax(62px,1fr))}
:host([tiles-pos="right"]) .seg,:host([tiles-pos="left"]) .seg{flex:1 1 100%;min-width:0;justify-content:center}
:host([tiles-pos="right"]) .seg button,:host([tiles-pos="left"]) .seg button{flex:1 1 0;min-width:0;max-width:48px;padding:0 4px}
/* ---- illustration_position left / right : diffuseur d'un côté, nom, état et commandes de l'autre ; tuiles dessous, en pleine largeur (#1254) ---- */
ha-card.side{--side-w:min(42%,120px * var(--illus-scale,1));display:grid;grid-template-columns:var(--side-w) minmax(0,1fr);column-gap:10px;grid-template-rows:1fr auto 1fr;align-content:start}.side .glow{rx:82px}
:host([illus-pos="right"]) ha-card.side{grid-template-columns:minmax(0,1fr) var(--side-w)}
.side>*{grid-column:1/-1;min-width:0}
.side>svg{grid-column:1;grid-row:1/span 3;align-self:center;max-width:none;height:auto;margin:0}
.side>.head{grid-column:2;grid-row:1;align-self:end;flex-direction:column;flex-wrap:nowrap;align-items:flex-start;justify-content:center}
.side>.alert{grid-column:2;grid-row:2;text-align:left}
.side>.ctl{grid-column:2;grid-row:3;align-self:start;justify-content:flex-start;gap:6px}
:host([illus-pos="right"]) .side>svg{grid-column:2}:host([illus-pos="right"]) .side>.head,:host([illus-pos="right"]) .side>.alert,:host([illus-pos="right"]) .side>.ctl{grid-column:1}
.side .title{flex:none;min-width:0;max-width:100%}
.side .seg{flex:1 1 104px;min-width:0}.side .seg button{flex:1 1 0;min-width:0;max-width:56px;padding:0 4px}
/* ---- illustration ---- */
.mist{opacity:0;transition:opacity 1.6s ease}
.on.flow .mist{opacity:calc(.35 + var(--pd-i) * .65)}
.puff{fill:rgb(var(--pd-c));opacity:0;filter:blur(5px);transform-box:fill-box;transform-origin:center}
.on.flow .puff{animation:pdrise var(--pd-t) linear infinite}
@keyframes pdrise{0%{opacity:0;transform:translate(0,4px) scale(.22)}14%{opacity:.5}60%{opacity:.26}100%{opacity:0;transform:translate(var(--dx),calc(-34px - var(--pd-i) * 32px)) scale(1.7)}}
.wisp{fill:none;stroke:rgb(var(--pd-c));stroke-width:2.4;stroke-linecap:round;stroke-dasharray:16 60;opacity:.75;filter:blur(1.1px)}
.on.flow .wisp{animation:pdwisp calc(var(--pd-t) * .8) linear infinite}
@keyframes pdwisp{from{stroke-dashoffset:76}to{stroke-dashoffset:0}}
.dot{fill:rgb(var(--pd-c));opacity:0}
.on.flow .dot{animation:pddot 4.6s ease-out infinite}
@keyframes pddot{0%{opacity:0;transform:translate(0,0)}25%{opacity:.9}100%{opacity:0;transform:translate(var(--dx),-52px)}}
.l2,.l3{display:none}.i2 .l2,.i3 .l2,.i3 .l3{display:inline}
.led{fill:#fff;opacity:0;transition:opacity .4s}.on .led{opacity:.95;animation:pdled 3.4s ease-in-out infinite}
.nocart .led,.warn .led{fill:#ff8a00;opacity:1;animation:pdled 1s steps(2) infinite}
@keyframes pdled{50%{opacity:.35}}
.glow{opacity:0;transition:opacity 1s}.on .glow{opacity:.7}
.off .photo{filter:brightness(.88)}.photo{transition:filter .6s}
.unavailable svg{filter:grayscale(.85) opacity(.6)}
.empty{display:none}.nocart .empty{display:inline}
.noanim *{animation:none!important}
ha-card.compact{display:flex;flex-direction:column;padding:6px}
.compact .head{flex:none}.compact .title{font-size:var(--ac-title-size,12px);line-height:16px}.compact .badge{font-size:10px;padding:0 6px}
.compact svg{flex:1 1 0;min-height:40px;width:calc(100% * min(1,var(--illus-scale,1)));max-width:none;height:auto;margin-top:3px}
.compact .ctl{margin-top:4px}.compact .ctl button{height:24px;font-size:10px;--mdc-icon-size:14px}
.compact .tiles{margin-top:4px;gap:4px}.compact .tile{padding:2px 5px;border-radius:8px}.compact .tile .v{font-size:var(--ac-tile-value-size,12px);line-height:1.25}
.compact .seg button{min-width:30px;padding:0 6px}
`;

  // Dessin : repères 300 × 210, col du diffuseur en (150, 70). Bouffées : [dérive, rayon, retard] ; un tiers par niveau d'intensité
  const PUFFS = [[-21,10,0.0],[22,9,0.6],[-28,12,1.2],[-12,13,1.9],[17,14,2.5],[-22,14,3.1],[24,13,3.7],[-12,15,4.3],[-15,9,5.0],[18,13,5.6],[24,15,6.2],[24,12,6.8]];
  const WISPS = ['M150 70 C140 56 160 46 150 32 S142 14 152 2', 'M150 70 C162 54 144 44 158 30 S170 14 162 4', 'M150 70 C138 58 150 42 138 32 S128 16 136 4'];
  const lvl = (i) => (i % 3 ? ` l${i % 3 + 1}` : '');
  const SVG = (label, gold) => `<svg viewBox="0 0 300 210" role="img" aria-label="${label}">
 <defs><radialGradient id="pd-glow"><stop offset="0" style="stop-color:rgb(var(--pd-c))" stop-opacity=".45"/><stop offset="1" style="stop-color:rgb(var(--pd-c))" stop-opacity="0"/></radialGradient>
 <radialGradient id="pd-sh"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
 <ellipse class="glow" cx="150" cy="120" rx="135" ry="92" fill="url(#pd-glow)"/>
 <ellipse cx="150" cy="205" rx="78" ry="6" fill="url(#pd-sh)"/>
 <g class="mist">${PUFFS.map(([x, r, d], i) => `<circle class="puff${lvl(i)}" cx="150" cy="66" r="${r}" style="--dx:${x}px;animation-delay:-${d}s"/>`).join('')}
 ${WISPS.map((d, i) => `<path class="wisp${lvl(i)}" d="${d}" style="animation-delay:-${i * 1.3}s"/>`).join('')}
 ${[-34, 28, -16, 40, 12, -44].map((x, i) => `<circle class="dot${lvl(i)}" cx="150" cy="62" r="1.3" style="--dx:${x}px;animation-delay:-${(i * 0.8).toFixed(1)}s"/>`).join('')}</g>
 <image class="photo" href="${gold ? IMG.gold : IMG.img}" x="91" y="68" width="118" height="137"/>
 <circle class="led" cx="150" cy="${gold ? 182 : 181.1}" r="1.5"/>
 <g class="empty"><circle cx="196" cy="100" r="11" fill="#ff8a00"/><path d="M196 94v7" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><circle cx="196" cy="105.4" r="1.6" fill="#fff"/></g>
</svg>`;

  const TILES = [['perfume', 'mdi:flower-outline', 'show_perfume'], ['level', 'mdi:bottle-tonic-outline', 'show_level'], ['room', 'mdi:floor-plan', 'show_room'],
    ['battery', 'mdi:battery', 'show_battery'], ['power', 'mdi:flash', 'show_power'], ['energy', 'mdi:lightning-bolt-circle', 'show_energy']];

  class AppliancePerfumeDiffuserCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'battery power energy', entity: 'rituals_perfume_genie.switch!led+own;fan+one;humidifier', entity_intensity: 'number:perfume_amount', entity_perfume: 'sensor:perfume',
        entity_level: 'sensor:fill', entity_cartridge: 'binary_sensor:cartridge', entity_room_size: 'select:room_size_square_meter', entity_charging: 'binary_sensor@battery_charging',
      };
    }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {}), reg = (hass && hass.entities) || {};
      const mine = ids.filter((i) => reg[i] && reg[i].platform === 'rituals_perfume_genie');
      const main = mine.find((i) => i.startsWith('switch.') && reg[i].translation_key !== 'standby_led');
      if (!main) return { entity: ids.find((i) => /^(switch|fan|humidifier)\./.test(i) && /(diffus|parfum|perfume|fragrance|aroma|rituals|genie)/i.test(i) && !/led/i.test(i)) || '' };
      const dev = mine.filter((i) => reg[i].device_id === reg[main].device_id), k = (dom, key) => dev.find((i) => i.startsWith(`${dom}.`) && reg[i].translation_key === key) || '';
      const cls = (dom, c) => dev.find((i) => i.startsWith(`${dom}.`) && (hass.states[i].attributes || {}).device_class === c) || '';
      const o = { entity: main, entity_intensity: k('number', 'perfume_amount'), entity_perfume: k('sensor', 'perfume'), entity_level: k('sensor', 'fill'), entity_cartridge: k('binary_sensor', 'cartridge'),
        entity_room_size: k('select', 'room_size_square_meter'), entity_battery: cls('sensor', 'battery'), entity_charging: cls('binary_sensor', 'battery_charging') };
      return Object.fromEntries(Object.entries(o).filter(([, v]) => v));
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { show_status: true, show_controls: true, low_level: 15, battery_low: 15, ...c };
      this._built = false; this._pend = null;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch && !this._dragging) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _st(id) { return id && this._hass.states[id]; }
    _num(id) { const s = this._st(id); if (!s) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _unit(id, d) { const s = this._st(id); return (s && s.attributes && s.attributes.unit_of_measurement) || d; }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    _dom(id) { return String(id || '').split('.')[0]; }
    // couleur imposée : #rrggbb, rgb(…) ou nom CSS, résolue par le navigateur (null si absente ou invalide)
    _css(v) {
      if (!v) return null;
      const el = document.createElement('canvas').getContext('2d'); el.fillStyle = '#d9b27c'; el.fillStyle = String(v);
      const m = /^#([0-9a-f]{6})$/i.exec(el.fillStyle); return m ? [0, 2, 4].map((i) => parseInt(m[1].substr(i, 2), 16)) : null;
    }

    // intensité : { opts: crans à afficher, cur, rel: 0-1, min, max, step } ; null si l'entité manque
    _intensity() {
      const id = this._c.entity_intensity, s = this._st(id); if (!s) return null;
      const a = s.attributes || {}, p = this._pend && this._pend.t > Date.now() - 5000 ? this._pend.v : null;
      if (Array.isArray(a.options)) {
        const opts = a.options.map(String), cur = p ?? String(s.state), i = opts.indexOf(cur);
        return { opts: opts.length <= 6 ? opts : [], list: opts, cur, rel: i < 0 ? NaN : (i + 1) / opts.length };
      }
      const pct = this._dom(id) === 'fan', min = Number(a.min ?? (pct ? 0 : 1)), max = Number(a.max ?? (pct ? 100 : 3)), step = Number(a.step ?? a.percentage_step) > 0 ? Number(a.step ?? a.percentage_step) : 1;
      const v = p != null ? Number(p) : pct ? Number(a.percentage) : parseFloat(s.state), n = Math.round((max - min) / step) + 1;
      return { opts: !pct && n >= 2 && n <= 6 ? Array.from({ length: n }, (_, i) => String(+(min + i * step).toFixed(3))) : [], cur: isFinite(v) ? String(v) : '', rel: isFinite(v) && max > min ? (n <= 6 && !pct ? (Math.round((v - min) / step) + 1) / n : (v - min) / (max - min)) : NaN, min, max, step };
    }
    _setIntensity(v) {
      const id = this._c.entity_intensity, d = this._dom(id);
      this._pend = { v: String(v), t: Date.now() };
      if (d === 'select' || d === 'input_select') this._hass.callService(d, 'select_option', { entity_id: id, option: String(v) });
      else if (d === 'fan') this._hass.callService('fan', 'set_percentage', { entity_id: id, percentage: Number(v) });
      else this._hass.callService(d === 'input_number' ? d : 'number', 'set_value', { entity_id: id, value: Number(v) });
      this._render();
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' }), c = this._c;
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="pdtitle"></div><div class="badge" id="pdbadge"></div></div>
        ${SVG(esc(c.name || this._t('name')), c.model === 'gold')}
        <div class="alert" id="pdalert"></div>
        <div class="ctl" id="pdctl"><button id="pdpw" type="button"><ha-icon icon="mdi:power"></ha-icon></button><div class="seg hide" id="pdseg" role="group" aria-label="${esc(this._l('intensity'))}"></div><input id="pdrng" class="hide" type="range" aria-label="${esc(this._l('intensity'))}"></div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div>${k === 'level' ? '<i class="bar"></i>' : ''}</div>`).join('')}</div>
      </ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(c.entity));
      root.getElementById('pdpw').addEventListener('click', () => { const d = this._dom(c.entity); this._hass.callService(['switch', 'fan', 'humidifier', 'light', 'input_boolean'].includes(d) ? d : 'homeassistant', 'toggle', { entity_id: c.entity }); });
      root.getElementById('pdseg').addEventListener('click', (e) => { const b = e.target.closest('button[data-v]'); if (b && !b.disabled) this._setIntensity(b.dataset.v); });
      const rg = root.getElementById('pdrng');
      rg.addEventListener('input', () => { this._dragging = true; });
      rg.addEventListener('change', () => { this._dragging = false; this._setIntensity(rg.value); });
      const tgt = { perfume: c.entity_perfume, level: c.entity_level, room: c.entity_room_size, battery: c.entity_battery, power: c.entity_power, energy: c.entity_energy };
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more(tgt[el.dataset.k])));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card, s = this._st(c.entity), raw = s ? String(s.state) : '';
      const st = !s || BAD_RE.test(raw) ? 'unavailable' : ON_RE.test(raw) || (['fan', 'humidifier'].includes(this._dom(c.entity)) && raw !== 'off') ? 'on' : 'off';
      const cart = this._st(c.entity_cartridge), nocart = !!cart && String(cart.state) === 'off';
      const level = this._num(c.entity_level), low = !nocart && isFinite(level) && level <= Number(c.low_level);
      const batt = this._num(c.entity_battery), charging = ON_RE.test(String((this._st(c.entity_charging) || {}).state)), blow = isFinite(batt) && !charging && batt <= Number(c.battery_low);
      if (this._pend && this._pend.t <= Date.now() - 5000) this._pend = null;
      const it = this._intensity();
      if (this._pend && this._st(c.entity_intensity) && String(Number(this._st(c.entity_intensity).state)) === this._pend.v) this._pend = null;
      const rel = it && isFinite(it.rel) ? Math.max(0, Math.min(1, it.rel)) : 0.67, n = rel <= 0.34 ? 1 : rel <= 0.67 ? 2 : 3;
      card.className = `${st} i${n}${st === 'on' && !nocart ? ' flow' : ''}${nocart ? ' nocart' : ''}${low || blow ? ' warn' : ''}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}${card.classList.contains('ac-tp') ? ' ac-tp' : ''}`;
      // attribut illus-pos posé par applianceSize (tiles_position l'emporte) ; compact garde sa disposition ; dessin recadré sur le diffuseur
      const side = this.hasAttribute('illus-pos') && c.compact !== true;
      card.classList.toggle('side', side); r.querySelector('svg').setAttribute('viewBox', side ? '80 0 140 210' : '0 0 300 210');
      const col = this._css(c.color) || [217, 178, 124];
      card.style.setProperty('--pd-c', col.join(',')); card.style.setProperty('--pd-ink', col[0] * 0.3 + col[1] * 0.59 + col[2] * 0.11 > 120 ? '#1b1b1b' : '#fff');
      card.style.setProperty('--pd-i', rel.toFixed(2)); card.style.setProperty('--pd-t', `${(7.4 - rel * 3).toFixed(1)}s`);
      r.getElementById('pdtitle').textContent = c.name || (s && s.attributes && s.attributes.friendly_name) || this._t('name');
      const badge = r.getElementById('pdbadge'); badge.textContent = this._t(st); badge.style.display = c.show_status === false ? 'none' : '';
      const al = [nocart && this._t('no_cartridge'), low && this._t('low'), blow && this._t('battery_low')].filter(Boolean), ab = r.getElementById('pdalert');
      ab.textContent = al.join(' · '); ab.classList.toggle('on', al.length > 0 && st !== 'unavailable');

      // commandes
      const pw = r.getElementById('pdpw'), no = st === 'unavailable', seg = r.getElementById('pdseg'), rg = r.getElementById('pdrng');
            pw.classList.toggle('hide', c.show_power_buttons === false || /^(sensor|binary_sensor)$/.test(this._dom(c.entity)));
      pw.classList.toggle('on', st === 'on'); pw.setAttribute('aria-pressed', String(st === 'on')); pw.disabled = no; pw.title = this._t(st === 'on' ? 'turn_off' : 'turn_on'); pw.setAttribute('aria-label', pw.title);
      seg.classList.toggle('hide', !it || !it.opts.length);
      if (it && it.opts.length) {
        const sig = JSON.stringify(it.opts);
        if (seg.dataset.sig !== sig) { seg.dataset.sig = sig; seg.innerHTML = it.opts.map((o) => `<button type="button" data-v="${esc(o)}"><ha-icon icon="mdi:spray"></ha-icon>${esc(o)}</button>`).join(''); }
        [...seg.children].forEach((b) => { const on = b.dataset.v === it.cur; b.classList.toggle('on', on && st === 'on'); b.setAttribute('aria-pressed', String(on)); b.disabled = no; b.title = `${this._l('intensity')} ${b.dataset.v}`; });
      }
      const slide = !!it && !it.opts.length && isFinite(it.min); rg.classList.toggle('hide', !slide);
      if (slide) { rg.min = it.min; rg.max = it.max; rg.step = it.step; if (!this._dragging) rg.value = it.cur; rg.disabled = no; }
      r.getElementById('pdctl').classList.toggle('hide', c.show_controls === false || !s || [pw, seg, rg].every((e) => e.classList.contains('hide')));

      // tuiles
      const txt = (id) => { const x = this._st(id); return x && !BAD_RE.test(String(x.state)) ? String(x.state) : '--'; }, V = {
        perfume: [c.entity_perfume, nocart ? '--' : txt(c.entity_perfume), ''],
        level: [c.entity_level, this._fmt(level, 0), isFinite(level) ? '%' : '', low],
        room: [c.entity_room_size, txt(c.entity_room_size), txt(c.entity_room_size) === '--' ? '' : this._unit(c.entity_room_size, 'm²')],
        battery: [c.entity_battery, `${charging ? '⚡ ' : ''}${this._fmt(batt, 0)}`, '%', blow],
        power: [c.entity_power, this._fmt(this._num(c.entity_power), 1), this._unit(c.entity_power, 'W')],
        energy: [c.entity_energy, this._fmt(this._num(c.entity_energy), 2), this._unit(c.entity_energy, 'kWh')],
      };
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`), [show, val, unit, bad] = V[k], v = el.querySelector('.v');
        el.classList.toggle('hide', !show || c[opt] === false); el.classList.toggle('bad', !!bad);
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        v.replaceChildren(String(val ?? ''), small); v.title = k === 'perfume' ? String(val) : '';
        if (k === 'level') el.style.setProperty('--w', `${isFinite(level) ? Math.max(0, Math.min(100, level)) : 0}%`);
      });
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, AppliancePerfumeDiffuserCard);

  /* ---- éditeur visuel ---- */
  class AppliancePerfumeDiffuserCardEditor extends HTMLElement {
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
      const num = (name, min, max, unit) => ({ name, selector: { number: { min, max, step: 1, mode: 'box', unit_of_measurement: unit } } });
      this._form.hass = this._hass; this._form.data = { ...this._c };
      // libellés : ceux de la carte quand le nom d'option a un autre sens dans l'éditeur commun
      const L = T[window.applianceLang(T, this._c, this._hass)] || T.en, t = (k) => L[k] ?? T.en[k];
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'model', selector: { select: { mode: 'dropdown', options: ['black', 'gold'].map((value) => ({ value, label: t(value) })) } } },
        { name: 'illustration_position', selector: { select: { mode: 'dropdown', options: [{ value: 'center', label: window.applianceEditorLabel('illus_pos_center', this._hass) },
          { value: 'left', label: t('pos_left') }, { value: 'right', label: t('pos_right') }] } } },
        num('title_size', 10, 28, 'px'), { name: 'title_bold', selector: { boolean: {} } }, num('tile_size', 8, 32, 'px'),
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ent('entity', ['switch', 'fan', 'humidifier', 'light', 'input_boolean', 'binary_sensor']), ent('entity_intensity', ['number', 'input_number', 'select', 'input_select', 'fan']), ent('entity_perfume', ['sensor', 'input_text', 'select']),
        ent('entity_level', ['sensor', 'input_number']), num('low_level', 0, 100, '%'), ent('entity_cartridge', 'binary_sensor'), ent('entity_room_size', ['select', 'input_select', 'number', 'sensor']),
        ent('entity_battery', 'sensor'), num('battery_low', 0, 100, '%'), ent('entity_charging', 'binary_sensor'), ent('entity_power', 'sensor'), ent('entity_energy', 'sensor'),
        { name: 'color', selector: { text: {} } },
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('compact', false), bool('show_status'), bool('show_controls'), bool('show_power_buttons'), ...TILES.map(([, , o]) => bool(o)), bool('animations')] },
      ];
      const OWN = { model: 'f_model', entity_intensity: 'intensity', entity_perfume: 'perfume', entity_level: 'level', low_level: 'f_low', entity_cartridge: 'cartridge', entity_room_size: 'room', entity_battery: 'battery', battery_low: 'f_batt', entity_charging: 'charging' };
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => { const x = TILES.find(([, , o]) => o === s.name); return x ? t('f_show').replace('{v}', t(x[0])) : OWN[s.name] ? t(OWN[s.name]) : window.applianceEditorLabel(s.name, this._hass); };
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', AppliancePerfumeDiffuserCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Diffuseur de parfum animé (Rituals Perfume Genie et autres) : brume selon l’intensité, parfum, niveau restant, cartouche.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/perfume-diffuser.md',
  });
})();
