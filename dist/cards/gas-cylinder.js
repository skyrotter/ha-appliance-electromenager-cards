/* Carte « Bouteille de gaz GPL / propane » — custom:appliance-gas-cylinder-card
 * Bouteille de propane (5, 11 ou 33 kg) dessinée en SVG : le niveau du gaz liquide monte et descend avec une surface qui ondule,
 * des bulles remontent, la couleur du liquide passe à l'orange (niveau bas) puis au rouge (critique).
 * Capteurs : niveau en % (ou en kg), gaz restant en kg, batterie et signal du capteur Bluetooth (Mopeka, EPTTECH, etc.).
 * Tuiles (chacune désactivable) : reste en kg, niveau en %, batterie, signal.
 * US sizes (#1117): upright cylinders (20 lb, 24, 48 and 100 gal) and lying tanks (320, 500 and 1000 gal, above or below ground);
 * `unit` shows the gas left in kg, lb, US gallons or litres.
 */
(() => {
  const TAG = 'appliance-gas-cylinder-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Gas cylinder (LPG)","ok":"OK","low":"Low","critical":"Critical","empty":"Empty","unavailable":"Unavailable","remaining":"Gas left","level":"Level","battery":"Battery","signal":"Signal","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","above_ground":"above ground","below_ground":"below ground","color_grey":"Grey","color_red":"Red","color_green":"Green","color_blue":"Blue","color_orange":"Orange","color_white":"White","f_entity":"Level (%, kg, lb, gal or L)","f_entity_remaining":"Gas left (kg, lb, gal or L)","f_entity_battery":"Sensor battery (%)","f_entity_signal":"Sensor signal (Bluetooth)","f_cylinder_size":"Cylinder size","f_unit":"Unit","f_capacity":"Other gas capacity","f_cylinder_color":"Cylinder colour","f_gas_label":"Label on the cylinder","f_low_level":"Low level (%)","f_critical_level":"Critical level (%)","f_battery_low":"Low sensor battery (%)","f_show_remaining":"Show gas left","f_show_level":"Show level","f_show_battery":"Show sensor battery","f_show_signal":"Show sensor signal"},"cs":{"name":"Plynová láhev (LPG)","ok":"OK","low":"Málo","critical":"Kritické","empty":"Prázdná","unavailable":"Nedostupné","remaining":"Zbývá plynu","level":"Hladina","battery":"Baterie","signal":"Signál","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","above_ground":"nadzemní","below_ground":"podzemní","color_grey":"Šedá","color_red":"Červená","color_green":"Zelená","color_blue":"Modrá","color_orange":"Oranžová","color_white":"Bílá","f_entity":"Hladina (%, kg, lb, gal nebo L)","f_entity_remaining":"Zbývající plyn (kg, lb, gal nebo L)","f_entity_battery":"Baterie senzoru (%)","f_entity_signal":"Signál senzoru (Bluetooth)","f_cylinder_size":"Velikost láhve","f_unit":"Jednotka","f_capacity":"Jiná kapacita plynu","f_cylinder_color":"Barva láhve","f_gas_label":"Štítek na láhvi","f_low_level":"Nízká hladina (%)","f_critical_level":"Kritická hladina (%)","f_battery_low":"Slabá baterie senzoru (%)","f_show_remaining":"Zobrazit zbývající plyn","f_show_level":"Zobrazit hladinu","f_show_battery":"Zobrazit baterii senzoru","f_show_signal":"Zobrazit signál senzoru"},"da":{"name":"Gasflaske (LPG)","ok":"OK","low":"Lav","critical":"Kritisk","empty":"Tom","unavailable":"Utilgængelig","remaining":"Gas tilbage","level":"Niveau","battery":"Batteri","signal":"Signal","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","above_ground":"over jorden","below_ground":"nedgravet","color_grey":"Grå","color_red":"Rød","color_green":"Grøn","color_blue":"Blå","color_orange":"Orange","color_white":"Hvid","f_entity":"Niveau (%, kg, lb, gal eller L)","f_entity_remaining":"Gas tilbage (kg, lb, gal eller L)","f_entity_battery":"Sensorens batteri (%)","f_entity_signal":"Sensorens signal (Bluetooth)","f_cylinder_size":"Flaskestørrelse","f_unit":"Enhed","f_capacity":"Anden gaskapacitet","f_cylinder_color":"Flaskens farve","f_gas_label":"Etiket på flasken","f_low_level":"Lavt niveau (%)","f_critical_level":"Kritisk niveau (%)","f_battery_low":"Lavt sensorbatteri (%)","f_show_remaining":"Vis gas tilbage","f_show_level":"Vis niveau","f_show_battery":"Vis sensorens batteri","f_show_signal":"Vis sensorens signal"},"de":{"name":"Gasflasche (Flüssiggas)","ok":"OK","low":"Niedrig","critical":"Kritisch","empty":"Leer","unavailable":"Nicht verfügbar","remaining":"Restgas","level":"Füllstand","battery":"Batterie","signal":"Signal","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","above_ground":"oberirdisch","below_ground":"unterirdisch","color_grey":"Grau","color_red":"Rot","color_green":"Grün","color_blue":"Blau","color_orange":"Orange","color_white":"Weiß","f_entity":"Füllstand (%, kg, lb, gal oder L)","f_entity_remaining":"Restgas (kg, lb, gal oder L)","f_entity_battery":"Sensorbatterie (%)","f_entity_signal":"Sensorsignal (Bluetooth)","f_cylinder_size":"Flaschengröße","f_unit":"Einheit","f_capacity":"Andere Gaskapazität","f_cylinder_color":"Flaschenfarbe","f_gas_label":"Text des Etiketts","f_low_level":"Niedriger Füllstand (%)","f_critical_level":"Kritischer Füllstand (%)","f_battery_low":"Sensorbatterie schwach (%)","f_show_remaining":"Restgas anzeigen","f_show_level":"Füllstand anzeigen","f_show_battery":"Sensorbatterie anzeigen","f_show_signal":"Sensorsignal anzeigen"},"es":{"name":"Bombona de gas (GLP)","ok":"OK","low":"Bajo","critical":"Crítico","empty":"Vacía","unavailable":"No disponible","remaining":"Gas restante","level":"Nivel","battery":"Batería","signal":"Señal","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","above_ground":"sobre el suelo","below_ground":"enterrado","color_grey":"Gris","color_red":"Rojo","color_green":"Verde","color_blue":"Azul","color_orange":"Naranja","color_white":"Blanco","f_entity":"Nivel (%, kg, lb, gal o L)","f_entity_remaining":"Gas restante (kg, lb, gal o L)","f_entity_battery":"Batería del sensor (%)","f_entity_signal":"Señal del sensor (Bluetooth)","f_cylinder_size":"Tamaño de la bombona","f_unit":"Unidad","f_capacity":"Otra capacidad de gas","f_cylinder_color":"Color de la bombona","f_gas_label":"Texto de la etiqueta","f_low_level":"Nivel bajo (%)","f_critical_level":"Nivel crítico (%)","f_battery_low":"Batería del sensor baja (%)","f_show_remaining":"Mostrar el gas restante","f_show_level":"Mostrar el nivel","f_show_battery":"Mostrar la batería del sensor","f_show_signal":"Mostrar la señal del sensor"},"fr":{"name":"Bouteille de gaz GPL","ok":"OK","low":"Bas","critical":"Critique","empty":"Vide","unavailable":"Indisponible","remaining":"Gaz restant","level":"Niveau","battery":"Batterie","signal":"Signal","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","above_ground":"hors sol","below_ground":"enterrée","color_grey":"Gris","color_red":"Rouge","color_green":"Vert","color_blue":"Bleu","color_orange":"Orange","color_white":"Blanc","f_entity":"Niveau (%, kg, lb, gal ou L)","f_entity_remaining":"Gaz restant (kg, lb, gal ou L)","f_entity_battery":"Batterie du capteur (%)","f_entity_signal":"Signal du capteur (Bluetooth)","f_cylinder_size":"Format de la bouteille","f_unit":"Unité","f_capacity":"Autre capacité de gaz","f_cylinder_color":"Couleur de la bouteille","f_gas_label":"Texte de l'étiquette","f_low_level":"Niveau bas (%)","f_critical_level":"Niveau critique (%)","f_battery_low":"Batterie du capteur faible (%)","f_show_remaining":"Afficher le gaz restant","f_show_level":"Afficher le niveau","f_show_battery":"Afficher la batterie du capteur","f_show_signal":"Afficher le signal du capteur"},"hu":{"name":"Gázpalack (PB)","ok":"OK","low":"Alacsony","critical":"Kritikus","empty":"Üres","unavailable":"Nem elérhető","remaining":"Maradék gáz","level":"Szint","battery":"Akkumulátor","signal":"Jel","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","above_ground":"föld feletti","below_ground":"föld alatti","color_grey":"Szürke","color_red":"Piros","color_green":"Zöld","color_blue":"Kék","color_orange":"Narancs","color_white":"Fehér","f_entity":"Szint (%, kg, lb, gal vagy L)","f_entity_remaining":"Maradék gáz (kg, lb, gal vagy L)","f_entity_battery":"Érzékelő akkumulátora (%)","f_entity_signal":"Érzékelő jele (Bluetooth)","f_cylinder_size":"Palack mérete","f_unit":"Mértékegység","f_capacity":"Egyéb gázkapacitás","f_cylinder_color":"Palack színe","f_gas_label":"Címke a palackon","f_low_level":"Alacsony szint (%)","f_critical_level":"Kritikus szint (%)","f_battery_low":"Az érzékelő akkumulátora lemerülőben (%)","f_show_remaining":"Maradék gáz megjelenítése","f_show_level":"Szint megjelenítése","f_show_battery":"Érzékelő akkumulátorának megjelenítése","f_show_signal":"Érzékelő jelének megjelenítése"},"it":{"name":"Bombola del gas (GPL)","ok":"OK","low":"Basso","critical":"Critico","empty":"Vuota","unavailable":"Non disponibile","remaining":"Gas rimasto","level":"Livello","battery":"Batteria","signal":"Segnale","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","above_ground":"fuori terra","below_ground":"interrato","color_grey":"Grigio","color_red":"Rosso","color_green":"Verde","color_blue":"Blu","color_orange":"Arancione","color_white":"Bianco","f_entity":"Livello (%, kg, lb, gal o L)","f_entity_remaining":"Gas rimasto (kg, lb, gal o L)","f_entity_battery":"Batteria del sensore (%)","f_entity_signal":"Segnale del sensore (Bluetooth)","f_cylinder_size":"Dimensione della bombola","f_unit":"Unità","f_capacity":"Altra capacità di gas","f_cylinder_color":"Colore della bombola","f_gas_label":"Etichetta sulla bombola","f_low_level":"Livello basso (%)","f_critical_level":"Livello critico (%)","f_battery_low":"Batteria del sensore scarica (%)","f_show_remaining":"Mostra il gas rimasto","f_show_level":"Mostra il livello","f_show_battery":"Mostra la batteria del sensore","f_show_signal":"Mostra il segnale del sensore"},"nb":{"name":"Gassflaske (LPG)","ok":"OK","low":"Lav","critical":"Kritisk","empty":"Tom","unavailable":"Utilgjengelig","remaining":"Gass igjen","level":"Nivå","battery":"Batteri","signal":"Signal","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","above_ground":"over bakken","below_ground":"nedgravd","color_grey":"Grå","color_red":"Rød","color_green":"Grønn","color_blue":"Blå","color_orange":"Oransje","color_white":"Hvit","f_entity":"Nivå (%, kg, lb, gal eller L)","f_entity_remaining":"Gass igjen (kg, lb, gal eller L)","f_entity_battery":"Sensorbatteri (%)","f_entity_signal":"Sensorsignal (Bluetooth)","f_cylinder_size":"Flaskestørrelse","f_unit":"Enhet","f_capacity":"Annen gasskapasitet","f_cylinder_color":"Flaskefarge","f_gas_label":"Etikett på flasken","f_low_level":"Lavt nivå (%)","f_critical_level":"Kritisk nivå (%)","f_battery_low":"Lavt sensorbatteri (%)","f_show_remaining":"Vis gass igjen","f_show_level":"Vis nivå","f_show_battery":"Vis sensorbatteri","f_show_signal":"Vis sensorsignal"},"nl":{"name":"Gasfles (LPG)","ok":"OK","low":"Laag","critical":"Kritiek","empty":"Leeg","unavailable":"Niet beschikbaar","remaining":"Gas over","level":"Niveau","battery":"Batterij","signal":"Signaal","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","above_ground":"bovengronds","below_ground":"ondergronds","color_grey":"Grijs","color_red":"Rood","color_green":"Groen","color_blue":"Blauw","color_orange":"Oranje","color_white":"Wit","f_entity":"Niveau (%, kg, lb, gal of L)","f_entity_remaining":"Gas over (kg, lb, gal of L)","f_entity_battery":"Batterij van de sensor (%)","f_entity_signal":"Signaal van de sensor (Bluetooth)","f_cylinder_size":"Flesgrootte","f_unit":"Eenheid","f_capacity":"Andere gasinhoud","f_cylinder_color":"Kleur van de fles","f_gas_label":"Label op de fles","f_low_level":"Laag niveau (%)","f_critical_level":"Kritiek niveau (%)","f_battery_low":"Batterij sensor bijna leeg (%)","f_show_remaining":"Resterend gas tonen","f_show_level":"Niveau tonen","f_show_battery":"Batterij van de sensor tonen","f_show_signal":"Signaal van de sensor tonen"},"pl":{"name":"Butla gazowa (LPG)","ok":"OK","low":"Mało","critical":"Krytyczny","empty":"Pusta","unavailable":"Niedostępna","remaining":"Pozostały gaz","level":"Poziom","battery":"Bateria","signal":"Sygnał","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","above_ground":"naziemny","below_ground":"podziemny","color_grey":"Szary","color_red":"Czerwony","color_green":"Zielony","color_blue":"Niebieski","color_orange":"Pomarańczowy","color_white":"Biały","f_entity":"Poziom (%, kg, lb, gal lub L)","f_entity_remaining":"Pozostały gaz (kg, lb, gal lub L)","f_entity_battery":"Bateria czujnika (%)","f_entity_signal":"Sygnał czujnika (Bluetooth)","f_cylinder_size":"Rozmiar butli","f_unit":"Jednostka","f_capacity":"Inna pojemność gazu","f_cylinder_color":"Kolor butli","f_gas_label":"Etykieta na butli","f_low_level":"Niski poziom (%)","f_critical_level":"Poziom krytyczny (%)","f_battery_low":"Słaba bateria czujnika (%)","f_show_remaining":"Pokaż pozostały gaz","f_show_level":"Pokaż poziom","f_show_battery":"Pokaż baterię czujnika","f_show_signal":"Pokaż sygnał czujnika"},"pt-BR":{"name":"Botijão de gás (GLP)","ok":"OK","low":"Baixo","critical":"Crítico","empty":"Vazio","unavailable":"Indisponível","remaining":"Gás restante","level":"Nível","battery":"Bateria","signal":"Sinal","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","above_ground":"acima do solo","below_ground":"enterrado","color_grey":"Cinza","color_red":"Vermelho","color_green":"Verde","color_blue":"Azul","color_orange":"Laranja","color_white":"Branco","f_entity":"Nível (%, kg, lb, gal ou L)","f_entity_remaining":"Gás restante (kg, lb, gal ou L)","f_entity_battery":"Bateria do sensor (%)","f_entity_signal":"Sinal do sensor (Bluetooth)","f_cylinder_size":"Tamanho do botijão","f_unit":"Unidade","f_capacity":"Outra capacidade de gás","f_cylinder_color":"Cor do botijão","f_gas_label":"Texto da etiqueta","f_low_level":"Nível baixo (%)","f_critical_level":"Nível crítico (%)","f_battery_low":"Bateria do sensor fraca (%)","f_show_remaining":"Mostrar o gás restante","f_show_level":"Mostrar o nível","f_show_battery":"Mostrar a bateria do sensor","f_show_signal":"Mostrar o sinal do sensor"},"pt-PT":{"name":"Botija de gás (GPL)","ok":"OK","low":"Baixo","critical":"Crítico","empty":"Vazia","unavailable":"Indisponível","remaining":"Gás restante","level":"Nível","battery":"Bateria","signal":"Sinal","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","above_ground":"à superfície","below_ground":"enterrado","color_grey":"Cinzento","color_red":"Vermelho","color_green":"Verde","color_blue":"Azul","color_orange":"Laranja","color_white":"Branco","f_entity":"Nível (%, kg, lb, gal ou L)","f_entity_remaining":"Gás restante (kg, lb, gal ou L)","f_entity_battery":"Bateria do sensor (%)","f_entity_signal":"Sinal do sensor (Bluetooth)","f_cylinder_size":"Tamanho da botija","f_unit":"Unidade","f_capacity":"Outra capacidade de gás","f_cylinder_color":"Cor da botija","f_gas_label":"Texto da etiqueta","f_low_level":"Nível baixo (%)","f_critical_level":"Nível crítico (%)","f_battery_low":"Bateria do sensor fraca (%)","f_show_remaining":"Mostrar o gás restante","f_show_level":"Mostrar o nível","f_show_battery":"Mostrar a bateria do sensor","f_show_signal":"Mostrar o sinal do sensor"},"ro":{"name":"Butelie de gaz (GPL)","ok":"OK","low":"Scăzut","critical":"Critic","empty":"Goală","unavailable":"Indisponibil","remaining":"Gaz rămas","level":"Nivel","battery":"Baterie","signal":"Semnal","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","above_ground":"suprateran","below_ground":"subteran","color_grey":"Gri","color_red":"Roșu","color_green":"Verde","color_blue":"Albastru","color_orange":"Portocaliu","color_white":"Alb","f_entity":"Nivel (%, kg, lb, gal sau L)","f_entity_remaining":"Gaz rămas (kg, lb, gal sau L)","f_entity_battery":"Bateria senzorului (%)","f_entity_signal":"Semnalul senzorului (Bluetooth)","f_cylinder_size":"Mărimea buteliei","f_unit":"Unitate","f_capacity":"Altă capacitate de gaz","f_cylinder_color":"Culoarea buteliei","f_gas_label":"Eticheta de pe butelie","f_low_level":"Nivel scăzut (%)","f_critical_level":"Nivel critic (%)","f_battery_low":"Baterie senzor descărcată (%)","f_show_remaining":"Afișează gazul rămas","f_show_level":"Afișează nivelul","f_show_battery":"Afișează bateria senzorului","f_show_signal":"Afișează semnalul senzorului"},"ru":{"name":"Газовый баллон (СУГ)","ok":"ОК","low":"Мало","critical":"Критично","empty":"Пуст","unavailable":"Недоступно","remaining":"Газа осталось","level":"Уровень","battery":"Батарея","signal":"Сигнал","size_5":"5 кг","size_11":"11 кг","size_33":"33 кг","above_ground":"наземный","below_ground":"подземный","color_grey":"Серый","color_red":"Красный","color_green":"Зелёный","color_blue":"Синий","color_orange":"Оранжевый","color_white":"Белый","f_entity":"Уровень (%, kg, lb, gal или L)","f_entity_remaining":"Остаток газа (kg, lb, gal или L)","f_entity_battery":"Батарея датчика (%)","f_entity_signal":"Сигнал датчика (Bluetooth)","f_cylinder_size":"Размер баллона","f_unit":"Единица измерения","f_capacity":"Другая ёмкость газа","f_cylinder_color":"Цвет баллона","f_gas_label":"Надпись на баллоне","f_low_level":"Низкий уровень (%)","f_critical_level":"Критический уровень (%)","f_battery_low":"Низкий заряд датчика (%)","f_show_remaining":"Показывать остаток газа","f_show_level":"Показывать уровень","f_show_battery":"Показывать батарею датчика","f_show_signal":"Показывать сигнал датчика"},"sr":{"name":"Плинска боца (ТНГ)","ok":"OK","low":"Ниско","critical":"Критично","empty":"Празно","unavailable":"Недоступно","remaining":"Преостало гаса","level":"Ниво","battery":"Батерија","signal":"Сигнал","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","above_ground":"надземни","below_ground":"подземни","color_grey":"Сива","color_red":"Црвена","color_green":"Зелена","color_blue":"Плава","color_orange":"Наранџаста","color_white":"Бела","f_entity":"Ниво (%, kg, lb, gal или L)","f_entity_remaining":"Преостало гаса (kg, lb, gal или L)","f_entity_battery":"Батерија сензора (%)","f_entity_signal":"Сигнал сензора (Bluetooth)","f_cylinder_size":"Величина боце","f_unit":"Јединица","f_capacity":"Други капацитет гаса","f_cylinder_color":"Боја боце","f_gas_label":"Ознака на боци","f_low_level":"Низак ниво (%)","f_critical_level":"Критичан ниво (%)","f_battery_low":"Слаба батерија сензора (%)","f_show_remaining":"Прикажи преостали гас","f_show_level":"Прикажи ниво","f_show_battery":"Прикажи батерију сензора","f_show_signal":"Прикажи сигнал сензора"},"sr-Latn":{"name":"Plinska boca (TNG)","ok":"OK","low":"Nisko","critical":"Kritično","empty":"Prazno","unavailable":"Nedostupno","remaining":"Preostalo gasa","level":"Nivo","battery":"Baterija","signal":"Signal","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","above_ground":"nadzemni","below_ground":"podzemni","color_grey":"Siva","color_red":"Crvena","color_green":"Zelena","color_blue":"Plava","color_orange":"Narandžasta","color_white":"Bela","f_entity":"Nivo (%, kg, lb, gal ili L)","f_entity_remaining":"Preostalo gasa (kg, lb, gal ili L)","f_entity_battery":"Baterija senzora (%)","f_entity_signal":"Signal senzora (Bluetooth)","f_cylinder_size":"Veličina boce","f_unit":"Jedinica","f_capacity":"Drugi kapacitet gasa","f_cylinder_color":"Boja boce","f_gas_label":"Oznaka na boci","f_low_level":"Nizak nivo (%)","f_critical_level":"Kritičan nivo (%)","f_battery_low":"Slaba baterija senzora (%)","f_show_remaining":"Prikaži preostali gas","f_show_level":"Prikaži nivo","f_show_battery":"Prikaži bateriju senzora","f_show_signal":"Prikaži signal senzora"},"sv":{"name":"Gasflaska (LPG)","ok":"OK","low":"Låg","critical":"Kritisk","empty":"Tom","unavailable":"Otillgänglig","remaining":"Gas kvar","level":"Nivå","battery":"Batteri","signal":"Signal","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","above_ground":"ovan jord","below_ground":"nedgrävd","color_grey":"Grå","color_red":"Röd","color_green":"Grön","color_blue":"Blå","color_orange":"Orange","color_white":"Vit","f_entity":"Nivå (%, kg, lb, gal eller L)","f_entity_remaining":"Gas kvar (kg, lb, gal eller L)","f_entity_battery":"Sensorbatteri (%)","f_entity_signal":"Sensorsignal (Bluetooth)","f_cylinder_size":"Flaskstorlek","f_unit":"Enhet","f_capacity":"Annan gaskapacitet","f_cylinder_color":"Flaskans färg","f_gas_label":"Etikett på flaskan","f_low_level":"Låg nivå (%)","f_critical_level":"Kritisk nivå (%)","f_battery_low":"Lågt sensorbatteri (%)","f_show_remaining":"Visa gas kvar","f_show_level":"Visa nivå","f_show_battery":"Visa sensorbatteri","f_show_signal":"Visa sensorsignal"},"tr":{"name":"Gaz tüpü (LPG)","ok":"Tamam","low":"Düşük","critical":"Kritik","empty":"Boş","unavailable":"Kullanılamıyor","remaining":"Kalan gaz","level":"Seviye","battery":"Pil","signal":"Sinyal","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","above_ground":"yer üstü","below_ground":"yer altı","color_grey":"Gri","color_red":"Kırmızı","color_green":"Yeşil","color_blue":"Mavi","color_orange":"Turuncu","color_white":"Beyaz","f_entity":"Seviye (%, kg, lb, gal veya L)","f_entity_remaining":"Kalan gaz (kg, lb, gal veya L)","f_entity_battery":"Sensör pili (%)","f_entity_signal":"Sensör sinyali (Bluetooth)","f_cylinder_size":"Tüp boyutu","f_unit":"Birim","f_capacity":"Diğer gaz kapasitesi","f_cylinder_color":"Tüp rengi","f_gas_label":"Tüp üzerindeki etiket","f_low_level":"Düşük seviye (%)","f_critical_level":"Kritik seviye (%)","f_battery_low":"Düşük sensör pili (%)","f_show_remaining":"Kalan gazı göster","f_show_level":"Seviyeyi göster","f_show_battery":"Sensör pilini göster","f_show_signal":"Sensör sinyalini göster"},"uk":{"name":"Газовий балон (ЗВГ)","ok":"ОК","low":"Мало","critical":"Критично","empty":"Порожній","unavailable":"Недоступно","remaining":"Газу залишилось","level":"Рівень","battery":"Батарея","signal":"Сигнал","size_5":"5 кг","size_11":"11 кг","size_33":"33 кг","above_ground":"наземний","below_ground":"підземний","color_grey":"Сірий","color_red":"Червоний","color_green":"Зелений","color_blue":"Синій","color_orange":"Помаранчевий","color_white":"Білий","f_entity":"Рівень (%, kg, lb, gal або L)","f_entity_remaining":"Залишок газу (kg, lb, gal або L)","f_entity_battery":"Батарея датчика (%)","f_entity_signal":"Сигнал датчика (Bluetooth)","f_cylinder_size":"Розмір балона","f_unit":"Одиниця вимірювання","f_capacity":"Інша місткість газу","f_cylinder_color":"Колір балона","f_gas_label":"Напис на балоні","f_low_level":"Низький рівень (%)","f_critical_level":"Критичний рівень (%)","f_battery_low":"Низький заряд датчика (%)","f_show_remaining":"Показувати залишок газу","f_show_level":"Показувати рівень","f_show_battery":"Показувати батарею датчика","f_show_signal":"Показувати сигнал датчика"}};

  // dimensions du dessin par format (largeur et hauteur du corps, en unités du viewBox 200 × 250)
  const SIZES = { 5: { W: 76, H: 104 }, 11: { W: 92, H: 134 }, 33: { W: 72, H: 178 } };
  const COLORS = { grey: '#8d949b', red: '#c43c2f', green: '#3f8f4b', blue: '#2f6fb8', orange: '#e08a1e' };
  // couleur personnalisée : nom CSS, #hex, rgb()/hsl() ; une valeur inconnue retombe sur le gris
  const colorOf = (v) => { const x = typeof v === 'string' ? v.trim() : ''; return COLORS[x.toLowerCase()] || (/^(#[0-9a-f]{3,8}|[a-z]+|(rgb|hsl)a?\([\d\s.,%/-]+\))$/i.test(x) ? x : COLORS.grey); };

  // Gas left, in kg per unit. Liquid propane weighs 4.2 lb per US gallon at 60 °F (Propane Education & Research Council, Technical Pocket Guide, table 1A).
  const LB = 0.45359237, GAL = 4.2 * LB, UNITS = { kg: 1, lb: LB, gal: GAL, L: GAL / 3.785411784 };
  const unitOf = (u) => (/^kg$/i.test(u) ? 'kg' : /^lbs?$/i.test(u) ? 'lb' : /^(gal|gallons?)$/i.test(u) ? 'gal' : /^(l|lit(er|re)s?)$/i.test(u) ? 'L' : '');

  // US sizes, dimensions in inches from Manchester Tank's data sheets. d: diameter; h: body height; o: overall height; b: foot ring; k: drawing units per inch.
  // Upright: cap is the propane of a full cylinder. Lying: l is the length and cap the water capacity, because the gauge of a tank shows a share of that.
  const US = {
    '20lb': { d: 12.2, h: 13, o: 17.8, b: 8.6, k: 9, cap: 20, unit: 'lb' },
    '24gal': { d: 15.1, h: 41, o: 46.6, b: 14, k: 4.1, cap: 100 / 4.2, unit: 'gal' },
    '48gal': { d: 24, h: 34.1, o: 41.9, b: 20, k: 4.1, cap: 200 / 4.2, unit: 'gal', ring: 1 },
    '100gal': { d: 30, h: 45.6, o: 53.8, b: 23.1, k: 4.1, cap: 420 / 4.2, unit: 'gal', ring: 1 },
  };
  [[320, 30, 115, 48.25], [500, 41, 104.5, 44], [1000, 41, 188.5, 108]].forEach(([n, d, l, legs]) => {
    US[n + 'gal'] = { d, l, legs, k: 192 / l, cap: n, unit: 'gal' };
    US[n + 'gal_underground'] = { ...US[n + 'gal'], ug: 1 };
  });
  // Lying tank: filled share of the volume -> height of the liquid (share of the diameter). Cylinder with a hemisphere at each end, solved by bisection.
  const height = (g, f) => {
    const c = g.l / g.d - 1, V = (h) => c * (Math.acos(1 - 2 * h) / 4 - (0.5 - h) * Math.sqrt(h - h * h)) + Math.PI * h * h * (1.5 - h) / 3, full = V(1);
    let a = 0, b = 1;
    for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (V(m) / full < f) a = m; else b = m; }
    return f <= 0 ? 0 : f >= 1 ? 1 : (a + b) / 2;
  };
  const CSS_US = `
.us.ok{--gc-liq:rgba(38,120,205,.62)}
.us .bub{animation-name:gcbubus}.us.empty .bubs,.us.unavailable .bubs,.unavailable .needle{display:none}
.needle{transform-box:view-box;transform-origin:100px 54px;transition:transform 1.4s ease}
@keyframes gcbubus{0%{opacity:0;transform:translateY(0)}15%{opacity:.8}80%{opacity:.6}100%{opacity:0;transform:translateY(calc(-1px * var(--rise,0)))}}
`;

  const CSS = `
:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--gc-ok:var(--appliance-ok-color,#43a047);--gc-warn:var(--appliance-warn-color,#ffa000);
  --gc-alert:var(--appliance-alert-color,#db4437);--gc-body:#8d949b;--gc-liq:rgba(255,255,255,.42)}
ha-card.low{--gc-liq:rgba(255,184,48,.66)}ha-card.critical,ha-card.empty{--gc-liq:rgba(255,84,64,.72)}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.ok .badge{background:color-mix(in srgb,var(--gc-ok) 20%,transparent);color:var(--gc-ok)}
.low .badge{background:color-mix(in srgb,var(--gc-warn) 24%,transparent);color:var(--gc-warn)}
.critical .badge,.empty .badge{background:color-mix(in srgb,var(--gc-alert) 22%,transparent);color:var(--gc-alert)}
.body{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin-top:4px}
svg{display:block;flex:0 1 calc(190px * var(--illus-scale,1));width:calc(190px * var(--illus-scale,1));max-width:100%;height:auto;margin:0 auto;cursor:pointer;overflow:visible}
.tiles{flex:1 1 130px;display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:6px;min-width:0}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}.tile.warn .v{color:var(--gc-warn)}.tile.bad .v{color:var(--gc-alert)}
/* ---- compact : petits emplacements fixes ---- */
ha-card.compact{display:flex;flex-direction:column;padding:6px}
.compact .head{flex:none;gap:4px}.compact .title{font-size:12px;line-height:16px}.compact .badge{font-size:10px;padding:0 6px}
.compact .body{flex:1 1 auto;min-height:0;flex-wrap:nowrap;gap:6px;margin-top:3px;align-items:stretch}
.compact svg{flex:1 1 0;min-width:0;width:auto;height:100%;max-width:none;margin:0}
.compact .tiles{flex:0 0 42%;grid-template-columns:1fr;gap:3px;align-content:center}
.compact .tile{padding:2px 5px;border-radius:8px}.compact .tile .l ha-icon{--mdc-icon-size:12px}.compact .tile .v{font-size:12px;line-height:15px;margin-top:0}
/* ---- illustration ---- */
.liq{transition:transform 1.4s ease}
.liq .fl{fill:var(--gc-liq);transition:fill .8s}
.wave{animation:gcwave 3.4s linear infinite}
.bub{fill:#fff;opacity:0;animation:gcbub 4s ease-in infinite}
.empty .liq,.unavailable .liq{opacity:0}
.unavailable svg{filter:grayscale(.85) opacity(.65)}
.critical .valve{animation:gcblink 1.6s ease-in-out infinite}
.noanim *{animation:none!important}
@keyframes gcwave{to{transform:translateX(var(--wl,-92px))}}
@keyframes gcbub{0%{opacity:0;transform:translateY(0)}15%{opacity:.7}85%{opacity:.5}100%{opacity:0;transform:translateY(-60px)}}
@keyframes gcblink{50%{opacity:.55}}
`;

  const TILES = [['remaining', 'mdi:gas-cylinder', 'show_remaining'], ['level', 'mdi:gauge', 'show_level'], ['battery', 'mdi:battery', 'show_battery'], ['signal', 'mdi:bluetooth-connect', 'show_signal']];
  const ENT = { remaining: 'entity_remaining', level: 'entity', battery: 'entity_battery', signal: 'entity_signal' };

  // bouteille de propane : dôme, collerette de protection avec ses ouvertures, robinet en laiton, pied
  const SVG = (size, label, gasLabel) => {
    const g = SIZES[size] || SIZES[11], W = g.W, H = g.H, cx = 100, yb = 226, yt = yb - H, x0 = cx - W / 2, x1 = cx + W / 2, ys = yt + Math.round(W * 0.34);
    const body = `M${x0} ${yb - 10}V${ys}Q${x0} ${yt} ${cx} ${yt}Q${x1} ${yt} ${x1} ${ys}V${yb - 10}Q${x1} ${yb} ${x1 - 10} ${yb}H${x0 + 10}Q${x0} ${yb} ${x0} ${yb - 10}Z`;
    const wl = W; // longueur d'onde = largeur du corps : la boucle d'animation est sans coupure
    const wave = `M${x0 - wl} ${yt}` + `q${wl / 4} -5 ${wl / 2} 0` + `t${wl / 2} 0`.repeat(7) + `V${yb + 12}H${x0 - wl}Z`;
    const ticks = [0.25, 0.5, 0.75].map((p) => `<line x1="${x0 + 5}" x2="${x0 + 13}" y1="${(yb - p * H).toFixed(1)}" y2="${(yb - p * H).toFixed(1)}" stroke="#fff" stroke-opacity=".5" stroke-width="1.4"/>`).join('');
    const bubbles = [[-.2, 0, 3.6], [.18, 1.3, 4.4], [-.05, 2.4, 3.9], [.28, .7, 4.8]].map(([dx, dl, du]) => `<circle class="bub" cx="${(cx + dx * W).toFixed(1)}" cy="${yb - 8}" r="${(1.6 + dl % 1.2).toFixed(1)}" style="animation-delay:${-dl}s;animation-duration:${du}s"/>`).join('');
    const bandY = ys + Math.round(H * 0.16);
    return `<svg viewBox="0 0 200 250" role="img" aria-label="${String(label).replace(/[&<>"]/g, '')}" style="--wl:${-wl}px"><defs>
      <linearGradient id="gcbody" x1="0" y1="0" x2="1" y2="0"><stop offset="0" style="stop-color:color-mix(in srgb,var(--gc-body) 55%,#000)"/><stop offset=".22" style="stop-color:color-mix(in srgb,var(--gc-body) 70%,#fff)"/><stop offset=".55" style="stop-color:var(--gc-body)"/><stop offset="1" style="stop-color:color-mix(in srgb,var(--gc-body) 50%,#000)"/></linearGradient>
      <linearGradient id="gcbrass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8d6a1d"/><stop offset=".4" stop-color="#e4c158"/><stop offset="1" stop-color="#7a5a14"/></linearGradient>
      <radialGradient id="gcshadow"><stop offset="0" stop-color="#000" stop-opacity=".38"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
      <clipPath id="gcclip"><path d="${body}"/></clipPath></defs>
      <ellipse cx="${cx}" cy="${yb + 8}" rx="${W * 0.7}" ry="6" fill="url(#gcshadow)"/>
      <rect x="${x0 + 5}" y="${yb - 3}" width="${W - 10}" height="11" rx="4" fill="#3a3f45"/>
      <!-- robinet en laiton, volant, sortie -->
      <rect class="valve" x="${cx - 6}" y="${yt - 28}" width="12" height="20" rx="2" fill="url(#gcbrass)"/>
      <rect class="valve" x="${cx + 4}" y="${yt - 24}" width="16" height="7" rx="2" fill="url(#gcbrass)"/>
      <ellipse cx="${cx}" cy="${yt - 30}" rx="14" ry="3.6" fill="#c9372c"/>
      <!-- corps -->
      <path d="${body}" fill="url(#gcbody)"/>
      <path d="${body}" fill="#000" opacity=".3"/>
      <g clip-path="url(#gcclip)">
        <g class="liq" id="gcliq" style="transform:translateY(${H}px)">
          <path class="fl wave" d="${wave}"/>
          <line x1="${x0}" x2="${x1}" y1="${yt}" y2="${yt}" stroke="#fff" stroke-opacity=".55" stroke-width="1.2"/>
        </g>
        <g>${bubbles}</g>
        ${ticks}
        <rect x="${x0 + 5}" y="${yt + 10}" width="${Math.max(5, W * 0.07)}" height="${H - 24}" rx="3" fill="#fff" opacity=".16"/>
      </g>
      <!-- bandeau d'étiquette -->
      <rect x="${x0}" y="${bandY}" width="${W}" height="${Math.round(H * 0.17)}" fill="#fff" opacity=".88"/>
      <text x="${cx}" y="${bandY + Math.round(H * 0.17) * 0.68}" text-anchor="middle" font-size="${Math.round(W * 0.14)}" font-weight="700" letter-spacing="1" fill="#2b2f33" font-family="system-ui,-apple-system,Roboto,sans-serif">${String(gasLabel).replace(/[&<>"]/g, '')}</text>
      <!-- collerette de protection -->
      <rect x="${cx - W * 0.3}" y="${yt - 12}" width="${W * 0.6}" height="17" rx="4" fill="color-mix(in srgb,var(--gc-body) 60%,#000)"/>
      <ellipse cx="${cx - W * 0.14}" cy="${yt - 3}" rx="5.5" ry="3.4" fill="#12151a" opacity=".75"/><ellipse cx="${cx + W * 0.14}" cy="${yt - 3}" rx="5.5" ry="3.4" fill="#12151a" opacity=".75"/>
    </svg>`;
  };

  // US cylinders and tanks. Same viewBox as above, so the card keeps its size.
  const SVG_US = (size, label, gasLabel, low, crit) => {
    const g = US[size], n = (v) => +v.toFixed(2), esc = (v) => String(v).replace(/[&<>"]/g, ''), cx = 100, k = g.k, W = n(g.d * k);
    const font = `font-family="'Helvetica Neue',Arial,sans-serif" text-rendering="geometricPrecision"`;
    const text = esc(gasLabel);
    // plate with the label: the letters shrink with a long text (0.92 em per letter also covers wide fonts)
    const plate = (y, w, h) => { const fs = n(Math.min(h * 0.62, (w - 8) / Math.max(1, text.length * 0.92))); return text ? `<rect x="${n(cx - w / 2)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="2.5" fill="#fff" opacity=".9"/><text class="lab" x="${cx}" y="${n(y + h / 2 + fs * 0.36)}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="#2b2f33" ${font}>${text}</text>` : ''; };
    const mix = (p, c) => `color-mix(in srgb,var(--gc-body) ${p}%,${c})`, stop = (o, c) => `<stop offset="${o}" style="stop-color:${c}"/>`;
    // the liquid: a wave that moves by one wavelength, from the top of the vessel (yt) down
    const liquid = (x0, w, yt, h, amp) => {
      const wl = n(w / 2), crest = `M${n(x0 - wl)} ${n(yt)}q${n(wl / 4)} ${-amp} ${n(wl / 2)} 0` + `t${n(wl / 2)} 0`.repeat(8);
      return { wl, svg: `<g class="liq" id="gcliq" style="transform:translateY(${n(h)}px)"><path class="fl wave" d="${crest}V${n(yt + 2 * h + 12)}H${n(x0 - wl)}Z"/><path class="wave" d="${crest}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.2"/></g>
        <g class="bubs">${[[-.31, 0, 3.6], [.18, 1.3, 4.4], [-.08, 2.4, 3.9], [.33, .7, 4.8]].map(([dx, dl, du]) => `<circle class="bub" cx="${n(cx + dx * w)}" cy="${n(yt + h - 3)}" r="${n(1.3 + dl % 1)}" style="animation-delay:${-dl}s;animation-duration:${du}s"/>`).join('')}</g>` };
    };
    const open = (wl, defs) => `<svg viewBox="0 0 200 250" role="img" aria-label="${esc(label)}" style="--wl:${-wl}px"><defs>
      <linearGradient id="gcbrass" x1="0" x2="1"><stop offset="0" stop-color="#8d6a1d"/><stop offset=".4" stop-color="#e4c158"/><stop offset="1" stop-color="#7a5a14"/></linearGradient>
      <radialGradient id="gcshadow"><stop offset="0" stop-color="#000" stop-opacity=".38"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
      ${defs}</defs>`;

    if (!g.l) { /* ---- upright cylinder ---- */
      const yb = 236, foot = n(1.5 * k), y1 = n(yb - foot), yt = n(yb - g.h * k), H = n(y1 - yt), top = n(yb - g.o * k), x0 = n(cx - W / 2), x1 = n(cx + W / 2), hd = n(W * (size === '20lb' ? 0.3 : 0.25));
      const body = `M${x0} ${n(yt + hd)}C${x0} ${n(yt + hd * .35)} ${n(cx - W * .3)} ${yt} ${cx} ${yt}S${x1} ${n(yt + hd * .35)} ${x1} ${n(yt + hd)}V${n(y1 - hd)}C${x1} ${n(y1 - hd * .35)} ${n(cx + W * .3)} ${y1} ${cx} ${y1}S${x0} ${n(y1 - hd * .35)} ${x0} ${n(y1 - hd)}Z`;
      const L = liquid(x0, W, yt, H, 5), cw = n(g.ring ? W * .54 : 8.4 * k), c0 = n(cx - cw / 2), c1 = n(cx + cw / 2), cb = n(yt + (g.ring ? 6 : 8)), ch = n(cb - top), bw = n(g.b * k);
      const seam = (y) => `<path d="M${x0} ${n(y)}q${n(W / 2)} 5 ${W} 0" fill="none" stroke="#000" stroke-opacity=".2"/><path d="M${x0} ${n(y + 1.2)}q${n(W / 2)} 5 ${W} 0" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width=".8"/>`;
      // brass valve with its outlet and handwheel, seen between the wings of the collar
      const vy = n(top + ch * .2), hub = n(vy + ch * .38), wx = n(cx - ch * .3), ww = n(ch * .6);
      const valve = `<g class="valve"><rect x="${cx - 4}" y="${n(vy + 4)}" width="8" height="${n(yt - 1 - vy)}" rx="1.5" fill="url(#gcbrass)"/><circle cx="${cx}" cy="${hub}" r="${n(ch * .17)}" fill="url(#gcbrass)" stroke="#6b4f12" stroke-width=".7"/><circle cx="${cx}" cy="${hub}" r="${n(ch * .08)}" fill="#3d2c08"/><rect x="${wx}" y="${vy}" width="${ww}" height="4.4" rx="2" fill="#59616a"/><rect x="${wx}" y="${vy}" width="${ww}" height="1.5" rx=".8" fill="#b9c1c8"/></g>`;
      const cs = n(cw * .27), wing = (a, b, d) => `<path d="M${a} ${top}H${b}L${n(b - d)} ${cb}H${a}Z" fill="url(#gcbody)" stroke="#000" stroke-opacity=".22" stroke-width=".7"/>`;
      const back = (y, h) => `<rect x="${n(c0 + cs - 1)}" y="${n(y)}" width="${n(cw - 2 * cs + 2)}" height="${n(h)}" fill="${mix(62, '#000')}"/>`;
      const cap = (x, y, r, c) => `<rect x="${n(cx + cw * x)}" y="${n(top + ch * y)}" width="${n(cw * .1)}" height="${ch}" rx="${r}" fill="${c}"/>`;
      const collar = g.ring
        ? `<rect x="${c0}" y="${n(top + 4)}" width="${cw}" height="${n(ch - 4)}" rx="3" fill="url(#gcbody)" stroke="#000" stroke-opacity=".18" stroke-width=".7"/>
          <clipPath id="gcwin"><rect x="${n(cx - cw * .33)}" y="${n(top + ch * .36)}" width="${n(cw * .5)}" height="${n(ch * .38)}" rx="${n(ch * .18)}"/></clipPath>
          <g clip-path="url(#gcwin)"><rect x="${c0}" y="${top}" width="${cw}" height="${ch}" fill="#23282d"/><g class="valve">${cap(-.24, .44, 1.5, '#c9372c')}${cap(-.11, .5, 1, 'url(#gcbrass)')}${cap(.02, .46, 1.5, '#2f8a4b')}</g></g>
          <rect x="${n(c1 - cw * .13)}" y="${n(top + ch * .38)}" width="${n(cw * .07)}" height="${n(ch * .34)}" rx="2.4" fill="#23282d" opacity=".8"/>
          <rect x="${n(c0 - 2)}" y="${top}" width="${n(cw + 4)}" height="6.4" rx="2.6" fill="#24508f"/><rect x="${n(c0 + 1)}" y="${n(top + 1)}" width="${n(cw - 2)}" height="1.6" rx=".8" fill="#fff" opacity=".35"/>`
        : back(top + ch * .62, ch * .38) + back(top + 1.5, ch * .16) + valve + wing(c0, n(c0 + cs), 1.5) + wing(c1, n(c1 - cs), -1.5);
      const lug = (x) => `<circle cx="${n(x)}" cy="${n(yt + hd * .22)}" r="5.2" fill="none" stroke="${mix(80, '#000')}" stroke-width="2.6"/>`;
      const ticks = [.25, .5, .75].map((p) => `<path class="mark" d="M${n(x0 + W * .03)} ${n(y1 - p * H)}h${n(W * .07)}" stroke="#1d2429" stroke-opacity=".55" stroke-width="1.4"/>`).join('');
      return `${open(L.wl, `<linearGradient id="gcbody" x1="0" x2="1">${stop(0, mix(66, '#000'))}${stop(.2, mix(86, '#fff'))}${stop(.42, mix(60, '#fff'))}${stop(.7, mix(94, '#000'))}${stop(1, mix(60, '#000'))}</linearGradient><clipPath id="gcclip"><path d="${body}"/></clipPath>`)}
      <ellipse cx="${cx}" cy="${yb + 1}" rx="${n(W * .66)}" ry="6" fill="url(#gcshadow)"/>
      <path d="M${n(cx - bw / 2 + 2)} ${n(y1 - hd * .7)}h${n(bw - 4)}l2 ${n(hd * .7 + foot - 1)}q0 1-1 1h${n(-bw + 2)}q-1 0-1-1Z" fill="${size === '24gal' ? '#2a2e33' : mix(72, '#000')}"/>
      ${g.ring ? lug(cx - W * .36) + lug(cx + W * .36) + collar : ''}
      <path class="tank" d="${body}" fill="url(#gcbody)"/>
      <g clip-path="url(#gcclip)">${L.svg}${seam(yt + hd)}${size === '20lb' ? seam(yt + H * .52) : ''}${ticks}<rect x="${n(x0 + W * .2)}" y="${n(yt + hd * .5)}" width="${n(W * .07)}" height="${n(H - hd)}" rx="${n(W * .035)}" fill="#fff" opacity=".4"/></g>
      <path d="${body}" fill="none" stroke="#000" stroke-opacity=".2" stroke-width=".8"/>
      ${plate(yt + hd + H * .1, W * .76, Math.min(18, W * .2))}
      ${g.ring ? '' : collar}
    </svg>`;
    }

    /* ---- lying tank: seen from its long side; the dial is the float gauge of the tank, enlarged ---- */
    const D = W, len = n(g.l * k), x0 = n(cx - len / 2), x1 = n(cx + len / 2), r = n(D / 2), ground = Math.round(232 - 18 * k - D), yt = n(g.ug ? ground + 18 * k : 229 - 4.5 * k - D), yb = n(yt + D);
    const body = `M${n(x0 + r)} ${yt}H${n(x1 - r)}A${r} ${r} 0 0 1 ${n(x1 - r)} ${yb}H${n(x0 + r)}A${r} ${r} 0 0 1 ${n(x0 + r)} ${yt}Z`;
    const L = liquid(x0, len, yt, D, 3), lx = g.legs * k / 2, fw = 5 * k;
    const legs = [-lx, lx].map((x) => `<rect x="${n(cx + x - fw / 2)}" y="${n(yb - 4)}" width="${n(fw)}" height="${n(4.5 * k + 4)}" rx="1" fill="${mix(70, '#000')}"/>`).join('');
    const lugs = [x0 + r, x1 - r].map((x) => `<path d="M${n(x - 4)} ${n(yt + 1)}l2.2-5q1.8-1.8 3.6 0l2.2 5" fill="none" stroke="${mix(76, '#000')}" stroke-width="1.8"/>`).join('');
    // marks at 20, 40, 60 and 80 % of the volume; 80 % is as full as a tank may be
    const ticks = [20, 40, 60, 80].map((p) => { const max = p === 80, h = max ? 13 : 8; return `<path class="mark" d="M${n(x1 - r - h)} ${n(yb - height(g, p / 100) * D)}h${h}" stroke="${max ? '#c62828' : '#1d2429'}" stroke-opacity="${max ? .95 : .6}" stroke-width="1.4"/>`; }).join('');
    // cover over the valves and the gauge: blue dome above ground, black riser with its lid below ground
    const dw = n(17 * k), dh = n(8 * k), dx = n(cx - dw / 2), dr = n(dx + dw), t = n(g.ug ? ground - 9 * k : yt - dh), w2 = n(dw * .8);
    const cap = g.ug
      ? `<path d="M${n(cx - w2 / 2)} ${n(yt + 2)}L${n(dx + 1)} ${n(t + 4 * k)}H${n(dr - 1)}L${n(cx + w2 / 2)} ${n(yt + 2)}Z" fill="url(#gcriser)"/><path d="M${n(dx - 1.5)} ${n(t + 4.4 * k)}V${n(t + 2.4 * k)}Q${n(dx + dw * .1)} ${t} ${cx} ${t}T${n(dr + 1.5)} ${n(t + 2.4 * k)}V${n(t + 4.4 * k)}Z" fill="url(#gcriser)" stroke="#000" stroke-opacity=".5" stroke-width=".6"/><path d="M${n(dx + dw * .2)} ${n(t + 1.7 * k)}Q${n(cx - dw * .1)} ${n(t + .7 * k)} ${n(cx + dw * .1)} ${n(t + .7 * k)}" stroke="#fff" stroke-opacity=".5" stroke-width="1.2" fill="none" stroke-linecap="round"/>`
      : `<path d="M${dx} ${n(yt + 1)}V${n(yt - dh * .5)}Q${dx} ${t} ${n(dx + dw * .3)} ${t}H${n(dx + dw * .7)}Q${dr} ${t} ${dr} ${n(yt - dh * .5)}V${n(yt + 1)}Q${cx} ${n(yt + 3)} ${dx} ${n(yt + 1)}Z" fill="url(#gcdome)" stroke="#12294d" stroke-opacity=".6" stroke-width=".7"/><path d="M${n(dx + dw * .16)} ${n(yt - dh * .72)}Q${n(dx + dw * .24)} ${n(yt - dh * .86)} ${n(dx + dw * .5)} ${n(yt - dh * .86)}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.2" stroke-linecap="round"/>`;
    // dial: 0 to 100 % over 270°, red and orange up to the limits of the card, grey above 80 %
    const at = (p, q) => { const a = (p * 2.7 - 225) * Math.PI / 180; return [n(100 + q * Math.cos(a)), n(54 + q * Math.sin(a))]; };
    const arc = (a, b, c) => (b > a ? `<path d="M${at(a, 40)}A40 40 0 ${(b - a) * 2.7 > 180 ? 1 : 0} 1 ${at(b, 40)}" fill="none" stroke="${c}" stroke-width="3.4"/>` : '');
    const dial = `<path d="M${n(cx - dw * .3)} ${n(t + 1)}L74 88H126L${n(cx + dw * .3)} ${n(t + 1)}Z" fill="var(--secondary-text-color,#888)" opacity=".16"/>
      <g class="dial"><circle cx="100" cy="54" r="49" fill="url(#gcbezel)"/><circle cx="100" cy="54" r="44.5" fill="url(#gcface)"/>
      ${arc(0, Math.min(crit, 100), 'var(--gc-alert)')}${arc(crit, Math.min(low, 100), 'var(--gc-warn)')}${arc(Math.max(80, low), 100, '#9aa3ab')}
      ${Array.from({ length: 21 }, (_, i) => `<path d="M${at(i * 5, 42)}L${at(i * 5, i % 2 ? 38.5 : 36)}" stroke="#23282d" stroke-width="${i % 2 ? .8 : 1.4}"/>`).join('')}
      ${[0, 20, 40, 60, 80, 100].map((p) => { const [x, y] = at(p, 29); return `<text x="${x}" y="${n(y + 3.2)}" text-anchor="middle" font-size="9" font-weight="600" fill="#23282d" ${font}>${p}</text>`; }).join('')}
      <text x="100" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#23282d" ${font}>%</text>
      <g class="needle" id="gcneedle" style="transform:rotate(-135deg)"><path d="M97.6 63L99 31.5H101L102.4 63Z" fill="#c62828"/></g><circle cx="100" cy="54" r="4.6" fill="#2a2e33"/><circle cx="98.8" cy="52.8" r="1.4" fill="#fff" opacity=".5"/>
      <path d="M64 38A40 40 0 0 1 104 14Q80 22 64 38Z" fill="#fff" opacity=".35"/></g>`;
    // below ground: soil with stones around the tank, grass at ground level in front of the riser
    const line = `Q52 ${ground - 3} 100 ${ground}T198 ${ground}`;
    const soil = `<path d="M2 ${ground}${line}V238Q198 248 188 248H12Q2 248 2 238Z" fill="url(#gcsoil)"/>` + [[12, ground + 15, 4, 2.6], [185, ground + 17, 4.6, 2.8], [30, 240, 5, 3], [160, 241, 6, 3.4], [96, 242, 4, 2.4], [58, ground + 11, 3, 2], [146, ground + 10, 3.4, 2.2], [190, 230, 3.6, 2.4], [9, 228, 3.4, 2.2]].map(([x, y, a, b]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#a99a88" opacity=".55"/>`).join('');
    const grass = () => `<g class="grass"><path d="M2 ${ground + 5}V${ground}${line}V${ground + 5}Q148 ${ground + 8} 100 ${ground + 5}T2 ${ground + 5}Z" fill="#5b8f3a"/>${Array.from({ length: 30 }, (_, i) => i * 6.6 + 4).filter((x) => Math.abs(x - 100) > dw / 2 + 3).map((x, i) => `<path d="M${n(x)} ${ground + 1}l${i % 3 - 1} ${-4 - i * 7 % 4}" stroke="#6da346" stroke-width="1.3" stroke-linecap="round"/>`).join('')}</g>`;
    return `${open(L.wl, `<linearGradient id="gcbody" x1="0" y1="0" x2="0" y2="1">${stop(0, mix(92, '#000'))}${stop(.14, mix(64, '#fff'))}${stop(.45, mix(98, '#000'))}${stop(.8, mix(80, '#000'))}${stop(1, mix(58, '#000'))}</linearGradient>
      <linearGradient id="gcdome" x1="0" x2="1"><stop offset="0" stop-color="#17386d"/><stop offset=".35" stop-color="#3c74bf"/><stop offset="1" stop-color="#142f5c"/></linearGradient>
      <linearGradient id="gcriser" x1="0" x2="1"><stop offset="0" stop-color="#15181b"/><stop offset=".32" stop-color="#565d64"/><stop offset="1" stop-color="#101214"/></linearGradient>
      <linearGradient id="gcsoil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a5a3c"/><stop offset=".4" stop-color="#6a4c32"/><stop offset="1" stop-color="#4c3623"/></linearGradient>
      <linearGradient id="gcbezel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d5dade"/><stop offset=".5" stop-color="#7b838a"/><stop offset="1" stop-color="#41474d"/></linearGradient>
      <radialGradient id="gcface"><stop offset=".6" stop-color="#fdfdfb"/><stop offset="1" stop-color="#e2e5e6"/></radialGradient>
      <clipPath id="gcclip"><path d="${body}"/></clipPath>`)}
      ${g.ug ? soil : `<ellipse cx="${cx}" cy="230" rx="96" ry="5.5" fill="url(#gcshadow)"/>`}
      ${dial}${legs}${lugs}${g.ug ? cap : ''}
      <path class="tank" d="${body}" fill="url(#gcbody)"/>
      <g clip-path="url(#gcclip)">${L.svg}${ticks}<rect x="${n(x0 + r * .7)}" y="${n(yt + D * .13)}" width="${n(len - r * 1.4)}" height="${n(D * .07)}" rx="${n(D * .035)}" fill="#fff" opacity=".4"/>
        <path d="M${n(x0 + r)} ${yt}q-3 ${r} 0 ${D}M${n(x1 - r)} ${yt}q3 ${r} 0 ${D}" fill="none" stroke="#000" stroke-opacity=".16"/></g>
      <path d="${body}" fill="none" stroke="#000" stroke-opacity=".28" stroke-width=".8"/>
      ${plate(yt + D * .5 - 7, 62, 14)}${g.ug ? grass() : cap}
    </svg>`;
  };

  class ApplianceGasCylinderCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'battery signal',
      };
    }
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {});
      return { entity: ids.find((i) => /^sensor\./.test(i) && /(gas|propane|propan|lpg|gpl|mopeka|cylinder|bouteille)/i.test(i) && !/(battery|batterie|signal|rssi|voltage)/i.test(i)) || '', cylinder_size: 11 };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { cylinder_size: 11, low_level: 20, critical_level: 10, battery_low: 20, ...Object.fromEntries(TILES.map(([, , o]) => [o, true])), ...c };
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
    _unit(id, d) { const s = this._st(id); return String((s && s.attributes && s.attributes.unit_of_measurement) || d).trim(); }
    _fmt(v, d = 1) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    _size() { const s = String(this._c.cylinder_size); return SIZES[s] || US[s] ? s : '11'; }
    // unit of the gas left and of `capacity`: kg, lb, gal or L; without the option kg, or the unit of the US size
    _u() { return unitOf(this._c.unit) || (US[this._size()] || { unit: 'kg' }).unit; }
    // gaz net contenu quand la bouteille est pleine (kg) : le format (5 / 11 / 33), ou capacity (dans l'unité `unit`) pour un autre format
    _cap() { const n = Number(this._c.capacity), g = US[this._size()]; return n > 0 ? n * UNITS[this._u()] : g ? g.cap * UNITS[g.unit] : Number(this._size()); }
    // masse en kg (les capteurs donnent aussi des grammes, des livres, des gallons US ou des litres)
    _kg(v, unit) { return /^g$/i.test(unit) ? v / 1000 : v * (UNITS[unitOf(unit)] || 1); }

    _compute() {
      const c = this._c, cap = this._cap();
      let pct = NaN, kg = NaN;
      const ev = this._num(c.entity), eu = this._unit(c.entity, '%');
      if (!isNaN(ev)) { if (/^g$/i.test(eu) || unitOf(eu)) kg = this._kg(ev, eu); else pct = ev; }
      const rv = this._num(c.entity_remaining);
      if (!isNaN(rv)) kg = this._kg(rv, this._unit(c.entity_remaining, 'kg'));
      if (isNaN(pct) && !isNaN(kg)) pct = kg / cap * 100;
      if (isNaN(kg) && !isNaN(pct)) kg = cap * pct / 100;
      if (!isNaN(pct)) pct = Math.max(0, Math.min(100, pct));
      const low = Number(c.low_level) > 0 ? Number(c.low_level) : 20, crit = Number(c.critical_level) > 0 ? Number(c.critical_level) : 10;
      const lvl = isNaN(pct) ? 'unavailable' : pct <= 2 ? 'empty' : pct <= crit ? 'critical' : pct <= low ? 'low' : 'ok';
      const bat = this._num(c.entity_battery);
      return { lvl, pct, kg, bat, lowBat: !isNaN(bat) && bat < Number(c.battery_low) };
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const us = US[this._size()], c = this._c, name = c.name || this._t('name'), gas = c.gas_label || 'PROPANE';
      root.innerHTML = `<style>${CSS}${us ? CSS_US : ''}</style><ha-card>
        <div class="head"><div class="title" id="gctitle"></div><div class="badge" id="gcbadge"></div></div>
        <div class="body">${us ? SVG_US(this._size(), name, gas, Number(c.low_level) > 0 ? Number(c.low_level) : 20, Number(c.critical_level) > 0 ? Number(c.critical_level) : 10) : SVG(this._size(), name, gas)}
          <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
        </div></ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity || this._c.entity_remaining));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more(this._c[ENT[el.dataset.k]])));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card, { lvl, pct, kg, bat, lowBat } = this._compute();
      card.className = `${lvl}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}${US[this._size()] ? ' us' : ''}`;
      const us = US[this._size()], f = isNaN(pct) ? 0 : pct / 100;
      // US sizes without a colour: white, the tank below ground dark green
      card.style.setProperty('--gc-body', us && (!c.cylinder_color || /^white$/i.test(c.cylinder_color)) ? (us.ug && !c.cylinder_color ? '#2f7565' : '#e6eaec') : colorOf(c.cylinder_color));
      // niveau : la surface du gaz liquide descend de la hauteur du corps quand la bouteille se vide
      const H = us ? (us.l ? us.d : us.h - 1.5) * us.k : SIZES[this._size()].H, fill = us && us.l ? height(us, f) : f;
      r.getElementById('gcliq').style.transform = `translateY(${((1 - fill) * H).toFixed(1)}px)`;
      if (us) {
        r.querySelector('svg').style.setProperty('--rise', Math.max(0, fill * H - 5).toFixed(1)); // the bubbles stop at the surface
        const needle = r.getElementById('gcneedle'); if (needle) needle.style.transform = `rotate(${(f * 270 - 135).toFixed(1)}deg)`;
      }
      r.getElementById('gctitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('gcbadge'); badge.textContent = this._t(lvl); badge.style.display = c.show_status === false ? 'none' : '';

      const unit = this._u(), left = kg / UNITS[unit], keep = !!us && !!(c.entity || c.entity_remaining); // US sizes keep their tiles without a value, so the card keeps its height
      const V = {
        remaining: [!isNaN(kg) || keep, this._fmt(left, left < 10 ? 2 : 1), unit],
        level: [!isNaN(pct) || keep, this._fmt(pct, 0), '%'],
        battery: [c.entity_battery, this._fmt(bat, 0), this._unit(c.entity_battery, '%')],
        signal: [c.entity_signal, this._fmt(this._num(c.entity_signal), 0), isNaN(this._num(c.entity_signal)) ? '' : this._unit(c.entity_signal, '%')],
      };
      // signal sous forme de texte (« Bon », « good »…) : on affiche l'état tel quel
      const sg = this._st(c.entity_signal); if (this._ok(sg) && isNaN(this._num(c.entity_signal))) V.signal[1] = String(sg.state);
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`); const [show, val, vu] = V[k];
        el.classList.toggle('hide', !show || c[opt] === false);
        el.classList.toggle('warn', ((k === 'remaining' || k === 'level') && lvl === 'low') || (k === 'battery' && lowBat));
        el.classList.toggle('bad', (k === 'remaining' || k === 'level') && (lvl === 'critical' || lvl === 'empty'));
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = vu ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceGasCylinderCard);

  /* ---- éditeur visuel ---- */
  class ApplianceGasCylinderCardEditor extends HTMLElement {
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
      const tr = { ...T.en, ...T[window.applianceLang(T, this._c, this._hass)] };
      const ent = (name, domain) => ({ name, selector: { entity: domain ? { domain } : {} } });
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      const num = (name, def, min, max, step, unit) => ({ name, ...(def != null ? { default: def } : {}), selector: { number: { min, max, step, mode: 'box', unit_of_measurement: unit } } });
      const sel = (name, def, opts) => ({ name, default: def, selector: { select: { mode: 'dropdown', options: opts.map(([value, k]) => ({ value, label: tr[k] || k })) } } });
      const us = US[this._c.cylinder_size], unit = unitOf(this._c.unit) || (us ? us.unit : 'kg');
      const sizes = [[5, 'size_5'], [11, 'size_11'], [33, 'size_33'], ['20lb', '20 lb'], ['24gal', '24 gal (100 lb)'], ['48gal', '48 gal (200 lb)'], ['100gal', '100 gal (420 lb)'], ...['above_ground', 'below_ground'].flatMap((k, i) => [320, 500, 1000].map((n) => [`${n}gal${i ? '_underground' : ''}`, `${n} gal, ${tr[k]}`]))];
      this._form.hass = this._hass; this._form.data = { ...this._c };
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ent('entity', 'sensor'), ent('entity_remaining', 'sensor'), ent('entity_battery', 'sensor'), ent('entity_signal', 'sensor'),
        { type: 'grid', name: '', schema: [sel('cylinder_size', 11, sizes), sel('unit', unit, [['kg', 'kg'], ['lb', 'lb'], ['gal', 'gal (US)'], ['L', 'L']]), num('capacity', null, 1, unit === 'kg' && !us ? 100 : 5000, 0.5, unit)] },
        { type: 'grid', name: '', schema: [sel('cylinder_color', !us ? 'grey' : us.ug ? undefined : 'white', [['white', 'color_white'], ['grey', 'color_grey'], ['red', 'color_red'], ['green', 'color_green'], ['blue', 'color_blue'], ['orange', 'color_orange']]), { name: 'gas_label', selector: { text: {} } }] },
        { type: 'grid', name: '', schema: [num('low_level', 20, 1, 100, 1, '%'), num('critical_level', 10, 1, 100, 1, '%'), num('battery_low', 20, 1, 100, 1, '%')] },
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('compact', false), bool('show_status'), ...TILES.map(([, , o]) => bool(o)), bool('animations')] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => tr[`f_${s.name}`] || window.applianceEditorLabel(s.name, this._hass);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceGasCylinderCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Bouteille de gaz GPL / propane animée (5, 11 ou 33 kg), bouteilles et cuves américaines de 20 lb à 1000 gal, hors sol ou enterrées : niveau du gaz liquide, reste en kg, lb, gal ou L et en %, seuils bas et critique, batterie et signal du capteur Bluetooth.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/gas-cylinder.md',
  });
})();
