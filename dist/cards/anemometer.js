/* Carte « Anémomètre » — custom:appliance-anemometer-card
 * Capteur de vent dessiné en SVG, au choix : rose des vents (8 ou 16 directions, aiguille et filets d'air animés), anémomètre à coupelles
 * avec sa girouette (les coupelles tournent à la vitesse du vent), ou station ultrasonique type Ecowitt WS90 (l'air traverse l'espace entre
 * les deux plateaux). L'indicateur suit la direction en douceur (chemin le plus court) ; second indicateur facultatif pour la direction moyenne.
 * À côté : vitesse, échelle de Beaufort colorée (force et description), historique vitesse / rafales, tuiles (rafale, rafale max du jour,
 * direction, batterie, tension, signal).
 * Indépendante de l'intégration : capteurs de classe wind_direction / wind_speed, ou une entité weather.* ; les capteurs manquants du même
 * appareil sont trouvés par leur device_class. La rafale max du jour est calculée depuis l'historique s'il n'y a pas de capteur.
 */
(() => {
  const TAG = 'appliance-anemometer-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Wind sensor","dirs":"N NNE NE ENE E ESE SE SSE S SSW SW WSW W WNW NW NNW","from":"from","unavailable":"Unavailable","gust":"Gusts","gust_max":"Max gust today","direction":"Direction","avg_direction":"Average direction","battery":"Battery","voltage":"Voltage","signal":"Signal","bf0":"Calm","bf1":"Light air","bf2":"Light breeze","bf3":"Gentle breeze","bf4":"Moderate breeze","bf5":"Fresh breeze","bf6":"Strong breeze","bf7":"Near gale","bf8":"Gale","bf9":"Strong gale","bf10":"Storm","bf11":"Violent storm","bf12":"Hurricane","style_compass":"Compass rose","style_cups":"Cup anemometer and wind vane","style_ultrasonic":"Ultrasonic station (WS90)","f_style":"Illustration","f_entity_wind_direction":"Direction","f_entity_wind_speed":"Wind speed","f_entity_wind_gust":"Gusts","f_entity_gust_max":"Max gust today","f_entity_wind_direction_avg":"Average direction","f_entity_battery":"Battery","f_entity_voltage":"Voltage","f_entity_signal":"Signal","f_entity_weather":"Weather entity (fallback)","f_device":"Device (finds the other sensors)","f_speed_unit":"Speed unit","f_rose_points":"Compass points","f_needle_color":"Needle color","f_avg_color":"Average direction color","f_hours_to_show":"History (hours)","f_show_beaufort":"Beaufort scale","f_show_history":"Wind history","f_show_gust":"Gusts (tile)","f_show_gust_max":"Max gust today (tile)","f_show_direction":"Direction (tile)","f_show_avg_direction":"Average direction (tile)","f_show_battery":"Battery (tile)","f_show_voltage":"Voltage (tile)","f_show_signal":"Signal (tile)","f_auto_entities":"Find the other sensors of the device"},"cs":{"name":"Anemometr","dirs":"S SSV SV VSV V VJV JV JJV J JJZ JZ ZJZ Z ZSZ SZ SSZ","from":"od","unavailable":"Nedostupné","gust":"Nárazy","gust_max":"Max. náraz dnes","direction":"Směr","avg_direction":"Průměrný směr","battery":"Baterie","voltage":"Napětí","signal":"Signál","bf0":"Bezvětří","bf1":"Vánek","bf2":"Větřík","bf3":"Slabý vítr","bf4":"Mírný vítr","bf5":"Čerstvý vítr","bf6":"Silný vítr","bf7":"Prudký vítr","bf8":"Bouřlivý vítr","bf9":"Vichřice","bf10":"Silná vichřice","bf11":"Mohutná vichřice","bf12":"Orkán","style_compass":"Větrná růžice","style_cups":"Miskový anemometr a korouhev","style_ultrasonic":"Ultrazvuková stanice (WS90)","f_style":"Ilustrace","f_entity_wind_direction":"Směr","f_entity_wind_speed":"Rychlost větru","f_entity_wind_gust":"Nárazy","f_entity_gust_max":"Max. náraz dnes","f_entity_wind_direction_avg":"Průměrný směr","f_entity_battery":"Baterie","f_entity_voltage":"Napětí","f_entity_signal":"Signál","f_entity_weather":"Entita počasí (záloha)","f_device":"Zařízení (najde ostatní senzory)","f_speed_unit":"Jednotka rychlosti","f_rose_points":"Body růžice","f_needle_color":"Barva ručičky","f_avg_color":"Barva průměrného směru","f_hours_to_show":"Historie (hodiny)","f_show_beaufort":"Beaufortova stupnice","f_show_history":"Historie větru","f_show_gust":"Nárazy (dlaždice)","f_show_gust_max":"Max. náraz dnes (dlaždice)","f_show_direction":"Směr (dlaždice)","f_show_avg_direction":"Průměrný směr (dlaždice)","f_show_battery":"Baterie (dlaždice)","f_show_voltage":"Napětí (dlaždice)","f_show_signal":"Signál (dlaždice)","f_auto_entities":"Najít ostatní senzory zařízení"},"da":{"name":"Vindmåler","dirs":"N NNØ NØ ØNØ Ø ØSØ SØ SSØ S SSV SV VSV V VNV NV NNV","from":"fra","unavailable":"Ikke tilgængelig","gust":"Vindstød","gust_max":"Maks. vindstød i dag","direction":"Retning","avg_direction":"Gennemsnitlig retning","battery":"Batteri","voltage":"Spænding","signal":"Signal","bf0":"Stille","bf1":"Næsten stille","bf2":"Svag vind","bf3":"Let vind","bf4":"Jævn vind","bf5":"Frisk vind","bf6":"Hård vind","bf7":"Stiv kuling","bf8":"Hård kuling","bf9":"Stormende kuling","bf10":"Storm","bf11":"Stærk storm","bf12":"Orkan","style_compass":"Kompasrose","style_cups":"Kopanemometer og vindfane","style_ultrasonic":"Ultralydsstation (WS90)","f_style":"Illustration","f_entity_wind_direction":"Retning","f_entity_wind_speed":"Vindhastighed","f_entity_wind_gust":"Vindstød","f_entity_gust_max":"Maks. vindstød i dag","f_entity_wind_direction_avg":"Gennemsnitlig retning","f_entity_battery":"Batteri","f_entity_voltage":"Spænding","f_entity_signal":"Signal","f_entity_weather":"Vejrentitet (reserve)","f_device":"Enhed (finder de andre sensorer)","f_speed_unit":"Hastighedsenhed","f_rose_points":"Kompasrosens punkter","f_needle_color":"Nålens farve","f_avg_color":"Farve for gennemsnitlig retning","f_hours_to_show":"Historik (timer)","f_show_beaufort":"Beaufortskala","f_show_history":"Vindhistorik","f_show_gust":"Vindstød (felt)","f_show_gust_max":"Maks. vindstød i dag (felt)","f_show_direction":"Retning (felt)","f_show_avg_direction":"Gennemsnitlig retning (felt)","f_show_battery":"Batteri (felt)","f_show_voltage":"Spænding (felt)","f_show_signal":"Signal (felt)","f_auto_entities":"Find enhedens andre sensorer"},"de":{"name":"Windsensor","dirs":"N NNO NO ONO O OSO SO SSO S SSW SW WSW W WNW NW NNW","from":"aus","unavailable":"Nicht verfügbar","gust":"Böen","gust_max":"Max. Böe heute","direction":"Richtung","avg_direction":"Mittlere Richtung","battery":"Batterie","voltage":"Spannung","signal":"Signal","bf0":"Windstille","bf1":"Leiser Zug","bf2":"Leichte Brise","bf3":"Schwache Brise","bf4":"Mäßige Brise","bf5":"Frische Brise","bf6":"Starker Wind","bf7":"Steifer Wind","bf8":"Stürmischer Wind","bf9":"Sturm","bf10":"Schwerer Sturm","bf11":"Orkanartiger Sturm","bf12":"Orkan","style_compass":"Windrose","style_cups":"Schalenanemometer und Windfahne","style_ultrasonic":"Ultraschallstation (WS90)","f_style":"Darstellung","f_entity_wind_direction":"Richtung","f_entity_wind_speed":"Windgeschwindigkeit","f_entity_wind_gust":"Böen","f_entity_gust_max":"Max. Böe heute","f_entity_wind_direction_avg":"Mittlere Richtung","f_entity_battery":"Batterie","f_entity_voltage":"Spannung","f_entity_signal":"Signal","f_entity_weather":"Wetter-Entität (Ersatz)","f_device":"Gerät (findet die anderen Sensoren)","f_speed_unit":"Geschwindigkeitseinheit","f_rose_points":"Punkte der Windrose","f_needle_color":"Zeigerfarbe","f_avg_color":"Farbe der mittleren Richtung","f_hours_to_show":"Verlauf (Stunden)","f_show_beaufort":"Beaufort-Skala","f_show_history":"Windverlauf","f_show_gust":"Böen (Kachel)","f_show_gust_max":"Max. Böe heute (Kachel)","f_show_direction":"Richtung (Kachel)","f_show_avg_direction":"Mittlere Richtung (Kachel)","f_show_battery":"Batterie (Kachel)","f_show_voltage":"Spannung (Kachel)","f_show_signal":"Signal (Kachel)","f_auto_entities":"Andere Sensoren des Geräts finden"},"es":{"name":"Anemómetro","dirs":"N NNE NE ENE E ESE SE SSE S SSO SO OSO O ONO NO NNO","from":"del","unavailable":"No disponible","gust":"Ráfagas","gust_max":"Ráfaga máx. de hoy","direction":"Dirección","avg_direction":"Dirección media","battery":"Batería","voltage":"Tensión","signal":"Señal","bf0":"Calma","bf1":"Ventolina","bf2":"Flojito","bf3":"Flojo","bf4":"Bonancible","bf5":"Fresquito","bf6":"Fresco","bf7":"Frescachón","bf8":"Temporal","bf9":"Temporal fuerte","bf10":"Temporal duro","bf11":"Temporal muy duro","bf12":"Huracán","style_compass":"Rosa de los vientos","style_cups":"Anemómetro de cazoletas y veleta","style_ultrasonic":"Estación ultrasónica (WS90)","f_style":"Ilustración","f_entity_wind_direction":"Dirección","f_entity_wind_speed":"Velocidad del viento","f_entity_wind_gust":"Ráfagas","f_entity_gust_max":"Ráfaga máx. de hoy","f_entity_wind_direction_avg":"Dirección media","f_entity_battery":"Batería","f_entity_voltage":"Tensión","f_entity_signal":"Señal","f_entity_weather":"Entidad meteorológica (respaldo)","f_device":"Dispositivo (busca los demás sensores)","f_speed_unit":"Unidad de velocidad","f_rose_points":"Puntos de la rosa","f_needle_color":"Color de la aguja","f_avg_color":"Color de la dirección media","f_hours_to_show":"Historial (horas)","f_show_beaufort":"Escala de Beaufort","f_show_history":"Historial del viento","f_show_gust":"Ráfagas (mosaico)","f_show_gust_max":"Ráfaga máx. de hoy (mosaico)","f_show_direction":"Dirección (mosaico)","f_show_avg_direction":"Dirección media (mosaico)","f_show_battery":"Batería (mosaico)","f_show_voltage":"Tensión (mosaico)","f_show_signal":"Señal (mosaico)","f_auto_entities":"Buscar los demás sensores del dispositivo"},"fr":{"name":"Anémomètre","dirs":"N NNE NE ENE E ESE SE SSE S SSO SO OSO O ONO NO NNO","from":"du","unavailable":"Indisponible","gust":"Rafales","gust_max":"Rafale max du jour","direction":"Direction","avg_direction":"Direction moyenne","battery":"Batterie","voltage":"Tension","signal":"Signal","bf0":"Calme","bf1":"Très légère brise","bf2":"Légère brise","bf3":"Petite brise","bf4":"Jolie brise","bf5":"Bonne brise","bf6":"Vent frais","bf7":"Grand frais","bf8":"Coup de vent","bf9":"Fort coup de vent","bf10":"Tempête","bf11":"Violente tempête","bf12":"Ouragan","style_compass":"Rose des vents","style_cups":"Anémomètre à coupelles et girouette","style_ultrasonic":"Station ultrasonique (WS90)","f_style":"Illustration","f_entity_wind_direction":"Direction","f_entity_wind_speed":"Vitesse du vent","f_entity_wind_gust":"Rafales","f_entity_gust_max":"Rafale max du jour","f_entity_wind_direction_avg":"Direction moyenne","f_entity_battery":"Batterie","f_entity_voltage":"Tension","f_entity_signal":"Signal","f_entity_weather":"Entité météo (secours)","f_device":"Appareil (trouve les autres capteurs)","f_speed_unit":"Unité de vitesse","f_rose_points":"Points de la rose","f_needle_color":"Couleur de l'aiguille","f_avg_color":"Couleur de la direction moyenne","f_hours_to_show":"Historique (heures)","f_show_beaufort":"Échelle de Beaufort","f_show_history":"Historique du vent","f_show_gust":"Rafales (tuile)","f_show_gust_max":"Rafale max du jour (tuile)","f_show_direction":"Direction (tuile)","f_show_avg_direction":"Direction moyenne (tuile)","f_show_battery":"Batterie (tuile)","f_show_voltage":"Tension (tuile)","f_show_signal":"Signal (tuile)","f_auto_entities":"Trouver les autres capteurs de l'appareil"},"hu":{"name":"Szélmérő","dirs":"É ÉÉK ÉK KÉK K KDK DK DDK D DDNy DNy NyDNy Ny NyÉNy ÉNy ÉÉNy","from":"irányból:","unavailable":"Nem elérhető","gust":"Széllökések","gust_max":"Mai max. széllökés","direction":"Irány","avg_direction":"Átlagos irány","battery":"Akkumulátor","voltage":"Feszültség","signal":"Jel","bf0":"Szélcsend","bf1":"Gyenge szellő","bf2":"Enyhe szél","bf3":"Gyenge szél","bf4":"Mérsékelt szél","bf5":"Élénk szél","bf6":"Erős szél","bf7":"Igen erős szél","bf8":"Viharos szél","bf9":"Vihar","bf10":"Erős vihar","bf11":"Heves vihar","bf12":"Orkán","style_compass":"Szélrózsa","style_cups":"Kanalas szélmérő és szélzászló","style_ultrasonic":"Ultrahangos állomás (WS90)","f_style":"Illusztráció","f_entity_wind_direction":"Irány","f_entity_wind_speed":"Szélsebesség","f_entity_wind_gust":"Széllökések","f_entity_gust_max":"Mai max. széllökés","f_entity_wind_direction_avg":"Átlagos irány","f_entity_battery":"Akkumulátor","f_entity_voltage":"Feszültség","f_entity_signal":"Jel","f_entity_weather":"Időjárás-entitás (tartalék)","f_device":"Eszköz (megkeresi a többi érzékelőt)","f_speed_unit":"Sebesség mértékegysége","f_rose_points":"Szélrózsa pontjai","f_needle_color":"Mutató színe","f_avg_color":"Átlagos irány színe","f_hours_to_show":"Előzmények (óra)","f_show_beaufort":"Beaufort-skála","f_show_history":"Szélelőzmények","f_show_gust":"Széllökések (csempe)","f_show_gust_max":"Mai max. széllökés (csempe)","f_show_direction":"Irány (csempe)","f_show_avg_direction":"Átlagos irány (csempe)","f_show_battery":"Akkumulátor (csempe)","f_show_voltage":"Feszültség (csempe)","f_show_signal":"Jel (csempe)","f_auto_entities":"Az eszköz többi érzékelőjének keresése"},"it":{"name":"Anemometro","dirs":"N NNE NE ENE E ESE SE SSE S SSO SO OSO O ONO NO NNO","from":"da","unavailable":"Non disponibile","gust":"Raffiche","gust_max":"Raffica max di oggi","direction":"Direzione","avg_direction":"Direzione media","battery":"Batteria","voltage":"Tensione","signal":"Segnale","bf0":"Calma","bf1":"Bava di vento","bf2":"Brezza leggera","bf3":"Brezza tesa","bf4":"Vento moderato","bf5":"Vento teso","bf6":"Vento fresco","bf7":"Vento forte","bf8":"Burrasca","bf9":"Burrasca forte","bf10":"Tempesta","bf11":"Fortunale","bf12":"Uragano","style_compass":"Rosa dei venti","style_cups":"Anemometro a coppette e banderuola","style_ultrasonic":"Stazione a ultrasuoni (WS90)","f_style":"Illustrazione","f_entity_wind_direction":"Direzione","f_entity_wind_speed":"Velocità del vento","f_entity_wind_gust":"Raffiche","f_entity_gust_max":"Raffica max di oggi","f_entity_wind_direction_avg":"Direzione media","f_entity_battery":"Batteria","f_entity_voltage":"Tensione","f_entity_signal":"Segnale","f_entity_weather":"Entità meteo (riserva)","f_device":"Dispositivo (trova gli altri sensori)","f_speed_unit":"Unità di velocità","f_rose_points":"Punti della rosa","f_needle_color":"Colore dell'ago","f_avg_color":"Colore della direzione media","f_hours_to_show":"Storico (ore)","f_show_beaufort":"Scala Beaufort","f_show_history":"Storico del vento","f_show_gust":"Raffiche (riquadro)","f_show_gust_max":"Raffica max di oggi (riquadro)","f_show_direction":"Direzione (riquadro)","f_show_avg_direction":"Direzione media (riquadro)","f_show_battery":"Batteria (riquadro)","f_show_voltage":"Tensione (riquadro)","f_show_signal":"Segnale (riquadro)","f_auto_entities":"Trova gli altri sensori del dispositivo"},"nb":{"name":"Vindmåler","dirs":"N NNØ NØ ØNØ Ø ØSØ SØ SSØ S SSV SV VSV V VNV NV NNV","from":"fra","unavailable":"Utilgjengelig","gust":"Vindkast","gust_max":"Maks. vindkast i dag","direction":"Retning","avg_direction":"Gjennomsnittlig retning","battery":"Batteri","voltage":"Spenning","signal":"Signal","bf0":"Stille","bf1":"Flau vind","bf2":"Svak vind","bf3":"Lett bris","bf4":"Laber bris","bf5":"Frisk bris","bf6":"Liten kuling","bf7":"Stiv kuling","bf8":"Sterk kuling","bf9":"Liten storm","bf10":"Full storm","bf11":"Sterk storm","bf12":"Orkan","style_compass":"Kompassrose","style_cups":"Skålanemometer og vindfane","style_ultrasonic":"Ultralydstasjon (WS90)","f_style":"Illustrasjon","f_entity_wind_direction":"Retning","f_entity_wind_speed":"Vindhastighet","f_entity_wind_gust":"Vindkast","f_entity_gust_max":"Maks. vindkast i dag","f_entity_wind_direction_avg":"Gjennomsnittlig retning","f_entity_battery":"Batteri","f_entity_voltage":"Spenning","f_entity_signal":"Signal","f_entity_weather":"Værentitet (reserve)","f_device":"Enhet (finner de andre sensorene)","f_speed_unit":"Hastighetsenhet","f_rose_points":"Kompassrosens punkter","f_needle_color":"Nålens farge","f_avg_color":"Farge for gjennomsnittlig retning","f_hours_to_show":"Historikk (timer)","f_show_beaufort":"Beaufortskala","f_show_history":"Vindhistorikk","f_show_gust":"Vindkast (flis)","f_show_gust_max":"Maks. vindkast i dag (flis)","f_show_direction":"Retning (flis)","f_show_avg_direction":"Gjennomsnittlig retning (flis)","f_show_battery":"Batteri (flis)","f_show_voltage":"Spenning (flis)","f_show_signal":"Signal (flis)","f_auto_entities":"Finn enhetens andre sensorer"},"nl":{"name":"Windsensor","dirs":"N NNO NO ONO O OZO ZO ZZO Z ZZW ZW WZW W WNW NW NNW","from":"uit","unavailable":"Niet beschikbaar","gust":"Windstoten","gust_max":"Max. windstoot vandaag","direction":"Richting","avg_direction":"Gemiddelde richting","battery":"Batterij","voltage":"Spanning","signal":"Signaal","bf0":"Windstil","bf1":"Zwak","bf2":"Zwak","bf3":"Matig","bf4":"Matig","bf5":"Vrij krachtig","bf6":"Krachtig","bf7":"Hard","bf8":"Stormachtig","bf9":"Storm","bf10":"Zware storm","bf11":"Zeer zware storm","bf12":"Orkaan","style_compass":"Windroos","style_cups":"Napjesanemometer en windvaan","style_ultrasonic":"Ultrasoon station (WS90)","f_style":"Illustratie","f_entity_wind_direction":"Richting","f_entity_wind_speed":"Windsnelheid","f_entity_wind_gust":"Windstoten","f_entity_gust_max":"Max. windstoot vandaag","f_entity_wind_direction_avg":"Gemiddelde richting","f_entity_battery":"Batterij","f_entity_voltage":"Spanning","f_entity_signal":"Signaal","f_entity_weather":"Weerentiteit (reserve)","f_device":"Apparaat (vindt de andere sensoren)","f_speed_unit":"Snelheidseenheid","f_rose_points":"Punten van de windroos","f_needle_color":"Kleur van de naald","f_avg_color":"Kleur van de gemiddelde richting","f_hours_to_show":"Geschiedenis (uren)","f_show_beaufort":"Schaal van Beaufort","f_show_history":"Windgeschiedenis","f_show_gust":"Windstoten (tegel)","f_show_gust_max":"Max. windstoot vandaag (tegel)","f_show_direction":"Richting (tegel)","f_show_avg_direction":"Gemiddelde richting (tegel)","f_show_battery":"Batterij (tegel)","f_show_voltage":"Spanning (tegel)","f_show_signal":"Signaal (tegel)","f_auto_entities":"De andere sensoren van het apparaat vinden"},"pl":{"name":"Anemometr","dirs":"N NNE NE ENE E ESE SE SSE S SSW SW WSW W WNW NW NNW","from":"z","unavailable":"Niedostępny","gust":"Porywy","gust_max":"Maks. poryw dziś","direction":"Kierunek","avg_direction":"Średni kierunek","battery":"Bateria","voltage":"Napięcie","signal":"Sygnał","bf0":"Cisza","bf1":"Powiew","bf2":"Słaby wiatr","bf3":"Łagodny wiatr","bf4":"Umiarkowany wiatr","bf5":"Dość silny wiatr","bf6":"Silny wiatr","bf7":"Bardzo silny wiatr","bf8":"Sztorm","bf9":"Silny sztorm","bf10":"Bardzo silny sztorm","bf11":"Gwałtowny sztorm","bf12":"Huragan","style_compass":"Róża wiatrów","style_cups":"Anemometr czaszowy i wiatrowskaz","style_ultrasonic":"Stacja ultradźwiękowa (WS90)","f_style":"Ilustracja","f_entity_wind_direction":"Kierunek","f_entity_wind_speed":"Prędkość wiatru","f_entity_wind_gust":"Porywy","f_entity_gust_max":"Maks. poryw dziś","f_entity_wind_direction_avg":"Średni kierunek","f_entity_battery":"Bateria","f_entity_voltage":"Napięcie","f_entity_signal":"Sygnał","f_entity_weather":"Encja pogody (zapasowa)","f_device":"Urządzenie (znajduje pozostałe czujniki)","f_speed_unit":"Jednostka prędkości","f_rose_points":"Punkty róży","f_needle_color":"Kolor wskazówki","f_avg_color":"Kolor średniego kierunku","f_hours_to_show":"Historia (godziny)","f_show_beaufort":"Skala Beauforta","f_show_history":"Historia wiatru","f_show_gust":"Porywy (kafelek)","f_show_gust_max":"Maks. poryw dziś (kafelek)","f_show_direction":"Kierunek (kafelek)","f_show_avg_direction":"Średni kierunek (kafelek)","f_show_battery":"Bateria (kafelek)","f_show_voltage":"Napięcie (kafelek)","f_show_signal":"Sygnał (kafelek)","f_auto_entities":"Znajdź pozostałe czujniki urządzenia"},"pt-BR":{"name":"Anemômetro","dirs":"N NNE NE ENE E ESE SE SSE S SSO SO OSO O ONO NO NNO","from":"de","unavailable":"Indisponível","gust":"Rajadas","gust_max":"Rajada máx. de hoje","direction":"Direção","avg_direction":"Direção média","battery":"Bateria","voltage":"Tensão","signal":"Sinal","bf0":"Calmaria","bf1":"Aragem","bf2":"Brisa leve","bf3":"Brisa fraca","bf4":"Brisa moderada","bf5":"Brisa forte","bf6":"Vento fresco","bf7":"Vento forte","bf8":"Ventania","bf9":"Ventania forte","bf10":"Tempestade","bf11":"Tempestade violenta","bf12":"Furacão","style_compass":"Rosa dos ventos","style_cups":"Anemômetro de conchas e biruta","style_ultrasonic":"Estação ultrassônica (WS90)","f_style":"Ilustração","f_entity_wind_direction":"Direção","f_entity_wind_speed":"Velocidade do vento","f_entity_wind_gust":"Rajadas","f_entity_gust_max":"Rajada máx. de hoje","f_entity_wind_direction_avg":"Direção média","f_entity_battery":"Bateria","f_entity_voltage":"Tensão","f_entity_signal":"Sinal","f_entity_weather":"Entidade meteorológica (alternativa)","f_device":"Dispositivo (encontra os outros sensores)","f_speed_unit":"Unidade de velocidade","f_rose_points":"Pontos da rosa","f_needle_color":"Cor do ponteiro","f_avg_color":"Cor da direção média","f_hours_to_show":"Histórico (horas)","f_show_beaufort":"Escala de Beaufort","f_show_history":"Histórico do vento","f_show_gust":"Rajadas (bloco)","f_show_gust_max":"Rajada máx. de hoje (bloco)","f_show_direction":"Direção (bloco)","f_show_avg_direction":"Direção média (bloco)","f_show_battery":"Bateria (bloco)","f_show_voltage":"Tensão (bloco)","f_show_signal":"Sinal (bloco)","f_auto_entities":"Encontrar os outros sensores do dispositivo"},"pt-PT":{"name":"Anemómetro","dirs":"N NNE NE ENE E ESE SE SSE S SSO SO OSO O ONO NO NNO","from":"de","unavailable":"Indisponível","gust":"Rajadas","gust_max":"Rajada máx. de hoje","direction":"Direção","avg_direction":"Direção média","battery":"Bateria","voltage":"Tensão","signal":"Sinal","bf0":"Calmaria","bf1":"Aragem","bf2":"Brisa leve","bf3":"Brisa fraca","bf4":"Brisa moderada","bf5":"Brisa forte","bf6":"Vento fresco","bf7":"Vento forte","bf8":"Ventania","bf9":"Ventania forte","bf10":"Tempestade","bf11":"Tempestade violenta","bf12":"Furacão","style_compass":"Rosa dos ventos","style_cups":"Anemómetro de conchas e cata-vento","style_ultrasonic":"Estação ultrassónica (WS90)","f_style":"Ilustração","f_entity_wind_direction":"Direção","f_entity_wind_speed":"Velocidade do vento","f_entity_wind_gust":"Rajadas","f_entity_gust_max":"Rajada máx. de hoje","f_entity_wind_direction_avg":"Direção média","f_entity_battery":"Bateria","f_entity_voltage":"Tensão","f_entity_signal":"Sinal","f_entity_weather":"Entidade meteorológica (alternativa)","f_device":"Dispositivo (encontra os outros sensores)","f_speed_unit":"Unidade de velocidade","f_rose_points":"Pontos da rosa","f_needle_color":"Cor da agulha","f_avg_color":"Cor da direção média","f_hours_to_show":"Histórico (horas)","f_show_beaufort":"Escala de Beaufort","f_show_history":"Histórico do vento","f_show_gust":"Rajadas (mosaico)","f_show_gust_max":"Rajada máx. de hoje (mosaico)","f_show_direction":"Direção (mosaico)","f_show_avg_direction":"Direção média (mosaico)","f_show_battery":"Bateria (mosaico)","f_show_voltage":"Tensão (mosaico)","f_show_signal":"Sinal (mosaico)","f_auto_entities":"Encontrar os outros sensores do dispositivo"},"ro":{"name":"Anemometru","dirs":"N NNE NE ENE E ESE SE SSE S SSV SV VSV V VNV NV NNV","from":"din","unavailable":"Indisponibil","gust":"Rafale","gust_max":"Rafala max. de azi","direction":"Direcție","avg_direction":"Direcție medie","battery":"Baterie","voltage":"Tensiune","signal":"Semnal","bf0":"Calm","bf1":"Aer lin","bf2":"Briză ușoară","bf3":"Briză slabă","bf4":"Briză moderată","bf5":"Briză puternică","bf6":"Vânt puternic","bf7":"Vânt tare","bf8":"Vânt foarte tare","bf9":"Furtună","bf10":"Furtună puternică","bf11":"Furtună violentă","bf12":"Uragan","style_compass":"Roza vânturilor","style_cups":"Anemometru cu cupe și giruetă","style_ultrasonic":"Stație ultrasonică (WS90)","f_style":"Ilustrație","f_entity_wind_direction":"Direcție","f_entity_wind_speed":"Viteza vântului","f_entity_wind_gust":"Rafale","f_entity_gust_max":"Rafala max. de azi","f_entity_wind_direction_avg":"Direcție medie","f_entity_battery":"Baterie","f_entity_voltage":"Tensiune","f_entity_signal":"Semnal","f_entity_weather":"Entitate meteo (rezervă)","f_device":"Dispozitiv (găsește ceilalți senzori)","f_speed_unit":"Unitate de viteză","f_rose_points":"Punctele rozei","f_needle_color":"Culoarea acului","f_avg_color":"Culoarea direcției medii","f_hours_to_show":"Istoric (ore)","f_show_beaufort":"Scara Beaufort","f_show_history":"Istoricul vântului","f_show_gust":"Rafale (casetă)","f_show_gust_max":"Rafala max. de azi (casetă)","f_show_direction":"Direcție (casetă)","f_show_avg_direction":"Direcție medie (casetă)","f_show_battery":"Baterie (casetă)","f_show_voltage":"Tensiune (casetă)","f_show_signal":"Semnal (casetă)","f_auto_entities":"Găsește ceilalți senzori ai dispozitivului"},"ru":{"name":"Анемометр","dirs":"С ССВ СВ ВСВ В ВЮВ ЮВ ЮЮВ Ю ЮЮЗ ЮЗ ЗЮЗ З ЗСЗ СЗ ССЗ","from":"с","unavailable":"Недоступно","gust":"Порывы","gust_max":"Макс. порыв за сегодня","direction":"Направление","avg_direction":"Среднее направление","battery":"Батарея","voltage":"Напряжение","signal":"Сигнал","bf0":"Штиль","bf1":"Тихий","bf2":"Лёгкий","bf3":"Слабый","bf4":"Умеренный","bf5":"Свежий","bf6":"Сильный","bf7":"Крепкий","bf8":"Очень крепкий","bf9":"Шторм","bf10":"Сильный шторм","bf11":"Жестокий шторм","bf12":"Ураган","style_compass":"Роза ветров","style_cups":"Чашечный анемометр и флюгер","style_ultrasonic":"Ультразвуковая станция (WS90)","f_style":"Иллюстрация","f_entity_wind_direction":"Направление","f_entity_wind_speed":"Скорость ветра","f_entity_wind_gust":"Порывы","f_entity_gust_max":"Макс. порыв за сегодня","f_entity_wind_direction_avg":"Среднее направление","f_entity_battery":"Батарея","f_entity_voltage":"Напряжение","f_entity_signal":"Сигнал","f_entity_weather":"Погодная сущность (резерв)","f_device":"Устройство (находит остальные датчики)","f_speed_unit":"Единица скорости","f_rose_points":"Румбы розы","f_needle_color":"Цвет стрелки","f_avg_color":"Цвет среднего направления","f_hours_to_show":"История (часы)","f_show_beaufort":"Шкала Бофорта","f_show_history":"История ветра","f_show_gust":"Порывы (плитка)","f_show_gust_max":"Макс. порыв за сегодня (плитка)","f_show_direction":"Направление (плитка)","f_show_avg_direction":"Среднее направление (плитка)","f_show_battery":"Батарея (плитка)","f_show_voltage":"Напряжение (плитка)","f_show_signal":"Сигнал (плитка)","f_auto_entities":"Искать остальные датчики устройства"},"sr":{"name":"Сензор ветра","dirs":"С ССИ СИ ИСИ И ИЈИ ЈИ ЈЈИ Ј ЈЈЗ ЈЗ ЗЈЗ З ЗСЗ СЗ ССЗ","from":"из смера","unavailable":"Недоступно","gust":"Удари ветра","gust_max":"Најјачи удар данас","direction":"Смер","avg_direction":"Просечан смер","battery":"Батерија","voltage":"Напон","signal":"Сигнал","bf0":"Тишина","bf1":"Лахор","bf2":"Поветарац","bf3":"Слаб ветар","bf4":"Умерен ветар","bf5":"Умерено јак ветар","bf6":"Јак ветар","bf7":"Жесток ветар","bf8":"Олујни ветар","bf9":"Јак олујни ветар","bf10":"Олуја","bf11":"Жестока олуја","bf12":"Ураган","style_compass":"Ружа ветрова","style_cups":"Анемометар са чашицама и ветроказ","style_ultrasonic":"Ултразвучна станица (WS90)","f_style":"Илустрација","f_entity_wind_direction":"Смер","f_entity_wind_speed":"Брзина ветра","f_entity_wind_gust":"Удари ветра","f_entity_gust_max":"Најјачи удар данас","f_entity_wind_direction_avg":"Просечан смер","f_entity_battery":"Батерија","f_entity_voltage":"Напон","f_entity_signal":"Сигнал","f_entity_weather":"Ентитет временске прогнозе (резервни)","f_device":"Уређај (проналази остале сензоре)","f_speed_unit":"Јединица брзине","f_rose_points":"Стране света","f_needle_color":"Боја казаљке","f_avg_color":"Боја просечног смера","f_hours_to_show":"Историја (сати)","f_show_beaufort":"Бофорова скала","f_show_history":"Историја ветра","f_show_gust":"Плочица: удари ветра","f_show_gust_max":"Плочица: најјачи удар данас","f_show_direction":"Плочица: смер","f_show_avg_direction":"Плочица: просечан смер","f_show_battery":"Плочица: батерија","f_show_voltage":"Плочица: напон","f_show_signal":"Плочица: сигнал","f_auto_entities":"Пронађи остале сензоре уређаја"},"sr-Latn":{"name":"Senzor vetra","dirs":"S SSI SI ISI I IJI JI JJI J JJZ JZ ZJZ Z ZSZ SZ SSZ","from":"iz smera","unavailable":"Nedostupno","gust":"Udari vetra","gust_max":"Najjači udar danas","direction":"Smer","avg_direction":"Prosečan smer","battery":"Baterija","voltage":"Napon","signal":"Signal","bf0":"Tišina","bf1":"Lahor","bf2":"Povetarac","bf3":"Slab vetar","bf4":"Umeren vetar","bf5":"Umereno jak vetar","bf6":"Jak vetar","bf7":"Žestok vetar","bf8":"Olujni vetar","bf9":"Jak olujni vetar","bf10":"Oluja","bf11":"Žestoka oluja","bf12":"Uragan","style_compass":"Ruža vetrova","style_cups":"Anemometar sa čašicama i vetrokaz","style_ultrasonic":"Ultrazvučna stanica (WS90)","f_style":"Ilustracija","f_entity_wind_direction":"Smer","f_entity_wind_speed":"Brzina vetra","f_entity_wind_gust":"Udari vetra","f_entity_gust_max":"Najjači udar danas","f_entity_wind_direction_avg":"Prosečan smer","f_entity_battery":"Baterija","f_entity_voltage":"Napon","f_entity_signal":"Signal","f_entity_weather":"Entitet vremenske prognoze (rezervni)","f_device":"Uređaj (pronalazi ostale senzore)","f_speed_unit":"Jedinica brzine","f_rose_points":"Strane sveta","f_needle_color":"Boja kazaljke","f_avg_color":"Boja prosečnog smera","f_hours_to_show":"Istorija (sati)","f_show_beaufort":"Boforova skala","f_show_history":"Istorija vetra","f_show_gust":"Pločica: udari vetra","f_show_gust_max":"Pločica: najjači udar danas","f_show_direction":"Pločica: smer","f_show_avg_direction":"Pločica: prosečan smer","f_show_battery":"Pločica: baterija","f_show_voltage":"Pločica: napon","f_show_signal":"Pločica: signal","f_auto_entities":"Pronađi ostale senzore uređaja"},"sv":{"name":"Vindmätare","dirs":"N NNO NO ONO O OSO SO SSO S SSV SV VSV V VNV NV NNV","from":"från","unavailable":"Ej tillgänglig","gust":"Vindbyar","gust_max":"Max. vindby i dag","direction":"Riktning","avg_direction":"Medelriktning","battery":"Batteri","voltage":"Spänning","signal":"Signal","bf0":"Lugnt","bf1":"Nästan lugnt","bf2":"Lätt bris","bf3":"God bris","bf4":"Frisk bris","bf5":"Styv bris","bf6":"Hård bris","bf7":"Styv kuling","bf8":"Hård kuling","bf9":"Halv storm","bf10":"Storm","bf11":"Svår storm","bf12":"Orkan","style_compass":"Kompassros","style_cups":"Skålanemometer och vindflöjel","style_ultrasonic":"Ultraljudsstation (WS90)","f_style":"Illustration","f_entity_wind_direction":"Riktning","f_entity_wind_speed":"Vindhastighet","f_entity_wind_gust":"Vindbyar","f_entity_gust_max":"Max. vindby i dag","f_entity_wind_direction_avg":"Medelriktning","f_entity_battery":"Batteri","f_entity_voltage":"Spänning","f_entity_signal":"Signal","f_entity_weather":"Väderentitet (reserv)","f_device":"Enhet (hittar de andra sensorerna)","f_speed_unit":"Hastighetsenhet","f_rose_points":"Kompassrosens punkter","f_needle_color":"Nålens färg","f_avg_color":"Färg för medelriktning","f_hours_to_show":"Historik (timmar)","f_show_beaufort":"Beaufortskalan","f_show_history":"Vindhistorik","f_show_gust":"Vindbyar (ruta)","f_show_gust_max":"Max. vindby i dag (ruta)","f_show_direction":"Riktning (ruta)","f_show_avg_direction":"Medelriktning (ruta)","f_show_battery":"Batteri (ruta)","f_show_voltage":"Spänning (ruta)","f_show_signal":"Signal (ruta)","f_auto_entities":"Hitta enhetens andra sensorer"},"tr":{"name":"Rüzgar sensörü","dirs":"K KKD KD DKD D DGD GD GGD G GGB GB BGB B BKB KB KKB","from":"yönünden","unavailable":"Kullanılamıyor","gust":"Hamle","gust_max":"Bugünkü maks. hamle","direction":"Yön","avg_direction":"Ortalama yön","battery":"Pil","voltage":"Gerilim","signal":"Sinyal","bf0":"Sakin","bf1":"Hafif esinti","bf2":"Hafif rüzgar","bf3":"Tatlı rüzgar","bf4":"Orta rüzgar","bf5":"Sertçe rüzgar","bf6":"Kuvvetli rüzgar","bf7":"Fırtınamsı rüzgar","bf8":"Fırtına","bf9":"Kuvvetli fırtına","bf10":"Tam fırtına","bf11":"Şiddetli fırtına","bf12":"Kasırga","style_compass":"Pusula gülü","style_cups":"Kepçeli anemometre ve rüzgar gülü","style_ultrasonic":"Ultrasonik istasyon (WS90)","f_style":"Çizim","f_entity_wind_direction":"Yön","f_entity_wind_speed":"Rüzgar hızı","f_entity_wind_gust":"Hamle","f_entity_gust_max":"Bugünkü maks. hamle","f_entity_wind_direction_avg":"Ortalama yön","f_entity_battery":"Pil","f_entity_voltage":"Gerilim","f_entity_signal":"Sinyal","f_entity_weather":"Hava durumu varlığı (yedek)","f_device":"Cihaz (diğer sensörleri bulur)","f_speed_unit":"Hız birimi","f_rose_points":"Pusula yönleri","f_needle_color":"İbre rengi","f_avg_color":"Ortalama yön rengi","f_hours_to_show":"Geçmiş (saat)","f_show_beaufort":"Beaufort ölçeği","f_show_history":"Rüzgar geçmişi","f_show_gust":"Hamle (kutucuk)","f_show_gust_max":"Bugünkü maks. hamle (kutucuk)","f_show_direction":"Yön (kutucuk)","f_show_avg_direction":"Ortalama yön (kutucuk)","f_show_battery":"Pil (kutucuk)","f_show_voltage":"Gerilim (kutucuk)","f_show_signal":"Sinyal (kutucuk)","f_auto_entities":"Cihazın diğer sensörlerini bul"},"uk":{"name":"Анемометр","dirs":"Пн ПнПнСх ПнСх СхПнСх Сх СхПдСх ПдСх ПдПдСх Пд ПдПдЗх ПдЗх ЗхПдЗх Зх ЗхПнЗх ПнЗх ПнПнЗх","from":"з","unavailable":"Недоступно","gust":"Пориви","gust_max":"Макс. порив за сьогодні","direction":"Напрямок","avg_direction":"Середній напрямок","battery":"Батарея","voltage":"Напруга","signal":"Сигнал","bf0":"Штиль","bf1":"Тихий","bf2":"Легкий","bf3":"Слабкий","bf4":"Помірний","bf5":"Свіжий","bf6":"Сильний","bf7":"Міцний","bf8":"Дуже міцний","bf9":"Шторм","bf10":"Сильний шторм","bf11":"Жорстокий шторм","bf12":"Ураган","style_compass":"Роза вітрів","style_cups":"Чашковий анемометр і флюгер","style_ultrasonic":"Ультразвукова станція (WS90)","f_style":"Ілюстрація","f_entity_wind_direction":"Напрямок","f_entity_wind_speed":"Швидкість вітру","f_entity_wind_gust":"Пориви","f_entity_gust_max":"Макс. порив за сьогодні","f_entity_wind_direction_avg":"Середній напрямок","f_entity_battery":"Батарея","f_entity_voltage":"Напруга","f_entity_signal":"Сигнал","f_entity_weather":"Погодна сутність (резерв)","f_device":"Пристрій (знаходить інші датчики)","f_speed_unit":"Одиниця швидкості","f_rose_points":"Румби рози","f_needle_color":"Колір стрілки","f_avg_color":"Колір середнього напрямку","f_hours_to_show":"Історія (години)","f_show_beaufort":"Шкала Бофорта","f_show_history":"Історія вітру","f_show_gust":"Пориви (плитка)","f_show_gust_max":"Макс. порив за сьогодні (плитка)","f_show_direction":"Напрямок (плитка)","f_show_avg_direction":"Середній напрямок (плитка)","f_show_battery":"Батарея (плитка)","f_show_voltage":"Напруга (плитка)","f_show_signal":"Сигнал (плитка)","f_auto_entities":"Шукати інші датчики пристрою"}};
  const esc = (s) => window.applianceEsc(s);
  const fin = (v) => typeof v === 'number' && Number.isFinite(v);
  const rad = (d) => d * Math.PI / 180;
  const f1 = (v) => v.toFixed(1);

  // vitesse : facteur vers le m/s selon l'unité ; seuils de Beaufort (borne haute de chaque force, en m/s) et couleurs
  const MS = { 'm/s': 1, 'km/h': 1 / 3.6, kmh: 1 / 3.6, mph: 0.44704, kn: 0.514444, kt: 0.514444, kts: 0.514444, knots: 0.514444, 'ft/s': 0.3048 };
  const msOf = (u) => MS[String(u || '').toLowerCase().replace(/\s/g, '')];
  const UNITS = ['km/h', 'm/s', 'mph', 'kn', 'ft/s'];
  const BFT = [0.3, 1.6, 3.4, 5.5, 8.0, 10.8, 13.9, 17.2, 20.8, 24.5, 28.5, 32.7];
  const BFC = ['#c6e4ff', '#aef1f9', '#96f7dc', '#96f7b4', '#6ff46f', '#73ed12', '#a4ed12', '#daed12', '#edc212', '#ed8f12', '#ed6312', '#ed2912', '#d5102d'];
  const beaufort = (ms) => (fin(ms) ? BFT.filter((x) => ms >= x).length : NaN);
  // direction donnée en texte (N, NNE… ; O pour l'ouest en français)
  const CARD = { N: 0, NNE: 22.5, NE: 45, ENE: 67.5, E: 90, ESE: 112.5, SE: 135, SSE: 157.5, S: 180, SSW: 202.5, SW: 225, WSW: 247.5, W: 270, WNW: 292.5, NW: 315, NNW: 337.5, O: 270, NO: 315, SO: 225, ONO: 292.5, OSO: 247.5, NNO: 337.5, SSO: 202.5 };
  const degOf = (raw) => { const n = parseFloat(String(raw ?? '').replace(',', '.')); if (Number.isFinite(n)) return ((n % 360) + 360) % 360; const k = String(raw || '').toUpperCase().trim(); return k in CARD ? CARD[k] : NaN; };

  // entités : option de la carte → device_class cherchée sur le même appareil, et filtre sur l'entity_id
  const ENT = ['entity_wind_direction', 'entity_wind_speed', 'entity_wind_gust', 'entity_gust_max', 'entity_wind_direction_avg', 'entity_battery', 'entity_voltage', 'entity_signal'];
  const AUTO = {
    entity_wind_direction: ['wind_direction', (i) => !/avg|mean|moy|10m/.test(i)],
    entity_wind_direction_avg: ['wind_direction', (i) => /avg|mean|moy|10m/.test(i)],
    entity_wind_speed: ['wind_speed', (i) => !/gust|rafale|max|avg|mean|moy/.test(i)],
    entity_wind_gust: ['wind_speed', (i) => /gust|rafale/.test(i) && !/max|day|daily|jour/.test(i)],
    entity_gust_max: ['wind_speed', (i) => /max|day|daily|jour/.test(i)],
    entity_battery: ['battery', () => true],
    entity_voltage: ['voltage', () => true],
    entity_signal: ['signal_strength', () => true],
  };
  const TILES = [['gust', 'mdi:weather-windy', 'entity_wind_gust', 'show_gust'], ['gust_max', 'mdi:arrow-collapse-up', 'gust_max', 'show_gust_max'],
    ['direction', 'mdi:compass-outline', 'entity_wind_direction', 'show_direction'], ['avg_direction', 'mdi:compass-rose', 'entity_wind_direction_avg', 'show_avg_direction'],
    ['battery', 'mdi:battery', 'entity_battery', 'show_battery'], ['voltage', 'mdi:flash-triangle-outline', 'entity_voltage', 'show_voltage'], ['signal', 'mdi:wifi', 'entity_signal', 'show_signal']];

  const CSS = `
:host{display:block;height:100%}
ha-card{height:100%;box-sizing:border-box;display:block;padding:10px 12px 12px;overflow:hidden;--an-needle:#e53935;--an-avg:#ffb02e;--an-bf:#96f7b4}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;white-space:nowrap;background:color-mix(in srgb,var(--an-bf) 30%,transparent);color:var(--primary-text-color)}
.out .badge{background:var(--secondary-background-color);color:var(--secondary-text-color)}
.body{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 16px;margin-top:4px}
svg.an{display:block;flex:none;width:calc(190px * var(--illus-scale,1));max-width:100%;height:auto;cursor:pointer;overflow:visible}
.side{flex:1 1 150px;min-width:0}
.big{font-size:32px;line-height:36px;font-weight:700;color:var(--primary-text-color);font-variant-numeric:tabular-nums}
.big small{font-size:15px;font-weight:500;margin-left:3px;color:var(--secondary-text-color)}
.sub{font-size:12px;line-height:16px;color:var(--secondary-text-color);min-height:16px}
.bft{display:flex;gap:2px;margin:8px 0 2px;align-items:flex-end}
.bft i{flex:1 1 0;height:6px;border-radius:2px;opacity:.35;transition:height .4s,opacity .4s}
.bft i.on{height:12px;opacity:1}.bft i.past{opacity:.75}
.bftl{font-size:11px;line-height:15px;color:var(--secondary-text-color);margin-bottom:6px}.bftl b{color:var(--primary-text-color)}
.bft.hide,.bftl.hide,.hist.hide{display:none}
.hist{display:block;width:100%;height:38px;margin:2px 0 6px;overflow:visible}
.hist .sp{fill:color-mix(in srgb,var(--primary-color,#03a9f4) 25%,transparent);stroke:var(--primary-color,#03a9f4);stroke-width:1.4;vector-effect:non-scaling-stroke}
.hist .gu{fill:none;stroke:var(--an-avg);stroke-width:1.2;stroke-dasharray:3 2;vector-effect:non-scaling-stroke}
.histl{display:flex;justify-content:space-between;font-size:10px;line-height:12px;color:var(--secondary-text-color);margin-top:-4px;margin-bottom:6px}
.histl.hide{display:none}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(84px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}.tile.alert .v{color:var(--appliance-error-color,#ff4d3f)}
/* ---- illustration ---- */
.ndl{fill:var(--an-needle)}.avgm{fill:var(--an-avg);stroke:#fff;stroke-width:.8}
.bfring{fill:none;stroke:var(--an-bf);stroke-width:3.2;transition:stroke .6s}
.flow path{fill:none;stroke:#fff;stroke-opacity:.28;stroke-width:1.6;stroke-linecap:round;stroke-dasharray:7 15;animation:anflow var(--an-fd,2s) linear infinite}
.us .flow path{stroke:#4aa8ff;stroke-opacity:.75;stroke-width:1.8}
.ping{fill:none;stroke:#4aa8ff;stroke-width:1;opacity:0;animation:anping 1.6s ease-out infinite}
.calm .flow,.out .flow,.calm .ping{display:none}
.out svg.an{opacity:.55;filter:grayscale(.7)}
.noanim *{animation:none!important}
@keyframes anflow{to{stroke-dashoffset:-44}}
@keyframes anping{0%{opacity:.9;transform:scale(.6)}100%{opacity:0;transform:scale(1.5)}}
`;

  // ---- dessins (viewBox 200 × 200) ----
  const DEFS = `<defs>
    <radialGradient id="anface" cx=".5" cy=".42" r=".62"><stop offset="0" stop-color="#2c3a4c"/><stop offset="1" stop-color="#121821"/></radialGradient>
    <linearGradient id="anbez" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9edf2"/><stop offset=".5" stop-color="#8d96a3"/><stop offset="1" stop-color="#d6dbe2"/></linearGradient>
    <linearGradient id="anmast" x1="0" x2="1"><stop offset="0" stop-color="#8b9099"/><stop offset=".45" stop-color="#eef0f3"/><stop offset="1" stop-color="#7a808a"/></linearGradient>
    <radialGradient id="ancup" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#fdfdfe"/><stop offset=".6" stop-color="#b9c0ca"/><stop offset="1" stop-color="#6f7783"/></radialGradient>
    <linearGradient id="anwhite" x1="0" x2="1"><stop offset="0" stop-color="#cfd4db"/><stop offset=".4" stop-color="#fdfdfe"/><stop offset="1" stop-color="#bcc2cb"/></linearGradient>
    <linearGradient id="ansol" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2e4f8c"/><stop offset="1" stop-color="#14264a"/></linearGradient>
    <clipPath id="anclip"><circle cx="100" cy="100" r="58"/></clipPath></defs>`;
  // filets d'air (repère « vent venant du haut ») : lignes verticales parcourues de haut en bas
  const FLOW = [-36, -18, 0, 18, 36].map((x, i) => `<path d="M${100 + x} ${40 + (i % 2) * 6}V${160 - (i % 2) * 6}" style="animation-delay:${(-i * 0.37).toFixed(2)}s"/>`).join('');

  // rose des vents : lettres en 8 ou 16 points (dans la langue choisie)
  const COMPASS = (dirs, pts) => {
    const ticks = Array.from({ length: 32 }, (_, i) => {
      const a = rad(i * 11.25), l = i % 4 === 0 ? 9 : i % 2 === 0 ? 6 : 3.5, r0 = 84;
      return `<path d="M${f1(100 + Math.sin(a) * r0)} ${f1(100 - Math.cos(a) * r0)}L${f1(100 + Math.sin(a) * (r0 - l))} ${f1(100 - Math.cos(a) * (r0 - l))}" stroke="#e9eef5" stroke-opacity="${i % 2 ? 0.45 : 0.85}" stroke-width="${i % 4 === 0 ? 1.8 : 1}"/>`;
    }).join('');
    const labels = dirs.map((d, i) => {
      if (pts === 8 && i % 2) return '';
      const main = i % 4 === 0, mid = i % 2 === 0, a = rad(i * 22.5), r = main ? 64 : mid ? 66 : 68, fs = main ? 15 : mid ? 9 : 6.5;
      return `<text x="${f1(100 + Math.sin(a) * r)}" y="${f1(100 - Math.cos(a) * r + fs * 0.36)}" text-anchor="middle" font-size="${fs}" font-weight="${main ? 700 : 600}" fill="${i === 0 ? '#ff6b5e' : main ? '#f4f7fb' : '#b8c3d1'}" font-family="Roboto,Arial,sans-serif">${esc(d)}</text>`;
    }).join('');
    return `<circle cx="100" cy="100" r="97" fill="url(#anbez)"/><circle cx="100" cy="100" r="91" fill="#1a212b"/>
      <circle class="bfring" cx="100" cy="100" r="88.2"/><circle cx="100" cy="100" r="86.4" fill="url(#anface)"/>
      ${ticks}${labels}
      <g class="flow" id="anflow" clip-path="url(#anclip)">${FLOW}</g>
      <g id="anavg" display="none"><path class="avgm" d="M100 22l-6-10h12z"/></g>
      <g id="anndl"><path class="ndl" d="M100 34L108 100H92Z"/><path d="M92 100L100 152L108 100Z" fill="#c9d1dc"/><path d="M100 34L108 100H100Z" fill="#000" opacity=".18"/><path d="M100 100L108 100L100 152Z" fill="#000" opacity=".18"/></g>
      <circle cx="100" cy="100" r="7" fill="url(#anbez)" stroke="#2a313b" stroke-width="1"/><circle cx="100" cy="100" r="2.4" fill="#2a313b"/>`;
  };
  // rose au sol en perspective (nord au fond), commune aux dessins de l'anémomètre et de la station ultrasonique
  const K = 0.3, GX = 100, GY = 176, GR = 62;
  const proj = (cx, cy, r, deg) => [cx + r * Math.sin(rad(deg)), cy - r * K * Math.cos(rad(deg))];
  const GROUND = () => `<ellipse cx="${GX}" cy="${GY}" rx="${GR}" ry="${GR * K}" fill="rgba(127,127,127,.12)" stroke="rgba(127,127,127,.55)" stroke-width="1"/>
    <ellipse cx="${GX}" cy="${GY}" rx="${GR * 0.55}" ry="${GR * 0.55 * K}" fill="none" stroke="rgba(127,127,127,.3)" stroke-width=".8"/>`;
  // lettres et marqueurs, dessinés après le mât (le N, au fond, ne doit pas être caché)
  const GLABELS = (dirs) => `${[0, 4, 8, 12].map((i) => { const [x, y] = proj(GX, GY, GR + 9, i * 22.5); return `<text x="${f1(x)}" y="${f1(y + 3.5)}" text-anchor="middle" font-size="10" font-weight="700" fill="${i === 0 ? '#e53935' : 'var(--secondary-text-color,#888)'}" font-family="Roboto,Arial,sans-serif">${esc(dirs[i])}</text>`; }).join('')}
    <path id="angavg" class="avgm" d="" display="none"/><path id="angptr" class="ndl" d=""/>`;
  const CUPS = (dirs) => `${GROUND()}
    <rect x="96.5" y="44" width="7" height="${GY - 44}" rx="2" fill="url(#anmast)"/>${GLABELS(dirs)}
    <rect x="93" y="104" width="14" height="10" rx="3" fill="url(#anmast)"/>
    <g id="anvane"></g>
    <g id="anrotor"></g>`;
  const ULTRA = (dirs) => `${GROUND()}
    <rect x="96" y="120" width="8" height="${GY - 120}" rx="2" fill="url(#anmast)"/>${GLABELS(dirs)}
    <path d="M60 80h80v38q0 8-8 8H68q-8 0-8-8z" fill="url(#anwhite)" stroke="#a4abb5" stroke-width="1"/>
    <rect x="71" y="90" width="58" height="24" rx="2" fill="url(#ansol)"/>
    ${[85.5, 100, 114.5].map((x) => `<path d="M${x} 90v24" stroke="#5a7bbd" stroke-width=".6"/>`).join('')}<path d="M71 102h58" stroke="#5a7bbd" stroke-width=".6"/>
    <ellipse cx="100" cy="80" rx="40" ry="9" fill="#eef0f3" stroke="#a4abb5" stroke-width="1"/>
    <ellipse cx="100" cy="78" rx="12" ry="3" fill="#cfd5dd"/>
    ${[90, 210, 330].map((a) => { const [x, y] = proj(100, 63, 30, a); return `<rect x="${f1(x - 2)}" y="${f1(y - 13)}" width="4" height="${f1(80 - y + 13 - 4)}" rx="1.5" fill="url(#anmast)"/>`; }).join('')}
    <g class="flow" id="anflow"></g>
    ${[0, 120, 240].map((a) => { const [x, y] = proj(100, 76, 24, a); return `<circle class="ping" cx="${f1(x)}" cy="${f1(y)}" r="4" style="transform-origin:${f1(x)}px ${f1(y)}px;animation-delay:${(a / 240).toFixed(2)}s"/>`; }).join('')}
    <ellipse cx="100" cy="50" rx="44" ry="10" fill="url(#anwhite)" stroke="#a4abb5" stroke-width="1"/>
    <path d="M56 50a44 10 0 0 0 88 0v3a44 10 0 0 1-88 0z" fill="#c3c9d1"/>
    <path d="M70 47q30-24 60 0" fill="url(#anwhite)" stroke="#a4abb5" stroke-width="1"/>
    <ellipse cx="100" cy="47.5" rx="30" ry="6" fill="#f6f7f9"/>`;

  // girouette en perspective : pointe vers le vent (direction d'où il vient), dérive à l'arrière
  const vanePath = (b) => {
    const cy = 109, s = Math.sin(rad(b)), co = Math.cos(rad(b)), dx = s, dy = -co * K, px = co * 5, py = s * K * 5;
    const tip = [100 + dx * 46, cy + dy * 46], back = [100 - dx * 40, cy - dy * 40], mid = [100 - dx * 18, cy - dy * 18];
    const P = (p) => `${f1(p[0])} ${f1(p[1])}`;
    return `<path d="M${P([100 + dx * 34, cy + dy * 34])}L${P(back)}" stroke="#5d6570" stroke-width="2.4" stroke-linecap="round"/>
      <path class="ndl" d="M${P([tip[0] + dx * 4, tip[1] + dy * 4])}L${P([tip[0] - dx * 10 + px, tip[1] - dy * 10 + py])}L${P([tip[0] - dx * 10 - px, tip[1] - dy * 10 - py])}Z"/>
      <path d="M${P(mid)}L${P(back)}L${P([back[0], back[1] - 17])}L${P([mid[0], mid[1] - 7])}Z" fill="#dfe3e8" stroke="#7a828d" stroke-width="1" stroke-linejoin="round"/>`;
  };
  // rotor à trois coupelles, vu de côté ; ang en radians
  const rotorSvg = (ang) => {
    const cy = 44, items = [0, 1, 2].map((i) => {
      const a = ang + i * 2 * Math.PI / 3, x = 100 + Math.cos(a) * 36, y = cy + Math.sin(a) * 36 * 0.42, face = Math.cos(a); // ouverture tournée vers nous si face > 0
      return { z: Math.sin(a), s: `<path d="M100 ${cy}L${f1(x)} ${f1(y)}" stroke="#a9b1bc" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="${f1(x)}" cy="${f1(y)}" r="9.5" fill="url(#ancup)" stroke="#5f6772" stroke-width=".8"/>${face > 0.05 ? `<ellipse cx="${f1(x + Math.sin(a) * 1.5)}" cy="${f1(y)}" rx="${f1(7.5 * face)}" ry="7.5" fill="#3b424c"/>` : ''}` };
    }).sort((p, q) => p.z - q.z);
    return items.map((p) => p.s).join('') + `<circle cx="100" cy="${cy}" r="5" fill="url(#anmast)" stroke="#5f6772" stroke-width=".8"/>`;
  };
  // filets d'air entre les plateaux de la station ultrasonique (du côté d'où vient le vent vers l'opposé)
  const usFlow = (b) => {
    const s = Math.sin(rad(b)), co = Math.cos(rad(b));
    return [-27, -9, 9, 27].map((o, i) => {
      const at = (t) => [100 + s * t + co * o, 65 - K * (co * t - s * o)];
      const a = at(70), z = at(-70);
      return `<path d="M${f1(a[0])} ${f1(a[1])}L${f1(z[0])} ${f1(z[1])}" style="animation-delay:${(-i * 0.41).toFixed(2)}s"/>`;
    }).join('');
  };
  // marqueur sur la rose au sol : triangle pointé vers le centre
  const groundMark = (b, r = GR) => {
    const [x, y] = proj(GX, GY, r, b), [x1, y1] = proj(GX, GY, r - 12, b), [xa, ya] = proj(GX, GY, r + 2, b - 7), [xb, yb] = proj(GX, GY, r + 2, b + 7);
    return `M${f1(x1)} ${f1(y1)}L${f1(xa)} ${f1(ya)}L${f1(x)} ${f1(y)}L${f1(xb)} ${f1(yb)}Z`;
  };

  const Base = window.ApplianceStandaloneBase || HTMLElement;
  class ApplianceAnemometerCard extends Base {
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const S = (hass && hass.states) || {}, ids = Object.keys(S), dc = (i) => (S[i].attributes || {}).device_class;
      const dir = ids.find((i) => i.startsWith('sensor.') && dc(i) === 'wind_direction' && !/avg|mean|10m/.test(i));
      if (dir) return { entity_wind_direction: dir };
      const w = ids.find((i) => i.startsWith('weather.'));
      return w ? { entity_weather: w } : {};
    }
    setConfig(c) {
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      if (window.applianceSize) window.applianceSize(this, c);
      this._c = { style: 'compass', rose_points: 16, hours_to_show: 24, show_history: true, show_beaufort: true, ...Object.fromEntries(TILES.map(([, , , o]) => [o, o !== 'show_direction'])), ...c };
      this._built = false; this._ids = null; this._reg = null; this._histAt = 0; this._hist = null;
      if (this._hass) this._render();
    }
    set hass(h) {
      this._hass = h; if (!this._c) return;
      this._resolve();
      if (window.applianceChanged(this, h, this._watch)) this._render();
    }
    connectedCallback() { this._kick(); }
    disconnectedCallback() { if (this._raf) cancelAnimationFrame(this._raf); this._raf = 0; this._t0 = 0; }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 12, min_columns: 6, rows: 'auto', min_rows: 2 }; }

    _t(k) { return (T[this._lang(T)] || {})[k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _fmt(v, d = 0) { return fin(v) ? v.toLocaleString(this._loc(), { minimumFractionDigits: d, maximumFractionDigits: d }) : '--'; }
    _dirs() { const d = String(this._t('dirs')).split(/\s+/); return d.length === 16 ? d : String(T.en.dirs).split(/\s+/); }
    _dirName(b) { return fin(b) ? this._dirs()[Math.round(b / 22.5) % 16] : '--'; }

    /* Entités : celles de la config, complétées par les capteurs du même appareil (device_class) ; entity_weather en secours */
    _resolve() {
      const h = this._hass, reg = h.entities || {};
      if (this._ids && this._reg === reg) return;
      this._reg = reg;
      const c = this._c, ids = {};
      ENT.forEach((k) => { if (c[k]) ids[k] = c[k]; });
      const dev = c.device || (ENT.map((k) => c[k] && reg[c[k]]).find((e) => e && e.device_id) || {}).device_id;
      if (dev && c.auto_entities !== false) {
        const mine = Object.values(reg).filter((e) => e.device_id === dev && e.entity_id.startsWith('sensor.') && !e.disabled_by && !e.hidden_by);
        for (const [k, [cls, keep]] of Object.entries(AUTO)) {
          if (ids[k]) continue;
          const hit = mine.find((e) => ((h.states[e.entity_id] || {}).attributes || {}).device_class === cls && keep(e.entity_id) && !Object.values(ids).includes(e.entity_id));
          if (hit) ids[k] = hit.entity_id;
        }
      }
      this._ids = ids;
      this._watch = { ...ids, w: c.entity_weather };
    }
    _s(k) { const id = this._ids[k]; return id ? this._st(id) : undefined; }
    _n(k) { return this._ok(this._s(k)) ? this._num(this._ids[k]) : NaN; }
    _unit(k, d = '') { const s = this._s(k); return String((s && s.attributes && s.attributes.unit_of_measurement) || d); }
    _wAttr(a) { const w = this._st(this._c.entity_weather); return w && this._ok(w) ? (w.attributes || {})[a] : undefined; }
    // vitesse d'un capteur (ou d'un attribut de l'entité météo) en m/s
    _speedMs(k, attr) {
      if (this._ids[k]) { const v = this._n(k), f = msOf(this._unit(k, 'km/h')); return fin(v) ? v * (f || 1 / 3.6) : NaN; }
      if (!attr || !this._c.entity_weather) return NaN;
      const v = parseFloat(this._wAttr(attr)), f = msOf(this._wAttr('wind_speed_unit') || 'km/h');
      return Number.isFinite(v) ? v * (f || 1 / 3.6) : NaN;
    }
    _dir(k, attr) {
      if (this._ids[k]) { const s = this._s(k); return this._ok(s) ? degOf(s.state) : NaN; }
      return attr && this._c.entity_weather ? degOf(this._wAttr(attr)) : NaN;
    }
    // unité d'affichage : speed_unit, sinon celle du capteur de vitesse (ou de l'entité météo)
    _dispUnit() {
      const u = UNITS.find((x) => x === String(this._c.speed_unit || '').toLowerCase().replace(/\s/g, ''));
      if (u) return u;
      const src = this._ids.entity_wind_speed ? this._unit('entity_wind_speed', 'km/h') : this._c.entity_weather ? String(this._wAttr('wind_speed_unit') || 'km/h') : this._unit('entity_wind_gust', 'km/h');
      return msOf(src) ? src : 'km/h';
    }

    // historique (vitesse, rafales) : hours_to_show heures, et au moins depuis minuit pour la rafale max du jour ; rafraîchi toutes les 10 min
    _loadHist() {
      const h = this._hass, c = this._c, ids = [this._ids.entity_wind_speed, this._ids.entity_wind_gust].filter(Boolean);
      if (!ids.length || this._histBusy || Date.now() - this._histAt < 10 * 60e3 || !h || typeof h.callWS !== 'function') return;
      this._histBusy = true; this._histAt = Date.now();
      const end = Date.now(), mid = new Date(); mid.setHours(0, 0, 0, 0);
      const start = Math.min(mid.getTime(), end - Math.max(1, Number(c.hours_to_show) || 24) * 3600e3);
      h.callWS({ type: 'history/history_during_period', start_time: new Date(start).toISOString(), end_time: new Date(end).toISOString(), entity_ids: ids, minimal_response: true, no_attributes: true, significant_changes_only: false })
        .then((r) => {
          const out = {};
          ids.forEach((id) => { const f = msOf(((this._st(id) || {}).attributes || {}).unit_of_measurement || 'km/h') || 1 / 3.6; out[id] = ((r && r[id]) || []).map((p) => ({ t: (p.lu ?? p.lc) * 1000, v: parseFloat(p.s) * f })).filter((p) => fin(p.v) && fin(p.t)); });
          this._hist = out;
        }).catch(() => { this._hist = null; })
        .finally(() => { this._histBusy = false; if (this._hass) this._render(); });
    }
    // rafale max du jour (m/s) : capteur dédié, sinon maximum de l'historique depuis minuit et des valeurs vues en direct
    _gustMax(gust, speed) {
      if (this._ids.entity_gust_max) { const v = this._n('entity_gust_max'), f = msOf(this._unit('entity_gust_max', 'km/h')) || 1 / 3.6; return fin(v) ? v * f : NaN; }
      const day = new Date().toDateString(), live = fin(gust) ? gust : speed;
      if (this._dayKey !== day) { this._dayKey = day; this._liveMax = NaN; }
      if (fin(live)) this._liveMax = fin(this._liveMax) ? Math.max(this._liveMax, live) : live;
      const id = this._ids.entity_wind_gust || this._ids.entity_wind_speed, mid = new Date(); mid.setHours(0, 0, 0, 0);
      const H = ((this._hist && this._hist[id]) || []).filter((p) => p.t >= mid.getTime()).map((p) => p.v);
      const m = Math.max(...H, fin(this._liveMax) ? this._liveMax : -Infinity);
      return Number.isFinite(m) ? m : NaN;
    }

    _build() {
      const c = this._c, root = this._ensureRoot(), style = ['cups', 'ultrasonic'].includes(c.style) ? c.style : 'compass', dirs = this._dirs();
      const pts = Number(c.rose_points) === 8 ? 8 : 16;
      const art = style === 'cups' ? CUPS(dirs) : style === 'ultrasonic' ? ULTRA(dirs) : COMPASS(dirs, pts);
      root.innerHTML = `<style>${CSS}</style><ha-card class="${style === 'ultrasonic' ? 'us' : ''}">
        <div class="head"><div class="title" id="antitle"></div><div class="badge" id="anbadge"></div></div>
        <div class="body"><svg class="an" viewBox="0 ${style === 'compass' ? 0 : 20} 200 ${style === 'compass' ? 200 : 180}" role="img" aria-label="${esc(c.name || this._t('name'))}">${DEFS}${art}</svg>
          <div class="side"><div class="big" id="anbig"></div><div class="sub" id="ansub"></div>
            <div class="bft" id="anbft">${BFC.map((col, i) => `<i data-b="${i}" style="background:${col}"></i>`).join('')}</div><div class="bftl" id="anbftl"></div>
            <svg class="hist" id="anhist" viewBox="0 0 100 30" preserveAspectRatio="none"><path class="sp" id="anhsp" d=""/><path class="gu" id="anhgu" d=""/></svg>
            <div class="histl" id="anhistl"><span id="anhl0"></span><span id="anhl1"></span></div></div></div>
        <div class="tiles">${TILES.map(([k, ic, e]) => `<div class="tile hide" data-k="${k}" data-e="${e}"><div class="l"><ha-icon icon="${window.applianceIcon(c, k, ic)}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
        </ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg.an'), () => this._more(this._ids.entity_wind_direction || this._ids.entity_wind_speed || c.entity_weather));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more(el.dataset.e === 'gust_max' ? this._ids.entity_gust_max || this._ids.entity_wind_gust : this._ids[el.dataset.e])));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true; this._lng = this._lang(T); this._style = style; this._flowB = null;
      this._disp = { b: NaN, avg: NaN, rot: (this._disp && this._disp.rot) || 0 };
    }

    _render() {
      this._resolve();
      if (!this._built || this._lng !== this._lang(T)) this._build();
      this._loadHist();
      const c = this._c, r = this._root, u = this._dispUnit(), uf = msOf(u), dec = /m\/s|ft\/s/.test(u) ? 1 : 0;
      const ms = this._speedMs('entity_wind_speed', 'wind_speed'), gust = this._speedMs('entity_wind_gust', 'wind_gust_speed');
      const b = this._dir('entity_wind_direction', 'wind_bearing'), avg = this._dir('entity_wind_direction_avg');
      const gmax = this._gustMax(gust, ms), bf = beaufort(ms), out = !fin(ms) && !fin(b), calm = !fin(ms) || ms < 0.3;
      const conv = (v) => (fin(v) ? v / uf : NaN);
      this._card.classList.toggle('out', out); this._card.classList.toggle('calm', calm); this._card.classList.toggle('noanim', c.animations === false);
      this._card.style.setProperty('--an-bf', fin(bf) ? BFC[bf] : '#8a94a3');
      if (c.needle_color) this._card.style.setProperty('--an-needle', c.needle_color); else this._card.style.removeProperty('--an-needle');
      if (c.avg_color) this._card.style.setProperty('--an-avg', c.avg_color); else this._card.style.removeProperty('--an-avg');
      // filets d'air : plus rapides quand le vent forcit
      this._card.style.setProperty('--an-fd', `${fin(ms) ? Math.max(0.35, 3.2 / (1 + ms / 2.5)).toFixed(2) : 2}s`);
      r.getElementById('antitle').textContent = c.name || this._t('name');
      r.getElementById('anbadge').textContent = out ? this._l('unavailable') : fin(bf) ? this._l(`bf${bf}`) : '';
      r.getElementById('anbadge').style.display = c.show_status === false || (!out && !fin(bf)) ? 'none' : '';

      const small = (t) => { const e = document.createElement('small'); e.textContent = t; return e; };
      r.getElementById('anbig').replaceChildren(this._fmt(conv(ms), dec), small(u));
      r.getElementById('ansub').textContent = fin(b) ? `${this._l('from')} ${this._dirName(b)} · ${Math.round(b)}°` : '';
      // échelle de Beaufort
      const showB = c.show_beaufort !== false;
      r.getElementById('anbft').classList.toggle('hide', !showB); r.getElementById('anbftl').classList.toggle('hide', !showB);
      r.querySelectorAll('#anbft i').forEach((el) => { const i = +el.dataset.b; el.className = i === bf ? 'on' : fin(bf) && i < bf ? 'past' : ''; });
      const bl = r.getElementById('anbftl'), bb = document.createElement('b'); bb.textContent = fin(bf) ? `${bf} Bft` : '-- Bft';
      bl.replaceChildren(bb, fin(bf) ? ` · ${this._l(`bf${bf}`)}` : '');
      this._drawHist(uf, u, dec);

      // tuiles
      const VAL = {
        gust: [this._fmt(conv(gust), dec), u], gust_max: [this._fmt(conv(gmax), dec), u],
        direction: [fin(b) ? `${this._dirName(b)} ${Math.round(b)}°` : '--', ''], avg_direction: [fin(avg) ? `${this._dirName(avg)} ${Math.round(avg)}°` : '--', ''],
        battery: this._raw('entity_battery'), voltage: [this._fmt(this._n('entity_voltage'), 2), this._unit('entity_voltage', 'V')], signal: this._raw('entity_signal'),
      };
      const has = { gust: !!this._ids.entity_wind_gust || fin(gust), gust_max: fin(gmax) || !!this._ids.entity_gust_max, direction: fin(b) || !!this._ids.entity_wind_direction, avg_direction: !!this._ids.entity_wind_direction_avg };
      TILES.forEach(([k, , e, opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`), [val, unit] = VAL[k];
        el.classList.toggle('hide', !(has[k] ?? !!this._ids[e]) || c[opt] === false);
        el.classList.toggle('alert', k === 'battery' && this._lowBat());
        el.querySelector('.lbl').textContent = this._l(k);
        el.querySelector('.v').replaceChildren(String(val), small(unit));
      });

      this._tg = { b, avg, ms: fin(ms) ? ms : 0 };
      this._kick();
    }
    // valeur brute d'un capteur (batterie, signal) : nombre avec son unité, sinon l'état traduit par Home Assistant
    _raw(k) {
      const s = this._s(k); if (!this._ok(s)) return ['--', ''];
      const n = this._num(this._ids[k]);
      if (fin(n)) return [this._fmt(n, Number.isInteger(n) ? 0 : 1), (s.attributes || {}).unit_of_measurement || ''];
      try { const f = this._hass.formatEntityState && this._hass.formatEntityState(s); if (f) return [f, '']; } catch (e) { /* ancienne version */ }
      return [String(s.state), ''];
    }
    _lowBat() {
      const s = this._s('entity_battery'); if (!this._ok(s)) return false;
      const n = this._num(this._ids.entity_battery), u = (s.attributes || {}).unit_of_measurement;
      return u === '%' ? n <= 15 : /^(on|low)$/i.test(String(s.state));
    }
    // mini graphique : vitesse moyenne (aire) et rafale max (pointillés) par tranche, sur hours_to_show heures
    _drawHist(uf, u, dec) {
      const c = this._c, r = this._root, hrs = Math.max(1, Number(c.hours_to_show) || 24), t1 = Date.now(), t0 = t1 - hrs * 3600e3, N = 48, step = (t1 - t0) / N;
      const H = this._hist || {}, sp = (H[this._ids.entity_wind_speed] || []).filter((p) => p.t >= t0 - 3600e3), gu = (H[this._ids.entity_wind_gust] || []).filter((p) => p.t >= t0 - 3600e3);
      const bins = (L, agg) => Array.from({ length: N }, (_, i) => {
        const a = t0 + i * step, b = a + step, inb = L.filter((p) => p.t >= a && p.t < b).map((p) => p.v);
        if (inb.length) return agg(inb);
        const prev = L.filter((p) => p.t < a).pop(); return prev ? prev.v : NaN; // valeur en cours au début de la tranche
      });
      const S = bins(sp, (v) => v.reduce((x, y) => x + y, 0) / v.length), G = bins(gu, (v) => Math.max(...v));
      const all = [...S, ...G].filter(fin), show = c.show_history !== false && all.length > 1;
      r.getElementById('anhist').classList.toggle('hide', !show); r.getElementById('anhistl').classList.toggle('hide', !show);
      if (!show) return;
      const mx = Math.max(...all, 1 / 3.6) * 1.1, y = (v) => f1(30 - (v / mx) * 29), x = (i) => f1((i / (N - 1)) * 100);
      const line = (A) => A.map((v, i) => (fin(v) ? `${A.slice(0, i).some(fin) && fin(A[i - 1]) ? 'L' : 'M'}${x(i)} ${y(v)}` : '')).join('');
      const first = S.findIndex(fin), last = S.length - 1 - [...S].reverse().findIndex(fin);
      r.getElementById('anhsp').setAttribute('d', first >= 0 ? `${line(S)}L${x(last)} 30L${x(first)} 30Z` : '');
      r.getElementById('anhgu').setAttribute('d', line(G));
      r.getElementById('anhl0').textContent = `${hrs} h`;
      r.getElementById('anhl1').textContent = `max ${this._fmt(Math.max(...all) / uf, dec)} ${u}`;
    }

    /* Animation : la direction affichée rejoint la cible par le chemin le plus court ; les coupelles tournent selon la vitesse */
    _kick() { if (!this._raf && this.isConnected && this._built && this._tg) this._raf = requestAnimationFrame((t) => this._frame(t)); }
    _frame(t) {
      this._raf = 0;
      const dt = this._t0 ? Math.min(0.1, (t - this._t0) / 1000) : 0, anim = this._c.animations !== false, D = this._disp, G = this._tg;
      let moving = false;
      for (const k of ['b', 'avg']) {
        if (!fin(G[k])) { D[k] = NaN; continue; }
        if (!fin(D[k]) || !anim) { D[k] = G[k]; continue; }
        const d = ((G[k] - D[k] + 540) % 360) - 180;
        if (Math.abs(d) < 0.05) D[k] = G[k]; else { D[k] = (D[k] + d * Math.min(1, dt * 2.2) + 360) % 360; moving = true; }
      }
      if (this._style === 'cups' && anim && G.ms >= 0.3) { D.rot = (D.rot + Math.min(16, 0.9 * G.ms) * dt) % (2 * Math.PI); moving = true; }
      this._paint();
      this._t0 = moving ? t : 0;
      if (moving) this._kick();
    }
    _paint() {
      const r = this._root, D = this._disp, st = this._style, b = fin(D.b) ? D.b : 0;
      const show = (id, on) => { const el = r.getElementById(id); if (el) el.setAttribute('display', on ? 'inline' : 'none'); };
      if (st === 'compass') {
        r.getElementById('anndl').setAttribute('transform', `rotate(${f1(b)} 100 100)`); show('anndl', fin(D.b));
        r.getElementById('anflow').setAttribute('transform', `rotate(${f1(b)} 100 100)`);
        if (fin(D.avg)) r.getElementById('anavg').setAttribute('transform', `rotate(${f1(D.avg)} 100 100)`); show('anavg', fin(D.avg));
        return;
      }
      r.getElementById('angptr').setAttribute('d', fin(D.b) ? groundMark(b) : '');
      r.getElementById('angavg').setAttribute('d', fin(D.avg) ? groundMark(D.avg, GR + 1) : ''); show('angavg', fin(D.avg));
      if (st === 'cups') {
        r.getElementById('anvane').innerHTML = vanePath(b);
        r.getElementById('anrotor').innerHTML = rotorSvg(D.rot);
      } else if (this._flowB !== Math.round(b * 2)) { this._flowB = Math.round(b * 2); r.getElementById('anflow').innerHTML = fin(D.b) ? usFlow(b) : ''; }
    }
  }

  /* ---- éditeur visuel ---- */
  class ApplianceAnemometerCardEditor extends HTMLElement {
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
      const l = window.applianceLang(T, this._c, this._hass), tr = (k) => T[l]?.[k] ?? T.en[k] ?? k;
      const ent = (name, filter) => ({ name, selector: { entity: filter } });
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      this._form.hass = this._hass; this._form.data = { ...this._c };
      this._form.schema = [
        { name: 'name', selector: { text: {} } },
        { name: 'style', selector: { select: { mode: 'dropdown', options: ['compass', 'cups', 'ultrasonic'].map((v) => ({ value: v, label: tr(`style_${v}`) })) } } },
        ent('entity_wind_direction', { domain: 'sensor' }), ent('entity_wind_speed', { domain: 'sensor' }), ent('entity_wind_gust', { domain: 'sensor' }),
        ent('entity_gust_max', { domain: 'sensor' }), ent('entity_wind_direction_avg', { domain: 'sensor' }),
        ent('entity_battery', { domain: ['sensor', 'binary_sensor'] }), ent('entity_voltage', { domain: 'sensor' }), ent('entity_signal', { domain: 'sensor' }),
        ent('entity_weather', { domain: 'weather' }),
        { name: 'device', selector: { device: {} } },
        { name: 'speed_unit', selector: { select: { mode: 'dropdown', options: UNITS } } },
        { name: 'rose_points', selector: { select: { mode: 'dropdown', options: ['16', '8'] } } },
        { name: 'needle_color', selector: { text: {} } }, { name: 'avg_color', selector: { text: {} } },
        { name: 'hours_to_show', default: 24, selector: { number: { min: 1, max: 168, step: 1, mode: 'box', unit_of_measurement: 'h' } } },
        { name: 'labels', selector: { object: {} } },
        { name: 'icons', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('show_beaufort'), bool('show_history'), ...TILES.map(([, , , o]) => bool(o, o !== 'show_direction')), bool('auto_entities'), bool('animations')] },
      ];
      this._form.computeLabel = (s) => T[l]?.[`f_${s.name}`] ?? T.en[`f_${s.name}`] ?? window.applianceEditorLabel(s.name, this._hass);
    }
  }
  if (!(window.__acHasReal||customElements.get.bind(customElements))(TAG + '-editor')) (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceAnemometerCardEditor);

  window.applianceDefine(TAG, ApplianceAnemometerCard, {
    name: `Appliance – ${T.en.name} / ${T.fr.name}`,
    names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Capteur de vent : rose des vents, anémomètre à coupelles ou station ultrasonique (WS90) animés ; vitesse, rafales, rafale max du jour, échelle de Beaufort, historique, batterie et signal.',
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/anemometer.md',
  });
})();
