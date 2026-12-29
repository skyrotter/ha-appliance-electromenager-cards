/* Carte « Bouteille de gaz GPL / propane » — custom:appliance-gas-cylinder-card
 * Bouteille de propane (5, 11 ou 33 kg) dessinée en SVG : le niveau du gaz liquide monte et descend avec une surface qui ondule,
 * des bulles remontent, la couleur du liquide passe à l'orange (niveau bas) puis au rouge (critique).
 * Capteurs : niveau en % (ou en kg), gaz restant en kg, batterie et signal du capteur Bluetooth (Mopeka, EPTTECH, etc.).
 * Tuiles (chacune désactivable) : reste en kg, niveau en %, batterie, signal.
 */
(() => {
  const TAG = 'appliance-gas-cylinder-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Gas cylinder (LPG)","ok":"OK","low":"Low","critical":"Critical","empty":"Empty","unavailable":"Unavailable","remaining":"Gas left","level":"Level","battery":"Battery","signal":"Signal","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","color_grey":"Grey","color_red":"Red","color_green":"Green","color_blue":"Blue","color_orange":"Orange","f_entity":"Level (% or kg)","f_entity_remaining":"Gas left (kg)","f_entity_battery":"Sensor battery (%)","f_entity_signal":"Sensor signal (Bluetooth)","f_cylinder_size":"Cylinder size","f_capacity":"Other gas capacity (kg)","f_cylinder_color":"Cylinder colour","f_gas_label":"Label on the cylinder","f_low_level":"Low level (%)","f_critical_level":"Critical level (%)","f_battery_low":"Low sensor battery (%)","f_show_remaining":"Show gas left","f_show_level":"Show level","f_show_battery":"Show sensor battery","f_show_signal":"Show sensor signal"},"cs":{"name":"Plynová láhev (LPG)","ok":"OK","low":"Málo","critical":"Kritické","empty":"Prázdná","unavailable":"Nedostupné","remaining":"Zbývá plynu","level":"Hladina","battery":"Baterie","signal":"Signál","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","color_grey":"Šedá","color_red":"Červená","color_green":"Zelená","color_blue":"Modrá","color_orange":"Oranžová","f_entity":"Hladina (% nebo kg)","f_entity_remaining":"Zbývající plyn (kg)","f_entity_battery":"Baterie senzoru (%)","f_entity_signal":"Signál senzoru (Bluetooth)","f_cylinder_size":"Velikost láhve","f_capacity":"Jiná kapacita plynu (kg)","f_cylinder_color":"Barva láhve","f_gas_label":"Štítek na láhvi","f_low_level":"Nízká hladina (%)","f_critical_level":"Kritická hladina (%)","f_battery_low":"Slabá baterie senzoru (%)","f_show_remaining":"Zobrazit zbývající plyn","f_show_level":"Zobrazit hladinu","f_show_battery":"Zobrazit baterii senzoru","f_show_signal":"Zobrazit signál senzoru"},"da":{"name":"Gasflaske (LPG)","ok":"OK","low":"Lav","critical":"Kritisk","empty":"Tom","unavailable":"Utilgængelig","remaining":"Gas tilbage","level":"Niveau","battery":"Batteri","signal":"Signal","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","color_grey":"Grå","color_red":"Rød","color_green":"Grøn","color_blue":"Blå","color_orange":"Orange","f_entity":"Niveau (% eller kg)","f_entity_remaining":"Gas tilbage (kg)","f_entity_battery":"Sensorens batteri (%)","f_entity_signal":"Sensorens signal (Bluetooth)","f_cylinder_size":"Flaskestørrelse","f_capacity":"Anden gaskapacitet (kg)","f_cylinder_color":"Flaskens farve","f_gas_label":"Etiket på flasken","f_low_level":"Lavt niveau (%)","f_critical_level":"Kritisk niveau (%)","f_battery_low":"Lavt sensorbatteri (%)","f_show_remaining":"Vis gas tilbage","f_show_level":"Vis niveau","f_show_battery":"Vis sensorens batteri","f_show_signal":"Vis sensorens signal"},"de":{"name":"Gasflasche (Flüssiggas)","ok":"OK","low":"Niedrig","critical":"Kritisch","empty":"Leer","unavailable":"Nicht verfügbar","remaining":"Restgas","level":"Füllstand","battery":"Batterie","signal":"Signal","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","color_grey":"Grau","color_red":"Rot","color_green":"Grün","color_blue":"Blau","color_orange":"Orange","f_entity":"Füllstand (% oder kg)","f_entity_remaining":"Restgas (kg)","f_entity_battery":"Sensorbatterie (%)","f_entity_signal":"Sensorsignal (Bluetooth)","f_cylinder_size":"Flaschengröße","f_capacity":"Andere Gaskapazität (kg)","f_cylinder_color":"Flaschenfarbe","f_gas_label":"Text des Etiketts","f_low_level":"Niedriger Füllstand (%)","f_critical_level":"Kritischer Füllstand (%)","f_battery_low":"Sensorbatterie schwach (%)","f_show_remaining":"Restgas anzeigen","f_show_level":"Füllstand anzeigen","f_show_battery":"Sensorbatterie anzeigen","f_show_signal":"Sensorsignal anzeigen"},"es":{"name":"Bombona de gas (GLP)","ok":"OK","low":"Bajo","critical":"Crítico","empty":"Vacía","unavailable":"No disponible","remaining":"Gas restante","level":"Nivel","battery":"Batería","signal":"Señal","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","color_grey":"Gris","color_red":"Rojo","color_green":"Verde","color_blue":"Azul","color_orange":"Naranja","f_entity":"Nivel (% o kg)","f_entity_remaining":"Gas restante (kg)","f_entity_battery":"Batería del sensor (%)","f_entity_signal":"Señal del sensor (Bluetooth)","f_cylinder_size":"Tamaño de la bombona","f_capacity":"Otra capacidad de gas (kg)","f_cylinder_color":"Color de la bombona","f_gas_label":"Texto de la etiqueta","f_low_level":"Nivel bajo (%)","f_critical_level":"Nivel crítico (%)","f_battery_low":"Batería del sensor baja (%)","f_show_remaining":"Mostrar el gas restante","f_show_level":"Mostrar el nivel","f_show_battery":"Mostrar la batería del sensor","f_show_signal":"Mostrar la señal del sensor"},"fr":{"name":"Bouteille de gaz GPL","ok":"OK","low":"Bas","critical":"Critique","empty":"Vide","unavailable":"Indisponible","remaining":"Gaz restant","level":"Niveau","battery":"Batterie","signal":"Signal","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","color_grey":"Gris","color_red":"Rouge","color_green":"Vert","color_blue":"Bleu","color_orange":"Orange","f_entity":"Niveau (% ou kg)","f_entity_remaining":"Gaz restant (kg)","f_entity_battery":"Batterie du capteur (%)","f_entity_signal":"Signal du capteur (Bluetooth)","f_cylinder_size":"Format de la bouteille","f_capacity":"Autre capacité de gaz (kg)","f_cylinder_color":"Couleur de la bouteille","f_gas_label":"Texte de l'étiquette","f_low_level":"Niveau bas (%)","f_critical_level":"Niveau critique (%)","f_battery_low":"Batterie du capteur faible (%)","f_show_remaining":"Afficher le gaz restant","f_show_level":"Afficher le niveau","f_show_battery":"Afficher la batterie du capteur","f_show_signal":"Afficher le signal du capteur"},"hu":{"name":"Gázpalack (PB)","ok":"OK","low":"Alacsony","critical":"Kritikus","empty":"Üres","unavailable":"Nem elérhető","remaining":"Maradék gáz","level":"Szint","battery":"Akkumulátor","signal":"Jel","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","color_grey":"Szürke","color_red":"Piros","color_green":"Zöld","color_blue":"Kék","color_orange":"Narancs","f_entity":"Szint (% vagy kg)","f_entity_remaining":"Maradék gáz (kg)","f_entity_battery":"Érzékelő akkumulátora (%)","f_entity_signal":"Érzékelő jele (Bluetooth)","f_cylinder_size":"Palack mérete","f_capacity":"Egyéb gázkapacitás (kg)","f_cylinder_color":"Palack színe","f_gas_label":"Címke a palackon","f_low_level":"Alacsony szint (%)","f_critical_level":"Kritikus szint (%)","f_battery_low":"Az érzékelő akkumulátora lemerülőben (%)","f_show_remaining":"Maradék gáz megjelenítése","f_show_level":"Szint megjelenítése","f_show_battery":"Érzékelő akkumulátorának megjelenítése","f_show_signal":"Érzékelő jelének megjelenítése"},"it":{"name":"Bombola del gas (GPL)","ok":"OK","low":"Basso","critical":"Critico","empty":"Vuota","unavailable":"Non disponibile","remaining":"Gas rimasto","level":"Livello","battery":"Batteria","signal":"Segnale","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","color_grey":"Grigio","color_red":"Rosso","color_green":"Verde","color_blue":"Blu","color_orange":"Arancione","f_entity":"Livello (% o kg)","f_entity_remaining":"Gas rimasto (kg)","f_entity_battery":"Batteria del sensore (%)","f_entity_signal":"Segnale del sensore (Bluetooth)","f_cylinder_size":"Dimensione della bombola","f_capacity":"Altra capacità di gas (kg)","f_cylinder_color":"Colore della bombola","f_gas_label":"Etichetta sulla bombola","f_low_level":"Livello basso (%)","f_critical_level":"Livello critico (%)","f_battery_low":"Batteria del sensore scarica (%)","f_show_remaining":"Mostra il gas rimasto","f_show_level":"Mostra il livello","f_show_battery":"Mostra la batteria del sensore","f_show_signal":"Mostra il segnale del sensore"},"nb":{"name":"Gassflaske (LPG)","ok":"OK","low":"Lav","critical":"Kritisk","empty":"Tom","unavailable":"Utilgjengelig","remaining":"Gass igjen","level":"Nivå","battery":"Batteri","signal":"Signal","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","color_grey":"Grå","color_red":"Rød","color_green":"Grønn","color_blue":"Blå","color_orange":"Oransje","f_entity":"Nivå (% eller kg)","f_entity_remaining":"Gass igjen (kg)","f_entity_battery":"Sensorbatteri (%)","f_entity_signal":"Sensorsignal (Bluetooth)","f_cylinder_size":"Flaskestørrelse","f_capacity":"Annen gasskapasitet (kg)","f_cylinder_color":"Flaskefarge","f_gas_label":"Etikett på flasken","f_low_level":"Lavt nivå (%)","f_critical_level":"Kritisk nivå (%)","f_battery_low":"Lavt sensorbatteri (%)","f_show_remaining":"Vis gass igjen","f_show_level":"Vis nivå","f_show_battery":"Vis sensorbatteri","f_show_signal":"Vis sensorsignal"},"nl":{"name":"Gasfles (LPG)","ok":"OK","low":"Laag","critical":"Kritiek","empty":"Leeg","unavailable":"Niet beschikbaar","remaining":"Gas over","level":"Niveau","battery":"Batterij","signal":"Signaal","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","color_grey":"Grijs","color_red":"Rood","color_green":"Groen","color_blue":"Blauw","color_orange":"Oranje","f_entity":"Niveau (% of kg)","f_entity_remaining":"Gas over (kg)","f_entity_battery":"Batterij van de sensor (%)","f_entity_signal":"Signaal van de sensor (Bluetooth)","f_cylinder_size":"Flesgrootte","f_capacity":"Andere gasinhoud (kg)","f_cylinder_color":"Kleur van de fles","f_gas_label":"Label op de fles","f_low_level":"Laag niveau (%)","f_critical_level":"Kritiek niveau (%)","f_battery_low":"Batterij sensor bijna leeg (%)","f_show_remaining":"Resterend gas tonen","f_show_level":"Niveau tonen","f_show_battery":"Batterij van de sensor tonen","f_show_signal":"Signaal van de sensor tonen"},"pl":{"name":"Butla gazowa (LPG)","ok":"OK","low":"Mało","critical":"Krytyczny","empty":"Pusta","unavailable":"Niedostępna","remaining":"Pozostały gaz","level":"Poziom","battery":"Bateria","signal":"Sygnał","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","color_grey":"Szary","color_red":"Czerwony","color_green":"Zielony","color_blue":"Niebieski","color_orange":"Pomarańczowy","f_entity":"Poziom (% lub kg)","f_entity_remaining":"Pozostały gaz (kg)","f_entity_battery":"Bateria czujnika (%)","f_entity_signal":"Sygnał czujnika (Bluetooth)","f_cylinder_size":"Rozmiar butli","f_capacity":"Inna pojemność gazu (kg)","f_cylinder_color":"Kolor butli","f_gas_label":"Etykieta na butli","f_low_level":"Niski poziom (%)","f_critical_level":"Poziom krytyczny (%)","f_battery_low":"Słaba bateria czujnika (%)","f_show_remaining":"Pokaż pozostały gaz","f_show_level":"Pokaż poziom","f_show_battery":"Pokaż baterię czujnika","f_show_signal":"Pokaż sygnał czujnika"},"pt-BR":{"name":"Botijão de gás (GLP)","ok":"OK","low":"Baixo","critical":"Crítico","empty":"Vazio","unavailable":"Indisponível","remaining":"Gás restante","level":"Nível","battery":"Bateria","signal":"Sinal","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","color_grey":"Cinza","color_red":"Vermelho","color_green":"Verde","color_blue":"Azul","color_orange":"Laranja","f_entity":"Nível (% ou kg)","f_entity_remaining":"Gás restante (kg)","f_entity_battery":"Bateria do sensor (%)","f_entity_signal":"Sinal do sensor (Bluetooth)","f_cylinder_size":"Tamanho do botijão","f_capacity":"Outra capacidade de gás (kg)","f_cylinder_color":"Cor do botijão","f_gas_label":"Texto da etiqueta","f_low_level":"Nível baixo (%)","f_critical_level":"Nível crítico (%)","f_battery_low":"Bateria do sensor fraca (%)","f_show_remaining":"Mostrar o gás restante","f_show_level":"Mostrar o nível","f_show_battery":"Mostrar a bateria do sensor","f_show_signal":"Mostrar o sinal do sensor"},"pt-PT":{"name":"Botija de gás (GPL)","ok":"OK","low":"Baixo","critical":"Crítico","empty":"Vazia","unavailable":"Indisponível","remaining":"Gás restante","level":"Nível","battery":"Bateria","signal":"Sinal","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","color_grey":"Cinzento","color_red":"Vermelho","color_green":"Verde","color_blue":"Azul","color_orange":"Laranja","f_entity":"Nível (% ou kg)","f_entity_remaining":"Gás restante (kg)","f_entity_battery":"Bateria do sensor (%)","f_entity_signal":"Sinal do sensor (Bluetooth)","f_cylinder_size":"Tamanho da botija","f_capacity":"Outra capacidade de gás (kg)","f_cylinder_color":"Cor da botija","f_gas_label":"Texto da etiqueta","f_low_level":"Nível baixo (%)","f_critical_level":"Nível crítico (%)","f_battery_low":"Bateria do sensor fraca (%)","f_show_remaining":"Mostrar o gás restante","f_show_level":"Mostrar o nível","f_show_battery":"Mostrar a bateria do sensor","f_show_signal":"Mostrar o sinal do sensor"},"ro":{"name":"Butelie de gaz (GPL)","ok":"OK","low":"Scăzut","critical":"Critic","empty":"Goală","unavailable":"Indisponibil","remaining":"Gaz rămas","level":"Nivel","battery":"Baterie","signal":"Semnal","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","color_grey":"Gri","color_red":"Roșu","color_green":"Verde","color_blue":"Albastru","color_orange":"Portocaliu","f_entity":"Nivel (% sau kg)","f_entity_remaining":"Gaz rămas (kg)","f_entity_battery":"Bateria senzorului (%)","f_entity_signal":"Semnalul senzorului (Bluetooth)","f_cylinder_size":"Mărimea buteliei","f_capacity":"Altă capacitate de gaz (kg)","f_cylinder_color":"Culoarea buteliei","f_gas_label":"Eticheta de pe butelie","f_low_level":"Nivel scăzut (%)","f_critical_level":"Nivel critic (%)","f_battery_low":"Baterie senzor descărcată (%)","f_show_remaining":"Afișează gazul rămas","f_show_level":"Afișează nivelul","f_show_battery":"Afișează bateria senzorului","f_show_signal":"Afișează semnalul senzorului"},"ru":{"name":"Газовый баллон (СУГ)","ok":"ОК","low":"Мало","critical":"Критично","empty":"Пуст","unavailable":"Недоступно","remaining":"Газа осталось","level":"Уровень","battery":"Батарея","signal":"Сигнал","size_5":"5 кг","size_11":"11 кг","size_33":"33 кг","color_grey":"Серый","color_red":"Красный","color_green":"Зелёный","color_blue":"Синий","color_orange":"Оранжевый","f_entity":"Уровень (% или кг)","f_entity_remaining":"Остаток газа (кг)","f_entity_battery":"Батарея датчика (%)","f_entity_signal":"Сигнал датчика (Bluetooth)","f_cylinder_size":"Размер баллона","f_capacity":"Другая ёмкость газа (кг)","f_cylinder_color":"Цвет баллона","f_gas_label":"Надпись на баллоне","f_low_level":"Низкий уровень (%)","f_critical_level":"Критический уровень (%)","f_battery_low":"Низкий заряд датчика (%)","f_show_remaining":"Показывать остаток газа","f_show_level":"Показывать уровень","f_show_battery":"Показывать батарею датчика","f_show_signal":"Показывать сигнал датчика"},"sr":{"name":"Плинска боца (ТНГ)","ok":"OK","low":"Ниско","critical":"Критично","empty":"Празно","unavailable":"Недоступно","remaining":"Преостало гаса","level":"Ниво","battery":"Батерија","signal":"Сигнал","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","color_grey":"Сива","color_red":"Црвена","color_green":"Зелена","color_blue":"Плава","color_orange":"Наранџаста","f_entity":"Ниво (% или kg)","f_entity_remaining":"Преостало гаса (kg)","f_entity_battery":"Батерија сензора (%)","f_entity_signal":"Сигнал сензора (Bluetooth)","f_cylinder_size":"Величина боце","f_capacity":"Други капацитет гаса (kg)","f_cylinder_color":"Боја боце","f_gas_label":"Ознака на боци","f_low_level":"Низак ниво (%)","f_critical_level":"Критичан ниво (%)","f_battery_low":"Слаба батерија сензора (%)","f_show_remaining":"Прикажи преостали гас","f_show_level":"Прикажи ниво","f_show_battery":"Прикажи батерију сензора","f_show_signal":"Прикажи сигнал сензора"},"sr-Latn":{"name":"Plinska boca (TNG)","ok":"OK","low":"Nisko","critical":"Kritično","empty":"Prazno","unavailable":"Nedostupno","remaining":"Preostalo gasa","level":"Nivo","battery":"Baterija","signal":"Signal","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","color_grey":"Siva","color_red":"Crvena","color_green":"Zelena","color_blue":"Plava","color_orange":"Narandžasta","f_entity":"Nivo (% ili kg)","f_entity_remaining":"Preostalo gasa (kg)","f_entity_battery":"Baterija senzora (%)","f_entity_signal":"Signal senzora (Bluetooth)","f_cylinder_size":"Veličina boce","f_capacity":"Drugi kapacitet gasa (kg)","f_cylinder_color":"Boja boce","f_gas_label":"Oznaka na boci","f_low_level":"Nizak nivo (%)","f_critical_level":"Kritičan nivo (%)","f_battery_low":"Slaba baterija senzora (%)","f_show_remaining":"Prikaži preostali gas","f_show_level":"Prikaži nivo","f_show_battery":"Prikaži bateriju senzora","f_show_signal":"Prikaži signal senzora"},"sv":{"name":"Gasflaska (LPG)","ok":"OK","low":"Låg","critical":"Kritisk","empty":"Tom","unavailable":"Otillgänglig","remaining":"Gas kvar","level":"Nivå","battery":"Batteri","signal":"Signal","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","color_grey":"Grå","color_red":"Röd","color_green":"Grön","color_blue":"Blå","color_orange":"Orange","f_entity":"Nivå (% eller kg)","f_entity_remaining":"Gas kvar (kg)","f_entity_battery":"Sensorbatteri (%)","f_entity_signal":"Sensorsignal (Bluetooth)","f_cylinder_size":"Flaskstorlek","f_capacity":"Annan gaskapacitet (kg)","f_cylinder_color":"Flaskans färg","f_gas_label":"Etikett på flaskan","f_low_level":"Låg nivå (%)","f_critical_level":"Kritisk nivå (%)","f_battery_low":"Lågt sensorbatteri (%)","f_show_remaining":"Visa gas kvar","f_show_level":"Visa nivå","f_show_battery":"Visa sensorbatteri","f_show_signal":"Visa sensorsignal"},"tr":{"name":"Gaz tüpü (LPG)","ok":"Tamam","low":"Düşük","critical":"Kritik","empty":"Boş","unavailable":"Kullanılamıyor","remaining":"Kalan gaz","level":"Seviye","battery":"Pil","signal":"Sinyal","size_5":"5 kg","size_11":"11 kg","size_33":"33 kg","color_grey":"Gri","color_red":"Kırmızı","color_green":"Yeşil","color_blue":"Mavi","color_orange":"Turuncu","f_entity":"Seviye (% veya kg)","f_entity_remaining":"Kalan gaz (kg)","f_entity_battery":"Sensör pili (%)","f_entity_signal":"Sensör sinyali (Bluetooth)","f_cylinder_size":"Tüp boyutu","f_capacity":"Diğer gaz kapasitesi (kg)","f_cylinder_color":"Tüp rengi","f_gas_label":"Tüp üzerindeki etiket","f_low_level":"Düşük seviye (%)","f_critical_level":"Kritik seviye (%)","f_battery_low":"Düşük sensör pili (%)","f_show_remaining":"Kalan gazı göster","f_show_level":"Seviyeyi göster","f_show_battery":"Sensör pilini göster","f_show_signal":"Sensör sinyalini göster"},"uk":{"name":"Газовий балон (ЗВГ)","ok":"ОК","low":"Мало","critical":"Критично","empty":"Порожній","unavailable":"Недоступно","remaining":"Газу залишилось","level":"Рівень","battery":"Батарея","signal":"Сигнал","size_5":"5 кг","size_11":"11 кг","size_33":"33 кг","color_grey":"Сірий","color_red":"Червоний","color_green":"Зелений","color_blue":"Синій","color_orange":"Помаранчевий","f_entity":"Рівень (% або кг)","f_entity_remaining":"Залишок газу (кг)","f_entity_battery":"Батарея датчика (%)","f_entity_signal":"Сигнал датчика (Bluetooth)","f_cylinder_size":"Розмір балона","f_capacity":"Інша місткість газу (кг)","f_cylinder_color":"Колір балона","f_gas_label":"Напис на балоні","f_low_level":"Низький рівень (%)","f_critical_level":"Критичний рівень (%)","f_battery_low":"Низький заряд датчика (%)","f_show_remaining":"Показувати залишок газу","f_show_level":"Показувати рівень","f_show_battery":"Показувати батарею датчика","f_show_signal":"Показувати сигнал датчика"}};

  // dimensions du dessin par format (largeur et hauteur du corps, en unités du viewBox 200 × 250)
  const SIZES = { 5: { W: 76, H: 104 }, 11: { W: 92, H: 134 }, 33: { W: 72, H: 178 } };
  const COLORS = { grey: '#8d949b', red: '#c43c2f', green: '#3f8f4b', blue: '#2f6fb8', orange: '#e08a1e' };
  // couleur personnalisée : nom CSS, #hex, rgb()/hsl() ; une valeur inconnue retombe sur le gris
  const colorOf = (v) => { const x = typeof v === 'string' ? v.trim() : ''; return COLORS[x.toLowerCase()] || (/^(#[0-9a-f]{3,8}|[a-z]+|(rgb|hsl)a?\([\d\s.,%/-]+\))$/i.test(x) ? x : COLORS.grey); };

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
    _size() { const s = String(this._c.cylinder_size); return SIZES[s] ? s : '11'; }
    // gaz net contenu quand la bouteille est pleine (kg) : le format (5 / 11 / 33), ou capacity pour un autre format
    _cap() { const n = Number(this._c.capacity); return n > 0 ? n : Number(this._size()); }
    // masse en kg (les capteurs donnent aussi des grammes ou des livres)
    _kg(v, unit) { return /^g$/i.test(unit) ? v / 1000 : /^(lb|lbs)$/i.test(unit) ? v * 0.45359237 : v; }

    _compute() {
      const c = this._c, cap = this._cap();
      let pct = NaN, kg = NaN;
      const ev = this._num(c.entity), eu = this._unit(c.entity, '%');
      if (!isNaN(ev)) { if (/^(kg|g|lb|lbs)$/i.test(eu)) kg = this._kg(ev, eu); else pct = ev; }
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
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="gctitle"></div><div class="badge" id="gcbadge"></div></div>
        <div class="body">${SVG(this._size(), this._c.name || this._t('name'), this._c.gas_label || 'PROPANE')}
          <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
        </div></ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity || this._c.entity_remaining));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more(this._c[ENT[el.dataset.k]])));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card, { lvl, pct, kg, bat, lowBat } = this._compute();
      card.className = `${lvl}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}`;
      card.style.setProperty('--gc-body', colorOf(c.cylinder_color));
      // niveau : la surface du gaz liquide descend de la hauteur du corps quand la bouteille se vide
      const g = SIZES[this._size()];
      r.getElementById('gcliq').style.transform = `translateY(${((1 - (isNaN(pct) ? 0 : pct / 100)) * g.H).toFixed(1)}px)`;
      r.getElementById('gctitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('gcbadge'); badge.textContent = this._t(lvl); badge.style.display = c.show_status === false ? 'none' : '';

      const V = {
        remaining: [!isNaN(kg), this._fmt(kg, kg < 10 ? 2 : 1), 'kg'],
        level: [!isNaN(pct), this._fmt(pct, 0), '%'],
        battery: [c.entity_battery, this._fmt(bat, 0), this._unit(c.entity_battery, '%')],
        signal: [c.entity_signal, this._fmt(this._num(c.entity_signal), 0), isNaN(this._num(c.entity_signal)) ? '' : this._unit(c.entity_signal, '%')],
      };
      // signal sous forme de texte (« Bon », « good »…) : on affiche l'état tel quel
      const sg = this._st(c.entity_signal); if (this._ok(sg) && isNaN(this._num(c.entity_signal))) V.signal[1] = String(sg.state);
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`); const [show, val, unit] = V[k];
        el.classList.toggle('hide', !show || c[opt] === false);
        el.classList.toggle('warn', ((k === 'remaining' || k === 'level') && lvl === 'low') || (k === 'battery' && lowBat));
        el.classList.toggle('bad', (k === 'remaining' || k === 'level') && (lvl === 'critical' || lvl === 'empty'));
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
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
        { type: 'grid', name: '', schema: [sel('cylinder_size', 11, [[5, 'size_5'], [11, 'size_11'], [33, 'size_33']]), num('capacity', null, 1, 100, 0.5, 'kg')] },
        { type: 'grid', name: '', schema: [sel('cylinder_color', 'grey', [['grey', 'color_grey'], ['red', 'color_red'], ['green', 'color_green'], ['blue', 'color_blue'], ['orange', 'color_orange']]), { name: 'gas_label', selector: { text: {} } }] },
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
    description: 'Bouteille de gaz GPL / propane animée (5, 11 ou 33 kg) : niveau du gaz liquide, reste en kg et en %, seuils bas et critique, batterie et signal du capteur Bluetooth.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/gas-cylinder.md',
  });
})();
