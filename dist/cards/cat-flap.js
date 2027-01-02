/* Carte « Chatière connectée » — custom:appliance-cat-flap-card
 * Chatière à puce (SureFlap / Sure Petcare, Petlibro, Cat Mate…) vue de face : cadre blanc, volet transparent articulé en haut.
 * Quand un animal passe (changement dedans / dehors d'un des animaux, ou capteur de mouvement), le volet se soulève,
 * une tête de chat traverse, les ondes de la puce RFID se propagent depuis la bande d'antenne.
 * Verrouillage : l'entité lock (verrouillée / déverrouillée) et/ou une entité select (unlocked, locked_in, locked_out,
 * locked_all…) dont les options deviennent des boutons, ou trois entités lock (Sure Petcare : « verrouillée », « entrée seule »,
 * « sortie seule » → entity, entity_locked_in, entity_locked_out). Les flèches « entrée » / « sortie » se barrent selon le mode.
 * Animaux : liste pets [{ entity, name, picture }] ; l'état de chaque entité (home / not_home, on / off, inside / outside…)
 * dit s'il est dedans ou dehors. Facultatifs : batterie, couvre-feu, détection d'un intrus, mouvement du volet.
 */
(() => {
  // Explicitly mapped Sure Petcare reports only. Reject stale or incompatible entities.
  function sureRead(h, id, cls) {
    const e = h?.states?.[id], a = e?.attributes, platform = h?.entities?.[id]?.platform;
    if (!e || a?.assumed_state || a?.restored || (platform && platform !== 'surepetcare')) return;
    if (cls && a?.device_class !== cls) return;
    if (cls === 'battery' && a.unit_of_measurement !== '%') return;
    return e.state;
  }
  const TAG = 'appliance-cat-flap-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Cat flap","mode_unlocked":"Open","mode_locked_all":"Locked","mode_locked_in":"In only","mode_locked_out":"Out only","mode_curfew":"Curfew","mode_unknown":"Unknown","mode_unavailable":"Unavailable","curfew":"Curfew","inside":"Inside","outside":"Outside","unknown":"Unknown","went_in":"{n} came in","went_out":"{n} went out","intruder_detail":"Unknown animal at the flap","battery_low":"Low battery: replace the batteries","battery":"Battery","since":"Last pass","on":"On","off":"Off","low":"Low","ok":"OK"},"cs":{"name":"Kočičí dvířka","mode_unlocked":"Otevřeno","mode_locked_all":"Zamčeno","mode_locked_in":"Pouze dovnitř","mode_locked_out":"Pouze ven","mode_curfew":"Zákaz vycházení","mode_unknown":"Neznámé","mode_unavailable":"Nedostupné","curfew":"Zákaz vycházení","inside":"Uvnitř","outside":"Venku","unknown":"Neznámé","went_in":"{n} vstoupil(a)","went_out":"{n} vyšel(a)","intruder_detail":"Neznámé zvíře u dvířek","battery_low":"Slabá baterie: vyměňte baterie","battery":"Baterie","since":"Poslední průchod","on":"Zapnuto","off":"Vypnuto","low":"Slabá","ok":"OK"},"da":{"name":"Kattelem","mode_unlocked":"Åben","mode_locked_all":"Låst","mode_locked_in":"Kun ind","mode_locked_out":"Kun ud","mode_curfew":"Udgangsforbud","mode_unknown":"Ukendt","mode_unavailable":"Utilgængelig","curfew":"Udgangsforbud","inside":"Inde","outside":"Ude","unknown":"Ukendt","went_in":"{n} kom ind","went_out":"{n} gik ud","intruder_detail":"Ukendt dyr ved lemmen","battery_low":"Lavt batteri: skift batterierne","battery":"Batteri","since":"Seneste passage","on":"Til","off":"Fra","low":"Lav","ok":"OK"},"de":{"name":"Katzenklappe","mode_unlocked":"Offen","mode_locked_all":"Gesperrt","mode_locked_in":"Nur rein","mode_locked_out":"Nur raus","mode_curfew":"Ausgangssperre","mode_unknown":"Unbekannt","mode_unavailable":"Nicht verfügbar","curfew":"Ausgangssperre","inside":"Drinnen","outside":"Draußen","unknown":"Unbekannt","went_in":"{n} ist reingekommen","went_out":"{n} ist rausgegangen","intruder_detail":"Fremdes Tier an der Klappe","battery_low":"Batterie schwach: bitte wechseln","battery":"Batterie","since":"Letzter Durchgang","on":"An","off":"Aus","low":"Schwach","ok":"OK"},"es":{"name":"Gatera","mode_unlocked":"Abierta","mode_locked_all":"Bloqueada","mode_locked_in":"Solo entrada","mode_locked_out":"Solo salida","mode_curfew":"Toque de queda","mode_unknown":"Desconocido","mode_unavailable":"No disponible","curfew":"Toque de queda","inside":"Dentro","outside":"Fuera","unknown":"Desconocido","went_in":"{n} ha entrado","went_out":"{n} ha salido","intruder_detail":"Animal desconocido en la gatera","battery_low":"Batería baja: cambia las pilas","battery":"Batería","since":"Último paso","on":"Activado","off":"Desactivado","low":"Baja","ok":"OK"},"fr":{"name":"Chatière","mode_unlocked":"Ouverte","mode_locked_all":"Verrouillée","mode_locked_in":"Entrée seule","mode_locked_out":"Sortie seule","mode_curfew":"Couvre-feu","mode_unknown":"Inconnu","mode_unavailable":"Indisponible","curfew":"Couvre-feu","inside":"Dedans","outside":"Dehors","unknown":"Inconnu","went_in":"{n} est rentré","went_out":"{n} est sorti","intruder_detail":"Animal inconnu devant la chatière","battery_low":"Piles faibles : à remplacer","battery":"Piles","since":"Dernier passage","on":"Actif","off":"Inactif","low":"Faible","ok":"OK"},"hu":{"name":"Macskaajtó","mode_unlocked":"Nyitva","mode_locked_all":"Zárva","mode_locked_in":"Csak be","mode_locked_out":"Csak ki","mode_curfew":"Éjszakai zárás","mode_unknown":"Ismeretlen","mode_unavailable":"Nem elérhető","curfew":"Éjszakai zárás","inside":"Bent","outside":"Kint","unknown":"Ismeretlen","went_in":"{n} bejött","went_out":"{n} kiment","intruder_detail":"Ismeretlen állat az ajtónál","battery_low":"Alacsony akkuszint: cseréld az elemeket","battery":"Akkumulátor","since":"Utolsó átjárás","on":"Be","off":"Ki","low":"Alacsony","ok":"OK"},"it":{"name":"Gattaiola","mode_unlocked":"Aperta","mode_locked_all":"Bloccata","mode_locked_in":"Solo entrata","mode_locked_out":"Solo uscita","mode_curfew":"Coprifuoco","mode_unknown":"Sconosciuto","mode_unavailable":"Non disponibile","curfew":"Coprifuoco","inside":"Dentro","outside":"Fuori","unknown":"Sconosciuto","went_in":"{n} è rientrato","went_out":"{n} è uscito","intruder_detail":"Animale sconosciuto alla gattaiola","battery_low":"Batterie scariche: sostituirle","battery":"Batterie","since":"Ultimo passaggio","on":"Attivo","off":"Spento","low":"Scarica","ok":"OK"},"nb":{"name":"Katteluke","mode_unlocked":"Åpen","mode_locked_all":"Låst","mode_locked_in":"Bare inn","mode_locked_out":"Bare ut","mode_curfew":"Portforbud","mode_unknown":"Ukjent","mode_unavailable":"Utilgjengelig","curfew":"Portforbud","inside":"Inne","outside":"Ute","unknown":"Ukjent","went_in":"{n} kom inn","went_out":"{n} gikk ut","intruder_detail":"Ukjent dyr ved luken","battery_low":"Lavt batteri: bytt batteriene","battery":"Batteri","since":"Siste passering","on":"På","off":"Av","low":"Lav","ok":"OK"},"nl":{"name":"Kattenluik","mode_unlocked":"Open","mode_locked_all":"Vergrendeld","mode_locked_in":"Alleen in","mode_locked_out":"Alleen uit","mode_curfew":"Avondklok","mode_unknown":"Onbekend","mode_unavailable":"Niet beschikbaar","curfew":"Avondklok","inside":"Binnen","outside":"Buiten","unknown":"Onbekend","went_in":"{n} is binnengekomen","went_out":"{n} is naar buiten gegaan","intruder_detail":"Onbekend dier bij het luik","battery_low":"Batterij bijna leeg: vervangen","battery":"Batterij","since":"Laatste doorgang","on":"Aan","off":"Uit","low":"Laag","ok":"OK"},"pl":{"name":"Klapka dla kota","mode_unlocked":"Otwarta","mode_locked_all":"Zamknięty","mode_locked_in":"Tylko wejście","mode_locked_out":"Tylko wyjście","mode_curfew":"Godzina policyjna","mode_unknown":"Nieznany","mode_unavailable":"Niedostępny","curfew":"Godzina policyjna","inside":"W środku","outside":"Na zewnątrz","unknown":"Nieznany","went_in":"{n} wszedł","went_out":"{n} wyszedł","intruder_detail":"Nieznane zwierzę przy klapce","battery_low":"Niski poziom baterii: wymień baterie","battery":"Bateria","since":"Ostatnie przejście","on":"Wł.","off":"Wył.","low":"Niski","ok":"OK"},"pt-BR":{"name":"Portinhola para gatos","mode_unlocked":"Aberta","mode_locked_all":"Trancada","mode_locked_in":"Só entrada","mode_locked_out":"Só saída","mode_curfew":"Horário de recolher","mode_unknown":"Desconhecido","mode_unavailable":"Indisponível","curfew":"Horário de recolher","inside":"Dentro de casa","outside":"Fora de casa","unknown":"Desconhecido","went_in":"{n} entrou","went_out":"{n} saiu","intruder_detail":"Animal desconhecido na portinhola","battery_low":"Bateria fraca: substitua as pilhas","battery":"Bateria","since":"Última passagem","on":"Ligado","off":"Desligado","low":"Baixo","ok":"OK"},"pt-PT":{"name":"Portinhola para gatos","mode_unlocked":"Aberta","mode_locked_all":"Trancada","mode_locked_in":"Só entrada","mode_locked_out":"Só saída","mode_curfew":"Horário de recolher","mode_unknown":"Desconhecido","mode_unavailable":"Indisponível","curfew":"Horário de recolher","inside":"No interior","outside":"Exterior","unknown":"Desconhecido","went_in":"{n} entrou","went_out":"{n} saiu","intruder_detail":"Animal desconhecido na portinhola","battery_low":"Bateria fraca: substitua as pilhas","battery":"Bateria","since":"Última passagem","on":"Ligado","off":"Desligado","low":"Baixo","ok":"OK"},"ro":{"name":"Ușiță pentru pisici","mode_unlocked":"Deschis","mode_locked_all":"Blocat","mode_locked_in":"Doar intrare","mode_locked_out":"Doar ieșire","mode_curfew":"Restricție orară","mode_unknown":"Necunoscut","mode_unavailable":"Indisponibil","curfew":"Restricție orară","inside":"Înăuntru","outside":"Afară","unknown":"Necunoscut","went_in":"{n} a intrat","went_out":"{n} a ieșit","intruder_detail":"Animal necunoscut la ușiță","battery_low":"Baterie descărcată: schimbă bateriile","battery":"Baterie","since":"Ultima trecere","on":"Pornit","off":"Oprit","low":"Scăzută","ok":"OK"},"ru":{"name":"Дверца для кошки","mode_unlocked":"Открыта","mode_locked_all":"Заблокирована","mode_locked_in":"Только вход","mode_locked_out":"Только выход","mode_curfew":"Ночной режим","mode_unknown":"Неизвестно","mode_unavailable":"Недоступно","curfew":"Ночной режим","inside":"Внутри","outside":"Снаружи","unknown":"Неизвестно","went_in":"{n} вошёл","went_out":"{n} вышел","intruder_detail":"Чужое животное у дверцы","battery_low":"Батарея разряжена: замените батарейки","battery":"Батарея","since":"Последний проход","on":"Вкл","off":"Выкл","low":"Низкий","ok":"ОК"},"sr":{"name":"Вратанца за мачке","mode_unlocked":"Отворено","mode_locked_all":"Закључано","mode_locked_in":"Само улаз","mode_locked_out":"Само излаз","mode_curfew":"Забрана изласка","mode_unknown":"Непознато","mode_unavailable":"Недоступно","curfew":"Забрана изласка","inside":"Унутра","outside":"Напољу","unknown":"Непознато","went_in":"{n}: улазак","went_out":"{n}: излазак","intruder_detail":"Непозната животиња код вратанаца","battery_low":"Слаба батерија: замените батерије","battery":"Батерија","since":"Последњи пролазак","on":"Укључено","off":"Искључено","low":"Слабо","ok":"OK"},"sr-Latn":{"name":"Vratanca za mačke","mode_unlocked":"Otvoreno","mode_locked_all":"Zaključano","mode_locked_in":"Samo ulaz","mode_locked_out":"Samo izlaz","mode_curfew":"Zabrana izlaska","mode_unknown":"Nepoznato","mode_unavailable":"Nedostupno","curfew":"Zabrana izlaska","inside":"Unutra","outside":"Napolju","unknown":"Nepoznato","went_in":"{n}: ulazak","went_out":"{n}: izlazak","intruder_detail":"Nepoznata životinja kod vratanaca","battery_low":"Slaba baterija: zamenite baterije","battery":"Baterija","since":"Poslednji prolazak","on":"Uključeno","off":"Isključeno","low":"Slabo","ok":"OK"},"sv":{"name":"Kattlucka","mode_unlocked":"Öppen","mode_locked_all":"Låst","mode_locked_in":"Endast in","mode_locked_out":"Endast ut","mode_curfew":"Utegångsförbud","mode_unknown":"Okänd","mode_unavailable":"Otillgänglig","curfew":"Utegångsförbud","inside":"Inne","outside":"Ute","unknown":"Okänd","went_in":"{n} kom in","went_out":"{n} gick ut","intruder_detail":"Okänt djur vid luckan","battery_low":"Lågt batteri: byt batterierna","battery":"Batteri","since":"Senaste passage","on":"På","off":"Av","low":"Låg","ok":"OK"},"tr":{"name":"Kedi kapısı","mode_unlocked":"Açık","mode_locked_all":"Kilitli","mode_locked_in":"Sadece içeri","mode_locked_out":"Sadece dışarı","mode_curfew":"Gece sınırı","mode_unknown":"Bilinmiyor","mode_unavailable":"Kullanılamıyor","curfew":"Gece sınırı","inside":"İçeride","outside":"Dışarıda","unknown":"Bilinmiyor","went_in":"{n} içeri girdi","went_out":"{n} dışarı çıktı","intruder_detail":"Kapıda bilinmeyen hayvan","battery_low":"Düşük pil: pilleri değiştirin","battery":"Pil","since":"Son geçiş","on":"Açık","off":"Kapalı","low":"Düşük","ok":"Tamam"},"uk":{"name":"Котячий лаз","mode_unlocked":"Відчинено","mode_locked_all":"Зачинено","mode_locked_in":"Лише всередину","mode_locked_out":"Лише назовні","mode_curfew":"Комендантська година","mode_unknown":"Невідомо","mode_unavailable":"Недоступно","curfew":"Комендантська година","inside":"Всередині","outside":"Надворі","unknown":"Невідомо","went_in":"{n} зайшов","went_out":"{n} вийшов","intruder_detail":"Невідома тварина біля лазу","battery_low":"Низький заряд: замініть батарейки","battery":"Батарея","since":"Останній прохід","on":"Увімк.","off":"Вимк.","low":"Низький","ok":"ОК"}};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); // texte → HTML sûr

  const IN_RE = /^(home|inside|in|indoor|indoors|present|on|true|yes|1|dedans|intérieur|interieur|drinnen|innen|thuis|binnen|inne|acasa|дома)$/i;
  const OUT_RE = /^(not_home|away|outside|out|outdoor|outdoors|absent|off|false|no|0|dehors|extérieur|exterieur|draußen|draussen|aussen|außen|buiten|ute|afară|afara|вне)$/i;
  // mode de verrouillage : valeur d'un select ou état d'un lock → locked_all / locked_in (reste dedans) / locked_out (reste dehors) / unlocked
  const kindOf = (v) => {
    const s = String(v ?? '').toLowerCase().replace(/[\s-]+/g, '_');
    if (!s || /^(unavailable|unknown|none_selected)$/.test(s)) return 'unknown';
    if (/^(unlocked|unlock|open|opened|none|off|free|ouvert|déverrouillé|deverrouille|entsperrt)/.test(s)) return 'unlocked';
    if (/curfew|couvre|night/.test(s)) return 'curfew';
    if (/locked_in|keep_in|lock_in|in_only|inside|^in$|enferm/.test(s)) return 'locked_in';
    if (/locked_out|keep_out|lock_out|out_only|outside|^out$/.test(s)) return 'locked_out';
    if (/lock|both|all|closed|ferm|verrouill|gesperrt/.test(s)) return 'locked_all';
    return 'unknown';
  };
  const ICONS = { unlocked: 'mdi:lock-open-variant', locked_all: 'mdi:lock', locked_in: 'mdi:home-lock', locked_out: 'mdi:tree-outline', curfew: 'mdi:moon-waning-crescent', unknown: 'mdi:help-circle-outline' };

  const MODELS = new Map([
    ['sureflap_connect_white', { label: 'SureFlap Microchip Cat Flap Connect · White', dark: false }],
    ['sureflap_connect_brown', { label: 'SureFlap Microchip Cat Flap Connect · Brown', dark: true }],
    ['surepetcare_cat_flap_connect_white', { label: 'SureFlap Microchip Cat Flap Connect · White (native read-only)', native: true, key: 'surepetcare_cat_flap_connect_white' }],
    ['surepetcare_pet_door_connect_white', { label: 'SureFlap Microchip Pet Door Connect · White (native read-only)', native: true, door: true, key: 'surepetcare_pet_door_connect_white' }],
  ]);

  const CSS = `
:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--cf-ok:var(--appliance-ok-color,#43a047);--cf-alert:var(--appliance-alert-color,#db4437);
  --cf-warn:var(--appliance-warn-color,#ffa000);--cf-cold:var(--appliance-cold-color,#2b9af9);--cf-c:#9aa3ad}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
ha-card.unlocked{--cf-c:var(--cf-ok)}ha-card.locked_all{--cf-c:var(--cf-alert)}ha-card.locked_in,ha-card.locked_out{--cf-c:var(--cf-warn)}ha-card.curfew{--cf-c:var(--cf-cold)}
.unlocked .badge,.locked_all .badge,.locked_in .badge,.locked_out .badge,.curfew .badge{background:color-mix(in srgb,var(--cf-c) 22%,transparent);color:var(--cf-c)}
ha-card.intruder{box-shadow:0 0 0 1px color-mix(in srgb,var(--cf-alert) 60%,transparent),0 0 22px color-mix(in srgb,var(--cf-alert) 30%,transparent)}
.alert{display:none;margin-top:2px;font-size:11px;color:var(--cf-alert);font-weight:500;text-align:center}
.alert.on{display:block}.alert.warn{color:var(--cf-warn)}.alert.info{color:var(--secondary-text-color)}
svg{display:block;width:100%;max-width:calc(230px * var(--illus-scale,1));height:auto;margin:2px auto 0;cursor:pointer;overflow:visible}
.pets{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:6px}.pets:empty{display:none}
.pet{flex:1 1 92px;max-width:150px;display:flex;align-items:center;gap:6px;background:var(--secondary-background-color);border-radius:12px;padding:4px 8px 4px 4px;cursor:pointer;min-width:0}
.pet .av{flex:none;width:30px;height:30px;border-radius:50%;background:color-mix(in srgb,var(--cf-pc,#9aa3ad) 25%,transparent);color:var(--cf-pc,#9aa3ad);display:flex;align-items:center;justify-content:center;overflow:hidden;--mdc-icon-size:18px}
.pet .av img{width:100%;height:100%;object-fit:cover}
.pet .tx{min-width:0;line-height:15px}.pet .n{font-size:12px;font-weight:600;color:var(--primary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pet .s{font-size:10px;color:var(--cf-pc,var(--secondary-text-color));white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pet.in{--cf-pc:var(--cf-ok)}.pet.out{--cf-pc:var(--cf-cold)}.pet.unk{--cf-pc:#9aa3ad}
.ctl{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:6px}.ctl.hide,.ctl button.hide{display:none}
.ctl button{flex:1 1 74px;max-width:130px;display:flex;align-items:center;justify-content:center;gap:4px;border:0;border-radius:10px;padding:6px 8px;cursor:pointer;min-width:0;
  background:var(--secondary-background-color);color:var(--primary-text-color);font:500 12px/16px var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
.ctl button span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ctl button ha-icon{--mdc-icon-size:16px;flex:none}
.ctl button:hover{filter:brightness(1.12)}
.ctl button:disabled{opacity:.4;cursor:default;filter:none}
.ctl button.on{background:color-mix(in srgb,var(--cf-c) 28%,var(--secondary-background-color))}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(68px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}.tile.bad .v{color:var(--cf-alert)}.tile.warn .v{color:var(--cf-warn)}
/* ---- illustration ---- */
.cf-aura{opacity:.5;transition:opacity .6s}.unavailable .cf-aura,.unknown .cf-aura{opacity:0}
.cf-auras{stop-color:var(--cf-c);transition:stop-color .4s}
.cf-band{fill:color-mix(in srgb,var(--cf-c) 35%,#cfd5db);transition:fill .4s}
.unlocked .cf-band,.locked_all .cf-band{animation:cfbeat 4s ease-in-out infinite}
.cf-led{fill:var(--cf-c);transition:fill .4s}
/* panneau : transparent, articulé en haut ; il se soulève au passage d'un animal */
.cf-panel{transform-box:view-box;transform-origin:120px 44px}
.pass-in .cf-panel,.pass-out .cf-panel{animation:cfswing 2.6s ease-in-out}
.moving .cf-panel{animation:cfswing 1.8s ease-in-out infinite}
.cf-cat{opacity:0;transform-box:view-box;transform-origin:120px 112px}
.pass-in .cf-cat{animation:cfcat-in 2.6s ease-in-out both}.pass-out .cf-cat{animation:cfcat-out 2.6s ease-in-out both}
.moving .cf-cat{animation:cfcat-in 1.8s ease-in-out infinite}
/* ondes de la puce RFID */
.cf-ring{fill:none;stroke:var(--cf-c);stroke-width:1.6;opacity:0;transform-box:fill-box;transform-origin:50% 50%}
.pass-in .cf-ring,.pass-out .cf-ring,.moving .cf-ring{animation:cfscan 1.3s ease-out 2}.moving .cf-ring{animation-iteration-count:infinite}
.cf-ring.r2{animation-delay:.3s!important}.cf-ring.r3{animation-delay:.6s!important}
/* flèches entrée / sortie : barrées quand le mode les interdit */
.cf-arrow{fill:none;stroke:var(--cf-ok);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;transition:stroke .4s}
.no-in .cf-a-in,.no-out .cf-a-out{stroke:var(--cf-alert);opacity:.7}
.cf-x{stroke:var(--cf-alert);stroke-width:2.2;stroke-linecap:round;opacity:0;transition:opacity .4s}
.no-in .cf-x-in,.no-out .cf-x-out{opacity:1}
.unavailable .cf-arrow,.unknown .cf-arrow{stroke:#9aa3ad}
/* cadenas : verrouillage total */
.cf-padlock{opacity:0;transition:opacity .5s}.locked_all .cf-padlock{opacity:1}
.cf-shackle{fill:none;stroke:#fff;stroke-width:2.6;stroke-linecap:round}
/* couvre-feu (lune), intrus (alerte), batterie faible */
.cf-moon,.cf-warn,.cf-bat{opacity:0}.curfew-on .cf-moon{opacity:1}
.intruder .cf-warn{opacity:1;animation:cfblink 1s infinite}.lowbat .cf-bat{opacity:1;animation:cfblink 1.6s infinite}
.unavailable svg{filter:grayscale(.8) opacity(.6)}
.noanim *{animation:none!important;transition:none!important}
.sure-native .cf-arrow{stroke:#9aa3ad}
.no-in .sure-native .cf-a-in,.no-out .sure-native .cf-a-out{stroke:var(--cf-alert)}
.sure-native .cf-x,.sure-native .cf-arrow{transition:none}
.sure-native-card.compact{padding:6px}.sure-native-card.compact .title{font-size:12px;line-height:16px}
@media(prefers-reduced-motion:reduce){.sure-native *{animation:none!important;transition:none!important}}
@keyframes cfbeat{0%,100%{opacity:.7}50%{opacity:1}}
@keyframes cfswing{0%,100%{transform:none}22%,68%{transform:scaleY(.2) skewX(-5deg)}}
@keyframes cfcat-in{0%{opacity:0;transform:scale(.5) translateY(6px)}25%,62%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.35) translateY(-4px)}}
@keyframes cfcat-out{0%{opacity:0;transform:scale(1.35) translateY(-4px)}25%,62%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.5) translateY(6px)}}
@keyframes cfscan{0%{opacity:.9;transform:scale(1)}100%{opacity:0;transform:scale(2.4,3.2)}}
@keyframes cfblink{50%{opacity:.15}}
`;

  const DEFS = `<radialGradient id="cfaurag"><stop offset="0" class="cf-auras" stop-opacity=".5"/><stop offset=".6" class="cf-auras" stop-opacity=".12"/><stop offset="1" class="cf-auras" stop-opacity="0"/></radialGradient>
    <linearGradient id="cfbody" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe3e8"/></linearGradient>
    <linearGradient id="cfview" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe0f2"/><stop offset=".62" stop-color="#d8ecf4"/><stop offset=".62" stop-color="#b9d79a"/><stop offset="1" stop-color="#8fb86e"/></linearGradient>
    <linearGradient id="cfpanel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".75"/><stop offset=".5" stop-color="#e3f2fa" stop-opacity=".35"/><stop offset="1" stop-color="#ffffff" stop-opacity=".6"/></linearGradient>
    <clipPath id="cfwin"><rect x="86" y="42" width="68" height="96" rx="5"/></clipPath>`;

  const sureFrame = ({ dark }) => {
    const shell = dark ? '#49372f' : '#f5f5f1', edge = dark ? '#1c1512' : '#b5b6b5', lit = dark ? '#80685e' : '#fff';
    return `<g class="sureflap">
      <defs><linearGradient id="cf-shell" x2=".87" y2=".4"><stop stop-color="${lit}"/><stop offset=".34" stop-color="${shell}"/><stop offset=".85" stop-color="${shell}"/><stop offset="1" stop-color="${lit}"/></linearGradient></defs>
      <rect x="46" y="12" width="148" height="151" rx="19" fill="url(#cf-shell)" stroke="${edge}"/>
      <path d="M71 13v8h98v-8" fill="${shell}" stroke="${edge}" stroke-width=".7"/>
      <rect x="62" y="29" width="116" height="107" rx="12" fill="${edge}" stroke="${shell}"/>
      <path d="M63 35H177L168 47H72Z" fill="#10151b" opacity=".35"/>
      <path d="M69 39H171V111Q171 131 151 131H89Q69 131 69 111Z" fill="url(#cfview)" stroke="#909193" stroke-width="2"/>
      <path d="M69 36H171" stroke="url(#cfpanel)" stroke-width="3"/>
      <circle class="cf-led" cx="179" cy="23" r="1.8"/>
      <g fill="${shell}" stroke="${edge}"><circle cx="62" cy="146" r="5"/><circle cx="178" cy="146" r="5"/>
       <rect x="86" y="134" width="21" height="14" rx="6"/><path d="M87 141h19" stroke-width="2"/></g>
      <text x="120" y="147" font-family="Arial,sans-serif" font-size="7.4" fill="${dark ? '#ded6cc' : '#818487'}">SUREFLAP</text>
    </g>`;
  };

  // Original front illustration; panel position is not measured by Sure Petcare.
  const sureNativeSVG = (label, m) => {
    const w = m.door ? 132 : 138, h = m.door ? 142 : 138, x = (240-w)/2, y = 7;
    const ow = w * (m.door ? 178/262 : 142/210), oh = h * (m.door ? 170/281 : 120/210), px = (240-ow)/2, py = y + h*.18;
    return `<svg class="sure-native" data-model="${m.key}" data-view="front" viewBox="0 0 240 180" role="img" aria-label="${esc(label)}"><defs>
      <linearGradient id="sn-frame" x2=".9" y2="1"><stop stop-color="#fff"/><stop offset=".46" stop-color="#eef1f2"/><stop offset="1" stop-color="#b8c1c6"/></linearGradient>
      <linearGradient id="sn-panel" x2=".9" y2="1"><stop stop-color="#dce6e9" stop-opacity=".9"/><stop offset=".45" stop-color="#f2f7f8" stop-opacity=".95"/><stop offset="1" stop-color="#bccbd1"/></linearGradient>
      <linearGradient id="sn-trim" x2="0" y2="1"><stop stop-color="#a7b4bb"/><stop offset=".5" stop-color="#eef2f3"/><stop offset="1" stop-color="#9aa5aa"/></linearGradient>
    </defs>
      <ellipse cx="120" cy="${y+h+2}" rx="${w*.45}" ry="4" fill="#000" opacity=".16"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${m.door?17:14}" fill="url(#sn-frame)" stroke="#bcc5c8" stroke-width=".8"/>
      <rect x="${x+4}" y="${y+3}" width="${w-8}" height="${h-7}" rx="12" fill="none" stroke="#fff" stroke-opacity=".8"/>
      <rect x="${px-5}" y="${py-5}" width="${ow+10}" height="${oh+11}" rx="8" fill="url(#sn-trim)" stroke="#b0b9bd"/>
      <path d="M${px} ${py} H${px+ow} V${py+oh-10} Q${px+ow} ${py+oh} ${px+ow-10} ${py+oh} H${px+10} Q${px} ${py+oh} ${px} ${py+oh-10}Z" fill="url(#sn-panel)" stroke="#7f9098" stroke-width="1.2"/>
      <path d="M${px+8} ${py+4} h${ow*.26} l${-ow*.16} ${oh*.9} h${-ow*.09}Z" fill="#fff" opacity=".55"/>
      <path d="M${px+2} ${py+2} H${px+ow-2}" stroke="#6d7d85" stroke-width="2.1"/>
      <rect x="112" y="${py+oh-1}" width="16" height="5" rx="2" fill="#dbe1e2" stroke="#a6b4b9" stroke-width=".6"/>
      ${m.door ? '<rect x="93" y="130" width="54" height="10" rx="4" fill="#d2d8da"/><path d="M98 135h9m3 0h11m4 0h20" stroke="#f4f6f6" stroke-width="1.8"/>' : '<rect x="102" y="125" width="23" height="7" rx="2" fill="#c6d0cd"/><rect x="104" y="127" width="8" height="3" rx="1" fill="#b1bcb8"/><circle cx="142" cy="128" r="4" fill="#e2e7e9" stroke="#b9c3c6"/><circle cx="88" cy="128" r="4" fill="#e2e7e9" stroke="#b9c3c6"/>'}
      <g aria-hidden="true" class="spc-lock-status">
        <circle cx="98" cy="166" r="10" fill="#202831" opacity=".93"/><circle cx="142" cy="166" r="10" fill="#202831" opacity=".93"/>
        <path class="cf-arrow cf-a-out" d="M104 166 H92 M96 162l-4 4 4 4"/><path class="cf-x cf-x-out" d="M91 159l14 14"/>
        <path class="cf-arrow cf-a-in" d="M136 166 H148 M144 162l4 4-4 4"/><path class="cf-x cf-x-in" d="M135 159l14 14"/>
      </g>
      <g class="cf-bat"><rect x="20" y="160" width="19" height="11" rx="2" fill="none" stroke="#ffa000" stroke-width="2"/><rect x="39" y="163" width="3" height="5" fill="#ffa000"/><rect x="23" y="163" width="4" height="5" fill="#ffa000"/></g>
    </svg>`;
  };
  const SVG = (label, model) => model?.native ? sureNativeSVG(label, model) : `<svg viewBox="0 0 240 180" role="img" aria-label="${esc(label)}"><defs>${DEFS}</defs>
      <ellipse class="cf-aura" cx="120" cy="92" rx="108" ry="82" fill="url(#cfaurag)"/>
      <ellipse cx="120" cy="171" rx="54" ry="5" fill="#000" fill-opacity=".16"/>
      <!-- ondes de la puce, au-dessus de la bande d'antenne -->
      ${['', ' r2', ' r3'].map((r) => `<ellipse class="cf-ring${r}" cx="120" cy="23" rx="22" ry="4"/>`).join('')}
      ${model ? sureFrame(model) : `<!-- cadre blanc, petits pieds, bande d'antenne -->
      <rect x="92" y="161" width="14" height="6" rx="2" fill="#cfd4da"/><rect x="134" y="161" width="14" height="6" rx="2" fill="#cfd4da"/>
      <rect x="62" y="12" width="116" height="152" rx="16" fill="url(#cfbody)" stroke="#cfd4da" stroke-width="1.5"/>
      <rect class="cf-band" x="90" y="18" width="60" height="10" rx="4"/>
      <circle class="cf-led" cx="80" cy="23" r="2.4"/><circle class="cf-led" cx="160" cy="23" r="2.4"/>
      <rect x="77" y="34" width="86" height="114" rx="10" fill="#eceff2" stroke="#d0d5da"/>
      <!-- fenêtre : on voit le jardin à travers -->
      <rect x="86" y="42" width="68" height="96" rx="5" fill="url(#cfview)"/>`}
      <g clip-path="url(#cfwin)">
        <g class="cf-cat"><g transform="translate(120 104)">
          <path d="M-17 -5 L-15 -25 L-5 -15 Q0 -17 5 -15 L15 -25 L17 -5 Q19 9 0 15 Q-19 9 -17 -5Z" fill="#33363d"/>
          <ellipse cx="-6.5" cy="-3" rx="2.8" ry="3.4" fill="#ffd54f"/><ellipse cx="6.5" cy="-3" rx="2.8" ry="3.4" fill="#ffd54f"/>
          <ellipse cx="-6.5" cy="-3" rx="1" ry="2.6" fill="#1b1d22"/><ellipse cx="6.5" cy="-3" rx="1" ry="2.6" fill="#1b1d22"/>
          <path d="M-2 4 H2 L0 6.5Z" fill="#f4a3b0"/><path d="M-13 4 L-24 2 M-13 7 L-24 9 M13 4 L24 2 M13 7 L24 9" stroke="#8d939c" stroke-width="1" stroke-linecap="round"/>
        </g></g>
      </g>
      <!-- volet transparent -->
      ${model ? `<g class="cf-panel" style="transform-origin:120px 40px">
        <path d="M71 40H169V110Q169 129 150 129H90Q71 129 71 110Z" fill="url(#cfpanel)" stroke="#eee" stroke-width="3"/>
        <path d="M75 43V110Q75 125 90 125H150Q165 125 165 110V43Z" fill="none" stroke="#a2a5a8" stroke-width="1.5"/>
        <path d="M78 46h28l-28 32z" fill="white" opacity=".45"/>
        <rect x="116" y="126" width="8" height="9" rx="2" fill="#eee" stroke="#aaa"/>
       </g>` : `<g class="cf-panel"><rect x="88" y="44" width="64" height="92" rx="4" fill="url(#cfpanel)" stroke="#9fb6c4" stroke-width="1.4"/>
        <path d="M95 52 L110 52 L95 70Z" fill="#fff" fill-opacity=".45"/><rect x="88" y="44" width="64" height="5" rx="2" fill="#aebdc7"/></g>`}
      <g class="cf-padlock"><circle cx="120" cy="92" r="19" fill="#db4437" fill-opacity=".92"/>
        <path class="cf-shackle" d="M112 90 V85 A8 8 0 0 1 128 85 V90"/><rect x="109" y="89" width="22" height="16" rx="3.5" fill="#fff"/><circle cx="120" cy="97" r="2.2" fill="#db4437"/></g>
      <!-- flèches sortie (←) et entrée (→) -->
      <g class="cf-arrows">
        <g><path class="cf-arrow cf-a-out" d="M112 155 H96 M101 150 L96 155 L101 160"/><path class="cf-x cf-x-out" d="M92 150 L116 160"/></g>
        <g><path class="cf-arrow cf-a-in" d="M128 155 H144 M139 150 L144 155 L139 160"/><path class="cf-x cf-x-in" d="M124 150 L148 160"/></g>
      </g>
      <g class="cf-moon"><path d="M36 30 a14 14 0 1 0 14 18 a11 11 0 0 1 -14 -18Z" fill="var(--cf-cold)"/></g>
      <g class="cf-warn"><path d="M212 18 L226 42 H198 Z" fill="#db4437"/><path d="M212 26 V34" stroke="#fff" stroke-width="2.4"/><circle cx="212" cy="38" r="1.4" fill="#fff"/></g>
      <g class="cf-bat"><rect x="14" y="152" width="22" height="12" rx="2" fill="none" stroke="#ffa000" stroke-width="2"/><rect x="36" y="155" width="3" height="6" fill="#ffa000"/><path d="M17 155 h4 v6 h-4z" fill="#ffa000"/></g>
    </svg>`;

  const TILES = [['inside', 'mdi:home', 'show_inside'], ['outside', 'mdi:tree', 'show_outside'], ['battery', 'mdi:battery', 'show_battery'], ['curfew', 'mdi:moon-waning-crescent', 'show_curfew'], ['since', 'mdi:clock-outline', 'show_since']];

  class ApplianceCatFlapCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'battery', entity_motion: 'binary_sensor@motion',
      };
    }

    // config exposée sous le nom standard : card-mod (findConfig) lit node.config / node._config
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    // détection automatique : Sure Petcare (3 locks par chatière, un binary_sensor « présence » par animal), select de mode,
    // ou toute entité dont le nom évoque une chatière ; animaux = présence / device_tracker au nom d'animal, ou attribut where
    static getStubConfig(hass) {
      const st = (hass && hass.states) || {}, ids = Object.keys(st), at = (i) => st[i].attributes || {};
      const FLAP = /chati[eè]re|cat_?flap|pet_?door|dog_?door|sure_?flap|petcare|flap|katzenklappe|gattaiola|kattenluik|katteluke/i;
      const key = (i) => { const o = (i || '').split('.')[1]; if (!o) return ''; const ms = [...o.matchAll(new RegExp(FLAP.source, 'gi'))], m = ms[ms.length - 1]; return m ? o.slice(0, m.index + m[0].length) : ''; };
      const dom = (d) => ids.filter((i) => i.startsWith(d + '.'));
      const locks = dom('lock').filter((i) => FLAP.test(i) || FLAP.test(at(i).friendly_name || ''));
      const sel = dom('select').find((i) => (FLAP.test(i) || /lock.*mode|locking/i.test(i)) && (at(i).options || []).some((o) => /lock|in|out/i.test(o)));
      const ref = locks[0] || sel || ids.find((i) => FLAP.test(i)) || '';
      const pre = key(ref) || (ref.split('.')[1] || '\u0000').replace(/_(locked_(in|out|all)|lock|mode|locking_mode)$/, '');
      const near = (d, re) => dom(d).find((i) => i.split('.')[1].startsWith(pre) && re.test(i)) || '';
      const lIn = locks.find((i) => /locked_in|lock_in|in_only/i.test(i)) || '', lOut = locks.find((i) => /locked_out|lock_out|out_only/i.test(i)) || '';
      const lAll = locks.find((i) => i !== lIn && i !== lOut && (/locked_all|lock_all|_all$/i.test(i) || !/_in$|_out$/.test(i))) || '';
      const pets = ids.filter((i) => /^(binary_sensor|device_tracker)\./.test(i) && !FLAP.test(i) && !/battery|connect|online|problem|motion/i.test(i)
        && (at(i).where != null || (/^(presence|occupancy)$/.test(at(i).device_class || '') && /chat|cat|minou|pet|dog|chien/i.test(i + (at(i).friendly_name || ''))) || (i.startsWith('device_tracker.') && /chat|cat|minou|dog|chien/i.test(i))));
      return {
        entity: lAll || (sel ? '' : locks[0] || ''),
        ...(lIn ? { entity_locked_in: lIn } : {}),
        ...(lOut ? { entity_locked_out: lOut } : {}),
        ...(sel ? { entity_mode: sel } : {}),
        entity_battery: near('sensor', /batter/i) || dom('sensor').find((i) => at(i).device_class === 'battery' && FLAP.test(i)) || '',
        ...(near('binary_sensor', /curfew|couvre/i) ? { entity_curfew: near('binary_sensor', /curfew|couvre/i) } : {}),
        pets: pets.slice(0, 4).map((entity) => ({ entity })),
      };
    }
    setConfig(c) {
      if (MODELS.get(c?.model)?.native) {
        const input = this._dvIn || c;
        c = { ...c, title_tap_action: null, status_tap_action: null, extra_controls: [], extra_tiles: [], tap_action: null, hold_action: null, double_tap_action: null, pets: [], entity_motion: false, entity_intruder: false, entity_mode: false, entity_curfew: false, show_buttons: false, show_pets: false, show_inside: false, show_outside: false, show_curfew: false, show_since: false, entity: input?.entity, entity_locked_in: input?.entity_locked_in, entity_locked_out: input?.entity_locked_out, entity_battery: input?.entity_battery, entity_connectivity: input?.entity_connectivity };
      }
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { battery_low: 20, show_status: true, show_buttons: true, show_pets: true, show_inside: true, show_outside: true, show_battery: true, show_curfew: true, show_since: true, ...c };
      this._built = false; this._prev = null; this._sig = null; this._last = null; clearTimeout(this._passTimer);
      if (this._hass) this._render();
    }
    // redessin seulement si une entité de la carte (animaux compris) a changé : sinon les pastilles (img, écouteurs) seraient recréées à chaque état de la maison
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 6; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k, v) { let s = T[this._lang()][k] ?? T.en[k] ?? k; if (v) for (const [a, b] of Object.entries(v)) s = s.replace(`{${a}}`, b); return s; }
    // libellé perso (option labels) sinon traduction
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass.states[id]; }
    _ok(s) { return !!s && !/^(unavailable|unknown)$/i.test(String(s.state)); }
    _on(s) { return this._ok(s) && /^(on|true|open|opened|1|yes|low|detected|home)$/i.test(String(s.state)); }
    _num(s) { if (!this._ok(s)) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    _since(t) {
      if (!t || !isFinite(t)) return '--';
      const sec = Math.max(0, (Date.now() - t) / 1000);
      const [n, u] = sec < 45 ? [0, 'second'] : sec < 3600 ? [Math.max(1, sec / 60), 'minute'] : sec < 86400 ? [sec / 3600, 'hour'] : [sec / 86400, 'day'];
      try { return n ? new Intl.NumberFormat(this._lang(), { style: 'unit', unit: u, unitDisplay: 'short' }).format(Math.floor(n)) : new Intl.RelativeTimeFormat(this._lang(), { numeric: 'auto' }).format(0, 'second'); }
      catch (e) { return `${Math.floor(n)} ${u[0]}`; }
    }
    // animaux : config pets (liste d'objets ou d'identifiants) → { id, name, picture, where: in | out | unk, s }
    _pets() {
      const raw = this._c.pets, list = Array.isArray(raw) ? raw : raw ? [raw] : [];
      return list.map((p) => (typeof p === 'string' ? { entity: p } : p)).filter((p) => p && p.entity).map((p) => {
        const s = this._st(p.entity), v = s ? String(s.state) : '';
        const where = !this._ok(s) ? 'unk' : IN_RE.test(v) ? 'in' : OUT_RE.test(v) ? 'out' : 'unk';
        const a = (s && s.attributes) || {};
        return { id: p.entity, name: p.name || a.friendly_name || p.entity.split('.')[1], picture: p.picture || a.entity_picture || '', icon: p.icon, where, s };
      });
    }
    _call(id, option) {
      if (!this._hass || !id || MODELS.get(this._c.model)?.native) return;
      // trois locks (Sure Petcare) : verrouiller celui du mode choisi, « ouverte » déverrouille ceux qui sont verrouillés
      if (id === 'multi') {
        const c = this._c, L = { locked_all: c.entity, locked_in: c.entity_locked_in, locked_out: c.entity_locked_out };
        if (option !== 'unlocked') return L[option] && this._hass.callService('lock', 'lock', { entity_id: L[option] });
        const on = Object.values(L).filter((e) => e && this._st(e) && this._st(e).state === 'locked');
        if (on.length) this._hass.callService('lock', 'unlock', { entity_id: on });
        return;
      }
      const d = id.split('.')[0];
      if (d === 'select' || d === 'input_select') this._hass.callService(d, 'select_option', { entity_id: id, option });
      else if (d === 'lock') this._hass.callService('lock', option === 'unlocked' ? 'unlock' : 'lock', { entity_id: id });
    }

    _compute() {
      const c = this._c, lockS = this._st(c.entity), modeS = this._st(c.entity_mode);
      if (MODELS.get(c.model)?.native) {
        const ids = [c.entity, c.entity_locked_in, c.entity_locked_out], modes = ['locked_all', 'locked_in', 'locked_out'];
        const devices = new Set([...ids,c.entity_connectivity,c.entity_battery].map(id=>this._hass.entities?.[id]?.device_id).filter(Boolean));
        const values = ids.map(id => sureRead(this._hass,id));
        const conn = /^binary_sensor\./.test(c.entity_connectivity || '') ? sureRead(this._hass,c.entity_connectivity,'connectivity') : undefined;
        const mapped = ids.every(id => /^lock\./.test(id || '')) && new Set(ids).size === 3;
        const locked = values.filter(v => v === 'locked').length;
        // HA only exposes three specific modes. Other modes can leave every lock unlocked.
        const offline = devices.size > 1 || (c.entity_connectivity && conn !== 'on') || values.includes('unavailable');
        const kind = offline ? 'unavailable' : mapped && values.every(v => v === 'locked' || v === 'unlocked') && locked === 1
          ? modes[values.indexOf('locked')] : 'unknown';
        const raw = /^sensor\./.test(c.entity_battery || '') ? sureRead(this._hass,c.entity_battery,'battery') : undefined;
        const n = raw != null && /^\d+(?:\.\d+)?$/.test(String(raw)) ? Number(raw) : NaN;
        const bat = n >= 0 && n <= 100 && !offline ? n : NaN;
        return { src: lockS, kind, bS: Number.isFinite(bat) ? this._st(c.entity_battery) : undefined, bat, batBinary: false,
          low: Number.isFinite(bat) && bat < Number(c.battery_low), curfewS: null, curfew: false, intruder: false, moving: false };
      }
      // le select (modes fins) prime sur le lock (verrouillé / déverrouillé)
      const src = c.entity_mode && this._ok(modeS) ? modeS : lockS || (!c.entity_mode && this._st(c.entity_locked_in || c.entity_locked_out));
      const dead = !src ? !(c.entity_locked_in || c.entity_locked_out) || !this._ok(this._st(c.entity_locked_in || c.entity_locked_out)) : /^unavailable$/i.test(String(src.state));
      const multi = !c.entity_mode && (c.entity_locked_in || c.entity_locked_out);
      const lk = (e) => { const x = this._st(e); return !!x && String(x.state) === 'locked'; };
      const kind = dead ? 'unavailable' : multi && src === lockS
        ? (lk(c.entity) || (lk(c.entity_locked_in) && lk(c.entity_locked_out)) ? 'locked_all' : lk(c.entity_locked_in) ? 'locked_in' : lk(c.entity_locked_out) ? 'locked_out' : 'unlocked')
        : kindOf(src.state);
      const bS = this._st(c.entity_battery), bat = this._num(bS), batBinary = !!bS && /^binary_sensor\./.test(c.entity_battery);
      const low = (batBinary && this._on(bS)) || (!isNaN(bat) && bat < Number(c.battery_low));
      const curfewS = this._st(c.entity_curfew), curfew = this._on(curfewS) || kind === 'curfew';
      const intruder = this._on(this._st(c.entity_intruder));
      const moving = this._on(this._st(c.entity_motion));
      return { src, kind, bS, bat, batBinary, low, curfewS, curfew, intruder, moving };
    }

    // un animal vient de changer de côté : volet qui se soulève, tête de chat qui traverse (relance l'animation)
    _pass(dir, name) {
      const svg = this._root && this._root.querySelector('svg'); if (!svg) return;
      svg.classList.remove('pass-in', 'pass-out'); void svg.getBoundingClientRect();
      svg.classList.add(`pass-${dir}`);
      clearTimeout(this._passTimer); this._passTimer = setTimeout(() => svg.classList.remove('pass-in', 'pass-out'), 2800);
      this._last = { dir, name, t: Date.now() };
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="cftitle"></div><div class="badge" id="cfbadge"></div></div>
        ${SVG(this._c.name || MODELS.get(this._c.model)?.label || this._t('name'), MODELS.get(this._c.model))}
        <div class="alert" id="cfalert"></div>
        <div class="pets" id="cfpets"></div>
        <div class="ctl" id="cfctl"></div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity_mode || this._c.entity || this._c.entity_connectivity));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const c = this._c, p = this._pets();
        this._more({ inside: (p.find((x) => x.where === 'in') || p[0] || {}).id, outside: (p.find((x) => x.where === 'out') || p[0] || {}).id,
          battery: c.entity_battery, curfew: c.entity_curfew, since: (this._lastPet || {}).id || c.entity }[el.dataset.k]);
      }));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card;
      const { src, kind, bS, bat, batBinary, low, curfewS, curfew, intruder, moving } = this._compute();
      const pets = this._pets();

      // passage : un animal a changé de côté depuis le dernier rendu
      if (this._prev) pets.forEach((p) => { const o = this._prev[p.id]; if (o && o !== 'unk' && p.where !== 'unk' && o !== p.where) this._pass(p.where === 'in' ? 'in' : 'out', p.name); });
      this._prev = Object.fromEntries(pets.map((p) => [p.id, p.where]));

      const noIn = kind === 'locked_all' || kind === 'locked_out', noOut = kind === 'locked_all' || kind === 'locked_in';
      card.className = `${MODELS.get(c.model)?.native ? 'sure-native-card ' : ''}${c.compact === true && MODELS.get(c.model)?.native ? 'compact ' : ''}${kind}${noIn ? ' no-in' : ''}${noOut ? ' no-out' : ''}${curfew ? ' curfew-on' : ''}${intruder ? ' intruder' : ''}${low ? ' lowbat' : ''}${c.animations === false ? ' noanim' : ''}`;
      r.querySelector('svg').classList.toggle('moving', moving);
      r.getElementById('cftitle').textContent = c.name || MODELS.get(c.model)?.label || this._t('name');
      const badge = r.getElementById('cfbadge');
      badge.textContent = this._t(`mode_${kind}`) + (curfew && kind !== 'curfew' ? ` · ${this._t('curfew')}` : '');
      badge.style.display = c.show_status === false ? 'none' : '';

      // alerte : intrus, batterie faible, sinon dernier passage (10 min)
      const al = r.getElementById('cfalert'), L = this._last;
      al.textContent = intruder ? this._t('intruder_detail') : low ? this._t('battery_low') : L && Date.now() - L.t < 600000 ? this._t(`went_${L.dir}`, { n: L.name }) : '';
      al.classList.toggle('on', !!al.textContent);
      al.classList.toggle('warn', !intruder && low); al.classList.toggle('info', !intruder && !low);

      // animaux : pastilles avatar + nom + dedans / dehors
      const box = r.getElementById('cfpets');
      box.style.display = c.show_pets === false ? 'none' : '';
      box.replaceChildren(...pets.map((p) => {
        const el = document.createElement('div'); el.className = `pet ${p.where}`;
        const av = document.createElement('div'); av.className = 'av';
        if (p.picture) { const im = document.createElement('img'); im.src = p.picture; im.alt = ''; av.appendChild(im); }
        else { const ic = document.createElement('ha-icon'); ic.setAttribute('icon', p.icon || 'mdi:cat'); av.appendChild(ic); }
        const tx = document.createElement('div'); tx.className = 'tx';
        const n = document.createElement('div'); n.className = 'n'; n.textContent = p.name;
        const s = document.createElement('div'); s.className = 's'; s.textContent = this._t(p.where === 'in' ? 'inside' : p.where === 'out' ? 'outside' : 'unknown');
        tx.append(n, s); el.append(av, tx);
        el.addEventListener('click', () => this._more(p.id));
        return el;
      }));

      // boutons : une par option du select de mode, sinon Verrouiller / Déverrouiller du lock
      const ctl = r.getElementById('cfctl'), modeS = this._st(c.entity_mode);
      const opts = MODELS.get(c.model)?.native ? [] : c.entity_mode && modeS && Array.isArray(modeS.attributes.options) ? modeS.attributes.options.map((o) => ({ id: c.entity_mode, option: o, kind: kindOf(o), label: null }))
        : c.entity_locked_in || c.entity_locked_out ? ['unlocked', c.entity_locked_in && 'locked_in', c.entity_locked_out && 'locked_out', c.entity && 'locked_all'].filter(Boolean).map((k) => ({ id: 'multi', option: k, kind: k }))
        : c.entity ? [{ id: c.entity, option: 'locked_all', kind: 'locked_all' }, { id: c.entity, option: 'unlocked', kind: 'unlocked' }] : [];
      const sig = opts.map((o) => o.option).join('|');
      if (this._sig !== sig) {
        this._sig = sig;
        ctl.replaceChildren(...opts.map((o) => {
          const b = document.createElement('button'); b.dataset.o = o.option;
          const ic = document.createElement('ha-icon'); ic.setAttribute('icon', ICONS[o.kind] || ICONS.unknown);
          const sp = document.createElement('span'); b.append(ic, sp);
          b.addEventListener('click', () => this._call(o.id, o.option));
          return b;
        }));
      }
      ctl.classList.toggle('hide', c.show_buttons === false || !opts.length);
      const human = (o) => { const t = String(o).replace(/_/g, ' '); return t.charAt(0).toUpperCase() + t.slice(1); };
      ctl.querySelectorAll('button').forEach((b, i) => {
        const o = opts[i]; if (!o) return;
        b.querySelector('span').textContent = o.kind !== 'unknown' ? this._t(`mode_${o.kind}`) : human(o.option);
        const cur = c.entity_mode ? modeS && modeS.state === o.option : o.id === 'multi' ? o.kind === kind : (o.kind === 'unlocked' ? kind === 'unlocked' : kind !== 'unlocked' && kind !== 'unavailable' && kind !== 'unknown');
        b.classList.toggle('on', !!cur); b.disabled = kind === 'unavailable' || !!cur;
      });

      // tuiles
      const inside = pets.filter((p) => p.where === 'in'), outside = pets.filter((p) => p.where === 'out');
      const times = pets.map((p) => Date.parse(p.s && p.s.last_changed)).filter((t) => isFinite(t));
      const lastT = times.length ? Math.max(...times) : Date.parse(src && src.last_changed);
      this._lastPet = pets.find((p) => Date.parse(p.s && p.s.last_changed) === lastT);
      const names = (a) => a.map((p) => p.name).join(', ');
      const V = {
        inside: [pets.length, String(inside.length), '', '', names(inside)],
        outside: [pets.length, String(outside.length), '', '', names(outside)],
        battery: [c.entity_battery, !isNaN(bat) && !batBinary ? String(Math.round(bat)) : this._ok(bS) ? this._t(low ? 'low' : 'ok') : '--', !isNaN(bat) && !batBinary ? '%' : '', low ? 'warn' : '', ''],
        curfew: [c.entity_curfew || kind === 'curfew', this._t(curfew ? 'on' : 'off'), '', '', ''],
        since: [src || pets.length, this._since(lastT), '', '', ''],
      };
      r.querySelector('.tile[data-k="battery"] ha-icon').setAttribute('icon', low ? 'mdi:battery-alert' : 'mdi:battery');
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`); const [show, val, unit, cls, tip] = V[k];
        el.classList.toggle('hide', !show || c[opt] === false);
        el.classList.toggle('warn', cls === 'warn'); el.title = tip || '';
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceCatFlapCard);

  /* ---- éditeur visuel ---- */
  class ApplianceCatFlapCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          const oldModel = this._c.model;
          this._c = e.detail.value;
          if (oldModel !== this._c.model) this._draw();
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const ent = (name, domain) => ({ name, selector: { entity: domain ? { domain } : {} } });
      const bool = (name) => ({ name, selector: { boolean: {} }, default: true });
      this._form.hass = this._hass;
      this._form.data = this._c;
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'pets', selector: { object: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'model', default: 'default', selector: { select: { mode: 'dropdown', options: [
          { value: 'default', label: T[window.applianceLang(T, this._c, this._hass)]?.name || T.en.name }, ...Array.from(MODELS, ([value, m]) => ({ value, label: m.label })),
        ] } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ent('entity', ['lock', 'select', 'input_select']),
        ent('entity_locked_in', 'lock'),
        ent('entity_locked_out', 'lock'),
        ent('entity_mode', ['select', 'input_select']),
        ent('entity_motion', 'binary_sensor'),
        ent('entity_curfew', ['binary_sensor', 'switch', 'input_boolean']),
        ent('entity_intruder', 'binary_sensor'),
        ent('entity_battery', ['sensor', 'binary_sensor']),
        { name: 'battery_low', default: 20, selector: { number: { min: 1, max: 100, step: 1, mode: 'box', unit_of_measurement: '%' } } },
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), ...(MODELS.get(this._c.model)?.native ? [bool('compact')] : []), bool('show_pets'), bool('show_buttons'), bool('show_inside'), bool('show_outside'), bool('show_battery'), bool('show_curfew'), bool('show_since'), bool('animations')] },
      ];
      if (MODELS.get(this._c.model)?.native) {
        this._form.schema = [
          ...this._form.schema.filter(f => ['name','model','illustration_size','transparent','language','battery_low'].includes(f.name)),
          ent('entity','lock'),
          ent('entity_locked_in','lock'),
          ent('entity_locked_out','lock'),
          { name: 'entity_connectivity', selector: { entity: { domain: 'binary_sensor', device_class: 'connectivity' } } },
          { name: 'entity_battery', selector: { entity: { domain: 'sensor', device_class: 'battery' } } },
          { type: 'grid', name: '', schema: [bool('show_status'), { ...bool('compact'), default: false }, bool('animations'), bool('show_battery')] }
        ];
      }
      this._form.computeLabel = (s) => window.applianceEditorLabel(s.name === 'model' ? 'mini_pc_model' : s.name, this._hass);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceCatFlapCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Chatière connectée animée (SureFlap, Sure Petcare…) : animaux dedans / dehors, passages, modes de verrouillage, batterie, couvre-feu.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/cat-flap.md',
  });
})();
