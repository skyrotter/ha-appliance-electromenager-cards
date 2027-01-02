/* Carte « Balance connectée » — custom:appliance-scale-card (photo détourée de la Withings WS-30)
 * Intégration Withings : poids, masse grasse, muscles, os, eau, pouls, graisse viscérale, objectif.
 * La balance est posée au sol en perspective 3D. À chaque nouvelle pesée (et à l'ouverture de la carte) :
 * les empreintes de pieds apparaissent, le plateau s'enfonce, les chiffres défilent puis se fixent en
 * clignotant, des ondes d'impédance traversent le plateau et un halo s'allume au sol ; ensuite l'écran
 * alterne poids / masse grasse / IMC. À côté : jauge IMC à aiguille et courbe des 30 derniers jours
 * avec la ligne d'objectif. Clic sur la balance : rejoue la pesée.
 */
(() => {
  const TAG = 'appliance-scale-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"reported":"Reported","name":"Smart scale","weight":"Weight","fat":"Body fat","fat_mass":"Fat mass","muscle":"Muscle","bone":"Bone","water":"Water","visceral":"Visceral fat","pulse":"Pulse","goal":"Goal","battery":"Battery","bmi":"BMI","goal_reached":"Goal reached","last":"Weighed","just_now":"just now","min_ago":"{n} min ago","h_ago":"{n} h ago","d_ago":"{n} d ago","unavailable":"Unavailable","trend":"{n} days","under":"Under","normal":"Normal","over":"Over","obese":"Obese"},"cs":{"reported":"Nahlášeno","name":"Chytrá váha","weight":"Hmotnost","fat":"Tělesný tuk","fat_mass":"Tuková hmota","muscle":"Svaly","bone":"Kosti","water":"Voda","visceral":"Viscerální tuk","pulse":"Tep","goal":"Cíl","battery":"Baterie","bmi":"BMI","goal_reached":"Cíl splněn","last":"Váženo","just_now":"právě teď","min_ago":"před {n} min","h_ago":"před {n} h","d_ago":"před {n} d","unavailable":"Nedostupné","trend":"{n} dní","under":"Podváha","normal":"Norma","over":"Nadváha","obese":"Obezita"},"da":{"reported":"Rapporteret","name":"Smart vægt","weight":"Vægt","fat":"Fedtprocent","fat_mass":"Fedtmasse","muscle":"Muskler","bone":"Knogler","water":"Vand","visceral":"Visceralt fedt","pulse":"Puls","goal":"Mål","battery":"Batteri","bmi":"BMI","goal_reached":"Mål nået","last":"Vejet","just_now":"lige nu","min_ago":"for {n} min siden","h_ago":"for {n} t siden","d_ago":"for {n} d siden","unavailable":"Utilgængelig","trend":"{n} dage","under":"Under","normal":"Normal","over":"Over","obese":"Svær overvægt"},"de":{"reported":"Gemeldet","name":"Smarte Waage","weight":"Gewicht","fat":"Körperfett","fat_mass":"Fettmasse","muscle":"Muskeln","bone":"Knochen","water":"Wasser","visceral":"Viszeralfett","pulse":"Puls","goal":"Ziel","battery":"Akku","bmi":"BMI","goal_reached":"Ziel erreicht","last":"Gewogen","just_now":"gerade eben","min_ago":"vor {n} Min.","h_ago":"vor {n} Std.","d_ago":"vor {n} T.","unavailable":"Nicht verfügbar","trend":"{n} Tage","under":"Unter","normal":"Normal","over":"Über","obese":"Adipös"},"es":{"reported":"Registrado","name":"Báscula inteligente","weight":"Peso","fat":"Grasa corporal","fat_mass":"Masa grasa","muscle":"Músculo","bone":"Hueso","water":"Agua","visceral":"Grasa visceral","pulse":"Pulso","goal":"Objetivo","battery":"Batería","bmi":"IMC","goal_reached":"Objetivo alcanzado","last":"Pesado","just_now":"ahora mismo","min_ago":"hace {n} min","h_ago":"hace {n} h","d_ago":"hace {n} d","unavailable":"No disponible","trend":"{n} días","under":"Bajo peso","normal":"Normal","over":"Sobrepeso","obese":"Obesidad"},"fr":{"reported":"Rapporté","name":"Balance connectée","weight":"Poids","fat":"Masse grasse","fat_mass":"Graisse","muscle":"Muscles","bone":"Os","water":"Eau","visceral":"Graisse viscérale","pulse":"Pouls","goal":"Objectif","battery":"Batterie","bmi":"IMC","goal_reached":"Objectif atteint","last":"Pesée","just_now":"à l'instant","min_ago":"il y a {n} min","h_ago":"il y a {n} h","d_ago":"il y a {n} j","unavailable":"Indisponible","trend":"{n} jours","under":"Maigreur","normal":"Normal","over":"Surpoids","obese":"Obésité"},"hu":{"reported":"Jelentett","name":"Okosmérleg","weight":"Súly","fat":"Testzsír","fat_mass":"Zsírtömeg","muscle":"Izom","bone":"Csont","water":"Víz","visceral":"Zsigeri zsír","pulse":"Pulzus","goal":"Cél","battery":"Akkumulátor","bmi":"BMI","goal_reached":"Cél elérve","last":"Mérve","just_now":"épp most","min_ago":"{n} perce","h_ago":"{n} órája","d_ago":"{n} napja","unavailable":"Nem elérhető","trend":"{n} nap","under":"Alacsony","normal":"Normál","over":"Magas","obese":"Elhízott"},"it":{"reported":"Registrato","name":"Bilancia smart","weight":"Peso","fat":"Massa grassa","fat_mass":"Grasso","muscle":"Muscoli","bone":"Ossa","water":"Acqua","visceral":"Grasso viscerale","pulse":"Battito","goal":"Obiettivo","battery":"Batteria","bmi":"IMC","goal_reached":"Obiettivo raggiunto","last":"Pesata","just_now":"adesso","min_ago":"{n} min fa","h_ago":"{n} h fa","d_ago":"{n} g fa","unavailable":"Non disponibile","trend":"{n} giorni","under":"Sotto","normal":"Normale","over":"Sovrappeso","obese":"Obeso"},"nb":{"reported":"Rapportert","name":"Smartvekt","weight":"Vekt","fat":"Kroppsfett","fat_mass":"Fettmasse","muscle":"Muskler","bone":"Bein","water":"Vann","visceral":"Visceralt fett","pulse":"Puls","goal":"Mål","battery":"Batteri","bmi":"KMI","goal_reached":"Målet er nådd","last":"Veid","just_now":"akkurat nå","min_ago":"for {n} min siden","h_ago":"for {n} t siden","d_ago":"for {n} d siden","unavailable":"Utilgjengelig","trend":"{n} dager","under":"Under","normal":"Normal","over":"Over","obese":"Fedme"},"nl":{"reported":"Gerapporteerd","name":"Slimme weegschaal","weight":"Gewicht","fat":"Vetpercentage","fat_mass":"Vetmassa","muscle":"Spieren","bone":"Botten","water":"Water","visceral":"Visceraal vet","pulse":"Hartslag","goal":"Doel","battery":"Accu","bmi":"BMI","goal_reached":"Doel bereikt","last":"Gewogen","just_now":"zojuist","min_ago":"{n} min geleden","h_ago":"{n} u geleden","d_ago":"{n} d geleden","unavailable":"Niet beschikbaar","trend":"{n} dagen","under":"Onder","normal":"Normaal","over":"Over","obese":"Obesitas"},"pl":{"reported":"Zgłoszone","name":"Inteligentna waga","weight":"Waga","fat":"Tkanka tłuszczowa","fat_mass":"Masa tłuszczu","muscle":"Mięśnie","bone":"Kości","water":"Woda","visceral":"Tłuszcz trzewny","pulse":"Tętno","goal":"Cel","battery":"Bateria","bmi":"BMI","goal_reached":"Cel osiągnięty","last":"Zważono","just_now":"przed chwilą","min_ago":"{n} min temu","h_ago":"{n} godz. temu","d_ago":"{n} d temu","unavailable":"Niedostępny","trend":"{n} dni","under":"Niedowaga","normal":"Norma","over":"Nadwaga","obese":"Otyłość"},"pt-BR":{"reported":"Informado","name":"Balança inteligente","weight":"Peso","fat":"Gordura corporal","fat_mass":"Massa gorda","muscle":"Músculo","bone":"Osso","water":"Água","visceral":"Gordura visceral","pulse":"Pulso","goal":"Meta","battery":"Bateria","bmi":"IMC","goal_reached":"Meta atingida","last":"Pesado","just_now":"agora mesmo","min_ago":"há {n} min","h_ago":"há {n} h","d_ago":"há {n} d","unavailable":"Indisponível","trend":"{n} dias","under":"Abaixo do peso","normal":"Normal","over":"Excesso de peso","obese":"Obesidade"},"pt-PT":{"reported":"Reportado","name":"Balança inteligente","weight":"Peso","fat":"Gordura corporal","fat_mass":"Massa gorda","muscle":"Músculo","bone":"Osso","water":"Água","visceral":"Gordura visceral","pulse":"Pulso","goal":"Objetivo","battery":"Bateria","bmi":"IMC","goal_reached":"Objetivo atingido","last":"Pesado","just_now":"agora mesmo","min_ago":"há {n} min","h_ago":"há {n} h","d_ago":"há {n} d","unavailable":"Indisponível","trend":"{n} dias","under":"Abaixo do peso","normal":"Normal","over":"Excesso de peso","obese":"Obesidade"},"ro":{"reported":"Raportat","name":"Cântar inteligent","weight":"Greutate","fat":"Grăsime","fat_mass":"Masă grasă","muscle":"Mușchi","bone":"Oase","water":"Apă","visceral":"Grăsime viscerală","pulse":"Puls","goal":"Obiectiv","battery":"Baterie","bmi":"IMC","goal_reached":"Obiectiv atins","last":"Cântărit","just_now":"chiar acum","min_ago":"acum {n} min","h_ago":"acum {n} h","d_ago":"acum {n} z","unavailable":"Indisponibil","trend":"{n} zile","under":"Sub","normal":"Normal","over":"Supra","obese":"Obezitate"},"ru":{"reported":"Передано","name":"Умные весы","weight":"Вес","fat":"Жир","fat_mass":"Жировая масса","muscle":"Мышцы","bone":"Кости","water":"Вода","visceral":"Висцеральный жир","pulse":"Пульс","goal":"Цель","battery":"Батарея","bmi":"ИМТ","goal_reached":"Цель достигнута","last":"Взвешивание","just_now":"только что","min_ago":"{n} мин назад","h_ago":"{n} ч назад","d_ago":"{n} д назад","unavailable":"Недоступно","trend":"{n} дней","under":"Дефицит","normal":"Норма","over":"Избыток","obese":"Ожирение"},"sr":{"reported":"Пријављено","name":"Паметна вага","weight":"Тежина","fat":"Телесна маст","fat_mass":"Маса масти","muscle":"Мишићи","bone":"Кости","water":"Вода","visceral":"Висцерална маст","pulse":"Пулс","goal":"Циљ","battery":"Батерија","bmi":"BMI","goal_reached":"Циљ достигнут","last":"Измерено","just_now":"управо сада","min_ago":"пре {n} мин","h_ago":"пре {n} h","d_ago":"пре {n} д","unavailable":"Недоступно","trend":"{n} дана","under":"Испод нормале","normal":"Нормално","over":"Изнад нормале","obese":"Гојазност"},"sr-Latn":{"reported":"Prijavljeno","name":"Pametna vaga","weight":"Težina","fat":"Telesna mast","fat_mass":"Masa masti","muscle":"Mišići","bone":"Kosti","water":"Voda","visceral":"Visceralna mast","pulse":"Puls","goal":"Cilj","battery":"Baterija","bmi":"BMI","goal_reached":"Cilj dostignut","last":"Izmereno","just_now":"upravo sada","min_ago":"pre {n} min","h_ago":"pre {n} h","d_ago":"pre {n} d","unavailable":"Nedostupno","trend":"{n} dana","under":"Ispod normale","normal":"Normalno","over":"Iznad normale","obese":"Gojaznost"},"sv":{"reported":"Rapporterat","name":"Smart våg","weight":"Vikt","fat":"Kroppsfett","fat_mass":"Fettmassa","muscle":"Muskler","bone":"Ben","water":"Vatten","visceral":"Visceralt fett","pulse":"Puls","goal":"Mål","battery":"Batteri","bmi":"BMI","goal_reached":"Målet nått","last":"Vägd","just_now":"nyss","min_ago":"för {n} min sedan","h_ago":"för {n} h sedan","d_ago":"för {n} d sedan","unavailable":"Otillgänglig","trend":"{n} dagar","under":"Under","normal":"Normal","over":"Över","obese":"Fetma"},"tr":{"reported":"Bildirildi","name":"Akıllı tartı","weight":"Kilo","fat":"Vücut yağı","fat_mass":"Yağ kütlesi","muscle":"Kas","bone":"Kemik","water":"Su","visceral":"İç organ yağı","pulse":"Nabız","goal":"Hedef","battery":"Pil","bmi":"VKİ","goal_reached":"Hedefe ulaşıldı","last":"Tartım","just_now":"az önce","min_ago":"{n} dk önce","h_ago":"{n} sa önce","d_ago":"{n} g önce","unavailable":"Kullanılamıyor","trend":"{n} gün","under":"Zayıf","normal":"Normal","over":"Fazla kilolu","obese":"Obez"},"uk":{"reported":"Повідомлено","name":"Розумні ваги","weight":"Вага","fat":"Жир у тілі","fat_mass":"Жирова маса","muscle":"М'язи","bone":"Кістки","water":"Вода","visceral":"Вісцеральний жир","pulse":"Пульс","goal":"Ціль","battery":"Батарея","bmi":"ІМТ","goal_reached":"Ціль досягнуто","last":"Зважування","just_now":"щойно","min_ago":"{n} хв тому","h_ago":"{n} год тому","d_ago":"{n} дн. тому","unavailable":"Недоступно","trend":"{n} дн.","under":"Недостатня","normal":"Норма","over":"Надмірна","obese":"Ожиріння"}};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const IMG = window.__acImg("scale",0);
  const BMI_MIN = 15, BMI_MAX = 40;

  const CSS = `
:host{display:block;height:100%}ha-card{height:100%;box-sizing:border-box;display:block;padding:10px 12px 12px;overflow:hidden;
  --sc-acc:#00c2d1;--sc-ok:var(--appliance-ok-color,#43a047);--needle:-90deg}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.recent .badge{background:color-mix(in srgb,var(--sc-acc) 22%,transparent);color:var(--sc-acc)}
.goal{display:none;margin-top:2px;font-size:11px;font-weight:600;text-align:center;color:var(--sc-ok)}
.goal.on{display:block;animation:scgoal 2.4s ease-in-out infinite}
@keyframes scgoal{50%{opacity:.55}}
.stage{display:flex;align-items:center;justify-content:center;gap:4px;margin-top:2px}
.floor{flex:1 1 56%;min-width:0;height:calc(150px * var(--illus-scale,1));perspective:560px;display:flex;align-items:center;justify-content:center;cursor:pointer;position:relative}
.side{flex:1 1 44%;min-width:0;max-width:calc(150px * var(--illus-scale,1))}
.side svg{display:block;width:100%;overflow:visible}
.plate{position:relative;width:calc(140px * var(--illus-scale,1));aspect-ratio:1;transform:rotateX(54deg) rotateZ(-6deg);transform-style:preserve-3d;transition:transform .5s cubic-bezier(.3,1.5,.5,1)}
.plate img,.plate svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.plate img{filter:drop-shadow(0 14px 10px rgba(0,0,0,.45))}
.weigh .plate{animation:scpress .7s cubic-bezier(.3,1.6,.5,1)}
@keyframes scpress{0%{transform:rotateX(54deg) rotateZ(-6deg) translateZ(0)}35%{transform:rotateX(54deg) rotateZ(-6deg) translateZ(-7px)}100%{transform:rotateX(54deg) rotateZ(-6deg) translateZ(0)}}
.glow{position:absolute;left:12%;right:12%;bottom:6%;height:26%;border-radius:50%;background:radial-gradient(closest-side,color-mix(in srgb,var(--sc-acc) 70%,transparent),transparent);opacity:0;transition:opacity 1s;pointer-events:none}
.recent .glow{opacity:.55}
.weigh .glow{opacity:1}
/* écran LCD redessiné sur la photo */
.lcdbg{fill:#15181b}
.lcd{fill:#eaf6ff;font:700 25px/1 'Segment7','DS-Digital',ui-monospace,'SFMono-Regular',Menlo,monospace;text-anchor:middle;letter-spacing:.5px;filter:drop-shadow(0 0 3px rgba(160,220,255,.9))}
.lcdu{fill:#9fb3c4;font:700 7px/1 ui-monospace,monospace;text-anchor:middle}
.idle .lcd{opacity:.55;filter:none}
.blink .lcd{animation:scblink .35s steps(2) 3}
@keyframes scblink{50%{opacity:0}}
/* empreintes et ondes d'impédance */
.feet{opacity:0;transition:opacity .5s}
.weigh .feet,.recent .feet{opacity:.85}
.feet path{fill:color-mix(in srgb,var(--sc-acc) 55%,#fff);filter:drop-shadow(0 0 6px var(--sc-acc))}
.ring{fill:none;stroke:var(--sc-acc);stroke-width:4;opacity:0;transform-box:fill-box;transform-origin:50% 50%}
.weigh .ring{animation:scring 1.6s ease-out 2}
.ring:nth-of-type(2){animation-delay:.4s!important}.ring:nth-of-type(3){animation-delay:.8s!important}
@keyframes scring{0%{opacity:.9;transform:scale(.15)}100%{opacity:0;transform:scale(1.25)}}
.scan{fill:url(#sc-scan);opacity:0}
.weigh .scan{animation:scscan 1.4s ease-in-out 2}
@keyframes scscan{0%{opacity:0;transform:translateY(240px)}20%{opacity:.8}100%{opacity:0;transform:translateY(0)}}
/* jauge IMC */
.zone{fill:none;stroke-width:9}
.needle{transform-origin:65px 62px;transform:rotate(var(--needle));transition:transform 1.6s cubic-bezier(.3,1.5,.4,1)}
.needle path{fill:var(--primary-text-color)}
.hub{fill:var(--primary-text-color)}
.bmi{fill:var(--primary-text-color);font:700 13px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif);text-anchor:middle}
.bmil{fill:var(--secondary-text-color);font:600 6.5px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif);text-anchor:middle;letter-spacing:.06em}
.nobmi .gauge{opacity:.25}
/* courbe 30 jours */
.grid{stroke:color-mix(in srgb,var(--primary-text-color) 10%,transparent);stroke-width:.6}
.line{fill:none;stroke:var(--sc-acc);stroke-width:1.6;stroke-linejoin:round;stroke-linecap:round;stroke-dasharray:400;stroke-dashoffset:400}
.drawn .line{animation:scdraw 1.8s ease-out forwards}
@keyframes scdraw{to{stroke-dashoffset:0}}
.area{fill:url(#sc-area);opacity:0;transition:opacity 1.2s .6s}
.drawn .area{opacity:1}
.goalline{stroke:var(--sc-ok);stroke-width:.9;stroke-dasharray:3 2}
.last{fill:var(--sc-acc)}
.lastp{fill:none;stroke:var(--sc-acc);stroke-width:1;transform-box:fill-box;transform-origin:50% 50%;animation:scping 2s ease-out infinite}
@keyframes scping{0%{opacity:.9;transform:scale(1)}100%{opacity:0;transform:scale(3)}}
.tl{fill:var(--secondary-text-color);font:600 6.5px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
.td{font:700 7.5px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif);text-anchor:end}
.td.dn{fill:var(--sc-ok)}.td.up{fill:#ff9800}.td.eq{fill:var(--secondary-text-color)}
.notrend .trend{display:none}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(66px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}
.unavailable .plate{filter:grayscale(.6) brightness(.7)}
.noanim *{animation:none!important;transition:none!important}

/* ---- compact : petits emplacements fixes ; l'illustration prend la hauteur restante (même règles que les autres cartes) ---- */
ha-card.compact{display:flex;flex-direction:column;padding:6px}
.compact .head{flex:none;gap:4px}
.compact .title{font-size:12px;line-height:16px}
.compact .badge{font-size:10px;padding:0 6px}
.compact .alert,.compact .info,.compact .goal{flex:none;font-size:10px;margin-top:2px}
.compact .tiles{flex:none;gap:4px;margin-top:4px;grid-template-columns:repeat(auto-fit,minmax(56px,1fr))}
.compact .tile{padding:2px 5px;border-radius:8px}
.compact .tile .l ha-icon{--mdc-icon-size:12px}
.compact .tile .v{font-size:12px;line-height:15px;margin-top:0}
.compact .stage{flex:1 1 0;min-height:60px;margin-top:3px}
.compact .floor{height:100%}
.compact .plate{width:calc(min(110px, 100%) * var(--illus-scale,1))}
.compact .side svg{max-height:100%}
`;

  // pied (empreinte) : semelle + 5 orteils
  const FOOT = (x, y, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -1 : 1} 1)">
    <path d="M0 0 c-9 0 -14 12 -13 26 c1 14 5 30 4 42 c-1 10 2 18 10 18 c8 0 11 -8 10 -18 c-1 -14 4 -28 4 -44 c0 -14 -6 -24 -15 -24z"/>
    <path d="M-10 -8 a4.5 5 0 1 0 0.1 0z M-2 -12 a3.5 4 0 1 0 0.1 0z M5 -11 a3 3.5 0 1 0 0.1 0z M11 -7 a2.6 3 0 1 0 0.1 0z M15 -1 a2.2 2.6 0 1 0 0.1 0z"/></g>`;

  // arcs de la jauge IMC (zones OMS : maigreur, normal, surpoids, obésité)
  const arcAt = (v) => { const a = Math.PI * (1 - (v - BMI_MIN) / (BMI_MAX - BMI_MIN)); return [65 + 46 * Math.cos(a), 62 - 46 * Math.sin(a)]; };
  const zone = (a, b, col) => { const [x1, y1] = arcAt(a), [x2, y2] = arcAt(b); return `<path class="zone" stroke="${col}" d="M${x1.toFixed(1)} ${y1.toFixed(1)} A46 46 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}"/>`; };

  const HTML = (label) => `
<div class="stage">
 <div class="floor" id="scfloor" role="img" aria-label="${esc(label)}">
  <div class="glow"></div>
  <div class="plate">
   <img src="${IMG}" alt="">
   <svg viewBox="0 0 300 300">
    <defs><linearGradient id="sc-scan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#00e5ff" stop-opacity="0"/><stop offset=".5" stop-color="#00e5ff" stop-opacity=".55"/><stop offset="1" stop-color="#00e5ff" stop-opacity="0"/></linearGradient>
     <clipPath id="sc-plate"><rect x="3" y="3" width="294" height="294" rx="26"/></clipPath></defs>
    <g clip-path="url(#sc-plate)"><rect class="scan" x="0" y="0" width="300" height="50"/></g>
    <circle class="ring" cx="150" cy="185" r="110"/><circle class="ring" cx="150" cy="185" r="110"/><circle class="ring" cx="150" cy="185" r="110"/>
    <g class="feet">${FOOT(112, 140, true)}${FOOT(188, 140, false)}</g>
    <rect class="lcdbg" x="121" y="17" width="58" height="39" rx="3"/>
    <text class="lcdu" id="scunit" x="150" y="26">KG</text>
    <text class="lcd" id="sclcd" x="150" y="51">--.-</text>
   </svg>
  </div>
 </div>
 <div class="side">
  <svg viewBox="0 0 130 150">
   <defs><linearGradient id="sc-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#00c2d1" stop-opacity=".35"/><stop offset="1" stop-color="#00c2d1" stop-opacity="0"/></linearGradient></defs>
   <g class="gauge">
    ${zone(BMI_MIN, 18.5, '#42a5f5')}${zone(18.5, 25, '#43a047')}${zone(25, 30, '#ffa31a')}${zone(30, BMI_MAX, '#e53935')}
    <g class="needle"><path d="M63.3 62 L65 20 L66.7 62 Z"/></g><circle class="hub" cx="65" cy="62" r="3.4"/>
    <text class="bmi" id="scbmi" x="65" y="80">--</text>
    <text class="bmil" id="scbmil" x="65" y="89">BMI</text>
   </g>
   <g class="trend">
    <line class="grid" x1="4" y1="104" x2="126" y2="104"/><line class="grid" x1="4" y1="142" x2="126" y2="142"/>
    <path class="area" id="scarea"/><line class="goalline" id="scgoalline" x1="4" x2="126" y1="0" y2="0" style="display:none"/>
    <path class="line" id="scline"/>
    <circle class="lastp" id="sclastp" r="2.2" cx="-10" cy="-10"/><circle class="last" id="sclast" r="2.2" cx="-10" cy="-10"/>
    <text class="tl" id="sctl" x="4" y="100">30 j</text><text class="td eq" id="sctd" x="126" y="100"></text>
   </g>
  </svg>
 </div>
</div>`;

  const TILES = [
    // [tuile, icône, entité, option qui l'affiche / la masque]
    ['weight', 'mdi:scale-bathroom', 'entity_weight', 'show_weight'],
    ['fat', 'mdi:water-percent', 'entity_fat_ratio', 'show_fat'],
    ['fat_mass', 'mdi:human', 'entity_fat_mass', 'show_fat_mass'],
    ['muscle', 'mdi:arm-flex', 'entity_muscle_mass', 'show_muscle'],
    ['bone', 'mdi:bone', 'entity_bone_mass', 'show_bone'],
    ['water', 'mdi:water', 'entity_hydration', 'show_hydration'],
    ['visceral', 'mdi:stomach', 'entity_visceral_fat', 'show_visceral'],
    ['pulse', 'mdi:heart-pulse', 'entity_heart_pulse', 'show_pulse'],
    ['goal', 'mdi:flag-checkered', 'entity_weight_goal', 'show_goal'],
    ['battery', 'mdi:battery', 'entity_battery', 'show_battery'],
  ];

  // Cosmetic model choice is manual: Withings cloud measurements belong to a profile,
  // whereas the physical device's battery is a separate enum entity.
  const NATIVE = Object.freeze(Object.assign(Object.create(null),Object.fromEntries([
    ['body_plus','Body+ (WBS05)','cross',['black','white']],
    ['body_cardio','Body Cardio (WBS04)','cardio',['black','white']],
    ['body_smart','Body Smart (WBS13)','smart',['black','white']],
    ['body_comp','Body Comp (WBS12)','comp',['black','white']],
    ['body_scan','Body Scan (WBS08)','scan',['black','white']],
    ['body_scan_2','BodyScan 2 (WBS15)','scan2',['onyx_black']],
    ['body_fit','BodyFit (WBS16)','fit',['carbon_black']],
  ].flatMap(([key,label,shape,colours])=>colours.map(finish=>[
    'withings_'+key+'_'+finish,{key,label:'Withings '+label+' · '+(finish==='white'?'White':finish==='onyx_black'?'Onyx Black':finish==='carbon_black'?'Carbon Black':'Black'),shape,finish}
  ])))));
  const NTILES = TILES.filter(([k])=>['weight','fat','fat_mass','muscle','bone','water','battery'].includes(k));
  const NATIVE_CSS = `
ha-card.sc-native{container-type:inline-size;--sc-report:#4795ba;padding:12px}
.sc-native .title{font-size:13px;-webkit-line-clamp:3}
.sc-native .badge{white-space:normal;text-align:center;max-width:100%;overflow-wrap:anywhere}
.sc-native .native-stage{display:grid;grid-template-columns:minmax(0,53%) minmax(0,1fr);gap:8px;align-items:center;margin-top:10px}
.sc-native .native-front{width:100%;height:auto;max-height:calc(210px * var(--illus-scale,1));display:block;overflow:visible}
.sc-native .native-data{display:flex;flex-direction:column;gap:7px;min-width:0}
.sc-native .native-reading{border-radius:12px;padding:9px 8px;min-width:0;background:var(--ac-tile-bg,rgba(127,127,127,.09));cursor:pointer}
.sc-native .native-reading[aria-disabled=true]{cursor:default}
.sc-native .native-label{font-size:11px;color:var(--secondary-text-color);overflow-wrap:anywhere}
.sc-native .native-value{font-size:24px;line-height:1.25;font-weight:650;color:var(--primary-text-color);font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.sc-native .native-value small{font-size:12px;font-weight:500;color:var(--secondary-text-color);margin-left:4px}
.sc-native .native-reading[data-k=battery] .native-value{font-size:17px}
.sc-native .native-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(86px,1fr));gap:6px;margin-top:8px}
.sc-native .native-tiles .native-value{font-size:16px}
.sc-native .native-tiles .native-reading{padding:6px 7px;border-radius:9px}
.sc-native .report-halo{fill:none;stroke:var(--sc-report);stroke-width:2;opacity:0;pointer-events:none}
.sc-native.report-changed .report-halo{animation:scNativeReport .9s ease-out 1}
@keyframes scNativeReport{0%{opacity:.75;stroke-width:2.6}100%{opacity:0;stroke-width:.5}}
.sc-native [hidden]{display:none!important}
@container(max-width:170px){.sc-native .native-stage{grid-template-columns:1fr;gap:6px;margin-top:6px}.sc-native .native-front{max-height:calc(145px * var(--illus-scale,1))}.sc-native .native-data{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px}.sc-native .native-reading{padding:5px 4px}.sc-native .native-value{font-size:16px}.sc-native .native-value small{font-size:10px;margin-left:2px}.sc-native .native-reading[data-k=battery] .native-value{font-size:14px}.sc-native .native-tiles{grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;margin-top:4px}.sc-native .native-tiles .native-reading{padding:5px 4px}.sc-native .native-tiles .native-value{font-size:13px}}
@media(prefers-reduced-motion:reduce){.sc-native *{animation:none!important;transition:none!important}}
`;
  // Top/front face (the operating surface of a floor scale), with dormant displays.
  // Model-specific electrodes, glass, center disc and handle are static hardware details.
  const nativeArt = (key,m) => {
    const white=m.finish==='white',scan=m.shape==='scan'||m.shape==='scan2',fit=m.shape==='fit',cardio=m.shape==='cardio',
      double=m.shape==='comp'||fit,disc=['cross','smart','comp','fit'].includes(m.shape),
      bodyTop=white?'#f6f7f6':scan?'#303b53':fit?'#353643':'#617b96',
      bodyBase=white?'#cfd5d7':scan?'#121a28':fit?'#101018':'#182330',
      line=white?'#b5bec1':fit?'#14131b':'#192739',stroke=white?'#aeb8c0':'#1b2735',bezel=white?'#a5b0b6':'#62768a',
      stripe=white?'#d9dfe0':scan?'#536786':cardio?'#354254':line,
      y=scan?29:fit?25:14,h=m.shape==='scan2'?198:scan?180:fit?172:180;
    const handle=scan? `<rect x="23" y="${y+3}" width="174" height="13" rx="6" fill="url(#scn-handle)" stroke="${stroke}" stroke-width=".6"/>
        <path d="M40 ${y+12}H94 M126 ${y+12}H180" stroke="${white?'#b1bcc5':'#5d6977'}" stroke-width="1.1" stroke-linecap="round"/>
        ${m.shape==='scan2'?'<rect x="86" y="'+(y+5)+'" width="48" height="8" rx="3" fill="#11141b" stroke="#363945" stroke-width=".5"/>':''}` :
      fit?`<rect x="20" y="16" width="180" height="12" rx="5.5" fill="url(#scn-handle)" stroke="#171720" stroke-width=".7"/><rect x="85" y="20" width="15" height="5" rx="2.5" fill="url(#scn-metal)"/><rect x="120" y="20" width="15" height="5" rx="2.5" fill="url(#scn-metal)"/>`:'';
    const sensorBands=scan?Array.from({length:m.shape==='scan2'?8:9},(_,i)=>`<rect x="20" y="${y+47+i*(m.shape==='scan2'?17:12.4)}" width="88.8" height="8" fill="${stripe}" opacity="${white?.95:.78}"/><rect x="111.2" y="${y+47+i*(m.shape==='scan2'?17:12.4)}" width="88.8" height="8" fill="${stripe}" opacity="${white?.95:.78}"/>`).join(''):
      cardio?Array.from({length:10},(_,i)=>`<rect x="20" y="${y+42+i*12.6}" width="180" height="5.4" fill="${stripe}" opacity=".75"/>`).join('')+`<rect x="108" y="${y+44}" width="4" height="120" rx="2" fill="url(#scn-metal)" stroke="${bezel}" stroke-width=".6"/>`:
      disc?`<rect x="109.2" y="${y}" width="1.6" height="${h}" fill="${line}"/>
        ${double?`<rect x="20" y="${y+h/2-11}" width="180" height="6" fill="${line}"/><rect x="20" y="${y+h/2+5}" width="180" height="6" fill="${line}"/>`:`<rect x="20" y="${y+h/2-5.5}" width="180" height="11" fill="${line}"/>`}
        <circle cx="110" cy="${y+h/2}" r="12.3" fill="url(#scn-metal)" stroke="${white?'#a7b0b4':'#161d23'}" stroke-width=".6"/>
        <path d="M110 ${y+h/2}l-6 -10a12 12 0 0 1 15 3Z" fill="#fff" opacity=".14"/>`:'';
    const display=scan&&m.shape==='scan2'?'':scan?`<rect x="100" y="${y+24}" width="20" height="19" rx="3" fill="#171d25" stroke="${bezel}" stroke-width=".65"/>`:
      `<rect x="${m.shape==='cross'||cardio?90:93}" y="${y+(12)}" width="${m.shape==='cross'||cardio?40:34}" height="${m.shape==='cross'||cardio?24:26}" rx="2" fill="#171b21" stroke="${white?'#9da6ae':'#3c4652'}" stroke-width=".5"/>`;
    return `<svg data-model="${esc(key)}" data-finish="${esc(m.finish)}" data-view="front" class="native-front" viewBox="0 0 220 ${m.shape==='scan2'?242:220}" role="img" aria-label="${esc(m.label)}">
      <defs><linearGradient id="scn-glass" x1="0" y1="0" x2=".23" y2="1"><stop stop-color="${bodyTop}"/><stop offset=".53" stop-color="${white?'#eff1f0':bodyBase}"/><stop offset="1" stop-color="${bodyBase}"/></linearGradient>
      <linearGradient id="scn-metal" x1="0" y1=".1" x2="1" y2=".9"><stop stop-color="${white?'#bcc4c8':'#394750'}"/><stop offset=".29" stop-color="${white?'#fdfefe':'#83939c'}"/><stop offset=".47" stop-color="${white?'#9ba7ad':'#29343f'}"/><stop offset=".71" stop-color="${white?'#e3e8ea':'#6b7984'}"/><stop offset="1" stop-color="${white?'#b3bec3':'#202832'}"/></linearGradient>
      <linearGradient id="scn-handle" x2="0" y2="1"><stop stop-color="${white?'#f9faf9':'#29323a'}"/><stop offset=".44" stop-color="${white?'#dce1e1':'#12171e'}"/><stop offset="1" stop-color="${white?'#aeb9bd':'#252e37'}"/></linearGradient>
      <radialGradient id="scn-shadow"><stop stop-color="#263341" stop-opacity=".32"/><stop offset="1" stop-color="#263341" stop-opacity="0"/></radialGradient>
      <clipPath id="scn-outline"><rect x="20" y="${y}" width="180" height="${h}" rx="${scan?6:5}"/></clipPath></defs>
      <ellipse cx="110" cy="${y+h+5}" rx="91" ry="6" fill="url(#scn-shadow)"/>
      <rect x="20" y="${y+2}" width="180" height="${h}" rx="6" fill="${stroke}" opacity=".9"/>
      <rect x="20" y="${y}" width="180" height="${h}" rx="5" fill="url(#scn-glass)" stroke="${stroke}" stroke-width=".8"/>
      <g clip-path="url(#scn-outline)">${sensorBands}
        <path d="M21 ${y+6}Q21 ${y+1} 27 ${y+1}H194" stroke="#fff" opacity=".44" stroke-width=".8" fill="none"/>
        <path d="M28 ${y+3}L95 ${y+3} 21 ${y+88}V${y+23}Z" fill="#fff" opacity=".036"/>
      </g>
      ${display}${handle}
      ${scan&&m.shape!=='scan2'? '<text x="110" y="'+(y+22)+'" font-size="4.6" fill="'+(white?'#667882':'#bac7d3')+'" text-anchor="middle">BODY SCAN</text>':''}
      <text x="110" y="${y+h-7}" font-size="5.6" font-weight="600" fill="${white?'#89999f':'#b4c0ca'}" text-anchor="middle" letter-spacing=".7">WITHINGS</text>
      <rect class="report-halo" x="15" y="${y-5}" width="190" height="${h+10}" rx="10" aria-hidden="true"/>
    </svg>`;
  };

  class ApplianceScaleCard extends HTMLElement {
    // option `device` (see core/device.js)
    static deviceRules(c) {
      if(NATIVE[c?.model])return {};
      return {
        _: 'battery', entity_weight: 'sensor@weight:weight|weight_kg!goal|real|mass;sensor@weight!goal|real|mass|fat|muscle|bone|bodymass+one', entity_fat_ratio: 'sensor:fat_ratio',
        entity_fat_mass: 'sensor:fat_mass', entity_muscle_mass: 'sensor:muscle_mass', entity_bone_mass: 'sensor:bone_mass', entity_hydration: 'sensor:hydration',
        entity_visceral_fat: 'sensor:visceral_fat_index', entity_heart_pulse: 'sensor:heart_pulse|heart_rate', entity_weight_goal: 'sensor:weight_goal', entity_bmi: 'sensor:body_mass_index',
      };
    }
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {});
      const f = (re) => ids.find((i) => i.startsWith('sensor.') && re.test(i)) || '';
      const o = {
        entity_weight: f(/withings.*_weight$|^sensor\.weight$|withings.*weight(?!_goal)/i) || f(/(poids|weight)(?!.*goal)/i),
        entity_fat_ratio: f(/fat_ratio|body_fat|fat_percent/i),
        entity_fat_mass: f(/fat_mass/i),
        entity_muscle_mass: f(/muscle_mass/i),
        entity_bone_mass: f(/bone_mass/i),
        entity_hydration: f(/hydration/i),
        entity_heart_pulse: f(/heart_pulse|withings.*heart_rate/i),
        entity_weight_goal: f(/weight_goal/i),
        entity_battery: f(/battery/i),
      };
      return Object.fromEntries(Object.entries(o).filter(([, v]) => v));
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._stopDisplay();
      this._histRequest = null;
      this._c = { show_status: true, show_bmi: true, show_trend: true, show_composition: true, recent_minutes: 5, trend_days: 30, ...c };
      if(NATIVE[this._c.model])this._c={...this._c,extra_controls:[],extra_tiles:[],tap_action:undefined,hold_action:undefined,double_tap_action:undefined};
      this._nativeLast=null;
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    // retrait de la page : on arrête les minuteries et on remet l'état de pesée à zéro (sinon _weighing reste vrai et l'écran se fige)
    disconnectedCallback() {
      this._motion?.removeEventListener('change', this._motionChanged);
      this._histRequest = null;
      this._histAt = 0;
      this._stopDisplay();
      this._nativeLast=null;
    }
    _stopDisplay() {
      cancelAnimationFrame(this._raf); clearInterval(this._cyc); clearTimeout(this._wt);
      this._raf = 0; this._cyc = 0; this._wt = 0; this._weighing = false; this._cycOn = false;
      if (this._card) this._card.classList.remove('weigh', 'blink');
    }
    connectedCallback() {
      this._motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
      this._motionChanged = () => {
        this._stopDisplay();
        this._seen = undefined; this._nativeLast=null;
        if (this._hass && this._c) this._render();
      };
      this._motion?.addEventListener('change', this._motionChanged);
      if (!this._built || !this._hass) return;
      this._render();
      // retour sur la page : réaffiche le poids (fixe ou alterné), une pesée interrompue n'ayant pas fini son animation
      if (!NATIVE[this._c.model] && !this._weighing && Number.isFinite(this._num(this._c.entity_weight))) this._startCycle();
    }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 12, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass.states[id]; }
    _reading(raw) {
      const text = String(raw ?? '').trim().replace(',', '.');
      if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(text)) return NaN;
      const value = Number(text);
      return Number.isFinite(value) ? value : NaN;
    }
    _num(id) { return this._reading(this._st(id)?.state); }
    _unit(id, d) { const s = this._st(id); return (s && s.attributes && s.attributes.unit_of_measurement) || d; }
    _fmt(v, d = 1) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: d }); }
    _more(id) { if (window.applianceMore) window.applianceMore(this, id); }
    _anim() { return this._c.animations === true || (this._c.animations !== false && !this._motion?.matches); }

    _nativeReading(tile) {
      const [key,,ent]=tile,c=this._c,id=c[ent];
      if (typeof id!=='string'||!id.startsWith('sensor.')) return null;
      const s=this._st(id), a=s?.attributes||{}, raw=String(s?.state??'').trim(), unit=a.unit_of_measurement||'';
      if (!raw || a.assumed_state===true || /^(unknown|unavailable)$/i.test(raw)) return null;
      if (key==='battery' && a.device_class==='enum' && ['low','medium','high'].includes(raw)) {
        let label='';
        try { label=this._hass.formatEntityState?.(s)||''; } catch (_) { /* older HA */ }
        return {value:label||raw.charAt(0).toUpperCase()+raw.slice(1),unit:'',signature:raw};
      }
      const n=this._reading(raw);
      if (typeof unit!=='string'||!Number.isFinite(n)||n<0) return null;
      if (['fat','battery'].includes(key)) {
        if (unit!=='%'||n>100) return null;
      } else if (!['kg','lb','g','oz','st'].includes(unit.toLowerCase())) return null;
      return {value:this._fmt(n,key==='battery'?0:1),unit,signature:JSON.stringify([n,unit])};
    }
    _buildNative(m) {
      const c=this._c,root=this.shadowRoot||this.attachShadow({mode:'open'});
      const nativeTile=([k,ic,e])=>`<div class="native-reading" role="button" tabindex="0" data-k="${esc(k)}" data-e="${esc(e)}"><div class="native-label" id="scn-${esc(k)}-label"></div><div class="native-value" id="scn-${esc(k)}-value"></div></div>`;
      const main=NTILES.filter(([k])=>k==='weight'||k==='battery'),composition=NTILES.filter(([k])=>!['weight','battery'].includes(k));
      root.innerHTML=`<style>${CSS}${NATIVE_CSS}</style><ha-card class="sc-native">
        <div class="head"><div id="sctitle" class="title"></div><div id="scbadge" class="badge"></div></div>
        <div class="native-stage">${nativeArt(c.model,m)}<div class="native-data">${main.map(nativeTile).join('')}</div></div>
        <div class="native-tiles">${composition.map(nativeTile).join('')}</div>
      </ha-card>`;
      root.querySelectorAll('.native-reading').forEach(el=>{
        const more=()=>{const id=this._c[el.dataset.e];if(typeof id==='string'&&id.startsWith('sensor.'))this._more(id);};
        el.addEventListener('click',more);
        el.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();more();}});
      });
      this._root=root;this._card=root.querySelector('ha-card');this._built=true;this._nativeLast=null;
    }
    _renderNative(m) {
      const c=this._c;
      if(!this._built)this._buildNative(m);
      const r=this._root, card=this._card;
      let reported=false, changed=false, next={};
      for (const tile of NTILES) {
        const [k,,ent,opt]=tile,el=r.querySelector(`.native-reading[data-k="${k}"]`), isComposition=!['weight','battery'].includes(k);
        const defined=typeof c[ent]==='string'&&c[ent].startsWith('sensor.');
        const visible=c[opt]!==false&&(!isComposition||c.show_composition!==false)&&(k==='weight'||defined);
        const value=visible?this._nativeReading(tile):null;
        const signature=value?.signature??null;
        next[k]=signature;
        if (signature!==null&&k!=='battery') reported=true;
        if(k!=='battery'&&signature!==null&&this._nativeLast?.[k]!=null&&signature!==this._nativeLast[k])changed=true;
        el.hidden=!visible;el.tabIndex=visible&&defined?0:-1;el.setAttribute('aria-disabled',defined?'false':'true');
        r.getElementById(`scn-${k}-label`).textContent=this._l(k);
        const data=r.getElementById(`scn-${k}-value`);
        const small=document.createElement('small');small.textContent=value?.unit||'';
        data.replaceChildren(value?.value??'--',small);
      }
      this._nativeLast=next;
      card.className=`sc-native${c.animations===false||c.show_status===false?' noanim':''}${c.compact===true?' compact':''}`;
      if(changed&&this.isConnected&&c.animations!==false&&c.show_status!==false&&!this._motion?.matches){ void card.offsetWidth;card.classList.add('report-changed');}
      r.getElementById('sctitle').textContent=c.name||m.label;
      const badge=r.getElementById('scbadge');badge.textContent=reported?this._t('reported'):this._t('unavailable');badge.hidden=c.show_status===false;
      r.querySelector('.native-tiles').hidden=!Array.from(r.querySelectorAll('.native-tiles .native-reading')).some(el=>!el.hidden);
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="sctitle"></div><div class="badge" id="scbadge"></div></div>
        ${HTML(this._c.name || this._t('name'))}
        <div class="goal" id="scgoal"></div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${esc(k)}"><div class="l"><ha-icon icon="${esc(ic)}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}
          <div class="tile hide" data-k="bmi"><div class="l"><ha-icon icon="mdi:human-male-height"></ha-icon><span class="lbl"></span></div><div class="v"></div></div></div>
      </ha-card>`;
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
      // clic sur la balance : action configurée, sinon on rejoue la pesée
      const floor = root.getElementById('scfloor');
      floor.tabIndex = 0;
      floor.setAttribute('role', 'button');
      floor.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); floor.click(); }
      });
      window.applianceBindIllus(this, floor, () => this._weigh(true));
      root.querySelector('.side').addEventListener('click', () => this._more(this._c.entity_weight));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const t = TILES.find((x) => x[0] === el.dataset.k); this._more(t ? this._c[t[2]] : this._c.entity_bmi || this._c.entity_weight);
      }));
      this._seen = undefined; this._shown = NaN; this._histAt = 0; this._hist = null; this._drawnKey = '';
    }

    _weightKg() {
      const v = this._num(this._c.entity_weight);
      return /lb/i.test(this._unit(this._c.entity_weight, 'kg')) ? v * 0.45359237 : v;
    }
    _bmi() {
      const c = this._c, b = this._num(c.entity_bmi);
      if (!isNaN(b)) return b;
      const h = Number(c.height) / 100, w = this._weightKg();
      return h > 0.5 && !isNaN(w) ? w / (h * h) : NaN;
    }
    _cat(b) { return isNaN(b) ? '' : b < 18.5 ? 'under' : b < 25 ? 'normal' : b < 30 ? 'over' : 'obese'; }

    // séquence de pesée : chiffres qui défilent jusqu'au poids, puis clignotement et alternance des mesures
    _weigh(force) {
      if (!this.isConnected) return;
      const r = this._root, card = this._card, w = this._num(this._c.entity_weight), lcd = r.getElementById('sclcd');
      cancelAnimationFrame(this._raf); clearInterval(this._cyc); clearTimeout(this._wt); this._cyc = 0; this._weighing = false;
      if (isNaN(w)) { lcd.textContent = '--.-'; return; }
      if (!this._anim()) { this._shown = w; this._startCycle(); return; }
      this._weighing = true;
      card.classList.remove('weigh', 'blink'); void card.offsetWidth; card.classList.add('weigh');
      r.getElementById('scunit').textContent = this._unit(this._c.entity_weight, 'kg').toUpperCase();
      const t0 = performance.now(), D = 1700, from = force || isNaN(this._shown) ? 0 : this._shown;
      const step = (now) => {
        const k = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - k, 3);
        // petite oscillation avant stabilisation, comme une vraie balance
        const wob = k < 1 ? Math.sin(k * 26) * (1 - k) * 0.9 : 0;
        lcd.textContent = this._fmtLcd(from + (w - from) * e + wob);
        if (k < 1) this._raf = requestAnimationFrame(step);
        else {
          this._shown = w; card.classList.add('blink');
          this._wt = setTimeout(() => { card.classList.remove('weigh', 'blink'); this._weighing = false; this._startCycle(); }, 1600);
        }
      };
      this._raf = requestAnimationFrame(step);
    }
    _fmtLcd(v) { return isNaN(v) ? '--.-' : v.toFixed(1); }
    // écran : alterne poids → masse grasse → IMC tant que la pesée est récente, sinon poids fixe
    _startCycle() {
      const r = this._root, c = this._c, lcd = r.getElementById('sclcd'), unit = r.getElementById('scunit');
      clearInterval(this._cyc); this._cyc = 0;
      if (!Number.isFinite(this._num(c.entity_weight))) return;
      const items = [[this._num(c.entity_weight), this._unit(c.entity_weight, 'kg').toUpperCase()]];
      const fat = this._num(c.entity_fat_ratio), bmi = this._bmi();
      if (!isNaN(fat)) items.push([fat, '% FAT']);
      if (!isNaN(bmi)) items.push([bmi, 'BMI']);
      let i = 0;
      const show = () => { const [v, u] = items[i % items.length]; lcd.textContent = this._fmtLcd(v); unit.textContent = u; i++; };
      show();
      this._cycOn = this._card.classList.contains('recent') && items.length > 1 && this._anim();
      if (this._cycOn) this._cyc = setInterval(show, 2600);
    }

    _ago(ms) {
      const m = Math.round(ms / 60000);
      if (m < 1) return this._t('just_now');
      if (m < 60) return this._t('min_ago').replace('{n}', m);
      const h = Math.round(m / 60); if (h < 36) return this._t('h_ago').replace('{n}', h);
      return this._t('d_ago').replace('{n}', Math.round(h / 24));
    }

    _fetchHist() {
      const c = this._c, h = this._hass, id = c.entity_weight;
      if (!this.isConnected || !id || c.show_trend === false || this._histRequest || Date.now() - this._histAt < 30 * 60000 || !h || typeof h.callWS !== 'function') return;
      const request = this._histRequest = {};
      this._histAt = Date.now();
      const end = Date.now(), start = end - Number(c.trend_days || 30) * 86400e3;
      h.callWS({ type: 'history/history_during_period', start_time: new Date(start).toISOString(), end_time: new Date(end).toISOString(),
        entity_ids: [id], minimal_response: true, no_attributes: true, significant_changes_only: false })
        .then((res) => {
          if (this._histRequest !== request) return;
          // une valeur par jour (moyenne) : la courbe suit la tendance, pas chaque mise à jour du capteur
          const days = new Map();
          ((res && res[id]) || []).forEach((p) => {
            const t = (p.lu ?? p.lc) * 1000, v = this._reading(p.s); if (!isFinite(t) || !isFinite(v)) return;
            const k = Math.floor(t / 86400e3), d = days.get(k) || { t: 0, v: 0, n: 0 }; d.t += t; d.v += v; d.n++; days.set(k, d);
          });
          this._hist = [...days.values()].map((d) => ({ t: d.t / d.n, v: d.v / d.n })).sort((a, b) => a.t - b.t);
        })
        .catch(() => { if (this._histRequest === request) this._hist = null; })
        .finally(() => {
          if (this._histRequest !== request) return;
          this._histRequest = null;
          this._drawnKey = '';
          if (this.isConnected && this._hass) this._render();
        });
    }

    _drawTrend() {
      const r = this._root, c = this._c, card = this._card, w = this._num(c.entity_weight), goal = this._num(c.entity_weight_goal);
      const pts = (this._hist || []).slice();
      if (!isNaN(w)) pts.push({ t: Date.now(), v: w });
      const show = c.show_trend !== false && pts.length >= 2;
      card.classList.toggle('notrend', !show);
      if (!show) return;
      const key = pts.map((p) => p.v).join(',') + goal;
      if (key === this._drawnKey) return;
      this._drawnKey = key;
      const t0 = pts[0].t, t1 = pts[pts.length - 1].t || t0 + 1;
      const vals = pts.map((p) => p.v).concat(isNaN(goal) ? [] : [goal]);
      let lo = Math.min(...vals), hi = Math.max(...vals); if (hi - lo < 1) { lo -= 0.5; hi += 0.5; }
      const X = (t) => 4 + ((t - t0) / Math.max(1, t1 - t0)) * 122, Y = (v) => 140 - ((v - lo) / (hi - lo)) * 34;
      const d = pts.map((p, i) => `${i ? 'L' : 'M'}${X(p.t).toFixed(1)} ${Y(p.v).toFixed(1)}`).join(' ');
      r.getElementById('scline').setAttribute('d', d);
      r.getElementById('scarea').setAttribute('d', `${d} L126 142 L4 142 Z`);
      const lx = X(pts[pts.length - 1].t), ly = Y(pts[pts.length - 1].v);
      ['sclast', 'sclastp'].forEach((id) => { const e = r.getElementById(id); e.setAttribute('cx', lx.toFixed(1)); e.setAttribute('cy', ly.toFixed(1)); });
      const gl = r.getElementById('scgoalline');
      if (!isNaN(goal)) { gl.style.display = ''; gl.setAttribute('y1', Y(goal).toFixed(1)); gl.setAttribute('y2', Y(goal).toFixed(1)); } else gl.style.display = 'none';
      const delta = pts[pts.length - 1].v - pts[0].v, td = r.getElementById('sctd');
      td.textContent = `${delta > 0 ? '+' : delta < 0 ? '−' : '±'}${this._fmt(Math.abs(delta), 1)} ${this._unit(c.entity_weight, 'kg')}`;
      td.setAttribute('class', `td ${Math.abs(delta) < 0.05 ? 'eq' : delta < 0 ? 'dn' : 'up'}`);
      r.getElementById('sctl').textContent = this._t('trend').replace('{n}', Number(c.trend_days || 30));
      // retrace la courbe
      card.classList.remove('drawn'); void card.offsetWidth; card.classList.add('drawn');
    }

    _render() {
      const native=NATIVE[this._c.model];
      if(native)return this._renderNative(native);
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card, s = this._st(c.entity_weight);
      const w = this._num(c.entity_weight), unit = this._unit(c.entity_weight, 'kg');
      const raw = s ? String(s.state) : '';
      const unav = !Number.isFinite(w);
      const since = s ? Date.now() - Date.parse(s.last_changed || s.last_updated) : NaN;
      const recent = !unav && isFinite(since) && since < Number(c.recent_minutes) * 60000;
      const bmi = c.show_bmi === false ? NaN : this._bmi();
      card.classList.toggle('unavailable', unav); card.classList.toggle('recent', recent); card.classList.toggle('idle', !recent && !unav);
      card.classList.toggle('nobmi', isNaN(bmi)); card.classList.toggle('noanim', !this._anim()); card.classList.toggle('compact', c.compact === true);
      r.getElementById('sctitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('scbadge');
      badge.textContent = unav ? this._t('unavailable') : isFinite(since) ? `${this._t('last')} ${this._ago(since)}` : '';
      badge.style.display = c.show_status === false ? 'none' : '';

      // nouvelle mesure (ou premier affichage) : animation de pesée
      const sig = s ? `${raw}|${s.last_changed}` : '';
      if (unav) {
        this._stopDisplay();
        this._seen = undefined;
        this._shown = NaN;
        r.getElementById('sclcd').textContent = '--.-';
        r.getElementById('scunit').textContent = '';
      } else if (this.isConnected && sig !== this._seen) {
        const first = this._seen === undefined;
        this._seen = sig;
        this._weigh(first);
      }
      // fin de la période « récente » (ou retour) : on relance l'affichage fixe / alterné
      else if (this.isConnected && !this._weighing && !unav && !!this._cycOn !== recent) this._startCycle();

      // jauge IMC
      const cl = Math.max(BMI_MIN, Math.min(BMI_MAX, isNaN(bmi) ? BMI_MIN : bmi));
      card.style.setProperty('--needle', `${(-90 + ((cl - BMI_MIN) / (BMI_MAX - BMI_MIN)) * 180).toFixed(1)}deg`);
      r.getElementById('scbmi').textContent = isNaN(bmi) ? '--' : this._fmt(bmi, 1);
      r.getElementById('scbmil').textContent = isNaN(bmi) ? 'BMI' : `BMI · ${this._t(this._cat(bmi)).toUpperCase()}`;

      // objectif atteint (±0,5)
      const goal = this._num(c.entity_weight_goal), ge = r.getElementById('scgoal');
      const reached = !isNaN(goal) && !isNaN(w) && Math.abs(w - goal) <= 0.5;
      ge.textContent = reached ? `🎯 ${this._t('goal_reached')}` : ''; ge.classList.toggle('on', reached);

      this._fetchHist(); this._drawTrend();

      const V = {
        weight: [this._fmt(w), unit], fat: [this._fmt(this._num(c.entity_fat_ratio)), '%'],
        fat_mass: [this._fmt(this._num(c.entity_fat_mass)), this._unit(c.entity_fat_mass, 'kg')],
        muscle: [this._fmt(this._num(c.entity_muscle_mass)), this._unit(c.entity_muscle_mass, 'kg')],
        bone: [this._fmt(this._num(c.entity_bone_mass)), this._unit(c.entity_bone_mass, 'kg')],
        water: [this._fmt(this._num(c.entity_hydration)), this._unit(c.entity_hydration, 'kg')],
        visceral: [this._fmt(this._num(c.entity_visceral_fat), 0), this._unit(c.entity_visceral_fat, '')],
        pulse: [this._fmt(this._num(c.entity_heart_pulse), 0), this._unit(c.entity_heart_pulse, 'bpm')],
        goal: [this._fmt(goal), unit],
        // niveau de batterie de la balance (sensor en %, ou 0-100 sans unité)
        battery: [this._fmt(this._num(c.entity_battery), 0), this._unit(c.entity_battery, '%')],
      };
      const comp = new Set(['fat', 'fat_mass', 'muscle', 'bone', 'water', 'visceral', 'pulse']);
      TILES.forEach(([k, , ent, opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`), [val, u] = V[k];
        el.classList.toggle('hide', !c[ent] || c[opt] === false || (comp.has(k) && c.show_composition === false));
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = u ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
      const bt = r.querySelector('.tile[data-k="bmi"]');
      bt.classList.toggle('hide', isNaN(bmi) || c.show_bmi === false);
      bt.querySelector('.lbl').textContent = this._l('bmi');
      bt.querySelector('.v').replaceChildren(this._fmt(bmi, 1));
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceScaleCard);

  /* ---- éditeur visuel ---- */
  class ApplianceScaleCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          const previous=this._c?.model;this._c=e.detail.value;
          if(previous!==this._c.model)this._draw();
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const ent = (name) => ({ name, selector: { entity: { domain: 'sensor' } } });
      const num = (name, min, max, step, def, unit) => ({ name, default: def, selector: { number: { min, max, step, mode: 'box', ...(unit ? { unit_of_measurement: unit } : {}) } } });
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      this._form.hass = this._hass;
      this._form.data = this._c;
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      const native=NATIVE[this._c?.model],l=window.applianceLang(T,this._c,this._hass);
      const modelSelect={name:'model',selector:{select:{mode:'dropdown',options:[{value:'',label:T[l]?.name??T.en.name},...Object.entries(NATIVE).map(([value,m])=>({value,label:m.label}))]}}};
      this._form.schema = native?[
        modelSelect,{name:'name',selector:{text:{}}},{name:'labels',selector:{object:{}}},
        {name:'illustration_size',selector:{number:{min:30,max:300,step:5,mode:'slider',unit_of_measurement:'%'}}},
        {name:'transparent',selector:{boolean:{}}},
        ...NTILES.map(t=>ent(t[2])),
        window.applianceLanguageField(T),
        {type:'grid',name:'',schema:[bool('show_status'),bool('compact',false),bool('animations'),...NTILES.map(t=>bool(t[3]))]},
      ]:[
        modelSelect,
        { name: 'device' , selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ent('entity_weight'), ent('entity_fat_ratio'), ent('entity_fat_mass'), ent('entity_muscle_mass'), ent('entity_bone_mass'), ent('entity_hydration'),
        ent('entity_visceral_fat'), ent('entity_heart_pulse'), ent('entity_weight_goal'), ent('entity_battery'), ent('entity_bmi'),
        { type: 'grid', name: '', schema: [num('height', 50, 250, 1, undefined, 'cm'), num('recent_minutes', 1, 120, 1, 5, 'min'), num('trend_days', 7, 365, 1, 30)] },
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('compact', false), bool('show_bmi'), bool('show_trend'), bool('animations')] },
        // une case par tuile
        { type: 'grid', name: '', schema: TILES.map((t) => bool(t[3])) },
      ];
      this._form.computeLabel = (s) => window.applianceEditorLabel(s.name, this._hass);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceScaleCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Balance Withings en photo 3D : pesée animée (empreintes, chiffres qui défilent, ondes), jauge IMC, courbe 30 jours et objectif (Withings).', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards',
  });
})();
