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
    if(!/^sensor\.[a-z0-9_]+$/.test(id)||!/^\+?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(v)||!Number.isFinite(Number(v))) return '';
    if(duo ? !['m³/h','L/min','L/h','gal/min'].includes(u)||dc&&dc!=='volume_flow_rate'
      : !['L','m³','gal'].includes(u)||dc&&!['water','volume','volume_storage'].includes(dc)) return '';
    return v+' '+u;
  }

  const T = {"en":{"v_front":"Front","v_side":"Side","unknown":"Unknown","volume":"Volume","name":"Irrigation","idle":"Idle","watering":"Watering","rain":"Rain","dry":"Dry","unavailable":"Unavailable","zones":"zones","stop":"Stop all","auto":"Auto","blocked":"Blocked: rain","on":"On","off":"Off","flow":"Flow","soil":"Soil moisture","today":"Today","next":"Next run","pressure":"Pressure","pump":"Well pump","power":"Power"},"cs":{"v_front":"Zepředu","v_side":"Z boku","unknown":"Neznámé","volume":"Hlasitost","name":"Zavlažování","idle":"Nečinné","watering":"Zalévá","rain":"Déšť","dry":"Sucho","unavailable":"Nedostupné","zones":"zón","stop":"Zastavit vše","auto":"Auto","blocked":"Zablokováno: déšť","on":"Zapnuto","off":"Vypnuto","flow":"Průtok","soil":"Vlhkost půdy","today":"Dnes","next":"Další spuštění","pressure":"Tlak","pump":"Čerpadlo studny","power":"Výkon"},"da":{"v_front":"Forfra","v_side":"Fra siden","unknown":"Ukendt","volume":"Lydstyrke","name":"Vanding","idle":"Hviler","watering":"Vander","rain":"Regn","dry":"Tør","unavailable":"Utilgængelig","zones":"zoner","stop":"Stop alle","auto":"Auto","blocked":"Blokeret: regn","on":"Tændt","off":"Slukket","flow":"Flow","soil":"Jordfugtighed","today":"I dag","next":"Næste kørsel","pressure":"Tryk","pump":"Brøndpumpe","power":"Effekt"},"de":{"v_front":"Vorne","v_side":"Seite","unknown":"Unbekannt","volume":"Lautstärke","name":"Bewässerung","idle":"Bereit","watering":"Bewässert","rain":"Regen","dry":"Trocken","unavailable":"Nicht verfügbar","zones":"Zonen","stop":"Alle stoppen","auto":"Auto","blocked":"Gesperrt: Regen","on":"Ein","off":"Aus","flow":"Durchfluss","soil":"Bodenfeuchtigkeit","today":"Heute","next":"Nächster Lauf","pressure":"Druck","pump":"Brunnenpumpe","power":"Leistung"},"es":{"v_front":"Frente","v_side":"Lateral","unknown":"Desconocido","volume":"Volumen","name":"Riego","idle":"Inactivo","watering":"Regando","rain":"Lluvia","dry":"Seco","unavailable":"No disponible","zones":"zonas","stop":"Parar todo","auto":"Auto","blocked":"Bloqueado: lluvia","on":"Encendida","off":"Apagada","flow":"Caudal","soil":"Humedad del suelo","today":"Hoy","next":"Próximo riego","pressure":"Presión","pump":"Bomba del pozo","power":"Potencia"},"fr":{"v_front":"Face","v_side":"Côté","unknown":"Inconnu","volume":"Volume","name":"Arrosage","idle":"Arrêt","watering":"Arrosage","rain":"Pluie","dry":"Sec","unavailable":"Indisponible","zones":"zones","stop":"Tout arrêter","auto":"Auto","blocked":"Bloqué : pluie","on":"Marche","off":"Arrêt","flow":"Débit","soil":"Humidité sol","today":"Aujourd'hui","next":"Prochain","pressure":"Pression","pump":"Pompe de puits","power":"Puissance"},"hu":{"v_front":"Elölről","v_side":"Oldalról","unknown":"Ismeretlen","volume":"Hangerő","name":"Öntözés","idle":"Tétlen","watering":"Öntözés folyamatban","rain":"Eső","dry":"Száraz","unavailable":"Nem elérhető","zones":"zóna","stop":"Mind leáll","auto":"Auto","blocked":"Tiltva: eső","on":"Be","off":"Ki","flow":"Átfolyás","soil":"Talajnedvesség","today":"Ma","next":"Következő indítás","pressure":"Nyomás","pump":"Kútszivattyú","power":"Teljesítmény"},"it":{"v_front":"Fronte","v_side":"Lato","unknown":"Sconosciuto","volume":"Volume","name":"Irrigazione","idle":"A riposo","watering":"Irrigazione in corso","rain":"Pioggia","dry":"Secco","unavailable":"Non disponibile","zones":"zone","stop":"Ferma tutto","auto":"Auto","blocked":"Bloccata: pioggia","on":"Acceso","off":"Spento","flow":"Portata","soil":"Umidità del terreno","today":"Oggi","next":"Prossima esecuzione","pressure":"Pressione","pump":"Pompa del pozzo","power":"Potenza"},"nb":{"v_front":"Forfra","v_side":"Fra siden","unknown":"Ukjent","volume":"Volum","name":"Vanning","idle":"Hvile","watering":"Vanner","rain":"Regn","dry":"Tørt","unavailable":"Utilgjengelig","zones":"soner","stop":"Stopp alle","auto":"Auto","blocked":"Blokkert: regn","on":"På","off":"Av","flow":"Gjennomstrømning","soil":"Jordfuktighet","today":"I dag","next":"Neste kjøring","pressure":"Trykk","pump":"Brønnpumpe","power":"Effekt"},"nl":{"v_front":"Voorkant","v_side":"Zijkant","unknown":"Onbekend","volume":"Volume","name":"Beregening","idle":"Inactief","watering":"Sproeien","rain":"Regen","dry":"Droog","unavailable":"Niet beschikbaar","zones":"zones","stop":"Alles stoppen","auto":"Auto","blocked":"Geblokkeerd: regen","on":"Aan","off":"Uit","flow":"Debiet","soil":"Bodemvocht","today":"Vandaag","next":"Volgende beurt","pressure":"Druk","pump":"Putpomp","power":"Vermogen"},"pl":{"v_front":"Przód","v_side":"Bok","unknown":"Nieznany","volume":"Głośność","name":"Nawadnianie","idle":"Bezczynne","watering":"Podlewanie","rain":"Deszcz","dry":"Sucho","unavailable":"Niedostępne","zones":"strefy","stop":"Zatrzymaj wszystko","auto":"Auto","blocked":"Zablokowane: deszcz","on":"Włączone","off":"Wyłączone","flow":"Przepływ","soil":"Wilgotność gleby","today":"Dziś","next":"Następne uruchomienie","pressure":"Ciśnienie","pump":"Pompa studni","power":"Moc"},"pt-BR":{"v_front":"Frente","v_side":"Lateral","unknown":"Desconhecido","volume":"Volume","name":"Rega","idle":"Inativo","watering":"Regando","rain":"Chuva","dry":"Seco","unavailable":"Indisponível","zones":"zonas","stop":"Parar tudo","auto":"Auto","blocked":"Bloqueado: chuva","on":"Ligado","off":"Desligado","flow":"Vazão","soil":"Umidade do solo","today":"Hoje","next":"Próxima execução","pressure":"Pressão","pump":"Bomba de poço","power":"Potência"},"pt-PT":{"v_front":"Frente","v_side":"Lado","unknown":"Desconhecido","volume":"Volume","name":"Rega","idle":"Inativo","watering":"A regar","rain":"Chuva","dry":"Seco","unavailable":"Indisponível","zones":"zonas","stop":"Parar tudo","auto":"Auto","blocked":"Bloqueado: chuva","on":"Ligado","off":"Desligado","flow":"Caudal","soil":"Humidade do solo","today":"Hoje","next":"Próxima execução","pressure":"Pressão","pump":"Bomba de poço","power":"Potência"},"ro":{"v_front":"Față","v_side":"Lateral","unknown":"Necunoscut","volume":"Volum","name":"Irigații","idle":"Inactiv","watering":"Udare","rain":"Ploaie","dry":"Uscat","unavailable":"Indisponibil","zones":"zone","stop":"Oprește tot","auto":"Auto","blocked":"Blocat: ploaie","on":"Pornit","off":"Oprit","flow":"Debit","soil":"Umiditatea solului","today":"Azi","next":"Următoarea rulare","pressure":"Presiune","pump":"Pompă de fântână","power":"Putere"},"ru":{"v_front":"Спереди","v_side":"Сбоку","unknown":"Неизвестно","volume":"Громкость","name":"Автополив","idle":"Ожидание","watering":"Полив","rain":"Дождь","dry":"Сухо","unavailable":"Недоступно","zones":"зон","stop":"Остановить всё","auto":"Авто","blocked":"Заблокировано: дождь","on":"Вкл","off":"Выкл","flow":"Поток","soil":"Влажность почвы","today":"Сегодня","next":"Следующий запуск","pressure":"Давление","pump":"Скважинный насос","power":"Мощность"},"sr":{"v_front":"Спреда","v_side":"Са стране","unknown":"Непознато","volume":"Јачина звука","name":"Наводњавање","idle":"Мировање","watering":"Заливање","rain":"Киша","dry":"Суво","unavailable":"Недоступно","zones":"зоне","stop":"Заустави све","auto":"Аутоматски","blocked":"Блокирано: киша","on":"Укључено","off":"Искључено","flow":"Проток","soil":"Влажност земљишта","today":"Данас","next":"Следеће покретање","pressure":"Притисак","pump":"Бунарска пумпа","power":"Снага"},"sr-Latn":{"v_front":"Spreda","v_side":"Sa strane","unknown":"Nepoznato","volume":"Jačina zvuka","name":"Navodnjavanje","idle":"Mirovanje","watering":"Zalivanje","rain":"Kiša","dry":"Suvo","unavailable":"Nedostupno","zones":"zone","stop":"Zaustavi sve","auto":"Automatski","blocked":"Blokirano: kiša","on":"Uključeno","off":"Isključeno","flow":"Protok","soil":"Vlažnost zemljišta","today":"Danas","next":"Sledeće pokretanje","pressure":"Pritisak","pump":"Bunarska pumpa","power":"Snaga"},"sv":{"v_front":"Framifrån","v_side":"Från sidan","unknown":"Okänd","volume":"Volym","name":"Bevattning","idle":"Inaktiv","watering":"Bevattnar","rain":"Regn","dry":"Torrt","unavailable":"Otillgänglig","zones":"zoner","stop":"Stoppa alla","auto":"Auto","blocked":"Blockerad: regn","on":"På","off":"Av","flow":"Flöde","soil":"Jordfuktighet","today":"Idag","next":"Nästa körning","pressure":"Tryck","pump":"Brunnspump","power":"Effekt"},"tr":{"v_front":"Önden","v_side":"Yandan","unknown":"Bilinmiyor","volume":"Ses düzeyi","name":"Sulama","idle":"Boşta","watering":"Suluyor","rain":"Yağmur","dry":"Kuru","unavailable":"Kullanılamıyor","zones":"bölge","stop":"Tümünü durdur","auto":"Otomatik","blocked":"Engellendi: yağmur","on":"Açık","off":"Kapalı","flow":"Debi","soil":"Toprak nemi","today":"Bugün","next":"Sonraki çalıştırma","pressure":"Basınç","pump":"Kuyu pompası","power":"Güç"},"uk":{"v_front":"Спереду","v_side":"Збоку","unknown":"Невідомо","volume":"Гучність","name":"Зрошення","idle":"Очікування","watering":"Полив","rain":"Дощ","dry":"Сухо","unavailable":"Недоступно","zones":"зони","stop":"Зупинити все","auto":"Авто","blocked":"Заблоковано: дощ","on":"Увімк.","off":"Вимк.","flow":"Витрата","soil":"Вологість ґрунту","today":"Сьогодні","next":"Наступний запуск","pressure":"Тиск","pump":"Насос свердловини","power":"Потужність"}};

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

  class ApplianceIrrigationCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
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
      this._zones = parseZones(this._c.zones);
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 5; }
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
        const state=!s||s.state==='unavailable'?'unavailable':allowed.includes(s.state)?s.state:'unknown';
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
      if (Object.hasOwn(hydro,this._c.model)) return this._hydro();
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
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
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
      const choice={name:'model',selector:{select:{mode:'dropdown',options:[{value:'',label:(T[window.applianceLang(T,this._c,this._hass)]||T.en).name},...Object.entries(hydro).map(([value,name])=>({value,label:'SONOFF '+name}))]}}};
      if(Object.hasOwn(hydro,this._c.model)){
        this._form.data={view:'front',...this._c};
        this._form.schema=[choice,{name:'view',default:'front',selector:{select:{mode:'dropdown',options:['front','side'].map(value=>({value,label:(T[window.applianceLang(T,this._c,this._hass)]||T.en)['v_'+value]}))}}},{name:'name',selector:{text:{}}},{name:'zones',selector:{object:{}}},
          ...(this._c.model.includes('zn')?[]:[ent(this._c.model.includes('zf2')||['sonoff_swv_bsp','sonoff_swv_nh'].includes(this._c.model)?'entity_flow':'entity_volume','sensor')]),bool('animations')];
      } else this._form.schema.unshift(choice);
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => s.name==='entity_volume'?(T[window.applianceLang(T,this._c,this._hass)]||T.en).volume:window.applianceEditorLabel(s.name, this._hass);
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
