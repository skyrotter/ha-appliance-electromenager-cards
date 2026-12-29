/* Cartes « Pompes » — pompe à eau, pompe industrielle et pompe de relevage
 * custom:appliance-water-pump-card, appliance-industrial-pump-card, appliance-sump-pump-card, appliance-rainwater-tank-card.
 * Pompe à eau : style sobre, cuve source dont le niveau suit entity_level, roue à aubes visible
 * dans la volute, eau qui circule dans les tuyaux, jet et vagues dans le bassin de sortie.
 * Pompe industrielle : groupe moteur + pompe à engrenage interne sur châssis, finition métal,
 * voyants RUN / ALERTE / DÉFAUT, manomètre, pulsations du tuyau de refoulement, vibrations.
 * La vitesse des animations suit le débit (ou la puissance) : --spd, 0 → 1 de 0 à max_flow.
 * Le débit est lu en L/min, m³/h, L/h, L/s ou gal/min et converti en L/min pour la vitesse et
 * les seuils (max_flow, no_flow_threshold) ; la tuile garde l'unité du capteur.
 * Pompe de relevage : fosse en coupe, eau qui arrive par le drain, niveau (entity_level) et flotteur,
 * pompe immergée, refoulement vers l'égout, repère « max » et gyrophare si le niveau est trop haut.
 * Citerne d'eau de pluie + hydrophore : citerne enterrée en coupe (gouttière, niveau en %, repère « min », crépine),
 * groupe surpresseur hors sol (manomètre, pressostat, réservoir à vessie) et robinet ; la pluie (entity_tank_rain) ou une
 * montée du niveau fait couler la gouttière, le robinet coule quand la pompe tourne.
 * Même carte, model: barrel : récupérateur hors sol (cuve beige à robinet), avec ou sans pompe. Niveau en %, ou calculé depuis une
 * distance (entity_distance, capteur à ultrasons) entre distance_empty et distance_full.
 * États : off, running, warning (marche avec alerte), alarm (niveau haut, pompe arrêtée), fault, unavailable.
 */
