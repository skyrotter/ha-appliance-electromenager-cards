(()=>{
 const {collect, register} = window.applianceModelFamilies();
 let hiddenCards=[];
/* Carte « Détecteur de mouvement » — custom:appliance-motion-sensor-card
 * Coin de pièce en illustration à plat (murs greige, plafond, parquet, cadres, plante) avec un détecteur blanc fixé en haut du mur.
 * Entité binary_sensor (motion / occupancy / presence) :
 *   aucun mouvement   → voyant vert, arcs verts discrets qui balayent la pièce ;
 *   mouvement détecté → arcs rouges rapides, lentille et pièce qui rougeoient, silhouette avec lampe de poche qui marche sur le parquet,
 *                       son ombre sur le mur et « Mouvement détecté depuis X » ;
 *   mouvement récent  → pièce calme, voyant bleu, « Dernier mouvement il y a X » (pendant recent_minutes après la fin du mouvement).
 * Option model : « room » (scène ci-dessus) ou une photo détourée de détecteur (aqara, luminea, wall, radar), sans décor, avec ondes de détection
 * qui partent de la lentille.
 * Batterie facultative (capteur % ou binary_sensor « pile faible »), luminosité et température facultatives.
 * Les arcs, la lueur et le voyant sont animés en CSS ; seule la silhouette est animée en JavaScript, uniquement pendant un mouvement.
 */
(() => {
  const TAG = 'appliance-motion-sensor-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Motion sensor","model_room":"Room scene (default)","model_aqara":"Stand sensor (Aqara type)","model_luminea":"Flat sensor (Luminea type)","model_wall":"Round wall sensor","model_radar":"PIR + radar sensor (Tuya type)","model_ceiling":"Round ceiling sensor (3 positions)","background_image":"Background photo (URL or /local/… path, detector photo models only)","clear":"No motion","motion":"Motion detected","recent":"Recent motion","unavailable":"Unavailable","unknown":"Unavailable","battery":"Battery","since_motion":"Active for","since_clear":"Quiet for","motion_for":"Motion detected for {time}","last_motion":"Last motion {time} ago","illuminance":"Light","temperature":"Temperature","low":"Low","ok":"OK","glass_break":"Glass break","glass_recent":"Recent glass break","glass_quiet":"No glass break"},"cs":{"name":"Senzor pohybu","model_room":"Scéna místnosti (výchozí)","model_aqara":"Stojící senzor (typ Aqara)","model_luminea":"Plochý senzor (typ Luminea)","model_wall":"Kulatý nástěnný senzor","model_radar":"Senzor PIR + radar (typ Tuya)","model_ceiling":"Kulatý stropní senzor (3 polohy)","background_image":"Fotografie na pozadí (URL nebo cesta /local/…, jen modely s fotografií detektoru)","clear":"Žádný pohyb","motion":"Zjištěn pohyb","recent":"Nedávný pohyb","unavailable":"Nedostupné","unknown":"Nedostupné","battery":"Baterie","since_motion":"Aktivní","since_clear":"Klid","motion_for":"Pohyb zjištěn {time}","last_motion":"Poslední pohyb před {time}","illuminance":"Světlo","temperature":"Teplota","low":"Slabá","ok":"OK","glass_break":"Rozbití skla","glass_recent":"Nedávné rozbití skla","glass_quiet":"Sklo v pořádku"},"da":{"name":"Bevægelsessensor","model_room":"Rumscene (standard)","model_aqara":"Stående sensor (Aqara-type)","model_luminea":"Flad sensor (Luminea-type)","model_wall":"Rund vægsensor","model_radar":"PIR- + radarsensor (Tuya-type)","model_ceiling":"Rund loftsensor (3 positioner)","background_image":"Baggrundsfoto (URL eller /local/…-sti, kun fotomodeller af detektorer)","clear":"Ingen bevægelse","motion":"Bevægelse registreret","recent":"Nylig bevægelse","unavailable":"Utilgængelig","unknown":"Utilgængelig","battery":"Batteri","since_motion":"Aktiv i","since_clear":"Rolig i","motion_for":"Bevægelse registreret i {time}","last_motion":"Sidste bevægelse for {time} siden","illuminance":"Lys","temperature":"Temperatur","low":"Lavt","ok":"OK","glass_break":"Glasbrud","glass_recent":"Nyligt glasbrud","glass_quiet":"Intet glasbrud"},"de":{"name":"Bewegungsmelder","model_room":"Raumszene (Standard)","model_aqara":"Standmelder (Typ Aqara)","model_luminea":"Flacher Melder (Typ Luminea)","model_wall":"Runder Wandmelder","model_radar":"PIR- + Radarmelder (Typ Tuya)","model_ceiling":"Runder Deckenmelder (3 Positionen)","background_image":"Hintergrundfoto (URL oder /local/…-Pfad, nur Modelle mit Meldefoto)","clear":"Keine Bewegung","motion":"Bewegung erkannt","recent":"Kürzlich Bewegung","unavailable":"Nicht verfügbar","unknown":"Nicht verfügbar","battery":"Batterie","since_motion":"Aktiv seit","since_clear":"Ruhig seit","motion_for":"Bewegung erkannt seit {time}","last_motion":"Letzte Bewegung vor {time}","illuminance":"Licht","temperature":"Temperatur","low":"Schwach","ok":"OK","glass_break":"Glasbruch","glass_recent":"Kürzlicher Glasbruch","glass_quiet":"Kein Glasbruch"},"es":{"name":"Sensor de movimiento","model_room":"Escena de habitación (por defecto)","model_aqara":"Sensor con soporte (tipo Aqara)","model_luminea":"Sensor plano (tipo Luminea)","model_wall":"Sensor de pared redondo","model_radar":"Sensor PIR + radar (tipo Tuya)","model_ceiling":"Sensor redondo de techo (3 posiciones)","background_image":"Foto de fondo (URL o ruta /local/…, solo modelos con foto del detector)","clear":"Sin movimiento","motion":"Movimiento detectado","recent":"Movimiento reciente","unavailable":"No disponible","unknown":"No disponible","battery":"Batería","since_motion":"Activo desde hace","since_clear":"En calma desde hace","motion_for":"Movimiento detectado desde hace {time}","last_motion":"Último movimiento hace {time}","illuminance":"Luz","temperature":"Temperatura","low":"Baja","ok":"OK","glass_break":"Rotura de cristal","glass_recent":"Rotura de cristal reciente","glass_quiet":"Sin rotura de cristal"},"fr":{"name":"Détecteur de mouvement","model_room":"Scène de pièce (défaut)","model_aqara":"Détecteur sur pied (type Aqara)","model_luminea":"Détecteur plat (type Luminea)","model_wall":"Détecteur mural rond","model_radar":"Détecteur PIR + radar (type Tuya)","model_ceiling":"Détecteur plafonnier rond (3 positions)","background_image":"Photo de fond (URL ou chemin /local/…, modèles photo du détecteur uniquement)","clear":"Aucun mouvement","motion":"Mouvement détecté","recent":"Mouvement récent","unavailable":"Indisponible","unknown":"Indisponible","battery":"Batterie","since_motion":"Actif depuis","since_clear":"Calme depuis","motion_for":"Mouvement détecté depuis {time}","last_motion":"Dernier mouvement il y a {time}","illuminance":"Luminosité","temperature":"Température","low":"Faible","ok":"OK","glass_break":"Bris de verre","glass_recent":"Bris de vitre récent","glass_quiet":"Aucun bris de vitre"},"hu":{"name":"Mozgásérzékelő","model_room":"Szobajelenet (alapértelmezett)","model_aqara":"Álló érzékelő (Aqara típus)","model_luminea":"Lapos érzékelő (Luminea típus)","model_wall":"Kerek fali érzékelő","model_radar":"PIR + radar érzékelő (Tuya típus)","model_ceiling":"Kerek mennyezeti érzékelő (3 pozíció)","background_image":"Háttérfotó (URL vagy /local/… útvonal, csak érzékelőfotós típusoknál)","clear":"Nincs mozgás","motion":"Mozgás észlelve","recent":"Friss mozgás","unavailable":"Nem elérhető","unknown":"Nem elérhető","battery":"Akkumulátor","since_motion":"Aktív ennyi ideje","since_clear":"Nyugalom ennyi ideje","motion_for":"Mozgás észlelve: {time} óta","last_motion":"Utolsó mozgás: {time} ezelőtt","illuminance":"Fény","temperature":"Hőmérséklet","low":"Alacsony","ok":"OK","glass_break":"Üvegtörés","glass_recent":"Nemrégi üvegtörés","glass_quiet":"Nincs üvegtörés"},"it":{"name":"Sensore di movimento","model_room":"Scena stanza (predefinito)","model_aqara":"Sensore da appoggio (tipo Aqara)","model_luminea":"Sensore piatto (tipo Luminea)","model_wall":"Sensore da parete rotondo","model_radar":"Sensore PIR + radar (tipo Tuya)","model_ceiling":"Sensore da soffitto rotondo (3 posizioni)","background_image":"Foto di sfondo (URL o percorso /local/…, solo modelli con foto del rilevatore)","clear":"Nessun movimento","motion":"Movimento rilevato","recent":"Movimento recente","unavailable":"Non disponibile","unknown":"Non disponibile","battery":"Batteria","since_motion":"Attivo da","since_clear":"Quiete da","motion_for":"Movimento rilevato da {time}","last_motion":"Ultimo movimento {time} fa","illuminance":"Luce","temperature":"Temperatura","low":"Scarica","ok":"OK","glass_break":"Rottura vetro","glass_recent":"Rottura vetro recente","glass_quiet":"Nessuna rottura vetro"},"nb":{"name":"Bevegelsessensor","model_room":"Romscene (standard)","model_aqara":"Stående sensor (Aqara-type)","model_luminea":"Flat sensor (Luminea-type)","model_wall":"Rund veggsensor","model_radar":"PIR- + radarsensor (Tuya-type)","model_ceiling":"Rund takmontert sensor (3 posisjoner)","background_image":"Bakgrunnsbilde (URL eller /local/… -sti, bare modeller med foto av detektoren)","clear":"Ingen bevegelse","motion":"Bevegelse registrert","recent":"Nylig bevegelse","unavailable":"Utilgjengelig","unknown":"Utilgjengelig","battery":"Batteri","since_motion":"Aktiv i","since_clear":"Rolig i","motion_for":"Bevegelse registrert i {time}","last_motion":"Siste bevegelse for {time} siden","illuminance":"Lys","temperature":"Temperatur","low":"Lav","ok":"OK","glass_break":"Glassbrudd","glass_recent":"Nylig glassbrudd","glass_quiet":"Ingen glassbrudd"},"nl":{"name":"Bewegingssensor","model_room":"Kamerscène (standaard)","model_aqara":"Staande sensor (Aqara-type)","model_luminea":"Platte sensor (Luminea-type)","model_wall":"Ronde wandsensor","model_radar":"PIR- + radarsensor (Tuya-type)","model_ceiling":"Ronde plafondsensor (3 posities)","background_image":"Achtergrondfoto (URL of pad /local/…, alleen modellen met detectorfoto)","clear":"Geen beweging","motion":"Beweging gedetecteerd","recent":"Recente beweging","unavailable":"Niet beschikbaar","unknown":"Niet beschikbaar","battery":"Batterij","since_motion":"Actief sinds","since_clear":"Rustig sinds","motion_for":"Beweging gedetecteerd gedurende {time}","last_motion":"Laatste beweging {time} geleden","illuminance":"Licht","temperature":"Temperatuur","low":"Laag","ok":"OK","glass_break":"Glasbreuk","glass_recent":"Recente glasbreuk","glass_quiet":"Geen glasbreuk"},"pl":{"name":"Czujnik ruchu","model_room":"Scena pokoju (domyślnie)","model_aqara":"Czujnik stojący (typ Aqara)","model_luminea":"Czujnik płaski (typ Luminea)","model_wall":"Okrągły czujnik ścienny","model_radar":"Czujnik PIR + radar (typ Tuya)","model_ceiling":"Okrągły czujnik sufitowy (3 pozycje)","background_image":"Zdjęcie tła (URL lub ścieżka /local/…, tylko modele ze zdjęciem czujnika)","clear":"Brak ruchu","motion":"Wykryto ruch","recent":"Niedawny ruch","unavailable":"Niedostępny","unknown":"Niedostępny","battery":"Bateria","since_motion":"Aktywny od","since_clear":"Spokój od","motion_for":"Ruch wykryty od {time}","last_motion":"Ostatni ruch {time} temu","illuminance":"Światło","temperature":"Temperatura","low":"Słaba","ok":"OK","glass_break":"Tłuczone szkło","glass_recent":"Niedawne stłuczenie szyby","glass_quiet":"Brak stłuczenia szyby"},"pt-BR":{"name":"Sensor de movimento","model_room":"Cena de cômodo (padrão)","model_aqara":"Sensor com suporte (tipo Aqara)","model_luminea":"Sensor plano (tipo Luminea)","model_wall":"Sensor de parede redondo","model_radar":"Sensor PIR + radar (tipo Tuya)","model_ceiling":"Sensor de teto redondo (3 posições)","clear":"Sem movimento","motion":"Movimento detectado","recent":"Movimento recente","unavailable":"Indisponível","unknown":"Indisponível","battery":"Bateria","since_motion":"Ativo há","since_clear":"Calmo há","motion_for":"Movimento detectado há {time}","last_motion":"Último movimento há {time}","illuminance":"Luminosidade","temperature":"Temperatura","low":"Fraca","ok":"OK","background_image":"Foto de fundo (URL ou caminho /local/…, apenas modelos com foto do detector)","glass_break":"Quebra de vidro","glass_recent":"Quebra de vidro recente","glass_quiet":"Sem quebra de vidro"},"pt-PT":{"name":"Sensor de movimento","model_room":"Cena de divisão (predefinição)","model_aqara":"Sensor com suporte (tipo Aqara)","model_luminea":"Sensor plano (tipo Luminea)","model_wall":"Sensor de parede redondo","model_radar":"Sensor PIR + radar (tipo Tuya)","model_ceiling":"Sensor de teto redondo (3 posições)","clear":"Sem movimento","motion":"Movimento detetado","recent":"Movimento recente","unavailable":"Indisponível","unknown":"Indisponível","battery":"Bateria","since_motion":"Ativo há","since_clear":"Calmo há","motion_for":"Movimento detetado há {time}","last_motion":"Último movimento há {time}","illuminance":"Luminosidade","temperature":"Temperatura","low":"Fraca","ok":"OK","background_image":"Foto de fundo (URL ou caminho /local/…, apenas modelos com foto do detector)","glass_break":"Quebra de vidro","glass_recent":"Quebra de vidro recente","glass_quiet":"Sem quebra de vidro"},"ro":{"name":"Senzor de mișcare","model_room":"Scenă cameră (implicit)","model_aqara":"Senzor pe suport (tip Aqara)","model_luminea":"Senzor plat (tip Luminea)","model_wall":"Senzor de perete rotund","model_radar":"Senzor PIR + radar (tip Tuya)","model_ceiling":"Senzor de tavan rotund (3 poziții)","background_image":"Fotografie de fundal (URL sau cale /local/…, doar modelele cu fotografie a detectorului)","clear":"Fără mișcare","motion":"Mișcare detectată","recent":"Mișcare recentă","unavailable":"Indisponibil","unknown":"Indisponibil","battery":"Baterie","since_motion":"Activ de","since_clear":"Liniștit de","motion_for":"Mișcare detectată de {time}","last_motion":"Ultima mișcare acum {time}","illuminance":"Lumină","temperature":"Temperatură","low":"Scăzută","ok":"OK","glass_break":"Geam spart","glass_recent":"Geam spart recent","glass_quiet":"Niciun geam spart"},"ru":{"name":"Датчик движения","model_room":"Сцена комнаты (по умолчанию)","model_aqara":"Датчик на подставке (типа Aqara)","model_luminea":"Плоский датчик (типа Luminea)","model_wall":"Круглый настенный датчик","model_radar":"PIR + радар датчик (типа Tuya)","model_ceiling":"Круглый потолочный датчик (3 положения)","background_image":"Фоновое фото (URL или путь /local/…, только для фото-моделей)","clear":"Нет движения","motion":"Обнаружено движение","recent":"Недавнее движение","unavailable":"Недоступно","unknown":"Недоступно","battery":"Батарея","since_motion":"Активно уже","since_clear":"Тихо уже","motion_for":"Движение {time}","last_motion":"Последнее движение {time} назад","illuminance":"Освещённость","temperature":"Температура","low":"Низкий","ok":"ОК","glass_break":"Разбитие стекла","glass_recent":"Недавно разбито стекло","glass_quiet":"Стекло цело"},"sr":{"name":"Сензор покрета","model_room":"Сцена просторије (подразумевано)","model_aqara":"Сензор на постољу (тип Aqara)","model_luminea":"Равни сензор (тип Luminea)","model_wall":"Округли зидни сензор","model_radar":"PIR + радар сензор (тип Tuya)","model_ceiling":"Округли плафонски сензор (3 положаја)","background_image":"Позадинска фотографија (URL или путања /local/…, само за моделе са фотографијом детектора)","clear":"Нема покрета","motion":"Откривен покрет","recent":"Недавни покрет","unavailable":"Недоступно","unknown":"Недоступно","battery":"Батерија","since_motion":"Активно већ","since_clear":"Мирно већ","motion_for":"Покрет се детектује већ {time}","last_motion":"Последњи покрет пре {time}","illuminance":"Светлост","temperature":"Температура","low":"Слабо","ok":"OK","glass_break":"Лом стакла","glass_recent":"Недавни лом стакла","glass_quiet":"Нема лома стакла"},"sr-Latn":{"name":"Senzor pokreta","model_room":"Scena prostorije (podrazumevano)","model_aqara":"Senzor na postolju (tip Aqara)","model_luminea":"Ravni senzor (tip Luminea)","model_wall":"Okrugli zidni senzor","model_radar":"PIR + radar senzor (tip Tuya)","model_ceiling":"Okrugli plafonski senzor (3 položaja)","background_image":"Pozadinska fotografija (URL ili putanja /local/…, samo za modele sa fotografijom detektora)","clear":"Nema pokreta","motion":"Otkriven pokret","recent":"Nedavni pokret","unavailable":"Nedostupno","unknown":"Nedostupno","battery":"Baterija","since_motion":"Aktivno već","since_clear":"Mirno već","motion_for":"Pokret se detektuje već {time}","last_motion":"Poslednji pokret pre {time}","illuminance":"Svetlost","temperature":"Temperatura","low":"Slabo","ok":"OK","glass_break":"Lom stakla","glass_recent":"Nedavni lom stakla","glass_quiet":"Nema loma stakla"},"sv":{"name":"Rörelsesensor","model_room":"Rumsscen (standard)","model_aqara":"Stående sensor (Aqara-typ)","model_luminea":"Platt sensor (Luminea-typ)","model_wall":"Rund väggsensor","model_radar":"PIR + radarsensor (Tuya-typ)","model_ceiling":"Rund takgivare (3 lägen)","background_image":"Bakgrundsfoto (URL eller /local/…-sökväg, endast fotomodeller för detektorer)","clear":"Ingen rörelse","motion":"Rörelse upptäckt","recent":"Nylig rörelse","unavailable":"Otillgänglig","unknown":"Otillgänglig","battery":"Batteri","since_motion":"Aktiv i","since_clear":"Lugn i","motion_for":"Rörelse upptäckt i {time}","last_motion":"Senaste rörelse för {time} sedan","illuminance":"Ljus","temperature":"Temperatur","low":"Låg","ok":"OK","glass_break":"Glaskross","glass_recent":"Nyligen glaskross","glass_quiet":"Ingen glaskross"},"tr":{"name":"Hareket sensörü","model_room":"Oda sahnesi (varsayılan)","model_aqara":"Ayaklı sensör (Aqara tipi)","model_luminea":"Düz sensör (Luminea tipi)","model_wall":"Yuvarlak duvar sensörü","model_radar":"PIR + radar sensörü (Tuya tipi)","model_ceiling":"Yuvarlak tavan sensörü (3 konum)","background_image":"Arka plan fotoğrafı (URL veya /local/… yolu, yalnızca fotoğraf modelleri)","clear":"Hareket yok","motion":"Hareket algılandı","recent":"Yakın zamanda hareket","unavailable":"Kullanılamıyor","unknown":"Kullanılamıyor","battery":"Pil","since_motion":"Etkinlik süresi","since_clear":"Sakinlik süresi","motion_for":"{time} süredir hareket algılanıyor","last_motion":"Son hareket {time} önce","illuminance":"Işık","temperature":"Sıcaklık","low":"Düşük","ok":"Tamam","glass_break":"Cam kırılması","glass_recent":"Yakın zamanda cam kırılması","glass_quiet":"Cam kırılması yok"},"uk":{"name":"Датчик руху","model_room":"Кімната (типово)","model_aqara":"Датчик на підставці (типу Aqara)","model_luminea":"Плаский датчик (типу Luminea)","model_wall":"Круглий настінний датчик","model_radar":"Датчик PIR + радар (типу Tuya)","model_ceiling":"Круглий стельовий датчик (3 положення)","background_image":"Фонове фото (URL або шлях /local/…, лише для моделей з фото датчика)","clear":"Руху немає","motion":"Виявлено рух","recent":"Нещодавно був рух","unavailable":"Недоступно","unknown":"Недоступно","battery":"Батарея","since_motion":"Рух триває","since_clear":"Тихо вже","motion_for":"Рух уже {time}","last_motion":"Останній рух {time} тому","illuminance":"Освітленість","temperature":"Температура","low":"Низький","ok":"ОК","glass_break":"Розбиття скла","glass_recent":"Нещодавно розбито скло","glass_quiet":"Скло ціле"}};

  const CSS = `
:host{display:block;height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{position:relative;display:block;padding:10px 12px 12px;overflow:hidden;--ms-ok:var(--appliance-ok-color,#43a047);--ms-alert:var(--appliance-alert-color,#e53935);--ms-cold:var(--appliance-cold-color,#4a90d9);--ms-c:var(--ms-ok)}
ha-card.motion{--ms-c:var(--ms-alert)}ha-card.recent{--ms-c:var(--ms-cold)}ha-card.unavailable,ha-card.unknown{--ms-c:#8a929a}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;white-space:nowrap;background:color-mix(in srgb,var(--ms-c) 22%,transparent);color:var(--ms-c)}
svg{display:block;width:100%;max-width:calc(360px * var(--illus-scale,1));height:auto;margin:8px auto 0;border-radius:10px;cursor:pointer;overflow:visible}
.line{min-height:0;margin-top:6px;text-align:center;font-size:12px;font-weight:600;color:var(--ms-c)}.line:empty{display:none}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:6px;margin-top:8px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}
.tile.hide{display:none}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.bad .v{color:var(--ms-alert)}
/* ---- illustration ---- */
.arc{fill:none;stroke:#2ea88a;stroke-linecap:round;vector-effect:non-scaling-stroke;transform-box:view-box;transform-origin:108px 54px;opacity:0;animation:msarc var(--p) ease-out infinite}
ha-card{--p:4.8s}ha-card.motion{--p:1.15s}ha-card.recent{--p:6s}
.motion .arc{stroke:#e53935;animation-name:msarcm}
.unavailable .arc,.unknown .arc{display:none}
.a1{animation-delay:0s}.a2{animation-delay:calc(var(--p) * -.2)}.a3{animation-delay:calc(var(--p) * -.4)}.a4{animation-delay:calc(var(--p) * -.6)}.a5{animation-delay:calc(var(--p) * -.8)}
@keyframes msarc{0%{transform:scale(1);opacity:.55;stroke-width:2}100%{transform:scale(var(--sc,8.4));opacity:0;stroke-width:6}}
@keyframes msarcm{0%{transform:scale(1);opacity:.95;stroke-width:2.6}100%{transform:scale(var(--sc,8.4));opacity:0;stroke-width:8}}
.alertglow{fill:url(#msglow);opacity:0}.motion .alertglow{animation:mspulse 1.1s ease-in-out infinite}
.lensglow{fill:var(--ms-alert);opacity:0}.motion .lensglow{animation:mslens .7s ease-in-out infinite}
.led{fill:var(--ms-c);filter:drop-shadow(0 0 3px var(--ms-c))}.motion .led{animation:msblink .5s steps(2,jump-none) infinite}
.fig{opacity:0;transition:opacity .4s}.motion .fig{opacity:1}
.bat{opacity:0}.lowbat .bat{opacity:1;animation:msblink 1.6s infinite}
.unavailable svg{filter:grayscale(.8) opacity(.6)}
.noanim *{animation:none!important;transition:none!important}.noanim .motion .arc,.noanim.motion .arc{display:none}
@keyframes mspulse{0%,100%{opacity:.35}50%{opacity:.9}}
@keyframes msblink{50%{opacity:.2}}
@keyframes mslens{0%,100%{opacity:.2}50%{opacity:.55}}
`;

  // ---- décor fixe : pièce, déco, détecteur ----
  const wl = (x, f) => { const t = 16 + x * 20 / 84, b = 186 - x * 16 / 84; return t + f * (b - t); };      // mur de gauche : x, fraction de hauteur → y
  const wr = (x, f) => { const t = 36 - (x - 84) * 24 / 156, b = 170 + (x - 84) * 14 / 156; return t + f * (b - t); }; // mur de droite
  const quad = (fn, x0, f0, x1, f1) => `${x0},${fn(x0, f0).toFixed(1)} ${x1},${fn(x1, f0).toFixed(1)} ${x1},${fn(x1, f1).toFixed(1)} ${x0},${fn(x0, f1).toFixed(1)}`;
  const arcPath = (r, a) => { const cx = 108, cy = 54, k = a * Math.PI / 180; return `M${(cx + r * Math.cos(-k)).toFixed(1)} ${(cy + r * Math.sin(-k)).toFixed(1)}A${r} ${r} 0 0 1 ${(cx + r * Math.cos(k)).toFixed(1)} ${(cy + r * Math.sin(k)).toFixed(1)}`; };

  const SCENE = `<defs><clipPath id="msclip"><rect width="240" height="200" rx="10"/></clipPath>
    <linearGradient id="mswl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bdb3a3"/><stop offset="1" stop-color="#aaa090"/></linearGradient>
    <linearGradient id="mswr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ddd6ca"/><stop offset="1" stop-color="#cfc7ba"/></linearGradient>
    <radialGradient id="mslens" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#dfe3e8"/><stop offset="1" stop-color="#aab2bb"/></radialGradient>
    <radialGradient id="msglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#e53935" stop-opacity=".30"/><stop offset=".6" stop-color="#e53935" stop-opacity=".12"/><stop offset="1" stop-color="#e53935" stop-opacity="0"/></radialGradient>
    <linearGradient id="msbeam" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#ffd24d" stop-opacity=".55"/><stop offset="1" stop-color="#ffd24d" stop-opacity="0"/></linearGradient>
    <linearGradient id="msbl1" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#2c6a46"/><stop offset="1" stop-color="#5aa874"/></linearGradient>
    <linearGradient id="msbl2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#255a3b"/><stop offset="1" stop-color="#3f8a5c"/></linearGradient>
    <linearGradient id="mspot" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9d0c2"/><stop offset=".45" stop-color="#f4efe6"/><stop offset="1" stop-color="#d0c7b9"/></linearGradient></defs>`;

  const room = () => {
    let g = '<g clip-path="url(#msclip)"><rect width="240" height="200" fill="#1c2430"/>';
    g += '<polygon points="0,16 84,36 84,170 0,186" fill="url(#mswl)"/><polygon points="84,36 240,12 240,184 84,170" fill="url(#mswr)"/>';
    g += '<polygon points="0,0 240,0 240,12 84,36 0,16" fill="#faf8f4"/><polygon points="0,16 84,36 240,12 240,16 84,41 0,21" fill="#e4ded4"/>';
    g += '<polygon points="0,186 84,170 240,184 240,200 0,200" fill="#7a5f48"/><polygon points="0,190 84,174 240,188 240,200 0,200" fill="#6d5440"/><polygon points="0,186 84,170 240,184 240,189 84,175 0,191" fill="#f6f3ee"/>';
    g += '<line x1="84" y1="36" x2="84" y2="170" stroke="#8f8576" stroke-width="1.2" opacity=".55"/>';
    // cadres : un grand à gauche (paysage), deux petits à droite
    g += `<polygon points="${quad(wl, 12, .2, 60, .52)}" fill="#fdfcf9" stroke="#8a6f52" stroke-width="2.4"/>`;
    g += `<polygon points="${quad(wl, 17, .25, 55, .47)}" fill="#8fb7c9"/><polygon points="${quad(wl, 17, .38, 55, .47)}" fill="#5f8f6a"/><polygon points="${quad(wl, 17, .33, 36, .47)}" fill="#7fa57a"/><circle cx="46" cy="${wl(46, .31).toFixed(1)}" r="3.6" fill="#f2c14e"/>`;
    g += `<polygon points="${quad(wr, 132, .14, 164, .34)}" fill="#fdfcf9" stroke="#6f5a46" stroke-width="2"/><polygon points="${quad(wr, 136, .18, 160, .30)}" fill="#d98b6a"/><polygon points="${quad(wr, 136, .25, 160, .30)}" fill="#b86a4e"/>`;
    g += `<polygon points="${quad(wr, 172, .20, 198, .38)}" fill="#fdfcf9" stroke="#6f5a46" stroke-width="2"/><polygon points="${quad(wr, 176, .24, 194, .34)}" fill="#6f98b3"/>`;
    // tapis, puis plante (sansevieria dans un pot crème) posée sur le parquet
    g += '<polygon points="60,196 150,190 232,196 120,199" fill="#c9604e" opacity=".5"/><polygon points="72,196.5 150,192 218,196.5 120,198.5" fill="#e3a07f" opacity=".5"/>';
    g += '<g transform="translate(0 13)"><ellipse cx="38" cy="179.5" rx="20" ry="3.2" fill="#000" opacity=".22"/>';
    [[-10, -24, -8, 112, 3.2], [-5, -14, -3, 104, 3.6], [0, -6, 2, 100, 3.8], [5, 6, 7, 108, 3.4], [10, 18, 13, 116, 3], [-12, -30, -17, 126, 2.6], [13, 26, 21, 128, 2.6]].forEach(([bx, mx, tx, ty, w], i) => {
      const cx = 38 + bx * .5, my = (152 + ty) / 2, tcx = 38 + tx;
      g += `<path d="M${cx - w} 153 Q${38 + mx - w} ${my} ${tcx} ${ty} Q${38 + mx + w} ${my} ${cx + w} 153Z" fill="${i % 2 ? 'url(#msbl2)' : 'url(#msbl1)'}" stroke="#c9d86b" stroke-width=".8" stroke-linejoin="round"/><path d="M${cx} 152 Q${38 + mx} ${my} ${tcx} ${ty + 4}" fill="none" stroke="#8fc08a" stroke-width=".7" opacity=".7"/>`;
    });
    g += '<path d="M24 153 H52 L49 176 Q38 181 27 176Z" fill="url(#mspot)"/><ellipse cx="38" cy="153" rx="14" ry="3.4" fill="#f7f3eb"/><ellipse cx="38" cy="153.4" rx="12" ry="2.4" fill="#3a2f27"/><path d="M26 160 H50" stroke="#d6cdbf" stroke-width="1.2" opacity=".8"/></g>';
    // ambiance rouge pendant l'alerte, arcs de détection (animés en CSS)
    g += '<ellipse class="alertglow" cx="108" cy="54" rx="120" ry="95"/>';
    g += [12, 12, 12, 12, 12].map((r, i) => `<path class="arc a${i + 1}" d="${arcPath(r, 36)}"/>`).join('');
    g += '<g class="fig" id="msfig"></g>';
    // détecteur : boîtier blanc, lentille, voyant, pile
    g += '<ellipse cx="97" cy="47" rx="14" ry="22" fill="#000" opacity=".18" transform="translate(4 4)"/>';
    g += '<rect x="88" y="34" width="20" height="30" rx="5" fill="#f7f8fa" stroke="#c9ced5" stroke-width="1"/><rect x="88" y="34" width="20" height="30" rx="5" fill="none" stroke="#fff" stroke-width=".8" opacity=".8"/>';
    g += '<circle cx="98" cy="46" r="6.2" fill="url(#mslens)" stroke="#a5adb6" stroke-width=".8"/><circle cx="98" cy="46" r="3.6" fill="none" stroke="#c4cad1" stroke-width=".6"/><circle class="lensglow" cx="98" cy="46" r="6"/>';
    g += '<circle class="led" cx="98" cy="57" r="1.9"/>';
    g += '<g class="bat" transform="translate(206 8)"><rect x="0" y="0" width="22" height="12" rx="2" fill="none" stroke="#ffa000" stroke-width="2"/><rect x="22" y="3" width="3" height="6" fill="#ffa000"/><path d="M3 3h4v6H3z" fill="#ffa000"/></g></g>';
    return g;
  };

  // silhouette : membres en traits épais arrondis ; t = temps (s) pour la marche
  const figure = (x, fy, t, col) => {
    const sw = Math.sin(t * 5) * 9, bob = Math.abs(Math.sin(t * 5)) * -2, lean = 6 + Math.sin(t * 5) * 2;
    const hip = [x, fy - 52 + bob], sh = [x + lean, fy - 96 + bob], hd = [x + lean + 4, fy - 109 + bob];
    const f = (n) => n.toFixed(1), P = (a) => `${f(a[0])} ${f(a[1])}`;
    const leg = (k, s) => { const kn = [x + k * 5 + s * .5, fy - 26], ft = [x + k * 8 + s, fy - 1]; return `<path d="M${P(hip)}L${P(kn)}L${P(ft)}" stroke-width="11"/><path d="M${P(ft)}l9 0" stroke-width="7"/>`; };
    const hnd = [sh[0] - 28 + sw * .4, sh[1] + 8];
    const armF = `<path d="M${P([sh[0], sh[1] + 4])}L${P([sh[0] - 13, sh[1] + 18])}L${P(hnd)}" stroke-width="8"/><rect x="${f(hnd[0] - 14)}" y="${f(hnd[1] - 3)}" width="16" height="6" rx="2" stroke="none" transform="rotate(-8 ${f(hnd[0])} ${f(hnd[1])})"/>`;
    const armB = `<path d="M${P([sh[0] + 2, sh[1] + 4])}L${P([sh[0] + 20, sh[1] + 22])}L${P([sh[0] + 30 - sw * .3, sh[1] + 44])}" stroke-width="8"/><ellipse cx="${f(sh[0] + 31 - sw * .3)}" cy="${f(sh[1] + 54)}" rx="9" ry="8" stroke="none"/>`;
    return `<g fill="${col}" stroke="${col}" stroke-linecap="round" stroke-linejoin="round">${leg(-1, -sw)}${leg(1, sw)}<path d="M${P(hip)}L${P(sh)}" stroke-width="24"/>${armB}${armF}<circle cx="${f(hd[0])}" cy="${f(hd[1])}" r="9.5" stroke="none"/></g>`;
  };
  // silhouette sur le parquet, son ombre sur le mur (pieds à la plinthe), faisceau de la lampe de poche
  const actors = (t) => {
    const x = 168 + Math.sin(t * .9) * 16, fy = 193;
    return `<g opacity=".22" transform="translate(${(x * .28 + 44).toFixed(1)} -10) skewX(-34) scale(.98 .96)">${figure(x * .8 + 10, 178, t, '#000')}</g>`
      + `<ellipse cx="${(x + 2).toFixed(1)}" cy="${fy + 1.5}" rx="24" ry="3.4" fill="#000" opacity=".3"/>`
      + `<polygon points="${(x - 40).toFixed(0)},${fy - 87} 96,${fy - 135} 96,${fy - 40}" fill="url(#msbeam)" opacity="${(.7 + .2 * Math.sin(t * 7)).toFixed(2)}"/>${figure(x, fy, t, '#0b0d10')}`;
  };


  // Modèles « photo » : détecteurs détourés posés sur un mur uni ; fx / fy = position de la lentille (et du voyant) dans la photo, en fraction de sa taille.
  const MODELS = {
    room: null,
    aqara: { img: window.__acImg("motion-sensor",0), w: 240, h: 576, x: 89, y: 30, dw: 62, dh: 148, lens: [.51, .22], led: [.315, .07], floor: true, sc: 7 },
    luminea: { img: window.__acImg("motion-sensor",1), w: 199, h: 466, x: 90, y: 24, dw: 60, dh: 140, lens: [.34, .48], led: [.34, .88], sc: 7 },
    wall: { img: window.__acImg("motion-sensor",2), w: 350, h: 292, x: 55, y: 38, dw: 130, dh: 108, lens: [.82, .71], led: null, sc: 7 },
    radar: { img: window.__acImg("motion-sensor",3), w: 240, h: 387, x: 83, y: 30, dw: 74, dh: 120, lens: [.77, .21], led: null, sc: 7 },
    ceiling_top: { img: window.__acImg("motion-sensor",4), w: 320, h: 272, x: 60, y: 50, dw: 120, dh: 102, lens: [0.49, 0.77], led: null, sc: 7 },
    ceiling_left: { img: window.__acImg("motion-sensor",5), w: 266, h: 316, x: 65, y: 35, dw: 109, dh: 130, lens: [0.21, 0.51], led: null, sc: 7 },
    ceiling_right: { img: window.__acImg("motion-sensor",6), w: 268, h: 316, x: 65, y: 35, dw: 109, dh: 130, lens: [0.79, 0.51], led: null, sc: 7 },
  };
  // détecteur photo détouré, sans décor : seules les ondes de détection, la lueur, le voyant et la pile l'accompagnent
  const photoScene = (M) => {
    const lx = M.x + M.lens[0] * M.dw, ly = M.y + M.lens[1] * M.dh;
    let g = `<g><ellipse class="alertglow" cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" rx="110" ry="100"/>`;
    g += '<g class="fig" id="msfig"></g>';
    g += [0, 1, 2, 3, 4].map((i) => `<circle class="arc a${i + 1}" cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="9" style="transform-origin:${lx.toFixed(1)}px ${ly.toFixed(1)}px;--sc:${M.sc}"/>`).join('');
    g += `<image href="${M.img}" x="${M.x}" y="${M.y}" width="${M.dw}" height="${M.dh}"/>`;
    g += `<circle class="lensglow" cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="${Math.max(5, M.dw * .11)}"/>`;
    if (M.led) g += `<circle class="led" cx="${(M.x + M.led[0] * M.dw).toFixed(1)}" cy="${(M.y + M.led[1] * M.dh).toFixed(1)}" r="1.9"/>`;
    g += '<g class="bat" transform="translate(206 8)"><rect x="0" y="0" width="22" height="12" rx="2" fill="none" stroke="#ffa000" stroke-width="2"/><rect x="22" y="3" width="3" height="6" fill="#ffa000"/><path d="M3 3h4v6H3z" fill="#ffa000"/></g></g>';
    return g;
  };

  // position (top / left / right) : colle le détecteur au bord correspondant de l'image de fond au lieu du milieu (le variant gauche / droite du modèle ceiling reste choisi par position)
  const placed = (M, pos) => {
    if (!M || !['top', 'left', 'right'].includes(pos)) return M;
    const o = { ...M }, pad = 8;
    if (pos === 'left') o.x = pad; else if (pos === 'right') o.x = 240 - M.dw - pad; else o.y = pad;
    return o;
  };

  // background_image : photo de la pièce derrière un détecteur « photo » (URL http(s), /local/…, /api/… ou data:image) ;
  // recadrée pour remplir la carte, avec les mêmes coins arrondis que l'illustration
  const bgImage = (u) => {
    u = typeof u === 'string' ? u.trim() : '';
    if (!/^(https?:\/\/|\/|data:image\/)/i.test(u) || /^\/\//.test(u)) return '';
    return `<g clip-path="url(#msclip)"><image href="${u.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')}" width="240" height="200" preserveAspectRatio="xMidYMid slice"/></g>`;
  };

  /* Ring detectors (model: ring_…): the lens glows and sends waves while something moves, stays blue while the movement is recent. fx: what else the event shows */
  const RK = window.applianceRing || { css: '', models: () => [], finish: () => [], fields: () => [], label: (n) => n }; // card-helpers périmé (cache)
  // Mailbox Sensor with its antenna under the sticker, straight from the front, sizes of the data sheet (sensor 65 x 62 mm, antenna 65 x 65 mm); the cable is drawn shorter
  const MAILBOX = (F, S) => {
    const w = F.a === '#ffffff', c = (a, b) => (w ? a : b), oct = (h, k = h * .414) => `M${173 - k} ${64 - h}H${173 + k}L${173 + h} ${64 - k}V${64 + k}L${173 + k} ${64 + h}H${173 - k}L${173 - h} ${64 + k}V${64 - k}Z`;
    const cable = 'M66 110C78 146 100 173 124 173S166 150 172 110';
    return `<defs><filter id="rkms" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3.4"/></filter><filter id="rkmb" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="2.2"/></filter><linearGradient id="rkma" x1=".1" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="${c('#ffffff', '#343538')}"/><stop offset=".6" stop-color="${c('#f6f7f8', '#232426')}"/><stop offset="1" stop-color="${c('#e2e5e8', '#2f3032')}"/></linearGradient><linearGradient id="rkmp" x1=".2" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="${c('#fdfdfd', '#1f2022')}"/><stop offset="1" stop-color="${c('#f1f2f4', '#161718')}"/></linearGradient><radialGradient id="rkml" cx=".42" cy=".34" r=".72"><stop offset="0" stop-color="${c('#f3f4f7', '#eaf1f4')}"/><stop offset=".5" stop-color="${c('#c3c6cf', '#bccad1')}"/><stop offset=".85" stop-color="${c('#a3a8b2', '#95a6ae')}"/><stop offset="1" stop-color="${c('#878c97', '#6d7e87')}"/></radialGradient><clipPath id="rkmc"><rect x="22" y="18" width="88" height="93" rx="25"/></clipPath></defs>${S.halo(66, 64, 60, 62)}
      <path d="${cable}" transform="translate(1 3)" fill="none" stroke="#000" stroke-width="4" opacity=".22" filter="url(#rkmb)"/><path d="${cable}" fill="none" stroke="#8f5f48" stroke-width="3.8"/><path d="${cable}" fill="none" stroke="#d79f83" stroke-width="2.7"/><path d="${cable}" fill="none" stroke="#f6ddcf" stroke-width="1.3" stroke-dasharray="1.5 1.4"/>
      <rect x="22" y="18" width="88" height="93" rx="25" transform="translate(1 5)" fill="#000" opacity=".38" filter="url(#rkms)"/><rect x="22" y="19.4" width="88" height="93" rx="25" fill="${F.edge}"/><rect x="22" y="18" width="88" height="93" rx="25" fill="url(#rkma)"/>
      <g clip-path="url(#rkmc)"><rect x="22" y="18" width="88" height="93" rx="25" fill="none" stroke="${c('#b4bbc1', '#050506')}" stroke-width="5" opacity=".55" filter="url(#rkmb)"/><path d="M28 60V44Q28 24 48 23.5H76" fill="none" stroke="#fff" stroke-width="2.4" opacity="${c('.95', '.3')}" filter="url(#rkmb)"/></g><rect x="22" y="18" width="88" height="93" rx="25" fill="none" stroke="${F.edge}" stroke-width=".6"/>
      <rect x="35.6" y="34.6" width="60.8" height="59.8" rx="15.6" fill="none" stroke="${c('#fff', '#4b4c50')}" stroke-width="1.1" transform="translate(0 1)"/><rect x="35.6" y="34.6" width="60.8" height="59.8" rx="15.6" fill="url(#rkmp)" stroke="${c('#bdc2c7', '#020203')}" stroke-width="1"/>
      <circle cx="66" cy="58.6" r="12.4" fill="${c('#d9dce0', '#08090a')}"/><circle cx="66" cy="58" r="11.4" fill="url(#rkml)"/><path d="M58.6 54Q61 49.6 66 49" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" opacity=".8"/>${S.logo(c('#a9aeb4', '#d4d6d8'), 'translate(57.6 81.4) scale(.66)', 1.35)}<circle class="rk-eye" cx="66" cy="58" r="11.4"/>${S.waves(66, 58, 17)}
      <path d="${oct(47)}" transform="translate(1 5)" fill="#000" opacity=".38" filter="url(#rkms)"/><path d="${oct(47)}" transform="translate(0 1.4)" fill="${c('#a9b0b6', '#000')}"/><path d="${oct(47)}" fill="${c('#f0f2f3', '#222326')}" stroke="${c('#bfc5ca', '#111')}" stroke-width=".7" stroke-linejoin="round"/><path d="${oct(43.6)}" fill="#2a7f9f"/><path d="${oct(38.6)}" fill="#fff"/>
      <clipPath id="rkmo"><path d="${oct(37.4)}"/></clipPath><g clip-path="url(#rkmo)"><path d="M130 20H216V45H130Z" fill="#2a7f9f"/><path d="M130 82H216V108H130Z" fill="#2a2b2e"/></g>${S.logo('#3a3c40', 'translate(150.6 53.4) scale(1.76)', 1.3)}<circle cx="162.9" cy="48.1" r="1.9" fill="#1d8fc8"/>
      <g font-family="Verdana,system-ui,sans-serif" text-anchor="middle" fill="#fff"><text x="173" y="40" font-size="6.6" textLength="42" lengthAdjust="spacingAndGlyphs">Protected by</text><text x="173" y="87.4" font-size="4.2" font-weight="700" textLength="54" lengthAdjust="spacingAndGlyphs">Audio/Video Surveillance</text><text x="173" y="98.6" font-size="4.4" textLength="21" lengthAdjust="spacingAndGlyphs">ring.com</text></g>
      <g class="rk-mail"><rect x="99" y="122" width="48" height="32" rx="2.6" fill="#fdfdfc" stroke="#7d8892" stroke-width="1.3"/><path d="M100 123.4L123 141L146 123.4" fill="none" stroke="#7d8892" stroke-width="1.4" stroke-linejoin="round"/><path d="M100 153L115 136M146 153L131 136" stroke="#aab3bb" stroke-width="1"/></g>`;
  };
  // Smart Lighting Motion Sensor, 61 x 59 mm from the front: the same face as the Mailbox Sensor, with the grey-blue facet lens in a rim
  const LIGHTMO = (F, S) => {
    const w = F.a === '#ffffff', c = (a, b) => (w ? a : b), box = (o = '') => `<rect x="42" y="14" width="156" height="162" rx="45" ${o}/>`, pan = (o = '') => `<rect x="67" y="43.6" width="106" height="104" rx="27" ${o}/>`, g = (id, ...st) => `<linearGradient id="${id}" x1=".15" y1="0" x2=".75" y2="1">${st.map(([p, k]) => `<stop offset="${p}" stop-color="${k}"/>`).join('')}</linearGradient>`;
    return `<defs>${g('rkla', [0, c('#ffffff', '#4a4b4f')], [.3, c('#fbfbfb', '#2c2d2f')], [.65, c('#f1f2f2', '#1b1c1d')], [1, c('#dcdfe1', '#0e0f10')])}${g('rklr', [0, c('#c5c9cc', '#060607')], [.45, c('#dfe2e4', '#1c1d1f')], [1, c('#ffffff', '#6d6f73')])}${g('rklp', [0, c('#f7f8f8', '#121314')], [.5, c('#f4f5f5', '#1e1f21')], [1, c('#eff0f1', '#38393c')])}<radialGradient id="rkll" cx=".42" cy=".32" r=".74"><stop offset="0" stop-color="#f4f8fb"/><stop offset=".4" stop-color="#c9d6df"/><stop offset=".8" stop-color="#93a7b5"/><stop offset="1" stop-color="#66798a"/></radialGradient><filter id="rkls" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter><filter id="rklt" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter><clipPath id="rklc">${box()}</clipPath></defs>${S.halo(120, 95, 108, 104)}
      ${box('transform="translate(1.5 6)" fill="#000" opacity=".4" filter="url(#rkls)"')}${box(`transform="translate(0 1.6)" fill="${c('#a9b0b6', '#000')}"`)}${box('fill="url(#rkla)"')}<g clip-path="url(#rklc)">${box(`fill="none" stroke="${c('#a7aeb4', '#000')}" stroke-width="9" opacity=".5" filter="url(#rklt)"`)}<path d="M52 92V60Q52 24 88 23H150" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="${c('.95', '.34')}" filter="url(#rklt)"/></g>${box(`fill="none" stroke="${c('#c2c8cd', '#37383b')}" stroke-width=".7"`)}
      <rect x="62.4" y="39" width="115.2" height="113.2" rx="31" fill="url(#rklr)"/>${pan(`transform="translate(0 .8)" fill="none" stroke="${c('#fff', '#58595d')}" stroke-width="1.3"`)}${pan(`fill="url(#rklp)" stroke="${c('#b9bfc4', '#000')}" stroke-width="1"`)}
      <circle cx="120" cy="84.6" r="21.6" fill="${c('#fff', '#000')}"/><circle cx="120" cy="83.7" r="21.4" fill="${c('#a4abb1', '#0b0c0d')}"/><circle cx="120" cy="83.7" r="19.8" fill="url(#rkll)"/><path d="M120 77.4L125.4 80.5V86.9L120 90L114.6 86.9V80.5ZM120 77.4V70.6M125.4 80.5L131.4 77M125.4 86.9L131.4 90.4M120 90V96.8M114.6 86.9L108.6 90.4M114.6 80.5L108.6 77M120 70.6L131.4 77V90.4L120 96.8L108.6 90.4V77ZM120 70.6L115.4 64.6M120 70.6L125 64.6M131.4 77L138.4 75.8M131.4 77L132.6 69M131.4 90.4L138.4 91.6M131.4 90.4L132.6 98.6M120 96.8L125 102.8M120 96.8L115.4 102.8M108.6 90.4L107.4 98.6M108.6 90.4L101.6 91.6M108.6 77L101.6 75.8M108.6 77L107.4 69" fill="none" stroke="#6f8597" stroke-width=".8" opacity=".62"/><path d="M105.6 78.4A15.6 15.6 0 0 1 119 68" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>
      ${S.logo(c('#a3a8ad', '#b9bbbe'), 'translate(105.6 126) scale(1.13)', 1.2)}<circle class="rk-eye" cx="120" cy="83.7" r="19.8"/>${S.waves(120, 83.7, 30)}`;
  };
  // shared by the three Alarm sensors below: shadows, and the glow of the lens while it sees something
  const lg = (id, x1, y1, x2, y2, ...st) => `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${st.map(([p, k]) => `<stop offset="${p}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const SOFT = '<filter id="rkns" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter><filter id="rknt" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.6"/></filter><radialGradient id="rkng"><stop offset="0" stop-color="var(--rk-c)"/><stop offset=".45" stop-color="var(--rk-c)" stop-opacity=".8"/><stop offset="1" stop-color="var(--rk-c)" stop-opacity=".22"/></radialGradient>';
  const cast = (o, e) => `${o('transform="translate(1.5 6)" fill="#000" opacity=".4" filter="url(#rkns)"')}${o(`transform="translate(0 1.6)" fill="${e}"`)}`;
  // Alarm Motion Detector (2nd Gen), 66 x 66 mm: domed lens of .79 of the width, name top left, button bottom right
  const MOTION2 = (F, S) => {
    const box = (o) => `<rect x="42" y="16" width="156" height="156" rx="22" ${o}/>`, eye = (o) => `<circle cx="120" cy="94.5" r="61.8" ${o}/>`;
    return `<defs>${SOFT}${lg('rkna', .8, 0, .25, 1, [0, '#ffffff'], [.45, '#f9fafa'], [1, '#e2e5e7'])}${lg('rknb', .75, .1, .3, 1, [0, '#ffffff'], [.4, '#f5f6f7'], [.75, '#dfe2e5'], [1, '#e9ebed'])}${lg('rknc', .85, 0, .15, 1, [0, '#dfe3e6'], [.5, '#c3c9ce'], [1, '#9fa7ae'])}<radialGradient id="rknd" cx=".42" cy=".3" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><clipPath id="rkne">${box('')}</clipPath></defs>${S.halo(120, 94, 106, 104)}${cast(box, '#a9b0b6')}${box('fill="url(#rkna)"')}<g clip-path="url(#rkne)">${box('fill="none" stroke="#aeb5bb" stroke-width="5" opacity=".4" filter="url(#rknt)"')}</g>${box('fill="none" stroke="#c5cbd0" stroke-width=".7"')}
      ${eye('fill="none" stroke="#fff" stroke-width="1.4" transform="translate(.5 .9)"')}${eye('fill="url(#rknb)"')}${eye('fill="url(#rknd)"')}${eye('fill="none" stroke="url(#rknc)" stroke-width=".8"')}${S.logo('#a8adb1', 'translate(53 27.4) scale(1.02)', 1.15)}
      <circle cx="176.8" cy="151.3" r="12.3" fill="#f3f4f5" stroke="#d5dade" stroke-width=".8"/><path d="M165 154.6A12.2 12.2 0 0 0 188.4 155" fill="none" stroke="#fff" stroke-width="1.1"/><circle cx="176.8" cy="151.3" r="9.4" fill="#f1f2f4" stroke="#c3c9ce" stroke-width=".8"/><path d="M168.2 147.8A9.4 9.4 0 0 1 180 142.5" fill="none" stroke="#aab1b7" stroke-width=".7"/><circle class="rk-eye" cx="120" cy="94.5" r="61.3" style="fill:url(#rkng)"/>${S.waves(120, 94.5, 38)}`;
  };
  // Alarm Motion Detector (1st Gen), 62 x 90 mm: rounded front, matt window, loose cover below it with the name
  const MOTION1 = (F, S) => {
    const box = (o) => `<path d="M64 16.4Q64 15 66 14.7Q120 8.6 174 14.7Q176 15 176 16.4V177.6Q176 179 174 179.3Q120 185.4 66 179.3Q64 179 64 177.6Z" ${o}/>`, win = (o) => `<path d="M76.2 51.8Q120 49.4 163.8 51.8V125H76.2Z" ${o}/>`;
    return `<defs>${SOFT}${lg('rknf', 0, 0, 1, 0, [0, '#dcdfe2'], [.04, '#f1f2f3'], [.2, '#f8f9f9'], [.4, '#ffffff'], [.72, '#fafbfb'], [.93, '#eceef0'], [1, '#cfd4d8'])}${lg('rknh', 0, 0, 1, 0, [0, '#cfd3d7'], [.12, '#dadde0'], [.32, '#e8eaec'], [.5, '#f1f2f3'], [.66, '#e7e9eb'], [.86, '#d7dadd'], [1, '#cbcfd3'])}${lg('rknk', 0, 0, 0, 1, [0, '#8e979f'], [.06, '#c4cace'], [1, '#d3d7da'])}</defs>${S.halo(120, 97, 98, 104)}${cast(box, '#a9b0b6')}${box('fill="url(#rknf)" stroke="#c5cbd0" stroke-width=".7"')}<path d="M66 18.6Q120 11.4 174 18.6" fill="none" stroke="#fff" stroke-width="1.6" opacity=".95"/>
      <path d="M75.4 51V180M164.6 51V180" stroke="#d3d8dc" stroke-width=".8"/><path d="M76.4 126V180M165.6 126V180" stroke="#fff" stroke-width=".7"/>${win('fill="url(#rknh)" stroke="url(#rknk)" stroke-width="1.1"')}<path d="M77 53.4Q120 51 163 53.4" fill="none" stroke="#858e96" stroke-width="1.4" opacity=".4"/><path d="${Array.from({ length: 21 }, (_, i) => `M${80 + i * 4} 53.4V124.4`).join('')}" stroke="#fff" stroke-width=".6" opacity=".35"/><path d="M75.4 125.7H164.6" stroke="#fff" stroke-width="1.2"/>
      ${S.logo('#b4b9bd', 'translate(108.4 158.8) scale(1.02)', 1.15)}<rect class="rk-eye" x="76.6" y="52.6" width="86.8" height="71.8" style="fill:url(#rkng)"/>${S.waves(120, 88.4, 22)}`;
  };
  // Alarm Glass Break Sensor, 96 mm across: flat disc, microphone in the middle, name left, white ring right; the pane behind it is not part of it
  const GLASS = (F, S) => {
    const disc = (o) => `<circle cx="120" cy="98" r="72" ${o}/>`;
    return `<defs>${SOFT}${lg('rknm', .75, 0, .25, 1, [0, '#ffffff'], [.4, '#f6f7f7'], [1, '#e5e8ea'])}${lg('rknn', .8, 0, .2, 1, [0, '#ffffff'], [.5, '#dde1e4'], [1, '#a5adb3'])}<clipPath id="rkno">${disc('')}</clipPath></defs><g class="rk-pane"><rect x="26" y="7" width="188" height="182" rx="4"/><path class="rk-shine" d="M34 52L72 14M34 74L94 14M150 182L206 126M176 182L206 152"/><path class="rk-crack" d="M66 50L46 34L26 28M46 34L52 7M54 71L26 76M96 30L92 7M140 29L148 18L144 7M148 18L176 7M171 47L190 34L214 32M190 34L186 7M190 80L214 74M190 116L206 124L214 142M206 124L214 112M172 148L188 162L190 189M188 162L214 168M136 168L142 189M104 168L96 180L100 189M96 180L74 189M68 148L52 162L26 166M52 162L50 189M50 116L26 124"/></g>${S.halo(120, 98, 98)}
      ${cast(disc, '#a3abb2')}${disc('fill="url(#rknm)"')}<g clip-path="url(#rkno)">${disc('fill="none" stroke="#aeb5bb" stroke-width="3" opacity=".35" filter="url(#rknt)"')}</g><circle cx="120" cy="98" r="71.2" fill="none" stroke="url(#rknn)" stroke-width="1.6"/>${disc('fill="none" stroke="#c0c6cb" stroke-width=".5"')}
      ${S.logo('#b0b5b9', 'translate(65.6 93.8) scale(.8)', 1.2)}<circle cx="161.8" cy="98.7" r="7.1" fill="none" stroke="#c9cfd3" stroke-width="2.6"/><circle cx="161.8" cy="98" r="7.1" fill="none" stroke="#fff" stroke-width="1.7"/><circle cx="120" cy="98.5" r="2.9" fill="#fff"/><circle cx="120" cy="98" r="2.4" fill="#4b4e51"/><circle class="rk-eye" cx="120" cy="98" r="5.4"/>${S.waves(120, 98, 18)}`;
  };
  const RINGS = {
    ring_motion_2: { n: 'Alarm Motion Detector (2nd Gen)', f: ['white'], cls: 'rkr', draw: MOTION2 },
    ring_motion_1: { n: 'Alarm Motion Detector (1st Gen)', f: ['white'], cls: 'rkr', draw: MOTION1 },
    ring_glass_break: { n: 'Alarm Glass Break Sensor', f: ['white'], cls: 'rkr', glass: 1, draw: GLASS },
    ring_light_motion: { n: 'Smart Lighting Motion Sensor', f: ['white', 'black'], cls: 'rkr', draw: LIGHTMO },
    ring_mailbox: { n: 'Mailbox Sensor', f: ['white', 'black'], cls: 'rkr', draw: MAILBOX },
  };
  const RING_CSS = RK.css + `.motion .rkv{--rk-c:var(--ms-alert)}.recent .rkv{--rk-c:var(--ms-cold)}.rk-eye{fill:var(--rk-c);opacity:0;transition:opacity .4s}.motion .rk-eye{opacity:.7;animation:rkpulse .8s infinite}.recent .rk-eye{opacity:.4}
.motion .rk-w{opacity:.65;animation:rkwave 1.5s ease-out infinite}.motion .rk-halo{opacity:.9;animation:rkpulse 1.1s infinite}.recent .rk-halo{opacity:.35}
.rk-pane rect{fill:#7fb6d8;fill-opacity:.1;stroke:#8a929a;stroke-width:1.6;stroke-opacity:.4}.rk-pane path{fill:none;stroke:#a9cfe4;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.rk-shine{opacity:.4}.rk-crack{opacity:0;transition:opacity .15s}.motion .rk-crack{stroke:var(--ms-alert);opacity:.9}
.rk-mail{opacity:0;transform:translateY(-6px);transition:opacity .4s,transform .4s}.motion .rk-mail{opacity:1;transform:none}`;

  const TILES = [['battery', 'mdi:battery', 'show_battery'], ['since', 'mdi:clock-outline', 'show_since'], ['lux', 'mdi:brightness-5', 'show_lux'], ['temp', 'mdi:thermometer', 'show_temp']];

  class ApplianceMotionSensorCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'battery temperature', entity: 'binary_sensor@motion;binary_sensor@occupancy;binary_sensor@presence', entity_illuminance: 'sensor@illuminance',
      };
    }
    get _config() { return this._c; } // nom standard lu par card-mod
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {}), dc = (i) => (hass.states[i].attributes || {}).device_class;
      const m = ids.find((i) => i.startsWith('binary_sensor.') && ['motion', 'occupancy', 'presence'].includes(dc(i))) || '';
      const dev = m.split('.')[1]?.replace(/_(motion|occupancy|presence)$/, '') || '\u0000';
      const f = (cls) => ids.find((i) => i.startsWith('sensor.') && dc(i) === cls && i.includes(dev)) || '';
      return { entity: m, entity_battery: f('battery'), entity_illuminance: f('illuminance'), entity_temperature: f('temperature') };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object' || (!c.entity && !(c.device && c.device.length))) throw new Error('entity is required');
      this._c = { model: 'room', recent_motion_minutes: 10, battery_low: 20, show_status: true, show_battery: true, show_since: true, show_lux: true, show_temp: true, ...c };
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 6; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }
    disconnectedCallback() { this._stop(); }
    connectedCallback() { if (this._built && this._motion) this._play(); }

    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _t(k) { return (T[this._lang()] || {})[k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _st(id) { return id && this._hass.states[id]; }
    _ok(s) { return !!s && !/^(unavailable|unknown)$/i.test(String(s.state)); }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    _dur(s) {
      const t = s && Date.parse(s.last_changed); if (!t) return '--';
      const sec = Math.max(0, (Date.now() - t) / 1000);
      const [n, u] = sec < 60 ? [sec, 'second'] : sec < 3600 ? [sec / 60, 'minute'] : sec < 86400 ? [sec / 3600, 'hour'] : [sec / 86400, 'day'];
      try { return new Intl.NumberFormat(window.applianceLocale(this._c, this._hass, true), { style: 'unit', unitDisplay: 'short', unit: u, maximumFractionDigits: 0 }).format(Math.floor(n)); }
      catch (e) { return `${Math.floor(n)} ${u[0]}`; }
    }
    _num(s) { if (!this._ok(s)) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' }), pos = this._c.position, M = placed(MODELS[this._c.model === 'ceiling' ? 'ceiling_' + ({ left: 'right', right: 'left' }[pos] || 'top') : this._c.model] || null, this._c.model === 'room' ? '' : pos);
      const ring = RINGS[this._c.model]; this._photo = !!M || !!ring;
      root.innerHTML = `<style>${CSS}${ring ? RING_CSS + (ring.glass ? '' : '.line,.line:empty{display:block;height:16px;line-height:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}') : ''}</style><ha-card>
        <div class="head"><div class="title" id="mstitle"></div><div class="badge" id="msbadge"></div></div>
        ${ring ? RK.svg(this._c.name || this._t('name'), ring, this._c.finish) : `<svg viewBox="0 0 240 200" role="img" aria-label="${(this._c.name || this._t('name')).replace(/"/g, '')}">${SCENE}${M ? bgImage(this._c.background_image) + photoScene(M) : room()}</svg>`}
        <div class="line" id="msline"></div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more({ battery: this._c.entity_battery, since: this._c.entity, lux: this._c.entity_illuminance, temp: this._c.entity_temperature }[el.dataset.k])));
      this._root = root; this._card = root.querySelector('ha-card'); this._fig = root.getElementById('msfig'); this._figEls = null; this._figHtml = ''; this._built = true; this._motion = false;
    }

    // la silhouette marche en JavaScript, uniquement pendant un mouvement (sans animation : une pose figée)
    _play() {
      this._stop();
      if (this._photo) return; // modèles photo : pas de silhouette, seulement les ondes (CSS)
      const still = this._c.animations === false || matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (still) { this._paint(1.3); return; }
      const t0 = performance.now(), step = (now) => { this._paint((now - t0) / 1000 + 1.3); this._raf = requestAnimationFrame(step); };
      this._raf = requestAnimationFrame(step);
    }
    // une image de la silhouette : le balisage n'est construit qu'une fois ; ensuite (même structure à chaque image)
    // on ne recopie que les attributs qui ont changé sur les éléments existants, sans reconstruire le DOM
    _paint(t) {
      const html = actors(t);
      if (html === this._figHtml) return;
      this._figHtml = html;
      const tags = html.match(/<[a-z][^>]*>/gi) || [], els = this._figEls;
      if (!els || els.length !== tags.length) { this._fig.innerHTML = html; this._figEls = [...this._fig.querySelectorAll('*')]; return; }
      tags.forEach((tag, i) => {
        const el = els[i];
        for (const [, k, v] of tag.matchAll(/([\w:-]+)="([^"]*)"/g)) if (el.getAttribute(k) !== v) el.setAttribute(k, v);
      });
    }
    _stop() { cancelAnimationFrame(this._raf); this._raf = 0; }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card, s = this._st(c.entity);
      const raw = s ? String(s.state).toLowerCase() : 'unavailable', alive = this._ok(s), on = alive && /^(on|detected|motion|true|home)$/.test(raw);
      const mins = alive ? (Date.now() - Date.parse(s.last_changed)) / 60000 : 0;
      const recent = alive && !on && Number(c.recent_motion_minutes) > 0 && mins < Number(c.recent_motion_minutes);
      const st = !alive ? (raw === 'unknown' ? 'unknown' : 'unavailable') : on ? 'motion' : recent ? 'recent' : 'clear';
      const bS = this._st(c.entity_battery), bin = !!bS && /^binary_sensor\./.test(c.entity_battery), bat = !bin ? this._num(bS) : NaN;
      const low = bin ? this._ok(bS) && /^(on|true|low)$/i.test(bS.state) : isFinite(bat) && bat < Number(c.battery_low);
      card.className = `${st}${low ? ' lowbat' : ''}${c.animations === false ? ' noanim' : ''}`;
      r.getElementById('mstitle').textContent = c.name || this._t('name');
      const ring = RINGS[c.model];
      if (ring) window.applianceMarks(r.querySelector('.marks'), this._hass, [['link', c.entity], ['battery', c.entity_battery, RK.battery(this._hass, c)], ['tamper', c.entity_tamper], ['bypass', c.entity_bypass], ['tone', c.entity_chirp], ['comm', c.entity_info]]);
      const badge = r.getElementById('msbadge'); badge.textContent = this._t(ring && ring.glass ? { motion: 'glass_break', recent: 'glass_recent', clear: 'glass_quiet' }[st] || st : st); badge.style.display = c.show_status === false ? 'none' : '';
      r.getElementById('msline').textContent = ring && ring.glass ? '' : st === 'motion' ? this._t('motion_for').replace('{time}', this._dur(s)) : st === 'recent' ? this._t('last_motion').replace('{time}', this._dur(s)) : '';
      if (on !== this._motion) { this._motion = on; if (on) this._play(); else setTimeout(() => { if (!this._motion) this._stop(); }, 450); }
      // les tuiles : batterie, durée, luminosité, température
      const lS = this._st(c.entity_illuminance), tS = this._st(c.entity_temperature);
      const fmt = (x, n) => { try { return new Intl.NumberFormat(this._lang(), { maximumFractionDigits: n }).format(x); } catch (e) { return String(x); } };
      const unit = (e) => (e && e.attributes && e.attributes.unit_of_measurement) || '';
      const lx = this._num(lS), tp = this._num(tS);
      const V = {
        battery: [c.entity_battery, isFinite(bat) ? String(Math.round(bat)) : this._ok(bS) ? this._t(low ? 'low' : 'ok') : '--', isFinite(bat) ? '%' : '', low ? 'bad' : ''],
        since: [c.entity, this._dur(s), '', ''],
        lux: [c.entity_illuminance, isFinite(lx) ? fmt(lx, 0) : '--', isFinite(lx) ? (unit(lS) || 'lx') : '', ''],
        temp: [c.entity_temperature, isFinite(tp) ? fmt(tp, 1) : '--', isFinite(tp) ? unit(tS) : '', ''],
      };
      r.querySelector('.tile[data-k="battery"] ha-icon').setAttribute('icon', low ? 'mdi:battery-alert' : 'mdi:battery');
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`), [show, val, un, cls] = V[k];
        el.classList.toggle('hide', !show || c[opt] === false); el.classList.toggle('bad', cls === 'bad');
        el.querySelector('.lbl').textContent = k === 'since' ? this._l(on ? 'since_motion' : 'since_clear') : this._l(k === 'lux' ? 'illuminance' : k === 'temp' ? 'temperature' : k);
        const small = document.createElement('small'); small.textContent = un; el.querySelector('.v').replaceChildren(String(val), small);
      });
    }
  }
  collect(TAG, ApplianceMotionSensorCard);

  /* ---- éditeur visuel ---- */
  class ApplianceMotionSensorCardEditor extends HTMLElement {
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
      const bool = (name) => ({ name, selector: { boolean: {} }, default: true });
      const tr = { ...T.en, ...T[window.applianceLang(T, null, this._hass)] }; // repli par clé sur l'anglais
      this._form.hass = this._hass;
      this._form.data = this._c;
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'model', selector: { select: { mode: 'dropdown', options: [{ value: 'room', label: tr.model_room }, { value: 'aqara', label: tr.model_aqara }, { value: 'luminea', label: tr.model_luminea }, { value: 'wall', label: tr.model_wall }, { value: 'radar', label: tr.model_radar }, { value: 'ceiling', label: tr.model_ceiling }, ...RK.models(RINGS)] } } },
        ...RK.finish(RINGS, this._c),
        ...(['ceiling', 'aqara', 'luminea', 'wall', 'radar'].includes(this._c.model) ? [{ name: 'position', default: 'top', selector: { select: { mode: 'dropdown', options: [{ value: 'top', label: 'Dessus / Top' }, { value: 'left', label: 'Gauche / Left' }, { value: 'right', label: 'Droite / Right' }] } } }] : []),
        { name: 'entity', required: true, selector: { entity: { domain: 'binary_sensor' } } },
        { name: 'entity_battery', selector: { entity: { domain: ['sensor', 'binary_sensor'] } } },
        { name: 'battery_low', default: 20, selector: { number: { min: 1, max: 100, step: 1, mode: 'box', unit_of_measurement: '%' } } },
        ...(RINGS[this._c.model] ? RK.fields('tamper bypass chirp info') : []),
        { name: 'entity_illuminance', selector: { entity: { domain: 'sensor' } } },
        { name: 'entity_temperature', selector: { entity: { domain: 'sensor' } } },
        { name: 'background_image', selector: { text: {} } },
        { name: 'recent_motion_minutes', default: 10, selector: { number: { min: 0, max: 1440, step: 1, mode: 'box', unit_of_measurement: 'min' } } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('show_battery'), bool('show_since'), bool('show_lux'), bool('show_temp'), bool('animations')] },
      ];
      this._form.computeLabel = (s) => window.applianceEditorLabel(s.name === 'model' ? 'door_model' : RK.label(s.name), this._hass);
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
    }
  }
  collect(TAG + '-editor', ApplianceMotionSensorCardEditor);

  hiddenCards = hiddenCards || [];
  hiddenCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Détecteur de mouvement animé : coin de pièce, arcs de détection, silhouette qui marche, mouvement récent, batterie, luminosité, température.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/motion-sensor.md',
  });
})();

/* Carte « Détecteur de mouvement » — custom:appliance-motion-sensor-card
 * Coin de pièce en illustration à plat (murs greige, plafond, parquet, cadres, plante) avec un détecteur blanc fixé en haut du mur.
 * Entité binary_sensor (motion / occupancy / presence) :
 *   aucun mouvement   → voyant vert, arcs verts discrets qui balayent la pièce ;
 *   mouvement détecté → arcs rouges rapides, lentille et pièce qui rougeoient, silhouette avec lampe de poche qui marche sur le parquet,
 *                       son ombre sur le mur et « Mouvement détecté depuis X » ;
 *   mouvement récent  → pièce calme, voyant bleu, « Dernier mouvement il y a X » (pendant recent_minutes après la fin du mouvement).
 * Option model : « room » (scène ci-dessus) ou une photo détourée de détecteur (aqara, luminea, wall, radar), sans décor, avec ondes de détection
 * qui partent de la lentille.
 * Batterie facultative (capteur % ou binary_sensor « pile faible »), luminosité et température facultatives.
 * Les arcs, la lueur et le voyant sont animés en CSS ; seule la silhouette est animée en JavaScript, uniquement pendant un mouvement.
 */
(() => {
  const TAG = 'appliance-motion-sensor-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Motion sensor","model_room":"Room scene (default)","model_aqara":"Stand sensor (Aqara type)","model_luminea":"Flat sensor (Luminea type)","model_wall":"Round wall sensor","model_radar":"PIR + radar sensor (Tuya type)","model_ceiling":"Round ceiling sensor (3 positions)","background_image":"Background photo (URL or /local/… path, detector photo models only)","clear":"No motion","motion":"Motion detected","recent":"Recent motion","unavailable":"Unavailable","unknown":"Unavailable","battery":"Battery","since_motion":"Active for","since_clear":"Quiet for","motion_for":"Motion detected for {time}","last_motion":"Last motion {time} ago","illuminance":"Light","temperature":"Temperature","low":"Low","ok":"OK","glass_break":"Glass break","glass_recent":"Recent glass break","glass_quiet":"No glass break"},"cs":{"name":"Senzor pohybu","model_room":"Scéna místnosti (výchozí)","model_aqara":"Stojící senzor (typ Aqara)","model_luminea":"Plochý senzor (typ Luminea)","model_wall":"Kulatý nástěnný senzor","model_radar":"Senzor PIR + radar (typ Tuya)","model_ceiling":"Kulatý stropní senzor (3 polohy)","background_image":"Fotografie na pozadí (URL nebo cesta /local/…, jen modely s fotografií detektoru)","clear":"Žádný pohyb","motion":"Zjištěn pohyb","recent":"Nedávný pohyb","unavailable":"Nedostupné","unknown":"Nedostupné","battery":"Baterie","since_motion":"Aktivní","since_clear":"Klid","motion_for":"Pohyb zjištěn {time}","last_motion":"Poslední pohyb před {time}","illuminance":"Světlo","temperature":"Teplota","low":"Slabá","ok":"OK","glass_break":"Rozbití skla","glass_recent":"Nedávné rozbití skla","glass_quiet":"Sklo v pořádku"},"da":{"name":"Bevægelsessensor","model_room":"Rumscene (standard)","model_aqara":"Stående sensor (Aqara-type)","model_luminea":"Flad sensor (Luminea-type)","model_wall":"Rund vægsensor","model_radar":"PIR- + radarsensor (Tuya-type)","model_ceiling":"Rund loftsensor (3 positioner)","background_image":"Baggrundsfoto (URL eller /local/…-sti, kun fotomodeller af detektorer)","clear":"Ingen bevægelse","motion":"Bevægelse registreret","recent":"Nylig bevægelse","unavailable":"Utilgængelig","unknown":"Utilgængelig","battery":"Batteri","since_motion":"Aktiv i","since_clear":"Rolig i","motion_for":"Bevægelse registreret i {time}","last_motion":"Sidste bevægelse for {time} siden","illuminance":"Lys","temperature":"Temperatur","low":"Lavt","ok":"OK","glass_break":"Glasbrud","glass_recent":"Nyligt glasbrud","glass_quiet":"Intet glasbrud"},"de":{"name":"Bewegungsmelder","model_room":"Raumszene (Standard)","model_aqara":"Standmelder (Typ Aqara)","model_luminea":"Flacher Melder (Typ Luminea)","model_wall":"Runder Wandmelder","model_radar":"PIR- + Radarmelder (Typ Tuya)","model_ceiling":"Runder Deckenmelder (3 Positionen)","background_image":"Hintergrundfoto (URL oder /local/…-Pfad, nur Modelle mit Meldefoto)","clear":"Keine Bewegung","motion":"Bewegung erkannt","recent":"Kürzlich Bewegung","unavailable":"Nicht verfügbar","unknown":"Nicht verfügbar","battery":"Batterie","since_motion":"Aktiv seit","since_clear":"Ruhig seit","motion_for":"Bewegung erkannt seit {time}","last_motion":"Letzte Bewegung vor {time}","illuminance":"Licht","temperature":"Temperatur","low":"Schwach","ok":"OK","glass_break":"Glasbruch","glass_recent":"Kürzlicher Glasbruch","glass_quiet":"Kein Glasbruch"},"es":{"name":"Sensor de movimiento","model_room":"Escena de habitación (por defecto)","model_aqara":"Sensor con soporte (tipo Aqara)","model_luminea":"Sensor plano (tipo Luminea)","model_wall":"Sensor de pared redondo","model_radar":"Sensor PIR + radar (tipo Tuya)","model_ceiling":"Sensor redondo de techo (3 posiciones)","background_image":"Foto de fondo (URL o ruta /local/…, solo modelos con foto del detector)","clear":"Sin movimiento","motion":"Movimiento detectado","recent":"Movimiento reciente","unavailable":"No disponible","unknown":"No disponible","battery":"Batería","since_motion":"Activo desde hace","since_clear":"En calma desde hace","motion_for":"Movimiento detectado desde hace {time}","last_motion":"Último movimiento hace {time}","illuminance":"Luz","temperature":"Temperatura","low":"Baja","ok":"OK","glass_break":"Rotura de cristal","glass_recent":"Rotura de cristal reciente","glass_quiet":"Sin rotura de cristal"},"fr":{"name":"Détecteur de mouvement","model_room":"Scène de pièce (défaut)","model_aqara":"Détecteur sur pied (type Aqara)","model_luminea":"Détecteur plat (type Luminea)","model_wall":"Détecteur mural rond","model_radar":"Détecteur PIR + radar (type Tuya)","model_ceiling":"Détecteur plafonnier rond (3 positions)","background_image":"Photo de fond (URL ou chemin /local/…, modèles photo du détecteur uniquement)","clear":"Aucun mouvement","motion":"Mouvement détecté","recent":"Mouvement récent","unavailable":"Indisponible","unknown":"Indisponible","battery":"Batterie","since_motion":"Actif depuis","since_clear":"Calme depuis","motion_for":"Mouvement détecté depuis {time}","last_motion":"Dernier mouvement il y a {time}","illuminance":"Luminosité","temperature":"Température","low":"Faible","ok":"OK","glass_break":"Bris de verre","glass_recent":"Bris de vitre récent","glass_quiet":"Aucun bris de vitre"},"hu":{"name":"Mozgásérzékelő","model_room":"Szobajelenet (alapértelmezett)","model_aqara":"Álló érzékelő (Aqara típus)","model_luminea":"Lapos érzékelő (Luminea típus)","model_wall":"Kerek fali érzékelő","model_radar":"PIR + radar érzékelő (Tuya típus)","model_ceiling":"Kerek mennyezeti érzékelő (3 pozíció)","background_image":"Háttérfotó (URL vagy /local/… útvonal, csak érzékelőfotós típusoknál)","clear":"Nincs mozgás","motion":"Mozgás észlelve","recent":"Friss mozgás","unavailable":"Nem elérhető","unknown":"Nem elérhető","battery":"Akkumulátor","since_motion":"Aktív ennyi ideje","since_clear":"Nyugalom ennyi ideje","motion_for":"Mozgás észlelve: {time} óta","last_motion":"Utolsó mozgás: {time} ezelőtt","illuminance":"Fény","temperature":"Hőmérséklet","low":"Alacsony","ok":"OK","glass_break":"Üvegtörés","glass_recent":"Nemrégi üvegtörés","glass_quiet":"Nincs üvegtörés"},"it":{"name":"Sensore di movimento","model_room":"Scena stanza (predefinito)","model_aqara":"Sensore da appoggio (tipo Aqara)","model_luminea":"Sensore piatto (tipo Luminea)","model_wall":"Sensore da parete rotondo","model_radar":"Sensore PIR + radar (tipo Tuya)","model_ceiling":"Sensore da soffitto rotondo (3 posizioni)","background_image":"Foto di sfondo (URL o percorso /local/…, solo modelli con foto del rilevatore)","clear":"Nessun movimento","motion":"Movimento rilevato","recent":"Movimento recente","unavailable":"Non disponibile","unknown":"Non disponibile","battery":"Batteria","since_motion":"Attivo da","since_clear":"Quiete da","motion_for":"Movimento rilevato da {time}","last_motion":"Ultimo movimento {time} fa","illuminance":"Luce","temperature":"Temperatura","low":"Scarica","ok":"OK","glass_break":"Rottura vetro","glass_recent":"Rottura vetro recente","glass_quiet":"Nessuna rottura vetro"},"nb":{"name":"Bevegelsessensor","model_room":"Romscene (standard)","model_aqara":"Stående sensor (Aqara-type)","model_luminea":"Flat sensor (Luminea-type)","model_wall":"Rund veggsensor","model_radar":"PIR- + radarsensor (Tuya-type)","model_ceiling":"Rund takmontert sensor (3 posisjoner)","background_image":"Bakgrunnsbilde (URL eller /local/… -sti, bare modeller med foto av detektoren)","clear":"Ingen bevegelse","motion":"Bevegelse registrert","recent":"Nylig bevegelse","unavailable":"Utilgjengelig","unknown":"Utilgjengelig","battery":"Batteri","since_motion":"Aktiv i","since_clear":"Rolig i","motion_for":"Bevegelse registrert i {time}","last_motion":"Siste bevegelse for {time} siden","illuminance":"Lys","temperature":"Temperatur","low":"Lav","ok":"OK","glass_break":"Glassbrudd","glass_recent":"Nylig glassbrudd","glass_quiet":"Ingen glassbrudd"},"nl":{"name":"Bewegingssensor","model_room":"Kamerscène (standaard)","model_aqara":"Staande sensor (Aqara-type)","model_luminea":"Platte sensor (Luminea-type)","model_wall":"Ronde wandsensor","model_radar":"PIR- + radarsensor (Tuya-type)","model_ceiling":"Ronde plafondsensor (3 posities)","background_image":"Achtergrondfoto (URL of pad /local/…, alleen modellen met detectorfoto)","clear":"Geen beweging","motion":"Beweging gedetecteerd","recent":"Recente beweging","unavailable":"Niet beschikbaar","unknown":"Niet beschikbaar","battery":"Batterij","since_motion":"Actief sinds","since_clear":"Rustig sinds","motion_for":"Beweging gedetecteerd gedurende {time}","last_motion":"Laatste beweging {time} geleden","illuminance":"Licht","temperature":"Temperatuur","low":"Laag","ok":"OK","glass_break":"Glasbreuk","glass_recent":"Recente glasbreuk","glass_quiet":"Geen glasbreuk"},"pl":{"name":"Czujnik ruchu","model_room":"Scena pokoju (domyślnie)","model_aqara":"Czujnik stojący (typ Aqara)","model_luminea":"Czujnik płaski (typ Luminea)","model_wall":"Okrągły czujnik ścienny","model_radar":"Czujnik PIR + radar (typ Tuya)","model_ceiling":"Okrągły czujnik sufitowy (3 pozycje)","background_image":"Zdjęcie tła (URL lub ścieżka /local/…, tylko modele ze zdjęciem czujnika)","clear":"Brak ruchu","motion":"Wykryto ruch","recent":"Niedawny ruch","unavailable":"Niedostępny","unknown":"Niedostępny","battery":"Bateria","since_motion":"Aktywny od","since_clear":"Spokój od","motion_for":"Ruch wykryty od {time}","last_motion":"Ostatni ruch {time} temu","illuminance":"Światło","temperature":"Temperatura","low":"Słaba","ok":"OK","glass_break":"Tłuczone szkło","glass_recent":"Niedawne stłuczenie szyby","glass_quiet":"Brak stłuczenia szyby"},"pt-BR":{"name":"Sensor de movimento","model_room":"Cena de cômodo (padrão)","model_aqara":"Sensor com suporte (tipo Aqara)","model_luminea":"Sensor plano (tipo Luminea)","model_wall":"Sensor de parede redondo","model_radar":"Sensor PIR + radar (tipo Tuya)","model_ceiling":"Sensor de teto redondo (3 posições)","clear":"Sem movimento","motion":"Movimento detectado","recent":"Movimento recente","unavailable":"Indisponível","unknown":"Indisponível","battery":"Bateria","since_motion":"Ativo há","since_clear":"Calmo há","motion_for":"Movimento detectado há {time}","last_motion":"Último movimento há {time}","illuminance":"Luminosidade","temperature":"Temperatura","low":"Fraca","ok":"OK","background_image":"Foto de fundo (URL ou caminho /local/…, apenas modelos com foto do detector)","glass_break":"Quebra de vidro","glass_recent":"Quebra de vidro recente","glass_quiet":"Sem quebra de vidro"},"pt-PT":{"name":"Sensor de movimento","model_room":"Cena de divisão (predefinição)","model_aqara":"Sensor com suporte (tipo Aqara)","model_luminea":"Sensor plano (tipo Luminea)","model_wall":"Sensor de parede redondo","model_radar":"Sensor PIR + radar (tipo Tuya)","model_ceiling":"Sensor de teto redondo (3 posições)","clear":"Sem movimento","motion":"Movimento detetado","recent":"Movimento recente","unavailable":"Indisponível","unknown":"Indisponível","battery":"Bateria","since_motion":"Ativo há","since_clear":"Calmo há","motion_for":"Movimento detetado há {time}","last_motion":"Último movimento há {time}","illuminance":"Luminosidade","temperature":"Temperatura","low":"Fraca","ok":"OK","background_image":"Foto de fundo (URL ou caminho /local/…, apenas modelos com foto do detector)","glass_break":"Quebra de vidro","glass_recent":"Quebra de vidro recente","glass_quiet":"Sem quebra de vidro"},"ro":{"name":"Senzor de mișcare","model_room":"Scenă cameră (implicit)","model_aqara":"Senzor pe suport (tip Aqara)","model_luminea":"Senzor plat (tip Luminea)","model_wall":"Senzor de perete rotund","model_radar":"Senzor PIR + radar (tip Tuya)","model_ceiling":"Senzor de tavan rotund (3 poziții)","background_image":"Fotografie de fundal (URL sau cale /local/…, doar modelele cu fotografie a detectorului)","clear":"Fără mișcare","motion":"Mișcare detectată","recent":"Mișcare recentă","unavailable":"Indisponibil","unknown":"Indisponibil","battery":"Baterie","since_motion":"Activ de","since_clear":"Liniștit de","motion_for":"Mișcare detectată de {time}","last_motion":"Ultima mișcare acum {time}","illuminance":"Lumină","temperature":"Temperatură","low":"Scăzută","ok":"OK","glass_break":"Geam spart","glass_recent":"Geam spart recent","glass_quiet":"Niciun geam spart"},"ru":{"name":"Датчик движения","model_room":"Сцена комнаты (по умолчанию)","model_aqara":"Датчик на подставке (типа Aqara)","model_luminea":"Плоский датчик (типа Luminea)","model_wall":"Круглый настенный датчик","model_radar":"PIR + радар датчик (типа Tuya)","model_ceiling":"Круглый потолочный датчик (3 положения)","background_image":"Фоновое фото (URL или путь /local/…, только для фото-моделей)","clear":"Нет движения","motion":"Обнаружено движение","recent":"Недавнее движение","unavailable":"Недоступно","unknown":"Недоступно","battery":"Батарея","since_motion":"Активно уже","since_clear":"Тихо уже","motion_for":"Движение {time}","last_motion":"Последнее движение {time} назад","illuminance":"Освещённость","temperature":"Температура","low":"Низкий","ok":"ОК","glass_break":"Разбитие стекла","glass_recent":"Недавно разбито стекло","glass_quiet":"Стекло цело"},"sr":{"name":"Сензор покрета","model_room":"Сцена просторије (подразумевано)","model_aqara":"Сензор на постољу (тип Aqara)","model_luminea":"Равни сензор (тип Luminea)","model_wall":"Округли зидни сензор","model_radar":"PIR + радар сензор (тип Tuya)","model_ceiling":"Округли плафонски сензор (3 положаја)","background_image":"Позадинска фотографија (URL или путања /local/…, само за моделе са фотографијом детектора)","clear":"Нема покрета","motion":"Откривен покрет","recent":"Недавни покрет","unavailable":"Недоступно","unknown":"Недоступно","battery":"Батерија","since_motion":"Активно већ","since_clear":"Мирно већ","motion_for":"Покрет се детектује већ {time}","last_motion":"Последњи покрет пре {time}","illuminance":"Светлост","temperature":"Температура","low":"Слабо","ok":"OK","glass_break":"Лом стакла","glass_recent":"Недавни лом стакла","glass_quiet":"Нема лома стакла"},"sr-Latn":{"name":"Senzor pokreta","model_room":"Scena prostorije (podrazumevano)","model_aqara":"Senzor na postolju (tip Aqara)","model_luminea":"Ravni senzor (tip Luminea)","model_wall":"Okrugli zidni senzor","model_radar":"PIR + radar senzor (tip Tuya)","model_ceiling":"Okrugli plafonski senzor (3 položaja)","background_image":"Pozadinska fotografija (URL ili putanja /local/…, samo za modele sa fotografijom detektora)","clear":"Nema pokreta","motion":"Otkriven pokret","recent":"Nedavni pokret","unavailable":"Nedostupno","unknown":"Nedostupno","battery":"Baterija","since_motion":"Aktivno već","since_clear":"Mirno već","motion_for":"Pokret se detektuje već {time}","last_motion":"Poslednji pokret pre {time}","illuminance":"Svetlost","temperature":"Temperatura","low":"Slabo","ok":"OK","glass_break":"Lom stakla","glass_recent":"Nedavni lom stakla","glass_quiet":"Nema loma stakla"},"sv":{"name":"Rörelsesensor","model_room":"Rumsscen (standard)","model_aqara":"Stående sensor (Aqara-typ)","model_luminea":"Platt sensor (Luminea-typ)","model_wall":"Rund väggsensor","model_radar":"PIR + radarsensor (Tuya-typ)","model_ceiling":"Rund takgivare (3 lägen)","background_image":"Bakgrundsfoto (URL eller /local/…-sökväg, endast fotomodeller för detektorer)","clear":"Ingen rörelse","motion":"Rörelse upptäckt","recent":"Nylig rörelse","unavailable":"Otillgänglig","unknown":"Otillgänglig","battery":"Batteri","since_motion":"Aktiv i","since_clear":"Lugn i","motion_for":"Rörelse upptäckt i {time}","last_motion":"Senaste rörelse för {time} sedan","illuminance":"Ljus","temperature":"Temperatur","low":"Låg","ok":"OK","glass_break":"Glaskross","glass_recent":"Nyligen glaskross","glass_quiet":"Ingen glaskross"},"tr":{"name":"Hareket sensörü","model_room":"Oda sahnesi (varsayılan)","model_aqara":"Ayaklı sensör (Aqara tipi)","model_luminea":"Düz sensör (Luminea tipi)","model_wall":"Yuvarlak duvar sensörü","model_radar":"PIR + radar sensörü (Tuya tipi)","model_ceiling":"Yuvarlak tavan sensörü (3 konum)","background_image":"Arka plan fotoğrafı (URL veya /local/… yolu, yalnızca fotoğraf modelleri)","clear":"Hareket yok","motion":"Hareket algılandı","recent":"Yakın zamanda hareket","unavailable":"Kullanılamıyor","unknown":"Kullanılamıyor","battery":"Pil","since_motion":"Etkinlik süresi","since_clear":"Sakinlik süresi","motion_for":"{time} süredir hareket algılanıyor","last_motion":"Son hareket {time} önce","illuminance":"Işık","temperature":"Sıcaklık","low":"Düşük","ok":"Tamam","glass_break":"Cam kırılması","glass_recent":"Yakın zamanda cam kırılması","glass_quiet":"Cam kırılması yok"},"uk":{"name":"Датчик руху","model_room":"Кімната (типово)","model_aqara":"Датчик на підставці (типу Aqara)","model_luminea":"Плаский датчик (типу Luminea)","model_wall":"Круглий настінний датчик","model_radar":"Датчик PIR + радар (типу Tuya)","model_ceiling":"Круглий стельовий датчик (3 положення)","background_image":"Фонове фото (URL або шлях /local/…, лише для моделей з фото датчика)","clear":"Руху немає","motion":"Виявлено рух","recent":"Нещодавно був рух","unavailable":"Недоступно","unknown":"Недоступно","battery":"Батарея","since_motion":"Рух триває","since_clear":"Тихо вже","motion_for":"Рух уже {time}","last_motion":"Останній рух {time} тому","illuminance":"Освітленість","temperature":"Температура","low":"Низький","ok":"ОК","glass_break":"Розбиття скла","glass_recent":"Нещодавно розбито скло","glass_quiet":"Скло ціле"}};

  /* UniFi Protect sensors, floodlight, siren and chime: drawings and state marks shared by door-sensor, motion-sensor, leak-detector,
   * smoke-detector, air-quality, garden-spotlight (lights.js) and siren; alarm-device brings its own devices with USP.add.
   * build.js pastes this file where a card writes « /*@part unifi-sense*\/ », so it lives in the card's own scope.
   * One picture (260 x 170) for every model: the device in the middle, never moved or resized by a state; what the entities say is drawn
   * on it and around it. Which entity says what comes from its translation key, then its device class. Original drawings, no logo. */
  const USP = (() => {
    const ON = /^(on|true|1|yes|active|alarm|sounding|playing|triggered)$/i, lost = (v) => v === 'unavailable' || v === 'unknown';
    const at = (x, y, s, k = 1, c = '') => `<g${c ? ` class="${c}"` : ''} transform="translate(${x} ${y})${k === 1 ? '' : ` scale(${+k.toFixed(3)})`}">${s}</g>`;
    const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => `&#${ch.charCodeAt(0)};`);
    // icons, 24 x 24 around 0,0; stroke and fill come from the class of the group
    const drop = 'M0 -9 Q7 0 7 4 A7 7 0 0 1 -7 4 Q-7 0 0 -9Z', house = 'M-9 9 V-3 L0 -10 L9 -3 V9Z';
    const I = {
      motion: '<circle class="fl" cx="1.4" cy="-8" r="2.4" stroke="none"/><path d="M.6 -3.6 L-.4 2.2 M.6 -3.6 L-4.6 -1.6 L-5.6 2 M.6 -3.6 L4 -.4 L7 -.6 M-.4 2.2 L-2.6 6 L-6.4 9.8 M-.4 2.2 L3.4 5.4 L4.4 10" stroke-width="2.6"/>',
      contact: '<rect x="-8" y="-9" width="7" height="18" rx="1.5"/><rect class="fl" x="4" y="-3" width="4.5" height="12" rx="1"/>',
      leak: `<path class="fl" d="${drop}"/>`,
      glass: '<rect x="-8" y="-10" width="16" height="20" rx="1.5"/>',
      alarm: '<path class="fl" d="M-9 -3 H-5.5 L0 -7.5 V7.5 L-5.5 3 H-9Z"/><path d="M3.5 -4 Q6 0 3.5 4 M6.5 -7 Q11 0 6.5 7"/>',
      smoke: '<path class="fl" d="M0 10 C-8 10 -8 2 -3.6 -2 C-3 0 -2 .6 -1 0 C-2.6 -5 .6 -8 3 -9.4 C2.4 -5 8 -2 6.6 4.4 C6 8 3.6 10 0 10Z"/>',
      co: '<circle cx="-5" cy="0" r="5"/><circle cx="6" cy="1" r="4"/>',
      tamper: '<path d="M0 -10 L8.5 -6.6 V0 Q8.5 7 0 10.4 Q-8.5 7 -8.5 0 V-6.6Z"/>',
      lowbat: '<rect x="-10" y="-6" width="18" height="12" rx="2"/><path d="M10.4 -2.4 V2.4"/>',
      led: '<circle class="fl" cx="0" cy="0" r="4.4"/><path d="M0 -7.4 V-10 M0 7.4 V10 M-7.4 0 H-10 M7.4 0 H10 M-5.2 -5.2 L-7 -7 M5.2 -5.2 L7 -7 M-5.2 5.2 L-7 7 M5.2 5.2 L7 7"/>',
      conn: '<path d="M-10 -3 Q0 -12 10 -3 M-6.4 1.6 Q0 -4 6.4 1.6"/><circle class="fl" cx="0" cy="6" r="2.4"/>',
      camera: '<rect x="-10" y="-5" width="13" height="10" rx="2"/><path class="fl" d="M4.6 -1.6 L10 -5 V5 L4.6 1.6Z"/>',
      temp: '<path d="M-2.6 -7.4 A2.6 2.6 0 0 1 2.6 -7.4 V2 A5 5 0 1 1 -2.6 2Z"/><path d="M0 -4 V5"/>',
      hum: `<path d="${drop}"/><path d="M-3.4 5 Q-1 7.4 2 7"/>`,
      lux: '<circle cx="0" cy="0" r="4.2"/><path d="M0 -7.4 V-10 M0 7.4 V10 M-7.4 0 H-10 M7.4 0 H10 M-5.2 -5.2 L-7 -7 M5.2 -5.2 L7 -7 M-5.2 5.2 L-7 7 M5.2 5.2 L7 7"/>',
      bell: '<path class="fl" d="M-7 5 V-1 A7 7 0 0 1 7 -1 V5 L9 7 H-9Z"/><path d="M-2 9.6 H2"/>',
      sens: '<path d="M-10 9 L10 9 L10 -8Z"/>',
      clock: '<circle cx="0" cy="0" r="9"/><path d="M0 -5 V0 L4 2.4"/>',
      night: '<path class="fl" d="M4 -9 A9.4 9.4 0 1 0 9 5 A8 8 0 0 1 4 -9Z"/>',
      vape: '<rect x="-10" y="3" width="20" height="5" rx="1.5"/><path d="M5 0 Q9 -4 5 -7 M0 0 Q4 -5 0 -9"/>',
      ring: '<circle cx="0" cy="0" r="8.4" stroke-width="3.6"/>',
      touch: '<path d="M0 -10 V.6 M-4 -3.4 L0 .6 L4 -3.4 M-9 0 V9 H9 V0"/>',
      dark: '<path class="fl" d="M4 -9 A9.4 9.4 0 1 0 9 5 A8 8 0 0 1 4 -9Z"/><path d="M6 -7.4 H10 M8 -9.4 V-5.4"/>',
      note: '<path d="M-3.4 6.6 V-8 L7 -10 V4.6"/><ellipse class="fl" cx="-6" cy="7" rx="3.4" ry="2.6"/><ellipse class="fl" cx="4.4" cy="5" rx="3.4" ry="2.6"/>',
      buzz: '<path d="M-10 0 L-7 -8 L-3 8 L1 -8 L5 8 L8 -2 L10 0"/>',
      lamp: '<path class="fl" d="M-5 -9 H5 V-4 H-5Z"/><path d="M-5 0 L-9 9 M0 0 V9 M5 0 L9 9"/>',
      hand: '<path d="M-10 9 H10 V3 H-10Z"/><path d="M0 3 L5 -8"/><circle class="fl" cx="5.4" cy="-8" r="2.4"/>',
      term: '<rect x="-10" y="-8" width="20" height="16" rx="2"/><path d="M-6 -3.4 L-2.4 0 L-6 3.4 M1 4 H6"/>',
      siren: '<path class="fl" d="M-6 8 V-1 A6 6 0 0 1 6 -1 V8Z"/><path d="M-9 8.6 H9 M0 -9 V-11 M-7 -6 L-9 -8 M7 -6 L9 -8"/>',
      gear: '<circle cx="0" cy="0" r="3"/><path d="M0 -9.6 V-6 M0 6 V9.6 M-9.6 0 H-6 M6 0 H9.6 M-6.8 -6.8 L-4.2 -4.2 M4.2 4.2 L6.8 6.8 M-6.8 6.8 L-4.2 4.2 M4.2 -4.2 L6.8 -6.8" stroke-width="3"/>',
    };
    const MOUNT = {
      none: '<path d="M-9 -9 H9 V9 H-9Z" stroke-dasharray="3 3"/>', leak: `<path d="M-10 9.6 H10"/><path class="fl" d="M0 -10 Q6 -2 6 1.4 A6 6 0 0 1 -6 1.4 Q-6 -2 0 -10Z"/>`,
      door: '<path d="M-6.5 9.6 V-9.6 H6.5 V9.6 M-10 9.6 H10"/><circle class="fl" cx="3" cy="1" r="1.4"/>', window: '<path d="M-9 -9 H9 V9 H-9Z M0 -9 V9 M-9 0 H9"/>', garage: `<path d="${house}"/><path d="M-5.5 9 V0 H5.5 V9 M-5.5 3 H5.5 M-5.5 6 H5.5"/>`,
    };
    const MAINT = { // messages of a smoke and CO alarm
      self_test: '<path d="M8.6 -3.4 A9.2 9.2 0 1 0 9.2 1.6 M9.4 -8 V-3 H4.4 M-4 .4 L-1 3.4 L4 -2.6"/>', battery_low: `${I.lowbat}<path class="fl" d="M-7.6 -3.6 H-4.6 V3.6 H-7.6Z"/><path d="M1.6 -3 V.6 M1.6 3 V3.2"/>`,
      needs_cleaning: '<path d="M8 -10 L1.6 -1"/><path class="fl" d="M-4 -3 L5 3 L1 9.6 L-9.6 6Z"/><path d="M-5 7.4 L-2.6 2.6 M-1.6 8.6 L.6 4"/>', smoke_fault: `<g transform="translate(-3 0)">${I.smoke}</g><path d="M8.4 -8 V1 M8.4 5.4 V5.6"/>`,
      co_fault: `<g transform="translate(-3 0) scale(.86)">${I.co}</g><path d="M9.4 -8 V1 M9.4 5.4 V5.6"/>`, end_of_life: '<path d="M-7 -9.6 H7 M-7 9.6 H7 M-5 -9.6 C-5 -3 5 3 5 9.6 M5 -9.6 C5 -3 -5 3 -5 9.6"/><path class="fl" d="M-4 9 Q0 3 4 9Z"/>',
    };
    const MODE = { // when a floodlight lights up
      motion: `<g transform="translate(-4.6 1) scale(.86)">${I.motion}</g><g transform="translate(6.6 -1) scale(.62)">${I.lamp}</g>`, motion_dark: `<g transform="translate(-4.6 1) scale(.86)">${I.motion}</g><g transform="translate(6 -3) scale(.62)">${I.night}</g>`,
      when_dark: `<g transform="translate(-4 -3) scale(.72)">${I.night}</g><g transform="translate(5 3) scale(.7)">${I.lamp}</g>`, manual: I.hand,
    };
    const METRIC = { aqi: 'AQI', co2: 'CO₂', humidity: 'RH', temperature: 'T°', pm1: 'PM1', pm25: 'PM2.5', pm4: 'PM4', pm10: 'PM10', tvoc: 'TVOC', voc: 'VOC', nox: 'NOx', vape: 'VAPE', pm1p0: 'PM1', pm2p5: 'PM2.5', pm4p0: 'PM4', pm10p0: 'PM10' };
    const word = (t, y = 4, w = 22) => `<text class="tx" x="0" y="${y}"${String(t).length > 3 ? ` textLength="${w}" lengthAdjust="spacingAndGlyphs"` : ''}>${esc(t)}</text>`;
    const ico = (i, k = .66, y = -4) => `<g transform="translate(0 ${y}) scale(${k})" stroke-width="${(1.8 / k).toFixed(2)}">${i}</g>`;
    const toggle = (i) => (v) => `${ico(i)}<rect class="tg" x="-8" y="5" width="16" height="7" rx="3.5"/><circle class="fl kn" cx="${v === 'on' ? 4.5 : -4.5}" cy="8.5" r="2.4"/>`;
    const value = (i) => (v, a) => `${ico(i)}${word(num(v) + (a.unit || ''), 11.4)}`;
    const num = (v) => { const n = parseFloat(v); return isFinite(n) ? String(Math.round(n * (Math.abs(n) < 100 ? 10 : 1)) / (Math.abs(n) < 100 ? 10 : 1)) : String(v).slice(0, 7); };
    // marks around the device: kind → [icon when there is no value, drawing for a value, class for a value]
    const sw = (v) => (v === 'on' ? 'good' : 'dim'), warn = (v) => (v === 'on' ? 'bad' : 'calm'), plain = () => 'plain';
    const M = {
      tamper: [I.tamper, (v) => I.tamper + (v === 'on' ? '<path d="M2 -9 L-2.4 -2 L2.4 1 L-1.4 10"/>' : '<path d="M-4 0 L-1 3 L4.4 -3"/>'), warn],
      lowbat: [I.lowbat, (v) => I.lowbat + (v === 'on' ? '<path class="fl" d="M-7.6 -3.6 H-4.6 V3.6 H-7.6Z"/><path d="M1.6 -3 V.6 M1.6 3 V3.2"/>' : '<path class="fl" d="M-7.6 -3.6 H5.6 V3.6 H-7.6Z"/>'), (v) => (v === 'on' ? 'warn' : 'calm')],
      battery: [I.lowbat, (v, a) => `<g transform="translate(0 -4)">${I.lowbat}<rect class="fl" x="-7.8" y="-3.8" width="${(13.6 * Math.max(0, Math.min(100, parseFloat(v) || 0)) / 100).toFixed(1)}" height="7.6"/></g>${word(`${num(v)}%`, 12)}`, (v, a) => (parseFloat(v) < (a.low || 20) ? 'warn' : 'calm')],
      led: [I.led, (v) => I.led + (v === 'on' ? '' : '<path class="cut" d="M-9 9 L9 -9"/>'), (v) => (v === 'on' ? 'blue' : 'dim')],
      conn: [I.conn, (v) => I.conn + (v === 'on' ? '' : '<path class="cut" d="M-9 9 L9 -9"/>'), (v) => (v === 'on' ? 'calm' : 'bad')],
      mounted: [I.tamper, (v) => `<path d="M-10 9 H10"/><rect class="fl" x="-4" y="-9" width="8" height="15" rx="2"${v === 'on' ? ' transform="rotate(28 0 6)"' : ''}/>`, warn],
      mount: [MOUNT.door, (v) => MOUNT[v] || `${ico(I.gear)}${word(v, 11.4)}`, (v) => (v === 'none' ? 'dim' : 'plain')],
      camera: [I.camera, (v) => (/^(none|not_paired|)$/i.test(v) ? `${I.camera}<path class="cut" d="M-9 9 L9 -9"/>` : `${ico(I.camera, .8)}${word(v, 11.4)}`), (v) => (/^(none|not_paired|)$/i.test(v) ? 'dim' : 'plain')],
      sens: [I.sens, (v) => `<g transform="translate(0 -4) scale(.8)">${I.sens}<path class="fl" d="M-10 9 L${(-10 + 20 * Math.max(0, Math.min(100, parseFloat(v) || 0)) / 100).toFixed(1)} 9 V${(9 - 17 * Math.max(0, Math.min(100, parseFloat(v) || 0)) / 100).toFixed(1)}Z"/></g>${word(num(v), 12)}`, plain],
      temp: [I.temp, value(I.temp), plain], hum: [I.hum, value(I.hum), plain], lux: [I.lux, value(I.lux), plain], signal: [I.conn, value(I.conn), plain],
      w_motion: [I.motion, toggle(I.motion), sw], w_temp: [I.temp, toggle(I.temp), sw], w_hum: [I.hum, toggle(I.hum), sw], w_lux: [I.lux, toggle(I.lux), sw], w_alarm: [I.alarm, toggle(I.alarm), sw],
      w_ring: [I.ring, toggle(I.ring), sw], w_touch: [I.touch, toggle(I.touch), sw], w_night: [I.night, toggle(I.night), sw], w_vape: [I.vape, toggle(I.vape), sw],
      isdark: [I.dark, (v) => (v === 'on' ? I.dark : `${I.lux}`), (v) => (v === 'on' ? 'blue' : 'plain')], flood: [I.lamp, (v) => I.lamp + (v === 'on' ? '' : '<path class="cut" d="M-9 9 L9 -9"/>'), (v) => (v === 'on' ? 'warm' : 'dim')],
      mode: [I.lamp, (v) => MODE[v] || `${ico(I.gear)}${word(v, 11.4)}`, plain], ssh: [I.term, toggle(I.term), sw], dur: [I.clock, value(I.clock), plain],
      vol: [I.alarm, (v) => (parseFloat(v) > 0 ? value(I.alarm)(v, {}) : `${I.alarm}<path class="cut" d="M-9 9 L9 -9"/>`), (v) => (parseFloat(v) > 0 ? 'plain' : 'dim')], bellvol: [I.bell, (v) => (parseFloat(v) > 0 ? value(I.bell)(v, {}) : `${I.bell}<path class="cut" d="M-9 9 L9 -9"/>`), (v) => (parseFloat(v) > 0 ? 'plain' : 'dim')],
      maint: [I.gear, (v, a) => MAINT[a.last] || I.clock, (v, a) => (!a.last ? 'dim' : a.fresh ? 'warn' : 'dim')],
      aevent: [I.bell, (v, a) => { const [, m, t] = /^(.*)_alarm_(started|ended)$/.exec(a.last || '') || []; return `${ico(I.bell, .66, -5)}${m ? word(METRIC[m] || m, 11.4) : ''}${t === 'ended' ? '<path class="cut" d="M-8 2 L8 -11"/>' : ''}`; }, (v, a) => (!a.fresh ? 'dim' : /ended$/.test(a.last) ? 'calm' : 'bad')],
      press: [I.touch, () => I.touch, (v, a) => (a.fresh ? 'good' : 'dim')],
      metric: [I.ring, (v, a) => `${ico(v === 'air_quality' ? I.ring : I.co, .6)}${word(v === 'air_quality' ? 'AQI' : v === 'carbon_dioxide' ? 'CO₂' : a.text, 11.4)}`, plain],
      other: [I.gear, (v, a) => (/^(on|off)$/.test(v) ? toggle(I.gear)(v) : `${ico(I.gear)}${word(num(v) + (a.unit || ''), 11.4)}`), (v) => (/^(on|off)$/.test(v) ? sw(v) : 'plain')],
    };
    for (const [k, t] of Object.entries(METRIC)) { // UP-AirQuality: one alarm and one alert switch per measurement
      M[`a_${k}`] = [word(t), (v) => (v === 'on' ? `<path class="tri" d="M0 -11 L12 9 H-12Z"/>${word(t, 7, 14)}` : `<circle cx="0" cy="0" r="10.6"/>${word(t, 4, 16)}`), warn];
      M[`v_${k}`] = [word(t), (v) => `${word(t, -2, 18)}${word(num(v), 9)}`, plain];
      M[`s_${k}`] = [I.bell, (v) => `${ico(I.bell, .6, -5)}${word(t, 11.4)}${v === 'on' ? '' : '<path class="cut" d="M-8 2 L8 -11"/>'}`, sw];
    }
    // translation keys and device classes → kind. Kinds without a mark above are drawn on the device itself
    const KEYS = { contact: 'contact', motion: 'motion', leak: 'leak', tampering: 'tamper', tamper: 'tamper', battery_low: 'lowbat', status_light: 'led', ssh_enabled: 'ssh', is_dark: 'isdark', flood_light: 'flood', light_mode: 'mode', auto_shutoff_duration: 'dur', volume: 'vol', chime_ring_volume: 'bellvol', last_ring: 'ring', play_chime: 'tone', play_buzzer: 'buzz', alarm_sound_detected: 'alarm', detections_motion: 'w_motion', temperature_sensor: 'w_temp', humidity_sensor: 'w_hum', light_sensor: 'w_lux', alarm_sound_detection: 'w_alarm',
      mount_type: 'mount', paired_camera: 'camera', motion_sensitivity: 'sens', vape_sensitivity: 'sens', alarm: 'alarm', maintenance: 'maint', clear_tamper: 'press', signal_strength: 'signal', ring_led: 'w_ring', activity_feedback: 'w_touch', night_mode: 'w_night', vape_detection: 'w_vape', air_quality_alarm: 'aevent', ring_led_metric: 'metric',
      sensor_motion: 'motion', sensor_door: 'contact', sensor_tamper: 'tamper', sensor_leak: 'leak', sensor_leak_external: 'leak2', sensor_mounted_incorrectly: 'mounted', glass_break: 'glass' };
    const CLASSES = { motion: 'motion', occupancy: 'motion', door: 'contact', window: 'contact', opening: 'contact', garage_door: 'contact', moisture: 'leak', tamper: 'tamper', smoke: 'smoke', carbon_monoxide: 'co', sound: 'alarm', connectivity: 'conn', temperature: 'temp', humidity: 'hum', illuminance: 'lux', signal_strength: 'signal' };
    const kindOf = (h, id, s, def) => {
      const a = s.attributes || {}, k = String(((h.entities || {})[id] || {}).translation_key || ''), bin = /^binary_sensor\./.test(id), m = /^(\w+?)_(alarm|alerts)$/.exec(k);
      if (Object.hasOwn(KEYS, k)) return KEYS[k];
      if (m && METRIC[m[1]]) return `${m[2] === 'alarm' ? 'a' : 's'}_${m[1]}`;
      if (/^sensor\./.test(id) && METRIC[k.replace('_index', '')]) return `v_${k.replace('_index', '')}`;
      if (a.device_class === 'battery') return bin ? 'lowbat' : 'battery';
      if (/glass_?break/.test(id)) return 'glass';
      if (/^light\./.test(id)) return 'light';
      return def || CLASSES[a.device_class] || (/^button\./.test(id) ? 'press' : 'other');
    };

    /* ---- the devices ---- */
    const SH = (m) => (/^unifi_/.test(m) ? '' : '<ellipse cx="130" cy="152" rx="62" ry="6" fill="#000" fill-opacity=".28"/>'), EDGE = 'stroke="#aab2ba" stroke-width="1"';
    const SOUND = { siren: [130, 80], ring: [66, 40], tone: [194, 40], buzz: [68, 130], alarm: [66, 40], motion: [66, 124], glass: [194, 124], leak: [66, 124], lens: [130, 84], wave: [130, 30] };
    const stp = (l) => l.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a == null ? '' : ` stop-opacity="${a}"`}/>`).join('');
    // Air Quality (⌀93 x 40.5 mm), straight from the front; units: .1 mm, x from the middle; the ring that shows the air quality shines in the gap above the base
    const AIR = () => {
      const k = .172, X = (v) => +(130 + v * k).toFixed(2), Y = (v) => +(53 + v * k).toFixed(2), R = (v) => +(v * k).toFixed(2);
      const slots = [[], []], A = [[47, 0], [75, 5], [113, 16], [165, 28], [213, 16], [255, 5], [286, 0]], B = [[60, 0], [91, 12], [139, 24], [191, 24], [237, 10], [273, 0]];
      [0, 37, 74, 110, 146, 180, 213, 245, 276].forEach((q, i) => { for (const x of i ? [-q, q] : [0]) for (const [y, h] of i % 2 ? B : A) slots.forEach((l, n) => { const w = 14 * (1 - i * .025); l.push(`<rect x="${X(x - w / 2)}" y="${Y(y - h / 2 - 7 + (n ? 0 : 4))}" width="${R(w)}" height="${R(h + 14)}" rx="${R(w / 2)}"/>`); }); });
      const lid = `M${X(-465)} ${Y(8)} Q${X(-465)} ${Y(0)} ${X(-455)} ${Y(0)} H${X(455)} Q${X(465)} ${Y(0)} ${X(465)} ${Y(8)} V${Y(292)} Q${X(465)} ${Y(335)} ${X(424)} ${Y(335)} H${X(-424)} Q${X(-465)} ${Y(335)} ${X(-465)} ${Y(292)}Z`, base = `M${X(-432)} ${Y(325)} H${X(432)} V${Y(393)} Q${X(432)} ${Y(405)} ${X(418)} ${Y(405)} H${X(-418)} Q${X(-432)} ${Y(405)} ${X(-432)} ${Y(393)}Z`;
      return `<defs><linearGradient id="usa1">${stp([[0, '#adb4ba'], [.04, '#cbd0d4'], [.17, '#e3e6e8'], [.5, '#f3f5f6'], [.83, '#e6e9eb'], [.96, '#ced3d7'], [1, '#b0b7bd']])}</linearGradient><linearGradient id="usa3" x2="0" y2="1">${stp([[0, '#fff', .7], [.05, '#fff', 0], [.7, '#8f979e', 0], [1, '#838b92', .5]])}</linearGradient><linearGradient id="usa6" x2="0" y2="1">${stp([[0, '#4d545a', .75], [.35, '#6c747b', .15], [1, '#8f979e', .45]])}</linearGradient><linearGradient id="usa4" x2=".5" y2="1">${stp([[0, '#8b9298'], [1, '#d7dbde']])}</linearGradient><linearGradient id="usa7">${stp([[0, '#fff', 0], [.15, '#fff', 1], [.85, '#fff', 1], [1, '#fff', 0]])}</linearGradient><radialGradient id="usa5">${stp([[0, '#000', .55], [.6, '#000', .28], [1, '#000', 0]])}</radialGradient></defs>
