/* Carte « Aquarium récifal (eau de mer) » — custom:appliance-reef-aquarium-card
 * Bac récifal sans cadre sous 1 à 3 rampes LED suspendues : pierres vivantes, coraux (acropora, cerveau, zoanthus, xenia, euphyllia),
 * sable blanc, poissons (chirurgien jaune, poisson-clown, chirurgien bleu, anthias), brasseurs sur les vitres.
 * Animations : faisceaux bleutés des rampes et reflets (caustiques) sur le sable selon la luminosité, coraux qui ondulent,
 * polypes de xenia qui pulsent, poissons qui nagent (plus lentement la nuit), courant des brasseurs, résistance qui rougeoie,
 * flocons de nourriture en mode nourrissage (les courants s'arrêtent), triangle rouge si un paramètre sort de sa plage.
 * Paramètres suivis : température, salinité (ppt ou densité), pH, ORP, KH, calcium, magnésium, nitrates, phosphates, réserve d'osmolation.
 * Équipements : pompe de remontée, brasseurs, écumeur, chauffage, osmolation ; boutons Éclairage et Nourrissage.
 */
(() => {
  const TAG = 'appliance-reef-aquarium-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Reef aquarium","day":"Lights on","night":"Night","feed":"Feeding","alert":"Check water","unavailable":"Unavailable","light":"Lights","feed_btn":"Feeding","temp":"Temperature","salinity":"Salinity","ph":"pH","orp":"ORP","alk":"KH","ca":"Calcium","mg":"Magnesium","no3":"Nitrate","po4":"Phosphate","ato_level":"Top-off tank","power":"Power","energy":"Energy","return":"Return pump","wave":"Wavemakers","skimmer":"Skimmer","heater":"Heater","ato":"Top-off","f_lights":"Number of LED fixtures","f_entity_light":"LED fixtures (light / switch, one or more)","f_color":"Light colour (if the fixtures do not give one)","f_entity_feed":"Feeding mode (switch, script or button)","f_entity_temperature":"Temperature","f_entity_salinity":"Salinity (ppt or specific gravity)","f_entity_ph":"pH","f_entity_orp":"ORP (mV)","f_entity_alkalinity":"Alkalinity KH (dKH)","f_entity_calcium":"Calcium (ppm)","f_entity_magnesium":"Magnesium (ppm)","f_entity_nitrate":"Nitrate NO3 (ppm)","f_entity_phosphate":"Phosphate PO4 (ppm)","f_entity_ato_level":"Top-off reservoir level (%)","f_entity_power":"Power","f_entity_energy":"Energy","f_entity_return":"Return pump","f_entity_wavemaker":"Wavemakers (one or more)","f_entity_skimmer":"Protein skimmer","f_entity_heater":"Heater","f_entity_ato":"Auto top-off (ATO)","f_ato_low":"Top-off reservoir low below (%)","f_show_gear":"Show the equipment","f_show_buttons":"Show the buttons"},"cs":{"name":"Korálové akvárium","day":"Světla zapnuta","night":"Noc","feed":"Krmení","alert":"Zkontrolujte vodu","unavailable":"Nedostupné","light":"Světla","feed_btn":"Krmení","temp":"Teplota","salinity":"Salinita","ph":"pH","orp":"ORP","alk":"KH","ca":"Vápník","mg":"Hořčík","no3":"Dusičnany","po4":"Fosforečnany","ato_level":"Dolévací nádrž","power":"Výkon","energy":"Energie","return":"Zpětné čerpadlo","wave":"Vlnová čerpadla","skimmer":"Skimmer","heater":"Topení","ato":"Dolévání","f_lights":"Počet LED svítidel","f_entity_light":"LED svítidla (light / switch, jedno nebo více)","f_color":"Barva světla (pokud ji svítidla neposkytují)","f_entity_feed":"Režim krmení (switch, skript nebo tlačítko)","f_entity_temperature":"Teplota","f_entity_salinity":"Salinita (ppt nebo měrná hmotnost)","f_entity_ph":"pH","f_entity_orp":"ORP (mV)","f_entity_alkalinity":"Alkalinita KH (dKH)","f_entity_calcium":"Vápník (ppm)","f_entity_magnesium":"Hořčík (ppm)","f_entity_nitrate":"Dusičnany NO3 (ppm)","f_entity_phosphate":"Fosforečnany PO4 (ppm)","f_entity_ato_level":"Hladina dolévací nádrže (%)","f_entity_power":"Výkon","f_entity_energy":"Energie","f_entity_return":"Zpětné čerpadlo","f_entity_wavemaker":"Vlnová čerpadla (jedno nebo více)","f_entity_skimmer":"Proteinový skimmer","f_entity_heater":"Topení","f_entity_ato":"Automatické dolévání (ATO)","f_ato_low":"Málo v dolévací nádrži pod (%)","f_show_gear":"Zobrazit vybavení","f_show_buttons":"Zobrazit tlačítka"},"da":{"name":"Rev-akvarium","day":"Lys tændt","night":"Nat","feed":"Fodring","alert":"Tjek vandet","unavailable":"Utilgængelig","light":"Lys","feed_btn":"Fodring","temp":"Temperatur","salinity":"Saltindhold","ph":"pH","orp":"ORP","alk":"KH","ca":"Calcium","mg":"Magnesium","no3":"Nitrat","po4":"Fosfat","ato_level":"Efterfyldningstank","power":"Effekt","energy":"Energi","return":"Returpumpe","wave":"Strømpumper","skimmer":"Skimmer","heater":"Varmelegeme","ato":"Efterfyldning","f_lights":"Antal LED-armaturer","f_entity_light":"LED-armaturer (light / switch, en eller flere)","f_color":"Lysfarve (hvis armaturerne ikke angiver en)","f_entity_feed":"Fodringstilstand (switch, script eller knap)","f_entity_temperature":"Temperatur","f_entity_salinity":"Saltindhold (ppt eller massefylde)","f_entity_ph":"pH","f_entity_orp":"ORP (mV)","f_entity_alkalinity":"Alkalinitet KH (dKH)","f_entity_calcium":"Calcium (ppm)","f_entity_magnesium":"Magnesium (ppm)","f_entity_nitrate":"Nitrat NO3 (ppm)","f_entity_phosphate":"Fosfat PO4 (ppm)","f_entity_ato_level":"Niveau i efterfyldningsbeholder (%)","f_entity_power":"Effekt","f_entity_energy":"Energi","f_entity_return":"Returpumpe","f_entity_wavemaker":"Strømpumper (en eller flere)","f_entity_skimmer":"Proteinskimmer","f_entity_heater":"Varmelegeme","f_entity_ato":"Automatisk efterfyldning (ATO)","f_ato_low":"Efterfyldningsbeholder lav under (%)","f_show_gear":"Vis udstyret","f_show_buttons":"Vis knapperne"},"de":{"name":"Riffaquarium","day":"Licht an","night":"Nacht","feed":"Fütterung","alert":"Wasser prüfen","unavailable":"Nicht verfügbar","light":"Beleuchtung","feed_btn":"Fütterung","temp":"Temperatur","salinity":"Salzgehalt","ph":"pH","orp":"ORP","alk":"KH","ca":"Kalzium","mg":"Magnesium","no3":"Nitrat","po4":"Phosphat","ato_level":"Nachfülltank","power":"Leistung","energy":"Energie","return":"Rücklaufpumpe","wave":"Strömungspumpen","skimmer":"Abschäumer","heater":"Heizer","ato":"Nachfüllung","f_lights":"Anzahl LED-Leuchten","f_entity_light":"LED-Leuchten (Light / Switch, eine oder mehrere)","f_color":"Lichtfarbe (falls die Leuchten keine liefern)","f_entity_feed":"Fütterungsmodus (Switch, Skript oder Taste)","f_entity_temperature":"Temperatur","f_entity_salinity":"Salzgehalt (ppt oder spezifisches Gewicht)","f_entity_ph":"pH","f_entity_orp":"ORP (mV)","f_entity_alkalinity":"Karbonathärte KH (dKH)","f_entity_calcium":"Kalzium (ppm)","f_entity_magnesium":"Magnesium (ppm)","f_entity_nitrate":"Nitrat NO3 (ppm)","f_entity_phosphate":"Phosphat PO4 (ppm)","f_entity_ato_level":"Füllstand Nachfüllbehälter (%)","f_entity_power":"Leistung","f_entity_energy":"Energie","f_entity_return":"Rücklaufpumpe","f_entity_wavemaker":"Strömungspumpen (eine oder mehrere)","f_entity_skimmer":"Eiweißabschäumer","f_entity_heater":"Heizer","f_entity_ato":"Automatische Nachfüllung (ATO)","f_ato_low":"Nachfüllbehälter niedrig unter (%)","f_show_gear":"Geräte anzeigen","f_show_buttons":"Tasten anzeigen"},"es":{"name":"Acuario de arrecife","day":"Luces encendidas","night":"Noche","feed":"Alimentando","alert":"Revisa el agua","unavailable":"No disponible","light":"Luces","feed_btn":"Alimentación","temp":"Temperatura","salinity":"Salinidad","ph":"pH","orp":"ORP","alk":"KH","ca":"Calcio","mg":"Magnesio","no3":"Nitrato","po4":"Fosfato","ato_level":"Depósito de reposición","power":"Potencia","energy":"Energía","return":"Bomba de retorno","wave":"Bombas de corriente","skimmer":"Skimmer","heater":"Calentador","ato":"Reposición","f_lights":"Número de pantallas LED","f_entity_light":"Pantallas LED (light / switch, una o varias)","f_color":"Color de la luz (si las pantallas no lo indican)","f_entity_feed":"Modo alimentación (switch, script o botón)","f_entity_temperature":"Temperatura","f_entity_salinity":"Salinidad (ppt o densidad)","f_entity_ph":"pH","f_entity_orp":"ORP (mV)","f_entity_alkalinity":"Alcalinidad KH (dKH)","f_entity_calcium":"Calcio (ppm)","f_entity_magnesium":"Magnesio (ppm)","f_entity_nitrate":"Nitrato NO3 (ppm)","f_entity_phosphate":"Fosfato PO4 (ppm)","f_entity_ato_level":"Nivel del depósito de reposición (%)","f_entity_power":"Potencia","f_entity_energy":"Energía","f_entity_return":"Bomba de retorno","f_entity_wavemaker":"Bombas de corriente (una o varias)","f_entity_skimmer":"Skimmer de proteínas","f_entity_heater":"Calentador","f_entity_ato":"Reposición automática (ATO)","f_ato_low":"Depósito de reposición bajo por debajo de (%)","f_show_gear":"Mostrar el equipo","f_show_buttons":"Mostrar los botones"},"fr":{"name":"Aquarium récifal","day":"Éclairé","night":"Nuit","feed":"Nourrissage","alert":"Eau à vérifier","unavailable":"Indisponible","light":"Éclairage","feed_btn":"Nourrissage","temp":"Température","salinity":"Salinité","ph":"pH","orp":"ORP","alk":"KH","ca":"Calcium","mg":"Magnésium","no3":"Nitrates","po4":"Phosphates","ato_level":"Réserve osmolation","power":"Puissance","energy":"Énergie","return":"Remontée","wave":"Brasseurs","skimmer":"Écumeur","heater":"Chauffage","ato":"Osmolation","f_lights":"Nombre de rampes LED","f_entity_light":"Rampes LED (light / switch, une ou plusieurs)","f_color":"Couleur de l'éclairage (si les rampes n'en donnent pas)","f_entity_feed":"Mode nourrissage (interrupteur, script ou bouton)","f_entity_temperature":"Température","f_entity_salinity":"Salinité (ppt ou densité)","f_entity_ph":"pH","f_entity_orp":"ORP (mV)","f_entity_alkalinity":"Alcalinité KH (dKH)","f_entity_calcium":"Calcium (ppm)","f_entity_magnesium":"Magnésium (ppm)","f_entity_nitrate":"Nitrates NO3 (ppm)","f_entity_phosphate":"Phosphates PO4 (ppm)","f_entity_ato_level":"Niveau de la réserve d'osmolation (%)","f_entity_power":"Puissance","f_entity_energy":"Énergie","f_entity_return":"Pompe de remontée","f_entity_wavemaker":"Brasseurs (un ou plusieurs)","f_entity_skimmer":"Écumeur","f_entity_heater":"Chauffage","f_entity_ato":"Osmolation automatique (ATO)","f_ato_low":"Réserve d'osmolation basse sous (%)","f_show_gear":"Afficher les équipements","f_show_buttons":"Afficher les boutons"},"hu":{"name":"Zátonyakvárium","day":"Világítás be","night":"Éjszaka","feed":"Etetés","alert":"Ellenőrizd a vizet","unavailable":"Nem elérhető","light":"Világítás","feed_btn":"Etetés","temp":"Hőmérséklet","salinity":"Sótartalom","ph":"pH","orp":"ORP","alk":"KH","ca":"Kalcium","mg":"Magnézium","no3":"Nitrát","po4":"Foszfát","ato_level":"Utántöltő tartály","power":"Teljesítmény","energy":"Energia","return":"Visszatérő szivattyú","wave":"Áramláskeltők","skimmer":"Fehérjeleválasztó","heater":"Fűtő","ato":"Utántöltés","f_lights":"LED lámpatestek száma","f_entity_light":"LED lámpatestek (light / switch, egy vagy több)","f_color":"Fény színe (ha a lámpatestek nem adnak meg)","f_entity_feed":"Etetési mód (switch, script vagy button)","f_entity_temperature":"Hőmérséklet","f_entity_salinity":"Sótartalom (ppt vagy fajsúly)","f_entity_ph":"pH","f_entity_orp":"ORP (mV)","f_entity_alkalinity":"Lúgosság KH (dKH)","f_entity_calcium":"Kalcium (ppm)","f_entity_magnesium":"Magnézium (ppm)","f_entity_nitrate":"Nitrát NO3 (ppm)","f_entity_phosphate":"Foszfát PO4 (ppm)","f_entity_ato_level":"Utántöltő tartály szintje (%)","f_entity_power":"Teljesítmény","f_entity_energy":"Energia","f_entity_return":"Visszatérő szivattyú","f_entity_wavemaker":"Áramláskeltők (egy vagy több)","f_entity_skimmer":"Fehérjeleválasztó","f_entity_heater":"Fűtő","f_entity_ato":"Automatikus utántöltés (ATO)","f_ato_low":"Utántöltő tartály kevés ez alatt (%)","f_show_gear":"Berendezések megjelenítése","f_show_buttons":"Gombok megjelenítése"},"it":{"name":"Acquario marino","day":"Luci accese","night":"Notte","feed":"Alimentazione","alert":"Controlla l'acqua","unavailable":"Non disponibile","light":"Luci","feed_btn":"Alimentazione","temp":"Temperatura","salinity":"Salinità","ph":"pH","orp":"ORP","alk":"KH","ca":"Calcio","mg":"Magnesio","no3":"Nitrati","po4":"Fosfati","ato_level":"Vasca di rabbocco","power":"Potenza","energy":"Energia","return":"Pompa di ritorno","wave":"Pompe di movimento","skimmer":"Schiumatoio","heater":"Riscaldatore","ato":"Rabbocco","f_lights":"Numero di plafoniere LED","f_entity_light":"Plafoniere LED (light / switch, una o più)","f_color":"Colore della luce (se le plafoniere non lo forniscono)","f_entity_feed":"Modalità alimentazione (switch, script o button)","f_entity_temperature":"Temperatura","f_entity_salinity":"Salinità (ppt o peso specifico)","f_entity_ph":"pH","f_entity_orp":"ORP (mV)","f_entity_alkalinity":"Alcalinità KH (dKH)","f_entity_calcium":"Calcio (ppm)","f_entity_magnesium":"Magnesio (ppm)","f_entity_nitrate":"Nitrati NO3 (ppm)","f_entity_phosphate":"Fosfati PO4 (ppm)","f_entity_ato_level":"Livello della vasca di rabbocco (%)","f_entity_power":"Potenza","f_entity_energy":"Energia","f_entity_return":"Pompa di ritorno","f_entity_wavemaker":"Pompe di movimento (una o più)","f_entity_skimmer":"Schiumatoio","f_entity_heater":"Riscaldatore","f_entity_ato":"Rabbocco automatico (ATO)","f_ato_low":"Vasca di rabbocco scarica sotto (%)","f_show_gear":"Mostra le attrezzature","f_show_buttons":"Mostra i pulsanti"},"nb":{"name":"Revakvarium","day":"Lys på","night":"Natt","feed":"Fôring","alert":"Sjekk vannet","unavailable":"Utilgjengelig","light":"Lys","feed_btn":"Fôring","temp":"Temperatur","salinity":"Saltholdighet","ph":"pH","orp":"ORP","alk":"KH","ca":"Kalsium","mg":"Magnesium","no3":"Nitrat","po4":"Fosfat","ato_level":"Etterfyllingstank","power":"Effekt","energy":"Energi","return":"Returpumpe","wave":"Strømpumper","skimmer":"Proteinskimmer","heater":"Varmeelement","ato":"Etterfylling","f_lights":"Antall LED-armaturer","f_entity_light":"LED-armaturer (light / switch, en eller flere)","f_color":"Lysfarge (hvis armaturene ikke oppgir en)","f_entity_feed":"Fôringsmodus (switch, skript eller knapp)","f_entity_temperature":"Temperatur","f_entity_salinity":"Saltholdighet (ppt eller egenvekt)","f_entity_ph":"pH","f_entity_orp":"ORP (mV)","f_entity_alkalinity":"Alkalinitet KH (dKH)","f_entity_calcium":"Kalsium (ppm)","f_entity_magnesium":"Magnesium (ppm)","f_entity_nitrate":"Nitrat NO3 (ppm)","f_entity_phosphate":"Fosfat PO4 (ppm)","f_entity_ato_level":"Nivå i etterfyllingsreservoaret (%)","f_entity_power":"Effekt","f_entity_energy":"Energi","f_entity_return":"Returpumpe","f_entity_wavemaker":"Strømpumper (en eller flere)","f_entity_skimmer":"Proteinskimmer","f_entity_heater":"Varmeelement","f_entity_ato":"Automatisk etterfylling (ATO)","f_ato_low":"Lite i etterfyllingsreservoaret under (%)","f_show_gear":"Vis utstyret","f_show_buttons":"Vis knappene"},"nl":{"name":"Rifaquarium","day":"Licht aan","night":"Nacht","feed":"Voeren","alert":"Water controleren","unavailable":"Niet beschikbaar","light":"Verlichting","feed_btn":"Voeren","temp":"Temperatuur","salinity":"Zoutgehalte","ph":"pH","orp":"ORP","alk":"KH","ca":"Calcium","mg":"Magnesium","no3":"Nitraat","po4":"Fosfaat","ato_level":"Bijvultank","power":"Vermogen","energy":"Energie","return":"Retourpomp","wave":"Stroompompen","skimmer":"Eiwitafschuimer","heater":"Verwarming","ato":"Bijvulling","f_lights":"Aantal led-armaturen","f_entity_light":"Led-armaturen (light / switch, een of meer)","f_color":"Lichtkleur (als de armaturen er geen geven)","f_entity_feed":"Voermodus (switch, script of knop)","f_entity_temperature":"Temperatuur","f_entity_salinity":"Zoutgehalte (ppt of soortelijk gewicht)","f_entity_ph":"pH","f_entity_orp":"ORP (mV)","f_entity_alkalinity":"Alkaliniteit KH (dKH)","f_entity_calcium":"Calcium (ppm)","f_entity_magnesium":"Magnesium (ppm)","f_entity_nitrate":"Nitraat NO3 (ppm)","f_entity_phosphate":"Fosfaat PO4 (ppm)","f_entity_ato_level":"Niveau bijvulreservoir (%)","f_entity_power":"Vermogen","f_entity_energy":"Energie","f_entity_return":"Retourpomp","f_entity_wavemaker":"Stroompompen (een of meer)","f_entity_skimmer":"Eiwitafschuimer","f_entity_heater":"Verwarming","f_entity_ato":"Automatische bijvulling (ATO)","f_ato_low":"Bijvulreservoir laag onder (%)","f_show_gear":"Apparatuur tonen","f_show_buttons":"Knoppen tonen"},"pl":{"name":"Akwarium rafowe","day":"Światła włączone","night":"Noc","feed":"Karmienie","alert":"Sprawdź wodę","unavailable":"Niedostępne","light":"Światła","feed_btn":"Karmienie","temp":"Temperatura","salinity":"Zasolenie","ph":"pH","orp":"ORP","alk":"KH","ca":"Wapń","mg":"Magnez","no3":"Azotany","po4":"Fosforany","ato_level":"Zbiornik uzupełniania","power":"Moc","energy":"Energia","return":"Pompa powrotna","wave":"Cyrkulatory","skimmer":"Odpieniacz","heater":"Grzałka","ato":"Uzupełnianie","f_lights":"Liczba lamp LED","f_entity_light":"Lampy LED (light / switch, jedna lub więcej)","f_color":"Kolor światła (jeśli lampy go nie podają)","f_entity_feed":"Tryb karmienia (switch, skrypt lub przycisk)","f_entity_temperature":"Temperatura","f_entity_salinity":"Zasolenie (ppt lub gęstość)","f_entity_ph":"pH","f_entity_orp":"ORP (mV)","f_entity_alkalinity":"Zasadowość KH (dKH)","f_entity_calcium":"Wapń (ppm)","f_entity_magnesium":"Magnez (ppm)","f_entity_nitrate":"Azotany NO3 (ppm)","f_entity_phosphate":"Fosforany PO4 (ppm)","f_entity_ato_level":"Poziom zbiornika uzupełniania (%)","f_entity_power":"Moc","f_entity_energy":"Energia","f_entity_return":"Pompa powrotna","f_entity_wavemaker":"Cyrkulatory (jeden lub więcej)","f_entity_skimmer":"Odpieniacz białek","f_entity_heater":"Grzałka","f_entity_ato":"Automatyczne uzupełnianie (ATO)","f_ato_low":"Niski poziom zbiornika uzupełniania poniżej (%)","f_show_gear":"Pokaż wyposażenie","f_show_buttons":"Pokaż przyciski"},"pt-BR":{"name":"Aquário de recife","day":"Luzes ligadas","night":"Noite","feed":"Alimentação","alert":"Verificar água","unavailable":"Indisponível","light":"Luzes","feed_btn":"Alimentar","temp":"Temperatura","salinity":"Salinidade","ph":"pH","orp":"ORP","alk":"KH","ca":"Cálcio","mg":"Magnésio","no3":"Nitrato","po4":"Fosfato","ato_level":"Reservatório de reposição","power":"Potência","energy":"Energia","return":"Bomba de retorno","wave":"Bombas de circulação","skimmer":"Skimmer","heater":"Aquecedor","ato":"Reposição","f_lights":"Número de luminárias LED","f_entity_light":"Luminárias LED (light / switch, uma ou mais)","f_color":"Cor da luz (se as luminárias não a fornecerem)","f_entity_feed":"Modo de alimentação (switch, script ou button)","f_entity_temperature":"Temperatura","f_entity_salinity":"Salinidade (ppt ou densidade relativa)","f_entity_ph":"pH","f_entity_orp":"ORP (mV)","f_entity_alkalinity":"Alcalinidade KH (dKH)","f_entity_calcium":"Cálcio (ppm)","f_entity_magnesium":"Magnésio (ppm)","f_entity_nitrate":"Nitrato NO3 (ppm)","f_entity_phosphate":"Fosfato PO4 (ppm)","f_entity_ato_level":"Nível do reservatório de reposição (%)","f_entity_power":"Potência","f_entity_energy":"Energia","f_entity_return":"Bomba de retorno","f_entity_wavemaker":"Bombas de circulação (uma ou mais)","f_entity_skimmer":"Skimmer de proteínas","f_entity_heater":"Aquecedor","f_entity_ato":"Reposição automática (ATO)","f_ato_low":"Nível baixo do reservatório de reposição abaixo de (%)","f_show_gear":"Mostrar equipamento","f_show_buttons":"Mostrar botões"},"pt-PT":{"name":"Aquário de recife","day":"Luzes ligadas","night":"Noite","feed":"Alimentação","alert":"Verificar água","unavailable":"Indisponível","light":"Luzes","feed_btn":"Alimentar","temp":"Temperatura","salinity":"Salinidade","ph":"pH","orp":"ORP","alk":"KH","ca":"Cálcio","mg":"Magnésio","no3":"Nitrato","po4":"Fosfato","ato_level":"Depósito de reposição","power":"Potência","energy":"Energia","return":"Bomba de retorno","wave":"Bombas de circulação","skimmer":"Skimmer","heater":"Aquecedor","ato":"Reposição","f_lights":"Número de luminárias LED","f_entity_light":"Luminárias LED (light / switch, uma ou mais)","f_color":"Cor da luz (se as luminárias não a fornecerem)","f_entity_feed":"Modo de alimentação (switch, script ou button)","f_entity_temperature":"Temperatura","f_entity_salinity":"Salinidade (ppt ou densidade relativa)","f_entity_ph":"pH","f_entity_orp":"ORP (mV)","f_entity_alkalinity":"Alcalinidade KH (dKH)","f_entity_calcium":"Cálcio (ppm)","f_entity_magnesium":"Magnésio (ppm)","f_entity_nitrate":"Nitrato NO3 (ppm)","f_entity_phosphate":"Fosfato PO4 (ppm)","f_entity_ato_level":"Nível do depósito de reposição (%)","f_entity_power":"Potência","f_entity_energy":"Energia","f_entity_return":"Bomba de retorno","f_entity_wavemaker":"Bombas de circulação (uma ou mais)","f_entity_skimmer":"Skimmer de proteínas","f_entity_heater":"Aquecedor","f_entity_ato":"Reposição automática (ATO)","f_ato_low":"Nível baixo do depósito de reposição abaixo de (%)","f_show_gear":"Mostrar equipamento","f_show_buttons":"Mostrar botões"},"ro":{"name":"Acvariu de recif","day":"Lumini pornite","night":"Noapte","feed":"Hrănire","alert":"Verifică apa","unavailable":"Indisponibil","light":"Lumini","feed_btn":"Hrănire","temp":"Temperatură","salinity":"Salinitate","ph":"pH","orp":"ORP","alk":"KH","ca":"Calciu","mg":"Magneziu","no3":"Nitrat","po4":"Fosfat","ato_level":"Rezervor de completare","power":"Putere","energy":"Energie","return":"Pompă de retur","wave":"Generatoare de curent","skimmer":"Skimmer","heater":"Încălzitor","ato":"Completare","f_lights":"Număr de corpuri LED","f_entity_light":"Corpuri LED (light / switch, unul sau mai multe)","f_color":"Culoarea luminii (dacă corpurile nu o furnizează)","f_entity_feed":"Mod de hrănire (switch, script sau buton)","f_entity_temperature":"Temperatură","f_entity_salinity":"Salinitate (ppt sau densitate)","f_entity_ph":"pH","f_entity_orp":"ORP (mV)","f_entity_alkalinity":"Alcalinitate KH (dKH)","f_entity_calcium":"Calciu (ppm)","f_entity_magnesium":"Magneziu (ppm)","f_entity_nitrate":"Nitrat NO3 (ppm)","f_entity_phosphate":"Fosfat PO4 (ppm)","f_entity_ato_level":"Nivelul rezervorului de completare (%)","f_entity_power":"Putere","f_entity_energy":"Energie","f_entity_return":"Pompă de retur","f_entity_wavemaker":"Generatoare de curent (unul sau mai multe)","f_entity_skimmer":"Skimmer de proteine","f_entity_heater":"Încălzitor","f_entity_ato":"Completare automată (ATO)","f_ato_low":"Rezervor de completare scăzut sub (%)","f_show_gear":"Afișează echipamentele","f_show_buttons":"Afișează butoanele"},"ru":{"name":"Морской аквариум","day":"Свет включён","night":"Ночь","feed":"Кормление","alert":"Проверьте воду","unavailable":"Недоступно","light":"Освещение","feed_btn":"Кормление","temp":"Температура","salinity":"Солёность","ph":"pH","orp":"ОВП","alk":"KH","ca":"Кальций","mg":"Магний","no3":"Нитраты","po4":"Фосфаты","ato_level":"Бак автодолива","power":"Мощность","energy":"Энергия","return":"Подъёмная помпа","wave":"Помпы течения","skimmer":"Скиммер","heater":"Нагреватель","ato":"Автодолив","f_lights":"Количество LED-светильников","f_entity_light":"LED-светильники (light / switch, один или более)","f_color":"Цвет света (если светильники не передают цвет)","f_entity_feed":"Режим кормления (switch, script или button)","f_entity_temperature":"Температура","f_entity_salinity":"Солёность (ppt или удельный вес)","f_entity_ph":"pH","f_entity_orp":"ОВП (мВ)","f_entity_alkalinity":"Щёлочность KH (dKH)","f_entity_calcium":"Кальций (ppm)","f_entity_magnesium":"Магний (ppm)","f_entity_nitrate":"Нитраты NO3 (ppm)","f_entity_phosphate":"Фосфаты PO4 (ppm)","f_entity_ato_level":"Уровень бака автодолива (%)","f_entity_power":"Мощность","f_entity_energy":"Энергия","f_entity_return":"Подъёмная помпа","f_entity_wavemaker":"Помпы течения (одна или более)","f_entity_skimmer":"Пенник (скиммер)","f_entity_heater":"Нагреватель","f_entity_ato":"Автодолив (ATO)","f_ato_low":"Мало воды в автодоливе ниже (%)","f_show_gear":"Показать оборудование","f_show_buttons":"Показать кнопки"},"sr":{"name":"Морски акваријум","day":"Светла укључена","night":"Ноћ","feed":"Храњење","alert":"Проверите воду","unavailable":"Недоступно","light":"Светла","feed_btn":"Храњење","temp":"Температура","salinity":"Салинитет","ph":"pH","orp":"ORP","alk":"KH","ca":"Калцијум","mg":"Магнезијум","no3":"Нитрат","po4":"Фосфат","ato_level":"Резервоар за допуну","power":"Снага","energy":"Енергија","return":"Повратна пумпа","wave":"Пумпе за таласе","skimmer":"Скимер","heater":"Грејач","ato":"Допуна","f_lights":"Број LED светиљки","f_entity_light":"LED светиљке (светло / прекидач, једна или више)","f_color":"Боја светла (ако је светиљке не дају)","f_entity_feed":"Режим храњења (прекидач, скрипта или дугме)","f_entity_temperature":"Температура","f_entity_salinity":"Салинитет (ppt или специфична тежина)","f_entity_ph":"pH","f_entity_orp":"ORP (mV)","f_entity_alkalinity":"Алкалност KH (dKH)","f_entity_calcium":"Калцијум (ppm)","f_entity_magnesium":"Магнезијум (ppm)","f_entity_nitrate":"Нитрат NO3 (ppm)","f_entity_phosphate":"Фосфат PO4 (ppm)","f_entity_ato_level":"Ниво резервоара за допуну (%)","f_entity_power":"Снага","f_entity_energy":"Енергија","f_entity_return":"Повратна пумпа","f_entity_wavemaker":"Пумпе за таласе (једна или више)","f_entity_skimmer":"Протеински скимер","f_entity_heater":"Грејач","f_entity_ato":"Аутоматска допуна (ATO)","f_ato_low":"Мало воде у резервоару за допуну испод (%)","f_show_gear":"Прикажи опрему","f_show_buttons":"Прикажи дугмад"},"sr-Latn":{"name":"Morski akvarijum","day":"Svetla uključena","night":"Noć","feed":"Hranjenje","alert":"Proverite vodu","unavailable":"Nedostupno","light":"Svetla","feed_btn":"Hranjenje","temp":"Temperatura","salinity":"Salinitet","ph":"pH","orp":"ORP","alk":"KH","ca":"Kalcijum","mg":"Magnezijum","no3":"Nitrat","po4":"Fosfat","ato_level":"Rezervoar za dopunu","power":"Snaga","energy":"Energija","return":"Povratna pumpa","wave":"Pumpe za talase","skimmer":"Skimer","heater":"Grejač","ato":"Dopuna","f_lights":"Broj LED svetiljki","f_entity_light":"LED svetiljke (svetlo / prekidač, jedna ili više)","f_color":"Boja svetla (ako je svetiljke ne daju)","f_entity_feed":"Režim hranjenja (prekidač, skripta ili dugme)","f_entity_temperature":"Temperatura","f_entity_salinity":"Salinitet (ppt ili specifična težina)","f_entity_ph":"pH","f_entity_orp":"ORP (mV)","f_entity_alkalinity":"Alkalnost KH (dKH)","f_entity_calcium":"Kalcijum (ppm)","f_entity_magnesium":"Magnezijum (ppm)","f_entity_nitrate":"Nitrat NO3 (ppm)","f_entity_phosphate":"Fosfat PO4 (ppm)","f_entity_ato_level":"Nivo rezervoara za dopunu (%)","f_entity_power":"Snaga","f_entity_energy":"Energija","f_entity_return":"Povratna pumpa","f_entity_wavemaker":"Pumpe za talase (jedna ili više)","f_entity_skimmer":"Proteinski skimer","f_entity_heater":"Grejač","f_entity_ato":"Automatska dopuna (ATO)","f_ato_low":"Malo vode u rezervoaru za dopunu ispod (%)","f_show_gear":"Prikaži opremu","f_show_buttons":"Prikaži dugmad"},"sv":{"name":"Revakvarium","day":"Ljus på","night":"Natt","feed":"Matar","alert":"Kontrollera vattnet","unavailable":"Otillgänglig","light":"Ljus","feed_btn":"Matar","temp":"Temperatur","salinity":"Salthalt","ph":"pH","orp":"ORP","alk":"KH","ca":"Kalcium","mg":"Magnesium","no3":"Nitrat","po4":"Fosfat","ato_level":"Påfyllningstank","power":"Effekt","energy":"Energi","return":"Returpump","wave":"Strömningspumpar","skimmer":"Skummare","heater":"Värmare","ato":"Påfyllning","f_lights":"Antal LED-armaturer","f_entity_light":"LED-armaturer (ljus / switch, en eller flera)","f_color":"Ljusfärg (om armaturerna inte anger någon)","f_entity_feed":"Matningsläge (switch, skript eller knapp)","f_entity_temperature":"Temperatur","f_entity_salinity":"Salthalt (ppt eller densitet)","f_entity_ph":"pH","f_entity_orp":"ORP (mV)","f_entity_alkalinity":"Alkalinitet KH (dKH)","f_entity_calcium":"Kalcium (ppm)","f_entity_magnesium":"Magnesium (ppm)","f_entity_nitrate":"Nitrat NO3 (ppm)","f_entity_phosphate":"Fosfat PO4 (ppm)","f_entity_ato_level":"Nivå i påfyllningsreservoar (%)","f_entity_power":"Effekt","f_entity_energy":"Energi","f_entity_return":"Returpump","f_entity_wavemaker":"Strömningspumpar (en eller flera)","f_entity_skimmer":"Proteinskummare","f_entity_heater":"Värmare","f_entity_ato":"Automatisk påfyllning (ATO)","f_ato_low":"Larm för låg nivå i påfyllningsreservoar under (%)","f_show_gear":"Visa utrustningen","f_show_buttons":"Visa knapparna"},"tr":{"name":"Resif akvaryumu","day":"Işıklar açık","night":"Gece","feed":"Besleme","alert":"Suyu kontrol edin","unavailable":"Kullanılamıyor","light":"Işıklar","feed_btn":"Besleme","temp":"Sıcaklık","salinity":"Tuzluluk","ph":"pH","orp":"ORP","alk":"KH","ca":"Kalsiyum","mg":"Magnezyum","no3":"Nitrat","po4":"Fosfat","ato_level":"Su tamamlama tankı","power":"Güç","energy":"Enerji","return":"Dönüş pompası","wave":"Dalga motorları","skimmer":"Protein skimmer","heater":"Isıtıcı","ato":"Su tamamlama","f_lights":"LED armatür sayısı","f_entity_light":"LED armatürler (light / switch, bir veya daha fazla)","f_color":"Işık rengi (armatürler sağlamıyorsa)","f_entity_feed":"Besleme modu (switch, script veya button)","f_entity_temperature":"Sıcaklık","f_entity_salinity":"Tuzluluk (ppt veya özgül ağırlık)","f_entity_ph":"pH","f_entity_orp":"ORP (mV)","f_entity_alkalinity":"Alkalinite KH (dKH)","f_entity_calcium":"Kalsiyum (ppm)","f_entity_magnesium":"Magnezyum (ppm)","f_entity_nitrate":"Nitrat NO3 (ppm)","f_entity_phosphate":"Fosfat PO4 (ppm)","f_entity_ato_level":"Su tamamlama haznesi seviyesi (%)","f_entity_power":"Güç","f_entity_energy":"Enerji","f_entity_return":"Dönüş pompası","f_entity_wavemaker":"Dalga motorları (bir veya daha fazla)","f_entity_skimmer":"Protein skimmer","f_entity_heater":"Isıtıcı","f_entity_ato":"Otomatik su tamamlama (ATO)","f_ato_low":"Düşük su tamamlama eşiği (%)","f_show_gear":"Ekipmanları göster","f_show_buttons":"Düğmeleri göster"},"uk":{"name":"Рифовий акваріум","day":"Світло увімкнено","night":"Ніч","feed":"Годування","alert":"Перевірте воду","unavailable":"Недоступно","light":"Світло","feed_btn":"Годування","temp":"Температура","salinity":"Солоність","ph":"pH","orp":"ORP","alk":"KH","ca":"Кальцій","mg":"Магній","no3":"Нітрат","po4":"Фосфат","ato_level":"Резервуар долива","power":"Потужність","energy":"Енергія","return":"Зворотний насос","wave":"Помпи течії","skimmer":"Скімер","heater":"Нагрівач","ato":"Долив","f_lights":"Кількість LED-світильників","f_entity_light":"LED-світильники (light / switch, один або кілька)","f_color":"Колір світла (якщо світильники його не передають)","f_entity_feed":"Режим годування (switch, script або button)","f_entity_temperature":"Температура","f_entity_salinity":"Солоність (ppt або питома вага)","f_entity_ph":"pH","f_entity_orp":"ORP (мВ)","f_entity_alkalinity":"Лужність KH (dKH)","f_entity_calcium":"Кальцій (ppm)","f_entity_magnesium":"Магній (ppm)","f_entity_nitrate":"Нітрат NO3 (ppm)","f_entity_phosphate":"Фосфат PO4 (ppm)","f_entity_ato_level":"Рівень резервуара долива (%)","f_entity_power":"Потужність","f_entity_energy":"Енергія","f_entity_return":"Зворотний насос","f_entity_wavemaker":"Помпи течії (одна або кілька)","f_entity_skimmer":"Протеїновий скімер","f_entity_heater":"Нагрівач","f_entity_ato":"Автодолив (ATO)","f_ato_low":"Резервуар долива майже порожній нижче (%)","f_show_gear":"Показувати обладнання","f_show_buttons":"Показувати кнопки"}};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const list = (v) => (Array.isArray(v) ? v : v == null || v === '' ? [] : String(v).split(',')).map((s) => String(s).trim()).filter(Boolean);
  const ON_RE = /^(on|true|1|yes|open|running|heat|heating|active|filling)$/i;

  // paramètres de l'eau : clé, icône, option d'entité, plage récifale par défaut, décimales, unité par défaut
  const PARAMS = [
    ['temp', 'mdi:thermometer', 'entity_temperature', 24, 27, 1, ''],
    ['salinity', 'mdi:shaker-outline', 'entity_salinity', 33, 36, 1, 'ppt'],
    ['ph', 'mdi:ph', 'entity_ph', 7.8, 8.5, 2, ''],
    ['orp', 'mdi:flash-triangle-outline', 'entity_orp', 250, 450, 0, 'mV'],
    ['alk', 'mdi:alpha-k-circle-outline', 'entity_alkalinity', 7, 11, 1, 'dKH'],
    ['ca', 'mdi:alpha-c-circle-outline', 'entity_calcium', 380, 460, 0, 'ppm'],
    ['mg', 'mdi:alpha-m-circle-outline', 'entity_magnesium', 1250, 1450, 0, 'ppm'],
    ['no3', 'mdi:test-tube', 'entity_nitrate', 1, 15, 1, 'ppm'],
    ['po4', 'mdi:test-tube', 'entity_phosphate', 0.02, 0.1, 2, 'ppm'],
    ['ato_level', 'mdi:cup-water', 'entity_ato_level', 20, 100, 0, '%'],
    ['power', 'mdi:flash', 'entity_power', NaN, NaN, 0, 'W'],
    ['energy', 'mdi:lightning-bolt-circle', 'entity_energy', NaN, NaN, 2, 'kWh'],
  ];
  // équipements : clé, icône, option d'entité
  const GEAR = [['return', 'mdi:pump', 'entity_return'], ['wave', 'mdi:waves', 'entity_wavemaker'], ['skimmer', 'mdi:filter-outline', 'entity_skimmer'],
    ['heater', 'mdi:radiator', 'entity_heater'], ['ato', 'mdi:water-plus-outline', 'entity_ato']];

  const CSS = `
:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--rf-ok:var(--appliance-ok-color,#43a047);--rf-warn:var(--appliance-warn-color,#ffa000);--rf-alert:var(--appliance-alert-color,#db4437);
  --lc:#7d74ff;--b:1;--slow:1;transition:box-shadow .5s}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.day .badge{background:color-mix(in srgb,var(--lc) 26%,transparent);color:color-mix(in srgb,var(--lc) 70%,var(--primary-text-color))}
.feed .badge{background:color-mix(in srgb,var(--rf-warn) 24%,transparent);color:var(--rf-warn)}
.alert .badge{background:color-mix(in srgb,var(--rf-alert) 22%,transparent);color:var(--rf-alert)}
ha-card.alert{box-shadow:0 0 0 1px color-mix(in srgb,var(--rf-alert) 60%,transparent),0 0 20px color-mix(in srgb,var(--rf-alert) 28%,transparent)}
svg{display:block;width:100%;max-width:calc(420px * var(--illus-scale,1));height:auto;margin:6px auto 0;cursor:pointer;overflow:visible;border-radius:12px}
/* éclairage : tout ce qui éclaire suit la luminosité --b */
.lit{opacity:0;transition:opacity 1s}
.on .lit{opacity:calc(var(--b) * var(--k,1))}
.face{fill:#2a3038;transition:fill .8s}
.on .face{fill:#e9f0ff;filter:drop-shadow(0 0 6px var(--lc))}
.moon{opacity:0;transition:opacity 1s}ha-card:not(.on) .moon{opacity:.22}
.caus{animation:rfcaus 7s ease-in-out infinite alternate}
@keyframes rfcaus{to{transform:translateX(-26px)}}
.ripple{animation:rfrip 3s ease-in-out infinite alternate}
@keyframes rfrip{to{transform:translateX(-12px)}}
/* coraux et poissons */
.sway{transform-box:fill-box;transform-origin:50% 100%;animation:rfsway calc(4s * var(--slow)) ease-in-out infinite alternate}
.sway.s2{animation-delay:-1.5s}.sway.s3{animation-delay:-3s}
@keyframes rfsway{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}
.pulse{transform-box:fill-box;transform-origin:50% 100%;animation:rfpulse calc(1.8s * var(--slow)) ease-in-out infinite}
@keyframes rfpulse{50%{transform:scale(.72,.9)}}
.fluo{transition:filter 1s}.on .fluo{filter:drop-shadow(0 0 1.6px currentColor)}
.fish{transform-box:fill-box;transform-origin:center;animation:rfswim calc(var(--dur) * var(--slow)) ease-in-out infinite;animation-delay:var(--dl,0s)}
.fish>g{animation:rfbob 2.2s ease-in-out infinite alternate}
@keyframes rfswim{0%{transform:translateX(0) scaleX(1)}46%{transform:translateX(var(--dx)) scaleX(1)}50%{transform:translateX(var(--dx)) scaleX(-1)}96%{transform:translateX(0) scaleX(-1)}100%{transform:translateX(0) scaleX(1)}}
@keyframes rfbob{to{transform:translateY(4px)}}
/* brasseurs, nourriture, chauffage, alerte */
.cur{fill:none;stroke:#bfe2ff;stroke-width:1.1;stroke-linecap:round;stroke-dasharray:2 9;opacity:0}
.wave .cur{opacity:.55;animation:rfcur .9s linear infinite}
@keyframes rfcur{to{stroke-dashoffset:-22}}
.flake{opacity:0}
.feed .flake{animation:rfflake 3.2s linear infinite}
@keyframes rfflake{0%{opacity:0;transform:translateY(0)}10%{opacity:1}90%{opacity:1}100%{opacity:0;transform:translateY(96px)}}
.heat{opacity:0;transition:opacity .6s}.heating .heat{opacity:.9;animation:rfglow 1.6s ease-in-out infinite alternate}
@keyframes rfglow{from{opacity:.4}}
.warn{opacity:0}.alert .warn{opacity:1;animation:rfblink 1s steps(2) infinite}
@keyframes rfblink{50%{opacity:.3}}
.unavailable svg{filter:grayscale(.8) opacity(.6)}
.noanim *{animation:none!important}
/* équipements */
.gear{display:flex;flex-wrap:wrap;justify-content:center;gap:5px;margin-top:8px}
.chip{display:flex;align-items:center;gap:3px;padding:3px 8px;border-radius:12px;font-size:11px;line-height:14px;background:var(--secondary-background-color);color:var(--secondary-text-color);cursor:pointer}
.chip ha-icon{--mdc-icon-size:14px}.chip.on{background:color-mix(in srgb,var(--rf-ok) 22%,transparent);color:var(--rf-ok)}
.chip.hide{display:none}
.ctl{display:flex;justify-content:center;gap:6px;margin-top:8px}.ctl.hide,.ctl button.hide{display:none}
.ctl button{flex:1 1 0;max-width:140px;display:flex;align-items:center;justify-content:center;gap:4px;border:0;border-radius:10px;padding:6px 8px;cursor:pointer;background:var(--secondary-background-color);color:var(--primary-text-color);font:500 12px/16px var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
.ctl button.sel{background:color-mix(in srgb,var(--lc) 60%,#fff);color:#141428}.ctl button.fsel{background:var(--rf-warn);color:#2a2112}
.ctl button ha-icon{--mdc-icon-size:16px}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(70px,1fr));gap:6px;margin-top:8px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}.tile.bad .v{color:var(--rf-alert)}.tile.ok .v{color:var(--primary-text-color)}
ha-card.compact{display:flex;flex-direction:column;padding:6px}
.compact .head{flex:none}.compact .title{font-size:12px;line-height:16px}.compact .badge{font-size:10px;padding:0 6px}
.compact svg{margin-top:3px}.compact .tiles,.compact .gear,.compact .ctl{gap:3px;margin-top:4px}.compact .tile{padding:2px 5px;border-radius:8px}.compact .tile .v{font-size:12px;line-height:15px;margin-top:0}
`;

  /* ---- dessin : bac récifal 320 × 210 ---- */
  // poisson tourné vers la droite, centré sur (0, 0)
  const FISH = {
    tang: '<path d="M-8 0 L-14 -5 L-13 0 L-14 5 Z" fill="#ffd21f"/><ellipse cx="0" cy="0" rx="9" ry="6.5" fill="#ffd21f"/><path d="M-5 -6 Q1 -11 6 -5 Z M-5 6 Q1 11 6 5 Z" fill="#ffc400"/><path d="M6 1 L10 1" stroke="#fff" stroke-width="1"/><circle cx="5" cy="-2" r="1.3" fill="#1b1b1b"/>',
    clown: '<path d="M-7 0 L-11 -4 L-11 4 Z" fill="#ff7a1a"/><ellipse cx="0" cy="0" rx="7.5" ry="4" fill="#ff7a1a"/><path d="M-3.5 -3.8 V3.8 M2 -4 V4" stroke="#fff" stroke-width="1.8"/><path d="M-3.5 -3.8 V3.8 M2 -4 V4" stroke="#111" stroke-width="2.6" opacity=".35" fill="none"/><path d="M-3.5 -3.8 V3.8 M2 -4 V4" stroke="#fff" stroke-width="1.6"/><circle cx="5" cy="-1" r="1" fill="#111"/>',
    blue: '<path d="M-9 0 L-14 -5 L-13 0 L-14 5 Z" fill="#ffd21f"/><ellipse cx="0" cy="0" rx="10" ry="5.5" fill="#2b6cff"/><path d="M-8 -1 Q-1 -6 6 -2 Q0 -3 -3 2 Z" fill="#0d1a40"/><circle cx="6" cy="-1.5" r="1.1" fill="#111"/>',
    anthias: '<path d="M-5 0 L-9 -3 L-8 0 L-9 3 Z" fill="#ff5fa2"/><ellipse cx="0" cy="0" rx="5.5" ry="2.8" fill="#ff8a5c"/><circle cx="3.5" cy="-.6" r=".8" fill="#111"/>',
  };
  const fish = (kind, x, y, dx, dur, dl, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="fish" style="--dx:${dx}px;--dur:${dur}s;--dl:${dl}s"><g>${FISH[kind]}</g></g></g>`;
  // branche d'acropora : traits épais à bouts ronds en éventail
  const acro = (x, y, col, n, h, cls) => `<g class="sway ${cls} fluo" style="color:${col}">${Array.from({ length: n }, (_, i) => {
    const a = (i - (n - 1) / 2) * 0.32, x2 = x + Math.sin(a) * h, y2 = y - Math.cos(a) * h;
    return `<path d="M${x} ${y} Q${(x + x2) / 2 + Math.sin(a) * 3} ${(y + y2) / 2} ${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${col}" stroke-width="3.2" stroke-linecap="round" fill="none"/><circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="1.7" fill="#fff" opacity=".7"/>`;
  }).join('')}</g>`;

  const svg = (n, label) => {
    const cx = { 1: [160], 2: [104, 216], 3: [62, 160, 258] }[n];
    const fixture = (x) => `<path d="M${x} 0 V14" stroke="#4a4f57" stroke-width="1.2"/>
      <path class="lit" d="M${x - 37} 28 L${x + 37} 28 L${x + 60} 64 L${x - 60} 64 Z" fill="url(#rfbeam)" style="--k:.75"/>
      <rect x="${x - 42}" y="14" width="84" height="13" rx="3" fill="#14171c" stroke="#30353d"/><rect class="face" x="${x - 38}" y="24" width="76" height="4.5" rx="2"/>`;
    const zoa = [[143, 151, '#ff9d2e'], [148, 149, '#5dff9a'], [153, 151, '#ff9d2e'], [146, 154, '#47b6ff'], [151, 155, '#5dff9a'], [156, 154, '#ff6fcf'], [141, 156, '#47b6ff']]
      .map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="${c}"/><circle cx="${x}" cy="${y}" r=".8" fill="#2b1d10"/>`).join('');
    const xenia = [0, 1, 2, 3].map((i) => `<g class="pulse" style="animation-delay:${-i * 0.4}s"><path d="M${203 + i * 4} 132 v-9" stroke="#e8d9ff" stroke-width="2" stroke-linecap="round"/><circle cx="${203 + i * 4}" cy="122" r="2.6" fill="#f3e8ff"/></g>`).join('');
    const euphy = [0, 1, 2, 3, 4, 5].map((i) => `<path d="M110 160 q${(i - 2.5) * 3} -8 ${(i - 2.5) * 4} -13" stroke="#6fe08a" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="${110 + (i - 2.5) * 4}" cy="147" r="1.6" fill="#d7ff9e"/>`).join('');
    const flakes = [128, 146, 163, 179, 194].map((x, i) => `<rect class="flake" x="${x}" y="68" width="2.4" height="1.6" rx=".5" fill="#e0a84a" style="animation-delay:${-i * 0.65}s"/>`).join('');
    const curL = [0, 1, 2].map((i) => `<path class="cur" d="M28 ${92 + i * 6} C70 ${86 + i * 8} 110 ${98 + i * 6} 150 ${92 + i * 5}" style="animation-delay:${-i * .3}s"/>`).join('');
    const curR = [0, 1].map((i) => `<path class="cur" d="M290 ${90 + i * 7} C250 ${84 + i * 8} 220 ${96 + i * 6} 185 ${88 + i * 6}" style="animation-delay:${-i * .4}s"/>`).join('');
    const caus = Array.from({ length: 9 }, (_, i) => `<path d="M${10 + i * 36} 176 q8 -4 16 0 t16 0" stroke="#fff" stroke-width="1.1" fill="none"/>`).join('');
    return `<svg viewBox="0 0 320 210" role="img" aria-label="${esc(label)}"><defs>
      <linearGradient id="rfwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#151a2e"/><stop offset="1" stop-color="#0b0e1a"/></linearGradient>
      <linearGradient id="rfbeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--lc)" stop-opacity=".6"/><stop offset="1" stop-color="var(--lc)" stop-opacity="0"/></linearGradient>
      <linearGradient id="rfwater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="color-mix(in srgb,var(--lc) 70%,#fff)"/><stop offset=".55" stop-color="var(--lc)"/><stop offset="1" stop-color="color-mix(in srgb,var(--lc) 60%,#1a0f40)"/></linearGradient>
      <linearGradient id="rfnight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#162457"/><stop offset="1" stop-color="#070b22"/></linearGradient>
      <linearGradient id="rfrock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a4a78"/><stop offset="1" stop-color="#241c38"/></linearGradient>
      <linearGradient id="rfsand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f1ff"/><stop offset="1" stop-color="#cfc7ea"/></linearGradient>
      <clipPath id="rfclip"><rect x="11" y="64" width="298" height="132"/></clipPath></defs>
      <rect width="320" height="210" fill="url(#rfwall)"/>
      ${cx.map(fixture).join('')}
      <g clip-path="url(#rfclip)">
        <rect x="11" y="64" width="298" height="132" fill="url(#rfnight)"/>
        <rect class="lit" x="11" y="64" width="298" height="132" fill="url(#rfwater)" style="--k:.85"/>
        <!-- mur de pierres du fond, couvert de coralline -->
        <path d="M11 150 C20 110 40 92 70 96 C96 84 120 100 146 92 C176 80 206 96 236 88 C262 84 290 100 309 92 V196 H11 Z" fill="#2a2140" opacity=".75"/>
        ${Array.from({ length: 26 }, (_, i) => `<circle cx="${16 + (i * 47) % 290}" cy="${100 + (i * 17) % 50}" r="${1.2 + (i % 3)}" fill="#8b5fb8" opacity=".55"/>`).join('')}
        <!-- pierres vivantes -->
        <path d="M18 182 C22 150 44 132 66 138 C82 120 104 126 112 142 C122 136 134 150 128 182 Z" fill="url(#rfrock)"/>
        <path d="M120 182 C126 148 150 124 172 132 C190 112 220 118 226 140 C240 136 254 152 248 182 Z" fill="url(#rfrock)"/>
        <path d="M238 182 C244 158 262 146 278 152 C292 146 306 160 306 182 Z" fill="url(#rfrock)"/>
        <path d="M60 140 C74 128 92 130 104 140" stroke="#a46cd6" stroke-width="2" fill="none" opacity=".6"/><path d="M160 130 C176 120 196 122 212 132" stroke="#a46cd6" stroke-width="2" fill="none" opacity=".6"/>
        <!-- coraux -->
        ${acro(64, 140, '#c58cff', 6, 18, 's1')}${acro(92, 136, '#7fe0a0', 5, 14, 's2')}${acro(176, 130, '#ff8fb8', 7, 20, 's3')}${acro(262, 152, '#8fd0ff', 5, 14, 's1')}
        <g class="fluo" style="color:#ff6fcf">${zoa}</g>
        <g class="sway s2 fluo" style="color:#6fe08a">${euphy}</g>
        ${xenia}
        <g class="fluo" style="color:#9fd36b"><ellipse cx="282" cy="176" rx="13" ry="8" fill="#8fbf5a"/><path d="M272 176 q5 -5 10 0 t10 0 M274 172 q4 -4 8 0 t8 0" stroke="#cdea8f" stroke-width="1" fill="none"/></g>
        <g class="fluo" style="color:#ff9a5c"><path d="M226 182 C224 168 232 160 240 166 C246 160 254 168 250 182 Z" fill="#ff8a55"/></g>
        <!-- sable et reflets -->
        <path d="M11 180 C70 174 130 184 190 178 C240 174 280 182 309 178 V196 H11 Z" fill="url(#rfsand)"/>
        <g class="lit" style="--k:.45"><g class="caus">${caus}${caus.replace(/M(\d+) 176/g, (_, x) => `M${Number(x) + 18} 186`)}</g></g>
        <!-- poissons -->
        ${fish('tang', 70, 106, 150, 14, 0)}${fish('blue', 230, 98, -120, 17, -5)}${fish('clown', 150, 160, 50, 9, -2, .9)}
        ${fish('anthias', 110, 118, 90, 11, -3)}${fish('anthias', 200, 112, -80, 12, -7)}${fish('anthias', 132, 126, 70, 10, -1, .8)}
        <!-- courant des brasseurs, nourriture -->
        ${curL}${curR}${flakes}
        <!-- clair de lune -->
        <rect class="moon" x="11" y="64" width="298" height="132" fill="#3a5bd8" opacity="0" style="mix-blend-mode:screen"/>
        <path class="ripple" d="M0 66 q10 -2.5 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="#fff" stroke-opacity=".55" stroke-width="1.2" fill="none"/>
      </g>
      <!-- vitres, brasseurs, résistance -->
      <rect x="10" y="62" width="300" height="135" rx="2" fill="none" stroke="#c9dcff" stroke-opacity=".45" stroke-width="1.5"/>
      <path d="M10 62 H310" stroke="#e4eeff" stroke-opacity=".7" stroke-width="1.5"/>
      <rect x="10" y="196" width="300" height="5" fill="#0d1018"/>
      <g><rect x="14" y="88" width="9" height="16" rx="3" fill="#15181d"/><circle cx="24" cy="96" r="6.5" fill="#1d2127" stroke="#3a4049"/><circle cx="24" cy="96" r="2.4" fill="#0b0d10"/></g>
      <g><rect x="297" y="84" width="9" height="16" rx="3" fill="#15181d"/><circle cx="296" cy="92" r="6.5" fill="#1d2127" stroke="#3a4049"/><circle cx="296" cy="92" r="2.4" fill="#0b0d10"/></g>
      <rect x="300" y="118" width="4" height="40" rx="2" fill="#3a3f46"/><rect class="heat" x="300" y="118" width="4" height="40" rx="2" fill="#ff7a2a" style="filter:drop-shadow(0 0 3px #ff7a2a)"/>
      <g class="warn"><path d="M300 34 L314 58 H286 Z" fill="#e53935" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/><path d="M300 42 V50" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><circle cx="300" cy="54" r="1.4" fill="#fff"/></g>
    </svg>`;
  };

  class ApplianceReefAquariumCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'power energy temperature', entity_light: 'light+all', entity_ph: 'sensor@ph', entity_orp: 'sensor:orp|redox_potential|oxydo_reduction_potential',
      };
    }
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {}), f = (re, d) => ids.find((i) => re.test(i) && (!d || i.startsWith(d))) || '';
      return { entity_light: f(/(reef|recif|aqua)/i, 'light.'), entity_temperature: f(/(reef|recif|aqua).*temp/i, 'sensor.') };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { lights: 3, ato_low: 20, show_status: true, show_buttons: true, show_gear: true, ...c };
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 6; }
    getGridOptions() { return { columns: 12, min_columns: 4, rows: 'auto', min_rows: 1 }; }

    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass.states[id]; }
    _ok(s) { return !!s && !/^(unavailable|unknown)$/i.test(String(s.state)); }
    _num(id) { const s = this._st(id); if (!this._ok(s)) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _unit(id, d) { const s = this._st(id); return String((s && s.attributes && s.attributes.unit_of_measurement) || d || '').trim(); }
    _on(id) { const s = this._st(id); return this._ok(s) && ON_RE.test(String(s.state).trim()); }
    _anyOn(v) { return list(v).some((i) => this._on(i)); }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    _more(id) { window.applianceMore(this, list(id)[0]); }

    _build() {
      const c = this._c, root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const n = Math.max(1, Math.min(3, Math.round(Number(c.lights) || 3)));
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="rftitle"></div><div class="badge" id="rfbadge"></div></div>
        ${svg(n, c.name || this._t('name'))}
        <div class="gear" id="rfgear">${GEAR.map(([k, ic]) => `<div class="chip hide" data-k="${k}"><ha-icon icon="${ic}"></ha-icon><span></span></div>`).join('')}</div>
        <div class="ctl" id="rfctl"><button id="rflight"><ha-icon icon="mdi:led-strip-variant"></ha-icon><span></span></button><button id="rffeed"><ha-icon icon="mdi:fishbowl-outline"></ha-icon><span></span></button></div>
        <div class="tiles">${PARAMS.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(c.entity_light || c.entity_temperature));
      root.querySelectorAll('.chip').forEach((el) => el.addEventListener('click', () => this._more(c[GEAR.find(([k]) => k === el.dataset.k)[2]])));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more(c[PARAMS.find(([k]) => k === el.dataset.k)[2]])));
      // éclairage : bascule toutes les rampes ; nourrissage : script / bouton / interrupteur
      root.getElementById('rflight').addEventListener('click', () => {
        const ids = list(this._c.entity_light); if (!ids.length || !this._hass) return;
        const on = this._anyOn(ids);
        ids.forEach((id) => { const d = id.split('.')[0]; this._hass.callService(d === 'light' ? 'light' : 'homeassistant', on ? 'turn_off' : 'turn_on', { entity_id: id }); });
      });
      root.getElementById('rffeed').addEventListener('click', () => {
        const id = this._c.entity_feed; if (!id || !this._hass) return;
        const d = id.split('.')[0];
        if (d === 'script') this._hass.callService('script', 'turn_on', { entity_id: id });
        else if (d === 'button' || d === 'input_button') this._hass.callService(d, 'press', { entity_id: id });
        else this._hass.callService('homeassistant', 'toggle', { entity_id: id });
      });
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    // plage d'un paramètre : options <clé>_min / <clé>_max, sinon plage récifale (température convertie, salinité en ppt ou en densité)
    _range(k, def0, def1, v) {
      const c = this._c, tc = window.applianceTemp ? window.applianceTemp(this._hass, c) : null;
      let lo = def0, hi = def1;
      if (k === 'temp' && tc) { lo = tc.c(def0); hi = tc.c(def1); }
      if (k === 'salinity' && !isNaN(v) && v < 2) { lo = 1.023; hi = 1.027; }
      const o = (x, d) => (x === '' || x == null || !isFinite(Number(x)) ? d : Number(x));
      return [o(c[`${k}_min`], lo), o(c[`${k}_max`], hi)];
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card;
      const tc = window.applianceTemp ? window.applianceTemp(this._hass, c) : null;
      const lights = list(c.entity_light), ls = lights.map((i) => this._st(i)).filter((s) => this._ok(s));
      const lightOn = lights.length ? ls.some((s) => ON_RE.test(String(s.state))) : true;
      // luminosité moyenne des rampes allumées, couleur de la première (rgb), sinon bleu actinique
      const bri = ls.filter((s) => ON_RE.test(String(s.state)) && isFinite(Number(s.attributes && s.attributes.brightness))).map((s) => Number(s.attributes.brightness) / 255);
      const b = bri.length ? Math.max(0.25, bri.reduce((a, x) => a + x, 0) / bri.length) : 1;
      const rgb = ls.map((s) => s.attributes && s.attributes.rgb_color).find((x) => Array.isArray(x));
      const feeding = this._anyOn(c.entity_feed);
      const pumps = (list(c.entity_wavemaker).length ? this._anyOn(c.entity_wavemaker) : true) && !feeding;
      let bad = 0;
      const V = {};
      PARAMS.forEach(([k, , ek, d0, d1, dec, du]) => {
        const id = c[ek]; let v = this._num(id), unit = this._unit(id, du);
        if (k === 'temp' && tc) { v = tc.conv(v, this._st(id)); unit = tc.unit; }
        let cls = '';
        if (!isNaN(v) && !isNaN(d0)) {
          const [lo, hi] = this._range(k, d0, d1, v);
          const out = k === 'ato_level' ? v <= Number(c.ato_low) : (v < lo || v > hi);
          cls = out ? 'bad' : 'ok'; if (out) bad++;
        }
        if (k === 'salinity' && !isNaN(v) && v < 2) { unit = 'SG'; dec = 3; }
        V[k] = [id, this._fmt(v, dec), unit, cls];
      });
      const known = [...lights, ...PARAMS.map(([, , ek]) => c[ek]), ...GEAR.flatMap(([, , ek]) => list(c[ek]))].some((i) => i && this._ok(this._st(i)));
      const st = !known ? 'unavailable' : bad ? 'alert' : feeding ? 'feed' : lightOn ? 'day' : 'night';
      card.className = `${st}${lightOn ? ' on' : ''}${pumps ? ' wave' : ''}${this._anyOn(c.entity_heater) ? ' heating' : ''}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}`;
      card.style.setProperty('--b', b.toFixed(3));
      card.style.setProperty('--lc', rgb ? `rgb(${rgb.join(',')})` : (typeof c.color === 'string' && c.color) || (Array.isArray(c.color) ? `rgb(${c.color.join(',')})` : '#7d74ff'));
      card.style.setProperty('--slow', lightOn ? '1' : '2.2');
      r.getElementById('rftitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('rfbadge');
      badge.textContent = st === 'alert' ? `${this._t('alert')} (${bad})` : this._t(st); badge.style.display = c.show_status === false ? 'none' : '';
      // équipements
      r.getElementById('rfgear').style.display = c.show_gear === false ? 'none' : '';
      r.querySelectorAll('.chip').forEach((el) => {
        const ek = GEAR.find(([k]) => k === el.dataset.k)[2], ids = list(c[ek]);
        el.classList.toggle('hide', !ids.length);
        el.classList.toggle('on', this._anyOn(ids));
        el.querySelector('span').textContent = this._l(el.dataset.k);
      });
      // boutons
      const ctl = r.getElementById('rfctl'), bl = r.getElementById('rflight'), bf = r.getElementById('rffeed');
      bl.classList.toggle('hide', !lights.length); bf.classList.toggle('hide', !c.entity_feed);
      ctl.classList.toggle('hide', c.show_buttons === false || (!lights.length && !c.entity_feed));
      bl.classList.toggle('sel', lightOn && lights.length > 0); bf.classList.toggle('fsel', feeding);
      bl.querySelector('span').textContent = this._l('light'); bf.querySelector('span').textContent = this._l('feed_btn');
      // tuiles
      r.querySelectorAll('.tile:not(.extra)').forEach((el) => {
        const k = el.dataset.k, [id, val, unit, cls] = V[k];
        el.className = `tile${!id || c[`show_${k}`] === false ? ' hide' : ''}${cls ? ' ' + cls : ''}`;
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceReefAquariumCard);

  /* ---- éditeur visuel ---- */
  class ApplianceReefAquariumCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => { this._c = e.detail.value; this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true })); });
        this.appendChild(this._form);
      }
      const ent = (name, domain, multiple) => ({ name, selector: { entity: { ...(domain ? { domain } : {}), ...(multiple ? { multiple: true } : {}) } } });
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      const sw = ['switch', 'input_boolean', 'binary_sensor', 'sensor', 'fan', 'climate'];
      const rng = (k) => [{ name: `${k}_min`, selector: { number: { mode: 'box', step: 'any' } } }, { name: `${k}_max`, selector: { number: { mode: 'box', step: 'any' } } }];
      this._form.hass = this._hass; this._form.data = { ...this._c };
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } }, { name: 'labels', selector: { object: {} } },
        { name: 'lights', default: 3, selector: { number: { min: 1, max: 3, step: 1, mode: 'slider' } } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ent('entity_light', ['light', 'switch', 'input_boolean'], true), { name: 'color', selector: { color_rgb: {} } },
        ent('entity_feed', ['switch', 'input_boolean', 'script', 'button', 'input_button']),
        ...PARAMS.map(([, , ek]) => ent(ek, 'sensor')),
        ent('entity_return', sw), ent('entity_wavemaker', sw, true), ent('entity_skimmer', sw), ent('entity_heater', sw), ent('entity_ato', sw),
        { type: 'grid', name: '', schema: ['temp', 'salinity', 'ph', 'orp', 'alk', 'ca', 'mg', 'no3', 'po4'].flatMap(rng) },
        { name: 'ato_low', default: 20, selector: { number: { min: 0, max: 100, step: 1, mode: 'box', unit_of_measurement: '%' } } },
        window.applianceTempField,
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('compact', false), bool('show_buttons'), bool('show_gear'), bool('animations'), ...PARAMS.map(([k]) => bool(`show_${k}`))] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => { const l = window.applianceLang(T, this._c, this._hass); return T[l][`f_${s.name}`] ?? T.en[`f_${s.name}`] ?? window.applianceEditorLabel(s.name, this._hass); };
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceReefAquariumCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: "Aquarium récifal (eau de mer) animé : rampes LED, coraux, poissons, brasseurs ; température, salinité, pH, ORP, KH, Ca, Mg, NO3, PO4, osmolation, nourrissage.", preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/reef-aquarium.md',
  });
})();
