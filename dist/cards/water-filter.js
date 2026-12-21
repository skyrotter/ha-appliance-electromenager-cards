/* Carte « Filtre à eau sous évier » — custom:appliance-water-filter-card
 * Filtre à eau potable à 1, 2 ou 3 cartouches (option stages) avec son robinet : cartouches blanches sous un support à fenêtres témoins
 * (verte / orange / rouge selon l'usure), étiquettes bleues avec la durée de vie restante, robinet chromé. Quand l'eau coule
 * (débit > 0), des gouttes tombent du robinet et un reflet balaie les cartouches ; sans débit, plus aucune animation.
 * Entités : compteur du filtre (litres déjà filtrés ou restants, filter_mode), capacité de la cartouche (filter_capacity),
 * date de remplacement, débit, consommation (jour, mois, année, total), script / bouton de remise à zéro (confirmation).
 */
(() => {
  const TAG = 'appliance-water-filter-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Water filter","ok":"Filter OK","soon":"Replace soon","replace":"Replace filter","unavailable":"Unavailable","flow":"Flow","left":"Filter life","date":"Replacement","today":"Today","month":"This month","year":"This year","total":"Total","d":"d","overdue":"Overdue","replaced":"Filter replaced","confirm":"Tap again to confirm","alert_soon":"The filter will need replacing soon","alert_replace":"Replace the filter now","filter_mode_used":"The sensor counts litres already filtered","filter_mode_remaining":"The sensor counts litres remaining","f_stages":"Number of cartridges","f_entity_filter":"Filter counter (L or %)","f_entity_filter_2":"Cartridge 2 counter (optional)","f_entity_filter_3":"Cartridge 3 counter (optional)","f_filter_mode":"Filter counter meaning","f_filter_capacity":"Cartridge capacity (L)","f_filter_capacity_2":"Cartridge 2 capacity (L, optional)","f_filter_capacity_3":"Cartridge 3 capacity (L, optional)","f_entity_date":"Replacement date","f_entity_reset":"Reset script / button (filter replaced)","f_entity_flow":"Flow (L/min)","f_entity_today":"Water today","f_entity_month":"Water this month","f_entity_year":"Water this year","f_entity_total":"Total water","f_soon_pct":"Replace soon below (%)","f_replace_pct":"Replace now below (%)","f_warn_days":"Warn before the date (days)","f_show_flow":"Flow tile","f_show_left":"Filter life tile","f_show_date":"Replacement date tile","f_show_today":"Today tile","f_show_month":"Month tile","f_show_year":"Year tile","f_show_total":"Total tile","f_show_buttons":"Show the reset button","date_last":"Filter age","date_mode_last":"The date is the last replacement","date_mode_next":"The date is the next replacement","f_date_mode":"Meaning of the date","f_replace_after_days":"Replace after (days, optional)"},"es":{"name":"Filtro de agua","ok":"Filtro OK","soon":"Cambiar pronto","replace":"Cambiar el filtro","unavailable":"No disponible","flow":"Caudal","left":"Vida del filtro","date":"Cambio","today":"Hoy","month":"Este mes","year":"Este año","total":"Total","d":"d","overdue":"Vencido","replaced":"Filtro cambiado","confirm":"Pulsa de nuevo para confirmar","alert_soon":"Pronto habrá que cambiar el filtro","alert_replace":"Cambia el filtro ahora","filter_mode_used":"El sensor cuenta los litros ya filtrados","filter_mode_remaining":"El sensor cuenta los litros restantes","f_stages":"Número de cartuchos","f_entity_filter":"Contador del filtro (L o %)","f_entity_filter_2":"Contador del cartucho 2 (opcional)","f_entity_filter_3":"Contador del cartucho 3 (opcional)","f_filter_mode":"Significado del contador del filtro","f_filter_capacity":"Capacidad del cartucho (L)","f_filter_capacity_2":"Capacidad del cartucho 2 (L, opcional)","f_filter_capacity_3":"Capacidad del cartucho 3 (L, opcional)","f_entity_date":"Fecha de cambio","f_entity_reset":"Script / botón de reinicio (filtro cambiado)","f_entity_flow":"Caudal (L/min)","f_entity_today":"Agua de hoy","f_entity_month":"Agua de este mes","f_entity_year":"Agua de este año","f_entity_total":"Agua total","f_soon_pct":"Cambiar pronto por debajo de (%)","f_replace_pct":"Cambiar ya por debajo de (%)","f_warn_days":"Avisar antes de la fecha (días)","f_show_flow":"Mostrar el caudal","f_show_left":"Mostrar la vida del filtro","f_show_date":"Mostrar la fecha de cambio","f_show_today":"Mostrar hoy","f_show_month":"Mostrar el mes","f_show_year":"Mostrar el año","f_show_total":"Mostrar el total","f_show_buttons":"Mostrar el botón de reinicio","date_last":"Antigüedad del filtro","date_mode_last":"La fecha es el último cambio","date_mode_next":"La fecha es el próximo cambio","f_date_mode":"Significado de la fecha","f_replace_after_days":"Cambiar tras (días, opcional)"},"fr":{"name":"Filtre à eau","ok":"Filtre OK","soon":"À remplacer bientôt","replace":"Filtre à remplacer","unavailable":"Indisponible","flow":"Débit","left":"Durée de vie","date":"Remplacement","today":"Aujourd'hui","month":"Ce mois","year":"Cette année","total":"Total","d":"j","overdue":"Dépassé","replaced":"Filtre remplacé","confirm":"Touchez encore pour confirmer","alert_soon":"Le filtre sera bientôt à remplacer","alert_replace":"Remplacez le filtre maintenant","filter_mode_used":"Le capteur compte les litres déjà filtrés","filter_mode_remaining":"Le capteur compte les litres restants","f_stages":"Nombre de cartouches","f_entity_filter":"Compteur du filtre (L ou %)","f_entity_filter_2":"Compteur cartouche 2 (facultatif)","f_entity_filter_3":"Compteur cartouche 3 (facultatif)","f_filter_mode":"Sens du compteur du filtre","f_filter_capacity":"Capacité de la cartouche (L)","f_filter_capacity_2":"Capacité cartouche 2 (L, facultatif)","f_filter_capacity_3":"Capacité cartouche 3 (L, facultatif)","f_entity_date":"Date de remplacement","f_entity_reset":"Script / bouton de remise à zéro (filtre remplacé)","f_entity_flow":"Débit (L/min)","f_entity_today":"Eau du jour","f_entity_month":"Eau du mois","f_entity_year":"Eau de l'année","f_entity_total":"Eau totale","f_soon_pct":"À remplacer bientôt sous (%)","f_replace_pct":"À remplacer maintenant sous (%)","f_warn_days":"Prévenir avant la date (jours)","f_show_flow":"Tuile débit","f_show_left":"Tuile durée de vie","f_show_date":"Tuile date de remplacement","f_show_today":"Tuile aujourd'hui","f_show_month":"Tuile mois","f_show_year":"Tuile année","f_show_total":"Tuile total","f_show_buttons":"Afficher le bouton de remise à zéro","date_last":"Âge du filtre","date_mode_last":"La date est celle du dernier remplacement","date_mode_next":"La date est celle du prochain remplacement","f_date_mode":"Sens de la date","f_replace_after_days":"Remplacer après (jours, facultatif)"},"pt-BR":{"name":"Filtro de água","ok":"Filtro OK","soon":"Substituir em breve","replace":"Substituir filtro","unavailable":"Indisponível","flow":"Vazão","left":"Vida útil do filtro","date":"Substituição","today":"Hoje","month":"Este mês","year":"Este ano","total":"Total","d":"d","overdue":"Em atraso","replaced":"Filtro substituído","confirm":"Toque novamente para confirmar","alert_soon":"O filtro vai precisar de substituição em breve","alert_replace":"Substitua o filtro agora","filter_mode_used":"O sensor conta os litros já filtrados","filter_mode_remaining":"O sensor conta os litros restantes","f_stages":"Número de cartuchos","f_entity_filter":"Contador do filtro (L ou %)","f_entity_filter_2":"Contador do cartucho 2 (opcional)","f_entity_filter_3":"Contador do cartucho 3 (opcional)","f_filter_mode":"Significado do contador do filtro","f_filter_capacity":"Capacidade do cartucho (L)","f_filter_capacity_2":"Capacidade do cartucho 2 (L, opcional)","f_filter_capacity_3":"Capacidade do cartucho 3 (L, opcional)","f_entity_date":"Data de substituição","f_entity_reset":"Script / botão de redefinição (filtro substituído)","f_entity_flow":"Vazão (L/min)","f_entity_today":"Água de hoje","f_entity_month":"Água deste mês","f_entity_year":"Água deste ano","f_entity_total":"Água total","f_soon_pct":"Substituir em breve abaixo de (%)","f_replace_pct":"Substituir agora abaixo de (%)","f_warn_days":"Avisar antes da data (dias)","f_show_flow":"Bloco de vazão","f_show_left":"Bloco da vida útil do filtro","f_show_date":"Bloco da data de substituição","f_show_today":"Bloco de hoje","f_show_month":"Bloco do mês","f_show_year":"Bloco do ano","f_show_total":"Bloco do total","f_show_buttons":"Mostrar botão de redefinição","date_last":"Tempo de utilização do filtro","date_mode_last":"A data indica a última substituição","date_mode_next":"A data indica a próxima substituição","f_date_mode":"Significado da data","f_replace_after_days":"Substituir após (dias, opcional)"},"pt-PT":{"name":"Filtro de água","ok":"Filtro OK","soon":"Substituir em breve","replace":"Substituir filtro","unavailable":"Indisponível","flow":"Caudal","left":"Vida útil do filtro","date":"Substituição","today":"Hoje","month":"Este mês","year":"Este ano","total":"Total","d":"d","overdue":"Em atraso","replaced":"Filtro substituído","confirm":"Toque novamente para confirmar","alert_soon":"O filtro vai precisar de substituição em breve","alert_replace":"Substitua o filtro agora","filter_mode_used":"O sensor conta os litros já filtrados","filter_mode_remaining":"O sensor conta os litros restantes","f_stages":"Número de cartuchos","f_entity_filter":"Contador do filtro (L ou %)","f_entity_filter_2":"Contador do cartucho 2 (opcional)","f_entity_filter_3":"Contador do cartucho 3 (opcional)","f_filter_mode":"Significado do contador do filtro","f_filter_capacity":"Capacidade do cartucho (L)","f_filter_capacity_2":"Capacidade do cartucho 2 (L, opcional)","f_filter_capacity_3":"Capacidade do cartucho 3 (L, opcional)","f_entity_date":"Data de substituição","f_entity_reset":"Script / botão de reposição (filtro substituído)","f_entity_flow":"Caudal (L/min)","f_entity_today":"Água de hoje","f_entity_month":"Água deste mês","f_entity_year":"Água deste ano","f_entity_total":"Água total","f_soon_pct":"Substituir em breve abaixo de (%)","f_replace_pct":"Substituir agora abaixo de (%)","f_warn_days":"Avisar antes da data (dias)","f_show_flow":"Bloco de caudal","f_show_left":"Bloco da vida útil do filtro","f_show_date":"Bloco da data de substituição","f_show_today":"Bloco de hoje","f_show_month":"Bloco do mês","f_show_year":"Bloco do ano","f_show_total":"Bloco do total","f_show_buttons":"Mostrar botão de reposição","date_last":"Tempo de utilização do filtro","date_mode_last":"A data indica a última substituição","date_mode_next":"A data indica a próxima substituição","f_date_mode":"Significado da data","f_replace_after_days":"Substituir após (dias, opcional)"},"ru":{"name":"Фильтр воды","ok":"Фильтр в норме","soon":"Скоро замена","replace":"Замените фильтр","unavailable":"Недоступно","flow":"Поток","left":"Ресурс фильтра","date":"Замена","today":"Сегодня","month":"За месяц","year":"За год","total":"Всего","d":"д","overdue":"Просрочено","replaced":"Фильтр заменён","confirm":"Нажмите ещё раз для подтверждения","alert_soon":"Фильтр скоро потребует замены","alert_replace":"Замените фильтр сейчас","filter_mode_used":"Сенсор считает уже отфильтрованные литры","filter_mode_remaining":"Сенсор считает оставшиеся литры","f_stages":"Количество картриджей","f_entity_filter":"Счётчик фильтра (л или %)","f_entity_filter_2":"Счётчик картриджа 2 (необязательно)","f_entity_filter_3":"Счётчик картриджа 3 (необязательно)","f_filter_mode":"Значение счётчика фильтра","f_filter_capacity":"Ресурс картриджа (л)","f_filter_capacity_2":"Ресурс картриджа 2 (л, необязательно)","f_filter_capacity_3":"Ресурс картриджа 3 (л, необязательно)","f_entity_date":"Дата замены","f_entity_reset":"Скрипт / кнопка сброса (фильтр заменён)","f_entity_flow":"Поток (л/мин)","f_entity_today":"Вода сегодня","f_entity_month":"Вода за месяц","f_entity_year":"Вода за год","f_entity_total":"Всего воды","f_soon_pct":"Скоро замена ниже (%)","f_replace_pct":"Заменить сейчас ниже (%)","f_warn_days":"Предупреждать до даты (дней)","f_show_flow":"Плитка потока","f_show_left":"Плитка ресурса фильтра","f_show_date":"Плитка даты замены","f_show_today":"Плитка за сегодня","f_show_month":"Плитка за месяц","f_show_year":"Плитка за год","f_show_total":"Плитка всего","f_show_buttons":"Показать кнопку сброса","date_last":"Возраст фильтра","date_mode_last":"Дата указывает последнюю замену","date_mode_next":"Дата указывает следующую замену","f_date_mode":"Значение даты","f_replace_after_days":"Заменять через (дней, необязательно)"},"sr":{"name":"Филтер за воду","ok":"Филтер је у реду","soon":"Ускоро замена","replace":"Замените филтер","unavailable":"Недоступно","flow":"Проток","left":"Преостали век филтера","date":"Замена","today":"Данас","month":"Овог месеца","year":"Ове године","total":"Укупно","d":"д","overdue":"Прекорачено","replaced":"Филтер замењен","confirm":"Додирните поново за потврду","alert_soon":"Филтер ће ускоро морати да се замени","alert_replace":"Одмах замените филтер","filter_mode_used":"Сензор броји већ филтриране литре","filter_mode_remaining":"Сензор броји преостале литре","f_stages":"Број уложака","f_entity_filter":"Бројач филтера (L или %)","f_entity_filter_2":"Бројач улошка 2 (опционо)","f_entity_filter_3":"Бројач улошка 3 (опционо)","f_filter_mode":"Значење бројача филтера","f_filter_capacity":"Капацитет улошка (L)","f_filter_capacity_2":"Капацитет улошка 2 (L, опционо)","f_filter_capacity_3":"Капацитет улошка 3 (L, опционо)","f_entity_date":"Датум замене","f_entity_reset":"Скрипта / дугме за ресетовање (филтер замењен)","f_entity_flow":"Проток (L/min)","f_entity_today":"Вода данас","f_entity_month":"Вода овог месеца","f_entity_year":"Вода ове године","f_entity_total":"Укупно воде","f_soon_pct":"Ускоро замена испод (%)","f_replace_pct":"Одмах замена испод (%)","f_warn_days":"Упозори пре датума (дани)","f_show_flow":"Плочица протока","f_show_left":"Плочица преосталог века филтера","f_show_date":"Плочица датума замене","f_show_today":"Плочица данас","f_show_month":"Плочица месеца","f_show_year":"Плочица године","f_show_total":"Плочица укупно","f_show_buttons":"Прикажи дугме за ресетовање","date_last":"Старост филтера","date_mode_last":"Датум означава последњу замену","date_mode_next":"Датум означава следећу замену","f_date_mode":"Значење датума","f_replace_after_days":"Замени након (дани, опционо)"},"sr-Latn":{"name":"Filter za vodu","ok":"Filter je u redu","soon":"Uskoro zamena","replace":"Zamenite filter","unavailable":"Nedostupno","flow":"Protok","left":"Preostali vek filtera","date":"Zamena","today":"Danas","month":"Ovog meseca","year":"Ove godine","total":"Ukupno","d":"d","overdue":"Prekoračeno","replaced":"Filter zamenjen","confirm":"Dodirnite ponovo za potvrdu","alert_soon":"Filter će uskoro morati da se zameni","alert_replace":"Odmah zamenite filter","filter_mode_used":"Senzor broji već filtrirane litre","filter_mode_remaining":"Senzor broji preostale litre","f_stages":"Broj uložaka","f_entity_filter":"Brojač filtera (L ili %)","f_entity_filter_2":"Brojač uloška 2 (opciono)","f_entity_filter_3":"Brojač uloška 3 (opciono)","f_filter_mode":"Značenje brojača filtera","f_filter_capacity":"Kapacitet uloška (L)","f_filter_capacity_2":"Kapacitet uloška 2 (L, opciono)","f_filter_capacity_3":"Kapacitet uloška 3 (L, opciono)","f_entity_date":"Datum zamene","f_entity_reset":"Skripta / dugme za resetovanje (filter zamenjen)","f_entity_flow":"Protok (L/min)","f_entity_today":"Voda danas","f_entity_month":"Voda ovog meseca","f_entity_year":"Voda ove godine","f_entity_total":"Ukupno vode","f_soon_pct":"Uskoro zamena ispod (%)","f_replace_pct":"Odmah zamena ispod (%)","f_warn_days":"Upozori pre datuma (dani)","f_show_flow":"Pločica protoka","f_show_left":"Pločica preostalog veka filtera","f_show_date":"Pločica datuma zamene","f_show_today":"Pločica danas","f_show_month":"Pločica meseca","f_show_year":"Pločica godine","f_show_total":"Pločica ukupno","f_show_buttons":"Prikaži dugme za resetovanje","date_last":"Starost filtera","date_mode_last":"Datum označava poslednju zamenu","date_mode_next":"Datum označava sledeću zamenu","f_date_mode":"Značenje datuma","f_replace_after_days":"Zameni nakon (dani, opciono)"},"sv":{"name":"Vattenfilter","ok":"Filtret OK","soon":"Byt snart","replace":"Byt filter","unavailable":"Otillgänglig","flow":"Flöde","left":"Filtrets livslängd","date":"Utbyte","today":"Idag","month":"Denna månad","year":"I år","total":"Totalt","d":"d","overdue":"Försenat","replaced":"Filter bytt","confirm":"Tryck igen för att bekräfta","alert_soon":"Filtret behöver snart bytas","alert_replace":"Byt filtret nu","filter_mode_used":"Sensorn räknar redan filtrerade liter","filter_mode_remaining":"Sensorn räknar återstående liter","f_stages":"Antal patroner","f_entity_filter":"Filterräknare (L eller %)","f_entity_filter_2":"Räknare för patron 2 (valfri)","f_entity_filter_3":"Räknare för patron 3 (valfri)","f_filter_mode":"Filterräknarens betydelse","f_filter_capacity":"Patronens kapacitet (L)","f_filter_capacity_2":"Kapacitet för patron 2 (L, valfri)","f_filter_capacity_3":"Kapacitet för patron 3 (L, valfri)","f_entity_date":"Utbytesdatum","f_entity_reset":"Återställningsskript / knapp (filter bytt)","f_entity_flow":"Flöde (L/min)","f_entity_today":"Vatten idag","f_entity_month":"Vatten denna månad","f_entity_year":"Vatten i år","f_entity_total":"Totalt vatten","f_soon_pct":"Byt snart under (%)","f_replace_pct":"Byt nu under (%)","f_warn_days":"Varna före datumet (dagar)","f_show_flow":"Flödesbricka","f_show_left":"Bricka för filtrets livslängd","f_show_date":"Bricka för utbytesdatum","f_show_today":"Bricka för idag","f_show_month":"Månadsbricka","f_show_year":"Årsbricka","f_show_total":"Totalbricka","f_show_buttons":"Visa återställningsknappen","date_last":"Filtrets ålder","date_mode_last":"Datumet är senaste utbytet","date_mode_next":"Datumet är nästa utbyte","f_date_mode":"Datumets betydelse","f_replace_after_days":"Byt efter (dagar, valfri)"},"uk":{"name":"Фільтр для води","ok":"Фільтр у нормі","soon":"Незабаром замінити","replace":"Замініть фільтр","unavailable":"Недоступно","flow":"Витрата","left":"Ресурс фільтра","date":"Заміна","today":"Сьогодні","month":"Цього місяця","year":"Цього року","total":"Всього","d":"д","overdue":"Прострочено","replaced":"Фільтр замінено","confirm":"Натисніть ще раз для підтвердження","alert_soon":"Незабаром потрібно замінити фільтр","alert_replace":"Замініть фільтр зараз","filter_mode_used":"Датчик рахує вже відфільтровані літри","filter_mode_remaining":"Датчик рахує літри, що залишились","f_stages":"Кількість картриджів","f_entity_filter":"Лічильник фільтра (л або %)","f_entity_filter_2":"Лічильник картриджа 2 (необов'язково)","f_entity_filter_3":"Лічильник картриджа 3 (необов'язково)","f_filter_mode":"Значення лічильника фільтра","f_filter_capacity":"Ємність картриджа (л)","f_filter_capacity_2":"Ємність картриджа 2 (л, необов'язково)","f_filter_capacity_3":"Ємність картриджа 3 (л, необов'язково)","f_entity_date":"Дата заміни","f_entity_reset":"Скрипт / кнопка скидання (фільтр замінено)","f_entity_flow":"Витрата (л/хв)","f_entity_today":"Вода сьогодні","f_entity_month":"Вода цього місяця","f_entity_year":"Вода цього року","f_entity_total":"Вся вода","f_soon_pct":"Незабаром замінити нижче (%)","f_replace_pct":"Замінити зараз нижче (%)","f_warn_days":"Попередити до дати (днів)","f_show_flow":"Плитка витрати","f_show_left":"Плитка ресурсу фільтра","f_show_date":"Плитка дати заміни","f_show_today":"Плитка «Сьогодні»","f_show_month":"Плитка місяця","f_show_year":"Плитка року","f_show_total":"Плитка «Всього»","f_show_buttons":"Показувати кнопку скидання","date_last":"Вік фільтра","date_mode_last":"Дата – остання заміна","date_mode_next":"Дата – наступна заміна","f_date_mode":"Значення дати","f_replace_after_days":"Замінити через (днів, необов'язково)"}};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  const CSS = `
:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--wf-ok:var(--appliance-ok-color,#43a047);--wf-warn:var(--appliance-warn-color,#ffa000);--wf-alert:var(--appliance-alert-color,#db4437);--wf-cold:var(--appliance-cold-color,#2b9af9);--wf-c:var(--wf-ok);transition:box-shadow .5s}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.ok{--wf-c:var(--wf-ok)}.soon{--wf-c:var(--wf-warn)}.replace{--wf-c:var(--wf-alert)}
.ok .badge,.soon .badge,.replace .badge{background:color-mix(in srgb,var(--wf-c) 22%,transparent);color:var(--wf-c)}
ha-card.replace{box-shadow:0 0 0 1px color-mix(in srgb,var(--wf-alert) 60%,transparent),0 0 20px color-mix(in srgb,var(--wf-alert) 28%,transparent)}
svg{display:block;width:100%;max-width:calc(290px * var(--illus-scale,1));height:auto;margin:6px auto 0;cursor:pointer;overflow:visible}
.cart{fill:url(#wfc);stroke:#cfd6dd;stroke-width:1}
.lab{fill:#2f55c4}.lt{fill:#fff;opacity:.85}
.bar{fill:rgba(255,255,255,.28)}.fill{fill:var(--sc,#43a047);transition:width .8s}
.win{fill:#c7ccd2;stroke:#9aa1a8;stroke-width:.8}.wl{fill:var(--sc,#43a047);filter:drop-shadow(0 0 2px var(--sc,#43a047))}
.stg0{--sc:var(--wf-ok)}.stg1{--sc:var(--wf-warn)}.stg2{--sc:var(--wf-alert)}
.wl.stg2{animation:wfblink 1s steps(2) infinite}
.shine{fill:url(#wfs);opacity:0}
.flow .shine{animation:wfsweep 2.4s ease-in-out infinite}.flow .shine.s2{animation-delay:.5s}.flow .shine.s3{animation-delay:1s}
.drop{fill:#6bb8ff;opacity:0}
.flow .drop{animation:wfdrop 1s ease-in infinite}.flow .drop.d2{animation-delay:.5s}
.unavailable svg{filter:grayscale(.8) opacity(.6)}
@keyframes wfblink{50%{opacity:.25}}
@keyframes wfsweep{0%{opacity:0;transform:translateX(0)}30%{opacity:.7}100%{opacity:0;transform:translateX(36px)}}
@keyframes wfdrop{0%{opacity:0;transform:translateY(0)}15%{opacity:1}85%{opacity:1}100%{opacity:0;transform:translateY(112px)}}
.noanim *{animation:none!important}
.alert{display:none;margin-top:4px;font-size:11px;font-weight:500;text-align:center;color:var(--wf-c)}.alert.on{display:block}
.ctl{display:flex;justify-content:center;margin-top:6px}.ctl.hide{display:none}
.ctl button{display:flex;align-items:center;gap:5px;border:0;border-radius:10px;padding:6px 14px;cursor:pointer;background:var(--secondary-background-color);color:var(--primary-text-color);font:500 12px/16px var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
.ctl button.arm{background:color-mix(in srgb,var(--wf-alert) 30%,var(--secondary-background-color))}.ctl button ha-icon{--mdc-icon-size:16px}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(78px,1fr));gap:6px;margin-top:8px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}.tile.warn .v{color:var(--wf-warn)}.tile.bad .v{color:var(--wf-alert)}
ha-card.compact{display:flex;flex-direction:column;padding:6px}
.compact .head{flex:none}.compact .title{font-size:12px;line-height:16px}.compact .badge{font-size:10px;padding:0 6px}
.compact svg{margin-top:3px}.compact .tiles{gap:3px;margin-top:4px}.compact .tile{padding:2px 5px;border-radius:8px}.compact .tile .v{font-size:12px;line-height:15px;margin-top:0}
`;

  const TILES = [['flow', 'mdi:water-pump', 'show_flow'], ['left', 'mdi:filter-variant', 'show_left'], ['date', 'mdi:calendar-clock', 'show_date'], ['today', 'mdi:calendar-today', 'show_today'],
    ['month', 'mdi:calendar-month', 'show_month'], ['year', 'mdi:calendar', 'show_year'], ['total', 'mdi:sigma', 'show_total']];
  // statut d'usure : 0 ok, 1 bientôt à remplacer, 2 à remplacer
  const lvl = (pct, soon, repl) => (isNaN(pct) ? 0 : pct <= repl ? 2 : pct <= soon ? 1 : 0);

  class ApplianceWaterFilterCard extends HTMLElement {
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {});
      return { entity_filter: ids.find((i) => /^sensor\./.test(i) && /(filter|filtre)/i.test(i)) || '' };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { stages: 3, filter_mode: 'used', date_mode: 'last', soon_pct: 25, replace_pct: 5, warn_days: 30, show_status: true, show_flow: true, show_left: true, show_date: true, show_today: true, show_month: true, show_year: true, show_total: true, show_buttons: true, ...c };
      this._built = false;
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
    _num(id) { const s = this._st(id); if (!this._ok(s)) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _unit(id, d) { const s = this._st(id); return String((s && s.attributes && s.attributes.unit_of_measurement) || d || '').trim(); }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    _more(id) { window.applianceMore(this, id); }

    // centres des cartouches selon le nombre d'étages
    _centers() { return { 1: [172], 2: [134, 210], 3: [96, 172, 248] }[Math.max(1, Math.min(3, Math.round(Number(this._c.stages) || 3)))]; }

    _svg() {
      const cs = this._centers(), x0 = cs[0] - 40, x1 = cs[cs.length - 1] + 40;
      const cart = (cx, i) => `<g>
        <rect class="cart" x="${cx - 30}" y="46" width="60" height="184" rx="15"/><rect x="${cx - 24}" y="60" width="6" height="160" rx="3" fill="#fff" opacity=".7"/>
        <rect class="lab" x="${cx - 24}" y="108" width="48" height="84" rx="2"/>
        <rect class="lt" x="${cx - 18}" y="114" width="36" height="4" rx="1"/><rect class="lt" x="${cx - 18}" y="122" width="26" height="2.4" rx="1" opacity=".6"/><rect class="lt" x="${cx - 18}" y="128" width="30" height="2.4" rx="1" opacity=".6"/>
        <text x="${cx}" y="158" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="700" fill="#fff">${i + 1}</text>
        <rect class="bar" x="${cx - 18}" y="172" width="36" height="7" rx="3.5"/><rect class="fill" id="wff${i}" x="${cx - 18}" y="172" width="36" height="7" rx="3.5"/>
        <rect class="shine s${i + 1}" x="${cx - 26}" y="52" width="14" height="172" rx="7"/>
        <rect class="win" x="${cx - 13}" y="22" width="26" height="15" rx="3"/><rect class="wl" id="wfw${i}" x="${cx - 9}" y="25.5" width="18" height="8" rx="2"/></g>`;
      return `<svg viewBox="0 0 290 250" role="img" aria-label="${esc(this._c.name || this._t('name'))}"><defs>
        <linearGradient id="wfc" x1="0" x2="1"><stop offset="0" stop-color="#e9edf1"/><stop offset=".3" stop-color="#ffffff"/><stop offset="1" stop-color="#d4dbe2"/></linearGradient>
        <linearGradient id="wfb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe5ea"/></linearGradient>
        <linearGradient id="wfs" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#bfe4ff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
        <linearGradient id="wfm" x1="0" x2="1"><stop offset="0" stop-color="#7d868f"/><stop offset=".45" stop-color="#f3f5f7"/><stop offset="1" stop-color="#7d868f"/></linearGradient></defs>
        <ellipse cx="150" cy="240" rx="136" ry="6" fill="#000" opacity=".18"/>
        <rect x="${x0}" y="12" width="${x1 - x0}" height="44" rx="14" fill="url(#wfb)" stroke="#cfd6dd"/>
        ${cs.map(cart).join('')}
        <!-- robinet chromé : socle, col en arc, bec et manette -->
        <path d="M22 232 V118 Q22 88 40 88 Q56 88 57 106" fill="none" stroke="url(#wfm)" stroke-width="7" stroke-linecap="round"/>
        <path d="M57 106 V113" stroke="#aeb6bd" stroke-width="6" stroke-linecap="round"/>
        <rect x="8" y="226" width="28" height="9" rx="4" fill="url(#wfm)"/><path d="M22 214 L8 208" stroke="url(#wfm)" stroke-width="6" stroke-linecap="round"/><circle cx="6" cy="207" r="5" fill="#cfd5da"/>
        <circle class="drop" cx="57" cy="119" r="2.6"/><circle class="drop d2" cx="57" cy="119" r="2.6"/>
      </svg>`;
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="wftitle"></div><div class="badge" id="wfbadge"></div></div>
        ${this._svg()}
        <div class="alert" id="wfalert"></div>
        <div class="ctl" id="wfctl"><button id="wfreset"><ha-icon icon="mdi:filter-check"></ha-icon><span></span></button></div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity_filter));
      const btn = root.getElementById('wfreset');
      // remise à zéro : 2e clic de confirmation (le bouton se « arme » 4 s)
      btn.addEventListener('click', () => {
        const id = this._c.entity_reset, h = this._hass; if (!id || !h) return;
        if (!btn.classList.contains('arm')) {
          btn.classList.add('arm'); btn.querySelector('span').textContent = this._t('confirm');
          clearTimeout(this._armT); this._armT = setTimeout(() => { btn.classList.remove('arm'); btn.querySelector('span').textContent = this._l('replaced'); }, 4000);
          return;
        }
        clearTimeout(this._armT); btn.classList.remove('arm'); btn.querySelector('span').textContent = this._l('replaced');
        const d = id.split('.')[0];
        if (d === 'script') h.callService('script', 'turn_on', { entity_id: id });
        else if (d === 'button' || d === 'input_button') h.callService(d, 'press', { entity_id: id });
        else h.callService('homeassistant', 'turn_on', { entity_id: id });
      });
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const c = this._c; this._more({ flow: c.entity_flow, left: c.entity_filter, date: c.entity_date, today: c.entity_today, month: c.entity_month, year: c.entity_year, total: c.entity_total }[el.dataset.k]);
      }));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    // part de vie restante (%) d'un compteur : litres filtrés ou restants selon filter_mode, avec la capacité ; sinon valeur en %
    _pct(id, cap) {
      const v = this._num(id); if (isNaN(v)) return NaN;
      // capteur déjà en % (vie restante) : filter_mode ne concerne que les compteurs en litres, pas d'inversion
      if (this._unit(id, '') === '%') return Math.max(0, Math.min(100, v));
      if (!(cap > 0)) return NaN;
      return Math.max(0, Math.min(100, (this._c.filter_mode === 'used' ? cap - v : v) / cap * 100));
    }
    // date : jours restants avant la date de remplacement (date_mode « next »), ou, en mode « last » (date du dernier remplacement),
    // jours restants = replace_after_days - jours écoulés (NaN sans replace_after_days) ; elapsed = jours depuis le dernier remplacement
    _date(id) {
      const s = this._st(id), c = this._c, none = { days: NaN, elapsed: NaN };
      if (!this._ok(s)) return none;
      const t = Date.parse(s.state); if (!t) return none;
      if (c.date_mode === 'next') return { days: Math.ceil((t - Date.now()) / 86400000), elapsed: NaN };
      const elapsed = Math.max(0, Math.floor((Date.now() - t) / 86400000)), after = Number(c.replace_after_days);
      return { days: after > 0 ? after - elapsed : NaN, elapsed };
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card;
      const cap = Number(c.filter_capacity);
      const ids = [c.entity_filter, c.entity_filter_2, c.entity_filter_3];
      const pcts = this._centers().map((_, i) => this._pct(ids[i] || c.entity_filter, i === 0 ? cap : Number(c[`filter_capacity_${i + 1}`]) || cap));
      const dt = this._date(c.entity_date), days = dt.days, flow = this._num(c.entity_flow);
      const known = [c.entity_filter, c.entity_flow, c.entity_date, c.entity_today, c.entity_total].some((i) => i && this._ok(this._st(i)));
      let level = Math.max(0, ...pcts.map((p) => lvl(p, Number(c.soon_pct), Number(c.replace_pct))));
      if (!isNaN(days)) level = Math.max(level, days < 0 ? 2 : days <= Number(c.warn_days) ? 1 : 0);
      const flowing = !isNaN(flow) && flow > 0.05;
      card.className = `${known ? ['ok', 'soon', 'replace'][level] : 'unavailable'}${flowing ? ' flow' : ''}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}`;
      r.getElementById('wftitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('wfbadge'); badge.textContent = known ? this._t(['ok', 'soon', 'replace'][level]) : this._t('unavailable'); badge.style.display = c.show_status === false ? 'none' : '';
      this._centers().forEach((cx, i) => {
        const p = pcts[i], l = lvl(p, Number(c.soon_pct), Number(c.replace_pct)), f = r.getElementById(`wff${i}`), w = r.getElementById(`wfw${i}`);
        f.setAttribute('width', (36 * (isNaN(p) ? 1 : p / 100)).toFixed(1));
        for (const e of [f, w]) { e.classList.remove('stg0', 'stg1', 'stg2'); e.classList.add(`stg${isNaN(p) ? level : l}`); }
      });
      const al = r.getElementById('wfalert');
      al.classList.toggle('on', level > 0);
      al.textContent = level === 2 ? this._t('alert_replace') : level === 1 ? this._t('alert_soon') : '';
      const ctl = r.getElementById('wfctl'); ctl.classList.toggle('hide', !c.entity_reset || c.show_buttons === false);
      const btn = r.getElementById('wfreset'); if (!btn.classList.contains('arm')) btn.querySelector('span').textContent = this._l('replaced');
      const left = pcts.filter((p) => !isNaN(p)).sort((a, b) => a - b)[0], lu = this._unit(c.entity_filter, 'L');
      const V = {
        flow: [c.entity_flow, this._fmt(flow, 1), this._unit(c.entity_flow, 'L/min'), flowing ? '' : '', 'show_flow'],
        left: [c.entity_filter, !isNaN(left) ? this._fmt(left, 0) : this._fmt(this._num(c.entity_filter), 0), !isNaN(left) ? '%' : lu, level === 2 ? 'bad' : level === 1 ? 'warn' : '', 'show_left'],
        date: [c.entity_date, !isNaN(days) ? (days < 0 ? this._t('overdue') : `${this._fmt(days)} ${this._t('d')}`) : !isNaN(dt.elapsed) ? `${this._fmt(dt.elapsed)} ${this._t('d')}` : (this._st(c.entity_date) ? String(this._st(c.entity_date).state) : '--'), '', !isNaN(days) && days < 0 ? 'bad' : !isNaN(days) && days <= Number(c.warn_days) ? 'warn' : '', 'show_date'],
        today: [c.entity_today, this._fmt(this._num(c.entity_today), 1), this._unit(c.entity_today, 'L'), '', 'show_today'],
        month: [c.entity_month, this._fmt(this._num(c.entity_month), 0), this._unit(c.entity_month, 'L'), '', 'show_month'],
        year: [c.entity_year, this._fmt(this._num(c.entity_year), 0), this._unit(c.entity_year, 'L'), '', 'show_year'],
        total: [c.entity_total, this._fmt(this._num(c.entity_total), 0), this._unit(c.entity_total, 'L'), '', 'show_total'],
      };
      r.querySelectorAll('.tile:not(.extra)').forEach((el) => {
        const k = el.dataset.k, [id, val, unit, cls, opt] = V[k];
        el.className = `tile${!id || c[opt] === false ? ' hide' : ''}${cls ? ' ' + cls : ''}`;
        el.querySelector('.lbl').textContent = k === 'date' && c.date_mode !== 'next' && isNaN(days) ? this._l('date_last') : this._l(k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceWaterFilterCard);

  /* ---- éditeur visuel ---- */
  class ApplianceWaterFilterCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => { this._c = e.detail.value; this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true })); });
        this.appendChild(this._form);
      }
      const ent = (name, domain) => ({ name, selector: { entity: domain ? { domain } : {} } });
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      const num = (name, def, min, max, unit) => ({ name, default: def, selector: { number: { min, max, step: 1, mode: 'box', ...(unit ? { unit_of_measurement: unit } : {}) } } });
      this._form.hass = this._hass; this._form.data = { ...this._c };
      this._form.schema = [
        { name: 'name', selector: { text: {} } }, { name: 'labels', selector: { object: {} } },
        { name: 'stages', default: 3, selector: { number: { min: 1, max: 3, step: 1, mode: 'slider' } } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ent('entity_filter', 'sensor'), ent('entity_filter_2', 'sensor'), ent('entity_filter_3', 'sensor'),
        { name: 'filter_mode', default: 'used', selector: { select: { mode: 'dropdown', options: [{ value: 'used', label: this._lbl('filter_mode_used') }, { value: 'remaining', label: this._lbl('filter_mode_remaining') }] } } },
        num('filter_capacity', undefined, 0, 100000, 'L'), num('filter_capacity_2', undefined, 0, 100000, 'L'), num('filter_capacity_3', undefined, 0, 100000, 'L'),
        ent('entity_date', ['sensor', 'input_datetime']),
        { name: 'date_mode', default: 'last', selector: { select: { mode: 'dropdown', options: [{ value: 'last', label: this._lbl('date_mode_last') }, { value: 'next', label: this._lbl('date_mode_next') }] } } }, num('replace_after_days', undefined, 0, 3650, 'd'),
        ent('entity_reset', ['script', 'button', 'input_button', 'switch', 'input_boolean']),
        ent('entity_flow', 'sensor'), ent('entity_today', 'sensor'), ent('entity_month', 'sensor'), ent('entity_year', 'sensor'), ent('entity_total', 'sensor'),
        num('soon_pct', 25, 0, 100, '%'), num('replace_pct', 5, 0, 100, '%'), num('warn_days', 30, 0, 365, 'd'),
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('compact', false), bool('show_buttons'), bool('animations'), ...TILES.map(([, , o]) => bool(o))] },
      ];
      this._form.computeLabel = (s) => this._lbl(`f_${s.name}`, s.name);
    }
    _lbl(k, name) { const l = window.applianceLang(T, this._c, this._hass); return T[l][k] ?? T.en[k] ?? (name ? window.applianceEditorLabel(name, this._hass) : k); }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceWaterFilterCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: "Filtre à eau sous évier (1 à 3 cartouches) : usure du filtre, date de remplacement, débit et consommation, remise à zéro avec confirmation.", preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/water-filter.md',
  });
})();
