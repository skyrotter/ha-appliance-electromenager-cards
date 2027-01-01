/* ================================================================== */
/* appliance-battery-card.js                                        */
/* ================================================================== */
(() => {
"use strict";
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); // texte → HTML sûr
const define = (tag, cls) => { if (!(window.__acHasReal||customElements.get.bind(customElements))(tag)) (window.__acDefine||customElements.define.bind(customElements))(tag, cls); };
window.customCards = window.customCards || [];
/* appliance-battery-card — batterie de stockage solaire animée (niveau liquide, flux charge/décharge)
 * type: custom:appliance-battery-card
 */
const I18N_BAT = {"en":{"se_scope_layout":"Check module counts (1–3 per tower, up to 5 total)","unknown":"Unknown","offline":"Offline","se_off":"Off","se_standby":"Standby","se_init":"Initializing","se_fault":"Error","se_preserve_charge":"Preserving charge","se_power_saving":"Power saving","se_scope_unit":"Individual battery","se_scope_stack":"Battery stack","se_scope_required":"Select the matching measurement scope","name":"Solar battery","calibration":"Next calibration","soc":"Charge","power":"Power","energy":"Energy","temp":"Temperature","charging":"Charging","discharging":"Discharging","idle":"Idle","full":"Full in","empty":"Empty in","low":"Low battery","backup":"Backup","soc_min":"Min charge","soc_max":"Max charge","mode":"Mode","pv":"Solar"},"cs":{"se_scope_layout":"Zkontrolujte moduly (1–3 na věž, celkem max. 5)","unknown":"Neznámé","offline":"Offline","se_off":"Vypnuto","se_standby":"Pohotovost","se_init":"Inicializace","se_fault":"Chyba","se_preserve_charge":"Udržování nabití","se_power_saving":"Úspora energie","se_scope_unit":"Samostatná baterie","se_scope_stack":"Sestava baterií","se_scope_required":"Vyberte odpovídající rozsah měření","name":"Solární baterie","calibration":"Další kalibrace","soc":"Nabití","power":"Výkon","energy":"Energie","temp":"Teplota","charging":"Nabíjí se","discharging":"Vybíjí se","idle":"Nečinná","full":"Plná za","empty":"Prázdná za","low":"Slabá baterie","backup":"Záloha","soc_min":"Min. nabití","soc_max":"Max. nabití","mode":"Režim","pv":"Solár"},"da":{"se_scope_layout":"Kontrollér moduler (1–3 pr. tårn, maks. 5 i alt)","unknown":"Ukendt","offline":"Offline","se_off":"Slukket","se_standby":"Standby","se_init":"Initialiserer","se_fault":"Fejl","se_preserve_charge":"Bevarer opladning","se_power_saving":"Strømbesparelse","se_scope_unit":"Individuelt batteri","se_scope_stack":"Batteristak","se_scope_required":"Vælg det korrekte måleområde","name":"Solcellebatteri","calibration":"Næste kalibrering","soc":"Opladning","power":"Effekt","energy":"Energi","temp":"Temperatur","charging":"Oplader","discharging":"Aflader","idle":"Inaktiv","full":"Fuld om","empty":"Tom om","low":"Lavt batteri","backup":"Nødstrøm","soc_min":"Min. opladning","soc_max":"Maks. opladning","mode":"Tilstand","pv":"Sol"},"de":{"se_scope_layout":"Modulanzahl prüfen (1–3 je Turm, insgesamt max. 5)","unknown":"Unbekannt","offline":"Offline","se_off":"Aus","se_standby":"Standby","se_init":"Initialisierung","se_fault":"Fehler","se_preserve_charge":"Ladungserhalt","se_power_saving":"Energiesparen","se_scope_unit":"Einzelbatterie","se_scope_stack":"Batteriestapel","se_scope_required":"Passenden Messbereich auswählen","name":"Solarbatterie","calibration":"Nächste Kalibrierung","soc":"Ladestand","power":"Leistung","energy":"Energie","temp":"Temperatur","charging":"Lädt","discharging":"Entlädt","idle":"Ruhe","full":"Voll in","empty":"Leer in","low":"Batterie schwach","backup":"Notstrom","soc_min":"Min. Ladung","soc_max":"Max. Ladung","mode":"Modus","pv":"Solar"},"es":{"se_scope_layout":"Revise el número de módulos (1–3 por torre, hasta 5 en total)","unknown":"Desconocido","offline":"Desconectada","se_off":"Apagado","se_standby":"En espera","se_init":"Inicializando","se_fault":"Error","se_preserve_charge":"Conservando la carga","se_power_saving":"Ahorro de energía","se_scope_unit":"Batería individual","se_scope_stack":"Pila de baterías","se_scope_required":"Seleccione el ámbito de medición correcto","name":"Batería solar","calibration":"Próxima calibración","soc":"Carga","power":"Potencia","energy":"Energía","temp":"Temperatura","charging":"Cargando","discharging":"Descargando","idle":"Inactiva","full":"Llena en","empty":"Vacía en","low":"Batería baja","backup":"Respaldo","soc_min":"Carga mín.","soc_max":"Carga máx.","mode":"Modo","pv":"Solar"},"fr":{"se_scope_layout":"Vérifiez le nombre de modules (1–3 par tour, 5 max. au total)","unknown":"Inconnu","offline":"Hors ligne","se_off":"Éteint","se_standby":"Veille","se_init":"Initialisation","se_fault":"Erreur","se_preserve_charge":"Maintien de la charge","se_power_saving":"Économie d’énergie","se_scope_unit":"Batterie individuelle","se_scope_stack":"Pile de batteries","se_scope_required":"Sélectionnez le périmètre de mesure correspondant","name":"Batterie solaire","calibration":"Prochaine calibration","soc":"Charge","power":"Puissance","energy":"Énergie","temp":"Température","charging":"En charge","discharging":"En décharge","idle":"Repos","full":"Plein dans","empty":"Vide dans","low":"Batterie faible","backup":"Secours","soc_min":"Charge min","soc_max":"Charge max","mode":"Mode","pv":"Solaire"},"hu":{"se_scope_layout":"Ellenőrizze a modulokat (1–3 tornyonként, összesen max. 5)","unknown":"Ismeretlen","offline":"Offline","se_off":"Ki","se_standby":"Készenlét","se_init":"Inicializálás","se_fault":"Hiba","se_preserve_charge":"Töltés megőrzése","se_power_saving":"Energiatakarékosság","se_scope_unit":"Egyedi akkumulátor","se_scope_stack":"Akkumulátorköteg","se_scope_required":"Válassza a megfelelő mérési hatókört","name":"Napelem akkumulátor","calibration":"Következő kalibrálás","soc":"Töltöttség","power":"Teljesítmény","energy":"Energia","temp":"Hőmérséklet","charging":"Töltés","discharging":"Kisütés","idle":"Tétlen","full":"Tele","empty":"Üres","low":"Alacsony akkuszint","backup":"Tartalék","soc_min":"Min. töltöttség","soc_max":"Max. töltöttség","mode":"Mód","pv":"Napelem"},"it":{"se_scope_layout":"Verificare i moduli (1–3 per torre, max 5 in totale)","unknown":"Sconosciuto","offline":"Offline","se_off":"Spento","se_standby":"Stand-by","se_init":"Inizializzazione","se_fault":"Errore","se_preserve_charge":"Mantenimento carica","se_power_saving":"Risparmio energetico","se_scope_unit":"Batteria singola","se_scope_stack":"Pila di batterie","se_scope_required":"Seleziona l’ambito di misura corretto","name":"Batteria domestica","calibration":"Prossima calibrazione","soc":"Carica","power":"Potenza","energy":"Energia","temp":"Temperatura","charging":"In carica","discharging":"In scarica","idle":"Inattiva","full":"Carica completa tra","empty":"Scarica completa tra","low":"Batteria scarica","backup":"Backup","soc_min":"Carica min","soc_max":"Carica max","mode":"Modalità","pv":"Solare"},"nb":{"se_scope_layout":"Kontroller moduler (1–3 per tårn, maks. 5 totalt)","unknown":"Ukjent","offline":"Offline","se_off":"Av","se_standby":"Hvilemodus","se_init":"Initialiserer","se_fault":"Feil","se_preserve_charge":"Bevarer lading","se_power_saving":"Strømsparing","se_scope_unit":"Individuelt batteri","se_scope_stack":"Batteristakk","se_scope_required":"Velg riktig måleomfang","name":"Solbatteri","calibration":"Neste kalibrering","soc":"Ladning","power":"Effekt","energy":"Energi","temp":"Temperatur","charging":"Lader","discharging":"Utlader","idle":"Inaktiv","full":"Full om","empty":"Tom om","low":"Lavt batteri","backup":"Reservekraft","soc_min":"Min. ladning","soc_max":"Maks. ladning","mode":"Modus","pv":"Sol"},"nl":{"se_scope_layout":"Controleer modules (1–3 per toren, maximaal 5 totaal)","unknown":"Onbekend","offline":"Offline","se_off":"Uit","se_standby":"Stand-by","se_init":"Initialiseren","se_fault":"Fout","se_preserve_charge":"Lading behouden","se_power_saving":"Energiebesparing","se_scope_unit":"Afzonderlijke batterij","se_scope_stack":"Batterijstapel","se_scope_required":"Kies het juiste meetbereik","name":"Thuisbatterij","calibration":"Volgende kalibratie","soc":"Lading","power":"Vermogen","energy":"Energie","temp":"Temperatuur","charging":"Laden","discharging":"Ontladen","idle":"Inactief","full":"Vol over","empty":"Leeg over","low":"Batterij bijna leeg","backup":"Back-up","soc_min":"Min. lading","soc_max":"Max. lading","mode":"Modus","pv":"Zon"},"pl":{"se_scope_layout":"Sprawdź moduły (1–3 na wieżę, maks. 5 łącznie)","unknown":"Nieznany","offline":"Offline","se_off":"Wył.","se_standby":"Czuwanie","se_init":"Inicjowanie","se_fault":"Błąd","se_preserve_charge":"Zachowanie naładowania","se_power_saving":"Oszczędzanie energii","se_scope_unit":"Pojedyncza bateria","se_scope_stack":"Stos baterii","se_scope_required":"Wybierz odpowiedni zakres pomiaru","name":"Bateria słoneczna","calibration":"Następna kalibracja","soc":"Ładowanie","power":"Moc","energy":"Energia","temp":"Temperatura","charging":"Ładowanie","discharging":"Rozładowywanie","idle":"Bezczynny","full":"Pełna za","empty":"Pusta za","low":"Niski poziom baterii","backup":"Zasilanie awaryjne","soc_min":"Min. naładowanie","soc_max":"Maks. naładowanie","mode":"Tryb","pv":"Słońce"},"pt-BR":{"se_scope_layout":"Verifique os módulos (1–3 por torre, até 5 no total)","unknown":"Desconhecido","offline":"Offline","se_off":"Desligado","se_standby":"Em espera","se_init":"Inicializando","se_fault":"Erro","se_preserve_charge":"Preservando a carga","se_power_saving":"Economia de energia","se_scope_unit":"Bateria individual","se_scope_stack":"Pilha de baterias","se_scope_required":"Selecione o escopo de medição correspondente","name":"Bateria solar","calibration":"Próxima calibração","soc":"Carga","power":"Potência","energy":"Energia","temp":"Temperatura","charging":"Carregando","discharging":"Descarregando","idle":"Inativo","full":"Cheia em","empty":"Vazia em","low":"Bateria fraca","backup":"Backup","soc_min":"Carga mín.","soc_max":"Carga máx.","mode":"Modo","pv":"Solar"},"pt-PT":{"se_scope_layout":"Verifique os módulos (1–3 por torre, até 5 no total)","unknown":"Desconhecido","offline":"Offline","se_off":"Desligado","se_standby":"Em espera","se_init":"Inicialização","se_fault":"Erro","se_preserve_charge":"Preservação da carga","se_power_saving":"Poupança de energia","se_scope_unit":"Bateria individual","se_scope_stack":"Pilha de baterias","se_scope_required":"Selecione o âmbito de medição correspondente","name":"Bateria solar","calibration":"Próxima calibração","soc":"Carga","power":"Potência","energy":"Energia","temp":"Temperatura","charging":"A carregar","discharging":"A descarregar","idle":"Inativo","full":"Cheia em","empty":"Vazia em","low":"Bateria fraca","backup":"Backup","soc_min":"Carga mín.","soc_max":"Carga máx.","mode":"Modo","pv":"Solar"},"ro":{"se_scope_layout":"Verificați modulele (1–3 pe turn, max. 5 în total)","unknown":"Necunoscut","offline":"Deconectată","se_off":"Oprit","se_standby":"Standby","se_init":"Inițializare","se_fault":"Eroare","se_preserve_charge":"Păstrarea încărcării","se_power_saving":"Economisire energie","se_scope_unit":"Baterie individuală","se_scope_stack":"Stivă de baterii","se_scope_required":"Selectați domeniul de măsurare potrivit","name":"Baterie solară","calibration":"Următoarea calibrare","soc":"Încărcare","power":"Putere","energy":"Energie","temp":"Temperatură","charging":"Se încarcă","discharging":"Se descarcă","idle":"Repaus","full":"Plină în","empty":"Goală în","low":"Baterie slabă","backup":"Rezervă","soc_min":"Încărcare min.","soc_max":"Încărcare max.","mode":"Mod","pv":"Solar"},"ru":{"se_scope_layout":"Проверьте модули (1–3 на башню, всего до 5)","unknown":"Неизвестно","offline":"Не в сети","se_off":"Выкл.","se_standby":"Ожидание","se_init":"Инициализация","se_fault":"Ошибка","se_preserve_charge":"Сохранение заряда","se_power_saving":"Энергосбережение","se_scope_unit":"Отдельная батарея","se_scope_stack":"Стек батарей","se_scope_required":"Выберите соответствующую область измерения","name":"Солнечная батарея","calibration":"Следующая калибровка","soc":"Заряд","power":"Мощность","energy":"Энергия","temp":"Температура","charging":"Зарядка","discharging":"Разрядка","idle":"Простой","full":"Полный заряд через","empty":"Разрядка через","low":"Низкий заряд","backup":"Резервный выход","soc_min":"Мин. заряд","soc_max":"Макс. заряд","mode":"Режим","pv":"Солнце"},"sr":{"se_scope_layout":"Проверите модуле (1–3 по торњу, укупно до 5)","unknown":"Непознато","offline":"Ван мреже","se_off":"Искључено","se_standby":"Приправност","se_init":"Иницијализација","se_fault":"Грешка","se_preserve_charge":"Очување напуњености","se_power_saving":"Уштеда енергије","se_scope_unit":"Појединачна батерија","se_scope_stack":"Скуп батерија","se_scope_required":"Изаберите одговарајући опсег мерења","name":"Соларна батерија","calibration":"Следећа калибрација","soc":"Напуњеност","power":"Снага","energy":"Енергија","temp":"Температура","charging":"Пуњење","discharging":"Пражњење","idle":"Мировање","full":"Пуна за","empty":"Празна за","low":"Слаба батерија","backup":"Резервно напајање","soc_min":"Мин. напуњеност","soc_max":"Макс. напуњеност","mode":"Режим","pv":"Солар"},"sr-Latn":{"se_scope_layout":"Proverite module (1–3 po tornju, ukupno do 5)","unknown":"Nepoznato","offline":"Van mreže","se_off":"Isključeno","se_standby":"Pripravnost","se_init":"Inicijalizacija","se_fault":"Greška","se_preserve_charge":"Očuvanje napunjenosti","se_power_saving":"Ušteda energije","se_scope_unit":"Pojedinačna baterija","se_scope_stack":"Skup baterija","se_scope_required":"Izaberite odgovarajući opseg merenja","name":"Solarna baterija","calibration":"Sledeća kalibracija","soc":"Napunjenost","power":"Snaga","energy":"Energija","temp":"Temperatura","charging":"Punjenje","discharging":"Pražnjenje","idle":"Mirovanje","full":"Puna za","empty":"Prazna za","low":"Slaba baterija","backup":"Rezervno napajanje","soc_min":"Min. napunjenost","soc_max":"Maks. napunjenost","mode":"Režim","pv":"Solar"},"sv":{"se_scope_layout":"Kontrollera moduler (1–3 per torn, högst 5 totalt)","unknown":"Okänd","offline":"Offline","se_off":"Av","se_standby":"Viloläge","se_init":"Initierar","se_fault":"Fel","se_preserve_charge":"Bevarar laddning","se_power_saving":"Energisparläge","se_scope_unit":"Enskilt batteri","se_scope_stack":"Batteristapel","se_scope_required":"Välj rätt mätomfattning","name":"Solbatteri","calibration":"Nästa kalibrering","soc":"Laddning","power":"Effekt","energy":"Energi","temp":"Temperatur","charging":"Laddar","discharging":"Laddar ur","idle":"Inaktiv","full":"Full om","empty":"Tom om","low":"Lågt batteri","backup":"Reserv","soc_min":"Min. laddning","soc_max":"Max. laddning","mode":"Läge","pv":"Sol"},"tr":{"se_scope_layout":"Modülleri kontrol edin (kule başına 1–3, toplam en fazla 5)","unknown":"Bilinmiyor","offline":"Çevrimdışı","se_off":"Kapalı","se_standby":"Beklemede","se_init":"Başlatılıyor","se_fault":"Hata","se_preserve_charge":"Şarjı koruyor","se_power_saving":"Güç tasarrufu","se_scope_unit":"Tek batarya","se_scope_stack":"Batarya grubu","se_scope_required":"Uygun ölçüm kapsamını seçin","name":"Güneş bataryası","calibration":"Sonraki kalibrasyon","soc":"Şarj","power":"Güç","energy":"Enerji","temp":"Sıcaklık","charging":"Şarj oluyor","discharging":"Deşarj oluyor","idle":"Boşta","full":"Dolu olmasına","empty":"Boş olmasına","low":"Düşük batarya","backup":"Yedek","soc_min":"Min. şarj","soc_max":"Maks. şarj","mode":"Mod","pv":"Güneş"},"uk":{"se_scope_layout":"Перевірте модулі (1–3 на башту, усього до 5)","unknown":"Невідомо","offline":"Не в мережі","se_off":"Вимк.","se_standby":"Режим очікування","se_init":"Ініціалізація","se_fault":"Помилка","se_preserve_charge":"Збереження заряду","se_power_saving":"Енергозбереження","se_scope_unit":"Окрема батарея","se_scope_stack":"Стек батарей","se_scope_required":"Виберіть відповідну область вимірювання","name":"Сонячний акумулятор","calibration":"Наступне калібрування","soc":"Заряд","power":"Потужність","energy":"Енергія","temp":"Температура","charging":"Заряджається","discharging":"Розряджається","idle":"Очікування","full":"Повний через","empty":"Порожній через","low":"Низький заряд","backup":"Резерв","soc_min":"Мін. заряд","soc_max":"Макс. заряд","mode":"Режим","pv":"Сонце"}};
// Home Assistant language, used when `language` option is not explicitly set
const lang = (h, cfg) => window.applianceLang(I18N_BAT, cfg, h);
/* Photo détourée : Marstek Venus E 3.0 (360 × 506 px). bar / led : emplacement du bandeau lumineux « BATTERY » de la photo,
   que l'on recouvre pour le faire suivre l'état de charge ; cx : milieu de la face avant noire. Panneau latéral (prise de secours) à droite, comme sur l'appareil. */
const MARSTEK = { img: window.__acImg("battery",0), w: 360, h: 506, bar: { x1: 100, x2: 196, y: 59 }, led: { x: 147, y: 55 }, cx: 150 };
/* Photo détourée : Zendure SolarFlow 2400 AC+ (370 × 314 px). L'icône batterie de l'écran (pastille noire) est recouverte puis redessinée :
   ses 4 segments suivent l'état de charge. cx : milieu de la face avant. */
const ZENDURE = { img: window.__acImg("battery",1), w: 370, h: 314, cx: 200, bat: { x: 188, y: 47, w: 24, h: 11 },
  soc: { y: 250, fs: 56 }, state: { y: 267, fs: 15 }, ic: { x: 200, y: 132, k: .8 } };
/* Photo détourée : Zendure SolarFlow 800 Plus (313 × 193 px). Même principe que le 2400 AC+ : l'icône batterie du petit écran (pastille noire,
   entre l'icône de puissance et celle du Wi-Fi) est recouverte puis redessinée à 4 segments ; le % et l'état sont écrits sur la face avant. */
const ZENDURE_SF = { img: window.__acImg("battery",2), w: 313, h: 193, cx: 157, bat: { x: 147, y: 17.8, w: 19.5, h: 8.9 },
  soc: { y: 122, fs: 40 }, state: { y: 140, fs: 11 }, ic: { x: 85, y: 90, k: .42 } };
// Exact SolarEdge physical battery families. 400V was marketed as Energy Bank and then Home Battery.
const SE_BATTERY=Object.freeze({
  solaredge_home_battery_400v:{name:'SolarEdge Home Battery 400V / Energy Bank',scope:'unit',width:790,height:1179},
  solaredge_home_battery_48v:{name:'SolarEdge Home Battery 48V',scope:'stack',width:540,height:500},
});
const MODELS = ['default', 'marstek_venus_e3', 'zendure_ac2400', 'zendure_sf800_plus', 'izypower_titan', ...Object.keys(SE_BATTERY)];
/* IZYPOWER Titan (#1031) : intégration communautaire « izypower titan », entités nommées « TITAN - … » (boîtier) et « LINK - … » (modules
   d'extension). Sans entité choisie dans l'éditeur, on les retrouve par leur nom (entity_id ou nom affiché). */
const IZY = { soc: /titan.*pile average/, discharge: /titan.*discharging power/, temp: /titan.*inverter temperature/,
  mode: /titan.*working mode/, capacity: /titan.*rated capacity/, pv: /titan.*dc input power [1-4]/, link: /link.*\bsoc\b/ };
// couleur de la sortie de secours : nom CSS, #hex ou rgb() / hsl() (orange par défaut)
const BACKUP_COLOR = '#ffb02e';
const safeColor = (v) => { const k = String(v ?? '').trim(); return /^([a-z]{3,20}|#[0-9a-f]{3,8}|(rgb|hsl)a?\([\d\s.,%/-]+\))$/i.test(k) ? k : ''; };

// Core and community exact enum values, no inferred mode from site power or battery capacity.
const SE_BATTERY_STATUS=Object.freeze({off:'se_off',standby:'se_standby',init:'se_init',charge:'charging',discharge:'discharging',fault:'se_fault',preserve_charge:'se_preserve_charge',idle:'idle',power_saving:'se_power_saving'});
function seBatteryValue(states,id,units){
  const e=id&&states[id],raw=String(e?.state??'').trim(),unit=e?.attributes?.unit_of_measurement;
  if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)||!Object.hasOwn(units,unit))return null;
  const n=Number(raw)*units[unit];return Number.isFinite(n)?n:null;
}
function seBatteryLayout(c){
  const first=c.solaredge_modules==null?1:Number(c.solaredge_modules),second=c.solaredge_second_tower_modules==null?0:Number(c.solaredge_second_tower_modules);
  const valid=Number.isInteger(first)&&first>=1&&first<=3&&Number.isInteger(second)&&second>=0&&second<=3&&first+second<=5;
  return {valid,counts:valid?(second?[first,second]:[first]):[]};
}
function seBatteryTelemetry(states,raw,model){
  const scope=SE_BATTERY[model].scope, valid=raw.solaredge_scope===scope;
  if(!valid)return {soc:null,power:null,mode:'unknown',active:false,scope:'required'};
  if(scope==='stack'&&!seBatteryLayout(raw).valid)return {soc:null,power:null,mode:'unknown',active:false,scope:'layout'};
  const mapped=[raw.entity_soc,raw.entity_power,raw.entity_battery_status].filter(Boolean),offline=mapped.length>0&&mapped.every(id=>states[id]?.state==='unavailable');
  let soc=seBatteryValue(states,raw.entity_soc,{'%':1});if(soc!==null&&(soc<0||soc>100))soc=null;
  let power=typeof raw.invert_power==='boolean'&&raw.entity_power!==raw.entity_soc&&raw.entity_power!==raw.entity_battery_status?seBatteryValue(states,raw.entity_power,{W:1,kW:1000,MW:1000000}):null;
  if(power!==null&&raw.invert_power)power=-power;
  const reported=String(raw.entity_battery_status&&states[raw.entity_battery_status]?.state||'').trim().toLowerCase().replace(/^b_status_/,'');
  const state=Object.hasOwn(SE_BATTERY_STATUS,reported)?SE_BATTERY_STATUS[reported]:null;
  const measured=power===null?null:power===0?'idle':power>0?'charging':'discharging';
  let mode=offline?'offline':state||(!raw.entity_battery_status&&measured)||'unknown',active=false;
  if(!offline&&['charging','discharging'].includes(mode)){
    if(raw.entity_power&&(measured!==mode)){mode='unknown';power=null;}else active=true;
  }
  // If an explicitly mapped status is absent or non-operating, never defy it with stale motion.
  return {soc,power,mode,active,scope};
}
class ApplianceBatteryCard extends HTMLElement {
  // option `device` (see core/device.js)
  static get deviceRules() {
    return {
      _: 'temperature', entity_soc: 'sensor@battery:state_of_charge|battery_soc|electric_level|soc|charge|storage_state_of_charge|aggregated_soc|percentage_charged;$battery',
      entity_power: 'sensor@power:battery_power|battery_power_signed|bat_in_out|power_battery|battery_instant_power',
      entity_charge_power: 'sensor@power:bat_charge_power|output_pack_power|power_battery_charge|battery_power_charge_total|charging_power',
      entity_discharge_power: 'sensor@power:bat_discharge_power|pack_input_power|power_battery_discharge|battery_power_discharge_total|discharging_power',
      entity_soc_min: 'number:min_soc|lower_threshold', entity_soc_max: 'number:max_soc|soc_set|upper_threshold', entity_mode: 'select:preset_usage_mode|operation|battery_mode|energy_mode',
    };
  }
  static getStubConfig(hass) {
    // batterie domestique : niveau (device_class battery) et puissance dont le nom évoque une batterie
    const S = (hass && hass.states) || {}, ids = Object.keys(S).filter((i) => i.startsWith('sensor.') && /batter|storage|powerwall/i.test(i)), dc = (i) => (S[i].attributes || {}).device_class;
    return { entity_soc: ids.find((i) => dc(i) === 'battery') || '', entity_power: ids.find((i) => dc(i) === 'power') || '', entity_energy: '', entity_temperature: '', entity_calibration: '', capacity_kwh: 10, max_power: 5000 };
  }

  static getConfigForm() {
    return {
      schema: [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(),
        { name: 'extra_tiles', selector: { object: {} } },
        // modèle photo (Marstek Venus E 3.0) et nombre d'unités côte à côte (plusieurs batteries sous un seul capteur de charge)
        { type: 'grid', name: '', schema: [
          { name: 'model', selector: { select: { mode: 'dropdown', options: MODELS.map((value) => ({ value, label: window.applianceEditorLabel('battery_model_' + value) })) } } },
          { name: 'count', selector: { number: { min: 1, max: 4, step: 1, mode: 'box' } } },
          { name:'solaredge_scope',selector:{select:{mode:'dropdown',options:['unit','stack'].map(value=>({value,label:window.applianceEditorLabel('solaredge_scope_'+value)}))}} },
          { name:'solaredge_modules',selector:{number:{min:1,max:3,step:1,mode:'box'}} },
          { name:'solaredge_second_tower_modules',selector:{number:{min:0,max:3,step:1,mode:'box'}} },
        ] },
        { name: 'entity_soc', selector: { entity: { domain: 'sensor', device_class: 'battery' } } },
        // modules d'extension (IZYPOWER Titan : capteurs « LINK - SOC ») et entrées solaires (somme affichée dans une tuile)
        { name: 'entity_links', selector: { entity: { domain: 'sensor', multiple: true } } },
        { name: 'entity_pv', selector: { entity: { domain: 'sensor', device_class: 'power', multiple: true } } },
        { name: 'entity_power', selector: { entity: { domain: 'sensor', device_class: 'power' } } },
        { name: 'invert_power', selector: { boolean: {} } },
        { name: 'entity_charge_power', selector: { entity: { domain: 'sensor', device_class: 'power' } } },
        { name: 'entity_discharge_power', selector: { entity: { domain: 'sensor', device_class: 'power' } } },
        { name:'entity_battery_status',selector:{entity:{domain:'sensor'}} },
        { name: 'entity_energy', selector: { entity: { domain: 'sensor', device_class: 'energy' } } },
        { name: 'entity_temperature', selector: { entity: { domain: 'sensor', device_class: 'temperature' } } },
        // sortie de secours (off-grid) : puissance en W, tuile « Secours » et prise allumée sur la photo Marstek
        { name: 'entity_backup', selector: { entity: { domain: 'sensor', device_class: 'power' } } },
        { type: 'grid', name: '', schema: [
          { name: 'backup_color', selector: { text: {} } },
          { name: 'flip', selector: { boolean: {} }, default: false },
        ] },
        // limites de charge (SOC min / max) et mode de fonctionnement : entités number / select (ex. Zendure)
        { name: 'entity_soc_min', selector: { entity: { domain: ['number', 'input_number', 'sensor'] } } },
        { name: 'entity_soc_max', selector: { entity: { domain: ['number', 'input_number', 'sensor'] } } },
        { name: 'entity_mode', selector: { entity: { domain: ['select', 'input_select', 'sensor'] } } },
        // date de la prochaine calibration (ex. batteries Zendure) : capteur date/horodatage ou input_datetime
        { name: 'entity_calibration', selector: { entity: { domain: ['sensor', 'input_datetime'] } } },
        { type: 'grid', name: '', schema: [
          { name: 'capacity_kwh', selector: { number: { min: 1, max: 100, step: 0.1, mode: 'box', unit_of_measurement: 'kWh' } } },
          { name: 'max_power', selector: { number: { min: 500, max: 20000, step: 100, mode: 'box', unit_of_measurement: 'W' } } },
          { name: 'low_threshold', selector: { number: { min: 0, max: 50, step: 1, mode: 'box', unit_of_measurement: '%' } } },
        ] },
        { type: 'grid', name: '', schema: [
          { name: 'show_power', selector: { boolean: {} }, default: true },
          { name: 'show_energy', selector: { boolean: {} }, default: true },
          { name: 'show_temperature', selector: { boolean: {} }, default: true },
          { name: 'show_backup', selector: { boolean: {} }, default: true },
          { name: 'show_time', selector: { boolean: {} }, default: true },
          { name: 'show_calibration', selector: { boolean: {} }, default: true },
          { name: 'show_soc_min', selector: { boolean: {} }, default: true },
          { name: 'show_soc_max', selector: { boolean: {} }, default: true },
          { name: 'show_mode', selector: { boolean: {} }, default: true },
          { name: 'show_pv', selector: { boolean: {} }, default: true },
        ] },
        window.applianceTempField,
        { name: 'layout', selector: { select: { mode: 'dropdown', options: ['default', 'split'] } } },
        { name: 'status_position', selector: { select: { mode: 'dropdown', options: ['auto', 'inside', 'below'] } } },
        ...window.applianceActionFields,
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        window.applianceLanguageField(I18N_BAT),
      ],
      computeHelper: (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help') : undefined),
      computeLabel: (s) => window.applianceEditorLabel(s.name === 'model' ? 'battery_model' : s.name === 'count' ? 'battery_count' : s.name === 'entity_backup' ? 'battery_entity_backup' : s.name === 'entity_mode' ? 'battery_entity_mode' : s.name === 'show_mode' ? 'battery_show_mode' : s.name === 'show_backup' ? 'battery_show_backup' : s.name === 'flip' ? 'battery_flip' : ['entity_links', 'entity_pv', 'show_pv'].includes(s.name) ? 'battery_' + s.name : s.name),
    };
  }

  setConfig(config) {
    if (window.applianceSize) window.applianceSize(this, config);
    // Convention : puissance > 0 = charge (inverser avec invert_power si ton capteur est l'inverse)
    this._raw = config || {}; this._izy = null;
    this._config = { show_power: true, show_energy: true, show_temperature: true, show_backup: true, show_time: true, show_calibration: true,
      capacity_kwh: 10, max_power: 5000, low_threshold: 15, invert_power: false, status_position: 'auto', layout: 'default', model: 'default', count: 1, ...config };
    if(Object.hasOwn(SE_BATTERY,this._config.model)&&config.capacity_kwh==null)this._config.capacity_kwh=null;
    this._built = false; this._build();
  }
  set hass(h) {
    this._hass = h;
    // Sans `language` dans la config, on suit la langue de Home Assistant (reconstruit si elle change)
    const l = lang(h, this._config);
    if (l !== this._lng) { this._lng = l; this._built = false; this._build(); }
    if (window.applianceChanged(this, h, this._eff(h))) this._update();
  }
  // Config effective : pour le Titan, complète les entités absentes par celles trouvées dans HA (recherche refaite si la liste d'entités change)
  _eff(h) {
    const c = this._config;
    if (c.model !== 'izypower_titan' || !h || !h.states) return c;
    const ids = Object.keys(h.states), key = ids.length;
    if (this._izy && this._izy.base === c && this._izy.key === key) return this._izy.cfg;
    const norm = (i) => `${i} ${(h.states[i].attributes || {}).friendly_name || ''}`.toLowerCase().replace(/[^a-z0-9]+/g, ' ');
    const N = ids.filter((i) => i.startsWith('sensor.')).map((i) => [i, norm(i)]).sort((a, b) => a[0].localeCompare(b[0], undefined, { numeric: true }));
    const one = (re) => (N.find(([, n]) => re.test(n)) || [])[0], all = (re) => N.filter(([, n]) => re.test(n)).map(([i]) => i);
    const e = { ...c }, raw = this._raw || {};
    if (!e.entity_soc) e.entity_soc = one(IZY.soc) || '';
    if (!e.entity_power && !e.entity_charge_power && !e.entity_discharge_power) e.entity_discharge_power = one(IZY.discharge) || '';
    if (!e.entity_temperature) e.entity_temperature = one(IZY.temp) || '';
    if (!e.entity_mode) e.entity_mode = one(IZY.mode) || '';
    if (!Array.isArray(e.entity_links) || !e.entity_links.length) e.entity_links = all(IZY.link);
    if (!Array.isArray(e.entity_pv) || !e.entity_pv.length) e.entity_pv = all(IZY.pv);
    // capacité nominale (Wh ou kWh) si capacity_kwh n'est pas réglée
    const cap = one(IZY.capacity), cs = cap && h.states[cap], cv = cs ? parseFloat(cs.state) : NaN;
    if (raw.capacity_kwh == null && Number.isFinite(cv) && cv > 0) e.capacity_kwh = /^wh$/i.test(String((cs.attributes || {}).unit_of_measurement || '').trim()) || cv > 200 ? cv / 1000 : cv;
    this._izy = { base: c, key, cfg: e };
    return e;
  }
  getCardSize() { return 5; }
  getGridOptions() { return { columns: 12, min_columns: 3, rows: 'auto', min_rows: 1 }; }
  _t(k) { return (I18N_BAT[lang(this._hass, this._config)] || I18N_BAT.en)[k] ?? I18N_BAT.en[k] ?? k; }
  // libellé perso (option labels) sinon traduction
  _l(k) { const L = this._config && this._config.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }

  // Scène « photo » : une ou plusieurs Marstek Venus E 3.0 côte à côte (option count), bandeau lumineux piloté par l'état de charge
  _photoScene() {
    const M = MARSTEK, n = Math.max(1, Math.min(4, Math.round(Number(this._config.count)) || 1)), gap = 12;
    const s = Math.min(168 / M.h, (300 - (n - 1) * gap) / (n * M.w)), uw = M.w * s, total = n * uw + (n - 1) * gap, x0 = (320 - total) / 2, y0 = -2 + (168 - M.h * s) / 2;
    const len = M.bar.x2 - M.bar.x1, fl = this._config.flip === true, cx = fl ? M.w - M.cx : M.cx;
    const unit = (i) => `
      <g transform="translate(${(x0 + i * (uw + gap)).toFixed(2)} ${y0.toFixed(2)}) scale(${s.toFixed(4)})">
        <g${fl ? ` transform="translate(${M.w} 0) scale(-1 1)"` : ''}>
        <image href="${M.img}" width="${M.w}" height="${M.h}"/>
        <rect x="${M.bar.x1 - 8}" y="${M.bar.y - 5}" width="${len + 16}" height="10" rx="2" fill="#121317"/>
        <rect x="${M.led.x - 9}" y="${M.led.y - 4}" width="18" height="8" rx="2" fill="#121317"/>
        <line x1="${M.bar.x1}" y1="${M.bar.y}" x2="${M.bar.x2}" y2="${M.bar.y}" stroke="#fff" stroke-opacity=".2" stroke-width="2.6" stroke-linecap="round"/>
        <rect class="mk-bk" x="308" y="139" width="39" height="38" rx="5"/>
        <line class="mk-bar" x1="${M.bar.x1}" y1="${M.bar.y}" x2="${M.bar.x1}" y2="${M.bar.y}" stroke-width="3.4" stroke-linecap="round"/>
        <rect class="led" x="${M.led.x - 7}" y="${M.led.y - 1.6}" width="14" height="3.2" rx="1.6"/>
        </g>
        <path class="bolt" d="M${cx + 6} 196 l-28 38 h17 l-9 32 l30 -41 h-18 z"/>
        <path class="arrow" d="M${cx} 266 l-28 -30 h17 v-34 h22 v34 h17 z"/>
        <text class="soc" x="${cx}" y="338" style="font-size:78px">%s</text>
        <text class="state" x="${cx}" y="378" style="font-size:19px"></text>
      </g>`.replace('%s', '');
    return Array.from({ length: n }, (_, i) => unit(i)).join('');
  }

  // Scène « photo » Zendure SolarFlow 2400 AC+ : icône batterie de l'écran à 4 segments, état de charge, flux (count : plusieurs unités côte à côte)
  _zendureScene() {
    const M = this._config.model === 'zendure_sf800_plus' ? ZENDURE_SF : ZENDURE, n = Math.max(1, Math.min(4, Math.round(Number(this._config.count)) || 1)), gap = 12;
    const s = Math.min(168 / M.h, (300 - (n - 1) * gap) / (n * M.w)), uw = M.w * s, total = n * uw + (n - 1) * gap, x0 = (320 - total) / 2, y0 = -2 + (168 - M.h * s) / 2;
    // icône batterie dessinée dans un repère 24 × 11 (celui du 2400 AC+), mise à l'échelle de l'écran du modèle
    const b = M.bat, kb = b.w / 24, ic = M.ic, unit = (i) => `
      <g transform="translate(${(x0 + i * (uw + gap)).toFixed(2)} ${y0.toFixed(2)}) scale(${s.toFixed(4)})">
        <image href="${M.img}" width="${M.w}" height="${M.h}"/>
        <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="${(3 * kb).toFixed(1)}" fill="#0a0a0a"/>
        <g transform="translate(${b.x} ${b.y}) scale(${kb.toFixed(4)})">
          <rect class="zd-ol" x="2" y="2" width="19" height="7" rx="1.8"/>
          <rect class="zd-tip" x="21.6" y="4" width="1.3" height="3" rx=".6"/>
          ${[0, 1, 2, 3].map((k) => `<rect class="zd-seg" data-i="${k}" x="${(3.2 + k * 4.2).toFixed(1)}" y="3.2" width="3.2" height="4.6" rx=".5"/>`).join('')}
        </g>
        <path class="bolt" transform="translate(${ic.x} ${ic.y}) scale(${ic.k})" d="M6 0 l-28 38 h17 l-9 32 l30 -41 h-18 z"/>
        <path class="arrow" transform="translate(${ic.x} ${ic.y}) scale(${ic.k})" d="M0 70 l-28 -30 h17 v-34 h22 v34 h17 z"/>
        <text class="soc" x="${M.cx}" y="${M.soc.y}" style="font-size:${M.soc.fs}px"></text>
        <text class="state" x="${M.cx}" y="${M.state.y}" style="font-size:${M.state.fs}px"></text>
      </g>`;
    return Array.from({ length: n }, (_, i) => unit(i)).join('');
  }

  // Scène dessinée IZYPOWER Titan (#1031) : boîtier noir, bande verte verticale qui se remplit selon la charge, logo ;
  // dessous, un module « Link » par capteur de charge (entity_links), avec sa propre bande et son %.
  _izyScene() {
    const n = Math.max(0, Math.min(4, this._linkN || 0)), LH = n > 2 ? 18 : 22, G = 5, W = 220, x0 = 50;
    const H = Math.min(92, 160 - n * (LH + G)), y0 = 2 + (160 - H - n * (LH + G)) / 2, cy = y0 + H / 2;
    // bande lumineuse : fond sombre + remplissage (piloté par _update via data-b / data-h : bas et hauteur de la bande)
    const band = (x, y, w, h, cls, i) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2.5" fill="#0b130b" stroke="#1f2b1f"/>
        <rect class="iz-fill ${cls}"${i == null ? '' : ` data-i="${i}"`} data-b="${(y + h - 1.5).toFixed(1)}" data-h="${(h - 3).toFixed(1)}" x="${x + 1.5}" y="${(y + h - 1.5).toFixed(1)}" width="${w - 3}" height="0" rx="1.5"/>
        <line x1="${x + w * .3}" y1="${y + 3}" x2="${x + w * .3}" y2="${y + h - 3}" stroke="#fff" stroke-opacity=".18" stroke-width="1.2"/>`;
    const link = (i) => { const y = y0 + H + G + i * (LH + G); return `
      <g class="iz-link">
        <rect x="${x0}" y="${y}" width="${W}" height="${LH}" rx="3" fill="url(#izb)" stroke="#3a3e42"/>
        <rect x="${x0 + 8}" y="${y + 3}" width="5" height="${LH - 6}" rx="1.5" fill="#7ee03a" opacity=".85"/>
        <text class="iz-lt" x="${x0 + 22}" y="${y + LH / 2 + 3.5}">LINK ${i + 1}</text>
        <rect x="${x0 + 70}" y="${y + LH / 2 - 3}" width="100" height="6" rx="3" fill="#0b130b" stroke="#1f2b1f"/>
        <rect class="iz-fill lk" data-i="${i}" data-w="100" x="${x0 + 70}" y="${y + LH / 2 - 3}" width="0" height="6" rx="3"/>
        <text class="iz-lp" data-i="${i}" x="${x0 + W - 10}" y="${y + LH / 2 + 4}"></text>
      </g>`; };
    return `
      <defs><linearGradient id="izb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#34373a"/><stop offset=".55" stop-color="#1b1d1f"/><stop offset="1" stop-color="#0e0f10"/></linearGradient></defs>
      <rect x="${x0 + 6}" y="${y0 + H - 2}" width="10" height="5" rx="1" fill="#0c0c0c"/><rect x="${x0 + W - 16}" y="${y0 + H - 2}" width="10" height="5" rx="1" fill="#0c0c0c"/>
      <rect x="${x0}" y="${y0}" width="${W}" height="${H}" rx="4" fill="url(#izb)" stroke="#3a3e42"/>
      ${band(x0 + 8, y0 + 6, 26, H - 12, 'main')}
      <text class="iz-logo" x="${x0 + W - 10}" y="${y0 + 15}">IZYPOWER</text>
      <path class="bolt" transform="translate(${x0 + 56} ${cy - 11}) scale(.32)" d="M6 0 l-28 38 h17 l-9 32 l30 -41 h-18 z"/>
      <path class="arrow" transform="translate(${x0 + 52} ${cy - 11}) scale(.32)" d="M0 70 l-28 -30 h17 v-34 h22 v34 h17 z"/>
      <text class="soc" x="${x0 + 132}" y="${cy + (H > 70 ? 10 : 7)}" style="font-size:${H > 70 ? 34 : 26}px"></text>
      <text class="state" x="${x0 + 132}" y="${cy + (H > 70 ? 26 : 19)}" style="font-size:9px"></text>
      ${Array.from({ length: n }, (_, i) => link(i)).join('')}`;
  }

  _seBatteryScene(){
    const m=SE_BATTERY[this._config.model],stack=m.scope==='stack',layout=stack?seBatteryLayout(this._config):{valid:true,counts:[1]},counts=layout.counts;
    const cover=stack?120:0,feet=stack?50:0,w=m.width,gap=100,h=stack?Math.max(1,...counts)*m.height+cover+feet:m.height,totalW=stack?Math.max(1,counts.length)*w+Math.max(0,counts.length-1)*gap:w,scale=Math.min(151/h,172/totalW),x=112-totalW*scale/2,y=1+(151-h*scale)/2;
    const logo=(cx,cy,k=1)=>`<g transform="translate(${cx} ${cy}) scale(${k})"><text font-size="35" font-family="system-ui,sans-serif" font-weight="700" text-anchor="middle" fill="#33383a">solar<tspan fill="#ca172e">edge</tspan></text></g>`;
    const tower=(n,i)=>`<g class="se-battery-tower" transform="translate(${i*(w+gap)} ${h-(cover+n*m.height+feet)})"><rect x="0" y="0" width="${w}" height="${cover}" rx="2" fill="url(#se-battery-shell)" stroke="#babdbb" stroke-width="2"/>${logo(w/2,70,.55)}
        ${Array.from({length:n},(_,i)=>{const top=cover+i*m.height;return `<g class="se-battery-module"><rect x="0" y="${top}" width="${w}" height="${m.height}" rx="2" fill="url(#se-battery-shell)" stroke="#a9aeac" stroke-width="2"/><path d="M20 ${top+2}v${m.height-4}M${w-20} ${top+2}v${m.height-4}" stroke="#f9faf8" stroke-width="2"/><rect x="${w/2-15}" y="${top+49}" width="30" height="106" rx="15" fill="#202427" stroke="#414546" stroke-width="2"/><circle cx="${w/2}" cy="${top+134}" r="6" fill="none" stroke="#6f7476" stroke-width="2"/></g>`}).join('')}
        <rect x="0" y="${cover+n*m.height}" width="${w}" height="20" fill="#c8cbc8"/><g fill="#4a5050">${[36,w-58].map(xx=>`<rect x="${xx}" y="${cover+n*m.height+20}" width="22" height="24" rx="2"/><rect x="${xx-7}" y="${cover+n*m.height+43}" width="36" height="7" rx="2"/>`).join('')}</g></g>`;
    return `<defs><linearGradient id="se-battery-shell" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#cccecd"/><stop offset=".08" stop-color="#f1f2f0"/><stop offset=".88" stop-color="#edeeed"/><stop offset="1" stop-color="#c7cac9"/></linearGradient></defs>
      <g class="se-battery-body" data-model="${this._config.model}" data-scope="${m.scope}" data-layout-valid="${layout.valid}" transform="translate(${x.toFixed(3)} ${y.toFixed(3)}) scale(${scale.toFixed(5)})">
      ${stack?counts.map(tower).join(''):
        `<rect x="0" y="0" width="${w}" height="${h}" rx="50" fill="url(#se-battery-shell)" stroke="#b0b5b3" stroke-width="3"/><path d="M44 34L77 16H${w-77}L${w-36} 43V${h-45}L${w-77} ${h-18}H77L44 ${h-42}Z" fill="#eef0ee" stroke="#e4e7e5" stroke-width="2"/>${logo(w/2,h*.22,1.05)}`}
      </g>
      <g class="se-battery-symbol" transform="translate(236 50)"><rect x="-31" y="-10" width="60" height="25" rx="4" fill="none" stroke="#86939b" stroke-width="1.8"/><rect x="30" y="-3" width="4" height="11" rx="1" fill="#86939b"/><rect class="se-battery-fill" x="-28" y="-7" width="0" height="19" rx="2" fill="#398db1"/></g>
      <text class="se-battery-soc" x="236" y="90" text-anchor="middle" font-size="19" font-weight="700" fill="var(--primary-text-color,#44505c)"></text>
      <g transform="translate(236 113)"><path class="bolt se-battery-direction" d="M2 -10L-6 2H-1L-4 12L7 -1H2Z"/><path class="arrow se-battery-direction" d="M-9 -4H2V-8L10 0 2 8V4H-9Z"/></g>
      <text class="state" id="state" x="236" y="146"></text>`;
  }
  _seBatteryUpdate(c,r){
    const raw=this._dvIn||this._raw||{},t=seBatteryTelemetry(this._hass.states,raw,c.model),svg=r.getElementById('svg');
    svg.classList.remove('charging','discharging','idle','unknown','offline','se_off','se_standby','se_init','se_fault','se_preserve_charge','se_power_saving');svg.classList.add(t.active?t.mode:(!['charging','discharging'].includes(t.mode)?t.mode:'unknown'));
    svg.classList.toggle('se-battery-offline',t.mode==='offline');
    r.querySelector('.se-battery-soc').textContent=t.soc===null?'—':`${Math.round(t.soc)}%`;r.querySelector('.se-battery-fill').setAttribute('width',t.soc===null?0:54*t.soc/100);
    r.querySelector('.se-scope').textContent=this._t('se_scope_'+t.scope);
    const name=this._t(t.mode).toUpperCase();r.getElementById('state').textContent=name;r.getElementById('statusline').textContent=name;
    r.getElementById('card').classList.toggle('low',t.soc!==null&&t.soc<=c.low_threshold);
    const val= (v,u)=>v===null?'—':`${Math.round(v)} ${u}`,it=[];
    if(c.show_soc!==false)it.push([this._l('soc'),val(t.soc,'%'),!['unit','stack'].includes(t.scope)?null:raw.entity_soc]);
    if(c.show_power!==false&&raw.entity_power)it.push([this._l('power'),val(t.power,'W'),!['unit','stack'].includes(t.scope)?null:raw.entity_power]);
    r.getElementById('stats').innerHTML=it.map(([l,v,id])=>`<div class="stat"${window.applianceTileAttrs(id)}><div class="v">${esc(v)}</div><div class="l">${esc(l)}</div></div>`).join('');window.applianceLinkTiles(r.getElementById('stats'),this);
  }
  _build() {
    if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
    const se=Object.hasOwn(SE_BATTERY,this._config.model), izy = this._config.model === 'izypower_titan', zendure = ['zendure_ac2400', 'zendure_sf800_plus'].includes(this._config.model), photo = this._config.model === 'marstek_venus_e3' || zendure || izy || se;
    // 3 modules façon photo : corps blanc nervuré, couvercle noir, étiquette, câbles orange
    const X = [24, 112, 200], TOP = 40, LID = 22, BODY = 98, W = 80, D = 14;
    const mod = (x0, i) => {
      const ribs = Array.from({ length: 9 }, (_, k) => `<line x1="${x0 + 44 + k * 4}" y1="${TOP + LID + 4}" x2="${x0 + 44 + k * 4}" y2="${TOP + LID + BODY - 4}" stroke="#d9dde1" stroke-width="1"/>`).join('');
      return `
      <g class="mod">
        <polygon points="${x0 + W},${TOP + LID} ${x0 + W + D},${TOP + LID - D} ${x0 + W + D},${TOP + LID + BODY - D} ${x0 + W},${TOP + LID + BODY}" fill="#c9ced3"/>
        <polygon points="${x0 + W},${TOP} ${x0 + W + D},${TOP - D} ${x0 + W + D},${TOP + LID - D} ${x0 + W},${TOP + LID}" fill="#0d0d0d"/>
        <polygon points="${x0},${TOP} ${x0 + D},${TOP - D} ${x0 + W + D},${TOP - D} ${x0 + W},${TOP}" fill="#2a2a2a"/>
        <polygon points="${x0 + 36},${TOP - 4} ${x0 + 42},${TOP - 10} ${x0 + 72},${TOP - 10} ${x0 + 66},${TOP - 4}" fill="#f2f2f2"/>
        <rect x="${x0}" y="${TOP}" width="${W}" height="${LID}" rx="3" fill="#161616"/>
        <rect x="${x0 + 8}" y="${TOP + 7}" width="20" height="6" rx="3" fill="#000"/>
        <circle class="led" cx="${x0 + W - 10}" cy="${TOP + 11}" r="3" style="animation-delay:${i * 0.3}s"/>
        <rect x="${x0}" y="${TOP + LID}" width="${W}" height="${BODY}" fill="url(#body)"/>
        ${ribs}
        <g clip-path="url(#c${i})">
          <rect class="liquid" id="liq${i}" x="${x0}" y="${TOP + LID + BODY}" width="${W}" height="0"/>
          <path class="wave" id="wave${i}" d="M${x0 - 20} 0 q 10 -6 20 0 t 20 0 t 20 0 t 20 0 t 20 0 t 20 0 v 10 h-120z" style="animation-delay:${-i * 0.7}s"/>
        </g>
        <circle cx="${x0 + 6}" cy="${TOP + LID + BODY - 6}" r="2" fill="#9aa3ad"/>
      </g>`;
    };
    const clips = X.map((x, i) => `<clipPath id="c${i}"><rect x="${x}" y="${TOP + LID}" width="${W}" height="${BODY}"/></clipPath>`).join('');
    // Câbles orange entre bornes (dessus des couvercles) + câble de sortie
    const cab = (x1, x2) => `M${x1} ${TOP - 6} C ${x1} ${TOP - 30}, ${x2} ${TOP - 30}, ${x2} ${TOP - 6}`;
    const cables = [cab(46, 128), cab(134, 216), `M${X[2] + W + 8} ${TOP - 6} C ${X[2] + W + 30} ${TOP - 20}, ${X[2] + W + 26} ${TOP + 60}, ${X[2] + W + 22} ${TOP + 110}`];
    this.shadowRoot.innerHTML = `
    <style>
      :host { display:block; }:host{height:100%} ha-card{height:100%;box-sizing:border-box}
      ha-card { padding:12px; overflow:hidden; container-type:inline-size; }
      .title { font-weight:600; margin:0 4px 4px; display:flex; justify-content:space-between; align-items:center; }
      .badge { font-size:.75em; color:#fff; background:#e53935; border-radius:10px; padding:2px 8px; display:none; animation:blink 1s infinite; }
      .low .badge { display:inline-block; }
      svg { width:100%; max-width:calc(100% * var(--illus-scale,1)); margin-left:auto; margin-right:auto; height:auto; display:block; overflow:visible; transform:scale(0.8); transform-origin:top center; }
      .liquid { fill:var(--lc,#43a047); opacity:.35; transition:y 1.2s ease, height 1.2s ease, fill .8s; }
      .wave { fill:var(--lc,#43a047); opacity:.45; animation:wave 2.6s ease-in-out infinite alternate; transition:fill .8s; }
      .led { fill:var(--lc,#43a047); animation:blink var(--bl,2s) infinite; filter:drop-shadow(0 0 3px var(--lc,#43a047)); }
      .cable { fill:none; stroke:#ff7a1a; stroke-width:5; stroke-linecap:round; }
      .cable-b { fill:none; stroke:#111; stroke-width:8; stroke-linecap:round; }
      .flow { fill:none; stroke-width:2.5; stroke-linecap:round; stroke-dasharray:2 9; opacity:0; }
      .charging .flow { stroke:#fff6a0; opacity:1; animation:dash var(--fs,1s) linear infinite reverse; }
      .discharging .flow { stroke:#b3f5ff; opacity:1; animation:dash var(--fs,1s) linear infinite; }
      .soc { fill:#1d2733; font:800 26px system-ui,sans-serif; text-anchor:middle; }
      .state { fill:#4b5563; font:700 7.5px system-ui,sans-serif; text-anchor:middle; letter-spacing:.12em; }
      .status-line { display:none; text-align:center; font-weight:700; font-size:max(11px, .75em); letter-spacing:.08em; text-transform:uppercase; color:var(--secondary-text-color); margin:2px 0 4px; }
      .sp-below .status-line { display:block; } .sp-below #state { display:none; }
      @container (max-width:260px) { .sp-auto .status-line { display:block; } .sp-auto #state { display:none; } }
      .layout-split { display:grid; grid-template-columns:minmax(0, .8fr) minmax(0, 1.2fr); grid-template-rows:auto auto 1fr; column-gap:8px; align-content:center; }
      .layout-split svg { grid-column:1; grid-row:1 / 4; align-self:center; transform:none; }
      .layout-split .title { grid-column:2; grid-row:1; flex-wrap:wrap; gap:4px; margin:0 0 2px; font-size:.95em; }
      .layout-split .title span { min-width:0; overflow-wrap:anywhere; }
      .layout-split .status-line { grid-column:2; grid-row:2; display:block; text-align:left; margin:0 0 4px; }
      .layout-split #state { display:none; }
      .layout-split .stats { grid-column:2; grid-row:3; grid-template-columns:minmax(0, 1fr); min-width:0; align-self:start; gap:4px; margin-top:0; }
      .layout-split .stat { padding:4px 6px; text-align:left; }
      .layout-split .stat { min-width:0; overflow-wrap:anywhere; }
      .layout-split .stat .v { font-size:.95em; }
      .mk-bk { fill:var(--bk,#ffb02e); opacity:0; pointer-events:none; filter:drop-shadow(0 0 5px var(--bk,#ffb02e)); transition:opacity .5s; }
      .stat.bk .v { color:var(--bk,#ffb02e); }
      .backup-on .mk-bk { opacity:.8; animation:blink 1.6s infinite; }
      .mk-bar { stroke:var(--lc,#43a047); filter:drop-shadow(0 0 3px var(--lc,#43a047)); transition:stroke .8s; }
      .charging .mk-bar { stroke-dasharray:9 4; animation:dash var(--fs,1s) linear infinite reverse; }
      .discharging .mk-bar { stroke-dasharray:9 4; animation:dash var(--fs,1s) linear infinite; }
      .photo-card svg { transform:none; }
      .se-battery-card .status-line{display:block}.se-battery-card #state{display:none}
      .se-battery-card .se-scope{display:block;font-size:.74em;line-height:1.25;font-weight:400;color:var(--secondary-text-color);margin-top:2px}
      .se-battery-card .badge{animation:none}.se-battery-offline .se-battery-body{opacity:.55}
      .se-battery-card.noanim *{animation:none!important;transition:none!important}
      @media(prefers-reduced-motion:reduce){.se-battery-card *,.se-battery-card *::before,.se-battery-card *::after{animation:none!important;transition:none!important}}
      .photo-card .soc { fill:#fff; opacity:.92; } .photo-card .state { fill:#9fb0c0; }
      .zendure .soc { fill:#27303a; opacity:.92; } .zendure .state { fill:#4a5561; }
      .iz-fill { fill:var(--lc,#43a047); filter:drop-shadow(0 0 3px var(--lc,#43a047)); transition:y 1.2s ease, height 1.2s ease, fill .8s; }
      .iz-fill.lk { fill:var(--lk,#43a047); filter:drop-shadow(0 0 2px var(--lk,#43a047)); transition:width 1.2s ease, fill .8s; }
      .charging .iz-fill.main { animation:blink 1.6s ease-in-out infinite; }
      .iz-logo { fill:#7ee03a; font:italic 800 9px system-ui,sans-serif; text-anchor:end; letter-spacing:.04em; }
      .iz-lt { fill:#8a949e; font:700 8px system-ui,sans-serif; letter-spacing:.1em; }
      .iz-lp { fill:var(--lk,#43a047); font:800 10px system-ui,sans-serif; text-anchor:end; }
      .zd-seg { fill:var(--lc,#43a047); opacity:.12; filter:drop-shadow(0 0 1.2px var(--lc,#43a047)); transition:opacity .4s, fill .8s; } .zd-seg.on { opacity:1; }
      .charging .zd-seg.last { animation:blink 1s infinite; } .zd-ol { fill:none; stroke:var(--lc,#43a047); stroke-width:1.1; transition:stroke .8s; } .zd-tip { fill:var(--lc,#43a047); }
      .bolt { fill:#ffb300; opacity:0; } .charging .bolt { opacity:1; animation:blink 1.2s infinite; }
      .arrow { fill:#00acc1; opacity:0; } .discharging .arrow { opacity:1; animation:blink 1.2s infinite; }
      .stats { display:grid; grid-template-columns:repeat(auto-fit,minmax(78px,1fr)); gap:8px; margin-top:6px; }
      .stat { text-align:center; display:flex; flex-direction:column; background:var(--ac-tile-bg, rgba(127,127,127,.09)); border-radius:10px; padding:6px 4px; }
      :host([tile-order="name"]) .stat { flex-direction:column-reverse; }
      .stat .v { font-weight:700; font-size:1.05em; } .stat .l { font-size:.7em; opacity:.65; text-transform:uppercase; letter-spacing:.04em; }
      @keyframes dash { to { stroke-dashoffset:-11; } } @keyframes blink { 50% { opacity:.35; } }
      @keyframes wave { from { transform:translate(-12px, var(--wy,0px)); } to { transform:translate(8px, var(--wy,0px)); } }
    </style>
    <ha-card id="card" class="${photo ? 'photo-card ' : ''}${zendure ? 'zendure ' : ''}${izy ? 'izy ' : ''}${se?'se-battery-card ':''}${se&&this._config.animations===false?'noanim ':''}sp-${['inside', 'below'].includes(this._config.status_position) ? this._config.status_position : 'auto'}${this._config.layout === 'split' ? ' layout-split' : ''}">
      <div class="title"><span>${esc(this._config.name || (se?SE_BATTERY[this._config.model].name:this._t('name')))}${se?'<small class="se-scope"></small>':''}</span><span class="badge">${this._t('low')}</span></div>
      <svg viewBox="0 -6 320 176" id="svg">${se?this._seBatteryScene():izy ? this._izyScene() : zendure ? this._zendureScene() : photo ? this._photoScene() : `
        <defs>
          <linearGradient id="body" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f7f8f9"/><stop offset="1" stop-color="#e3e6e9"/></linearGradient>
          ${clips}
        </defs>
        ${[2, 1, 0].map((i) => mod(X[i], i)).join('')}
        ${cables.map((d) => `<path class="cable-b" d="${d}"/><path class="cable" d="${d}"/><path class="flow" d="${d}"/>`).join('')}
        <text class="state" id="state" x="${X[1] + W / 2}" y="${TOP + LID + 20}"></text>
        <text class="soc" id="soc" x="${X[1] + W / 2}" y="${TOP + LID + 52}"></text>
        <path class="bolt" d="M${X[1] + 44} ${TOP + LID + 60} l-9 13 h6 l-3 11 l9 -13 h-6 z"/>
        <path class="arrow" d="M${X[1] + 40} ${TOP + LID + 84} l-7 -9 h4 v-9 h6 v9 h4 z"/>`}
      </svg>
      <div class="status-line" id="statusline"></div>
      <div class="stats" id="stats" data-xt="stat"></div>
    </ha-card>`;
    window.applianceBindIllus(this, this.shadowRoot.getElementById('svg'), () => { const e = this._eff(this._hass);if(Object.hasOwn(SE_BATTERY,e.model)){const raw=this._dvIn||this._raw||{};if(raw.solaredge_scope===SE_BATTERY[e.model].scope&&(raw.solaredge_scope!=='stack'||seBatteryLayout(raw).valid))window.applianceMore(this,raw.entity_soc||raw.entity_power||raw.entity_battery_status);return;} window.applianceMore(this, e.entity_soc || e.entity_power || e.entity_discharge_power); });
    this._built = true;
  }

  _num(id) {
    if (!id || !this._hass) return null;
    const s = this._hass.states[id];
    if (!s || ['unavailable', 'unknown'].includes(s.state)) return null;
    const n = parseFloat(s.state); return Number.isFinite(n) ? n : null;
  }
  // puissance en W (capteur en W, kW ou MW converti)
  _w(id) {
    if (!id || !this._hass) return null;
    const s = this._hass.states[id];
    if (!s || ['unavailable', 'unknown'].includes(s.state)) return null;
    const n = window.applianceWatts ? window.applianceWatts(s) : parseFloat(s.state); return Number.isFinite(n) ? n : null;
  }

  // date d'une entité (sensor timestamp/date, input_datetime) formatée dans la langue de HA ; texte brut si non datable
  _date(id) {
    const st = this._hass && this._hass.states[id];
    if (!st || ['unavailable', 'unknown', ''].includes(st.state)) return '—';
    const d = new Date(/^\d{4}-\d{2}-\d{2}$/.test(st.state) ? `${st.state}T12:00:00` : st.state);
    if (isNaN(d)) return st.state;
    const opt = { day: 'numeric', month: 'short' };
    if (d.getFullYear() !== new Date().getFullYear()) opt.year = 'numeric';
    return d.toLocaleDateString(window.applianceLocale(this._config, this._hass), opt);
  }

  _update() {
    if (!this._built || !this._hass) return;
    const c = this._eff(this._hass), r = this.shadowRoot;
    if(Object.hasOwn(SE_BATTERY,c.model)){this._seBatteryUpdate(c,r);return;}
    // Titan : un module Link dessiné par capteur de charge (redessine si leur nombre change)
    const links = c.model === 'izypower_titan' && Array.isArray(c.entity_links) ? c.entity_links.filter(Boolean).slice(0, 4) : [];
    if (c.model === 'izypower_titan' && (this._linkN || 0) !== links.length) { this._linkN = links.length; this._built = false; this._build(); }
    const soc = this._num(c.entity_soc), energy = this._num(c.entity_energy);
    const tc = window.applianceTemp(this._hass, c), temp = tc.conv(this._num(c.entity_temperature), this._hass.states[c.entity_temperature]);
    let p = this._w(c.entity_power);
    // deux capteurs séparés (ex. Zendure : puissance vers la batterie / depuis la batterie) : charge − décharge, positif = charge
    if (!c.entity_power && (c.entity_charge_power || c.entity_discharge_power)) {
      const ch = this._w(c.entity_charge_power), di = this._w(c.entity_discharge_power);
      p = ch === null && di === null ? null : (ch || 0) - (di || 0);
    }
    if (p !== null && c.invert_power) p = -p; // invert_power s'applique au capteur signé comme à la paire charge / décharge
    const pct = soc === null ? 0 : Math.max(0, Math.min(100, soc));
    // Remplissage des 3 modules (corps : y 62 → 160)
    const h = 98 * pct / 100;
    [0, 1, 2].forEach((i) => {
      const liq = r.getElementById(`liq${i}`); if (!liq) return;
      liq.setAttribute('y', 160 - h); liq.setAttribute('height', h);
      r.getElementById(`wave${i}`).style.setProperty('--wy', `${160 - h - 5}px`);
    });
    // modèle photo : le bandeau lumineux se remplit selon l'état de charge
    r.querySelectorAll('.mk-bar').forEach((el) => { const b = MARSTEK.bar; el.setAttribute('x2', (b.x1 + (b.x2 - b.x1) * pct / 100).toFixed(1)); el.style.opacity = pct > 0 ? 1 : 0; });
    // Zendure : segments de l'icône batterie (4 × 25 %), le dernier allumé clignote pendant la charge
    const lit = soc === null ? 0 : Math.ceil(pct / 25);
    r.querySelectorAll('.zd-seg').forEach((el) => { const k = +el.dataset.i; el.classList.toggle('on', k < lit); el.classList.toggle('last', k === lit - 1); });
    // Titan : bande verte du boîtier (charge globale) et de chaque module Link (sa propre charge et sa couleur)
    const col = (v) => (v <= c.low_threshold ? '#e53935' : v <= 40 ? '#fb8c00' : '#43a047');
    const fill = (el, v) => { if (el.dataset.w) return el.setAttribute('width', (el.dataset.w * v / 100).toFixed(1)); const h = +el.dataset.h * v / 100; el.setAttribute('y', (+el.dataset.b - h).toFixed(1)); el.setAttribute('height', h.toFixed(1)); };
    r.querySelectorAll('.iz-fill.main').forEach((el) => fill(el, pct));
    links.forEach((id, i) => {
      const v = this._num(id), lp = v === null ? 0 : Math.max(0, Math.min(100, v)), g = r.querySelectorAll(`[data-i="${i}"]`);
      g.forEach((el) => {
        el.style.setProperty('--lk', col(lp));
        if (el.classList.contains('iz-fill')) fill(el, lp); else el.textContent = v === null ? '—' : `${Math.round(lp)} %`;
      });
    });
    r.querySelectorAll('#svg .soc').forEach((el) => { el.textContent = soc === null ? '—' : `${Math.round(pct)}%`; });
    const color = col(pct);
    const svg = r.getElementById('svg'); svg.style.setProperty('--lc', color);
    const mode = p === null || Math.abs(p) < 10 ? 'idle' : p > 0 ? 'charging' : 'discharging';
    svg.classList.remove('charging', 'discharging', 'idle'); svg.classList.add(mode);
    r.querySelectorAll('#svg .state').forEach((el) => { el.textContent = this._t(mode).toUpperCase(); }); r.getElementById('statusline').textContent = this._t(mode).toUpperCase();
    const ratio = Math.min(Math.abs(p || 0) / c.max_power, 1);
    svg.style.setProperty('--fs', `${(1.4 - ratio * 1.1).toFixed(2)}s`);
    svg.style.setProperty('--bl', mode === 'idle' ? '3s' : '1s');
    r.getElementById('card').classList.toggle('low', soc !== null && pct <= c.low_threshold);

    // Temps restant avant plein / vide
    let time = null;
    if (c.show_time && p !== null && Math.abs(p) >= 10 && c.capacity_kwh) {
      const kwh = p > 0 ? c.capacity_kwh * (100 - pct) / 100 : c.capacity_kwh * pct / 100;
      // minutes totales arrondies d'abord, puis découpées (évite « 1h60 »)
      const mins = Math.round(kwh * 60000 / Math.abs(p));
      time = `${p > 0 ? this._t('full') : this._t('empty')} ${Math.floor(mins / 60)}h${String(mins % 60).padStart(2, '0')}`;
    }
    const f = (v, d, u) => (v === null ? '—' : `${v.toFixed(d)} ${u}`);
    const it = [];
    if (c.show_power) it.push([this._l('power'), f(p === null ? null : Math.abs(p), 0, 'W'), c.entity_power || c.entity_charge_power || c.entity_discharge_power]);
    if (c.show_energy) it.push([this._l('energy'), f(energy !== null ? energy : (soc === null ? null : c.capacity_kwh * pct / 100), 1, 'kWh'), c.entity_energy || c.entity_soc]);
    // entrées solaires (ex. Titan PV1 à PV4) : somme des puissances
    const pvs = Array.isArray(c.entity_pv) ? c.entity_pv.filter(Boolean) : [];
    if (pvs.length && c.show_pv !== false) { const w = pvs.map((i) => this._w(i)).filter((x) => x !== null); it.push([this._l('pv'), f(w.length ? w.reduce((a, b) => a + b, 0) : null, 0, 'W'), pvs[0]]); }
    if (c.show_temperature) it.push([this._l('temp'), f(temp, 0, tc.unit), c.entity_temperature]);
    // limites de charge et mode de fonctionnement (ex. Zendure : number min_soc / soc_set, select du mode)
    if (c.entity_soc_min && c.show_soc_min !== false) it.push([this._l('soc_min'), f(this._num(c.entity_soc_min), 0, '%'), c.entity_soc_min]);
    if (c.entity_soc_max && c.show_soc_max !== false) it.push([this._l('soc_max'), f(this._num(c.entity_soc_max), 0, '%'), c.entity_soc_max]);
    if (c.entity_mode && c.show_mode !== false) {
      const ms = this._hass.states[c.entity_mode];
      let mv = !ms || ['unavailable', 'unknown'].includes(ms.state) ? '—' : ms.state;
      try { if (ms && mv !== '—' && this._hass.formatEntityState) mv = this._hass.formatEntityState(ms) || mv; } catch (e) { /* état brut */ }
      it.push([this._l('mode'), mv, c.entity_mode]);
    }
    // sortie de secours (off-grid) : puissance en W (kW convertis), la prise s'allume sur la photo dès 10 W
    const bs = c.entity_backup && this._hass.states[c.entity_backup], bw = this._num(c.entity_backup) === null ? null : Math.abs(window.applianceWatts && bs ? window.applianceWatts(bs) : this._num(c.entity_backup));
    r.getElementById('svg').classList.toggle('backup-on', bw !== null && bw >= 10);
    const bkc = safeColor(c.backup_color) || BACKUP_COLOR;
    r.getElementById('svg').style.setProperty('--bk', bkc);
    if (c.show_backup !== false && c.entity_backup) it.push([this._l('backup'), f(bw, 0, 'W'), c.entity_backup, bkc]);
    if (time) it.push(['⏱', time, c.entity_soc]);
    // prochaine calibration : date lue sur l'entité (ISO date / horodatage), sinon l'état tel quel
    if (c.show_calibration && c.entity_calibration) it.push([this._l('calibration'), this._date(c.entity_calibration), c.entity_calibration]);
    r.getElementById('stats').innerHTML = it.map(([l, v, id, col]) => `<div class="stat${col ? ' bk' : ''}"${col ? ` style="--bk:${esc(col)}"` : ''}${window.applianceTileAttrs(id)}><div class="v">${esc(v)}</div><div class="l">${esc(l)}</div></div>`).join('');
    window.applianceLinkTiles(r.getElementById('stats'), this);
  }
}
define('appliance-battery-card', ApplianceBatteryCard);
window.customCards = window.customCards || [];
window.customCards.push({ type: 'appliance-battery-card', name: 'Appliance – Solar battery / Batterie solaire', names: Object.fromEntries(Object.keys(I18N_BAT).map((l) => [l, I18N_BAT[l].name])), description: 'Batterie de stockage solaire animée', preview: true });
})();
