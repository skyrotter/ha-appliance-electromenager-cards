/* Carte « Station météo » — custom:appliance-weather-station-card
 * Console de station météo dans le style Davis Vantage Pro2, entièrement dessinée en SVG, avec son écran LCD rétroéclairé redessiné en direct :
 * rose des vents (direction + vitesse), icône de prévision, phase de la lune, heure et date, température / humidité extérieures, baromètre avec
 * flèche de tendance (sur 3 h), température / humidité intérieures, une valeur au choix (indice de chaleur, point de rosée, UV…), pluie du jour et
 * intensité (parapluie quand il pleut), mini graphique sur 24 h et bandeau défilant (texte de prévision).
 * Sources : une entité weather.* (station locale ou météo du web) et / ou des capteurs séparés, tous facultatifs ; un capteur séparé l'emporte sur
 * l'attribut de l'entité météo.
 */
(() => {
  const TAG = 'appliance-weather-station-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Weather station","wind":"Wind","extra":"Heat index","f_entity_weather":"Weather entity (local station or web)","f_entity_temp_out":"Outdoor temperature","f_entity_hum_out":"Outdoor humidity","f_entity_pressure":"Pressure (barometer, trend over 3 h)","f_entity_wind_speed":"Wind speed","f_entity_wind_bearing":"Wind direction (degrees or N, NE…)","f_entity_temp_in":"Indoor temperature","f_entity_hum_in":"Indoor humidity","f_entity_extra":"Extra value (heat index, dew point, UV…)","f_extra_label":"Label of the extra value","f_entity_rain_day":"Daily rain","f_entity_rain_rate":"Rain rate","f_entity_graph":"24 h graph (sensor)","f_entity_ticker":"Ticker text (sensor or input_text)","f_backlight":"Backlit LCD (orange)","f_show_name":"Show the name","f_pressure_unit":"Pressure unit (hPa, inHg, mmHg)","f_rain_from_forecast":"Rain from the weather forecast (no rain gauge)","f_extra_calc":"Calculate the heat index (no extra sensor)","f_hide_keys":"Hide the side buttons (bigger screen)","f_wind_trend":"Dominant winds of the last hour (hollow arrows)"},"cs":{"name":"Meteostanice","wind":"Vítr","extra":"Tepelný index","f_entity_weather":"Entita počasí (místní stanice nebo web)","f_entity_temp_out":"Venkovní teplota","f_entity_hum_out":"Venkovní vlhkost","f_entity_pressure":"Tlak (barometr, trend za 3 h)","f_entity_wind_speed":"Rychlost větru","f_entity_wind_bearing":"Směr větru (stupně nebo N, NE…)","f_entity_temp_in":"Vnitřní teplota","f_entity_hum_in":"Vnitřní vlhkost","f_entity_extra":"Další hodnota (tepelný index, rosný bod, UV…)","f_extra_label":"Popisek další hodnoty","f_entity_rain_day":"Denní déšť","f_entity_rain_rate":"Intenzita deště","f_entity_graph":"24hodinový graf (senzor)","f_entity_ticker":"Text běžícího pásu (senzor nebo input_text)","f_backlight":"LCD s podsvícením (oranžové)","f_show_name":"Zobrazit název","f_pressure_unit":"Jednotka tlaku (hPa, inHg, mmHg)","f_rain_from_forecast":"Déšť z předpovědi počasí (bez srážkoměru)","f_extra_calc":"Vypočítat tepelný index (bez dalšího senzoru)","f_hide_keys":"Skrýt boční tlačítka (větší obrazovka)","f_wind_trend":"Převládající větry poslední hodiny (duté šipky)"},"da":{"name":"Vejrstation","wind":"Vind","extra":"Varmeindeks","f_entity_weather":"Vejrentitet (lokal station eller web)","f_entity_temp_out":"Udendørstemperatur","f_entity_hum_out":"Udendørs luftfugtighed","f_entity_pressure":"Tryk (barometer, tendens over 3 t)","f_entity_wind_speed":"Vindhastighed","f_entity_wind_bearing":"Vindretning (grader eller N, NØ…)","f_entity_temp_in":"Indendørstemperatur","f_entity_hum_in":"Indendørs luftfugtighed","f_entity_extra":"Ekstra værdi (varmeindeks, dugpunkt, UV…)","f_extra_label":"Etiket på den ekstra værdi","f_entity_rain_day":"Regn pr. dag","f_entity_rain_rate":"Regnintensitet","f_entity_graph":"24 t-graf (sensor)","f_entity_ticker":"Løbetekst (sensor eller input_text)","f_backlight":"LCD med baggrundslys (orange)","f_show_name":"Vis navnet","f_pressure_unit":"Trykenhed (hPa, inHg, mmHg)","f_rain_from_forecast":"Regn fra vejrudsigten (ingen regnmåler)","f_extra_calc":"Beregn varmeindekset (ingen ekstra sensor)","f_hide_keys":"Skjul sideknapperne (større skærm)","f_wind_trend":"Fremherskende vinde den seneste time (hule pile)"},"de":{"name":"Wetterstation","wind":"Wind","extra":"Hitzeindex","f_entity_weather":"Wetter-Entität (lokale Station oder Web)","f_entity_temp_out":"Außentemperatur","f_entity_hum_out":"Außenluftfeuchtigkeit","f_entity_pressure":"Druck (Barometer, Trend über 3 h)","f_entity_wind_speed":"Windgeschwindigkeit","f_entity_wind_bearing":"Windrichtung (Grad oder N, NO …)","f_entity_temp_in":"Innentemperatur","f_entity_hum_in":"Innenluftfeuchtigkeit","f_entity_extra":"Zusatzwert (Hitzeindex, Taupunkt, UV …)","f_extra_label":"Bezeichnung des Zusatzwerts","f_entity_rain_day":"Tagesregen","f_entity_rain_rate":"Regenrate","f_entity_graph":"24-h-Diagramm (Sensor)","f_entity_ticker":"Lauftext (Sensor oder input_text)","f_backlight":"Beleuchtetes LCD (orange)","f_show_name":"Namen anzeigen","f_pressure_unit":"Druckeinheit (hPa, inHg, mmHg)","f_rain_from_forecast":"Regen aus der Wettervorhersage (ohne Regenmesser)","f_extra_calc":"Hitzeindex berechnen (ohne Zusatzsensor)","f_hide_keys":"Seitentasten ausblenden (größeres Display)","f_wind_trend":"Vorherrschende Winde der letzten Stunde (hohle Pfeile)"},"es":{"name":"Estación meteorológica","wind":"Viento","extra":"Índice de calor","f_entity_weather":"Entidad meteorológica (estación local o web)","f_entity_temp_out":"Temperatura exterior","f_entity_hum_out":"Humedad exterior","f_entity_pressure":"Presión (barómetro, tendencia a 3 h)","f_entity_wind_speed":"Velocidad del viento","f_entity_wind_bearing":"Dirección del viento (grados o N, NE…)","f_entity_temp_in":"Temperatura interior","f_entity_hum_in":"Humedad interior","f_entity_extra":"Valor adicional (índice de calor, punto de rocío, UV…)","f_extra_label":"Etiqueta del valor adicional","f_entity_rain_day":"Lluvia diaria","f_entity_rain_rate":"Intensidad de lluvia","f_entity_graph":"Gráfico de 24 h (sensor)","f_entity_ticker":"Texto del rótulo (sensor o input_text)","f_backlight":"LCD retroiluminado (naranja)","f_show_name":"Mostrar el nombre","f_pressure_unit":"Unidad de presión (hPa, inHg, mmHg)","f_rain_from_forecast":"Lluvia según la previsión meteorológica (sin pluviómetro)","f_extra_calc":"Calcular el índice de calor (sin sensor adicional)","f_hide_keys":"Ocultar los botones laterales (pantalla más grande)","f_wind_trend":"Vientos dominantes de la última hora (flechas huecas)"},"fr":{"name":"Station météo","wind":"Vent","extra":"Indice de chaleur","f_entity_weather":"Entité météo (station locale ou web)","f_entity_temp_out":"Température extérieure","f_entity_hum_out":"Humidité extérieure","f_entity_pressure":"Pression (baromètre, tendance sur 3 h)","f_entity_wind_speed":"Vitesse du vent","f_entity_wind_bearing":"Direction du vent (degrés ou N, NE…)","f_entity_temp_in":"Température intérieure","f_entity_hum_in":"Humidité intérieure","f_entity_extra":"Valeur au choix (indice de chaleur, point de rosée, UV…)","f_extra_label":"Nom de la valeur au choix","f_entity_rain_day":"Pluie du jour","f_entity_rain_rate":"Intensité de pluie","f_entity_graph":"Graphique 24 h (capteur)","f_entity_ticker":"Texte du bandeau (capteur ou input_text)","f_backlight":"Écran rétroéclairé (orange)","f_show_name":"Afficher le nom","f_pressure_unit":"Unité de pression (hPa, inHg, mmHg)","f_rain_from_forecast":"Pluie d'après les prévisions météo (sans pluviomètre)","f_extra_calc":"Calculer l'indice de chaleur (sans capteur)","f_hide_keys":"Masquer les boutons latéraux (écran plus grand)","f_wind_trend":"Vents dominants de la dernière heure (flèches creuses)"},"hu":{"name":"Időjárás-állomás","wind":"Szél","extra":"Hőindex","f_entity_weather":"Időjárás entitás (helyi állomás vagy web)","f_entity_temp_out":"Kültéri hőmérséklet","f_entity_hum_out":"Kültéri páratartalom","f_entity_pressure":"Légnyomás (barométer, 3 órás trend)","f_entity_wind_speed":"Szélsebesség","f_entity_wind_bearing":"Szélirány (fok vagy É, ÉK…)","f_entity_temp_in":"Beltéri hőmérséklet","f_entity_hum_in":"Beltéri páratartalom","f_entity_extra":"További érték (hőindex, harmatpont, UV…)","f_extra_label":"A további érték címkéje","f_entity_rain_day":"Napi csapadék","f_entity_rain_rate":"Csapadék intenzitása","f_entity_graph":"24 órás grafikon (sensor)","f_entity_ticker":"Futószöveg (sensor vagy input_text)","f_backlight":"Háttérvilágított LCD (narancs)","f_show_name":"Név megjelenítése","f_pressure_unit":"Légnyomás mértékegysége (hPa, inHg, mmHg)","f_rain_from_forecast":"Csapadék az időjárás-előrejelzésből (nincs esőmérő)","f_extra_calc":"Hőindex kiszámítása (nincs további érzékelő)","f_hide_keys":"Oldalsó gombok elrejtése (nagyobb képernyő)","f_wind_trend":"Az elmúlt óra uralkodó szelei (üreges nyilak)"},"it":{"name":"Stazione meteo","wind":"Vento","extra":"Indice di calore","f_entity_weather":"Entità meteo (stazione locale o web)","f_entity_temp_out":"Temperatura esterna","f_entity_hum_out":"Umidità esterna","f_entity_pressure":"Pressione (barometro, tendenza su 3 h)","f_entity_wind_speed":"Velocità del vento","f_entity_wind_bearing":"Direzione del vento (gradi o N, NE…)","f_entity_temp_in":"Temperatura interna","f_entity_hum_in":"Umidità interna","f_entity_extra":"Valore extra (indice di calore, punto di rugiada, UV…)","f_extra_label":"Etichetta del valore extra","f_entity_rain_day":"Pioggia giornaliera","f_entity_rain_rate":"Intensità della pioggia","f_entity_graph":"Grafico 24 h (sensor)","f_entity_ticker":"Testo scorrevole (sensor o input_text)","f_backlight":"LCD retroilluminato (arancione)","f_show_name":"Mostra il nome","f_pressure_unit":"Unità di pressione (hPa, inHg, mmHg)","f_rain_from_forecast":"Pioggia dalle previsioni meteo (senza pluviometro)","f_extra_calc":"Calcola l'indice di calore (senza sensore extra)","f_hide_keys":"Nascondi i pulsanti laterali (schermo più grande)","f_wind_trend":"Venti dominanti dell'ultima ora (frecce vuote)"},"nb":{"name":"Værstasjon","wind":"Vind","extra":"Varmeindeks","f_entity_weather":"Værentitet (lokal stasjon eller web)","f_entity_temp_out":"Utetemperatur","f_entity_hum_out":"Luftfuktighet ute","f_entity_pressure":"Trykk (barometer, trend over 3 t)","f_entity_wind_speed":"Vindhastighet","f_entity_wind_bearing":"Vindretning (grader eller N, NØ …)","f_entity_temp_in":"Innetemperatur","f_entity_hum_in":"Luftfuktighet inne","f_entity_extra":"Ekstra verdi (varmeindeks, duggpunkt, UV …)","f_extra_label":"Etikett for ekstra verdi","f_entity_rain_day":"Regn per dag","f_entity_rain_rate":"Regnintensitet","f_entity_graph":"24-timers graf (sensor)","f_entity_ticker":"Løpetekst (sensor eller input_text)","f_backlight":"Bakgrunnsbelyst LCD (oransje)","f_show_name":"Vis navnet","f_pressure_unit":"Trykkenhet (hPa, inHg, mmHg)","f_rain_from_forecast":"Regn fra værmeldingen (ingen regnmåler)","f_extra_calc":"Beregn varmeindeksen (ingen ekstra sensor)","f_hide_keys":"Skjul sideknappene (større skjerm)","f_wind_trend":"Dominerende vind siste time (hule piler)"},"nl":{"name":"Weerstation","wind":"Wind","extra":"Hitte-index","f_entity_weather":"Weerentiteit (lokaal station of web)","f_entity_temp_out":"Buitentemperatuur","f_entity_hum_out":"Buitenvochtigheid","f_entity_pressure":"Druk (barometer, trend over 3 u)","f_entity_wind_speed":"Windsnelheid","f_entity_wind_bearing":"Windrichting (graden of N, NE…)","f_entity_temp_in":"Binnentemperatuur","f_entity_hum_in":"Binnenvochtigheid","f_entity_extra":"Extra waarde (hitte-index, dauwpunt, UV…)","f_extra_label":"Label van de extra waarde","f_entity_rain_day":"Regen per dag","f_entity_rain_rate":"Regenintensiteit","f_entity_graph":"24 h-grafiek (sensor)","f_entity_ticker":"Tickertekst (sensor of input_text)","f_backlight":"LCD met achtergrondverlichting (oranje)","f_show_name":"Naam tonen","f_pressure_unit":"Drukeenheid (hPa, inHg, mmHg)","f_rain_from_forecast":"Regen uit de weersverwachting (geen regenmeter)","f_extra_calc":"Hitte-index berekenen (geen extra sensor)","f_hide_keys":"Zijknoppen verbergen (groter scherm)","f_wind_trend":"Overheersende winden van het laatste uur (holle pijlen)"},"pl":{"name":"Stacja pogodowa","wind":"Wiatr","extra":"Indeks ciepła","f_entity_weather":"Encja pogody (stacja lokalna lub internet)","f_entity_temp_out":"Temperatura zewnętrzna","f_entity_hum_out":"Wilgotność zewnętrzna","f_entity_pressure":"Ciśnienie (barometr, trend z 3 h)","f_entity_wind_speed":"Prędkość wiatru","f_entity_wind_bearing":"Kierunek wiatru (stopnie lub N, NE…)","f_entity_temp_in":"Temperatura wewnętrzna","f_entity_hum_in":"Wilgotność wewnętrzna","f_entity_extra":"Dodatkowa wartość (wskaźnik ciepła, punkt rosy, UV…)","f_extra_label":"Etykieta dodatkowej wartości","f_entity_rain_day":"Opad dzienny","f_entity_rain_rate":"Intensywność opadu","f_entity_graph":"Wykres 24 h (czujnik)","f_entity_ticker":"Tekst przewijany (czujnik lub input_text)","f_backlight":"Podświetlany wyświetlacz LCD (pomarańczowy)","f_show_name":"Pokaż nazwę","f_pressure_unit":"Jednostka ciśnienia (hPa, inHg, mmHg)","f_rain_from_forecast":"Opad z prognozy pogody (bez deszczomierza)","f_extra_calc":"Oblicz wskaźnik ciepła (bez dodatkowego czujnika)","f_hide_keys":"Ukryj przyciski boczne (większy ekran)","f_wind_trend":"Dominujące wiatry z ostatniej godziny (puste strzałki)"},"pt-BR":{"name":"Estação meteorológica","wind":"Vento","extra":"Índice de calor","f_entity_weather":"Entidade meteorológica (estação local ou web)","f_entity_temp_out":"Temperatura exterior","f_entity_hum_out":"Umidade exterior","f_entity_pressure":"Pressão (barômetro, tendência em 3 h)","f_entity_wind_speed":"Velocidade do vento","f_entity_wind_bearing":"Direção do vento (graus ou N, NE…)","f_entity_temp_in":"Temperatura interior","f_entity_hum_in":"Umidade interior","f_entity_extra":"Valor à escolha (índice de calor, ponto de orvalho, UV…)","f_extra_label":"Nome do valor à escolha","f_entity_rain_day":"Chuva do dia","f_entity_rain_rate":"Intensidade da chuva","f_entity_graph":"Gráfico 24 h (sensor)","f_entity_ticker":"Texto do letreiro (sensor ou input_text)","f_backlight":"LCD retroiluminado (laranja)","f_show_name":"Mostrar o nome","f_pressure_unit":"Unidade de pressão (hPa, inHg, mmHg)","f_rain_from_forecast":"Chuva a partir da previsão meteorológica (sem pluviômetro)","f_extra_calc":"Calcular o índice de calor (sem sensor)","f_hide_keys":"Ocultar os botões laterais (tela maior)","f_wind_trend":"Ventos dominantes da última hora (setas vazadas)"},"pt-PT":{"name":"Estação meteorológica","wind":"Vento","extra":"Índice de calor","f_entity_weather":"Entidade meteorológica (estação local ou web)","f_entity_temp_out":"Temperatura exterior","f_entity_hum_out":"Humidade exterior","f_entity_pressure":"Pressão (barómetro, tendência em 3 h)","f_entity_wind_speed":"Velocidade do vento","f_entity_wind_bearing":"Direção do vento (graus ou N, NE…)","f_entity_temp_in":"Temperatura interior","f_entity_hum_in":"Humidade interior","f_entity_extra":"Valor à escolha (índice de calor, ponto de orvalho, UV…)","f_extra_label":"Nome do valor à escolha","f_entity_rain_day":"Chuva do dia","f_entity_rain_rate":"Intensidade da chuva","f_entity_graph":"Gráfico 24 h (sensor)","f_entity_ticker":"Texto do letreiro (sensor ou input_text)","f_backlight":"LCD retroiluminado (laranja)","f_show_name":"Mostrar o nome","f_pressure_unit":"Unidade de pressão (hPa, inHg, mmHg)","f_rain_from_forecast":"Chuva a partir da previsão meteorológica (sem pluviómetro)","f_extra_calc":"Calcular o índice de calor (sem sensor)","f_hide_keys":"Ocultar os botões laterais (ecrã maior)","f_wind_trend":"Ventos dominantes da última hora (setas vazadas)"},"ro":{"name":"Stație meteo","wind":"Vânt","extra":"Indice de căldură","f_entity_weather":"Entitate meteo (stație locală sau web)","f_entity_temp_out":"Temperatura exterioară","f_entity_hum_out":"Umiditatea exterioară","f_entity_pressure":"Presiune (barometru, tendință pe 3 h)","f_entity_wind_speed":"Viteza vântului","f_entity_wind_bearing":"Direcția vântului (grade sau N, NE…)","f_entity_temp_in":"Temperatura interioară","f_entity_hum_in":"Umiditatea interioară","f_entity_extra":"Valoare suplimentară (indice de căldură, punct de rouă, UV…)","f_extra_label":"Eticheta valorii suplimentare","f_entity_rain_day":"Ploaie zilnică","f_entity_rain_rate":"Intensitatea ploii","f_entity_graph":"Grafic pe 24 h (senzor)","f_entity_ticker":"Text derulant (senzor sau input_text)","f_backlight":"LCD iluminat (portocaliu)","f_show_name":"Afișează numele","f_pressure_unit":"Unitatea presiunii (hPa, inHg, mmHg)","f_rain_from_forecast":"Ploaie din prognoza meteo (fără pluviometru)","f_extra_calc":"Calculează indicele de căldură (fără senzor suplimentar)","f_hide_keys":"Ascunde butoanele laterale (ecran mai mare)","f_wind_trend":"Vânturile dominante din ultima oră (săgeți goale)"},"ru":{"name":"Метеостанция","wind":"Ветер","extra":"Индекс жары","f_entity_weather":"Сущность погоды (локальная станция или сеть)","f_entity_temp_out":"Уличная температура","f_entity_hum_out":"Уличная влажность","f_entity_pressure":"Давление (барометр, тренд за 3 ч)","f_entity_wind_speed":"Скорость ветра","f_entity_wind_bearing":"Направление ветра (градусы или С, СВ…)","f_entity_temp_in":"Температура в помещении","f_entity_hum_in":"Влажность в помещении","f_entity_extra":"Доп. значение (индекс тепла, точка росы, УФ…)","f_extra_label":"Подпись доп. значения","f_entity_rain_day":"Осадки за день","f_entity_rain_rate":"Интенсивность осадков","f_entity_graph":"График за 24 ч (сенсор)","f_entity_ticker":"Бегущая строка (sensor или input_text)","f_backlight":"Подсветка ЖК-дисплея (оранжевая)","f_show_name":"Показать название","f_pressure_unit":"Единица давления (hPa, inHg, mmHg)","f_rain_from_forecast":"Осадки из прогноза погоды (без осадкомера)","f_extra_calc":"Рассчитать индекс тепла (без доп. сенсора)","f_hide_keys":"Скрыть боковые кнопки (экран крупнее)","f_wind_trend":"Преобладающие ветры за последний час (контурные стрелки)"},"sr":{"name":"Метеоролошка станица","wind":"Ветар","extra":"Топлотни индекс","f_entity_weather":"Ентитет временске прогнозе (локална станица или веб)","f_entity_temp_out":"Спољна температура","f_entity_hum_out":"Спољна влажност","f_entity_pressure":"Притисак (барометар, тренд за 3 h)","f_entity_wind_speed":"Брзина ветра","f_entity_wind_bearing":"Смер ветра (степени или N, NE…)","f_entity_temp_in":"Унутрашња температура","f_entity_hum_in":"Унутрашња влажност","f_entity_extra":"Додатна вредност (топлотни индекс, тачка росе, UV…)","f_extra_label":"Ознака додатне вредности","f_entity_rain_day":"Дневна киша","f_entity_rain_rate":"Интензитет кише","f_entity_graph":"Графикон за 24 h (сензор)","f_entity_ticker":"Текст који се помера (сензор или input_text)","f_backlight":"LCD са позадинским осветљењем (наранџасто)","f_show_name":"Прикажи назив","f_pressure_unit":"Јединица притиска (hPa, inHg, mmHg)","f_rain_from_forecast":"Киша из временске прогнозе (без кишомера)","f_extra_calc":"Израчунај топлотни индекс (без додатног сензора)","f_hide_keys":"Сакриј бочну дугмад (већи екран)","f_wind_trend":"Преовлађујући ветрови у последњем сату (празне стрелице)"},"sr-Latn":{"name":"Meteorološka stanica","wind":"Vetar","extra":"Toplotni indeks","f_entity_weather":"Entitet vremenske prognoze (lokalna stanica ili veb)","f_entity_temp_out":"Spoljna temperatura","f_entity_hum_out":"Spoljna vlažnost","f_entity_pressure":"Pritisak (barometar, trend za 3 h)","f_entity_wind_speed":"Brzina vetra","f_entity_wind_bearing":"Smer vetra (stepeni ili N, NE…)","f_entity_temp_in":"Unutrašnja temperatura","f_entity_hum_in":"Unutrašnja vlažnost","f_entity_extra":"Dodatna vrednost (toplotni indeks, tačka rose, UV…)","f_extra_label":"Oznaka dodatne vrednosti","f_entity_rain_day":"Dnevna kiša","f_entity_rain_rate":"Intenzitet kiše","f_entity_graph":"Grafikon za 24 h (senzor)","f_entity_ticker":"Tekst koji se pomera (senzor ili input_text)","f_backlight":"LCD sa pozadinskim osvetljenjem (narandžasto)","f_show_name":"Prikaži naziv","f_pressure_unit":"Jedinica pritiska (hPa, inHg, mmHg)","f_rain_from_forecast":"Kiša iz vremenske prognoze (bez kišomera)","f_extra_calc":"Izračunaj toplotni indeks (bez dodatnog senzora)","f_hide_keys":"Sakrij bočnu dugmad (veći ekran)","f_wind_trend":"Preovlađujući vetrovi u poslednjem satu (prazne strelice)"},"sv":{"name":"Väderstation","wind":"Vind","extra":"Värmeindex","f_entity_weather":"Väderentitet (lokal station eller webb)","f_entity_temp_out":"Utomhustemperatur","f_entity_hum_out":"Utomhusluftfuktighet","f_entity_pressure":"Tryck (barometer, trend över 3 h)","f_entity_wind_speed":"Vindhastighet","f_entity_wind_bearing":"Vindriktning (grader eller N, NO…)","f_entity_temp_in":"Inomhustemperatur","f_entity_hum_in":"Inomhusluftfuktighet","f_entity_extra":"Extra värde (värmeindex, daggpunkt, UV…)","f_extra_label":"Etikett för extra värde","f_entity_rain_day":"Daglig nederbörd","f_entity_rain_rate":"Regnmängd","f_entity_graph":"24 h-graf (sensor)","f_entity_ticker":"Löptext (sensor eller input_text)","f_backlight":"Bakgrundsbelyst LCD (orange)","f_show_name":"Visa namnet","f_pressure_unit":"Tryckenhet (hPa, inHg, mmHg)","f_rain_from_forecast":"Regn från väderprognosen (ingen regnmätare)","f_extra_calc":"Beräkna värmeindex (ingen extra sensor)","f_hide_keys":"Dölj sidoknapparna (större skärm)","f_wind_trend":"Dominerande vindar senaste timmen (ihåliga pilar)"},"tr":{"name":"Hava istasyonu","wind":"Rüzgar","extra":"Isı indeksi","f_entity_weather":"Hava durumu varlığı (yerel istasyon veya web)","f_entity_temp_out":"Dış sıcaklık","f_entity_hum_out":"Dış nem","f_entity_pressure":"Basınç (barometre, 3 saatlik eğilim)","f_entity_wind_speed":"Rüzgar hızı","f_entity_wind_bearing":"Rüzgar yönü (derece veya N, NE…)","f_entity_temp_in":"İç sıcaklık","f_entity_hum_in":"İç nem","f_entity_extra":"Ek değer (ısı indeksi, çiğ noktası, UV…)","f_extra_label":"Ek değer etiketi","f_entity_rain_day":"Günlük yağış","f_entity_rain_rate":"Yağış yoğunluğu","f_entity_graph":"24 sa grafik (sensör)","f_entity_ticker":"Kayan metin (sensor veya input_text)","f_backlight":"Arkadan aydınlatmalı LCD (turuncu)","f_show_name":"Adı göster","f_pressure_unit":"Basınç birimi (hPa, inHg, mmHg)","f_rain_from_forecast":"Hava tahmininden yağış (yağmur ölçer yok)","f_extra_calc":"Isı indeksini hesapla (ek sensör yok)","f_hide_keys":"Yan düğmeleri gizle (daha büyük ekran)","f_wind_trend":"Son 1 saatin hakim rüzgarları (içi boş oklar)"},"uk":{"name":"Метеостанція","wind":"Вітер","extra":"Індекс спеки","f_entity_weather":"Сутність погоди (локальна станція або інтернет)","f_entity_temp_out":"Температура надворі","f_entity_hum_out":"Вологість надворі","f_entity_pressure":"Тиск (барометр, тенденція за 3 год)","f_entity_wind_speed":"Швидкість вітру","f_entity_wind_bearing":"Напрям вітру (градуси або N, NE…)","f_entity_temp_in":"Температура в приміщенні","f_entity_hum_in":"Вологість у приміщенні","f_entity_extra":"Додаткове значення (індекс спеки, точка роси, УФ…)","f_extra_label":"Підпис додаткового значення","f_entity_rain_day":"Опади за добу","f_entity_rain_rate":"Інтенсивність дощу","f_entity_graph":"Графік за 24 год (датчик)","f_entity_ticker":"Текст бігового рядка (sensor або input_text)","f_backlight":"ЖК-дисплей з підсвічуванням (помаранчевий)","f_show_name":"Показувати назву","f_pressure_unit":"Одиниця тиску (hPa, inHg, mmHg)","f_rain_from_forecast":"Дощ за прогнозом погоди (без дощоміра)","f_extra_calc":"Обчислювати індекс спеки (без додаткового датчика)","f_hide_keys":"Приховати бічні кнопки (більший екран)","f_wind_trend":"Переважні вітри за останню годину (порожні стрілки)"}};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const fin = (v) => typeof v === 'number' && Number.isFinite(v);

  const CSS = `
:host{display:block;height:100%}ha-card{height:100%;box-sizing:border-box;display:block;padding:10px 12px 12px;overflow:hidden}
.head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 8px;margin-bottom:4px}
.head.hide{display:none}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
svg{display:block;width:100%;max-width:calc(440px * var(--illus-scale,1));height:auto;margin:0 auto;cursor:pointer}
svg.compact{max-width:calc(600px * var(--illus-scale,1))}
.lcdtxt{font-family:"Arial Narrow",Arial,Roboto,sans-serif;font-weight:700;fill:var(--ink)}
.seg{fill:var(--ink)}.ghost{fill:var(--ink);opacity:.07}
.tick{animation:wsticker var(--dur,14s) linear infinite}
.rainy .umb{opacity:1}.umb{opacity:0;transition:opacity .4s}
.noanim .tick{animation:none}
@keyframes wsticker{0%{transform:translateX(0)}100%{transform:translateX(var(--dx,-200px))}}
`;

  // chiffres 7 segments (penchés comme sur un écran LCD) : segments éteints en filigrane, allumés en encre ; ':' '.' '/' '-' gérés
  const SEG = { 0: 'abcdef', 1: 'bc', 2: 'abdeg', 3: 'abcdg', 4: 'bcfg', 5: 'acdfg', 6: 'acdefg', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg', '-': 'g', ' ': '' };
  const poly = (pts) => `M${pts.map((p) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join('L')}Z`;
  const digitPaths = (x, w, h, t) => {
    const g = t * 0.14, hh = h / 2;
    const hb = (yc) => poly([[x + t * 0.5 + g, yc], [x + t + g, yc - t / 2], [x + w - t - g, yc - t / 2], [x + w - t * 0.5 - g, yc], [x + w - t - g, yc + t / 2], [x + t + g, yc + t / 2]]);
    const vb = (xc, y0, y1) => poly([[xc, y0], [xc + t / 2, y0 + t / 2], [xc + t / 2, y1 - t / 2], [xc, y1], [xc - t / 2, y1 - t / 2], [xc - t / 2, y0 + t / 2]]);
    return { a: hb(t / 2), g: hb(hh), d: hb(h - t / 2), f: vb(x + t / 2, t * 0.5 + g, hh - g), b: vb(x + w - t / 2, t * 0.5 + g, hh - g), e: vb(x + t / 2, hh + g, h - t * 0.5 - g), c: vb(x + w - t / 2, hh + g, h - t * 0.5 - g) };
  };
  // nombre aligné à droite sur xr ; (y, h) = haut et hauteur des chiffres ; w = largeur d'un chiffre
  const seg7 = (txt, xr, y, h, w, lean = 7) => {
    const t = Math.max(1.2, w * 0.2), gap = w * 0.22, s = String(txt);
    const widthOf = (ch) => (ch === '.' || ch === ':' ? t * 1.6 : ch === '/' ? w * 0.6 : w);
    const tw = [...s].reduce((a, ch) => a + widthOf(ch) + gap, -gap);
    let x = 0, out = '';
    for (const ch of s) {
      const cw = widthOf(ch);
      if (ch === '.') out += `<rect class="seg" x="${(x + cw / 2 - t * 0.55).toFixed(2)}" y="${(h - t * 1.1).toFixed(2)}" width="${(t * 1.1).toFixed(2)}" height="${(t * 1.1).toFixed(2)}"/>`;
      else if (ch === ':') out += `<rect class="seg" x="${(x + cw / 2 - t * 0.55).toFixed(2)}" y="${(h * 0.28).toFixed(2)}" width="${(t * 1.1).toFixed(2)}" height="${(t * 1.1).toFixed(2)}"/><rect class="seg" x="${(x + cw / 2 - t * 0.55).toFixed(2)}" y="${(h * 0.66).toFixed(2)}" width="${(t * 1.1).toFixed(2)}" height="${(t * 1.1).toFixed(2)}"/>`;
      else if (ch === '/') out += `<path class="seg" d="M${(x + cw * 0.15).toFixed(2)} ${h}L${(x + cw * 0.85).toFixed(2)} 0" stroke="var(--ink)" stroke-width="${(t * 0.8).toFixed(2)}"/>`;
      else {
        const P = digitPaths(x, cw, h, t), on = SEG[ch] ?? '';
        out += Object.keys(P).map((k) => `<path class="${on.includes(k) ? 'seg' : 'ghost'}" d="${P[k]}"/>`).join('');
      }
      x += cw + gap;
    }
    const x0 = xr - tw + h * Math.tan(lean * Math.PI / 180) * 0.5;
    return `<g transform="translate(${x0.toFixed(2)} ${y}) skewX(${-lean})">${out}</g>`;
  };

  // icônes de prévision (traits de l'encre LCD), centrées sur (0,0), environ 30 × 22
  const CLOUD = '<path d="M-9 6h17a5.5 5.5 0 0 0 0-11 7.5 7.5 0 0 0-14-1.5A5.5 5.5 0 0 0-9 6z" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/>';
  const SUN = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="var(--ink)" stroke-width="1.6"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return `<path d="M${(x + c * (r + 2)).toFixed(1)} ${(y + s * (r + 2)).toFixed(1)}L${(x + c * (r + 5)).toFixed(1)} ${(y + s * (r + 5)).toFixed(1)}" stroke="var(--ink)" stroke-width="1.4" stroke-linecap="round"/>`; }).join('')}`;
  const ICON = (cond) => {
    const c = String(cond || '').toLowerCase();
    if (/sunny|clear/.test(c)) return SUN(0, 0, 5.5);
    if (/partly/.test(c)) return `${SUN(-6, -4, 4)}<g transform="translate(3 3) scale(.85)">${CLOUD}</g>`;
    if (/pour|rain/.test(c)) return `<g transform="translate(0 -4)">${CLOUD}</g>${[-6, 0, 6].map((x) => `<path d="M${x} 6l-2 5" stroke="var(--ink)" stroke-width="1.5" stroke-linecap="round"/>`).join('')}`;
    if (/snow|hail/.test(c)) return `<g transform="translate(0 -4)">${CLOUD}</g>${[-6, 0, 6].map((x) => `<circle cx="${x}" cy="9" r="1.3" fill="var(--ink)"/>`).join('')}`;
    if (/lightning|storm/.test(c)) return `<g transform="translate(0 -4)">${CLOUD}</g><path d="M1 3l-4 6h3l-2 5 5-7h-3z" fill="var(--ink)"/>`;
    if (/fog/.test(c)) return [-4, 0, 4].map((y) => `<path d="M-10 ${y}h20" stroke="var(--ink)" stroke-width="1.5" stroke-linecap="round"/>`).join('');
    if (/cloud/.test(c)) return CLOUD;
    return `${SUN(-6, -4, 4)}<g transform="translate(3 3) scale(.85)">${CLOUD}</g>`;
  };
  // phase de la lune (0 = nouvelle, 0,5 = pleine) calculée à partir de la date
  const moonPhase = (d = new Date()) => { const syn = 29.530588853, ref = Date.UTC(2000, 0, 6, 18, 14); return (((d.getTime() - ref) / 864e5) % syn + syn) % syn / syn; };
  const MOON = (cx, cy, r, p) => {
    const lit = p <= 0.5, k = Math.cos(2 * Math.PI * p), rx = Math.abs(k) * r, side = lit ? 1 : 0;
    // partie éclairée (en encre) : demi-disque d'un côté + ellipse du terminateur
    const half = `M${cx} ${cy - r}A${r} ${r} 0 0 ${side} ${cx} ${cy + r}`;
    const term = `A${rx.toFixed(2)} ${r} 0 0 ${lit === (k > 0) ? 0 : 1} ${cx} ${cy - r}`; // terminateur : du côté éclairé en croissant (k > 0), de l'autre en gibbeuse
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--ink)" stroke-width=".8" opacity=".5"/><path d="${half}${term}Z" fill="var(--ink)"/>`;
  };
  // pression : facteur de conversion vers l'hPa selon l'unité d'origine
  const PF = { hpa: 1, mbar: 1, kpa: 10, pa: 0.01, inhg: 33.8639, mmhg: 1.33322, psi: 68.9476 };
  const pfac = (u) => PF[String(u || '').toLowerCase().replace(/\s/g, '')];
  // indice de chaleur (formule de Rothfusz/NWS) : en dessous de ~27 °C il n'a pas de sens, la console affiche alors la température
  const heatIndex = (t, rh, unit) => {
    if (!fin(t) || !fin(rh)) return NaN;
    const f = /f/i.test(unit) ? t : t * 1.8 + 32;
    let hi = f;
    if (f >= 80) {
      hi = -42.379 + 2.04901523 * f + 10.14333127 * rh - 0.22475541 * f * rh - 0.00683783 * f * f - 0.05481717 * rh * rh + 0.00122874 * f * f * rh + 0.00085282 * f * rh * rh - 0.00000199 * f * f * rh * rh;
      if (rh < 13 && f <= 112) hi -= ((13 - rh) / 4) * Math.sqrt((17 - Math.abs(f - 95)) / 17);
      else if (rh > 85 && f <= 87) hi += ((rh - 85) / 10) * ((87 - f) / 5);
    }
    return /f/i.test(unit) ? hi : (hi - 32) / 1.8;
  };
  const CARD = { N: 0, NNE: 22.5, NE: 45, ENE: 67.5, E: 90, ESE: 112.5, SE: 135, SSE: 157.5, S: 180, SSW: 202.5, SW: 225, WSW: 247.5, W: 270, WNW: 292.5, NW: 315, NNW: 337.5, O: 270, NO: 315, SO: 225, ONO: 292.5, OSO: 247.5, NNO: 337.5, SSO: 202.5 };

  class ApplianceWeatherStationCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        entity_pressure: 'sensor@atmospheric_pressure!absolute;sensor@pressure!absolute', entity_wind_speed: 'sensor@wind_speed!gust|max|avg|average|lull;sensor@wind_speed:wind_speed|wind_avg',
        entity_wind_bearing: 'sensor@wind_direction!gust|avg|average', entity_temp_out: 'sensor@temperature:outdoor_temperature|air_temperature|temperature_outdoor!indoor',
        entity_hum_out: 'sensor@humidity:outdoor_humidity|humidity_outdoor|relative_humidity!indoor', entity_temp_in: 'sensor@temperature:indoor_temperature',
        entity_hum_in: 'sensor@humidity:indoor_humidity', entity_rain_day: 'sensor@precipitation:sum_rain_24|precip_accum_local_day|daily_rain|precipitation_today|rain_day',
        entity_rain_rate: 'sensor@precipitation_intensity',
      };
    }
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {});
      return { entity_weather: ids.find((i) => i.startsWith('weather.')) || '' };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { backlight: true, show_name: true, ...c };
      this._built = false; this._histAt = 0;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    connectedCallback() { this._tick = setInterval(() => { if (this._hass && this._c) this._render(); }, 30000); }
    disconnectedCallback() { clearInterval(this._tick); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 12, min_columns: 6, rows: 'auto', min_rows: 2 }; }

    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    // texte du bandeau : dans la langue de Home Assistant, comme la prévision traduite par HA (sinon « CLOUDY · VENT 5 KM/H » mélange deux langues)
    _tHa(k) { const L = window.applianceLang(T, {}, this._hass); return (T[L] || {})[k] ?? T.en[k] ?? k; }
    _l(k, d) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : d; }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass.states[id]; }
    _ok(s) { return !!s && !/^(unavailable|unknown)$/i.test(String(s.state)); }
    _num(id) { const s = this._st(id); if (!this._ok(s)) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return Number.isFinite(v) ? v : NaN; }
    _unit(id, d) { const s = this._st(id); return String((s && s.attributes && s.attributes.unit_of_measurement) || d || ''); }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }

    // une mesure : capteur séparé s'il est renseigné, sinon attribut de l'entité weather.*
    _m(opt, attr, unitAttr, dflt) {
      const c = this._c;
      if (c[opt]) return { v: this._num(c[opt]), u: this._unit(c[opt], dflt) };
      const w = this._st(c.entity_weather), a = (w && w.attributes) || {};
      const v = parseFloat(a[attr]);
      return { v: Number.isFinite(v) ? v : NaN, u: String(a[unitAttr] || dflt || '') };
    }
    // direction en degrés depuis un nombre ou un point cardinal (N, NE…)
    _deg(raw) { const n = parseFloat(raw); if (Number.isFinite(n)) return n; const k = String(raw || '').toUpperCase().trim(); return k in CARD ? CARD[k] : NaN; }
    // vents dominants : fenêtre glissante d'1 h découpée en 6 périodes de 10 min ; pour chacune, le secteur (parmi 16) le plus souvent visé,
    // pondéré par la durée, quand le vent souffle (vitesse > 0). Les points viennent de l'historique (capteurs) et des valeurs vues en direct.
    _live(bear, spd) {
      const L = this._wl = this._wl || [], now = Date.now(), last = L[L.length - 1];
      if (fin(bear) && (!last || last.d !== bear || last.s !== (fin(spd) ? spd : null) || now - last.t > 60000)) L.push({ t: now, d: bear, s: fin(spd) ? spd : null });
      while (L.length && L[0].t < now - 2 * 3600e3) L.shift();
    }
    _dominant() {
      const c = this._c, B = 600e3, end = Math.floor(Date.now() / B) * B, HOLD = 20 * 60e3, H = this._hist || {};
      const sp = (H[c.entity_wind_speed] || []);
      // timeline : historique de la direction puis valeurs vues en direct plus récentes
      const hb = (H[c.entity_wind_bearing] || []).map((x) => ({ t: x.t, d: x.v })), lastH = hb.length ? hb[hb.length - 1].t : 0;
      const T = [...hb, ...(this._wl || []).filter((x) => x.t > lastH)].sort((a, b) => a.t - b.t);
      const speedAt = (t, live) => { if (live != null) return live; let v = null; for (const x of sp) { if (x.t <= t) v = x.v; else break; } return v; };
      const out = [];
      for (let i = 0; i < 6; i++) {
        const a = end - (6 - i) * B, b = a + B, wgt = new Array(16).fill(0);
        T.forEach((p, k) => {
          const e = Math.min(k + 1 < T.length ? T[k + 1].t : Infinity, p.t + HOLD), st = Math.max(p.t, a), en = Math.min(e, b);
          if (en <= st) return;
          const v = speedAt(st, p.s); if (v != null && !(v > 0)) return;
          wgt[Math.round((((p.d % 360) + 360) % 360) / 22.5) % 16] += en - st;
        });
        const m = Math.max(...wgt); if (m > 0) out.push(wgt.indexOf(m));
      }
      return [...new Set(out)];
    }
    _bearing() {
      const c = this._c, raw = c.entity_wind_bearing ? (this._st(c.entity_wind_bearing) || {}).state : ((this._st(c.entity_weather) || {}).attributes || {}).wind_bearing;
      const n = parseFloat(raw); if (Number.isFinite(n)) return n;
      const k = String(raw || '').toUpperCase().trim(); return k in CARD ? CARD[k] : NaN;
    }

    // historique : 24 h pour le mini graphique, 3 h pour la tendance du baromètre (rafraîchi toutes les 10 min)
    _loadHist() {
      const h = this._hass, c = this._c, gid = c.entity_graph || c.entity_temp_out, ids = [...new Set([gid, c.entity_pressure, c.wind_trend === false ? '' : c.entity_wind_bearing, c.wind_trend === false ? '' : c.entity_wind_speed].filter(Boolean))];
      if (!ids.length || this._histBusy || Date.now() - this._histAt < 10 * 60000 || !h || typeof h.callWS !== 'function') return;
      this._histBusy = true; this._histAt = Date.now();
      const end = Date.now(), start = end - 24 * 3600e3;
      h.callWS({ type: 'history/history_during_period', start_time: new Date(start).toISOString(), end_time: new Date(end).toISOString(), entity_ids: ids, minimal_response: true, no_attributes: true, significant_changes_only: false })
        .then((r) => {
          const out = {};
          ids.forEach((id) => { out[id] = ((r && r[id]) || []).map((p) => ({ t: (p.lu ?? p.lc) * 1000, v: id === c.entity_wind_bearing ? this._deg(p.s) : parseFloat(p.s) })).filter((p) => fin(p.v) && fin(p.t)); });
          this._hist = out;
        }).catch(() => { this._hist = null; })
        .finally(() => { this._histBusy = false; if (this._hass) this._render(); });
    }
    // pluie sans pluviomètre : précipitations des prévisions de l'entité météo (service weather.get_forecasts), rafraîchies toutes les 30 min
    _loadFc() {
      const h = this._hass, c = this._c;
      if (c.rain_from_forecast === false || !c.entity_weather || (c.entity_rain_day && c.entity_rain_rate) || this._fcBusy || Date.now() - (this._fcAt || 0) < 30 * 60000 || !h || typeof h.callWS !== 'function') return;
      this._fcBusy = true; this._fcAt = Date.now();
      const get = (type) => h.callWS({ type: 'call_service', domain: 'weather', service: 'get_forecasts', service_data: { type }, target: { entity_id: c.entity_weather }, return_response: true })
        .then((r) => ((r && r.response && r.response[c.entity_weather]) || {}).forecast || []).catch(() => []);
      Promise.all([get('daily'), get('hourly')]).then(([d, hr]) => {
        const day = new Date().toDateString(), now = Date.now();
        const dd = d.find((x) => new Date(x.datetime).toDateString() === day) || d[0], hh = hr.find((x) => new Date(x.datetime).getTime() > now - 3600e3) || hr[0];
        const n = (x) => { const v = x && parseFloat(x.precipitation); return Number.isFinite(v) ? v : NaN; };
        this._fc = { day: n(dd), rate: n(hh) };
      }).finally(() => { this._fcBusy = false; if (this._hass) this._render(); });
    }
    // tendance du baromètre sur 3 h : -2 (baisse rapide) … +2 (hausse rapide)
    _trend(p) {
      const H = (this._hist && this._hist[this._c.entity_pressure]) || [];
      if (!fin(p) || !H.length) return null;
      const t0 = Date.now() - 3 * 3600e3, old = H.find((x) => x.t >= t0) || H[0];
      const d = p - old.v * (pfac(this._unit(this._c.entity_pressure, 'hPa')) || 1); // p et la tendance sont en hPa
      return d > 2 ? 2 : d > 0.5 ? 1 : d < -2 ? -2 : d < -0.5 ? -1 : 0;
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${CSS}</style><ha-card><div class="head" id="wshead"><div class="title" id="wstitle"></div></div><div id="wsart"></div></ha-card>`;
      window.applianceBindIllus(this, root.getElementById('wsart'), () => this._more(this._c.entity_weather || this._c.entity_temp_out));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    _render() {
      if (!this._built) this._build();
      this._loadHist(); this._loadFc();
      const c = this._c, r = this._root, hass = this._hass, loc = window.applianceLocale(c, hass);
      const f = (v, d) => (fin(v) ? v.toFixed(d) : '--');
      const w = this._st(c.entity_weather), cond = w ? String(w.state) : '';
      const tOut = this._m('entity_temp_out', 'temperature', 'temperature_unit', '°C'), hOut = this._m('entity_hum_out', 'humidity', '', '%');
      const pr = this._m('entity_pressure', 'pressure', 'pressure_unit', 'hPa'), ws = this._m('entity_wind_speed', 'wind_speed', 'wind_speed_unit', 'km/h');
      const ps = String(c.pressure_unit || '').replace(/\s/g, '').toLowerCase(), pd = { hpa: 'hPa', inhg: 'inHg', mmhg: 'mmHg' }[ps], pfs = pfac(pr.u);
      let prHpa = fin(pr.v) && pfs ? pr.v * pfs : pr.v; // pression en hPa, pour la tendance
      if (pd && pfs && fin(pr.v)) { pr.v = prHpa / pfac(pd); pr.u = pd; }
      const tIn = { v: this._num(c.entity_temp_in), u: this._unit(c.entity_temp_in, '°C') }, hIn = { v: this._num(c.entity_hum_in), u: '%' };
      const ex = { v: this._num(c.entity_extra), u: this._unit(c.entity_extra, '') };
      let rd = { v: this._num(c.entity_rain_day), u: this._unit(c.entity_rain_day, 'mm') }, rr = { v: this._num(c.entity_rain_rate), u: this._unit(c.entity_rain_rate, 'mm/h') };
      let rdOk = !!c.entity_rain_day, rrOk = !!c.entity_rain_rate;
      if (c.rain_from_forecast !== false && c.entity_weather) {
        const wa = (w && w.attributes) || {}, fc = this._fc || {}, pa = parseFloat(wa.precipitation);
        if (!rdOk && fin(fc.day)) { rd = { v: fc.day, u: 'mm' }; rdOk = true; }
        if (!rrOk) { const v = fin(fc.rate) ? fc.rate : pa; if (fin(v)) { rr = { v, u: 'mm/h' }; rrOk = true; } }
      }
      // indice de chaleur calculé s'il n'y a pas de capteur « valeur au choix » (extra_calc: false pour le désactiver)
      if (!c.entity_extra && c.extra_calc !== false && fin(tOut.v) && fin(hOut.v)) ex.v = heatIndex(tOut.v, hOut.v, tOut.u), ex.u = tOut.u;
      const exOk = !!c.entity_extra || fin(ex.v);
      const bear = this._bearing(), trend = this._trend(prHpa);
      this._live(bear, ws.v); const dom = c.wind_trend === false ? [] : this._dominant();
      const raining = (rrOk && fin(rr.v) && rr.v > 0) || /rain|pour/.test(cond);
      this._card.className = `${raining ? 'rainy' : ''}${c.animations === false ? ' noanim' : ''}`;
      r.getElementById('wstitle').textContent = c.name || this._t('name');
      r.getElementById('wshead').classList.toggle('hide', c.show_name === false);
      const now = new Date(), h12 = !/^(fr|de|es|it|pt|nl|da|nb|cs|hu|pl|ro|ru|uk|sr)/i.test(String(loc || ''));
      let hh = now.getHours(); const ampm = h12 ? (hh >= 12 ? 'pm' : 'am') : ''; if (h12) hh = hh % 12 || 12;
      const time = `${hh}:${String(now.getMinutes()).padStart(2, '0')}`, date = h12 ? `${now.getMonth() + 1}/${now.getDate()}` : `${now.getDate()}/${now.getMonth() + 1}`;
      // mini graphique 24 h
      const gid = c.entity_graph || c.entity_temp_out, G = (this._hist && this._hist[gid]) || [];
      let plot = '';
      if (G.length > 1) {
        const t0 = Date.now() - 24 * 3600e3, cols = 24, vals = [];
        for (let i = 0; i < cols; i++) { const a = t0 + i * 3600e3, b = a + 3600e3, s = G.filter((p) => p.t >= a && p.t < b); if (s.length) vals.push([i, s.reduce((x, y) => x + y.v, 0) / s.length]); }
        const vs = vals.map((x) => x[1]), mn = Math.min(...vs), mx = Math.max(...vs), span = mx - mn || 1;
        plot = vals.map(([i, v]) => `<rect class="seg" x="${(38 + i * 2.75).toFixed(1)}" y="${(170 - (v - mn) / span * 26).toFixed(1)}" width="1.9" height="1.9"/>`).join('');
      }
      // bandeau : texte du capteur choisi, sinon la prévision traduite par Home Assistant
      const condTxt = cond ? ((hass.localize && hass.localize(`component.weather.entity_component._.state.${cond}`)) || cond.replace(/-/g, ' ')) : '';
      const ticker = String((c.entity_ticker && (this._st(c.entity_ticker) || {}).state) || [condTxt, fin(ws.v) ? `${this._tHa('wind')} ${f(ws.v, 0)} ${ws.u}` : ''].filter(Boolean).join('  ·  ') || this._t('name')).toUpperCase();
      const lcd = c.backlight === false ? ['#c9cfb7', '#aeb69a'] : ['#f6c46d', '#e7963d'];
      const L = (k, d) => esc(this._l(k, d));
      // pointeur du vent sur la rose
      const bx = 74, by = 95, br = 33, ba = (bear - 90) * Math.PI / 180;
      const hol = dom.map((q) => { const a = (q * 22.5 - 90) * Math.PI / 180, R = br + 0.6, k = 1.3; return `<path d="M${(bx + Math.cos(a) * R).toFixed(1)} ${(by + Math.sin(a) * R).toFixed(1)}l${(Math.cos(a + 2.6) * 7 * k).toFixed(1)} ${(Math.sin(a + 2.6) * 7 * k).toFixed(1)}l${((Math.cos(a - 2.6) - Math.cos(a + 2.6)) * 7 * k).toFixed(1)} ${((Math.sin(a - 2.6) - Math.sin(a + 2.6)) * 7 * k).toFixed(1)}z" fill="none" stroke="var(--ink)" stroke-width=".9" stroke-linejoin="round"/>`; }).join('');
      const ptr = fin(bear) ? `<path d="M${(bx + Math.cos(ba) * (br - 1)).toFixed(1)} ${(by + Math.sin(ba) * (br - 1)).toFixed(1)}l${(Math.cos(ba + 2.6) * 7).toFixed(1)} ${(Math.sin(ba + 2.6) * 7).toFixed(1)}l${(Math.cos(ba - 2.6) * 7 - Math.cos(ba + 2.6) * 7).toFixed(1)} ${(Math.sin(ba - 2.6) * 7 - Math.sin(ba + 2.6) * 7).toFixed(1)}z" fill="var(--ink)"/>` : '';
      const trendArrow = trend == null ? '' : `<g transform="translate(287 82) rotate(${-trend * 30})"><path d="M-7 0h11M1 -3.5l4 3.5-4 3.5" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></g>`;
      const keyL = [['HEAT', 'TEMP'], ['DEW', 'HUM'], ['CHILL', 'WIND'], ['SOLAR', 'RAIN DAY'], ['UV', 'RAIN YR'], ['ET', 'BAR']], keyR = [['LAMPS', '2nd'], ['TIME', 'FORECAST'], ['UNITS', 'GRAPH'], ['CLEAR', 'HI/LOW'], ['SET', 'ALARM'], ['', 'DONE']];
      const key = (x, y, top, txt) => `${top ? `<text x="${x + 20}" y="${y - 2}" text-anchor="middle" font-size="5.4" fill="#86b7e6" font-weight="600">${top}</text>` : ''}<rect x="${x}" y="${y}" width="40" height="10.5" rx="5.25" fill="#1a1f26" stroke="#5d6875" stroke-width=".7"/><text x="${x + 20}" y="${y + 7.6}" text-anchor="middle" font-size="5.6" fill="#e9eef3" font-weight="600">${txt}</text>`;
      const tickW = ticker.length * 6.3, dx = Math.max(0, tickW - 236);
      // hide_keys : écran seul (sans le clavier), plus large à l'écran donc textes plus grands
      const cp = c.hide_keys === true, bw = cp ? 312 : 418; // bord droit du boîtier : 418 avec le clavier, 312 sans
      r.getElementById('wsart').innerHTML = `<svg class="${cp ? 'compact' : ''}" viewBox="0 0 ${cp ? 318 : 424} 262" role="img" aria-label="${esc(c.name || this._t('name'))}" style="--ink:#2a1a0b">
        <defs>
          <linearGradient id="wsbody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c4552"/><stop offset=".55" stop-color="#2a3039"/><stop offset="1" stop-color="#1c2027"/></linearGradient>
          <linearGradient id="wslcd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${lcd[0]}"/><stop offset="1" stop-color="${lcd[1]}"/></linearGradient>
          <radialGradient id="wsglow" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
          <clipPath id="wstk"><rect x="36" y="200" width="250" height="12"/></clipPath>
        </defs>
        <ellipse cx="${cp ? 159 : 212}" cy="256" rx="${cp ? 142 : 190}" ry="5" fill="#000" opacity=".22"/>
        <path d="M24 10H${bw - 18}a18 18 0 0 1 18 18v200a20 20 0 0 1-20 20H26a20 20 0 0 1-20-20V28a18 18 0 0 1 18-18z" fill="url(#wsbody)" stroke="#11151a" stroke-width="1.2"/>
        <path d="M26 13H${bw - 20}" stroke="#fff" stroke-opacity=".12" stroke-width="1.4"/>
        <text x="28" y="27" font-size="12.5" font-weight="800" font-style="italic" fill="#f1f4f7" letter-spacing=".6">DAVIS</text><path d="M72 18h12l-3 9h-12z" fill="none" stroke="#f1f4f7" stroke-width="1.2"/>
        <rect x="20" y="33" width="282" height="190" rx="9" fill="#12161c" stroke="#4b5561" stroke-width="1"/>
        <rect x="27" y="39" width="268" height="178" rx="5" fill="url(#wslcd)"/><rect x="27" y="39" width="268" height="178" rx="5" fill="url(#wsglow)"/>
        <!-- rose des vents -->
        <circle cx="${bx}" cy="${by}" r="${br}" fill="none" stroke="var(--ink)" stroke-width="1.1"/>
        ${Array.from({ length: 16 }, (_, i) => { const a = i * 22.5 * Math.PI / 180, l = i % 4 === 0 ? 5 : 2.6; return `<path d="M${(bx + Math.sin(a) * br).toFixed(1)} ${(by - Math.cos(a) * br).toFixed(1)}L${(bx + Math.sin(a) * (br - l)).toFixed(1)} ${(by - Math.cos(a) * (br - l)).toFixed(1)}" stroke="var(--ink)" stroke-width="1"/>`; }).join('')}
        <text class="lcdtxt" x="${bx}" y="${by - br + 12}" text-anchor="middle" font-size="6.5">N</text><text class="lcdtxt" x="${bx + br - 9}" y="${by + 2.2}" text-anchor="middle" font-size="6.5">E</text>
        <text class="lcdtxt" x="${bx}" y="${by + br - 6}" text-anchor="middle" font-size="6.5">S</text><text class="lcdtxt" x="${bx - br + 9}" y="${by + 2.2}" text-anchor="middle" font-size="6.5">W</text>
        ${hol}${ptr}
        ${seg7(fin(ws.v) ? f(ws.v, 0) : '--', bx + 11, by - 10, 17, 9)}
        <text class="lcdtxt" x="${bx}" y="${by + 16}" text-anchor="middle" font-size="5.6">${esc(ws.u.toUpperCase())}</text>
        <text class="lcdtxt" x="38" y="50" font-size="5.2">${L('wind', 'WIND')}</text>
        <!-- prévision, lune, heure et date -->
        <g transform="translate(132 54)">${ICON(cond)}</g>
        ${MOON(166, 54, 7, moonPhase(now))}
        ${seg7(time, 236, 47, 13, 6.8)}<text class="lcdtxt" x="239" y="59" font-size="6">${ampm}</text>${seg7(date, 287, 47, 13, 6.8)}
        <!-- zone fixe : extérieur et baromètre -->
        <text class="lcdtxt" x="142" y="78" text-anchor="middle" font-size="6.2">${L('temp_out', 'TEMP OUT')}</text><text class="lcdtxt" x="196" y="78" text-anchor="middle" font-size="6.2">${L('hum_out', 'HUM OUT')}</text><text class="lcdtxt" x="252" y="78" text-anchor="middle" font-size="6.2">${L('barometer', 'BAROMETER')}</text>
        ${seg7(f(tOut.v, 1), 158, 82, 19, 9)}<text class="lcdtxt" x="160" y="88" font-size="6.5">${esc(tOut.u)}</text>
        ${seg7(f(hOut.v, 0), 206, 82, 19, 9)}<text class="lcdtxt" x="208" y="100" font-size="7">%</text>
        ${seg7(f(pr.v, pr.v >= 100 ? 0 : 2), 274, 82, 19, 8.6)}<text class="lcdtxt" x="275" y="100" font-size="5.5">${esc(pr.u)}</text>
        ${trendArrow}
        <!-- zone variable : intérieur et valeur au choix -->
        <rect x="113" y="108" width="178" height="40" fill="none" stroke="var(--ink)" stroke-width=".9"/>
        <text class="lcdtxt" x="142" y="116" text-anchor="middle" font-size="6">${L('temp_in', 'TEMP IN')}</text><text class="lcdtxt" x="196" y="116" text-anchor="middle" font-size="6">${L('hum_in', 'HUM IN')}</text><text class="lcdtxt" x="252" y="116" text-anchor="middle" font-size="6">${esc(String(c.extra_label || T.en.extra).toUpperCase())}</text>
        ${seg7(c.entity_temp_in ? f(tIn.v, 1) : '--', 158, 120, 16, 7.6)}<text class="lcdtxt" x="160" y="126" font-size="6">${esc(tIn.u)}</text>
        ${seg7(c.entity_hum_in ? f(hIn.v, 0) : '--', 206, 120, 16, 7.6)}<text class="lcdtxt" x="208" y="136" font-size="6.5">%</text>
        ${seg7(exOk ? f(ex.v, ex.v >= 100 ? 0 : 1) : '--', 272, 120, 16, 7.6)}<text class="lcdtxt" x="274" y="136" font-size="5.5">${esc(ex.u)}</text>
        <!-- mini graphique 24 h -->
        <path d="M36 140V172H104" fill="none" stroke="var(--ink)" stroke-width=".9"/>
        ${[0, 1, 2, 3].map((i) => `<path d="M${36 + i * 22.6} 172v2" stroke="var(--ink)" stroke-width=".8"/>`).join('')}
        ${plot}
        <text class="lcdtxt" x="38" y="182" font-size="5">${L('last_24h', 'Last 24 hrs')}</text>
        <!-- pluie -->
        <g class="umb" transform="translate(122 166)"><path d="M-8 0a8 7 0 0 1 16 0z" fill="var(--ink)"/><path d="M0 0v7a2 2 0 0 1-4 0" fill="none" stroke="var(--ink)" stroke-width="1.3"/></g>
        <text class="lcdtxt" x="170" y="159" text-anchor="middle" font-size="6">${L('daily_rain', 'DAILY RAIN')}</text><text class="lcdtxt" x="252" y="159" text-anchor="middle" font-size="6">${L('rain_rate', 'RAIN RATE')}</text>
        ${seg7(rdOk ? f(rd.v, 1) : '--', 188, 163, 16, 7.6)}<text class="lcdtxt" x="190" y="178" font-size="5.5">${esc(rd.u)}</text>
        ${seg7(rrOk ? f(rr.v, 1) : '--', 270, 163, 16, 7.6)}<text class="lcdtxt" x="272" y="178" font-size="5.5">${esc(rr.u)}</text>
        <text class="lcdtxt" x="220" y="192" text-anchor="middle" font-size="5">${L('station', 'STATION NO. 1')}</text>
        <!-- bandeau défilant -->
        <path d="M33 197h256" stroke="var(--ink)" stroke-width=".6" opacity=".6"/>
        <g clip-path="url(#wstk)"><text class="lcdtxt ${dx > 0 ? 'tick' : ''}" x="38" y="209.5" font-size="9.5" letter-spacing="1.4" style="--dx:${-dx - 20}px;--dur:${Math.max(8, dx / 18)}s" font-family="monospace">${esc(ticker)}</text></g>
        <!-- clavier -->
        ${cp ? '' : keyL.map(([t, k], i) => key(312, 48 + i * 27, t, k)).join('')}
        ${cp ? '' : keyR.map(([t, k], i) => key(364, 48 + i * 27, t, k)).join('')}
        <g transform="translate(392 222)" ${cp ? 'display="none"' : ''}><rect x="-13" y="-13" width="26" height="26" rx="7" transform="rotate(45)" fill="#1a1f26" stroke="#5d6875" stroke-width=".7"/>
          ${[0, 90, 180, 270].map((a) => `<path d="M0 -12l3.5 4.5h-7z" fill="#8a96a3" transform="rotate(${a})"/>`).join('')}<circle r="3" fill="#2b323b"/></g>
        <text x="${cp ? 160 : 182}" y="241" text-anchor="middle" font-size="14" font-style="italic" fill="#eef2f6" font-weight="600">Vantage <tspan font-weight="800">PRO2</tspan></text>
      </svg>`;
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceWeatherStationCard);

  /* ---- éditeur visuel ---- */
  class ApplianceWeatherStationCardEditor extends HTMLElement {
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
      const tr = { ...T.en, ...T[window.applianceLang(T, this._c, this._hass)] };
      this._form.hass = this._hass; this._form.data = { ...this._c };
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        ent('entity_weather', 'weather'),
        ent('entity_temp_out', 'sensor'), ent('entity_hum_out', 'sensor'), ent('entity_pressure', 'sensor'),
        ent('entity_wind_speed', 'sensor'), ent('entity_wind_bearing', 'sensor'),
        ent('entity_temp_in', 'sensor'), ent('entity_hum_in', 'sensor'),
        ent('entity_extra', 'sensor'), { name: 'extra_label', selector: { text: {} } },
        ent('entity_rain_day', 'sensor'), ent('entity_rain_rate', 'sensor'),
        ent('entity_graph', 'sensor'), ent('entity_ticker', ['sensor', 'input_text']),
        { name: 'labels', selector: { object: {} } },
        { name: 'pressure_unit', selector: { select: { mode: 'dropdown', options: ['hPa', 'inHg', 'mmHg'] } } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceActionFields,
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('backlight'), bool('show_name'), bool('animations'), bool('rain_from_forecast'), bool('extra_calc'), bool('wind_trend'), { name: 'hide_keys', selector: { boolean: {} } }] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => tr[`f_${s.name}`] || window.applianceEditorLabel(s.name, this._hass);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceWeatherStationCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Console de station météo dans le style Davis Vantage Pro2 : écran LCD rétroéclairé avec rose des vents, prévision, lune, températures, humidité, baromètre et tendance, pluie, graphique 24 h et bandeau défilant.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/weather-station.md',
  });
})();