(() => {
  if ((window.__acHasReal||customElements.get.bind(customElements))('appliance-water-pump-card')) return;

  const T = {"en":{"water_pump":"Water pump","industrial_pump":"Industrial pump","off":"Off","running":"Running","warning":"Warning","fault":"Fault","unavailable":"Unavailable","flow":"Flow","pressure":"Pressure","power":"Power","temp":"Motor","level":"Tank","runtime":"Runtime","energy":"Energy","cost":"Cost","turn_on":"Turn on","turn_off":"Turn off","no_flow":"No flow: running dry?","overpressure":"Overpressure","overheat":"Motor too hot","low_level":"Low level","sump_pump":"Sump pump","alarm":"High level","high_level":"High water level","pit":"Pit","rainwater_tank":"Rainwater tank","volume":"Volume","mains":"Mains top-up","mains_on":"Active","mains_off":"Off","dry_run":"Pump running dry","starts":"Starts","rain_barrel":"Rain barrel","model_underground":"Buried tank"},"cs":{"water_pump":"Vodní čerpadlo","industrial_pump":"Průmyslové čerpadlo","off":"Vypnuto","running":"Běží","warning":"Varování","fault":"Porucha","unavailable":"Nedostupné","flow":"Průtok","pressure":"Tlak","power":"Výkon","temp":"Motor","level":"Nádrž","runtime":"Doba běhu","energy":"Energie","cost":"Cena","turn_on":"Zapnout","turn_off":"Vypnout","no_flow":"Žádný průtok: běží nasucho?","overpressure":"Přetlak","overheat":"Motor příliš horký","low_level":"Nízká hladina","sump_pump":"Kalové čerpadlo","alarm":"Vysoká hladina","high_level":"Vysoká hladina vody","pit":"Jímka","rainwater_tank":"Nádrž na dešťovou vodu","volume":"Objem","mains":"Doplňování z vodovodu","mains_on":"Aktivní","mains_off":"Vypnuto","dry_run":"Čerpadlo běží nasucho","starts":"Starty","rain_barrel":"Sud na dešťovou vodu","model_underground":"Zakopaná nádrž"},"da":{"water_pump":"Vandpumpe","industrial_pump":"Industripumpe","off":"Slukket","running":"Kører","warning":"Advarsel","fault":"Fejl","unavailable":"Utilgængelig","flow":"Flow","pressure":"Tryk","power":"Effekt","temp":"Motor","level":"Tank","runtime":"Driftstid","energy":"Energi","cost":"Pris","turn_on":"Tænd","turn_off":"Sluk","no_flow":"Intet flow: tørløb?","overpressure":"Overtryk","overheat":"Motoren er for varm","low_level":"Lavt niveau","sump_pump":"Drænpumpe","alarm":"Højt niveau","high_level":"Højt vandniveau","pit":"Brønd","rainwater_tank":"Regnvandstank","volume":"Volumen","mains":"Påfyldning fra vandværk","mains_on":"Aktiv","mains_off":"Slukket","dry_run":"Pumpen kører tør","starts":"Starter","rain_barrel":"Regntønde","model_underground":"Nedgravet tank"},"de":{"water_pump":"Wasserpumpe","industrial_pump":"Industriepumpe","off":"Aus","running":"Läuft","warning":"Warnung","fault":"Störung","unavailable":"Nicht verfügbar","flow":"Durchfluss","pressure":"Druck","power":"Leistung","temp":"Motor","level":"Behälter","runtime":"Laufzeit","energy":"Energie","cost":"Kosten","turn_on":"Einschalten","turn_off":"Ausschalten","no_flow":"Kein Durchfluss: Trockenlauf?","overpressure":"Überdruck","overheat":"Motor zu heiß","low_level":"Niedriger Füllstand","sump_pump":"Hebeanlage","alarm":"Hochwasser","high_level":"Wasserstand zu hoch","pit":"Schacht","starts":"Starts","rainwater_tank":"Regenwasserzisterne","volume":"Volumen","mains":"Trinkwasser-Nachspeisung","mains_on":"Aktiv","mains_off":"Aus","dry_run":"Pumpe läuft trocken","rain_barrel":"Regentonne","model_underground":"Erdtank"},"es":{"water_pump":"Bomba de agua","industrial_pump":"Bomba industrial","off":"Apagada","running":"En marcha","warning":"Aviso","fault":"Avería","unavailable":"No disponible","flow":"Caudal","pressure":"Presión","power":"Potencia","temp":"Motor","level":"Depósito","runtime":"Tiempo de marcha","energy":"Energía","cost":"Coste","turn_on":"Encender","turn_off":"Apagar","no_flow":"Sin caudal: ¿funciona en seco?","overpressure":"Sobrepresión","overheat":"Motor demasiado caliente","low_level":"Nivel bajo","sump_pump":"Bomba de achique","alarm":"Nivel alto","high_level":"Nivel de agua alto","pit":"Pozo","rainwater_tank":"Depósito de agua de lluvia","volume":"Volumen","mains":"Aporte de red","mains_on":"Activo","mains_off":"Inactivo","dry_run":"Bomba funcionando en seco","starts":"Arranques","rain_barrel":"Recuperador de agua de lluvia","model_underground":"Depósito enterrado"},"fr":{"water_pump":"Pompe à eau","industrial_pump":"Pompe industrielle","off":"Arrêt","running":"En marche","warning":"Alerte","fault":"Défaut","unavailable":"Indisponible","flow":"Débit","pressure":"Pression","power":"Puissance","temp":"Moteur","level":"Réservoir","runtime":"Fonctionnement","energy":"Énergie","cost":"Coût","turn_on":"Démarrer","turn_off":"Arrêter","no_flow":"Pas de débit : marche à sec ?","overpressure":"Surpression","overheat":"Moteur trop chaud","low_level":"Niveau bas","sump_pump":"Pompe de relevage","alarm":"Niveau haut","high_level":"Niveau d'eau trop haut","pit":"Fosse","rainwater_tank":"Citerne d'eau de pluie","volume":"Volume","mains":"Appoint eau de ville","mains_on":"Actif","mains_off":"Arrêt","dry_run":"Pompe en marche à sec","starts":"Démarrages","rain_barrel":"Récupérateur d'eau de pluie","model_underground":"Citerne enterrée"},"hu":{"water_pump":"Vízszivattyú","industrial_pump":"Ipari szivattyú","off":"Ki","running":"Fut","warning":"Figyelmeztetés","fault":"Hiba","unavailable":"Nem elérhető","flow":"Áramlás","pressure":"Nyomás","power":"Teljesítmény","temp":"Motor","level":"Tartály","runtime":"Futási idő","energy":"Energia","cost":"Költség","turn_on":"Be","turn_off":"Ki","no_flow":"Nincs áramlás: szárazon fut?","overpressure":"Túlnyomás","overheat":"Motor túl meleg","low_level":"Alacsony szint","sump_pump":"Átemelő szivattyú","alarm":"Magas szint","high_level":"Magas vízszint","pit":"Akná","rainwater_tank":"Esővíztartály","volume":"Térfogat","mains":"Hálózati vízpótlás","mains_on":"Aktív","mains_off":"Ki","dry_run":"A szivattyú szárazon fut","starts":"Indítások","rain_barrel":"Esővizes hordó","model_underground":"Földbe süllyesztett tartály"},"it":{"water_pump":"Pompa dell'acqua","industrial_pump":"Pompa industriale","off":"Spenta","running":"In funzione","warning":"Avviso","fault":"Guasto","unavailable":"Non disponibile","flow":"Portata","pressure":"Pressione","power":"Potenza","temp":"Motore","level":"Serbatoio","runtime":"Funzionamento","energy":"Energia","cost":"Costo","turn_on":"Avvia","turn_off":"Arresta","no_flow":"Nessuna portata: funzionamento a secco?","overpressure":"Sovrapressione","overheat":"Motore troppo caldo","low_level":"Livello basso","sump_pump":"Pompa di sollevamento","alarm":"Livello alto","high_level":"Livello dell'acqua troppo alto","pit":"Pozzetto","rainwater_tank":"Cisterna acqua piovana","volume":"Volume","mains":"Rabbocco da rete","mains_on":"Attivo","mains_off":"Spento","dry_run":"Pompa a secco","starts":"Avvii","rain_barrel":"Botte raccolta pioggia","model_underground":"Cisterna interrata"},"nb":{"water_pump":"Vannpumpe","industrial_pump":"Industripumpe","off":"Av","running":"Går","warning":"Advarsel","fault":"Feil","unavailable":"Utilgjengelig","flow":"Gjennomstrømning","pressure":"Trykk","power":"Effekt","temp":"Motor","level":"Tank","runtime":"Driftstid","energy":"Energi","cost":"Kostnad","turn_on":"Slå på","turn_off":"Slå av","no_flow":"Ingen gjennomstrømning: tørrkjøring?","overpressure":"Overtrykk","overheat":"Motoren er for varm","low_level":"Lavt nivå","sump_pump":"Lensepumpe","alarm":"Høyt nivå","high_level":"For høyt vannivå","pit":"Kum","rainwater_tank":"Regnvannstank","volume":"Volum","mains":"Etterfylling fra vannverket","mains_on":"Aktiv","mains_off":"Av","dry_run":"Pumpen går tørr","starts":"Starter","rain_barrel":"Regnvannstønne","model_underground":"Nedgravd tank"},"nl":{"water_pump":"Waterpomp","industrial_pump":"Industriële pomp","off":"Uit","running":"Draait","warning":"Waarschuwing","fault":"Storing","unavailable":"Niet beschikbaar","flow":"Debiet","pressure":"Druk","power":"Vermogen","temp":"Motor","level":"Tank","runtime":"Looptijd","energy":"Energie","cost":"Kosten","turn_on":"Aanzetten","turn_off":"Uitzetten","no_flow":"Geen debiet: drooglopen?","overpressure":"Overdruk","overheat":"Motor te heet","low_level":"Laag niveau","sump_pump":"Dompelpomp","alarm":"Hoog niveau","high_level":"Waterniveau te hoog","pit":"Put","rainwater_tank":"Regenwatertank","volume":"Volume","mains":"Bijvulling leidingwater","mains_on":"Actief","mains_off":"Uit","dry_run":"Pomp draait droog","starts":"Starts","rain_barrel":"Regenton","model_underground":"Ondergrondse tank"},"pl":{"water_pump":"Pompa wodna","industrial_pump":"Pompa przemysłowa","off":"Wył.","running":"Pracuje","warning":"Ostrzeżenie","fault":"Usterka","unavailable":"Niedostępny","flow":"Zasilanie","pressure":"Ciśnienie","power":"Moc","temp":"Silnik","level":"Zbiornik","runtime":"Czas pracy","energy":"Energia","cost":"Koszt","turn_on":"Włącz","turn_off":"Wyłącz","no_flow":"Brak przepływu: praca na sucho?","overpressure":"Nadciśnienie","overheat":"Silnik za gorący","low_level":"Niski poziom","sump_pump":"Pompa zatapialna","alarm":"Wysoki poziom","high_level":"Wysoki poziom wody","pit":"Studzienka","rainwater_tank":"Zbiornik na deszczówkę","volume":"Objętość","mains":"Dopełnianie z wodociągu","mains_on":"Aktywne","mains_off":"Wyłączone","dry_run":"Pompa pracuje na sucho","starts":"Uruchomienia","rain_barrel":"Beczka na deszczówkę","model_underground":"Zbiornik podziemny"},"pt-BR":{"water_pump":"Bomba de água","industrial_pump":"Bomba industrial","off":"Desligado","running":"Em funcionamento","warning":"Aviso","fault":"Falha","unavailable":"Indisponível","flow":"Vazão","pressure":"Pressão","power":"Potência","temp":"Motor","level":"Reservatório","runtime":"Tempo de funcionamento","energy":"Energia","cost":"Custo","turn_on":"Ligar","turn_off":"Desligar","no_flow":"Sem vazão: funcionamento a seco?","overpressure":"Sobrepressão","overheat":"Motor muito quente","low_level":"Nível baixo","sump_pump":"Bomba de drenagem","alarm":"Nível alto","high_level":"Nível de água alto","pit":"Poço de drenagem","rainwater_tank":"Reservatório de água da chuva","volume":"Volume","mains":"Reposição pela rede","mains_on":"Ativo","mains_off":"Desligado","dry_run":"Bomba funcionando a seco","starts":"Partidas","rain_barrel":"Coletor de água da chuva","model_underground":"Reservatório enterrado"},"pt-PT":{"water_pump":"Bomba de água","industrial_pump":"Bomba industrial","off":"Desligado","running":"Em funcionamento","warning":"Aviso","fault":"Avaria","unavailable":"Indisponível","flow":"Caudal","pressure":"Pressão","power":"Potência","temp":"Motor","level":"Depósito","runtime":"Tempo de funcionamento","energy":"Energia","cost":"Custo","turn_on":"Ligar","turn_off":"Desligar","no_flow":"Sem caudal: funcionamento a seco?","overpressure":"Sobrepressão","overheat":"Motor demasiado quente","low_level":"Nível baixo","sump_pump":"Bomba de drenagem","alarm":"Nível alto","high_level":"Nível de água alto","pit":"Poço de drenagem","rainwater_tank":"Depósito de água da chuva","volume":"Volume","mains":"Reposição pela rede","mains_on":"Ativo","mains_off":"Desligado","dry_run":"Bomba a funcionar a seco","starts":"Arranques","rain_barrel":"Recuperador de água da chuva","model_underground":"Depósito enterrado"},"ro":{"water_pump":"Pompă de apă","industrial_pump":"Pompă industrială","off":"Oprită","running":"Pornită","warning":"Avertizare","fault":"Defect","unavailable":"Indisponibil","flow":"Debit","pressure":"Presiune","power":"Putere","temp":"Motor","level":"Rezervor","runtime":"Funcționare","energy":"Energie","cost":"Cost","turn_on":"Pornește","turn_off":"Oprește","no_flow":"Fără debit: funcționare în gol?","overpressure":"Suprapresiune","overheat":"Motor prea fierbinte","low_level":"Nivel scăzut","sump_pump":"Pompă de drenaj","alarm":"Nivel ridicat","high_level":"Nivel prea ridicat al apei","pit":"Bazin","rainwater_tank":"Rezervor de apă de ploaie","volume":"Volum","mains":"Completare din rețea","mains_on":"Activ","mains_off":"Oprit","dry_run":"Pompă fără apă","starts":"Porniri","rain_barrel":"Butoi de ploaie","model_underground":"Rezervor îngropat"},"ru":{"water_pump":"Водяной насос","industrial_pump":"Промышленный насос","off":"Выкл.","running":"Работает","warning":"Предупреждение","fault":"Неисправность","unavailable":"Недоступно","flow":"Поток","pressure":"Давление","power":"Мощность","temp":"Двигатель","level":"Резервуар","runtime":"Наработка","energy":"Энергия","cost":"Стоимость","turn_on":"Включить","turn_off":"Выключить","no_flow":"Нет потока: работа на сухую?","overpressure":"Избыточное давление","overheat":"Двигатель перегрет","low_level":"Низкий уровень","sump_pump":"Дренажный насос","alarm":"Высокий уровень","high_level":"Высокий уровень воды","pit":"Приямок","rainwater_tank":"Бак для дождевой воды","volume":"Объём","mains":"Подпитка из водопровода","mains_on":"Активна","mains_off":"Выкл","dry_run":"Сухой ход насоса","starts":"Пуски","rain_barrel":"Бочка для дождевой воды","model_underground":"Подземный бак"},"sr":{"water_pump":"Пумпа за воду","industrial_pump":"Индустријска пумпа","off":"Искључено","running":"У раду","warning":"Упозорење","fault":"Квар","unavailable":"Недоступно","flow":"Проток","pressure":"Притисак","power":"Снага","temp":"Мотор","level":"Резервоар","runtime":"Време рада","energy":"Енергија","cost":"Трошак","turn_on":"Укључи","turn_off":"Искључи","no_flow":"Нема протока: ради на суво?","overpressure":"Превисок притисак","overheat":"Мотор преврућ","low_level":"Низак ниво","sump_pump":"Дренажна пумпа","alarm":"Висок ниво","high_level":"Висок ниво воде","pit":"Шахт","rainwater_tank":"Резервоар за кишницу","volume":"Запремина","mains":"Допуна из водовода","mains_on":"Активно","mains_off":"Искључено","dry_run":"Пумпа ради на суво","starts":"Покретања","rain_barrel":"Буре за кишницу","model_underground":"Укопани резервоар"},"sr-Latn":{"water_pump":"Pumpa za vodu","industrial_pump":"Industrijska pumpa","off":"Isključeno","running":"U radu","warning":"Upozorenje","fault":"Kvar","unavailable":"Nedostupno","flow":"Protok","pressure":"Pritisak","power":"Snaga","temp":"Motor","level":"Rezervoar","runtime":"Vreme rada","energy":"Energija","cost":"Trošak","turn_on":"Uključi","turn_off":"Isključi","no_flow":"Nema protoka: radi na suvo?","overpressure":"Previsok pritisak","overheat":"Motor prevruć","low_level":"Nizak nivo","sump_pump":"Drenažna pumpa","alarm":"Visok nivo","high_level":"Visok nivo vode","pit":"Šaht","rainwater_tank":"Rezervoar za kišnicu","volume":"Zapremina","mains":"Dopuna iz vodovoda","mains_on":"Aktivno","mains_off":"Isključeno","dry_run":"Pumpa radi na suvo","starts":"Pokretanja","rain_barrel":"Bure za kišnicu","model_underground":"Ukopani rezervoar"},"sv":{"water_pump":"Vattenpump","industrial_pump":"Industripump","off":"Av","running":"Igång","warning":"Varning","fault":"Fel","unavailable":"Otillgänglig","flow":"Flöde","pressure":"Tryck","power":"Effekt","temp":"Motor","level":"Tank","runtime":"Gångtid","energy":"Energi","cost":"Kostnad","turn_on":"Slå på","turn_off":"Slå av","no_flow":"Inget flöde: går den torr?","overpressure":"Övertryck","overheat":"Motorn är för varm","low_level":"Låg nivå","sump_pump":"Dränkbar pump","alarm":"Hög nivå","high_level":"Hög vattennivå","pit":"Brunn","rainwater_tank":"Regnvattentank","volume":"Volym","mains":"Påfyllning från kommunalt vatten","mains_on":"Aktiv","mains_off":"Av","dry_run":"Pumpen går torrt","starts":"Starter","rain_barrel":"Regntunna","model_underground":"Nedgrävd tank"},"tr":{"water_pump":"Su pompası","industrial_pump":"Endüstriyel pompa","off":"Kapalı","running":"Çalışıyor","warning":"Uyarı","fault":"Arıza","unavailable":"Kullanılamıyor","flow":"Debi","pressure":"Basınç","power":"Güç","temp":"Motor","level":"Tank","runtime":"Çalışma süresi","energy":"Enerji","cost":"Maliyet","turn_on":"Aç","turn_off":"Kapat","no_flow":"Akış yok: kuru mu çalışıyor?","overpressure":"Aşırı basınç","overheat":"Motor çok sıcak","low_level":"Düşük seviye","sump_pump":"Dalgıç pompa","alarm":"Yüksek seviye","high_level":"Yüksek su seviyesi","pit":"Çukur","rainwater_tank":"Yağmur suyu tankı","volume":"Hacim","mains":"Şebeke takviyesi","mains_on":"Etkin","mains_off":"Kapalı","dry_run":"Pompa kuru çalışıyor","starts":"Başlatma","rain_barrel":"Yağmur varili","model_underground":"Yeraltı tankı"},"uk":{"water_pump":"Водяний насос","industrial_pump":"Промисловий насос","off":"Вимк.","running":"Працює","warning":"Попередження","fault":"Несправність","unavailable":"Недоступно","flow":"Витрата","pressure":"Тиск","power":"Потужність","temp":"Двигун","level":"Бак","runtime":"Час роботи","energy":"Енергія","cost":"Вартість","turn_on":"Увімкнути","turn_off":"Вимкнути","no_flow":"Немає потоку: працює всуху?","overpressure":"Надлишковий тиск","overheat":"Двигун надто гарячий","low_level":"Низький рівень","sump_pump":"Дренажний насос","alarm":"Високий рівень","high_level":"Високий рівень води","pit":"Приямок","rainwater_tank":"Резервуар дощової води","volume":"Об'єм","mains":"Підживлення з водогону","mains_on":"Активно","mains_off":"Вимк.","dry_run":"Насос працює всуху","starts":"Запуски","rain_barrel":"Бочка для дощової води","model_underground":"Підземний резервуар"}};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); // texte → HTML sûr

  const CSS = `
:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--pp-ok:var(--appliance-ok-color,#43a047);--pp-warn:#ffa31a;
  --pp-alert:var(--appliance-alert-color,#db4437);--fluid:#3fa9f5;--spd:0;--lvl:.6;--pr:0}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.running .badge{background:color-mix(in srgb,var(--pp-ok) 22%,transparent);color:var(--pp-ok)}
.warning .badge{background:color-mix(in srgb,var(--pp-warn) 22%,transparent);color:var(--pp-warn)}
.alarm .badge{background:color-mix(in srgb,var(--pp-alert) 22%,transparent);color:var(--pp-alert)}
.fault .badge{background:color-mix(in srgb,var(--pp-alert) 22%,transparent);color:var(--pp-alert)}
.alert{display:none;margin-top:4px;font-size:11px;color:var(--pp-alert);font-weight:500;text-align:center}
.alert.on{display:block}
svg{display:block;width:100%;max-width:calc(270px * var(--illus-scale,1));height:var(--appliance-illustration-height,auto);margin:2px auto 0;overflow:visible;cursor:pointer}
.ctl{display:flex;justify-content:center;gap:6px;margin-top:6px}
.ctl.hide{display:none}
.ctl button{flex:1 1 0;max-width:140px;display:flex;align-items:center;justify-content:center;gap:4px;border:0;border-radius:10px;padding:6px 4px;cursor:pointer;
  background:var(--secondary-background-color);color:var(--primary-text-color);font:500 12px/16px var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
.ctl button ha-icon{--mdc-icon-size:16px}
.ctl button:hover{filter:brightness(1.12)}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(76px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}
.tile.bad .v{color:var(--pp-alert)}

/* ---- commun : le fluide circule dans les tuyaux, plus vite quand le débit monte ---- */
.flow{fill:none;stroke:var(--fluid);stroke-linecap:round;opacity:0;transition:opacity .6s}
.running .flow,.warning .flow{opacity:1;animation:ppflow calc(var(--fd) / var(--spd)) linear infinite}
@keyframes ppflow{to{stroke-dashoffset:calc(var(--dl) * -1)}}
.rot{transform:rotate(0)}
.running .rot,.warning .rot{animation:ppspin calc(var(--rd) / var(--spd)) linear infinite}
@keyframes ppspin{to{transform:rotate(360deg)}}
.led{fill:#59636c;transition:fill .4s}
.fluidfill{fill:var(--fluid)}

/* ---- pompe à eau (sobre) ---- */
.wp{--fd:.9s;--dl:24px;--rd:.5s}
.wp .tankw{transform:translateY(calc((1 - var(--lvl)) * 80px));transition:transform 1.2s ease-out}
.wp .wave{animation:ppwave 3s linear infinite}
.wp.running .wave,.wp.warning .wave{animation-duration:1.4s}
.wp .basin .wave{animation-duration:4s}
.wp.running .basin .wave,.wp.warning .basin .wave{animation-duration:.9s}
@keyframes ppwave{to{transform:translateX(-24px)}}
.wp .jetd{stroke:#fff}
.wp .jet{opacity:0;transition:opacity .5s}
.wp.running .jet,.wp.warning .jet{opacity:.9}
.wp .ripple{fill:none;stroke:#fff;stroke-width:1;opacity:0;transform-box:fill-box;transform-origin:center}
.wp.running .ripple,.wp.warning .ripple{animation:ppripple 1.2s ease-out infinite}
.wp .ripple:nth-of-type(2){animation-delay:-.6s!important}
@keyframes ppripple{0%{opacity:.8;transform:scale(.3)}100%{opacity:0;transform:scale(1.6)}}
.wp.running .led{fill:var(--pp-ok)}
.wp.warning .led{fill:var(--pp-warn);animation:ppblink 1s steps(2) infinite}
.wp.fault .led{fill:var(--pp-alert);animation:ppblink .5s steps(2) infinite}
@keyframes ppblink{50%{opacity:.25}}

/* ---- pompe industrielle (robuste) ---- */
.ip{--fd:.45s;--dl:36px;--rd:.6s}
.ip .rot.fast{--rd:.35s}
.ip .rig{transform-box:view-box}
.ip.running .rig,.ip.warning .rig{animation:ppvib .12s linear infinite}
@keyframes ppvib{25%{transform:translate(.4px,-.3px)}75%{transform:translate(-.4px,.3px)}}
/* pulsations : le tuyau de refoulement gonfle au rythme de la pompe, une onde de pression part de la bride */
.ip .pipeo{stroke-width:15}
.ip.running .pipeo,.ip.warning .pipeo{animation:pppulse calc(.5s / var(--spd)) ease-in-out infinite}
@keyframes pppulse{50%{stroke-width:18}}
.ip .wavep{fill:none;stroke:var(--fluid);stroke-width:2;opacity:0;transform-box:fill-box;transform-origin:center}
.ip.running .wavep,.ip.warning .wavep{animation:ppring calc(.9s / var(--spd)) ease-out infinite}
.ip .wavep:nth-of-type(2){animation-delay:calc(-.45s / var(--spd))!important}
@keyframes ppring{0%{opacity:.9;transform:scale(.6)}100%{opacity:0;transform:scale(1.8)}}
.ip .glow{opacity:0;transition:opacity .6s}
.ip.running .glow,.ip.warning .glow{opacity:.55;animation:ppglow calc(.5s / var(--spd)) ease-in-out infinite}
@keyframes ppglow{50%{opacity:.15}}
/* manomètre : l'aiguille suit la pression et tremble en marche */
.ip .needle{transform-box:view-box;transform-origin:124px 20px;transform:rotate(calc(var(--pr) * 240deg - 120deg));transition:transform 1s ease-out}
.ip .needle g{transform-box:view-box;transform-origin:124px 20px}
.ip.running .needle g,.ip.warning .needle g{animation:ppjit .18s ease-in-out infinite alternate}
@keyframes ppjit{to{transform:rotate(4deg)}}
.ip .shaft{stroke-dasharray:3 3}
.ip.running .shaft,.ip.warning .shaft{animation:ppshaft .12s linear infinite}
@keyframes ppshaft{to{stroke-dashoffset:-6}}
.ip .led.run{fill:#1f4d24}.ip .led.wrn{fill:#5a4416}.ip .led.flt{fill:#4f1d19}
.ip.running .led.run,.ip.warning .led.run{fill:#3ddc5a;filter:drop-shadow(0 0 3px #3ddc5a)}
.ip.warning .led.wrn{fill:#ffb31a;filter:drop-shadow(0 0 3px #ffb31a);animation:ppblink 1s steps(2) infinite}
.ip.fault .led.flt{fill:#ff3b30;filter:drop-shadow(0 0 3px #ff3b30);animation:ppblink .5s steps(2) infinite}
.ip .plate{fill:#1d2125;font:700 7px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif);text-anchor:middle}

/* ---- pompe de relevage ---- */
.sp{--fd:.8s;--dl:24px}
.sp .pitw,.sp .floatg{transform:translateY(calc((1 - var(--lvl)) * 104px));transition:transform 1.5s ease-out}
.sp .wave{animation:ppwave 3.2s linear infinite}
.sp.running .wave,.sp.warning .wave{animation-duration:1.2s}
.sp .drop{fill:var(--fluid);opacity:0;animation:ppdrop 1.6s ease-in infinite}
.sp .drop:nth-of-type(2){animation-delay:-.55s}.sp .drop:nth-of-type(3){animation-delay:-1.1s}
@keyframes ppdrop{0%{opacity:0;transform:translateY(0)}10%{opacity:.9}100%{opacity:0;transform:translateY(46px)}}
.sp .rig{transform-box:view-box}
.sp.running .rig,.sp.warning .rig{animation:ppvib .12s linear infinite}
.sp .sbub{fill:#fff;opacity:0}
.sp.running .sbub,.sp.warning .sbub{animation:ppsbub 1.4s ease-in infinite}
.sp .sbub:nth-of-type(2){animation-delay:-.45s!important}.sp .sbub:nth-of-type(3){animation-delay:-.9s!important}
@keyframes ppsbub{0%{opacity:0;transform:translateY(0)}20%{opacity:.8}100%{opacity:0;transform:translateY(-34px)}}
.sp .beacon{fill:#5a2a26;transition:fill .3s}
.sp.hi .beacon{fill:#ff3b30;filter:drop-shadow(0 0 5px #ff3b30);animation:ppblink .6s steps(2) infinite}
.sp .maxl{stroke:var(--pp-alert);stroke-width:1.2;stroke-dasharray:3 2}
.sp .maxt{fill:var(--pp-alert);font:600 7px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
.sp.running .led,.sp.warning .led{fill:var(--pp-ok)}
.sp.fault .led,.sp.alarm .led{fill:var(--pp-alert);animation:ppblink .5s steps(2) infinite}

/* ---- citerne d'eau de pluie + hydrophore ---- */
.rt{--fd:.8s;--dl:24px}
.rt .tankw{transform:translateY(calc((1 - var(--lvl)) * 68px));transition:transform 1.5s ease-out}
.rt .wave{animation:ppwave 3.2s linear infinite}
.rt.running .wave,.rt.warning .wave{animation-duration:1.5s}
.rt .dflow{stroke:#d5ecff}
.rt .rflow{fill:none;stroke:var(--fluid);stroke-linecap:round;stroke-width:2.4;stroke-dasharray:4 6;opacity:0;transition:opacity .6s}
.rt.rain .rflow{opacity:1;animation:rtrain .8s linear infinite}
@keyframes rtrain{to{stroke-dashoffset:-10}}
.rt .drop{fill:var(--fluid);opacity:0}
.rt.rain .drop{animation:rtdrop 1s ease-in infinite}
.rt .drop:nth-of-type(2){animation-delay:-.33s}.rt .drop:nth-of-type(3){animation-delay:-.66s}
@keyframes rtdrop{0%{opacity:0;transform:translateY(0)}15%{opacity:.9}100%{opacity:0;transform:translateY(calc((1 - var(--lvl)) * 68px + 2px))}}
.rt .ripple{fill:none;stroke:#fff;stroke-width:1;opacity:0;transform-box:fill-box;transform-origin:center}
.rt.rain .ripple{animation:ppripple 1.2s ease-out infinite}
.rt .jet{opacity:0;transition:opacity .5s}
.rt.running .jet,.rt.warning .jet{opacity:.9}
.rt .jetd{stroke:#fff}
.rt .rig{transform-box:view-box}
.rt.running .rig,.rt.warning .rig{animation:ppvib .12s linear infinite}
.rt .needle{transform-box:view-box;transform-origin:185px 11px;transform:rotate(calc(var(--pr) * 240deg - 120deg));transition:transform 1s ease-out}
.rt.running .needle,.rt.warning .needle{animation:ppjit .18s ease-in-out infinite alternate}
.rt .minl{stroke:var(--pp-alert);stroke-width:1.2;stroke-dasharray:3 2}
.rt .mint{fill:var(--pp-alert);font:600 7px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
.rt .pct{fill:#fff;stroke:rgba(0,40,80,.45);stroke-width:3;paint-order:stroke;font:700 15px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif);text-anchor:middle}
.rt.bar .tankw{transform:translateY(calc((1 - var(--lvl)) * 166px))}
.rt.bar.rain .drop{animation-name:rtdropb}
@keyframes rtdropb{0%{opacity:0;transform:translateY(0)}15%{opacity:.9}100%{opacity:0;transform:translateY(calc((1 - var(--lvl)) * 166px - 8px))}}
.rt .us{fill:none;stroke:#1e88e5;stroke-width:1.3;stroke-linecap:round;animation:rtus 2.4s ease-out infinite}
.rt .us.u2{animation-delay:.35s}.rt .us.u3{animation-delay:.7s}
.rt.unavailable .us{animation:none;opacity:0}
@keyframes rtus{0%,70%,100%{opacity:.15}25%{opacity:1}}
.low .badge{background:color-mix(in srgb,var(--pp-alert) 22%,transparent);color:var(--pp-alert)}
.rt.running .led,.rt.warning .led{fill:var(--pp-ok)}
.rt.fault .led{fill:var(--pp-alert);animation:ppblink .5s steps(2) infinite}
.noanim *{animation:none!important}
`;

  /* Pompe à eau : cuve source à gauche, volute avec roue à aubes, moteur, refoulement vers un bassin */
  const SVG_WATER = (label) => {
    const blades = Array.from({ length: 6 }, (_, i) => `<path d="M0 0 Q7 -4 5 -13" transform="rotate(${i * 60})"/>`).join('');
    const fins = Array.from({ length: 10 }, (_, i) => `M${124 + i * 6} 97 V135`).join(' ');
    const wave = (x, y, w) => `M${x} ${y} q6 -3 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 V${y + w} H${x} Z`;
    return `
<svg viewBox="0 0 260 170" role="img" aria-label="${esc(label)}">
 <defs>
  <linearGradient id="wpbody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#dfe5ea"/><stop offset="1" stop-color="#b9c3cb"/></linearGradient>
  <linearGradient id="wpvol" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5fb4ff"/><stop offset="1" stop-color="#1e6fc9"/></linearGradient>
  <linearGradient id="wpwater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--fluid)" stop-opacity=".75"/><stop offset="1" stop-color="var(--fluid)" stop-opacity=".95"/></linearGradient>
  <clipPath id="wptank"><rect x="10" y="64" width="36" height="84" rx="2"/></clipPath>
  <clipPath id="wpbasin"><rect x="198" y="128" width="52" height="24" rx="2"/></clipPath>
 </defs>
 <ellipse cx="130" cy="160" rx="122" ry="5" fill="#000" opacity=".15"/>
 <!-- cuve source : niveau = entity_level -->
 <rect x="8" y="60" width="40" height="92" rx="4" fill="#e9f0f5" opacity=".55" stroke="#9fb3c3" stroke-width="1.2"/>
 <g clip-path="url(#wptank)"><g class="tankw"><path class="wave" d="${wave(-2, 66, 90)}" fill="url(#wpwater)"/></g></g>
 <rect x="6" y="56" width="44" height="6" rx="2" fill="#9fb3c3"/>
 <g stroke="#9fb3c3" stroke-width=".8"><path d="M40 80 H46 M40 100 H46 M40 120 H46 M40 140 H46"/></g>
 <!-- tuyaux : enveloppe, intérieur, puis le fluide en tirets animés -->
 <g fill="none" stroke-linecap="round">
  <path d="M46 116 H62" stroke="#c3ced7" stroke-width="10"/>
  <path d="M84 92 V42 Q84 34 92 34 H212 Q220 34 220 42 V58" stroke="#c3ced7" stroke-width="10"/>
  <path d="M46 116 H62" stroke="#eef3f7" stroke-width="6"/>
  <path d="M84 92 V42 Q84 34 92 34 H212 Q220 34 220 42 V58" stroke="#eef3f7" stroke-width="6"/>
  <path class="flow" d="M46 116 H62" stroke-width="4" stroke-dasharray="5 7"/>
  <path class="flow" d="M84 92 V42 Q84 34 92 34 H212 Q220 34 220 42 V58" stroke-width="4" stroke-dasharray="5 7"/>
 </g>
 <rect x="214" y="56" width="12" height="6" rx="1.5" fill="#9fb3c3"/>
 <!-- jet qui tombe dans le bassin -->
 <g class="jet"><rect x="217.5" y="62" width="5" height="70" rx="2.5" class="fluidfill" opacity=".55"/>
  <path class="flow jetd" d="M220 62 V132" stroke-width="2.5" stroke-dasharray="4 8"/></g>
 <!-- bassin de sortie avec vagues -->
 <g class="basin" clip-path="url(#wpbasin)"><path class="wave" d="${wave(186, 134, 30)}" fill="url(#wpwater)"/></g>
 <ellipse class="ripple" cx="220" cy="135" rx="9" ry="2.2"/><ellipse class="ripple" cx="220" cy="135" rx="9" ry="2.2"/>
 <rect x="196" y="126" width="56" height="28" rx="4" fill="none" stroke="#9fb3c3" stroke-width="2"/>
 <!-- socle -->
 <rect x="74" y="138" width="20" height="9" rx="1.5" fill="#a9b4bd"/>
 <rect x="104" y="140" width="92" height="7" rx="2" fill="#a9b4bd"/>
 <!-- moteur à ailettes -->
 <rect x="104" y="106" width="10" height="20" fill="#b9c3cb"/>
 <rect x="110" y="92" width="78" height="48" rx="11" fill="url(#wpbody)" stroke="#aab6c0"/>
 <path d="${fins}" stroke="#c4ced6" stroke-width="1.6"/>
 <rect x="110" y="114" width="78" height="3" fill="var(--fluid)" opacity=".85"/>
 <rect x="186" y="97" width="9" height="38" rx="4" fill="#aab6c0"/>
 <rect x="134" y="82" width="28" height="12" rx="2" fill="#e8edf1" stroke="#aab6c0"/>
 <circle class="led" cx="155" cy="88" r="2.4"/>
 <!-- volute et roue à aubes -->
 <circle cx="84" cy="116" r="24" fill="url(#wpvol)"/>
 <circle cx="84" cy="116" r="16" fill="#0f2f52" opacity=".85"/>
 <g transform="translate(84 116)"><g class="rot" fill="none" stroke="#bfe3ff" stroke-width="2.2" stroke-linecap="round">${blades}<circle r="3.2" fill="#bfe3ff" stroke="none"/></g></g>
 <path d="M72 104 A16 16 0 0 1 92 102" stroke="#fff" stroke-width="1.5" fill="none" opacity=".35"/>
</svg>`;
  };

  /* Pompe industrielle : châssis, pompe à engrenage interne à brides, accouplement protégé, moteur à ailettes */
  const SVG_INDUSTRIAL = (label) => {
    const teeth = (r, n, h) => Array.from({ length: n }, (_, i) => `<rect x="-2" y="${-r - h}" width="4" height="${h + 1}" rx="1" transform="rotate(${(360 / n) * i})"/>`).join('');
    const ring = Array.from({ length: 12 }, (_, i) => `<rect x="-2" y="-21" width="4" height="5" rx="1" transform="rotate(${30 * i})"/>`).join('');
    const bolts = Array.from({ length: 8 }, (_, i) => { const a = (i * 45 + 22.5) * Math.PI / 180;
      return `<circle cx="${(78 + 31 * Math.cos(a)).toFixed(1)}" cy="${(112 + 31 * Math.sin(a)).toFixed(1)}" r="2.2"/>`; }).join('');
    const fins = Array.from({ length: 8 }, (_, i) => `M152 ${80 + i * 8.5} H246`).join(' ');
    // arc du manomètre entre deux angles (0° = aiguille verticale, sens horaire)
    const pt = (a) => { const r = a * Math.PI / 180; return `${(124 + 10.5 * Math.sin(r)).toFixed(2)} ${(20 - 10.5 * Math.cos(r)).toFixed(2)}`; };
    const arc = (a, b, col) => `<path d="M${pt(a)} A10.5 10.5 0 0 1 ${pt(b)}" stroke="${col}" stroke-width="2.2" fill="none"/>`;
    const grill = Array.from({ length: 6 }, (_, i) => `M${252 + i * 2} 86 V138`).join(' ');
    return `
<svg viewBox="0 0 280 190" role="img" aria-label="${esc(label)}">
 <defs>
  <linearGradient id="ipsteel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9dee2"/><stop offset=".45" stop-color="#8c969e"/><stop offset="1" stop-color="#4c555c"/></linearGradient>
  <linearGradient id="ipmotor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d8f9c"/><stop offset=".25" stop-color="#c4ced5"/><stop offset=".55" stop-color="#5d6f7c"/><stop offset="1" stop-color="#2f3b44"/></linearGradient>
  <radialGradient id="ippump" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#7fa3c4"/><stop offset=".5" stop-color="#3b6488"/><stop offset="1" stop-color="#1d3550"/></radialGradient>
  <pattern id="iphaz" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#f2a516"/><rect width="4" height="8" fill="#22262a"/></pattern>
 </defs>
 <ellipse cx="140" cy="180" rx="134" ry="5" fill="#000" opacity=".2"/>
 <g class="rig">
  <!-- châssis -->
  <rect x="10" y="160" width="260" height="13" rx="2" fill="#3b4248"/><rect x="10" y="160" width="260" height="3" fill="#6b747c"/>
  <g fill="#9aa3aa"><circle cx="22" cy="168" r="2.4"/><circle cx="96" cy="168" r="2.4"/><circle cx="184" cy="168" r="2.4"/><circle cx="258" cy="168" r="2.4"/></g>
  <!-- tuyaux d'aspiration et de refoulement -->
  <g fill="none">
   <path d="M0 112 H40" stroke="#6c757d" stroke-width="15"/>
   <path class="pipeo" d="M78 72 V50 Q78 42 86 42 H280" stroke="#6c757d"/>
   <path d="M0 112 H40" stroke="#262b30" stroke-width="9"/>
   <path d="M78 72 V50 Q78 42 86 42 H280" stroke="#262b30" stroke-width="9"/>
   <path class="glow" d="M78 72 V50 Q78 42 86 42 H280" stroke="var(--fluid)" stroke-width="9"/>
   <path class="flow" d="M0 112 H40" stroke-width="5" stroke-dasharray="10 8"/>
   <path class="flow" d="M78 72 V50 Q78 42 86 42 H280" stroke-width="5" stroke-dasharray="10 8"/>
  </g>
  <!-- brides boulonnées -->
  <rect x="38" y="96" width="7" height="32" rx="1.5" fill="url(#ipsteel)"/><rect x="62" y="66" width="32" height="7" rx="1.5" fill="url(#ipsteel)"/>
  <rect x="196" y="28" width="7" height="28" rx="1.5" fill="url(#ipsteel)"/>
  <g fill="#3b4248"><circle cx="41.5" cy="101" r="1.4"/><circle cx="41.5" cy="123" r="1.4"/><circle cx="67" cy="69.5" r="1.4"/><circle cx="89" cy="69.5" r="1.4"/><circle cx="199.5" cy="32" r="1.4"/><circle cx="199.5" cy="52" r="1.4"/></g>
  <ellipse class="wavep" cx="78" cy="58" rx="9" ry="9"/><ellipse class="wavep" cx="78" cy="58" rx="9" ry="9"/>
  <!-- manomètre -->
  <rect x="122" y="32" width="4" height="6" fill="#8c969e"/>
  <circle cx="124" cy="20" r="15" fill="url(#ipsteel)"/><circle cx="124" cy="20" r="12.5" fill="#f4f6f7"/>
  ${arc(-120, 40, '#43a047')}${arc(40, 80, '#ffb31a')}${arc(80, 120, '#e53935')}
  <g class="needle"><g><path d="M124 20 L124 9.5" stroke="#1d2125" stroke-width="1.4" stroke-linecap="round"/></g></g>
  <circle cx="124" cy="20" r="1.8" fill="#1d2125"/>
  <!-- pompe à engrenage interne -->
  <path d="M58 140 L98 140 L104 160 L52 160 Z" fill="#3b4248"/>
  <circle cx="78" cy="112" r="36" fill="url(#ippump)" stroke="#16283b" stroke-width="1.5"/>
  <g fill="#c9d1d7">${bolts}</g>
  <circle cx="78" cy="112" r="24" fill="#0e1a26"/>
  <g transform="translate(78 112)">
   <g class="rot" fill="#e8ecef"><circle r="21" fill="none" stroke="#e8ecef" stroke-width="2.5"/>${ring}</g>
  </g>
  <path d="M70 102 A11 11 0 0 0 70 122 A30 30 0 0 1 70 102 Z" fill="#f2a516"/>
  <g transform="translate(83 112)"><g class="rot fast" fill="#bfc8cf"><circle r="8.5"/>${teeth(8.5, 8, 3.5)}<circle r="2.5" fill="#4c555c"/></g></g>
  <path d="M56 96 A26 26 0 0 1 92 88" stroke="#fff" stroke-width="2" fill="none" opacity=".25"/>
  <!-- arbre et carter d'accouplement -->
  <path class="shaft" d="M114 112 H150" stroke="#cfd6db" stroke-width="6"/>
  <rect x="116" y="98" width="32" height="28" rx="3" fill="url(#iphaz)" stroke="#22262a"/>
  <rect x="122" y="108" width="20" height="8" rx="2" fill="#22262a"/>
  <path class="shaft" d="M122 112 H142" stroke="#cfd6db" stroke-width="4"/>
  <!-- moteur -->
  <rect x="156" y="150" width="14" height="10" fill="#2f3b44"/><rect x="230" y="150" width="14" height="10" fill="#2f3b44"/>
  <rect x="148" y="72" width="102" height="80" rx="12" fill="url(#ipmotor)" stroke="#232d35"/>
  <path d="${fins}" stroke="#2f3b44" stroke-width="1.6" opacity=".55"/>
  <rect x="248" y="80" width="18" height="64" rx="6" fill="url(#ipsteel)" stroke="#2f3b44"/>
  <path d="${grill}" stroke="#2f3b44" stroke-width="1"/>
  <rect x="160" y="104" width="38" height="17" rx="2" fill="#dfe4e8" stroke="#8c969e"/>
  <text class="plate" id="ipplate" x="179" y="115.5">--</text>
  <!-- boîte à bornes et voyants -->
  <rect x="174" y="54" width="56" height="20" rx="3" fill="#1d2329" stroke="#4c555c"/>
  <circle class="led run" cx="187" cy="64" r="3.6"/><circle class="led wrn" cx="202" cy="64" r="3.6"/><circle class="led flt" cx="217" cy="64" r="3.6"/>
 </g>
</svg>`;
  };

  /* Pompe de relevage : fosse enterrée vue en coupe, drain d'arrivée, pompe immergée et flotteur */
  const SVG_SUMP = (label) => {
    const wave = `M60 58 q6 -3 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 V200 H60 Z`;
    const grill = Array.from({ length: 6 }, (_, i) => `M${92 + i * 4} 161 V167`).join(' ');
    return `
<svg viewBox="0 0 260 180" role="img" aria-label="${esc(label)}">
 <defs>
  <linearGradient id="spsoil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a6a4a"/><stop offset="1" stop-color="#5b4430"/></linearGradient>
  <linearGradient id="spwater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--fluid)" stop-opacity=".7"/><stop offset="1" stop-color="#1b4f7a" stop-opacity=".95"/></linearGradient>
  <linearGradient id="spbody" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5f7f99"/><stop offset=".45" stop-color="#a9c0d2"/><stop offset="1" stop-color="#4a647a"/></linearGradient>
  <clipPath id="sppit"><rect x="70" y="46" width="100" height="124"/></clipPath>
 </defs>
 <!-- sol en coupe et pelouse -->
 <rect x="0" y="40" width="260" height="138" fill="url(#spsoil)"/>
 <g fill="#6f5338" opacity=".6"><circle cx="20" cy="70" r="2"/><circle cx="40" cy="120" r="2.5"/><circle cx="210" cy="100" r="2"/><circle cx="240" cy="150" r="3"/><circle cx="30" cy="160" r="2"/><circle cx="200" cy="160" r="2.4"/></g>
 <rect x="0" y="34" width="260" height="7" fill="#5aa046"/>
 <!-- fosse béton -->
 <rect x="62" y="34" width="116" height="144" fill="#a7adb2"/>
 <rect x="70" y="46" width="100" height="124" fill="#2b3238"/>
 <g clip-path="url(#sppit)"><g class="pitw"><path class="wave" d="${wave}" fill="url(#spwater)"/></g></g>
 <path class="maxl" id="spmax" d="M70 0 H170"/><text class="maxt" id="spmaxt" x="166" y="0" text-anchor="end">max</text>
 <!-- drain d'arrivée et gouttes -->
 <path d="M0 78 H74" stroke="#7d868e" stroke-width="9" fill="none"/><path d="M0 78 H74" stroke="#3b4248" stroke-width="5" fill="none"/>
 <g><circle class="drop" cx="76" cy="82" r="2"/><circle class="drop" cx="77" cy="82" r="1.6"/><circle class="drop" cx="75" cy="82" r="1.8"/></g>
 <!-- flotteur : suit la surface -->
 <g clip-path="url(#sppit)"><g class="floatg">
  <path d="M150 62 C150 90 128 100 116 118" fill="none" stroke="#1d2125" stroke-width="1.4"/>
  <ellipse cx="150" cy="58" rx="9" ry="5" fill="#f2a516" stroke="#a86f0c"/>
 </g></g>
 <!-- refoulement vers l'égout -->
 <g fill="none" stroke-linecap="round">
  <path d="M104 120 V68 Q104 60 112 60 H260" stroke="#7d868e" stroke-width="10"/>
  <path d="M104 120 V68 Q104 60 112 60 H260" stroke="#3b4248" stroke-width="6"/>
  <path class="flow" d="M104 120 V68 Q104 60 112 60 H260" stroke-width="4" stroke-dasharray="5 7"/>
 </g>
 <rect x="97" y="86" width="14" height="10" rx="2" fill="#4c555c" stroke="#2b3238"/>
 <!-- pompe immergée -->
 <g class="rig">
  <rect x="88" y="118" width="32" height="44" rx="7" fill="url(#spbody)" stroke="#2f4558"/>
  <rect x="86" y="160" width="36" height="9" rx="2" fill="#2f4558"/>
  <path d="${grill}" stroke="#a9c0d2" stroke-width="1.6"/>
  <rect x="96" y="114" width="16" height="6" rx="2" fill="#4a647a"/>
  <circle class="led" cx="104" cy="132" r="2.4"/>
  <circle class="sbub" cx="90" cy="158" r="1.6"/><circle class="sbub" cx="118" cy="156" r="1.3"/><circle class="sbub" cx="104" cy="160" r="1.8"/>
 </g>
 <!-- gyrophare d'alarme niveau haut -->
 <rect x="214" y="26" width="16" height="9" rx="1.5" fill="#3b4248"/>
 <path class="beacon" d="M216 26 V18 Q222 10 228 18 V26 Z"/>
</svg>`;
  };

  /* Citerne d'eau de pluie + hydrophore : citerne enterrée en coupe, gouttière, crépine, groupe surpresseur et robinet */
  const SVG_TANK = (label) => {
    const wave = `M30 100 q6 -3 12 0 ${'t12 0 '.repeat(13)}V200 H30 Z`;
    const fins = Array.from({ length: 5 }, (_, i) => `M${209 + i * 4} 15 V29`).join(' ');
    const mesh = Array.from({ length: 4 }, (_, i) => `M${146 + i * 3} 153 V163`).join(' ');
    return `
<svg viewBox="0 0 260 180" role="img" aria-label="${esc(label)}">
 <defs>
  <linearGradient id="rtsoil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a6a4a"/><stop offset="1" stop-color="#5b4430"/></linearGradient>
  <linearGradient id="rtwater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--fluid)" stop-opacity=".8"/><stop offset="1" stop-color="#1b4f7a" stop-opacity=".95"/></linearGradient>
  <linearGradient id="rtves" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a98ee"/><stop offset="1" stop-color="#1457b0"/></linearGradient>
  <linearGradient id="rtmot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a74d0"/><stop offset="1" stop-color="#143f80"/></linearGradient>
  <clipPath id="rttank"><rect x="41" y="79" width="132" height="90" rx="9"/></clipPath>
 </defs>
 <!-- sol en coupe et pelouse -->
 <rect x="0" y="52" width="260" height="128" fill="url(#rtsoil)"/>
 <g fill="#6f5338" opacity=".6"><circle cx="14" cy="130" r="2.4"/><circle cx="22" cy="165" r="2"/><circle cx="196" cy="100" r="2.2"/><circle cx="226" cy="140" r="3"/><circle cx="200" cy="168" r="2.2"/><circle cx="240" cy="90" r="2"/></g>
 <rect x="0" y="47" width="260" height="7" fill="#5aa046"/>
 <!-- maison, toit, gouttière et descente -->
 <rect x="0" y="0" width="12" height="48" fill="#e9dcc6"/>
 <path d="M0 0 H30 L26 9 H0 Z" fill="#c8663a"/>
 <path d="M0 11 H27" stroke="#8c969e" stroke-width="3" stroke-linecap="round"/>
 <!-- citerne béton -->
 <rect x="34" y="72" width="146" height="104" rx="16" fill="#b8bdc2" stroke="#8f969c"/>
 <rect x="90" y="54" width="32" height="22" fill="#b8bdc2" stroke="#8f969c"/>
 <rect x="96" y="54" width="20" height="26" fill="#c5cdd3"/>
 <rect x="41" y="79" width="132" height="90" rx="9" fill="#c5cdd3"/>
 <rect x="84" y="49" width="44" height="6" rx="2" fill="#2f7d3a"/>
 <g clip-path="url(#rttank)"><g class="tankw"><path class="wave" d="${wave}" fill="url(#rtwater)"/><ellipse class="ripple" cx="52" cy="100" rx="6" ry="2"/><ellipse class="ripple" cx="52" cy="100" rx="6" ry="2" style="animation-delay:-.6s"/></g></g>
 <g stroke="#fff" stroke-opacity=".6" stroke-width="1"><path d="M41 117 H48 M41 134 H48 M41 151 H48"/></g>
 <path class="minl" id="rtmin" d="M41 0 H173"/><text class="mint" id="rtmint" x="170" y="0" text-anchor="end">min</text>
 <text class="pct" id="rtpct" x="107" y="138"></text>
 <!-- descente de gouttière : l'eau coule quand il pleut -->
 <g fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M25 11 V84 Q25 92 33 92 H52 V96" stroke="#7d868e" stroke-width="7"/>
  <path d="M25 11 V84 Q25 92 33 92 H52 V96" stroke="#c4ccd3" stroke-width="3.6"/>
  <path class="rflow" d="M25 11 V84 Q25 92 33 92 H52 V96"/>
 </g>
 <g><circle class="drop" cx="52" cy="99" r="1.8"/><circle class="drop" cx="51" cy="99" r="1.5"/><circle class="drop" cx="53" cy="99" r="1.6"/></g>
 <!-- aspiration : crépine au fond, tuyau qui remonte vers la pompe -->
 <g fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M150 150 V30 Q150 22 158 22 H188" stroke="#2c333a" stroke-width="7"/>
  <path d="M150 150 V30 Q150 22 158 22 H188" stroke="#4a5a68" stroke-width="3.6"/>
  <path class="flow" d="M150 150 V30 Q150 22 158 22 H188" stroke-width="2" stroke-dasharray="5 7"/>
 </g>
 <rect x="144" y="150" width="12" height="15" rx="2" fill="#aab2ba" stroke="#6f7882"/>
 <path d="${mesh}" stroke="#6f7882" stroke-width=".8"/>
 <!-- hydrophore hors sol -->
 <rect x="178" y="47" width="70" height="5" fill="#b9bec3"/>
 <g fill="none" stroke-linecap="round">
  <path d="M206 9 H247" stroke="#14509a" stroke-width="4"/>
  <path d="M206 9 H247" stroke="#2a7be0" stroke-width="2.4"/>
  <path class="flow dflow" d="M206 9 H247" stroke-width="1.4" stroke-dasharray="4 6"/>
 </g>
 <g class="rig">
  <rect x="190" y="31" width="48" height="16" rx="8" fill="url(#rtves)" stroke="#14509a"/>
  <path d="M198 34 H230" stroke="#fff" stroke-opacity=".35" stroke-width="1.4" stroke-linecap="round"/>
  <rect x="204" y="14" width="24" height="16" rx="3" fill="url(#rtmot)" stroke="#0e3a75"/>
  <path d="${fins}" stroke="#0e3a75" stroke-width="1"/>
  <rect x="228" y="15" width="7" height="14" rx="2" fill="#1b1f23"/>
  <circle class="led" cx="231.5" cy="22" r="1.8"/>
  <circle cx="195" cy="22" r="9" fill="#1f6fd0" stroke="#14509a"/>
  <g class="rot" style="transform-box:view-box;transform-origin:195px 22px"><path d="M195 22 V15 M195 22 H202 M195 22 V29 M195 22 H188" stroke="#fff" stroke-opacity=".7" stroke-width="1.6" stroke-linecap="round"/></g>
  <rect x="191" y="9" width="8" height="5" fill="#c9a24a"/>
  <rect x="198" y="7" width="9" height="4" rx="1" fill="#c9a24a"/>
  <rect x="190" y="0" width="14" height="7" rx="1.5" fill="#1b1f23"/>
  <path d="M189 11 H191" stroke="#c9a24a" stroke-width="2"/>
  <circle cx="185" cy="11" r="4.5" fill="#f5f5f0" stroke="#c9a24a" stroke-width="1.2"/>
  <g class="needle"><path d="M185 11 V7.4" stroke="#d32f2f" stroke-width=".9" stroke-linecap="round"/></g>
 </g>
 <!-- robinet -->
 <rect x="242" y="5" width="12" height="8" rx="2" fill="#c9a24a"/>
 <rect x="249" y="12" width="5" height="6" rx="1" fill="#c9a24a"/>
 <rect x="247" y="2" width="4" height="4" fill="#d32f2f"/><rect x="243" y="0" width="12" height="2.4" rx="1.2" fill="#d32f2f"/>
 <g class="jet"><rect x="250.6" y="18" width="2.8" height="30" rx="1.4" class="fluidfill" opacity=".55"/><path class="flow jetd" d="M252 18 V48" stroke-width="1.6" stroke-dasharray="3 6"/></g>
</svg>`;
  };

  /* Récupérateur d'eau de pluie hors sol : cuve galbée en plastique beige, robinet en laiton, descente de gouttière ; l'eau se voit à travers la paroi */
  const SVG_BARREL = (label, sonar) => {
    const body = 'M98 16 H162 Q172 16 173 28 L174 64 Q174 74 169 78 Q174 82 174 92 V104 Q174 112 169 116 Q174 120 174 128 V142 Q174 149 169 152 Q174 155 174 164 V182 Q174 192 164 192 H96 Q86 192 86 182 V164 Q86 155 91 152 Q86 149 86 142 V128 Q86 120 91 116 Q86 112 86 104 V92 Q86 82 91 78 Q86 74 86 64 L87 28 Q88 16 98 16 Z';
    const ribs = [30, 40, 50, 60, 70, 92, 102, 128, 139].map((y) => `M${y < 78 ? 100 : 104} ${y} H${y < 78 ? 160 : 156}`).join(' ');
    const waists = [78, 116, 152].map((y) => `<path d="M91 ${y} Q130 ${y + 13} 169 ${y} Q130 ${y + 5} 91 ${y} Z" fill="#8c8258" opacity=".45"/><path d="M91 ${y} Q130 ${y - 11} 169 ${y} Q130 ${y - 5} 91 ${y} Z" fill="#fffdf0" opacity=".5"/>`).join('');
    return `
<svg viewBox="0 0 240 200" role="img" aria-label="${esc(label)}">
 <defs>
  <linearGradient id="rbbody" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9ae85"/><stop offset=".18" stop-color="#e3dab8"/><stop offset=".5" stop-color="#efe8cd"/><stop offset=".82" stop-color="#ddd3ae"/><stop offset="1" stop-color="#a99e76"/></linearGradient>
  <linearGradient id="rbwater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--fluid)" stop-opacity=".62"/><stop offset="1" stop-color="#1b4f7a" stop-opacity=".78"/></linearGradient>
  <linearGradient id="rbbrass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8f6a25"/><stop offset=".5" stop-color="#e2bd62"/><stop offset="1" stop-color="#8f6a25"/></linearGradient>
  <clipPath id="rbclip"><path d="${body}"/></clipPath>
 </defs>
 <!-- pelouse, dalle, mur de la maison, toit et gouttière -->
 <rect x="0" y="192" width="240" height="8" rx="2" fill="#5aa046"/>
 <rect x="76" y="190" width="108" height="6" rx="1.5" fill="#a9afb4"/>
 <rect x="0" y="10" width="26" height="182" fill="#e9dcc6"/><path d="M26 10 V192" stroke="#cdbfa6"/>
 <path d="M0 0 H50 L44 10 H0 Z" fill="#c8663a"/>
 <path d="M0 13 H48" stroke="#8c969e" stroke-width="4" stroke-linecap="round"/>
 <!-- cuve -->
 <rect x="110" y="11" width="40" height="7" rx="2.5" fill="#cfc5a0" stroke="#978c66" stroke-width=".8"/>
 <path d="${body}" fill="url(#rbbody)" stroke="#978c66"/>
 <g clip-path="url(#rbclip)"><g class="tankw"><path class="wave" d="M62 24 q6 -3 12 0 ${'t12 0 '.repeat(12)}V196 H62 Z" fill="url(#rbwater)"/><ellipse class="ripple" cx="96" cy="24" rx="6" ry="2"/></g></g>
 ${waists}
 <path d="${ribs}" stroke="#8c8258" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round"/><path d="${ribs}" transform="translate(0 1.3)" stroke="#fff" stroke-opacity=".55" stroke-width=".9" stroke-linecap="round"/>
 <path class="minl" id="rtmin" d="M87 0 H173"/><text class="mint" id="rtmint" x="168" y="0" text-anchor="end">min</text>
 <text class="pct" id="rtpct" x="130" y="113" style="font-size:20px"></text>
 <!-- descente de gouttière : l'eau coule quand il pleut -->
 <g fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M42 13 V22 Q42 30 50 30 H92" stroke="#7d868e" stroke-width="7"/>
  <path d="M42 13 V22 Q42 30 50 30 H92" stroke="#c4ccd3" stroke-width="3.6"/>
  <path class="rflow" d="M42 13 V22 Q42 30 50 30 H92"/>
 </g>
 <g><circle class="drop" cx="97" cy="31" r="1.8"/><circle class="drop" cx="96" cy="31" r="1.5"/><circle class="drop" cx="98" cy="31" r="1.6"/></g>
 ${sonar ? `<!-- capteur à ultrasons sur le couvercle -->
 <rect x="120" y="3" width="20" height="9" rx="2" fill="#2b3138"/><circle cx="126" cy="7.5" r="2.4" fill="#aab2ba"/><circle cx="134" cy="7.5" r="2.4" fill="#aab2ba"/>
 <path class="us" d="M125 21 Q130 24 135 21"/><path class="us u2" d="M122 25 Q130 30 138 25"/><path class="us u3" d="M119 29 Q130 36 141 29"/>` : ''}
 <!-- robinet en laiton -->
 <g class="jet"><rect x="128.4" y="176" width="3.2" height="17" rx="1.6" class="fluidfill" opacity=".7"/><path class="flow jetd" d="M130 176 V192" stroke-width="1.6" stroke-dasharray="3 6"/><ellipse cx="130" cy="193" rx="12" ry="2" class="fluidfill" opacity=".6"/></g>
 <rect x="127" y="162" width="6" height="14" rx="1.5" fill="url(#rbbrass)" stroke="#6e5019" stroke-width=".6"/>
 <circle cx="130" cy="165" r="4.6" fill="url(#rbbrass)" stroke="#6e5019" stroke-width=".6"/>
 <rect x="121" y="158" width="18" height="3.4" rx="1.7" fill="url(#rbbrass)" stroke="#6e5019" stroke-width=".6"/>
</svg>`;
  };

  const KINDS = {
    water_pump: { cls: 'wp', svg: SVG_WATER, re: /pomp|pump|arros|forage|puits|well|irrig/i,
      d: { max_flow: 40, max_power: 1200, run_threshold: 15, max_pressure: 6, pressure_max: 5, temp_max: 70, level_min: 15 } },
    industrial_pump: { cls: 'ip', svg: SVG_INDUSTRIAL, re: /pomp|pump|surpress|booster|process/i,
      d: { max_flow: 200, max_power: 7500, run_threshold: 100, max_pressure: 16, pressure_max: 12, temp_max: 85, level_min: 10 } },
    sump_pump: { cls: 'sp', svg: SVG_SUMP, sump: true, re: /relevage|sump|fosse|puisard|cuve.?eaux/i,
      d: { max_flow: 150, max_power: 800, run_threshold: 20, max_pressure: 2, pressure_max: 2, temp_max: 70, level_min: 0, level_max: 80 } },
    rainwater_tank: { cls: 'rt', svg: SVG_TANK, tank: true, re: /citerne|cistern|pluie|rain|recup|hydrophore|surpresseur|tank/i,
      d: { max_flow: 40, max_power: 1200, run_threshold: 15, max_pressure: 6, pressure_max: 5, temp_max: 70, level_min: 15 } },
  };
  const TILES = [
    ['flow', 'mdi:waves-arrow-right', 'show_flow'],
    ['pressure', 'mdi:gauge', 'show_pressure'],
    ['power', 'mdi:flash', 'show_power'],
    ['temp', 'mdi:thermometer', 'show_temp'],
    ['level', 'mdi:storage-tank-outline', 'show_level'],
    ['volume', 'mdi:water', 'show_tank_volume'],
    ['runtime', 'mdi:timer-outline', 'show_runtime'],
    ['starts', 'mdi:counter', 'show_starts'],
    ['energy', 'mdi:lightning-bolt-circle', 'show_energy'],
    ['cost', 'mdi:cash', 'show_cost'],
    ['mains', 'mdi:water-sync', 'show_mains'],
  ];

  class AppliancePumpCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'power energy cost', entity: 'binary_sensor@running', entity_flow: 'sensor@volume_flow_rate+one', entity_pressure: 'sensor@pressure+one', entity_temp: '$temperature',
        entity_fault: 'binary_sensor@problem+one',
        ...(this.prototype.kind === 'rainwater_tank' ? { entity_distance: 'sensor@distance+one' } : {}),
      };
    }

    // config exposée sous le nom standard : card-mod (findConfig) lit node.config / node._config

    get _config() { return this._c; }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      // temp_max par défaut (en °C dans KINDS) : converti dans l'unité d'affichage au rendu
      const { temp_max, ...d } = KINDS[this.kind].d;
      this._c = { show_status: true, show_controls: true, show_flow: true, show_pressure: true, show_power: true, show_temp: true, show_level: true,
        show_runtime: true, show_starts: true, show_energy: true, show_cost: true, show_tank_volume: true, show_mains: true, no_flow_threshold: 0.5, ...d, ...c };
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 12, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    // libellé perso (option labels) sinon traduction
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    // récupérateur hors sol (model: barrel) au lieu de la citerne enterrée
    _barrel() { return !!KINDS[this.kind].tank && this._c.model === 'barrel'; }
    _name() { return this._c.name || this._t(this._barrel() ? 'rain_barrel' : this.kind); }
    // entité du niveau : un niveau en %, sinon (citerne) la distance d'un capteur à ultrasons
    _lvlId() { const c = this._c; return c.entity_level || (KINDS[this.kind].tank && c.entity_distance) || ''; }
    // niveau en % ; une distance est ramenée entre distance_empty (cuve vide) et distance_full (cuve pleine), dans l'unité du capteur
    _level() {
      const c = this._c, v = this._num(this._lvlId());
      if (c.entity_level || isNaN(v)) return v;
      const e = parseFloat(c.distance_empty), f = parseFloat(c.distance_full ?? 0);
      return isFinite(e) && isFinite(f) && e !== f ? Math.max(0, Math.min(100, (e - v) / (e - f) * 100)) : NaN;
    }
    _st(id) { return id && this._hass.states[id]; }
    _num(id) { return window.applianceNum(this._st(id)); }
    _watts(id) { return window.applianceWatts(this._st(id)); }
    // débit converti en L/min, quelle que soit l'unité du capteur
    _lpm(id) {
      const v = this._num(id); if (isNaN(v)) return NaN;
      const u = this._unit(id, 'L/min').toLowerCase().replace(/\s/g, '').replace('³', '3');
      if (/^m3\/h/.test(u)) return v * 1000 / 60;
      if (/^m3\/min/.test(u)) return v * 1000;
      if (/^l\/h/.test(u)) return v / 60;
      if (/^l\/s/.test(u)) return v * 60;
      if (/^gal\/min|^gpm/.test(u)) return v * 3.78541;
      return v;
    }
    // pression convertie en bar (seuils pressure_max / max_pressure), quelle que soit l'unité du capteur
    _bar(id) {
      const v = this._num(id); if (isNaN(v)) return NaN;
      const u = this._unit(id, 'bar').toLowerCase().replace(/\s/g, '');
      if (u === 'psi') return v * 0.0689476;
      if (u === 'kpa') return v / 100;
      if (u === 'mpa') return v * 10;
      if (u === 'hpa' || u === 'mbar') return v / 1000;
      if (u === 'pa') return v / 100000;
      return v;
    }
    _unit(id, d) { const s = this._st(id); return (s && s.attributes && s.attributes.unit_of_measurement) || d; }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const c = this._c, K = KINDS[this.kind];
      root.innerHTML = `<style>${CSS}</style><ha-card class="${K.cls}">
        <div class="head"><div class="title" id="pptitle"></div><div class="badge" id="ppbadge"></div></div>
        ${this._barrel() ? SVG_BARREL(this._name(), !c.entity_level && !!c.entity_distance) : K.svg(this._name())}
        <div class="alert" id="ppalert"></div>
        <div class="ctl" id="ppctl"><button data-a="power"><ha-icon icon="mdi:power"></ha-icon><span></span></button></div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${esc(k)}"><div class="l"><ha-icon icon="${esc(ic)}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity || this._c.entity_power || this._lvlId()));
      root.querySelector('[data-a="power"]').addEventListener('click', () => {
        const id = this._c.entity; if (!id || !this._hass) return;
        this._hass.callService('homeassistant', 'toggle', { entity_id: id });
      });
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const cc = this._c, k = el.dataset.k;
        this._more({ flow: cc.entity_flow, pressure: cc.entity_pressure, power: cc.entity_power, temp: cc.entity_temp, level: this._lvlId() || cc.entity_float,
          runtime: cc.entity_runtime, starts: cc.entity_starts, energy: cc.entity_energy, cost: cc.entity_cost || cc.entity_energy,
          volume: cc.entity_tank_volume || this._lvlId(), mains: cc.entity_mains }[k]);
      }));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    _compute() {
      const c = this._c, s = this._st(c.entity);
      const pw = this._watts(c.entity_power), flow = this._lpm(c.entity_flow), pres = this._bar(c.entity_pressure);
      // température dans l'unité d'affichage (°C / °F)
      const tc = window.applianceTemp(this._hass, c), temp = tc.conv(this._num(c.entity_temp), this._st(c.entity_temp)), level = this._level();
      const tMax = c.temp_max ?? tc.c(KINDS[this.kind].d.temp_max);
      const txt = s ? String(s.state).toLowerCase() : '';
      const fault = this._st(c.entity_fault);
      const v = { pw, flow, pres, temp, tUnit: tc.unit, level, alerts: [] };
      if ((fault && fault.state === 'on') || /error|erreur|fault|défaut|defaut|alarm|trip/.test(txt)) return { ...v, st: 'fault' };
      let on, passive = false;
      if (s && !/^(unavailable|unknown)$/.test(txt)) on = !/^(off|false|0|arr[eê]t|éteint|eteint|idle|stopped)$/.test(txt);
      else if (!isNaN(pw)) on = pw > Number(c.run_threshold);
      else if (!isNaN(flow)) on = flow > Number(c.no_flow_threshold);
      else if (this._barrel() && !c.entity && !c.entity_power && !c.entity_flow) { on = false; passive = true; } // récupérateur sans pompe : seul le niveau compte
      else return { ...v, st: c.entity || c.entity_power ? 'unavailable' : 'off' };
      // alertes : marche à sec (pas de débit), surpression, moteur trop chaud, niveau bas
      if (on && !isNaN(flow) && flow < Number(c.no_flow_threshold)) v.alerts.push('no_flow');
      if (!isNaN(pres) && pres > Number(c.pressure_max)) v.alerts.push('overpressure');
      if (!isNaN(temp) && temp > Number(tMax)) v.alerts.push('overheat');
      if (KINDS[this.kind].sump) {
        // relevage : c'est le niveau HAUT qui est dangereux (débordement), signalé par le capteur ou le flotteur d'alarme
        const fl = this._st(c.entity_float);
        if ((!isNaN(level) && level > Number(c.level_max)) || (fl && fl.state === 'on')) v.alerts.push('high_level');
        if (!on && v.alerts.includes('high_level')) return { ...v, st: 'alarm' };
      } else {
        // citerne : flotteur « niveau bas » (on = citerne presque vide) ; pompe qui tourne à vide = marche à sec
        const lf = KINDS[this.kind].tank ? this._st(c.entity_low_float) : null, empty = !!lf && lf.state === 'on';
        if (empty || (!isNaN(level) && level < Number(c.level_min))) v.alerts.push('low_level');
        if (KINDS[this.kind].tank && on && (empty || (!isNaN(level) && level <= 2))) v.alerts.push('dry_run');
      }
      if (passive) return { ...v, passive, st: isNaN(level) && !this._st(c.entity_low_float) ? 'unavailable' : 'off' };
      return { ...v, st: !on ? 'off' : v.alerts.length ? 'warning' : 'running' };
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card, K = KINDS[this.kind];
      const { st, pw, flow, pres, temp, tUnit, level, alerts, passive } = this._compute(), barrel = this._barrel();
      const flowRaw = this._num(c.entity_flow), presRaw = this._num(c.entity_pressure); // valeurs affichées, dans l'unité du capteur
      const clamp = (x) => Math.max(0, Math.min(1, x));
      const on = st === 'running' || st === 'warning';
      // vitesse d'animation : débit sinon puissance, au moins 0,25 pour que ça reste lisible
      let spd = !isNaN(flow) ? flow / Number(c.max_flow) : !isNaN(pw) ? pw / Number(c.max_power) : 0.7;
      spd = on ? Math.max(0.25, clamp(spd)) : 0.25;
      // citerne : la gouttière coule s'il pleut (entity_tank_rain) ; sans capteur de pluie disponible, si le niveau vient de monter (moins de 2 minutes)
      let rain = false;
      if (K.tank) {
        // une distance à ultrasons oscille d'une mesure à l'autre : il faut une vraie hausse (1,5 %) pour faire couler la gouttière
        const gap = c.entity_level ? 0 : 1.5;
        if (!isNaN(level) && (this._pl == null || Math.abs(level - this._pl) >= gap)) { if (this._pl != null && level > this._pl + 0.05) this._rise = Date.now(); this._pl = level; }
        const rs = this._st(c.entity_tank_rain), rt = rs ? String(rs.state).toLowerCase() : '', noRs = /^(|unavailable|unknown)$/.test(rt);
        rain = /^(on|true|rainy|pouring|lightning-rainy|snowy-rainy|hail)$/.test(rt) || (rt !== '' && isFinite(Number(rt)) && Number(rt) > 0)
          || (noRs && !!this._rise && Date.now() - this._rise < 120000);
        clearTimeout(this._rainT);
        if (this._rise && noRs && Date.now() - this._rise < 120000) this._rainT = setTimeout(() => this.isConnected && this._render(), 121000 - (Date.now() - this._rise));
      }
      card.className = `${K.cls} ${st}${barrel ? ' bar' : ''}${passive && alerts.includes('low_level') ? ' low' : ''}${alerts.includes('high_level') ? ' hi' : ''}${rain ? ' rain' : ''} ${c.animations === false ? 'noanim' : ''}`;
      card.style.setProperty('--spd', spd.toFixed(3));
      // sans capteur de niveau, la fosse se vide pendant que la pompe tourne
      const lvl0 = K.sump ? (alerts.includes('high_level') ? 0.9 : on ? 0.3 : 0.55) : 0.6;
      card.style.setProperty('--lvl', (isNaN(level) ? lvl0 : clamp(level / 100)).toFixed(3));
      const mx = r.getElementById('spmax');
      if (mx) {
        // repère « max » : surface de l'eau au niveau level_max (même formule que .pitw)
        const y = 58 + (1 - clamp(Number(c.level_max) / 100)) * 104;
        mx.setAttribute('d', `M70 ${y.toFixed(1)} H170`);
        r.getElementById('spmaxt').setAttribute('y', (y - 2).toFixed(1));
        mx.style.display = r.getElementById('spmaxt').style.display = c.entity_level ? '' : 'none';
      }
      const mn = r.getElementById('rtmin');
      if (mn) {
        // repère « min » : même formule que .tankw (surface pleine à y = 100, vide à y = 168)
        // récupérateur hors sol : surface de y = 24 à y = 190
        const y = (barrel ? 24 : 100) + (1 - clamp(Number(c.level_min) / 100)) * (barrel ? 166 : 68);
        mn.setAttribute('d', `M${barrel ? 87 : 41} ${y.toFixed(1)} H173`);
        r.getElementById('rtmint').setAttribute('y', (y - 2).toFixed(1));
        mn.style.display = r.getElementById('rtmint').style.display = this._lvlId() && Number(c.level_min) > 0 ? '' : 'none';
        r.getElementById('rtpct').textContent = isNaN(level) ? '' : `${this._fmt(level, 0)} %`;
      }
      card.style.setProperty('--pr', (isNaN(pres) ? (on ? 0.5 : 0) : clamp(pres / Number(c.max_pressure))).toFixed(3));
      if (c.fluid_color) card.style.setProperty('--fluid', String(c.fluid_color)); else card.style.removeProperty('--fluid');

      r.getElementById('pptitle').textContent = this._name();
      const badge = r.getElementById('ppbadge'); badge.textContent = passive && st === 'off' ? (isNaN(level) ? this._t(alerts.length ? 'low_level' : 'off') : `${this._fmt(level, 0)} %`) : this._t(st); badge.style.display = c.show_status === false ? 'none' : '';
      const al = r.getElementById('ppalert'); al.textContent = alerts.map((a) => this._t(a)).join(' · '); al.classList.toggle('on', alerts.length > 0);
      const plate = r.getElementById('ipplate');
      if (plate) plate.textContent = isNaN(pw) ? (on ? 'RUN' : 'STOP') : pw >= 1000 ? `${this._fmt(pw / 1000, 1)} kW` : `${this._fmt(pw, 0)} W`;

      const d = (c.entity || '').split('.')[0];
      const ctl = r.getElementById('ppctl');
      ctl.classList.toggle('hide', c.show_controls === false || !['switch', 'input_boolean', 'fan'].includes(d));
      ctl.querySelector('span').textContent = this._t(on ? 'turn_off' : 'turn_on');

      const energy = this._num(c.entity_energy), run = this._num(c.entity_runtime), starts = this._num(c.entity_starts);
      let cost = this._num(c.entity_cost), costU = this._unit(c.entity_cost, window.applianceCurrency(c, this._hass));
      if (isNaN(cost) && c.price_per_kwh && !isNaN(energy) && Number.isFinite(window.appliancePrice(this._hass, c.price_per_kwh, this, c.entity_energy))) { cost = energy * window.appliancePrice(this._hass, c.price_per_kwh, this, c.entity_energy); costU = window.applianceCurrency(c, this._hass); }
      // citerne : volume restant (capteur, sinon niveau × tank_capacity en litres) et appoint d'eau de ville
      const volRaw = this._num(c.entity_tank_volume), cap = Number(c.tank_capacity);
      const vol = !isNaN(volRaw) ? volRaw : !isNaN(level) && cap > 0 ? level / 100 * cap : NaN;
      const ms = this._st(c.entity_mains), mainsOn = !!ms && /^(on|open|opening|true|1)$/.test(String(ms.state).toLowerCase());
      const V = {
        flow: [c.entity_flow, this._fmt(flowRaw, 1), this._unit(c.entity_flow, 'L/min')],
        pressure: [c.entity_pressure, this._fmt(presRaw, 1), this._unit(c.entity_pressure, 'bar')],
        power: [c.entity_power, isNaN(pw) ? '--' : (pw >= 1000 ? this._fmt(pw / 1000, 2) : this._fmt(pw, 0)), isNaN(pw) ? '' : (pw >= 1000 ? 'kW' : 'W')],
        temp: [c.entity_temp, this._fmt(temp, 0), tUnit],
        level: [this._lvlId(), this._fmt(level, 0), c.entity_level ? this._unit(c.entity_level, '%') : '%'],
        runtime: [c.entity_runtime, this._fmt(run, 1), this._unit(c.entity_runtime, 'h')],
        starts: [c.entity_starts, this._fmt(starts, 0), ''],
        energy: [c.entity_energy, this._fmt(energy, 2), this._unit(c.entity_energy, 'kWh')],
        cost: [c.entity_cost || (c.price_per_kwh && c.entity_energy), this._fmt(cost, 2), costU],
        volume: [K.tank && (c.entity_tank_volume || (cap > 0 && this._lvlId())), this._fmt(vol, vol < 100 ? 1 : 0), c.entity_tank_volume ? this._unit(c.entity_tank_volume, 'L') : 'L'],
        mains: [c.entity_mains, ms ? this._t(mainsOn ? 'mains_on' : 'mains_off') : '--', ''],
      };
      const bad = { flow: alerts.includes('no_flow'), pressure: alerts.includes('overpressure'), temp: alerts.includes('overheat'), level: alerts.includes('low_level') || alerts.includes('high_level') };
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`); const [show, val, unit] = V[k];
        el.classList.toggle('hide', !show || c[opt] === false);
        el.classList.toggle('bad', !!bad[k]);
        el.querySelector('.lbl').textContent = this._l(K.sump && k === 'level' && !(this._c.labels || {}).level ? 'pit' : k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
    }
  }

  /* ---- éditeur visuel ---- */
  class AppliancePumpCardEditor extends HTMLElement {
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
      const D = KINDS[this.kind].d;
      const ent = (name, domain) => ({ name, selector: { entity: domain ? { domain } : {} } });
      const num = (name, min, max, step, unit) => ({ name, default: D[name], selector: { number: { min, max, step, mode: 'box', ...(unit ? { unit_of_measurement: unit } : {}) } } });
      const bool = (name) => ({ name, selector: { boolean: {} }, default: true });
      const tc = window.applianceTemp(this._hass, this._c), tr = { ...T.en, ...T[window.applianceLang(T, null, this._hass)] };
      this._form.hass = this._hass;
      this._form.data = this._c;
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        ...(KINDS[this.kind].tank ? [{ name: 'model', default: 'underground', selector: { select: { mode: 'dropdown', options: [{ value: 'underground', label: tr.model_underground }, { value: 'barrel', label: tr.rain_barrel }] } } }] : []),
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ent('entity'), ent('entity_power', 'sensor'), ent('entity_flow', 'sensor'), ent('entity_pressure', 'sensor'),
        ent('entity_temp', ['sensor', 'climate', 'water_heater']), ent('entity_level', 'sensor'), ent('entity_fault', 'binary_sensor'), ent('entity_runtime', 'sensor'),
        ...(KINDS[this.kind].sump ? [ent('entity_float', 'binary_sensor'), ent('entity_starts', 'sensor')] : []),
        ...(KINDS[this.kind].tank && !this._c.entity_level ? [ent('entity_distance', 'sensor'), ...['distance_empty', 'distance_full'].map((name) => ({ name, selector: { number: { min: 0, max: 10000, step: 'any', mode: 'box' } } }))] : []),
        ...(KINDS[this.kind].tank ? [ent('entity_low_float', 'binary_sensor'), ent('entity_tank_volume', 'sensor'), ent('entity_tank_rain', ['binary_sensor', 'sensor', 'weather']),
          ent('entity_mains', ['binary_sensor', 'switch', 'input_boolean', 'valve']), ent('entity_starts', 'sensor'),
          { name: 'tank_capacity', selector: { number: { min: 0, max: 1000000, step: 10, mode: 'box', unit_of_measurement: 'L' } } }] : []),
        ent('entity_energy', 'sensor'), ent('entity_cost', 'sensor'),
        { name: 'price_per_kwh', selector: { text: {} } },
        { name: 'fluid_color', selector: { text: {} } },
        { type: 'grid', name: '', schema: [
          num('max_flow', 1, 10000, 1, 'L/min'), num('max_power', 10, 100000, 10, 'W'), num('run_threshold', 0, 5000, 1, 'W'),
          num('max_pressure', 1, 100, 0.5, 'bar'), num('pressure_max', 0, 100, 0.1, 'bar'), { name: 'temp_max', default: tc.c(D.temp_max), selector: { number: { ...tc.range(20, 150), step: 1, mode: 'box', unit_of_measurement: tc.unit } } }, KINDS[this.kind].sump ? num('level_max', 0, 100, 1, '%') : num('level_min', 0, 100, 1, '%'),
        ] },
        window.applianceTempField,
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [
          bool('show_status'), bool('show_controls'), bool('show_flow'), bool('show_pressure'), bool('show_power'), bool('show_temp'),
          bool('show_level'), bool('show_runtime'), bool('show_starts'), bool('show_energy'), bool('show_cost'), ...(KINDS[this.kind].tank ? [bool('show_tank_volume'), bool('show_mains')] : []), bool('animations'),
        ] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => window.applianceEditorLabel(s.name === 'model' ? 'door_model' : s.name, this._hass);
    }
  }

  const DESC = {
    water_pump: 'Pompe à eau sobre (arrosage, puits, piscine) : roue à aubes, eau qui circule, vagues, niveau de cuve, débit et pression.',
    industrial_pump: 'Pompe industrielle robuste : finition métal, voyants, manomètre, pulsations et vibrations selon le débit.',
    sump_pump: 'Pompe de relevage : fosse en coupe, niveau et flotteur, pompe immergée, refoulement, alarme de niveau haut.',
    rainwater_tank: "Citerne d'eau de pluie et hydrophore : citerne enterrée en coupe, gouttière, niveau, volume, groupe surpresseur, pression et robinet. Ou récupérateur hors sol, avec capteur à ultrasons.",
  };
  window.customCards = window.customCards || [];
  for (const kind of Object.keys(KINDS)) {
    const tag = `appliance-${kind.replace('_', '-')}-card`;
    const K = KINDS[kind];
    (window.__acDefine||customElements.define.bind(customElements))(tag, class extends AppliancePumpCard {
      get kind() { return kind; }
      static getConfigElement() { return document.createElement(tag + '-editor'); }
      static getStubConfig(hass) {
        const ids = Object.keys((hass && hass.states) || {});
        const f = (re, dom) => ids.find((i) => (!dom || i.startsWith(dom + '.')) && re.test(i)) || '';
        const src = K.re.source;
        return {
          entity: f(K.re, 'switch') || f(K.re, 'binary_sensor'),
          entity_power: f(new RegExp(`(${src}).*(power|puissance)`, 'i'), 'sensor'),
          entity_flow: f(new RegExp(`(${src}).*(flow|debit|débit)`, 'i'), 'sensor'),
        };
      }
    });
    (window.__acDefine||customElements.define.bind(customElements))(tag + '-editor', class extends AppliancePumpCardEditor { get kind() { return kind; } });
    window.customCards.push({ type: tag, name: `Appliance – ${T.en[kind]} / ${T.fr[kind]}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l][kind]])), description: DESC[kind], preview: true,
      documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards' });
  }
})();
