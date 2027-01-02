/* Carte « Arrosage » — custom:appliance-irrigation-card
 * Arrosage automatique du jardin : de 1 à 8 zones (électrovannes `valve`, `switch` ou `input_boolean`), pompe de puits,
 * détecteur de pluie, humidité du sol. Un bouton par zone (clic = marche / arrêt), arrêt général, arrosage auto (interrupteur maître).
 * Tout est facultatif : les entités sont génériques (aucune marque), la carte lit simplement l'état on / off des zones.
 */
(() => {
  const TAG = 'appliance-irrigation-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const hydro = {
    sonoff_swv_bsp:'SWV-BSP', sonoff_swv_nh:'SWV-NH',
    sonoff_swv_zf2e:'Hydro DUO · SWV-ZF2E', sonoff_swv_zf2u:'Hydro DUO · SWV-ZF2U',
    sonoff_swv_zfe:'Hydro ONE · SWV-ZFE', sonoff_swv_zfu:'Hydro ONE · SWV-ZFU',
    sonoff_swv_zne:'Hydro ONE Lite · SWV-ZNE', sonoff_swv_znu:'Hydro ONE Lite · SWV-ZNU'
  };
  function hydroBody(m,side) {
    const duo=m.includes('zf2'), lite=m.includes('zn');
    const nipple=(x,y)=>`<g transform="translate(${x} ${y})"><rect x="-11" width="22" height="18" fill="url(#valve)"/>
      ${Array.from({length:5},(_,i)=>`<path d="M-11 ${i*3+3}l22 -2" stroke="#111115" stroke-width="1.4"/>`).join('')}</g>`;
    if(m==='sonoff_swv_bsp'||m==='sonoff_swv_nh'){
      return `<svg role="img" aria-label="SONOFF ${hydro[m]}" data-view="${side?'side':'front'}" viewBox="0 0 200 164">
        <defs>
          <linearGradient id="valve"><stop stop-color="#17171a"/><stop offset=".3" stop-color="#525156"/><stop offset=".55" stop-color="#29292c"/><stop offset="1" stop-color="#111114"/></linearGradient>
          <linearGradient id="swv" x2=".95" y2=".27"><stop stop-color="#46464a"/><stop offset=".8" stop-color="#2e2d32"/><stop offset="1" stop-color="#1c1b20"/></linearGradient>
        </defs>
        <g transform="${side?'matrix(.86 .065 0 .9 2 -1)':''}">
          <rect x="54" y="5" width="39" height="31" rx="4" fill="url(#valve)"/>
          ${Array.from({length:11},(_,i)=>`<path d="M${58+i*3} 7v24" stroke="#141417" stroke-width="1.55"/>`).join('')}
          ${nipple(74,132)}
          ${side?'<rect x="114" y="27" width="53" height="107" rx="9" fill="#26262b"/><ellipse cx="154" cy="78" rx="7" ry="11" fill="#aaa" stroke="#47474a"/><path d="M154 73v5m-2-3a3 5 0 1 0 4 0" fill="none" stroke="#eee"/>':''}
          <rect x="108" y="135" width="27" height="9" rx="2" fill="#df641c"/>
          <rect x="51" y="29" width="97" height="107" rx="7" fill="url(#swv)" stroke="#121215"/>
          <path d="M59 30h81" stroke="#606067"/>
          <path d="M54 31h24v104H54Z" fill="url(#valve)"/>
          <path d="M77 31v104m5-104v104m5-104v104m5-104v104m40-104v104m5-104v104m5-104v104" stroke="#17171a" stroke-width="1.7"/>
          <text x="111" y="85" font-size="9" fill="#101013" text-anchor="middle">Sonoff</text>
        </g></svg>`;
    }
    const inlet=duo?`<rect x="86" y="18" width="28" height="16" fill="url(#valve)"/>
      <rect x="77" y="4" width="46" height="21" rx="4" fill="url(#valve)"/>
      ${Array.from({length:10},(_,i)=>`<path d="M${80+i*4.4} 6v16" stroke="#17171b" stroke-width="2"/>`).join('')}`:
      `<rect x="58" y="5" width="34" height="33" rx="4" fill="url(#brass)"/>
       <path d="M58 10h34M58 16h34M58 25h34" stroke="#785529" opacity=".7"/>`;
    const x=duo?31:54,w=duo?138:92;
    return `<svg role="img" aria-label="SONOFF ${hydro[m]}" data-view="${side?'side':'front'}" viewBox="0 0 200 164">
      <defs>
        <linearGradient id="valve"><stop stop-color="#18181c"/><stop offset=".17" stop-color="#39393d"/><stop offset=".36" stop-color="#1b1b1f"/><stop offset="1" stop-color="#46464a"/></linearGradient>
        <linearGradient id="brass"><stop stop-color="#845925"/><stop offset=".32" stop-color="#ffe6a3"/><stop offset=".52" stop-color="#ba8b41"/><stop offset=".86" stop-color="#e5c171"/><stop offset="1" stop-color="#936328"/></linearGradient>
      </defs>
      <g transform="${side?'matrix(.88 .06 0 .93 3 0)':'translate(0 0)'}">
      ${inlet}${nipple(duo?61:75,131)}
      ${side?`<rect x="${x+21}" y="29" width="${w}" height="103" rx="8" fill="#25252a"/><path d="M${x+w+11} 31v99" stroke="#121217"/>`:''}
      <rect x="${x}" y="32" width="${w}" height="102" rx="8" fill="url(#valve)" stroke="#17171b"/>
      <path d="M${x+6} 34h${w-12}" stroke="#67676b"/>
      ${duo?`${nipple(139,131)}<text x="100" y="53" fill="#dedee1">Sonoff</text>
        <circle cx="100" cy="83" r="25" fill="#1b1b1d"/><circle cx="100" cy="83" r="21" fill="#fa701e"/>
        <path d="M100 62v42" stroke="#b34912"/><g fill="#6e361f"><text x="90" y="86">A</text><text x="110" y="86">B</text></g>`:
        `<rect x="101" y="134" width="31" height="10" fill="${lite?'#e3ca19':'#ff7614'}"/>
        <rect x="109" y="144" width="15" height="4" fill="${lite?'#beaa12':'#cf5514'}"/>
        <path d="M78 36v94m4-94v94m4-94v94m47-94v94m4-94v94" stroke="#202024" stroke-width="1.7"/>
        <text x="109" y="84" fill="#141416">Sonoff</text>`}
      </g></svg>`;
  }
  function hydroValue(s,id,duo) {
    const u=s?.attributes?.unit_of_measurement, dc=s?.attributes?.device_class;
    const v=String(s?.state??'').trim();
    if(s?.attributes?.assumed_state||!/^sensor\.[a-z0-9_]+$/.test(id)||!/^\+?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(v)||!Number.isFinite(Number(v))) return '';
    if(duo ? !['m³/h','L/min','L/h','gal/min'].includes(u)||dc&&dc!=='volume_flow_rate'
      : !['L','m³','gal'].includes(u)||dc&&!['water','volume','volume_storage'].includes(dc)) return '';
    return v+' '+u;
  }

  const T = {"en":{"program":"Program","running":"Running","unknown":"Unknown","remaining":"Remaining","queued":"Queued","v_front":"Front","v_side":"Side","volume":"Volume","name":"Irrigation","idle":"Idle","watering":"Watering","rain":"Rain","dry":"Dry","unavailable":"Unavailable","zones":"zones","stop":"Stop all","auto":"Auto","blocked":"Blocked: rain","on":"On","off":"Off","flow":"Flow","soil":"Soil moisture","today":"Today","next":"Next run","pressure":"Pressure","pump":"Well pump","power":"Power"},"cs":{"program":"Program","running":"Běží","unknown":"Neznámé","remaining":"Zbývá","queued":"Ve frontě","v_front":"Zepředu","v_side":"Z boku","volume":"Hlasitost","name":"Zavlažování","idle":"Nečinné","watering":"Zalévá","rain":"Déšť","dry":"Sucho","unavailable":"Nedostupné","zones":"zón","stop":"Zastavit vše","auto":"Auto","blocked":"Zablokováno: déšť","on":"Zapnuto","off":"Vypnuto","flow":"Průtok","soil":"Vlhkost půdy","today":"Dnes","next":"Další spuštění","pressure":"Tlak","pump":"Čerpadlo studny","power":"Výkon"},"da":{"program":"Program","running":"Kører","unknown":"Ukendt","remaining":"Tilbage","queued":"I kø","v_front":"Forfra","v_side":"Fra siden","volume":"Lydstyrke","name":"Vanding","idle":"Hviler","watering":"Vander","rain":"Regn","dry":"Tør","unavailable":"Utilgængelig","zones":"zoner","stop":"Stop alle","auto":"Auto","blocked":"Blokeret: regn","on":"Tændt","off":"Slukket","flow":"Flow","soil":"Jordfugtighed","today":"I dag","next":"Næste kørsel","pressure":"Tryk","pump":"Brøndpumpe","power":"Effekt"},"de":{"program":"Programm","running":"Läuft","unknown":"Unbekannt","remaining":"Restzeit","queued":"In Warteschlange","v_front":"Vorne","v_side":"Seite","volume":"Lautstärke","name":"Bewässerung","idle":"Bereit","watering":"Bewässert","rain":"Regen","dry":"Trocken","unavailable":"Nicht verfügbar","zones":"Zonen","stop":"Alle stoppen","auto":"Auto","blocked":"Gesperrt: Regen","on":"Ein","off":"Aus","flow":"Durchfluss","soil":"Bodenfeuchtigkeit","today":"Heute","next":"Nächster Lauf","pressure":"Druck","pump":"Brunnenpumpe","power":"Leistung"},"es":{"program":"Programa","running":"En marcha","unknown":"Desconocido","remaining":"Restante","queued":"En cola","v_front":"Frente","v_side":"Lateral","volume":"Volumen","name":"Riego","idle":"Inactivo","watering":"Regando","rain":"Lluvia","dry":"Seco","unavailable":"No disponible","zones":"zonas","stop":"Parar todo","auto":"Auto","blocked":"Bloqueado: lluvia","on":"Encendida","off":"Apagada","flow":"Caudal","soil":"Humedad del suelo","today":"Hoy","next":"Próximo riego","pressure":"Presión","pump":"Bomba del pozo","power":"Potencia"},"fr":{"program":"Programme","running":"En cours","unknown":"Inconnu","remaining":"Restant","queued":"En attente","v_front":"Face","v_side":"Côté","volume":"Volume","name":"Arrosage","idle":"Arrêt","watering":"Arrosage","rain":"Pluie","dry":"Sec","unavailable":"Indisponible","zones":"zones","stop":"Tout arrêter","auto":"Auto","blocked":"Bloqué : pluie","on":"Marche","off":"Arrêt","flow":"Débit","soil":"Humidité sol","today":"Aujourd'hui","next":"Prochain","pressure":"Pression","pump":"Pompe de puits","power":"Puissance"},"hu":{"program":"Program","running":"Fut","unknown":"Ismeretlen","remaining":"Hátralévő","queued":"Sorban","v_front":"Elölről","v_side":"Oldalról","volume":"Hangerő","name":"Öntözés","idle":"Tétlen","watering":"Öntözés folyamatban","rain":"Eső","dry":"Száraz","unavailable":"Nem elérhető","zones":"zóna","stop":"Mind leáll","auto":"Auto","blocked":"Tiltva: eső","on":"Be","off":"Ki","flow":"Átfolyás","soil":"Talajnedvesség","today":"Ma","next":"Következő indítás","pressure":"Nyomás","pump":"Kútszivattyú","power":"Teljesítmény"},"it":{"program":"Programma","running":"In funzione","unknown":"Sconosciuto","remaining":"Rimanente","queued":"In coda","v_front":"Fronte","v_side":"Lato","volume":"Volume","name":"Irrigazione","idle":"A riposo","watering":"Irrigazione in corso","rain":"Pioggia","dry":"Secco","unavailable":"Non disponibile","zones":"zone","stop":"Ferma tutto","auto":"Auto","blocked":"Bloccata: pioggia","on":"Acceso","off":"Spento","flow":"Portata","soil":"Umidità del terreno","today":"Oggi","next":"Prossima esecuzione","pressure":"Pressione","pump":"Pompa del pozzo","power":"Potenza"},"nb":{"program":"Program","running":"I gang","unknown":"Ukjent","remaining":"Gjenstår","queued":"I kø","v_front":"Forfra","v_side":"Fra siden","volume":"Volum","name":"Vanning","idle":"Hvile","watering":"Vanner","rain":"Regn","dry":"Tørt","unavailable":"Utilgjengelig","zones":"soner","stop":"Stopp alle","auto":"Auto","blocked":"Blokkert: regn","on":"På","off":"Av","flow":"Gjennomstrømning","soil":"Jordfuktighet","today":"I dag","next":"Neste kjøring","pressure":"Trykk","pump":"Brønnpumpe","power":"Effekt"},"nl":{"program":"Programma","running":"Bezig","unknown":"Onbekend","remaining":"Resterend","queued":"In wachtrij","v_front":"Voorkant","v_side":"Zijkant","volume":"Volume","name":"Beregening","idle":"Inactief","watering":"Sproeien","rain":"Regen","dry":"Droog","unavailable":"Niet beschikbaar","zones":"zones","stop":"Alles stoppen","auto":"Auto","blocked":"Geblokkeerd: regen","on":"Aan","off":"Uit","flow":"Debiet","soil":"Bodemvocht","today":"Vandaag","next":"Volgende beurt","pressure":"Druk","pump":"Putpomp","power":"Vermogen"},"pl":{"program":"Program","running":"Pracuje","unknown":"Nieznany","remaining":"Pozostało","queued":"W kolejce","v_front":"Przód","v_side":"Bok","volume":"Głośność","name":"Nawadnianie","idle":"Bezczynne","watering":"Podlewanie","rain":"Deszcz","dry":"Sucho","unavailable":"Niedostępne","zones":"strefy","stop":"Zatrzymaj wszystko","auto":"Auto","blocked":"Zablokowane: deszcz","on":"Włączone","off":"Wyłączone","flow":"Przepływ","soil":"Wilgotność gleby","today":"Dziś","next":"Następne uruchomienie","pressure":"Ciśnienie","pump":"Pompa studni","power":"Moc"},"pt-BR":{"program":"Programa","running":"Em funcionamento","unknown":"Desconhecido","remaining":"Restante","queued":"Na fila","v_front":"Frente","v_side":"Lateral","volume":"Volume","name":"Rega","idle":"Inativo","watering":"Regando","rain":"Chuva","dry":"Seco","unavailable":"Indisponível","zones":"zonas","stop":"Parar tudo","auto":"Auto","blocked":"Bloqueado: chuva","on":"Ligado","off":"Desligado","flow":"Vazão","soil":"Umidade do solo","today":"Hoje","next":"Próxima execução","pressure":"Pressão","pump":"Bomba de poço","power":"Potência"},"pt-PT":{"program":"Programa","running":"Em funcionamento","unknown":"Desconhecido","remaining":"Restante","queued":"Em fila","v_front":"Frente","v_side":"Lado","volume":"Volume","name":"Rega","idle":"Inativo","watering":"A regar","rain":"Chuva","dry":"Seco","unavailable":"Indisponível","zones":"zonas","stop":"Parar tudo","auto":"Auto","blocked":"Bloqueado: chuva","on":"Ligado","off":"Desligado","flow":"Caudal","soil":"Humidade do solo","today":"Hoje","next":"Próxima execução","pressure":"Pressão","pump":"Bomba de poço","power":"Potência"},"ro":{"program":"Program","running":"Funcționează","unknown":"Necunoscut","remaining":"Rămas","queued":"În așteptare","v_front":"Față","v_side":"Lateral","volume":"Volum","name":"Irigații","idle":"Inactiv","watering":"Udare","rain":"Ploaie","dry":"Uscat","unavailable":"Indisponibil","zones":"zone","stop":"Oprește tot","auto":"Auto","blocked":"Blocat: ploaie","on":"Pornit","off":"Oprit","flow":"Debit","soil":"Umiditatea solului","today":"Azi","next":"Următoarea rulare","pressure":"Presiune","pump":"Pompă de fântână","power":"Putere"},"ru":{"program":"Программа","running":"Работает","unknown":"Неизвестно","remaining":"Осталось","queued":"В очереди","v_front":"Спереди","v_side":"Сбоку","volume":"Громкость","name":"Автополив","idle":"Ожидание","watering":"Полив","rain":"Дождь","dry":"Сухо","unavailable":"Недоступно","zones":"зон","stop":"Остановить всё","auto":"Авто","blocked":"Заблокировано: дождь","on":"Вкл","off":"Выкл","flow":"Поток","soil":"Влажность почвы","today":"Сегодня","next":"Следующий запуск","pressure":"Давление","pump":"Скважинный насос","power":"Мощность"},"sr":{"program":"Програм","running":"У раду","unknown":"Непознато","remaining":"Преостало","queued":"На чекању","v_front":"Спреда","v_side":"Са стране","volume":"Јачина звука","name":"Наводњавање","idle":"Мировање","watering":"Заливање","rain":"Киша","dry":"Суво","unavailable":"Недоступно","zones":"зоне","stop":"Заустави све","auto":"Аутоматски","blocked":"Блокирано: киша","on":"Укључено","off":"Искључено","flow":"Проток","soil":"Влажност земљишта","today":"Данас","next":"Следеће покретање","pressure":"Притисак","pump":"Бунарска пумпа","power":"Снага"},"sr-Latn":{"program":"Program","running":"U radu","unknown":"Nepoznato","remaining":"Preostalo","queued":"Na čekanju","v_front":"Spreda","v_side":"Sa strane","volume":"Jačina zvuka","name":"Navodnjavanje","idle":"Mirovanje","watering":"Zalivanje","rain":"Kiša","dry":"Suvo","unavailable":"Nedostupno","zones":"zone","stop":"Zaustavi sve","auto":"Automatski","blocked":"Blokirano: kiša","on":"Uključeno","off":"Isključeno","flow":"Protok","soil":"Vlažnost zemljišta","today":"Danas","next":"Sledeće pokretanje","pressure":"Pritisak","pump":"Bunarska pumpa","power":"Snaga"},"sv":{"program":"Program","running":"Pågår","unknown":"Okänd","remaining":"Kvar","queued":"I kö","v_front":"Framifrån","v_side":"Från sidan","volume":"Volym","name":"Bevattning","idle":"Inaktiv","watering":"Bevattnar","rain":"Regn","dry":"Torrt","unavailable":"Otillgänglig","zones":"zoner","stop":"Stoppa alla","auto":"Auto","blocked":"Blockerad: regn","on":"På","off":"Av","flow":"Flöde","soil":"Jordfuktighet","today":"Idag","next":"Nästa körning","pressure":"Tryck","pump":"Brunnspump","power":"Effekt"},"tr":{"program":"Program","running":"Çalışıyor","unknown":"Bilinmiyor","remaining":"Kalan","queued":"Sırada","v_front":"Önden","v_side":"Yandan","volume":"Ses düzeyi","name":"Sulama","idle":"Boşta","watering":"Suluyor","rain":"Yağmur","dry":"Kuru","unavailable":"Kullanılamıyor","zones":"bölge","stop":"Tümünü durdur","auto":"Otomatik","blocked":"Engellendi: yağmur","on":"Açık","off":"Kapalı","flow":"Debi","soil":"Toprak nemi","today":"Bugün","next":"Sonraki çalıştırma","pressure":"Basınç","pump":"Kuyu pompası","power":"Güç"},"uk":{"program":"Програма","running":"Працює","unknown":"Невідомо","remaining":"Залишилось","queued":"У черзі","v_front":"Спереду","v_side":"Збоку","volume":"Гучність","name":"Зрошення","idle":"Очікування","watering":"Полив","rain":"Дощ","dry":"Сухо","unavailable":"Недоступно","zones":"зони","stop":"Зупинити все","auto":"Авто","blocked":"Заблоковано: дощ","on":"Увімк.","off":"Вимк.","flow":"Витрата","soil":"Вологість ґрунту","today":"Сьогодні","next":"Наступний запуск","pressure":"Тиск","pump":"Насос свердловини","power":"Потужність"}};

  const ON_RE = /^(on|open|opening|true|yes|1|running|watering|irrigating|active)$/i;
  const RAIN_RE = /^(on|true|yes|1|rain|raining|wet|detected|pluie)$/i;

  const CSS = `
:host{display:block;height:100%} ha-card{display:block;height:100%;box-sizing:border-box;padding:10px 12px 12px;overflow:hidden;
  --ir-ok:var(--appliance-ok-color,#43a047);--ir-warn:var(--appliance-warn-color,#ffa000);--ir-alert:var(--appliance-alert-color,#db4437);--ir-cold:var(--appliance-cold-color,#2b9af9)}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap;max-width:60%;overflow:hidden;text-overflow:ellipsis}
.watering .badge{background:color-mix(in srgb,var(--ir-cold) 22%,transparent);color:var(--ir-cold)}
.rain .badge{background:color-mix(in srgb,var(--ir-warn) 24%,transparent);color:var(--ir-warn)}
.body{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin-top:4px}
svg{display:block;flex:0 1 calc(250px * var(--illus-scale,1));width:calc(250px * var(--illus-scale,1));max-width:100%;height:auto;margin:0 auto;cursor:pointer;overflow:visible}
.tiles{flex:1 1 130px;display:grid;grid-template-columns:repeat(auto-fit,minmax(105px,1fr));gap:6px;min-width:0}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}.tile.bad .v{color:var(--ir-warn)}
.zones{display:grid;grid-template-columns:repeat(auto-fit,minmax(86px,1fr));gap:6px;margin-top:8px}
.zones:empty{display:none}
.zb{display:flex;align-items:center;justify-content:center;gap:5px;min-width:0;padding:7px 6px;border:0;border-radius:12px;cursor:pointer;font:inherit;font-size:12px;font-weight:500;
  background:var(--ac-tile-bg,rgba(127,127,127,.12));color:var(--primary-text-color)}
.zb span{min-width:0;overflow:hidden;text-align:center;line-height:1.15;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.zb ha-icon{--mdc-icon-size:17px;flex:none}
.zb.on{background:color-mix(in srgb,var(--ir-cold) 28%,transparent);color:var(--ir-cold)}
.zb.stop.on{background:color-mix(in srgb,var(--ir-alert) 24%,transparent);color:var(--ir-alert)}
.zb:disabled{opacity:.4;cursor:default}
/* ---- image perso (option image) : la photo ou le plan remplace le dessin, les vannes sont posées dessus (x / y en %) ---- */
.map{position:relative;flex:1 1 100%;width:calc(100% * min(1,var(--illus-scale,1)));max-width:100%;margin:0 auto;border-radius:12px;overflow:hidden;cursor:pointer;line-height:0}
.map img{display:block;width:100%;height:auto}
.zb.mk{position:absolute;transform:translate(-50%,-50%);flex-direction:column;gap:1px;padding:5px;min-width:32px;min-height:32px;border-radius:50%;line-height:1.1;
  background:rgba(20,24,30,.62);color:#fff;backdrop-filter:blur(2px);box-shadow:0 1px 4px rgba(0,0,0,.45)}
.zb.mk.lbl{border-radius:12px;padding:4px 7px}
.zb.mk.er,.zb.mk.el{transform:translate(0,-50%)}
.zb.mk span{font-size:10px;max-width:84px}.zb.mk:not(.lbl) span{display:none}
.zb.mk ha-icon{--mdc-icon-size:20px;display:inline-flex;width:20px;height:20px}
.zb.mk.on{background:color-mix(in srgb,var(--ir-cold) 78%,#000);color:#fff;box-shadow:0 0 0 3px color-mix(in srgb,var(--ir-cold) 40%,transparent),0 0 12px var(--ir-cold)}
.noanim .zb.mk.on{box-shadow:0 0 0 3px color-mix(in srgb,var(--ir-cold) 40%,transparent)}
.zb.mk.on ha-icon{animation:irpulse 1.4s ease-in-out infinite}@keyframes irpulse{50%{transform:scale(1.18)}}
.compact .map{flex:1 1 0;min-width:0}
/* ---- illustration ---- */
.spr{opacity:0}.spr.on{opacity:1}
.arc{fill:none;stroke:#5fb8ff;stroke-width:2;stroke-linecap:round;stroke-dasharray:3 6}
.on .arc,.spr.on .arc{animation:irsp 1s linear infinite}
.arc.b{animation-duration:1.4s!important;opacity:.75}
@keyframes irsp{to{stroke-dashoffset:-18}}
.lawn.wet{filter:saturate(1.25) brightness(.95)}
.cloud{opacity:0;transition:opacity .6s}.rain .cloud{opacity:1}
.rd{fill:#7fb6ff;opacity:0}.rain .rd{opacity:.9;animation:irfall 1.1s linear infinite}
.rd:nth-child(2){animation-delay:-.3s!important}.rd:nth-child(3){animation-delay:-.6s!important}.rd:nth-child(4){animation-delay:-.9s!important}
@keyframes irfall{0%{transform:translateY(0);opacity:0}20%{opacity:.9}100%{transform:translateY(32px);opacity:0}}
.pled{fill:#9aa3ad}.pump-on .pled{fill:#43d17a;animation:irblink 1s steps(2) infinite}
@keyframes irblink{50%{opacity:.35}}
.sun{opacity:.95;transition:opacity .6s}.rain .sun,.watering .sun{opacity:.2}
.unavailable svg{filter:grayscale(.85) opacity(.65)}
.noanim *{animation:none!important}
/* ---- compact ---- */
ha-card.compact{display:flex;flex-direction:column;padding:6px}
.compact .head{flex:none;gap:4px}.compact .title{font-size:12px;line-height:16px}.compact .badge{font-size:10px;padding:0 6px}
.compact .body{flex:1 1 auto;min-height:0;flex-wrap:nowrap;gap:6px;margin-top:3px;align-items:stretch}
.compact svg{flex:1 1 0;min-width:0;width:auto;height:100%;max-width:none;margin:0}
.compact .tiles{flex:0 0 42%;grid-template-columns:1fr;gap:3px;align-content:center}
.compact .tile{padding:2px 5px;border-radius:8px}.compact .tile .l ha-icon{--mdc-icon-size:12px}.compact .tile .v{font-size:12px;line-height:15px;margin-top:0}
.compact .zones{margin-top:4px;gap:4px}.compact .zb{padding:4px;font-size:11px}
`;

  const TILES = [['flow', 'mdi:water-pump', 'show_flow'], ['soil', 'mdi:water-percent', 'show_soil'], ['today', 'mdi:calendar-today', 'show_today'],
    ['next', 'mdi:calendar-clock', 'show_next'], ['pressure', 'mdi:gauge', 'show_pressure'], ['pump', 'mdi:pump', 'show_pump'], ['power', 'mdi:flash', 'show_power'], ['rain', 'mdi:weather-rainy', 'show_rain']];

  // Liste de zones : ['valve.x', {entity, name, icon, x, y}, …] ou « a, b, c » → [{id, name}]
  const parseZones = (v) => (Array.isArray(v) ? v : v == null || v === '' ? [] : String(v).split(',')).map((z) => {
    const o = typeof z === 'string' ? { entity: z.trim() } : z || {};
    const pct = (v) => { const n = parseFloat(String(v ?? '').replace(',', '.')); return isFinite(n) ? Math.max(0, Math.min(100, n)) : null; };
    const x = pct(o.x), y = pct(o.y); // position sur l'image perso, en % depuis le coin haut-gauche
    return o.entity ? { id: String(o.entity), name: o.name || '', icon: o.icon || '', x: x != null && y != null ? x : null, y: x != null && y != null ? y : null } : null;
  }).filter(Boolean).slice(0, 8);

  // Exact RainMachine closed-cover hardware fronts. Read-only native activity telemetry, never inferred flow.
  const RM_MODELS = {
    rainmachine_mini8: { name:'RainMachine Mini-8', sku:'SPK2-8', shape:'mini', w:115,h:115,capacity:8 },
    rainmachine_touch_hd12: { name:'RainMachine Touch HD-12', sku:'SPK3-12', shape:'hd', w:150,h:115,capacity:12 },
    rainmachine_touch_hd16: { name:'RainMachine Touch HD-16', sku:'SPK3-16', shape:'hd', w:150,h:115,capacity:16 },
    rainmachine_pro8: { name:'RainMachine Pro-8', sku:'SPK5-8', shape:'pro', w:150,h:150,capacity:8 },
    rainmachine_pro16: { name:'RainMachine Pro-16', sku:'SPK5-16', shape:'pro', w:150,h:150,capacity:16 },
  };
  const rmModel=c=>Object.hasOwn(RM_MODELS,c?.model)?RM_MODELS[c.model]:null;
  const rmEscape=s=>String(s??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const rmList=(v,limit=Infinity)=>{
    const result=[], used=new Set();
    for(const item of Array.isArray(v)?v:typeof v==='string'?v.split(','):[]){
      const o=typeof item==='string'?{entity:item.trim()}:item||{}, id=o.entity;
      if(typeof id!=='string'||!id||used.has(id))continue;
      used.add(id); result.push({ id,name:typeof o.name==='string'?o.name:'' });
      if(result.length>=limit)break;
    }
    return result;
  };
  const rmConfig=c=>{
    if(!rmModel(c))return c;
    const out={...c,show_buttons:false};
    for(const k of ['entity_pump','entity_master','entity_flow','entity_soil','entity_today','entity_next','entity_pressure','entity_power','entity_rain','image','extra_tiles','extra_controls','tap_action','hold_action','double_tap_action'])delete out[k];
    return out;
  };
  // The HA integration uses both run switches and enabled/config switches. The latter have no status/id.
  // "on" alone also includes queued runs, so only the actual native status attribute decides activity.
  const rmState=(id,s,kind,reg)=>{
    if(!/^switch\./.test(String(id)))return 'unknown';
    if(reg&&(reg.platform!=='rainmachine'||reg.entity_category==='config'))return 'unknown';
    if(!s||s.state==='unavailable')return 'unavailable';
    if(s.state==='unknown')return 'unknown';
    const a=s.attributes||{};
    if(a.assumed_state||a.activity_type!==kind||!Number.isInteger(a.id)||a.id<0)return 'unknown';
    if(a.status==='Running'&&s.state==='on')return 'running';
    if(a.status==='Queued'&&s.state==='on')return 'queued';
    if(a.status==='Not Running'&&s.state==='off')return 'idle';
    return 'unknown';
  };
  const rmRemaining=(s,status,kind)=>{
    const n=s?.attributes?.remaining;
    return kind==='zone'&&['queued','running'].includes(status)&&typeof n==='number'&&Number.isFinite(n)&&n>=0?Math.floor(n):null;
  };
  const rmClock=n=>n==null?'—':Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
  const rmArt=m=>{
    const H=102,W=H*m.w/m.h,x=125-W/2,y=10,hd=m.shape==='hd',mini=m.shape==='mini',panel=mini?31:hd?68:32,bot=y+H;
    const button=(a,b,label)=>`<g><circle cx="${a}" cy="${b}" r="5.4" fill="#13191d" stroke="#879298" stroke-width=".55"/><text x="${a}" y="${b+1.3}" text-anchor="middle" font-size="5.4" font-weight="bold" fill="#e5e9ec">${label}</text></g>`;
    const black=`<path d="M${x} ${y+9} Q${x} ${y} ${x+9} ${y} H${x+W-9}Q${x+W} ${y} ${x+W} ${y+9}V${y+panel}H${x}Z" fill="url(#rm-black)" stroke="#292f34" stroke-width=".65"/>`;
    const display=hd?`<rect x="${x+W*.17}" y="${y+8}" width="${W*.66}" height="${panel-15}" rx=".7" fill="url(#rm-screen)" stroke="#4d5b65" stroke-width=".55"/>
       <path d="M${x+W*.19} ${y+10}H${x+W*.80}" stroke="#b6c1c7" stroke-opacity=".21" stroke-width=".5"/>
       <text x="${x+W*.083}" y="${y+13}" font-size="7" fill="#c6d1d7" text-anchor="middle">?</text><text x="${x+W*.083}" y="${y+37}" font-size="6.2" fill="#bac5cc" text-anchor="middle">·</text><text x="${x+W*.083}" y="${y+57}" font-size="7" fill="#b9c5cc" text-anchor="middle">⚙</text>
       <path d="M${x+W*.89} ${y+13}h7q4 0 4 4t-4 4h-3m-4 -8 4 -3m-4 3 4 3" stroke="#d7e1e6" stroke-width=".75" fill="none"/><path d="M${x+W*.89} ${y+36}l4 -3 4 3v6h-8Z" fill="#d8e0e3"/>`
       :`<path d="M${x+8} ${y+11}q4 -3 8 0m-6 2q2 -2 4 0m-2 2v.2" stroke="#c3cbd0" stroke-width=".9" stroke-linecap="round" fill="none"/>
       ${mini?`<rect x="${x+22}" y="${y+5}" width="14" height="19" rx="2" fill="#10171b" stroke="#30383e" stroke-width=".3"/><path d="M${x+25} ${y+14}h7" stroke="#56616a" stroke-width="1.5" stroke-linecap="round"/>`:`<rect x="${x+21}" y="${y+5}" width="32" height="21" rx="1.1" fill="url(#rm-screen)"/><path d="M${x+25} ${y+12}h15m-15 5h10" stroke="#39444d" stroke-width="1.1" stroke-linecap="round"/><path d="M${x+8} ${y+21}h6q3 0 3 2t-3 2h-2" fill="none" stroke="#b9c2c6" stroke-width=".8"/>`}
       ${button(x+W*.58,y+15,'⌄')}${button(x+W*.75,y+15,'⌃')}${button(x+W*.90,y+15,'·')}`;
    return `<svg viewBox="45 0 160 150" class="rm-svg" role="img" aria-label="${rmEscape(m.name)}">
      <defs><linearGradient id="rm-body" x1="0" y1="0" x2=".5" y2="1"><stop stop-color="#f7f8f8"/><stop offset=".4" stop-color="#e6e8e9"/><stop offset=".85" stop-color="#cdd1d3"/><stop offset="1" stop-color="#e6e8e9"/></linearGradient>
      <linearGradient id="rm-lid" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f8f9f9"/><stop offset=".35" stop-color="#e9eaec"/><stop offset="1" stop-color="#d6dadd"/></linearGradient>
      <linearGradient id="rm-black" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#33383e"/><stop offset=".42" stop-color="#11161a"/><stop offset="1" stop-color="#080c0f"/></linearGradient>
      <linearGradient id="rm-screen" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#27323a"/><stop offset=".44" stop-color="#141c22"/><stop offset="1" stop-color="#101519"/></linearGradient>
      <radialGradient id="rm-shadow"><stop stop-color="#000" stop-opacity=".30"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
      <g class="rm-shell" data-model="${m.sku}" data-shape="${m.shape}" data-finish="white-black" data-width="${m.w}" data-height="${m.h}">
       <ellipse cx="125" cy="${bot+3}" rx="${W*.55}" ry="5.5" fill="url(#rm-shadow)"/>
       ${hd?`<rect x="${x+W*.79}" y="${y-6}" width="10" height="6" rx="1.2" fill="#e1e3e4" stroke="#a9b0b4" stroke-width=".35"/>`:''}
       <rect x="${x}" y="${y}" width="${W}" height="${H}" rx="9" fill="url(#rm-body)" stroke="#a8aeb2" stroke-width=".7"/>
       ${black}${display}
       <path d="M${x+.6} ${y+panel+.5}H${x+W-.6}V${bot-8}Q${x+W-.6} ${bot-.6} ${x+W-8} ${bot-.6}H${x+8}Q${x+.6} ${bot-.6} ${x+.6} ${bot-8}Z" fill="url(#rm-lid)" stroke="#b5bbbe" stroke-width=".45"/>
       <path d="M${x+3} ${y+panel+1.3}H${x+W-3}" stroke="#f9fafb" stroke-width=".8"/>
       ${[x+7,x+W-7].map(a=>`<circle cx="${a}" cy="${y+panel+9}" r="3.3" fill="#d2d6d9" opacity=".45"/><path d="M${a-2.4} ${y+panel+8.4}q2 -2 4 0" stroke="#fff" stroke-opacity=".62" stroke-width=".55" fill="none"/>`).join('')}
       <rect x="${x+W-.2}" y="${y+panel+9}" width="2" height="9" rx="1" fill="#a9b0b3"/>
      </g>
      <g class="rm-report" transform="translate(69 125)">
        <rect class="rm-border" width="112" height="17" rx="5.5" fill="#27333b" stroke="#65737d" stroke-width=".65"/>
        <circle class="rm-dot" cx="9.2" cy="8.5" r="3" fill="#97a5ae"/>
        <text class="rm-status" x="17" y="10.9" font-size="7.1" fill="#dce8ec" font-weight="600">—</text>
        <text class="rm-count" x="105" y="10.9" font-size="6.4" fill="#dce8ec" text-anchor="end">—</text>
      </g></svg>`;
  };

  class ApplianceIrrigationCard extends HTMLElement {
    // option `device` (see core/device.js)
    static deviceRules(c) {
      if (rmModel(c)||Object.hasOwn(hydro,c?.model)) return {};
      return {
        _: 'power', entity_rain: 'binary_sensor:rain_sensor|rain|rainsensor', entity_flow: 'sensor@volume_flow_rate!peak|max', entity_soil: 'sensor@moisture',
        entity_today: 'sensor@water:daily_total_water_use|today', entity_next: 'sensor@timestamp:next_cycle', entity_pressure: 'sensor@pressure',
      };
    }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {});
      return { zones: ids.filter((i) => /^valve\./.test(i)).slice(0, 4) };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { show_flow: true, show_soil: true, show_today: true, show_next: true, show_pressure: true, show_pump: true, show_power: true, show_rain: true, show_buttons: true, ...c };
      this._c = rmConfig(this._c);
      if(Object.hasOwn(hydro,this._c.model)){
        const out=this._c;out.show_buttons=false;
        for(const k of ['entity_pump','entity_master','entity_soil','entity_today','entity_next','entity_pressure','entity_power','entity_rain','image','extra_tiles','extra_controls','tap_action','hold_action','double_tap_action'])delete out[k];
        if(this._dvIn&&!Object.hasOwn(this._dvIn,'zones'))out.zones=[];
      }
      this._zones = parseZones(this._c.zones);
      this._rmAuto = {zone:[],program:[]};
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch || rmModel(this._c)) this._render(); }
    getCardSize() { return rmModel(this._c)?4:5; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _st(id) { return id && this._hass.states[id]; }
    _num(id) { const s = this._st(id); if (!s) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _unit(id, d) { const s = this._st(id); return String((s && s.attributes && s.attributes.unit_of_measurement) || d).trim(); }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    _on(id) { const s = this._st(id); return !!s && ON_RE.test(String(s.state)); }
    _dom(id) { return String(id).split('.')[0]; }
    _name(z) { const s = this._st(z.id); return z.name || (s && s.attributes && s.attributes.friendly_name) || z.id; }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    // marche / arrêt d'une entité : valve (open_valve / close_valve), switch / input_boolean / autre (turn_on / turn_off)
    _set(id, on) {
      if(rmModel(this._c)||Object.hasOwn(hydro,this._c.model))return;
      const d = this._dom(id);
      if (d === 'valve') this._hass.callService('valve', on ? 'open_valve' : 'close_valve', { entity_id: id });
      else this._hass.callService(['switch', 'input_boolean', 'light', 'fan'].includes(d) ? d : 'homeassistant', on ? 'turn_on' : 'turn_off', { entity_id: id });
    }

    // Repères : 250 × 150. Une tête d'arrosage par zone, régulièrement espacées sur la pelouse.
    _svg(label) {
      const n = Math.max(1, this._zones.length), heads = [];
      for (let i = 0; i < n; i++) {
        const x = n === 1 ? 125 : 52 + (i * (196 - 52)) / (n - 1);
        heads.push(`<g class="spr" data-z="${i}"><path class="arc" d="M${x} 106 Q${x - 16} 80 ${x - 30} 112"/><path class="arc" d="M${x} 106 Q${x + 16} 80 ${x + 30} 112"/>
          <path class="arc b" d="M${x} 106 Q${x - 7} 84 ${x - 14} 112"/><path class="arc b" d="M${x} 106 Q${x + 7} 84 ${x + 14} 112"/></g>
          <rect x="${x - 2}" y="104" width="4" height="12" rx="1.5" fill="#6b7480"/><rect x="${x - 4}" y="102" width="8" height="4" rx="2" fill="#2b2f36"/>`);
      }
      return `<svg viewBox="0 0 250 150" role="img" aria-label="${label}"><defs>
        <linearGradient id="irg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ec850"/><stop offset="1" stop-color="#4f9a34"/></linearGradient>
        <linearGradient id="irs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe3ff"/><stop offset="1" stop-color="#eaf6ff"/></linearGradient></defs>
        <rect x="0" y="0" width="250" height="108" rx="10" fill="url(#irs)" opacity=".55"/>
        <g class="sun"><circle cx="214" cy="26" r="13" fill="#ffd54f"/><g stroke="#ffd54f" stroke-width="2" stroke-linecap="round"><path d="M214 5v5M214 42v5M193 26h5M230 26h5M199 11l3 3M226 38l3 3M229 11l-3 3M202 38l-3 3"/></g></g>
        <path class="lawn" d="M0 100 Q60 90 125 98 T250 96 V140 a10 10 0 0 1-10 10 H10 a10 10 0 0 1-10-10Z" fill="url(#irg)"/>
        <g class="cloud"><ellipse cx="96" cy="30" rx="30" ry="14" fill="#8e9aa8"/><ellipse cx="120" cy="24" rx="24" ry="14" fill="#9fabb8"/><ellipse cx="74" cy="34" rx="18" ry="10" fill="#8e9aa8"/>
          <g><circle class="rd" cx="84" cy="52" r="2"/><circle class="rd" cx="100" cy="50" r="2"/><circle class="rd" cx="116" cy="52" r="2"/><circle class="rd" cx="130" cy="50" r="2"/></g></g>
        ${heads.join('')}
        <g class="pump"><rect x="6" y="116" width="30" height="24" rx="5" fill="#cfd6dd" stroke="#9aa3ad"/><circle cx="21" cy="128" r="6" fill="#5b6672"/><circle class="pled" cx="31" cy="120" r="2"/></g>
      </svg>`;
    }

    // Image perso : <img> en fond, une pastille cliquable par zone qui a x / y (en % de l'image). Les autres zones restent en boutons dessous.
    _map(label) {
      const e = (v) => String(v).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
      // marqueur avec nom près d'un bord de l'image : ancré par son bord intérieur, pour que le libellé ne soit pas coupé
      const edge = (x) => (this._c.marker_names === true ? (Number(x) >= 78 ? ' er' : Number(x) <= 22 ? ' el' : '') : '');
      // à droite : ancré par `right` (sinon la largeur disponible se réduit à ce qui reste à droite et le nom est tronqué)
      const pos = (x, y) => (edge(x) === ' er' ? `right:${100 - Number(x)}%;left:auto;top:${y}%` : `left:${x}%;top:${y}%`);
      const mk = this._zones.map((z, i) => (z.x == null ? '' : `<button class="zb mk${this._c.marker_names === true ? ' lbl' : ''}${edge(z.x)}" data-b="z${i}" data-id="${e(z.id)}" style="${pos(z.x, z.y)}"><ha-icon icon="${e(z.icon || (this._dom(z.id) === 'valve' ? 'mdi:valve' : 'mdi:sprinkler-variant'))}"></ha-icon><span></span></button>`)).join('');
      // pompe de puits : pastille sur l'image si pump_x / pump_y + entity_pump (allumée quand la pompe tourne)
      const c = this._c, pm = c.entity_pump && c.pump_x != null && c.pump_y != null
        ? `<button class="zb mk pump${c.marker_names === true ? ' lbl' : ''}${edge(c.pump_x)}" data-b="pump" data-id="${e(c.entity_pump)}" style="${pos(c.pump_x, c.pump_y)}"><ha-icon icon="${e(c.pump_icon || 'mdi:pump')}"></ha-icon><span></span></button>` : '';
      return `<div class="map" role="img" aria-label="${e(label)}"><img src="${e(c.image)}" alt="" loading="lazy">${mk}${pm}</div>`;
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="irtitle"></div><div class="badge" id="irbadge"></div></div>
        <div class="body">${this._c.image ? this._map((this._c.name || this._t('name')).replace(/"/g, '')) : this._svg((this._c.name || this._t('name')).replace(/"/g, ''))}
          <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
        </div><div class="zones" id="irzones"></div></ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg, .map'), () => this._more((this._zones[0] || {}).id || this._c.entity_pump));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const c = this._c; this._more({ flow: c.entity_flow, soil: c.entity_soil, today: c.entity_today, next: c.entity_next, pressure: c.entity_pressure, pump: c.entity_pump, power: c.entity_power, rain: c.entity_rain }[el.dataset.k]);
      }));
      // boutons : un par zone, arrêt général, arrosage auto (interrupteur maître) — reconstruits seulement quand la config change
      const zb = root.getElementById('irzones');
      // icône et entité viennent de la config : échappées avant insertion dans le HTML
      const e = (v) => String(v).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
      const btn = (key, icon, id) => `<button class="zb" data-b="${key}"${id ? ` data-id="${e(id)}"` : ''}><ha-icon icon="${e(icon)}"></ha-icon><span></span></button>`;
      zb.innerHTML = this._c.show_buttons === false ? '' :
        this._zones.map((z, i) => (this._c.image && z.x != null ? '' : btn('z' + i, z.icon || (this._dom(z.id) === 'valve' ? 'mdi:valve' : 'mdi:sprinkler-variant'), z.id))).join('')
        + (this._zones.length > 1 ? btn('stop', 'mdi:stop', '').replace('class="zb"', 'class="zb stop"') : '')
        + (this._c.entity_master ? btn('master', 'mdi:calendar-check', this._c.entity_master) : '');
      // boutons du bas et pastilles de l'image : même comportement (stopPropagation : pas d'action tap_action de l'image)
      root.querySelectorAll('.zb').forEach((b) => b.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const k = b.dataset.b;
        if (k === 'stop') { this._zones.forEach((z) => this._on(z.id) && this._set(z.id, false)); return; }
        if (k === 'pump') { const id = this._c.entity_pump; /^(switch|input_boolean)\./.test(id) ? this._set(id, !this._on(id)) : this._more(id); return; }
        if (k === 'master') { this._set(this._c.entity_master, !this._on(this._c.entity_master)); return; }
        const z = this._zones[Number(k.slice(1))]; if (z) this._set(z.id, !this._on(z.id));
      }));
      root.querySelectorAll('.zb.mk').forEach((b) => b.addEventListener('pointerdown', (ev) => ev.stopPropagation()));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    _compute() {
      const c = this._c, zs = this._zones;
      const rainSt = this._st(c.entity_rain), rainRaw = rainSt ? String(rainSt.state) : '';
      const rain = !!rainSt && (RAIN_RE.test(rainRaw) || (isFinite(parseFloat(rainRaw)) && parseFloat(rainRaw) > 0 && /^sensor\./.test(c.entity_rain) && !/%|lx|°|°c/i.test(this._unit(c.entity_rain, ''))));
      const known = [...zs.map((z) => z.id), c.entity_pump, c.entity_flow, c.entity_soil, c.entity_rain].some((i) => { const s = this._st(i); return s && !/^(unavailable|unknown)$/i.test(String(s.state)); });
      const active = zs.filter((z) => this._on(z.id));
      const flow = this._num(c.entity_flow);
      const pump = this._on(c.entity_pump);
      const watering = active.length > 0 || (!zs.length && (pump || (!isNaN(flow) && flow > 0.05)));
      const phase = !known ? 'unavailable' : watering ? 'watering' : rain ? 'rain' : 'idle';
      return { phase, active, rain, pump, flow };
    }

    _rmEntries(kind,m) {
      const c=this._c,h=this._hass||{},limit=kind==='zone'?m.capacity:Infinity,key=kind==='zone'?'zones':'programs';
      if(c[key]!=null)return rmList(c[key],limit);
      // Only discover read-only native run observations belonging to one explicitly selected device.
      const device=[].concat(c.device||[]).filter(Boolean);
      if(device.length!==1||!h.entities)return [];
      const cache=this._rmAuto[kind]||[];
      const candidates=Object.values(h.entities).filter(e=>e&&e.platform==='rainmachine'&&e.device_id===device[0]&&!e.entity_category&&!e.disabled_by&&!e.hidden_by&&!e.hidden&&/^switch\./.test(e.entity_id));
      const found=candidates.filter(e=>{
        const a=h.states?.[e.entity_id]?.attributes||{};
        return a.activity_type===kind&&Number.isInteger(a.id)&&['Running','Queued','Not Running'].includes(a.status)||cache.some(z=>z.id===e.entity_id);
      }).sort((a,b)=>((h.states?.[a.entity_id]?.attributes?.id??999)-(h.states?.[b.entity_id]?.attributes?.id??999))||a.entity_id.localeCompare(b.entity_id));
      this._rmAuto[kind]=rmList(found.map(e=>e.entity_id),limit);return this._rmAuto[kind];
    }
    _renderRM() {
      const c=this._c,m=rmModel(c),h=this._hass||{};
      if(!this._built){
        const root=this.shadowRoot||this.attachShadow({mode:'open'});
        root.innerHTML=`<style>
          :host{display:block;height:100%;container-type:inline-size}ha-card{height:100%;box-sizing:border-box;overflow:hidden;padding:12px;display:flex;flex-direction:column;gap:8px;min-width:0}
          .rm-title{font-size:14px;font-weight:600;overflow-wrap:anywhere;line-height:1.25;color:var(--primary-text-color,#ddd)}
          .rm-art{width:min(100%,calc(250px * var(--illus-scale,1)));max-width:100%;margin:auto}.rm-art svg{width:100%;height:auto;display:block}
          .rm-summary{display:flex;flex-direction:column;gap:4px;min-width:0}.rm-sub{font-size:12px;color:var(--secondary-text-color,#9aa3aa);overflow-wrap:anywhere}
          .rm-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;min-width:0}.rm-list:empty{display:none}
          .rm-row{padding:6px 7px;background:var(--ac-tile-bg,rgba(127,127,127,.10));border-radius:8px;min-width:0;overflow-wrap:anywhere;font-size:12px}
          .rm-row-name{font-weight:600;color:var(--primary-text-color,#ddd)}
          .rm-row-state{color:var(--secondary-text-color,#a7afb7);font-size:11px}
          .rm-timer{font-size:12px;font-weight:600;color:var(--primary-text-color,#ddd)}
          .rm-row[data-state="running"] .rm-row-state{color:#58c5ed}.rm-row[data-state="queued"] .rm-row-state{color:#e8bc60}
          .rm-dot{transition:fill .25s}.rm-svg.running .rm-dot{fill:#60c7e8;animation:rm-pulse 2.4s ease-in-out infinite}.rm-svg.program .rm-dot{fill:#79bba2;animation:rm-pulse 2.4s ease-in-out infinite}.rm-svg.queued .rm-dot{fill:#e8bd60}
          .rm-svg.unavailable .rm-border,.rm-svg.unknown .rm-border{stroke-dasharray:1 1}
          .rm-svg.unavailable .rm-shell,.rm-svg.unknown .rm-shell{opacity:.58}
          @keyframes rm-pulse{50%{opacity:.42}}
          @media(prefers-reduced-motion:reduce){.rm-svg *{animation:none!important;transition:none!important}}
          .rm-noanim .rm-svg *{animation:none!important;transition:none!important}
          ha-card.rm-compact{padding:7px;gap:5px}.rm-compact .rm-art{width:min(100%,185px)}
          @container(max-width:200px){ha-card{padding:7px;gap:6px}.rm-title{font-size:12px}.rm-list{grid-template-columns:minmax(0,1fr)}.rm-row{padding:5px}.rm-sub{font-size:11px}}
        </style><ha-card class="${c.compact?'rm-compact ':''}${c.animations===false?'rm-noanim':''}">
        <div class="rm-title">${rmEscape(c.name||m.name)}</div><div class="rm-art">${rmArt(m)}</div>
        <div class="rm-summary"><div class="rm-sub" id="rm-summary"></div>
        <div class="rm-list" id="rm-zones"></div><div class="rm-sub" id="rm-program-title"></div><div class="rm-list" id="rm-programs"></div></div>
        </ha-card>`;
        this._root=root;this._card=root.querySelector('ha-card');this._built=true;
      }
      const r=this._root,svg=r.querySelector('.rm-svg');
      const zone=this._rmEntries('zone',m),program=this._rmEntries('program',m);
      const enrich=(list,kind)=>list.map(z=>{
        const s=h.states?.[z.id],reg=h.entities?.[z.id],status=rmState(z.id,s,kind,reg),time=rmRemaining(s,status,kind);
        return {...z,status,time,name:z.name||s?.attributes?.friendly_name||z.id};
      });
      const zs=enrich(zone,'zone'),ps=enrich(program,'program'),all=[...zs,...ps];
      const running=zs.filter(z=>z.status==='running').length,prunning=ps.some(z=>z.status==='running');
      const unknown=all.some(z=>z.status==='unknown'||z.status==='unavailable');
      const phase=running?'running':prunning?'program':all.some(z=>z.status==='queued')?'queued':!all.length||all.every(z=>z.status==='unavailable')?'unavailable':unknown?'unknown':'idle';
      const stateLabel=phase==='running'?this._t('watering'):phase==='program'?this._t('program')+': '+this._t('running'):this._t(phase);
      svg.setAttribute('class','rm-svg '+phase);this._card.dataset.state=phase;
      svg.querySelector('.rm-status').textContent={running:'WATER',program:'PROGRAM',queued:'QUEUE',unavailable:'—',unknown:'?',idle:'IDLE'}[phase];
      svg.querySelector('.rm-count').textContent=running?String(running)+' / '+String(zs.length):'—';
      r.querySelector('#rm-summary').textContent=stateLabel+(zs.length?' · '+(unknown&&!running?'—':running)+' / '+zs.length+' '+this._t('zones'):'');
      const row=z=>`<div class="rm-row" data-state="${z.status}"><div class="rm-row-name">${rmEscape(z.name)}</div><div class="rm-row-state">${rmEscape(this._t(z.status))}</div>${z.time!=null?`<div class="rm-timer">${rmEscape(this._t('remaining'))}: ${rmClock(z.time)}</div>`:''}</div>`;
      r.querySelector('#rm-zones').innerHTML=zs.map(row).join('');
      r.querySelector('#rm-program-title').textContent=ps.length?this._t('program'):'';
      r.querySelector('#rm-programs').innerHTML=ps.map(row).join('');
    }

    _hydro() {
      const c=this._c, root=this.shadowRoot||this.attachShadow({mode:'open'});
      if (!this._built) {
        root.innerHTML=`<style>
          :host{display:block}ha-card{display:block;padding:12px;box-sizing:border-box}
          .sn-head,.sn-info{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:5px;font-size:13px}
          .sn-head strong{overflow-wrap:anywhere}.sn-info{justify-content:center;margin-top:4px}
          .sn-state{padding:3px 9px;background:rgba(128,128,128,.14);border-radius:14px;transition:background-color .28s}
          .sn-state[data-active="true"]{background:color-mix(in srgb,var(--primary-color,#0284c7) 24%,transparent)}
          svg{display:block;margin:6px auto;width:100%;height:${c.compact?'108px':'190px'};font:10px sans-serif;text-anchor:middle}
          @media(prefers-reduced-motion:reduce){.sn-state{transition:none}}
          ${c.animations===false?'.sn-state{transition:none}':''}
        </style><ha-card><div class="sn-head"><strong></strong><span role="status" class="sn-state"></span></div>${hydroBody(c.model,c.view==='side')}<div class="sn-info"></div></ha-card>`;
        this._built=true;
      }
      const badge=root.querySelector('.sn-state'), info=root.querySelector('.sn-info');
      root.querySelector('strong').textContent=c.name||'SONOFF '+hydro[c.model];
      const label=(s,k)=>['unavailable','unknown'].includes(k)?this._t(k):this._hass.formatEntityState?.(s)||k;

      const duo=c.model.includes('zf2'), lite=c.model.includes('zn');
      const read=id=>{
        const s=/^(switch|valve)[.][a-z0-9_]+$/.test(id)?this._hass.states[id]:null;
        const allowed=id?.startsWith?.('valve.')?['open','closed','opening','closing']:['on','off'];
        const state=!s||s.state==='unavailable'?'unavailable':!s.attributes?.assumed_state&&allowed.includes(s.state)?s.state:'unknown';
        return {state,text:label(s,state)};
      };
      const first=this._zones[0]?.id, second=this._zones[1]?.id;
      const a=read(first), b=read(second===first?null:second);
      badge.textContent=duo?'A · '+a.text+'   B · '+b.text:a.text;
      badge.dataset.state=a.state;
      badge.dataset.active=String([a.state,duo&&b.state].some(x=>x==='open'||x==='on'));
      const rate=duo||['sonoff_swv_bsp','sonoff_swv_nh'].includes(c.model);
      const id=rate?c.entity_flow:c.entity_volume;
      const measured=lite||c.show_flow===false||this._dvIn&&this._dvIn[rate?'entity_flow':'entity_volume']!==id?'':hydroValue(this._hass.states[id],id,rate);
      info.textContent=measured?this._t(rate?'flow':'volume')+' · '+measured:'';
    }
    _render() {
      if(rmModel(this._c))return this._renderRM();
      if(Object.hasOwn(hydro,this._c.model))return this._hydro();
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card;
      const { phase, active, rain, pump, flow } = this._compute();
      card.className = `${phase}${rain ? ' rain' : ''}${pump ? ' pump-on' : ''}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}`;
      r.getElementById('irtitle').textContent = c.name || this._t('name');
      r.getElementById('irbadge').textContent = phase === 'watering'
        ? (active.length === 1 ? this._name(active[0]) : active.length > 1 ? `${active.length} ${this._t('zones')}` : this._t('watering'))
        : this._t(rain && phase !== 'unavailable' ? 'rain' : phase);
      // têtes d'arrosage : celles des zones ouvertes projettent l'eau
      r.querySelectorAll('.spr').forEach((el) => el.classList.toggle('on', this._zones[Number(el.dataset.z)] ? this._on(this._zones[Number(el.dataset.z)].id) : false));
      const lawn = r.querySelector('.lawn'); if (lawn) lawn.classList.toggle('wet', phase === 'watering');
      // boutons
      const blocked = c.block_on_rain === true && rain;
      r.querySelectorAll('.zb').forEach((b) => {
        const k = b.dataset.b, span = b.querySelector('span'), st = this._st(b.dataset.id);
        if (k === 'stop') { span.textContent = this._l('stop'); b.classList.toggle('on', active.length > 0); b.disabled = !active.length; return; }
        if (k === 'pump') { span.textContent = this._l('pump'); b.title = this._l('pump'); b.classList.toggle('on', pump); b.disabled = !st || st.state === 'unavailable'; return; }
        if (k === 'master') { const on = this._on(c.entity_master); span.textContent = this._l('auto'); b.classList.toggle('on', on); b.disabled = !st || st.state === 'unavailable'; return; }
        const z = this._zones[Number(k.slice(1))], on = this._on(z.id);
        span.textContent = this._name(z); b.title = this._name(z); b.classList.toggle('on', on);
        b.disabled = !st || st.state === 'unavailable' || (blocked && !on);
        if (blocked && !on) b.title = this._t('blocked');
      });
      // tuiles
      const fu = this._unit(c.entity_flow, 'L/min'), tu = this._unit(c.entity_today, 'L');
      let next = null;
      const ns = this._st(c.entity_next);
      if (ns && !/^(unavailable|unknown|none)$/i.test(ns.state)) {
        const d = new Date(ns.state);
        next = ns.attributes && ns.attributes.device_class === 'timestamp' || (!isNaN(d) && /\d{4}-\d{2}-\d{2}|T\d/.test(ns.state))
          ? window.applianceClock(this._hass, d, window.applianceLocale(c, this._hass, true), { weekday: 'short' }) : String(ns.state);
      }
      const ps = this._st(c.entity_pump);
      const V = {
        flow: [c.entity_flow, this._fmt(flow, 1), fu],
        soil: [c.entity_soil, this._fmt(this._num(c.entity_soil), 0), this._unit(c.entity_soil, '%')],
        today: [c.entity_today, this._fmt(this._num(c.entity_today), 0), tu],
        next: [next != null && c.entity_next, next, ''],
        pressure: [c.entity_pressure, this._fmt(this._num(c.entity_pressure), 1), this._unit(c.entity_pressure, 'bar')],
        pump: [ps && c.entity_pump, this._t(pump ? 'on' : 'off'), ''],
        power: [c.entity_power, this._fmt(this._num(c.entity_power), 0), this._unit(c.entity_power, 'W')],
        rain: [c.entity_rain, this._t(rain ? 'rain' : 'dry'), ''],
      };
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`); const [show, val, unit] = V[k];
        el.classList.toggle('hide', !show || c[opt] === false);
        el.classList.toggle('bad', k === 'rain' && rain);
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceIrrigationCard);

  /* ---- éditeur visuel ---- */
  class ApplianceIrrigationCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          const prior=this._c.model; this._c = e.detail.value; if (prior!==this._c.model||Object.hasOwn(hydro,prior)) this._draw();
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const ent = (name, domain) => ({ name, selector: { entity: domain ? { domain } : {} } });
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      this._form.hass = this._hass; this._form.data = { ...this._c };
      if (this._c.model === "" || this._c.model === undefined) this._form.data.model = "default";
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'model', selector: { select: { mode:'dropdown', options:[{value:'default',label:window.applianceEditorLabel('bulb_model_drawing',this._hass)},...Object.entries(RM_MODELS).map(([value,m])=>({value,label:m.name})),...Object.entries(hydro).map(([value,name])=>({value,label:'SONOFF '+name}))] } } },
        ...(rmModel(this._c)?[{name:'programs',selector:{entity:{domain:'switch',multiple:true}}}]:[]),
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        // zones : liste d'objets {entity, name, icon, x, y} (HA ≥ 2024.12) ; une ancienne version de HA affiche le YAML. x / y : position sur l'image perso, en %
        { name: 'zones', selector: { object: { multiple: true, label_field: 'entity', fields: {
          entity: { label: window.applianceEditorLabel('zone_entity', this._hass), required: true, selector: { entity: { domain: ['valve', 'switch', 'input_boolean'] } } },
          name: { label: window.applianceEditorLabel('zone_name', this._hass), selector: { text: {} } },
          icon: { label: window.applianceEditorLabel('zone_icon', this._hass), selector: { icon: {} } },
          x: { label: window.applianceEditorLabel('zone_x', this._hass), selector: { number: { min: 0, max: 100, step: 1, mode: 'box', unit_of_measurement: '%' } } },
          y: { label: window.applianceEditorLabel('zone_y', this._hass), selector: { number: { min: 0, max: 100, step: 1, mode: 'box', unit_of_measurement: '%' } } },
        } } } },
        { name: 'image', selector: { text: {} } }, bool('marker_names', false),
        { type: 'grid', name: '', schema: [
          { name: 'pump_x', selector: { number: { min: 0, max: 100, step: 1, mode: 'box', unit_of_measurement: '%' } } },
          { name: 'pump_y', selector: { number: { min: 0, max: 100, step: 1, mode: 'box', unit_of_measurement: '%' } } },
          { name: 'pump_icon', selector: { icon: {} } }] },
        ent('entity_pump', ['switch', 'input_boolean', 'binary_sensor']), ent('entity_master', ['switch', 'input_boolean']),
        ent('entity_rain', ['binary_sensor', 'sensor', 'input_boolean']), bool('block_on_rain', false),
        ent('entity_flow', 'sensor'), ent('entity_soil', 'sensor'), ent('entity_today', 'sensor'), ent('entity_next', ['sensor', 'input_datetime']),
        ent('entity_pressure', 'sensor'), ent('entity_power', 'sensor'),
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('compact', false), bool('show_buttons'), ...TILES.map(([, , o]) => bool(o)), bool('animations')] },
      ];
      const choice=this._form.schema.find(x=>x.name==='model');
      if(Object.hasOwn(hydro,this._c.model)){
        this._form.data={view:'front',...this._c};
        this._form.schema=[choice,{name:'view',default:'front',selector:{select:{mode:'dropdown',options:['front','side'].map(value=>({value,label:(T[window.applianceLang(T,this._c,this._hass)]||T.en)['v_'+value]}))}}},{name:'name',selector:{text:{}}},{name:'zones',selector:{object:{}}},
          ...(this._c.model.includes('zn')?[]:[ent(this._c.model.includes('zf2')||['sonoff_swv_bsp','sonoff_swv_nh'].includes(this._c.model)?'entity_flow':'entity_volume','sensor')]),bool('animations')];
      } else if(rmModel(this._c)){
        this._form.schema=this._form.schema.filter(x=>['device','name','model','programs','zones','illustration_size','transparent','language'].includes(x.name));
        this._form.schema.push(bool('compact',false),bool('animations'));
      }
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => ['programs','entity_volume'].includes(s.name)?(T[window.applianceLang(T,this._c,this._hass)]||T.en)[s.name==='programs'?'program':'volume']:window.applianceEditorLabel(s.name, this._hass);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceIrrigationCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: "Arrosage du jardin : zones (électrovannes), pompe de puits, pluie, humidité du sol, arrêt général.", preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/irrigation.md',
  });
})();