<ellipse cx="130" cy="${Y(407)}" rx="${R(500)}" ry="${R(26)}" fill="url(#usa5)"/><path d="${base}" fill="url(#usa1)"/><path d="${base}" fill="url(#usa6)"/><path class="band" d="M${X(-420)} ${Y(345)} H${X(420)}"/>
<circle cx="130" cy="${Y(376)}" r="${R(11)}" fill="#767d83"/><circle cx="130" cy="${Y(376)}" r="${R(8.6)}" fill="url(#usa4)"/>
<path d="${lid}" fill="url(#usa1)"/><path d="${lid}" fill="url(#usa3)"/><path d="M${X(-450)} ${Y(3)} H${X(450)}" stroke="url(#usa7)" stroke-width=".9"/><path d="M${X(-424)} ${Y(333)} H${X(424)}" stroke="#8d959c" stroke-opacity=".8" stroke-width=".8"/>
<g fill="#fff">${slots[0].join('')}</g><g fill="#0c0d0f">${slots[1].join('')}</g><circle class="uled rest" cx="130" cy="${Y(312)}" r="1.5"/>`;
    };
    /* The ten devices below are drawn straight from the front in tenths of a millimetre (x from the middle, y from the top), sizes from the data sheets,
     * places of the parts measured on the maker's photos. What a state changes is drawn outside the scaled group, so its glow keeps its size. */
    const U = (k, x, y, s) => `<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`, lg = (id, l, d = '') => `<linearGradient id="${id}" ${d}>${stp(l)}</linearGradient>`, DOWN = 'x2="0" y2="1"';
    const floor = (x, y, rx, ry = 3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#uso)"/>`, both = (l) => l.flatMap((v) => [-v, v]);
    // white stick with a bowed top and bottom: half width, height, height of the bow, corner
    const STICK = (w, h, b, c) => `M${-w} ${b + c} Q${-w} ${b} ${-w + c * 1.4} ${b * .62} C${-w * .5} 0 ${-w * .25} 0 0 0 C${w * .25} 0 ${w * .5} 0 ${w - c * 1.4} ${b * .62} Q${w} ${b} ${w} ${b + c} V${h - b - c} Q${w} ${h - b} ${w - c * 1.4} ${h - b * .62} C${w * .5} ${h} ${w * .25} ${h} 0 ${h} C${-w * .25} ${h} ${-w * .5} ${h} ${-w + c * 1.4} ${h - b * .62} Q${-w} ${h - b} ${-w} ${h - b - c}Z`;
    const stick = (d) => `<path d="${d}" fill="url(#usx)"/><path d="${d}" fill="url(#usy)"/>`;
    const under = (x, y, rx) => `<ellipse class="uled under" cx="${x}" cy="${y}" rx="${rx}" ry="1.2"/>`; // the lights sit in the bottom end: from the front only their glow shows
    // All-In-One: ⌀24 x 83.5 mm; its ring is the status light
    const SENSE = () => {
      const k = .16, body = 'M-120 120 A120 120 0 0 1 120 120 V715 A120 120 0 0 1 -120 715Z', x = 130, y = 15, p = (a, b) => `${(x + a * k).toFixed(2)} ${(y + b * k).toFixed(2)}`, r = (v) => (v * k).toFixed(2);
      return `<defs>${lg('uss1', [[0, '#b9c0c6'], [.05, '#cfd5d9'], [.22, '#eceff1'], [.5, '#fbfcfc'], [.78, '#e9ecee'], [.95, '#c9cfd4'], [1, '#aab1b8']])}${lg('uss2', [[0, '#fff', .9], [.12, '#fff', 0], [.86, '#8d969e', 0], [1, '#8d969e', .45]], DOWN)}<radialGradient id="uss3" cx=".45" cy=".3" r=".8">${stp([[0, '#fff'], [.6, '#f0f2f4'], [1, '#c6ccd2']])}</radialGradient></defs>${floor(130, 149, 24)}
${U(k, x, y, `<path d="${body}" fill="url(#uss1)"/><path d="${body}" fill="url(#uss2)"/><circle cx="0" cy="575" r="8" fill="#33373c"/><circle cx="0" cy="618" r="8" fill="#33373c"/><circle cx="0" cy="679" r="7" fill="#b4bac0"/><ellipse cx="0" cy="779" rx="88" ry="58" fill="#c4cbd1"/>`)}
<path class="uled rest" d="M${p(-80, 806)} A${r(88)} ${r(60)} 0 1 1 ${p(80, 806)} L${p(80, 783)} A${r(80)} ${r(50)} 0 0 0 ${p(-80, 783)}Z"/>${U(k, x, y, '<ellipse cx="0" cy="783" rx="80" ry="50" fill="url(#uss3)"/>')}`;
    };
    const pill = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w / 2}" fill="url(#usx)"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w / 2}" fill="url(#usy)"/>`;
    // Entry Sensor: 75.5 x 23.5 mm, magnet 39 x 12.9 mm, feet level
    const ENTRY = () => `${floor(119, 149, 25)}${U(.165, 119, 23.4, stick(STICK(117.5, 755, 3, 8)))}${under(119, 148.6, 9)}`;
    const ENTRYM = (x, y, w) => U(.165, x + w / 2, y, stick(STICK(64.5, 390, 1.5, 7)));
    // Recessed Entry Sensor: the plate you see in the door frame is 44 x 22 mm, the cap with the coin slot ⌀19 mm; the magnet beside it ⌀22 mm
    const RECESS = () => {
      const half = 'M0 -220 C31 -220 56 -196 57 -164 C59 -128 70 -100 88 -68 C103 -44 110 -22 110 0 C110 22 103 44 88 68 C70 100 59 128 57 164 C56 196 31 220 0 220', plate = `${half} C-31 220 -56 196 -57 164 C-59 128 -70 100 -88 68 C-103 44 -110 22 -110 0 C-110 -22 -103 -44 -88 -68 C-70 -100 -59 -128 -57 -164 C-56 -196 -31 -220 0 -220Z`;
      const hole = (y) => `<rect x="-31" y="${y - 47}" width="62" height="94" rx="31" fill="url(#usr3)"/><rect x="-18.7" y="${y - 34}" width="37.4" height="67" rx="18.7" fill="#20262d"/><path d="M-18.7 ${y + 14} A18.7 18.7 0 0 0 18.7 ${y + 14}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3"/>`;
      return `<defs>${lg('usr1', [[0, '#fff'], [.5, '#f2f4f5'], [1, '#d2d8dd']], 'x2=".5" y2="1"')}${lg('usr2', [[0, '#eceff1'], [.4, '#fafbfb'], [1, '#e3e7ea']], 'x2=".4" y2="1"')}${lg('usr3', [[0, '#aeb6bd'], [.35, '#dfe3e6'], [1, '#fff']], DOWN)}${lg('usr4', [[0, '#8f979e'], [.5, '#c9cfd4'], [1, '#eef0f2']], DOWN)}</defs>${floor(96, 135, 20)}
${U(.235, 96, 82, `<path d="${plate}" fill="url(#usr1)" stroke="#b3bbc2" stroke-width="3"/>${hole(-159)}${hole(160)}<circle r="94.5" fill="url(#usr2)" stroke="#70777e" stroke-width="3.4"/><path d="M-90 28 A94.5 94.5 0 0 0 90 28" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3" transform="translate(0 4)"/><rect x="-60" y="-9" width="119" height="18.5" rx="8" fill="url(#usr4)"/><path d="M-53 -8 H52" stroke="#7d858d" stroke-width="2.6"/>`)}`;
    };
    const RECESSM = (x, y, w) => U(.235, x + w / 2, y + w / 2, '<circle r="110" fill="url(#usr1)" stroke="#b3bbc2" stroke-width="3"/><circle r="100" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="5"/><circle r="97" fill="none" stroke="#c9cfd5" stroke-width="1.6"/>');
    // Motion Sensor: 93.5 x 22.5 mm, one plain window between two fine seams; Glass Break Sensor: 134.5 x 22.5 mm, a slit for its microphone near the foot
    const MOTION = () => `${floor(130, 148.8, 21)}${U(.137, 130, 20, `${stick(STICK(112.5, 935, 11, 9))}<path d="M-90 24 Q-88 17 -76 16.4 Q0 13.6 76 16.4 Q88 17 90 24 M-90 911 Q-88 918 -76 918.6 Q0 921.4 76 918.6 Q88 918 90 911" fill="none" stroke="#7f878e" stroke-width="3"/><path d="M-92 26 V909 M92 26 V909" stroke="#9aa2a9" stroke-opacity=".35" stroke-width="2"/>`)}${under(130, 148.6, 8)}`;
    const GLASS = () => `${floor(130, 150, 17)}${U(.1015, 130, 13, `${stick(STICK(112.5, 1345, 11, 9))}<path d="M-83 19 Q0 15 83 19 M-83 1326 Q0 1330 83 1326" fill="none" stroke="#8f979e" stroke-opacity=".6" stroke-width="3"/><rect x="-23" y="1272" width="46" height="13" rx="6.5" fill="#5b6268"/><path d="M-18 1283 H18" stroke="#c9cfd4" stroke-width="3" stroke-linecap="round"/>`)}${under(130, 150, 6)}`;
    // Environmental Sensor: 53 x 49 mm, three ribs on each side of the middle, two lights, two contacts, microphone, button, release slot
    const ENVIR = () => {
      const k = .208, y0 = 25, rib = (y, d) => [98, 128, 158].map((x) => `H${x - 9.5} L${x - 3} ${y - d} H${x + 3} L${x + 9.5} ${y}`).join(' '), back = (y, d) => [158, 128, 98, -98, -128, -158].map((x) => `H${x + 9.5} L${x + 3} ${y + d} H${x - 3} L${x - 9.5} ${y}`);
      const lft = [-158, -128, -98].map((x) => `H${x - 9.5} L${x - 3} 0 H${x + 3} L${x + 9.5} 12.8`).join(' '), bot = back(468, 12.8);
      const d = `M-184 3 L-177 12.8 ${lft} H-79 L-73 3 H73 L79 12.8 ${rib(12.8, 12.8)} H177 L184 3 C216 14 236 25 253 36.4 L265 57 V423 L253 445 C236 456 216 467 184 477 L177 468 ${bot.slice(0, 3).join(' ')} H79 L73 477 H-73 L-79 468 ${bot.slice(3).join(' ')} H-177 L-184 477 C-216 467 -236 456 -253 445 L-265 423 V57 L-253 36.4 C-236 25 -216 14 -184 3Z`;
      return `<defs>${lg('use1', [[0, '#eceef0'], [.12, '#f8f9f9'], [.45, '#f3f5f6'], [.75, '#e9ecee'], [1, '#d6dbdf']], 'x2=".35" y2="1"')}<radialGradient id="use2" cx=".4" cy=".3">${stp([[0, '#fff'], [.5, '#b9bfc5'], [1, '#71787f']])}</radialGradient>${lg('use3', [[0, '#0e0f11'], [.55, '#1b1d20'], [1, '#4a4f55']], DOWN)}</defs>${floor(130, 127, 62, 4)}
${U(k, 130, y0, `<path d="M-46 474 H46 L40 489 H-40Z" fill="#8f979e"/><path d="${d}" fill="url(#use1)" stroke="#b4bcc3" stroke-width="2.4" stroke-linejoin="round"/><path d="M-250 40 C-234 29 -214 19 -186 16 H186 C214 19 234 29 250 40" fill="none" stroke="#fff" stroke-width="4"/><path d="M-250 442 C-234 452 -214 460 -186 464 H186 C214 460 234 452 250 442" fill="none" stroke="#aab2b9" stroke-opacity=".55" stroke-width="3"/><path d="M-261 60 V420" stroke="#fff" stroke-width="4"/><path d="M261 60 V420" stroke="#b9c0c7" stroke-opacity=".7" stroke-width="4"/>
<g fill="none" stroke="#a9b0b7" stroke-width="3.6" stroke-linecap="round"><path d="M-112 265 A11.6 11.6 0 1 0 -96 265 M-104 260 V275"/><circle cx="104" cy="275" r="4.6"/><path d="M95 268 Q91 275 95 282 M113 268 Q117 275 113 282 M89 263 Q82 275 89 287 M119 263 Q126 275 119 287"/></g>
${both([52]).map((x) => `<ellipse cx="${x + 2}" cy="246" rx="10" ry="10" fill="#8d959c" fill-opacity=".45"/><circle cx="${x}" cy="240" r="8.2" fill="url(#use2)" stroke="#50565c" stroke-width="2"/>`).join('')}<circle cx="0" cy="240" r="4.4" fill="#16181a"/><circle cx="0" cy="337" r="30" fill="#f7f8f9" stroke="#6d747b" stroke-width="2.4"/><path d="M-22 362 A33 33 0 0 0 22 362" fill="none" stroke="#fff" stroke-width="3"/><rect x="-23" y="403" width="46" height="30" rx="15" fill="url(#use3)" stroke="#c9cfd4" stroke-width="2"/>`)}
<circle class="uled rest" cx="${130 - 104 * k}" cy="${y0 + 240 * k}" r="1.6"/><circle class="uled rest" cx="${130 + 104 * k}" cy="${y0 + 240 * k}" r="1.6"/>`;
    };
    // Smoke and CO Alarm: ⌀120 mm, seven rings of fifty holes around the button, the window of the light below
    const SMOKE = () => {
      const k = .1035, holes = [282, 294.8, 307.6, 320.4, 333.2, 346, 358.8].map((r, i) => `<circle cy="-7" r="${r}" stroke-dasharray="0 ${(Math.PI * 2 * r / 50).toFixed(4)}" stroke-dashoffset="${i % 2 ? 0 : (Math.PI * r / 50).toFixed(3)}"/>`).join('');
      const bar = (u) => { const r = 399 * u, a = .145; return `M${(-r * Math.sin(a)).toFixed(2)} ${(r * Math.cos(a)).toFixed(2)} A${r.toFixed(2)} ${r.toFixed(2)} 0 0 0 ${(r * Math.sin(a)).toFixed(2)} ${(r * Math.cos(a)).toFixed(2)}`; };
      return `<defs><radialGradient id="usm1" cx=".46" cy=".42" r=".56">${stp([[0, '#fafbfb'], [.8, '#f3f5f6'], [.95, '#e1e5e8'], [1, '#bcc4ca']])}</radialGradient><radialGradient id="usm2">${stp([[.8, '#565d64', .75], [.9, '#6c737a', .4], [1, '#7c848b', 0]])}</radialGradient>${lg('usm3', [[0, '#fff'], [.6, '#f6f7f8'], [1, '#e6e9ec']], 'x2=".4" y2="1"')}</defs>${floor(130, 145, 40, 4)}
${U(k, 130, 82, `<circle r="600" fill="url(#usm1)"/><path d="M-520 -285 A593 593 0 0 1 520 -285" fill="none" stroke="#fff" stroke-width="9"/><g fill="none" stroke="#131518" stroke-width="12.4" stroke-linecap="round">${holes}</g><circle cx="8" cy="9" r="296" fill="url(#usm2)"/><circle cy="-7" r="266" fill="url(#usm3)"/><path d="M-228 -138 A263 263 0 0 1 228 -138" fill="none" stroke="#fff" stroke-width="7"/><path d="${bar(1)}" fill="none" stroke="#0d0e11" stroke-width="37" stroke-linecap="round"/><path d="${bar(1)}" fill="none" stroke="#45484f" stroke-width="27" stroke-linecap="round"/>`)}<path class="uled bar" transform="translate(130 82)" d="${bar(k)}"/>`;
    };
    // Floodlight: 135 x 65 mm: dark housing, glass panel with 27 light chips, motion lens at the foot
    const CHIPS = [[-31, 281, 18], [31, 281, -18], [-80, 317, -38], [81, 317, 38], ...[375, 431, 546, 602].flatMap((y) => [-100, -37, 35, 98].map((x) => [x, y, 0])), [-78, 489, 0], [0, 489, 0], [78, 489, 0], [-81, 660, 38], [80, 660, -38], [-31, 696, -18], [30, 696, 18]];
    const FLOOD = () => {
      const k = .101, y0 = 16, std = (r, a, b) => `M${-r} ${a + r} A${r} ${r} 0 0 1 ${r} ${a + r} V${b - r} A${r} ${r} 0 0 1 ${-r} ${b - r}Z`, chip = (w, h, c) => CHIPS.map(([x, y, a]) => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${c}"${a ? ` transform="rotate(${-a} ${x} ${y})"` : ''}/>`).join(''), lens = 'M-221 1204 C-221 1125 -125 1066 0 1066 C125 1066 221 1125 221 1204 C221 1282 125 1345 0 1345 C-125 1345 -221 1282 -221 1204Z';
      return `<defs>${lg('usf1', [[0, '#aab2b7'], [.035, '#8f989d'], [.12, '#5f676c'], [.24, '#33383c'], [.45, '#25282b'], [.62, '#2c2f33'], [.82, '#5a5e63'], [.95, '#6f7479'], [1, '#484c51']])}${lg('usf2', [[0, '#c9d0d5', .75], [.07, '#8d959b', .35], [.2, '#000', 0], [.8, '#000', .1], [1, '#000', .5]], DOWN)}${lg('usf3', [[0, '#6a7075'], [.12, '#474c51'], [.2, '#1d1f22'], [.6, '#0f1012'], [1, '#17191b']], DOWN)}${lg('usf7', [[0, '#7d8489', .6], [.55, '#6b7277', .5], [1, '#6b7277', 0]], DOWN)}${lg('usf4', [[0, '#3a3e42', 0], [.1, '#43474b', .8], [.35, '#5d6267'], [.7, '#4b4f54'], [1, '#2a2d30']], DOWN)}<radialGradient id="usf5" cx=".5" cy=".2" r=".85">${stp([[0, '#2a2d30'], [.55, '#17191b'], [.85, '#2a2e31'], [1, '#6a7177']])}</radialGradient><clipPath id="usf6"><path d="${std(270, 43, 943)}"/></clipPath></defs>${floor(130, 153, 26)}
${U(k, 130, y0, `<path d="${std(325, 0, 1350)}" fill="url(#usf1)"/><path d="${std(325, 0, 1350)}" fill="url(#usf2)"/><path d="${std(273, 40, 946)}" fill="url(#usf3)" stroke="#0b0c0d" stroke-width="9"/><g clip-path="url(#usf6)"><path d="M116 236 C190 250 240 250 280 236 V960 H116Z" fill="url(#usf4)"/><path d="M-280 230 L-238 262 V800 L-280 760Z" fill="#7b8388" fill-opacity=".55"/><path d="M-225 256 C-170 178 -90 144 0 144 C90 144 170 178 225 256 L280 200 V30 H-280 V200Z" fill="url(#usf7)"/></g><path d="M-268 640 V313 A268 268 0 0 1 268 313 V640" fill="none" stroke="#dfe5e9" stroke-opacity=".7" stroke-width="5"/>
<path d="${std(147, 204, 767)}" fill="#1c1d1f" stroke="#050506" stroke-width="9"/><path d="M-138 640 V351 A138 138 0 0 1 60 226" fill="none" stroke="#5b6166" stroke-width="4"/><circle cx="0" cy="985" r="6" fill="#08090a" stroke="#8b9297" stroke-width="2"/>`)}
<g class="lamps" transform="translate(130 ${y0}) scale(${k})">${chip(39, 31, 4)}</g><g class="shine" transform="translate(130 ${y0}) scale(${k})" fill="#e3b365">${CHIPS.map(([x, y, a]) => `<rect x="${x - 17}" y="${y - 14}" width="34" height="7" rx="3"${a ? ` transform="rotate(${-a} ${x} ${y})"` : ''}/>`).join('')}</g>
<circle class="uled" cx="130" cy="${(y0 + 115 * k).toFixed(2)}" r="1.1"/><path class="pir" fill="url(#usf5)" stroke="#060708" stroke-width="9" transform="translate(130 ${y0}) scale(${k})" d="${lens}"/>${U(k, 130, y0, `<path d="M-205 1170 C-180 1112 -98 1080 0 1080 C98 1080 180 1112 205 1170" fill="none" stroke="#7b8287" stroke-opacity=".7" stroke-width="6"/><path d="M-150 1290 C-60 1340 60 1340 150 1290" fill="none" stroke="#c3cace" stroke-opacity=".5" stroke-width="10" stroke-linecap="round"/>`)}`;
    };
    // Siren: 139.9 x 139.9 mm, a perforated plate in a rounded frame that lights up; the driver shows through the holes
    const SIREN = () => {
      const k = .0829, oct = (r, f, c) => { const s = [[1, 1], [1, -1], [-1, -1], [-1, 1]], q = f + c; return `M${-f} ${-r} H${f} C${q} ${-r} ${r} ${-q} ${r} ${-f} V${f} C${r} ${q} ${q} ${r} ${f} ${r} H${-f} C${-q} ${r} ${-r} ${q} ${-r} ${f} V${-f} C${-r} ${-q} ${-q} ${-r} ${-f} ${-r}Z`; };
      const lite = (r, f, c) => oct(r * k, f * k, c * k).replace(/-?\d+\.\d+/g, (v) => (+v).toFixed(2));
      return `<defs>${lg('usq1', [[0, '#e9ecee'], [.5, '#d3d8dc'], [1, '#b3bbc1']], DOWN)}${lg('usq2', [[0, '#fbfcfc'], [.5, '#f0f2f4'], [1, '#dde1e5']], 'x2=".5" y2="1"')}<pattern id="usq3" width="43.2" height="42.4" x="-21.6" y="-10.6" patternUnits="userSpaceOnUse"><circle cx="21.6" cy="10.6" r="6.6" fill="#fff"/><circle cx="0" cy="31.8" r="6.6" fill="#fff"/><circle cx="43.2" cy="31.8" r="6.6" fill="#fff"/></pattern><pattern id="usq7" width="43.2" height="42.4" x="-21.6" y="-10.6" patternUnits="userSpaceOnUse"><circle cx="21.6" cy="10.6" r="8.6" fill="#fff"/><circle cx="0" cy="31.8" r="8.6" fill="#fff"/><circle cx="43.2" cy="31.8" r="8.6" fill="#fff"/></pattern><mask id="usq4" maskUnits="userSpaceOnUse" x="-640" y="-640" width="1280" height="1280"><path d="M-300 -592 H300 C440 -592 592 -440 592 -300 V300 C592 430 450 583 310 583 H205 L140 520 H-140 L-205 583 H-310 C-450 583 -592 430 -592 300 V-300 C-592 -440 -440 -592 -300 -592Z" fill="url(#usq3)"/><circle r="285" fill="url(#usq7)"/></mask><radialGradient id="usq5" cy=".55">${stp([[0, '#9da3a8'], [.6, '#6c7277'], [1, '#4c5156']])}</radialGradient></defs>${floor(130, 141, 44, 3.4)}
${U(k, 130, 82, `<path d="${oct(699.5, 250, 200)}" fill="url(#usq1)" stroke="#a9b1b8" stroke-width="7"/><path d="${oct(686, 250, 193)}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="9"/><path d="${oct(640, 248, 169)}" fill="#9ea6ad"/><path d="${oct(634, 248, 166)}" fill="url(#usq2)"/><path d="${oct(624, 248, 161)}" fill="none" stroke="#fff" stroke-width="9"/><g mask="url(#usq4)"><rect x="-640" y="-640" width="1280" height="1280" fill="#43484d"/><circle r="272" fill="url(#usq5)" stroke="#050607" stroke-width="22"/></g>`)}<path class="lring" transform="translate(130 82)" d="${lite(668, 249, 184)}"/>`;
    };
    const CHIME = () => `<ellipse cx="130" cy="142" rx="36" ry="4" fill="url(#uso)"/><circle cx="130" cy="90" r="52" fill="#d5dadd"/><circle cx="130" cy="90" r="51.4" fill="url(#usf)"/><circle cx="130" cy="90" r="51.4" fill="url(#usg)" stroke="#83898e" stroke-width=".7"/><g class="vols">${[-2, -1, 0, 1, 2].map((i) => `<circle cx="${(130 + 60 * Math.sin(i * .17)).toFixed(1)}" cy="${(90 - 60 * Math.cos(i * .17)).toFixed(1)}" r="2.2"/>`).join('')}</g>`;
    const DEV = {
      // [title, body, places of what is detected, magnet: x, y, w, h, travel, gap line y, drawing]
      unifi_sense: ['UniFi All-In-One Sensor', SENSE, { motion: [86, 128], alarm: [86, 38], glass: [178, 38], leak: [86, 82], lens: [130, 132], wave: [130, 22] }, [151.6, 99.6, 16, 48, 18, 123.6, pill]],
      unifi_entry: ['UniFi Entry Sensor', ENTRY, { motion: [80, 118], alarm: [80, 44], glass: [178, 38], leak: [80, 134], lens: [119, 60], wave: [119, 26] }, [140.4, 83.6, 21.3, 64.4, 20, 116, ENTRYM]],
      unifi_entry_recessed: ['UniFi Recessed Entry Sensor', RECESS, { motion: [160, 138], alarm: [160, 32], glass: [160, 32], leak: [160, 138], lens: [96, 82], wave: [96, 34] }, [124.3, 56.1, 51.7, 51.7, 17, 82, RECESSM]],
      unifi_motion: ['UniFi Motion Sensor', MOTION, { motion: [78, 116], alarm: [84, 44], glass: [178, 44], leak: [178, 134], lens: [130, 84], wave: [130, 20] }],
      unifi_glass_break: ['UniFi Glass Break Sensor', GLASS, { motion: [78, 116], alarm: [84, 44], glass: [176, 62], leak: [178, 134], lens: [130, 102], wave: [130, 14] }],
      unifi_environmental: ['UniFi Environmental Sensor', ENVIR, { motion: [58, 118], alarm: [204, 44], glass: [204, 44], leak: [96, 149], leak2: [196, 148], probe: 170, lens: [130, 88], wave: [130, 30] }],
      unifi_smoke_co: ['UniFi Smoke and CO Alarm', SMOKE, { alarm: [130, 82], motion: [58, 118], glass: [204, 44], leak: [204, 134], lens: [130, 82], wave: [130, 22] }],
      unifi_air_quality: ['UniFi Air Quality Sensor', AIR, { alarm: [130, 30], motion: [58, 140], glass: [204, 40], leak: [204, 140], lens: [130, 56], wave: [130, 38] }],
      unifi_floodlight: ['UniFi Floodlight', FLOOD, { light: [130, 65], motion: [76, 128], alarm: [80, 44], glass: [178, 38], leak: [178, 134], lens: [130, 137], wave: [130, 18] }],
      unifi_siren: ['UniFi Siren', SIREN, SOUND],
      siren: ['', () => `<rect x="86" y="70" width="88" height="66" rx="10" fill="url(#usw)" ${EDGE}/><path d="M104 84 H156 M104 92 H156 M104 100 H156 M104 108 H156 M104 116 H156 M104 124 H156" stroke="#8b949c" stroke-width="2.6" stroke-linecap="round"/><path class="lens2" d="M98 70 V52 A32 24 0 0 1 162 52 V70Z"/><path d="M106 64 V52 A24 18 0 0 1 122 36" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/><rect x="92" y="66" width="76" height="7" rx="2" fill="#c9d0d6" ${EDGE}/>`, SOUND],
      unifi_chime: ['UniFi Smart Chime', CHIME, SOUND],
      chime: ['', () => `<rect x="90" y="30" width="80" height="106" rx="16" fill="url(#usw)" ${EDGE}/><g class="vols">${[-2, -1, 0, 1, 2].map((i) => `<circle cx="${130 + i * 10}" cy="46" r="2.6"/>`).join('')}</g><g fill="#8b949c">${Array.from({ length: 5 }, (_, i) => `<rect x="106" y="${84 + i * 8}" width="48" height="3.4" rx="1.7"/>`).join('')}</g><circle cx="130" cy="66" r="9" fill="url(#usd)" stroke="#c3cad1"/>`, SOUND],
    };
    const DEFS = `<defs><linearGradient id="usp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d4854"/><stop offset="1" stop-color="#262e37"/></linearGradient><linearGradient id="usw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#f1f4f6"/><stop offset="1" stop-color="#d3d9df"/></linearGradient>
      <radialGradient id="usd" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d9dfe4"/></radialGradient>
      ${lg('usx', [[0, '#b0b7bd'], [.05, '#d9dde1'], [.16, '#f0f2f3'], [.5, '#fbfcfc'], [.84, '#eef0f2'], [.95, '#cfd5d9'], [1, '#a3abb2']])}${lg('usy', [[0, '#fff', .8], [.035, '#fff', 0], [.3, '#8d969e', 0], [.6, '#8d969e', .07], [.85, '#8d969e', .22], [1, '#8d969e', .36]], DOWN)}<radialGradient id="uso">${stp([[0, '#000', .55], [.55, '#000', .28], [1, '#000', 0]])}</radialGradient>
      <radialGradient id="usl"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#fdf3d6" stop-opacity=".75"/><stop offset="1" stop-color="#fdf3d6" stop-opacity="0"/></radialGradient><radialGradient id="ush"><stop offset="0" stop-color="#8c9aa8" stop-opacity=".6"/><stop offset="1" stop-color="#8c9aa8" stop-opacity="0"/></radialGradient>
      <pattern id="usf" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#979ca0"/>${Array.from({ length: 35 }, (_, n) => [n % 5, (n / 5 | 0) - 1]).map(([i, j]) => { const x = i * 1.8, y = j * 1.8 + [0, .9, .3, 1.2, .6][i], q = (i * 7 + ((j + 5) % 5) * 3) % 5; return `<path d="M${(x + .1).toFixed(2)} ${(y + 1.5).toFixed(2)} L${(x + .8).toFixed(2)} ${(y + .15).toFixed(2)} L${(x + 1.5).toFixed(2)} ${(y + 1.3).toFixed(2)}" stroke="${['#fff', '#e3e6e8', '#f3f4f5', '#d3d7da', '#eceeef'][q]}" stroke-width=".85" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${(x + (q % 2 ? 1.1 : .7)).toFixed(2)} ${(y + 1).toFixed(2)} l${q % 2 ? .45 : -.3} .8" stroke="${['#3f4448', '#63696e', '#4c5156', '#7c8287', '#565c61'][q]}" stroke-width=".85" stroke-linecap="round"/>`; }).join('')}</pattern><radialGradient id="usg" cx=".42" cy=".36" r=".68"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></radialGradient></defs>`;
    // places around the device: the size depends on how many entities are set, never on a state
    const place = (i, n, wide, H = 170) => {
      const F = H - 12;
      if (wide) { const c = n > 8 ? 4 : 2, r = Math.ceil(n / c); return [(c === 2 ? [28, 232] : [13, 247, 37, 223])[i % c], 6 + (i / c | 0) * (F / r) + F / 2 / r, Math.min(c === 2 ? 1.35 : .92, F / r / 27)]; } // beside the wide white drum, never on it
      if (n <= 8) { const r = Math.ceil(n / 2), k = [0, 1.7, 1.6, 1.5, 1.35][r], y = r === 1 ? H / 2 : 6 + (i / 2 | 0) * (F / r) + F / 2 / r; return [i % 2 ? 226 : 34, y, k]; }
      const r = Math.ceil(n / 4), k = Math.min(1.3, F / r / 25), y = 6 + (i / 4 | 0) * (F / r) + F / 2 / r; return [[19, 241, 52, 208][i % 4], y, k];
    };
    // no value: the icon small and grey in a dashed box with a cross (unavailable) or yellow in a dotted box with « ? » (unknown)
    const Q = 'M-2.2 -2 Q-2.2 -4.6 0 -4.6 Q2.4 -4.6 2.4 -2.4 Q2.4 -.8 0 .4 V1.6 M0 4.4 V4.6';
    const miss = (i, v) => (v === 'unavailable' ? `<rect class="bx" x="-10.6" y="-10.6" width="21.2" height="21.2" rx="3" stroke-dasharray="4 2.8"/>${ico(i, .56, 0)}<path class="x" d="M4 4 L10 10 M10 4 L4 10"/>` : `<rect class="bx" x="-10.6" y="-10.6" width="21.2" height="21.2" rx="4" stroke-dasharray=".2 3.2"/>${ico(i, .5, 2)}<g transform="translate(6 -5.6)"><path class="x" d="${Q}"/></g>`);
    // what is detected, drawn 34 units wide next to (or on) the device: value → figure
    const FIG = {
      motion: (v) => [I.motion, v === 'on' ? 'orange' : 'ghost'], smoke: (v) => [I.smoke, v === 'on' ? 'red' : 'ghost'], co: (v) => [I.co, v === 'on' ? 'pink' : 'ghost'],
      glass: (v) => [I.glass + (v === 'on' ? '<path d="M-1 -1 L-8 -6 M-1 -1 L2 -10 M-1 -1 L8 -3 M-1 -1 L5 10 M-1 -1 L-5 10 M-4 -3 L1 -5 L4 -2 L3 4 L-3 4Z" stroke-width="1.3"/>' : '<path d="M-4 -2 L1 -7 M-4 4 L4 -4" stroke-width="1"/>'), v === 'on' ? 'cyan' : 'ghost'],
      alarm: (v) => (v === 'smoke' ? [I.smoke, 'red'] : v === 'co' ? [I.co, 'pink'] : /^(none|off|)$/.test(v) ? [I.alarm, 'ghost'] : [I.alarm, 'red']),
      light: () => ['', 'ghost'], siren: () => ['', 'ghost'],
      ring: (v) => [I.bell + (v === 'none' ? '' : '<path d="M-10 -8 Q-13 -3 -11 2 M10 -8 Q13 -3 11 2"/>'), v === 'none' ? 'ghost' : 'orange'], tone: (v) => [I.note, v === 'none' ? 'ghost' : 'cyan'], buzz: (v) => [I.buzz, v === 'none' ? 'ghost' : 'red'],
      leak: (v) => [I.leak, v === 'on' ? 'water' : 'ghost'], leak2: (v) => [I.leak, v === 'on' ? 'water' : 'ghost'],
    };
    const RANK = (v) => (v === 'off' || v === 'none' ? 0 : v === 'unknown' ? 1 : v === 'unavailable' ? 2 : 3);
    // o: { on: {kind: value} drawn on the device, marks: [{kind, v, id, label, a}], band: air quality level }
    const scene = (model, o) => {
      const [, body, P, G, X = {}] = DEV[model], on = o.on, act = (k) => on[k] !== undefined && RANK(on[k]) === 3, hot = act('alarm') || act('smoke') || act('co'), one = model === 'unifi_smoke_co', lit = act('light') && on.light === 'on', loud = act('siren'), rung = ['ring', 'tone', 'buzz'].find(act);
      let back = '', front = '';
      const [lx, ly] = P.lens, [wx, wy] = P.wave;
      if (act('motion')) back += `<g class="arcs">${[23, 30, 37].map((r, i) => `<path style="animation-delay:${i * .25}s" d="M${lx - r} ${ly - r * .62} A${r * 1.18} ${r * 1.18} 0 0 0 ${lx - r} ${ly + r * .62} M${lx + r} ${ly - r * .62} A${r * 1.18} ${r * 1.18} 0 0 1 ${lx + r} ${ly + r * .62}"/>`).join('')}</g>`;
      if (hot) back += one ? `<circle class="hot" cx="${lx}" cy="${ly}" r="66"/><g class="waves">${[66.5, 71.5].map((r) => `<path d="M${lx - r * .94} ${ly - r * .34} A${r} ${r} 0 0 0 ${lx - r * .94} ${ly + r * .34} M${lx + r * .94} ${ly - r * .34} A${r} ${r} 0 0 1 ${lx + r * .94} ${ly + r * .34}"/>`).join('')}</g>`
        : `<g class="waves">${[12, 20, 28].map((r, i) => `<path style="animation-delay:${i * .2}s" d="M${wx - r} ${wy - 2} A${r} ${r} 0 0 1 ${wx + r} ${wy - 2}"/>`).join('')}</g>`;
      if (model === 'unifi_floodlight') back += '<ellipse cx="130" cy="86" rx="78" ry="84" fill="url(#ush)"/>';
      if (lit) back += `<ellipse class="ubeam" cx="130" cy="74" rx="125" ry="92" fill="url(#usl)" style="opacity:${(.25 + .75 * (o.level ?? 1)).toFixed(2)}"/>`;
      if (loud || rung) back += `<g class="waves w-${loud ? 'siren' : rung}">${(loud ? [66, 77, 88] : [62, 71]).map((r, i) => `<path style="animation-delay:${i * .2}s" d="M${130 - r * .9} ${84 - r * .44} A${r} ${r} 0 0 0 ${130 - r * .9} ${84 + r * .44} M${130 + r * .9} ${84 - r * .44} A${r} ${r} 0 0 1 ${130 + r * .9} ${84 + r * .44}"/>`).join('')}</g>`;
      if (act('leak')) back += `<ellipse class="pud" cx="${model === 'unifi_environmental' ? 130 : 136}" cy="152" rx="${model === 'unifi_environmental' ? 66 : 58}" ry="11"/><ellipse class="rip" cx="130" cy="152" rx="34" ry="5"/>`;
      if (on.leak2 !== undefined) front += `<path d="M130 126 C130 150 ${P.probe || 178} 122 ${P.probe || 178} 139" fill="none" stroke="#9aa3ab" stroke-width="3.4"/><path d="M130 126 C130 150 ${P.probe || 178} 122 ${P.probe || 178} 139" fill="none" stroke="#f1f4f6" stroke-width="2.2"/><rect x="${(P.probe || 178) - 9}" y="138" width="18" height="9" rx="2" fill="#f4f6f8" ${EDGE}/>`;
      if (G && (on.contact !== undefined || /entry/.test(model))) {
        const v = on.contact === undefined ? 'off' : on.contact, open = v === 'on', [x, y, w, h, dx, gy] = G, edge = dx > 0 ? x : x + w;
        front += `<g class="mg ${lost(v) ? v : open ? 'open' : 'shut'}"><g class="mag" style="--dx:${open ? dx : 0}px">${G[6](x, y, w, h)}</g><path class="gap" d="${open ? `M${edge} ${gy - 13} V${gy + 13} M${edge + dx - Math.sign(dx) * 1.5} ${gy - 13} V${gy + 13} M${edge + dx * .1} ${gy} H${edge + dx * .84}` : `M${edge - 2} ${gy} H${edge + 2}`}"/>${lost(v) ? `<rect class="bx" x="${x - 2.5}" y="${y - 2.5}" width="${w + 5}" height="${h + 5}" rx="4" stroke-dasharray="${v === 'unavailable' ? '5 3.4' : '.2 4'}"/>${at(x + w / 2, gy, `<path class="x" d="${v === 'unavailable' ? 'M-3.4 -3.4 L3.4 3.4 M3.4 -3.4 L-3.4 3.4' : Q}"/>`, 1.2)}` : ''}</g>`;
      }
      if (hot && one) front += `<circle cx="${lx}" cy="${ly}" r="25" fill="#20262c"/>`;
      for (const k of Object.keys(FIG)) {
        const v = on[k]; if (v === undefined) continue;
        const duo = one && /^(smoke|co)$/.test(k) && on.smoke !== undefined && on.co !== undefined, [x, y] = duo ? [k === 'co' ? 141.5 : 118.5, 82] : P[k] || P.alarm, s = lost(v) ? null : FIG[k](v), big = one ? 1.5 : k === 'glass' && model === 'unifi_glass_break' ? 1.9 : /^(motion|ring|tone|buzz)$/.test(k) ? 1.6 : 1.35;
        if (/^(light|siren)$/.test(k)) { if (!s) front += `<circle cx="${x}" cy="${y}" r="${k === 'light' ? 14 : 21}" fill="#20262c"/>`; else continue; }
        front += at(x, y, s ? s[0] : miss(k === 'alarm' ? I.alarm : k === 'light' ? I.lamp : k === 'siren' ? I.siren : k === 'ring' ? I.bell : FIG[k]('on')[0], v), duo ? .95 : big, `fg f-${k} ${s ? s[1] + (one && s[1] === 'ghost' ? ' etch' : '') : `mk ${v === 'unavailable' ? 'na' : 'unk'}`}`);
        if (s && k.startsWith('leak') && v === 'on') front += `<path class="dr" d="M${x - 14} ${y - 16} q-2.6 4 0 6 q2.6 -2 0 -6 M${x + 14} ${y - 20} q-2.6 4 0 6 q2.6 -2 0 -6"/>`;
      }
      if (X.back) back += X.back(o); if (X.front) front += X.front(o); // devices of a card of its own
      const vals = Object.values(on), dead = o.dead !== undefined ? o.dead : vals.length ? vals.every((v) => v === 'unavailable') : o.band === -1, led1 = (o.marks.find((m) => m.kind === 'led') || {}).v, n = o.marks.length, volm = o.marks.find((m) => m.kind === 'vol'), vol = volm && (lost(volm.v) ? volm.v : parseFloat(volm.v));
      // more than ten marks: those in their normal state step back (smaller inside the same place), what is switched off or wrong stands out
      const marks = o.marks.map((m, i) => { const wide = model === 'unifi_air_quality' || X.wide, [x, y, k] = place(i, n, wide, X.h), [ic, f, c] = M[m.kind], v = m.v, gone = lost(v) && !(v === 'unknown' && m.a.event), cl = gone ? (v === 'unavailable' ? 'na' : 'unk') : c(v, m.a), calm = n > 10 && (/^(calm|good|blue)$/.test(cl) || (m.kind === 'press' && cl === 'dim')) && !m.a.fresh, d = gone ? miss(ic, v) : f(v, m.a);
        return at(+x.toFixed(1), +y.toFixed(1), `<title>${esc(m.label)}</title><rect x="-13" y="-13" width="26" height="26" fill="transparent" stroke="none"/>${calm ? `<g class="qt"${wide ? '' : ' transform="scale(.74)"'}>${d}</g>` : d}`, k, `mk ${cl}${n > 10 && cl === 'dim' && !calm ? ' odd' : ''}" data-eid="${esc(m.id)}`); }).join('');
      return `<rect width="260" height="${X.h || 170}" rx="12" fill="url(#usp)"/>${SH(model)}${back}<g class="dev l-${led1 === undefined ? 'no' : led1}${dead ? ' dead' : ''}${lit ? ' lampon' : ''}${act('motion') ? ' seen' : ''}${loud ? ' loud' : ''}${hot ? ' al' : ''}${vol === undefined ? '' : ` v-${lost(vol) ? vol : vol > 0 ? Math.max(1, Math.min(5, Math.ceil(vol / 20))) : 0}`}${o.band === undefined ? '' : ` b${o.band}`}${o.marks.some((m) => m.kind === 'w_ring' && m.v === 'off') ? ' dark' : ''}">${body()}</g>${front}${marks}`;
    };

    const CSS_USP = `
.usp-on .head{flex-wrap:nowrap}.usp-on .title{display:block;min-width:0;white-space:nowrap;text-overflow:ellipsis}.usp-on .badge{flex:none;max-width:58%;box-sizing:border-box;overflow:hidden;text-overflow:ellipsis}
/* the line of text under the drawing keeps its place when there is nothing to say: the card has the same height in every state */
svg.usp~:is(.alert:not(#dsalert),.line,.sub):not([hidden]){display:block!important;box-sizing:border-box;height:22px;margin:4px 0 0!important;padding:0 8px!important;font-size:12px;line-height:22px;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}svg.usp~.alert:not(.on,#dsalert){visibility:hidden}svg.usp~.alert ha-icon{--mdc-icon-size:16px;vertical-align:-2px;margin-inline-end:6px}svg.usp~[hidden]{display:none}
.compact svg.usp{height:calc(100% * min(1,var(--illus-scale,1)));max-width:none;margin:0}svg.usp~.ctl.keep{display:flex;min-height:28px}.usp-chart .msg{box-sizing:border-box;display:flex;align-items:center;justify-content:center;min-height:var(--uh,115px);padding:0 4px}
svg.usp{display:block;width:100%;max-width:calc(320px * var(--illus-scale,1));height:auto;margin:6px auto 0;overflow:hidden;filter:none!important;opacity:1!important;cursor:pointer;border-radius:10px;font-family:var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
.usp .dead{filter:brightness(.5)}
.usp .uled{fill:#c3cad1}.usp .l-no .uled.rest{fill:#2f9bff}.usp .l-no.dead .uled.rest{fill:#1c2126}.usp .l-on .uled{fill:#2f7bff;filter:drop-shadow(0 0 3px #2f7bff)}.usp .l-off .uled{fill:#1c2126}.usp .l-unavailable .uled,.usp .l-unknown .uled{fill:none;stroke:#7b848c;stroke-width:1;stroke-dasharray:1.4 1}.usp .l-unknown .uled{stroke:#c79200}
.usp .l-no .uled.under{fill:none}.usp .uled.bar{fill:none!important;stroke:none;stroke-width:2.8;stroke-linecap:round}.usp .l-on .uled.bar{stroke:#2f7bff}.usp .l-off .uled.bar{stroke:#0b0d0f}.usp .l-unavailable .uled.bar{stroke:#98a1aa;stroke-width:2;stroke-dasharray:3 3.6}.usp .l-unknown .uled.bar{stroke:#ffd54f;stroke-width:2;stroke-dasharray:.1 4}.usp .al .uled.bar{stroke:#ff3b2d;stroke-width:3.2;stroke-dasharray:none;filter:drop-shadow(0 0 4px #ff3b2d)}
.usp .band{fill:none;stroke:#aab2ba;stroke-width:3.4;stroke-linecap:round}.usp .b-2 .band{stroke:#ffd54f;stroke-dasharray:.2 7}.usp .b0 .band{stroke:#2fd36b;filter:drop-shadow(0 0 4px #2fd36b)}.usp .b1 .band{stroke:#ffd23d;filter:drop-shadow(0 0 4px #ffd23d)}.usp .b2 .band{stroke:#ff4b3e;filter:drop-shadow(0 0 4px #ff4b3e)}.usp .b3 .band{stroke:#b04bff;filter:drop-shadow(0 0 6px #b04bff);animation:usblink 1.4s ease-in-out infinite}.usp .dark .band{stroke-width:1.6;filter:none;animation:none}
.usp .mk,.usp .fg{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;color:#eef3f7}.usp .fl{fill:currentColor}.usp .mk{pointer-events:auto;cursor:pointer}
.usp .tx{fill:currentColor;stroke:none;font-size:9px;font-weight:700;text-anchor:middle}
.usp .qt{opacity:.62}.usp .good{color:#4fd07a}.usp .calm{color:#9fb4a8}.usp .dim{color:#7d8790}.usp .bad{color:#ff5a4f}.usp .warn{color:#ffb02e}.usp .blue{color:#5b9bff}.usp .cut{stroke:#ff6b60}.usp .odd{color:#dfe5ea}

.usp .warm{color:#ffe08a}.usp .lamps{fill:#c08a3c}.usp .lampon .lamps{fill:#fff;stroke:#fff;stroke-width:12;stroke-linejoin:round;filter:drop-shadow(0 0 22px #fff3cf)}.usp .lampon .shine{display:none}.usp .seen .pir{fill:#7a4a10;stroke:#ffa726;stroke-width:14}
.usp .lring{fill:none;stroke:none;stroke-width:5.4}.usp .loud .lring{stroke:#ff2d20;filter:drop-shadow(0 0 5px #ff2d20);animation:usblink .5s steps(2,jump-none) infinite}.usp .lens2{fill:#8f2a24;stroke:#5e1a16;stroke-width:1}.usp .loud .lens2{fill:#ff3b2d;filter:drop-shadow(0 0 8px #ff2d20);animation:usblink .5s steps(2,jump-none) infinite}
.usp .vols circle{fill:#aeb6bd;stroke:#8b949c;stroke-width:.6}.usp .w-ring.waves path{stroke:#ffa726}.usp .w-tone.waves path{stroke:#5fe0f2}.usp .v-unavailable .vols circle,.usp .v-unknown .vols circle{fill:none;stroke-dasharray:1.4 1}.usp .v-unknown .vols circle{stroke:#c79200}
.usp .v-1 .vols circle:nth-child(-n+1),.usp .v-2 .vols circle:nth-child(-n+2),.usp .v-3 .vols circle:nth-child(-n+3),.usp .v-4 .vols circle:nth-child(-n+4),.usp .v-5 .vols circle{fill:#fff;stroke:#5b9bff;filter:drop-shadow(0 0 2px #7fb1ff)}
.usp .bad .tri{fill:currentColor;fill-opacity:.25}.usp .na{color:#98a1aa}.usp .unk{color:#ffd54f}.usp .x{stroke-width:2.2}.usp .na .x{stroke:#dfe4e8}
.usp .ghost{color:#6c7781;opacity:.75}.usp .etch{color:#c3cad0;opacity:1}.usp .orange{color:#ffa726}.usp .red{color:#ff4a3d}.usp .pink{color:#ff4f9a}.usp .cyan{color:#5fe0f2}.usp .water{color:#58b4ff}
.usp .orange,.usp .red,.usp .pink,.usp .cyan{animation:usblink 1.1s ease-in-out infinite}
.usp .f-alarm,.usp .f-smoke,.usp .f-co{stroke-width:2}
.usp .arcs path{fill:none;stroke:#ffa726;stroke-width:2.6;stroke-linecap:round;animation:usblink 1.2s ease-in-out infinite}.usp .waves path{fill:none;stroke:#ff4a3d;stroke-width:3;stroke-linecap:round;animation:usblink .8s ease-in-out infinite}.usp .hot{fill:#ff4a3d;fill-opacity:.3}
.usp .pud{fill:#3f9be8;fill-opacity:.8;stroke:#a9d9ff;stroke-width:1.2}.usp .rip{fill:none;stroke:#d7eeff;stroke-width:1.2;animation:usblink 1.6s ease-in-out infinite}.usp .dr{fill:#7cc7ff;animation:usdrop 1.3s ease-in infinite}
.usp .mag{transform:translateX(var(--dx))}.usp .gap{fill:none;stroke-width:2.4;stroke-linecap:round;stroke:#4fd07a}.usp .open .gap{stroke:#ffb02e}.left_open .usp .open .gap{stroke:#ff4a3d;stroke-width:3.4;animation:usblink .8s infinite}
.usp .mg.unavailable .mag,.usp .mg.unknown .mag{opacity:.35}.usp .mg .bx,.usp .mg .x{fill:none;stroke:#dfe4e8;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.usp .mg.unknown .bx,.usp .mg.unknown .x{stroke:#ffd54f}.usp .mg.unavailable .gap,.usp .mg.unknown .gap{display:none}
@keyframes usblink{50%{opacity:.35}}@keyframes usdrop{0%{transform:translateY(-6px);opacity:0}30%{opacity:1}100%{transform:translateY(16px);opacity:0}}
.noanim .usp *{animation:none!important;transition:none!important}@media (prefers-reduced-motion:reduce){.usp *{animation:none!important;transition:none!important}}
`;
    // how long an event stays « now »: an event has a start and no end
    const HOLD = { alarm: 300, maint: 3600, aevent: 300, press: 30, ring: 10, tone: 10, buzz: 10 };
    const eventOf = (s, sec) => { const t = Date.parse(String(s && s.state)), age = (Date.now() - t) / 1000; return age > -60 && age < sec ? sec - age : 0; };
    return {
      has: (m) => Object.hasOwn(DEV, m || ''), title: (m) => DEV[m][0], css: CSS_USP, scene,
      // a card with devices of its own: { model: [title, drawing, places, , { h: height of the stage, wide, back, front }] }, marks and translation keys
      add: (dev, marks, keys) => { Object.assign(DEV, dev); Object.assign(M, marks); Object.assign(KEYS, keys); },
      kit: { at, esc, lost, stp, lg, U, DOWN, floor, both, num, word, ico, toggle, value, sw, plain, I, EDGE },
      eventOf,
      options: (...ms) => ms.map((m) => ({ value: m, label: DEV[m][0] })),
      svg: (label, m) => `<svg class="usp" viewBox="0 0 260 ${((DEV[m] || [])[4] || {}).h || 170}" role="img" text-rendering="geometricPrecision" aria-label="${esc(label)}">${DEFS}<g class="usg"></g></svg>`,
      // an event entity as an on / off state: its type while it is recent, else off; unknown = it never fired
      calm: (s, id, sec = HOLD.alarm) => (!s || !/^event\./.test(id || '') || s.state === 'unavailable' ? s : { ...s, state: eventOf(s, sec) ? String((s.attributes || {}).event_type || 'on') : 'off' }),
      // ids: [entity id, kind if the entity does not tell]; band: air quality level
      draw(card, ids, band, level, own) {
        const h = card._hass, on = {}, marks = [], seen = new Set(), now = []; let leaks = 0;
        for (const [id, def] of ids) {
          if (!id || seen.has(id)) continue; seen.add(id);
          const s = h.states[id] || { state: 'unavailable', attributes: {} }, ev = /^event\./.test(id), a = s.attributes || {};
          let kind = kindOf(h, id, s, def), v = String(s.state);
          if (kind === 'leak' && leaks++) kind = 'leak2';
          const once = ev || /^(press|ring|tone|buzz)$/.test(kind), left = once ? eventOf(s, (kind === 'ring' && Number(card._c.ring_seconds)) || (/^e_/.test(kind) && Number(card._c.event_seconds)) || HOLD[kind] || 30) : 0; if (left) now.push(left);
          if (Object.hasOwn(M, kind)) {
            let txt = v; try { txt = (h.formatEntityState && h.formatEntityState(s)) || v; } catch (e) { /* raw state */ }
            marks.push({ kind, v, id, label: `${a.friendly_name || id}: ${ev && a.event_type ? a.event_type : txt}`, a: { fresh: left > 0, last: lost(v) ? '' : a.event_type || '', event: ev || kind === 'press', text: txt, low: Number(card._c.battery_low) || 20, unit: { '°C': '°', '°F': '°', '%': '%', lx: '', lux: '' }[a.unit_of_measurement] || '' } });
          } else {
            if (/^(siren|light)$/.test(kind) && !lost(v)) v = ON.test(v) ? 'on' : 'off';
            else if (kind === 'ring' && /^(on|off)$/.test(v)) v = v === 'on' ? 'on' : 'none';
            else if (once && v !== 'unavailable' && !(kind === 'ring' && v === 'unknown' && !ev)) v = left ? (kind === 'ring' ? 'on' : String(a.event_type || 'on')) : 'none';
            if (on[kind] === undefined || RANK(v) > RANK(on[kind])) on[kind] = v;
          }
        }
        clearTimeout(card._uspT); card._uspT = now.length ? setTimeout(() => card.isConnected && card._render(), Math.min(...now) * 1000 + 200) : 0;
        const svg = card._root.querySelector('svg.usp'), g = svg.querySelector('.usg'), html = scene(card._c.model, { on, marks, band, level, ...own });
        card._card.classList.add('usp-on');
        if (card._usp !== html || !g.firstChild) { card._usp = html; g.innerHTML = html; }
        if (!svg._bound) { svg._bound = true; svg.addEventListener('click', (e) => { const m = e.target.closest && e.target.closest('[data-eid]'); if (m) { e.stopPropagation(); e.stopImmediatePropagation(); card._more(m.dataset.eid); } }, true); }
        return on;
      },
    };
  })();

  const CSS = `
:host{display:block;height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{position:relative;display:block;padding:10px 12px 12px;overflow:hidden;--ms-ok:var(--appliance-ok-color,#43a047);--ms-alert:var(--appliance-alert-color,#e53935);--ms-cold:var(--appliance-cold-color,#4a90d9);--ms-c:var(--ms-ok)}
ha-card.motion{--ms-c:var(--ms-alert)}ha-card.recent{--ms-c:var(--ms-cold)}ha-card.unavailable,ha-card.unknown{--ms-c:#8a929a}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;white-space:nowrap;background:color-mix(in srgb,var(--ms-c) 22%,transparent);color:var(--ms-c)}
svg{display:block;width:100%;max-width:calc(360px * var(--illus-scale,1));height:auto;margin:8px auto 0;border-radius:10px;cursor:pointer;overflow:visible}
.line{min-height:0;margin-top:6px;text-align:center;font-size:12px;font-weight:600;color:var(--ms-c)}.line:empty{display:none}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:6px;margin-top:8px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}
.tile.hide{display:none}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.bad .v{color:var(--ms-alert)}
/* ---- illustration ---- */
.arc{fill:none;stroke:#2ea88a;stroke-linecap:round;vector-effect:non-scaling-stroke;transform-box:view-box;transform-origin:108px 54px;opacity:0;animation:msarc var(--p) ease-out infinite}
ha-card{--p:4.8s}ha-card.motion{--p:1.15s}ha-card.recent{--p:6s}
.motion .arc{stroke:#e53935;animation-name:msarcm}
.unavailable .arc,.unknown .arc{display:none}
.a1{animation-delay:0s}.a2{animation-delay:calc(var(--p) * -.2)}.a3{animation-delay:calc(var(--p) * -.4)}.a4{animation-delay:calc(var(--p) * -.6)}.a5{animation-delay:calc(var(--p) * -.8)}
@keyframes msarc{0%{transform:scale(1);opacity:.55;stroke-width:2}100%{transform:scale(var(--sc,8.4));opacity:0;stroke-width:6}}
@keyframes msarcm{0%{transform:scale(1);opacity:.95;stroke-width:2.6}100%{transform:scale(var(--sc,8.4));opacity:0;stroke-width:8}}
.alertglow{fill:url(#msglow);opacity:0}.motion .alertglow{animation:mspulse 1.1s ease-in-out infinite}
.lensglow{fill:var(--ms-alert);opacity:0}.motion .lensglow{animation:mslens .7s ease-in-out infinite}
.led{fill:var(--ms-c);filter:drop-shadow(0 0 3px var(--ms-c))}.motion .led{animation:msblink .5s steps(2,jump-none) infinite}
.fig{opacity:0;transition:opacity .4s}.motion .fig{opacity:1}
.bat{opacity:0}.lowbat .bat{opacity:1;animation:msblink 1.6s infinite}
.unavailable svg{filter:grayscale(.8) opacity(.6)}
.noanim *{animation:none!important;transition:none!important}.noanim .motion .arc,.noanim.motion .arc{display:none}
@keyframes mspulse{0%,100%{opacity:.35}50%{opacity:.9}}
@keyframes msblink{50%{opacity:.2}}
@keyframes mslens{0%,100%{opacity:.2}50%{opacity:.55}}
` + USP.css;

  // ---- décor fixe : pièce, déco, détecteur ----
  const wl = (x, f) => { const t = 16 + x * 20 / 84, b = 186 - x * 16 / 84; return t + f * (b - t); };      // mur de gauche : x, fraction de hauteur → y
  const wr = (x, f) => { const t = 36 - (x - 84) * 24 / 156, b = 170 + (x - 84) * 14 / 156; return t + f * (b - t); }; // mur de droite
  const quad = (fn, x0, f0, x1, f1) => `${x0},${fn(x0, f0).toFixed(1)} ${x1},${fn(x1, f0).toFixed(1)} ${x1},${fn(x1, f1).toFixed(1)} ${x0},${fn(x0, f1).toFixed(1)}`;
  const arcPath = (r, a) => { const cx = 108, cy = 54, k = a * Math.PI / 180; return `M${(cx + r * Math.cos(-k)).toFixed(1)} ${(cy + r * Math.sin(-k)).toFixed(1)}A${r} ${r} 0 0 1 ${(cx + r * Math.cos(k)).toFixed(1)} ${(cy + r * Math.sin(k)).toFixed(1)}`; };

  const SCENE = `<defs><clipPath id="msclip"><rect width="240" height="200" rx="10"/></clipPath>
    <linearGradient id="mswl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bdb3a3"/><stop offset="1" stop-color="#aaa090"/></linearGradient>
    <linearGradient id="mswr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ddd6ca"/><stop offset="1" stop-color="#cfc7ba"/></linearGradient>
    <radialGradient id="mslens" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#dfe3e8"/><stop offset="1" stop-color="#aab2bb"/></radialGradient>
    <radialGradient id="msglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#e53935" stop-opacity=".30"/><stop offset=".6" stop-color="#e53935" stop-opacity=".12"/><stop offset="1" stop-color="#e53935" stop-opacity="0"/></radialGradient>
    <linearGradient id="msbeam" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#ffd24d" stop-opacity=".55"/><stop offset="1" stop-color="#ffd24d" stop-opacity="0"/></linearGradient>
    <linearGradient id="msbl1" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#2c6a46"/><stop offset="1" stop-color="#5aa874"/></linearGradient>
    <linearGradient id="msbl2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#255a3b"/><stop offset="1" stop-color="#3f8a5c"/></linearGradient>
    <linearGradient id="mspot" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9d0c2"/><stop offset=".45" stop-color="#f4efe6"/><stop offset="1" stop-color="#d0c7b9"/></linearGradient></defs>`;

  const room = () => {
    let g = '<g clip-path="url(#msclip)"><rect width="240" height="200" fill="#1c2430"/>';
    g += '<polygon points="0,16 84,36 84,170 0,186" fill="url(#mswl)"/><polygon points="84,36 240,12 240,184 84,170" fill="url(#mswr)"/>';
    g += '<polygon points="0,0 240,0 240,12 84,36 0,16" fill="#faf8f4"/><polygon points="0,16 84,36 240,12 240,16 84,41 0,21" fill="#e4ded4"/>';
    g += '<polygon points="0,186 84,170 240,184 240,200 0,200" fill="#7a5f48"/><polygon points="0,190 84,174 240,188 240,200 0,200" fill="#6d5440"/><polygon points="0,186 84,170 240,184 240,189 84,175 0,191" fill="#f6f3ee"/>';
    g += '<line x1="84" y1="36" x2="84" y2="170" stroke="#8f8576" stroke-width="1.2" opacity=".55"/>';
    // cadres : un grand à gauche (paysage), deux petits à droite
    g += `<polygon points="${quad(wl, 12, .2, 60, .52)}" fill="#fdfcf9" stroke="#8a6f52" stroke-width="2.4"/>`;
    g += `<polygon points="${quad(wl, 17, .25, 55, .47)}" fill="#8fb7c9"/><polygon points="${quad(wl, 17, .38, 55, .47)}" fill="#5f8f6a"/><polygon points="${quad(wl, 17, .33, 36, .47)}" fill="#7fa57a"/><circle cx="46" cy="${wl(46, .31).toFixed(1)}" r="3.6" fill="#f2c14e"/>`;
    g += `<polygon points="${quad(wr, 132, .14, 164, .34)}" fill="#fdfcf9" stroke="#6f5a46" stroke-width="2"/><polygon points="${quad(wr, 136, .18, 160, .30)}" fill="#d98b6a"/><polygon points="${quad(wr, 136, .25, 160, .30)}" fill="#b86a4e"/>`;
    g += `<polygon points="${quad(wr, 172, .20, 198, .38)}" fill="#fdfcf9" stroke="#6f5a46" stroke-width="2"/><polygon points="${quad(wr, 176, .24, 194, .34)}" fill="#6f98b3"/>`;
    // tapis, puis plante (sansevieria dans un pot crème) posée sur le parquet
    g += '<polygon points="60,196 150,190 232,196 120,199" fill="#c9604e" opacity=".5"/><polygon points="72,196.5 150,192 218,196.5 120,198.5" fill="#e3a07f" opacity=".5"/>';
    g += '<g transform="translate(0 13)"><ellipse cx="38" cy="179.5" rx="20" ry="3.2" fill="#000" opacity=".22"/>';
    [[-10, -24, -8, 112, 3.2], [-5, -14, -3, 104, 3.6], [0, -6, 2, 100, 3.8], [5, 6, 7, 108, 3.4], [10, 18, 13, 116, 3], [-12, -30, -17, 126, 2.6], [13, 26, 21, 128, 2.6]].forEach(([bx, mx, tx, ty, w], i) => {
      const cx = 38 + bx * .5, my = (152 + ty) / 2, tcx = 38 + tx;
      g += `<path d="M${cx - w} 153 Q${38 + mx - w} ${my} ${tcx} ${ty} Q${38 + mx + w} ${my} ${cx + w} 153Z" fill="${i % 2 ? 'url(#msbl2)' : 'url(#msbl1)'}" stroke="#c9d86b" stroke-width=".8" stroke-linejoin="round"/><path d="M${cx} 152 Q${38 + mx} ${my} ${tcx} ${ty + 4}" fill="none" stroke="#8fc08a" stroke-width=".7" opacity=".7"/>`;
    });
    g += '<path d="M24 153 H52 L49 176 Q38 181 27 176Z" fill="url(#mspot)"/><ellipse cx="38" cy="153" rx="14" ry="3.4" fill="#f7f3eb"/><ellipse cx="38" cy="153.4" rx="12" ry="2.4" fill="#3a2f27"/><path d="M26 160 H50" stroke="#d6cdbf" stroke-width="1.2" opacity=".8"/></g>';
    // ambiance rouge pendant l'alerte, arcs de détection (animés en CSS)
    g += '<ellipse class="alertglow" cx="108" cy="54" rx="120" ry="95"/>';
    g += [12, 12, 12, 12, 12].map((r, i) => `<path class="arc a${i + 1}" d="${arcPath(r, 36)}"/>`).join('');
    g += '<g class="fig" id="msfig"></g>';
    // détecteur : boîtier blanc, lentille, voyant, pile
    g += '<ellipse cx="97" cy="47" rx="14" ry="22" fill="#000" opacity=".18" transform="translate(4 4)"/>';
    g += '<rect x="88" y="34" width="20" height="30" rx="5" fill="#f7f8fa" stroke="#c9ced5" stroke-width="1"/><rect x="88" y="34" width="20" height="30" rx="5" fill="none" stroke="#fff" stroke-width=".8" opacity=".8"/>';
    g += '<circle cx="98" cy="46" r="6.2" fill="url(#mslens)" stroke="#a5adb6" stroke-width=".8"/><circle cx="98" cy="46" r="3.6" fill="none" stroke="#c4cad1" stroke-width=".6"/><circle class="lensglow" cx="98" cy="46" r="6"/>';
    g += '<circle class="led" cx="98" cy="57" r="1.9"/>';
    g += '<g class="bat" transform="translate(206 8)"><rect x="0" y="0" width="22" height="12" rx="2" fill="none" stroke="#ffa000" stroke-width="2"/><rect x="22" y="3" width="3" height="6" fill="#ffa000"/><path d="M3 3h4v6H3z" fill="#ffa000"/></g></g>';
    return g;
  };

  // silhouette : membres en traits épais arrondis ; t = temps (s) pour la marche
  const figure = (x, fy, t, col) => {
    const sw = Math.sin(t * 5) * 9, bob = Math.abs(Math.sin(t * 5)) * -2, lean = 6 + Math.sin(t * 5) * 2;
    const hip = [x, fy - 52 + bob], sh = [x + lean, fy - 96 + bob], hd = [x + lean + 4, fy - 109 + bob];
    const f = (n) => n.toFixed(1), P = (a) => `${f(a[0])} ${f(a[1])}`;
    const leg = (k, s) => { const kn = [x + k * 5 + s * .5, fy - 26], ft = [x + k * 8 + s, fy - 1]; return `<path d="M${P(hip)}L${P(kn)}L${P(ft)}" stroke-width="11"/><path d="M${P(ft)}l9 0" stroke-width="7"/>`; };
    const hnd = [sh[0] - 28 + sw * .4, sh[1] + 8];
    const armF = `<path d="M${P([sh[0], sh[1] + 4])}L${P([sh[0] - 13, sh[1] + 18])}L${P(hnd)}" stroke-width="8"/><rect x="${f(hnd[0] - 14)}" y="${f(hnd[1] - 3)}" width="16" height="6" rx="2" stroke="none" transform="rotate(-8 ${f(hnd[0])} ${f(hnd[1])})"/>`;
    const armB = `<path d="M${P([sh[0] + 2, sh[1] + 4])}L${P([sh[0] + 20, sh[1] + 22])}L${P([sh[0] + 30 - sw * .3, sh[1] + 44])}" stroke-width="8"/><ellipse cx="${f(sh[0] + 31 - sw * .3)}" cy="${f(sh[1] + 54)}" rx="9" ry="8" stroke="none"/>`;
    return `<g fill="${col}" stroke="${col}" stroke-linecap="round" stroke-linejoin="round">${leg(-1, -sw)}${leg(1, sw)}<path d="M${P(hip)}L${P(sh)}" stroke-width="24"/>${armB}${armF}<circle cx="${f(hd[0])}" cy="${f(hd[1])}" r="9.5" stroke="none"/></g>`;
  };
  // silhouette sur le parquet, son ombre sur le mur (pieds à la plinthe), faisceau de la lampe de poche
  const actors = (t) => {
    const x = 168 + Math.sin(t * .9) * 16, fy = 193;
    return `<g opacity=".22" transform="translate(${(x * .28 + 44).toFixed(1)} -10) skewX(-34) scale(.98 .96)">${figure(x * .8 + 10, 178, t, '#000')}</g>`
      + `<ellipse cx="${(x + 2).toFixed(1)}" cy="${fy + 1.5}" rx="24" ry="3.4" fill="#000" opacity=".3"/>`
      + `<polygon points="${(x - 40).toFixed(0)},${fy - 87} 96,${fy - 135} 96,${fy - 40}" fill="url(#msbeam)" opacity="${(.7 + .2 * Math.sin(t * 7)).toFixed(2)}"/>${figure(x, fy, t, '#0b0d10')}`;
  };


  // Modèles « photo » : détecteurs détourés posés sur un mur uni ; fx / fy = position de la lentille (et du voyant) dans la photo, en fraction de sa taille.
  const MODELS = {
    room: null,
    aqara: { img: window.__acImg("motion-sensor",0), w: 240, h: 576, x: 89, y: 30, dw: 62, dh: 148, lens: [.51, .22], led: [.315, .07], floor: true, sc: 7 },
    luminea: { img: window.__acImg("motion-sensor",1), w: 199, h: 466, x: 90, y: 24, dw: 60, dh: 140, lens: [.34, .48], led: [.34, .88], sc: 7 },
    wall: { img: window.__acImg("motion-sensor",2), w: 350, h: 292, x: 55, y: 38, dw: 130, dh: 108, lens: [.82, .71], led: null, sc: 7 },
    radar: { img: window.__acImg("motion-sensor",3), w: 240, h: 387, x: 83, y: 30, dw: 74, dh: 120, lens: [.77, .21], led: null, sc: 7 },
    ceiling_top: { img: window.__acImg("motion-sensor",4), w: 320, h: 272, x: 60, y: 50, dw: 120, dh: 102, lens: [0.49, 0.77], led: null, sc: 7 },
    ceiling_left: { img: window.__acImg("motion-sensor",5), w: 266, h: 316, x: 65, y: 35, dw: 109, dh: 130, lens: [0.21, 0.51], led: null, sc: 7 },
    ceiling_right: { img: window.__acImg("motion-sensor",6), w: 268, h: 316, x: 65, y: 35, dw: 109, dh: 130, lens: [0.79, 0.51], led: null, sc: 7 },
  };
  // détecteur photo détouré, sans décor : seules les ondes de détection, la lueur, le voyant et la pile l'accompagnent
  const photoScene = (M) => {
    const lx = M.x + M.lens[0] * M.dw, ly = M.y + M.lens[1] * M.dh;
    let g = `<g><ellipse class="alertglow" cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" rx="110" ry="100"/>`;
    g += '<g class="fig" id="msfig"></g>';
    g += [0, 1, 2, 3, 4].map((i) => `<circle class="arc a${i + 1}" cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="9" style="transform-origin:${lx.toFixed(1)}px ${ly.toFixed(1)}px;--sc:${M.sc}"/>`).join('');
    g += `<image href="${M.img}" x="${M.x}" y="${M.y}" width="${M.dw}" height="${M.dh}"/>`;
    g += `<circle class="lensglow" cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="${Math.max(5, M.dw * .11)}"/>`;
    if (M.led) g += `<circle class="led" cx="${(M.x + M.led[0] * M.dw).toFixed(1)}" cy="${(M.y + M.led[1] * M.dh).toFixed(1)}" r="1.9"/>`;
    g += '<g class="bat" transform="translate(206 8)"><rect x="0" y="0" width="22" height="12" rx="2" fill="none" stroke="#ffa000" stroke-width="2"/><rect x="22" y="3" width="3" height="6" fill="#ffa000"/><path d="M3 3h4v6H3z" fill="#ffa000"/></g></g>';
    return g;
  };

  // position (top / left / right) : colle le détecteur au bord correspondant de l'image de fond au lieu du milieu (le variant gauche / droite du modèle ceiling reste choisi par position)
  const placed = (M, pos) => {
    if (!M || !['top', 'left', 'right'].includes(pos)) return M;
    const o = { ...M }, pad = 8;
    if (pos === 'left') o.x = pad; else if (pos === 'right') o.x = 240 - M.dw - pad; else o.y = pad;
    return o;
  };

  // background_image : photo de la pièce derrière un détecteur « photo » (URL http(s), /local/…, /api/… ou data:image) ;
  // recadrée pour remplir la carte, avec les mêmes coins arrondis que l'illustration
  const bgImage = (u) => {
    u = typeof u === 'string' ? u.trim() : '';
    if (!/^(https?:\/\/|\/|data:image\/)/i.test(u) || /^\/\//.test(u)) return '';
    return `<g clip-path="url(#msclip)"><image href="${u.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')}" width="240" height="200" preserveAspectRatio="xMidYMid slice"/></g>`;
  };

  const TILES = [['battery', 'mdi:battery', 'show_battery'], ['since', 'mdi:clock-outline', 'show_since'], ['lux', 'mdi:brightness-5', 'show_lux'], ['temp', 'mdi:thermometer', 'show_temp']];

  class ApplianceMotionSensorCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'battery temperature', entity: 'binary_sensor@motion;binary_sensor@occupancy;binary_sensor@presence', entity_illuminance: 'sensor@illuminance',
      };
    }
    get _config() { return this._c; } // nom standard lu par card-mod
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {}), dc = (i) => (hass.states[i].attributes || {}).device_class;
      const m = ids.find((i) => i.startsWith('binary_sensor.') && ['motion', 'occupancy', 'presence'].includes(dc(i))) || '';
      const dev = m.split('.')[1]?.replace(/_(motion|occupancy|presence)$/, '') || '\u0000';
      const f = (cls) => ids.find((i) => i.startsWith('sensor.') && dc(i) === cls && i.includes(dev)) || '';
      return { entity: m, entity_battery: f('battery'), entity_illuminance: f('illuminance'), entity_temperature: f('temperature') };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object' || (!c.entity && !(c.device && c.device.length))) throw new Error('entity is required');
      this._c = { model: 'room', recent_motion_minutes: 10, battery_low: 20, show_status: true, show_battery: true, show_since: true, show_lux: true, show_temp: true, ...c };
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 6; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }
    disconnectedCallback() { this._stop(); }
    connectedCallback() { if (this._built && this._motion) this._play(); }

    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _t(k) { return (T[this._lang()] || {})[k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _st(id) { return id && this._hass.states[id]; }
    _ok(s) { return !!s && !/^(unavailable|unknown)$/i.test(String(s.state)); }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    _dur(s) {
      const t = s && Date.parse(s.last_changed); if (!t) return '--';
      const sec = Math.max(0, (Date.now() - t) / 1000);
      const [n, u] = sec < 60 ? [sec, 'second'] : sec < 3600 ? [sec / 60, 'minute'] : sec < 86400 ? [sec / 3600, 'hour'] : [sec / 86400, 'day'];
      try { return new Intl.NumberFormat(window.applianceLocale(this._c, this._hass, true), { style: 'unit', unitDisplay: 'short', unit: u, maximumFractionDigits: 0 }).format(Math.floor(n)); }
      catch (e) { return `${Math.floor(n)} ${u[0]}`; }
    }
    _num(s) { if (!this._ok(s)) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' }), pos = this._c.position, M = placed(MODELS[this._c.model === 'ceiling' ? 'ceiling_' + ({ left: 'right', right: 'left' }[pos] || 'top') : this._c.model] || null, this._c.model === 'room' ? '' : pos);
      const usp = USP.has(this._c.model); this._photo = !!M || usp;
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="mstitle"></div><div class="badge" id="msbadge"></div></div>
        ${usp ? USP.svg(this._c.name || USP.title(this._c.model)) : `<svg viewBox="0 0 240 200" role="img" aria-label="${(this._c.name || this._t('name')).replace(/"/g, '')}">${SCENE}${M ? bgImage(this._c.background_image) + photoScene(M) : room()}</svg>`}
        <div class="line" id="msline"></div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more({ battery: this._c.entity_battery, since: this._c.entity, lux: this._c.entity_illuminance, temp: this._c.entity_temperature }[el.dataset.k])));
      this._root = root; this._card = root.querySelector('ha-card'); this._fig = root.getElementById('msfig'); this._figEls = null; this._figHtml = ''; this._built = true; this._motion = false;
    }

    // la silhouette marche en JavaScript, uniquement pendant un mouvement (sans animation : une pose figée)
    _play() {
      this._stop();
      if (this._photo) return; // modèles photo : pas de silhouette, seulement les ondes (CSS)
      const still = this._c.animations === false || matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (still) { this._paint(1.3); return; }
      const t0 = performance.now(), step = (now) => { this._paint((now - t0) / 1000 + 1.3); this._raf = requestAnimationFrame(step); };
      this._raf = requestAnimationFrame(step);
    }
    // une image de la silhouette : le balisage n'est construit qu'une fois ; ensuite (même structure à chaque image)
    // on ne recopie que les attributs qui ont changé sur les éléments existants, sans reconstruire le DOM
    _paint(t) {
      const html = actors(t);
      if (html === this._figHtml) return;
      this._figHtml = html;
      const tags = html.match(/<[a-z][^>]*>/gi) || [], els = this._figEls;
      if (!els || els.length !== tags.length) { this._fig.innerHTML = html; this._figEls = [...this._fig.querySelectorAll('*')]; return; }
      tags.forEach((tag, i) => {
        const el = els[i];
        for (const [, k, v] of tag.matchAll(/([\w:-]+)="([^"]*)"/g)) if (el.getAttribute(k) !== v) el.setAttribute(k, v);
      });
    }
    _stop() { cancelAnimationFrame(this._raf); this._raf = 0; }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card, s = this._st(c.entity);
      const raw = s ? String(s.state).toLowerCase() : 'unavailable', alive = this._ok(s), on = alive && /^(on|detected|motion|true|home)$/.test(raw);
      const mins = alive ? (Date.now() - Date.parse(s.last_changed)) / 60000 : 0;
      const recent = alive && !on && Number(c.recent_motion_minutes) > 0 && mins < Number(c.recent_motion_minutes);
      const usp = USP.has(c.model), glass = usp && (/glass_?break/.test(`${c.entity} ${((this._hass.entities || {})[c.entity] || {}).translation_key || ''}`) || (c.model === 'unifi_glass_break' && !((s && s.attributes) || {}).device_class)); // the entity of the glass break sensor says « broken », not « motion »
      const st = !alive ? (raw === 'unknown' ? 'unknown' : 'unavailable') : on ? 'motion' : recent && !glass ? 'recent' : 'clear';
      const bS = this._st(c.entity_battery), bin = !!bS && /^binary_sensor\./.test(c.entity_battery), bat = !bin ? this._num(bS) : NaN;
      const low = bin ? this._ok(bS) && /^(on|true|low)$/i.test(bS.state) : isFinite(bat) && bat < Number(c.battery_low);
      card.className = `${st}${low ? ' lowbat' : ''}${c.animations === false ? ' noanim' : ''}`;
      r.getElementById('mstitle').textContent = c.name || (usp ? USP.title(c.model) : this._t('name'));
      const badge = r.getElementById('msbadge'); badge.textContent = this._t(glass && alive ? (on ? 'glass_break' : 'ok') : st); badge.style.display = c.show_status === false ? 'none' : '';
      r.getElementById('msline').hidden = glass;
      r.getElementById('msline').textContent = glass ? '' : st === 'motion' ? this._t('motion_for').replace('{time}', this._dur(s)) : st === 'recent' ? this._t('last_motion').replace('{time}', this._dur(s)) : '';
      if (on !== this._motion) { this._motion = on; if (on) this._play(); else setTimeout(() => { if (!this._motion) this._stop(); }, 450); }
      if (usp) USP.draw(this, [[c.entity, glass ? 'glass' : 'motion'], [c.entity_battery, 'battery'], ...(Array.isArray(c.indicators) ? c.indicators : []).map((id) => [id])]);
      // les tuiles : batterie, durée, luminosité, température
      const lS = this._st(c.entity_illuminance), tS = this._st(c.entity_temperature);
      const fmt = (x, n) => { try { return new Intl.NumberFormat(this._lang(), { maximumFractionDigits: n }).format(x); } catch (e) { return String(x); } };
      const unit = (e) => (e && e.attributes && e.attributes.unit_of_measurement) || '';
      const lx = this._num(lS), tp = this._num(tS);
      const V = {
        battery: [c.entity_battery, isFinite(bat) ? String(Math.round(bat)) : this._ok(bS) ? this._t(low ? 'low' : 'ok') : '--', isFinite(bat) ? '%' : '', low ? 'bad' : ''],
        since: [c.entity, this._dur(s), '', ''],
        lux: [c.entity_illuminance, isFinite(lx) ? fmt(lx, 0) : '--', isFinite(lx) ? (unit(lS) || 'lx') : '', ''],
        temp: [c.entity_temperature, isFinite(tp) ? fmt(tp, 1) : '--', isFinite(tp) ? unit(tS) : '', ''],
      };
      r.querySelector('.tile[data-k="battery"] ha-icon').setAttribute('icon', low ? 'mdi:battery-alert' : 'mdi:battery');
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`), [show, val, un, cls] = V[k];
        el.classList.toggle('hide', !show || c[opt] === false); el.classList.toggle('bad', cls === 'bad');
        el.querySelector('.lbl').textContent = k === 'since' ? this._l(on ? 'since_motion' : 'since_clear') : this._l(k === 'lux' ? 'illuminance' : k === 'temp' ? 'temperature' : k);
        const small = document.createElement('small'); small.textContent = un; el.querySelector('.v').replaceChildren(String(val), small);
      });
    }
  }
  register(TAG, ApplianceMotionSensorCard);

  /* ---- éditeur visuel ---- */
  class ApplianceMotionSensorCardEditor extends HTMLElement {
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
      const bool = (name) => ({ name, selector: { boolean: {} }, default: true });
      const tr = { ...T.en, ...T[window.applianceLang(T, null, this._hass)] }; // repli par clé sur l'anglais
      this._form.hass = this._hass;
      this._form.data = this._c;
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'model', selector: { select: { mode: 'dropdown', options: [{ value: 'room', label: tr.model_room }, { value: 'aqara', label: tr.model_aqara }, { value: 'luminea', label: tr.model_luminea }, { value: 'wall', label: tr.model_wall }, { value: 'radar', label: tr.model_radar }, { value: 'ceiling', label: tr.model_ceiling }, ...USP.options('unifi_motion', 'unifi_glass_break', 'unifi_sense')] } } },
        ...(['ceiling', 'aqara', 'luminea', 'wall', 'radar'].includes(this._c.model) ? [{ name: 'position', default: 'top', selector: { select: { mode: 'dropdown', options: [{ value: 'top', label: 'Dessus / Top' }, { value: 'left', label: 'Gauche / Left' }, { value: 'right', label: 'Droite / Right' }] } } }] : []),
        { name: 'entity', required: true, selector: { entity: { domain: 'binary_sensor' } } },
        ...(USP.has(this._c.model) ? [{ name: 'indicators', selector: { entity: { multiple: true } } }] : []),
        { name: 'entity_battery', selector: { entity: { domain: ['sensor', 'binary_sensor'] } } },
        { name: 'battery_low', default: 20, selector: { number: { min: 1, max: 100, step: 1, mode: 'box', unit_of_measurement: '%' } } },
        { name: 'entity_illuminance', selector: { entity: { domain: 'sensor' } } },
        { name: 'entity_temperature', selector: { entity: { domain: 'sensor' } } },
        { name: 'background_image', selector: { text: {} } },
        { name: 'recent_motion_minutes', default: 10, selector: { number: { min: 0, max: 1440, step: 1, mode: 'box', unit_of_measurement: 'min' } } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('show_battery'), bool('show_since'), bool('show_lux'), bool('show_temp'), bool('animations')] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => window.applianceEditorLabel(s.name === 'model' ? 'door_model' : s.name, this._hass);
    }
  }
  register(TAG + '-editor', ApplianceMotionSensorCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Détecteur de mouvement animé : coin de pièce, arcs de détection, silhouette qui marche, mouvement récent, batterie, luminosité, température.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/motion-sensor.md',
  });
})();

})();
