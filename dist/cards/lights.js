(()=>{
 const {collect, register} = window.applianceModelFamilies();
 let hiddenCards=[];
/* Cartes « Lumières » — treize luminaires animés qui partagent ce fichier
 * custom:appliance-light-bulb-card, -color-bulb-, -filament-bulb-, -pendant-light-, -pendant-cluster-,
 * -desk-lamp-, -floor-lamp-, -chandelier-, -garden-spotlight-, -pool-spot-, -christmas-tree-, -ceiling-spot-, -ceiling-globe-card.
 * Spots encastrés (#213) : 1 à 4 spots (option spot_count) pilotés par la même entité, allumage en cascade.
 * La couleur de la lumière (--lc) vient de l'ampoule dans Home Assistant (rgb_color, sinon température
 * de blanc en kelvins) ou de l'option `color` ; l'intensité de la lueur (--b) suit la luminosité.
 * Entité light (Allumer / Éteindre, et Couleur pour l'ampoule couleur), switch ou input_boolean.
 */
(() => {
  if ((window.__acHasReal||customElements.get.bind(customElements))('appliance-light-bulb-card')) return;

  const T = {"en":{"white_warm":"Warm white","white_neutral":"Neutral white","white_cold":"Cold white","light_bulb":"Bulb","color_bulb":"Colour bulb","filament_bulb":"Filament bulb","pendant_light":"Pendant light","pendant_cluster":"Pendant cluster","desk_lamp":"Desk lamp","floor_lamp":"Floor lamp","chandelier":"Chandelier","garden_spotlight":"Garden spotlight","pool_spot":"Pool spots","christmas_tree":"Christmas tree","on":"On","off":"Off","unavailable":"Unavailable","turn_on":"On","turn_off":"Off","color":"Colour","brightness":"Brightness","power":"Power","energy":"Energy","ceiling_spot":"Recessed spotlights","ceiling_globe":"Ceiling globe light","slider_bottom":"Below the bulb","slider_left":"Left","slider_right":"Right"},"cs":{"white_warm":"Teplá bílá","white_neutral":"Neutrální bílá","white_cold":"Studená bílá","light_bulb":"Žárovka","color_bulb":"Barevná žárovka","filament_bulb":"Filamentová žárovka","pendant_light":"Závěsné svítidlo","pendant_cluster":"Závěsný lustr (shluk)","desk_lamp":"Stolní lampa","floor_lamp":"Stojací lampa","chandelier":"Lustr","garden_spotlight":"Zahradní reflektor","pool_spot":"Bazénová světla","christmas_tree":"Vánoční stromek","on":"Zapnuto","off":"Vypnuto","unavailable":"Nedostupné","turn_on":"Zap","turn_off":"Vyp","color":"Barva","brightness":"Jas","power":"Výkon","energy":"Energie","ceiling_spot":"Zápustné bodovky","ceiling_globe":"Stropní svítidlo koule","slider_bottom":"Pod žárovkou","slider_left":"Vlevo","slider_right":"Vpravo"},"da":{"white_warm":"Varm hvid","white_neutral":"Neutral hvid","white_cold":"Kold hvid","light_bulb":"Pære","color_bulb":"Farvepære","filament_bulb":"Filamentpære","pendant_light":"Pendel","pendant_cluster":"Pendelklynge","desk_lamp":"Skrivebordslampe","floor_lamp":"Gulvlampe","chandelier":"Lysekrone","garden_spotlight":"Havespot","pool_spot":"Poolspots","christmas_tree":"Juletræ","on":"Tændt","off":"Slukket","unavailable":"Utilgængelig","turn_on":"Tænd","turn_off":"Sluk","color":"Farve","brightness":"Lysstyrke","power":"Effekt","energy":"Energi","ceiling_spot":"Indbygningsspots","ceiling_globe":"Loftlampe kugle","slider_bottom":"Under pæren","slider_left":"Til venstre","slider_right":"Til højre"},"de":{"white_warm":"Warmweiß","white_neutral":"Neutralweiß","white_cold":"Kaltweiß","light_bulb":"Glühbirne","color_bulb":"Farbige Glühbirne","filament_bulb":"Filament-Glühbirne","pendant_light":"Pendelleuchte","pendant_cluster":"Pendelleuchten-Gruppe","desk_lamp":"Schreibtischlampe","floor_lamp":"Stehlampe","chandelier":"Kronleuchter","garden_spotlight":"Gartenstrahler","pool_spot":"Poolscheinwerfer","christmas_tree":"Weihnachtsbaum","on":"An","off":"Aus","unavailable":"Nicht verfügbar","turn_on":"Ein","turn_off":"Aus","color":"Farbe","brightness":"Helligkeit","power":"Leistung","energy":"Energie","ceiling_spot":"Einbaustrahler","ceiling_globe":"Deckenleuchte Kugel","slider_bottom":"Unter der Glühbirne","slider_left":"Links","slider_right":"Rechts"},"es":{"ceiling_globe":"Plafón globo","white_warm":"Blanco cálido","white_neutral":"Blanco neutro","white_cold":"Blanco frío","light_bulb":"Bombilla","color_bulb":"Bombilla de color","filament_bulb":"Bombilla de filamento","pendant_light":"Lámpara colgante","pendant_cluster":"Conjunto de colgantes","desk_lamp":"Lámpara de escritorio","floor_lamp":"Lámpara de pie","chandelier":"Lámpara de araña","garden_spotlight":"Foco de jardín","pool_spot":"Focos de piscina","christmas_tree":"Árbol de Navidad","on":"Encendida","off":"Apagada","unavailable":"No disponible","turn_on":"Encender","turn_off":"Apagar","color":"Color","brightness":"Brillo","power":"Potencia","energy":"Energía","ceiling_spot":"Focos empotrados","slider_bottom":"Debajo de la bombilla","slider_left":"Izquierda","slider_right":"Derecha"},"fr":{"white_warm":"Blanc chaud","white_neutral":"Blanc neutre","white_cold":"Blanc froid","light_bulb":"Ampoule","color_bulb":"Ampoule couleur","filament_bulb":"Ampoule à filament","pendant_light":"Suspension","pendant_cluster":"Suspensions en grappe","desk_lamp":"Lampe de bureau","floor_lamp":"Lampadaire","chandelier":"Lustre","garden_spotlight":"Spot de jardin","pool_spot":"Spots de piscine","christmas_tree":"Sapin de Noël","on":"Allumée","off":"Éteinte","unavailable":"Indisponible","turn_on":"Allumer","turn_off":"Éteindre","color":"Couleur","brightness":"Luminosité","power":"Puissance","energy":"Énergie","ceiling_spot":"Spots encastrés","ceiling_globe":"Plafonnier globe","slider_bottom":"Sous l'ampoule","slider_left":"Gauche","slider_right":"Droite"},"hu":{"white_warm":"Melegfehér","white_neutral":"Semleges fehér","white_cold":"Hidegfehér","light_bulb":"Izzó","color_bulb":"Színes izzó","filament_bulb":"Filament izzó","pendant_light":"Függesztett lámpa","pendant_cluster":"Függesztett csoport","desk_lamp":"Asztali lámpa","floor_lamp":"Állólámpa","chandelier":"Csillár","garden_spotlight":"Kerti spotlámpa","pool_spot":"Medencevilágítás","christmas_tree":"Karácsonyfa","on":"Be","off":"Ki","unavailable":"Nem elérhető","turn_on":"Be","turn_off":"Ki","color":"Szín","brightness":"Fényerő","power":"Teljesítmény","energy":"Energia","ceiling_spot":"Süllyesztett spotok","ceiling_globe":"Mennyezeti gömblámpa","slider_bottom":"Az izzó alatt","slider_left":"Balra","slider_right":"Jobbra"},"it":{"white_warm":"Bianco caldo","white_neutral":"Bianco neutro","white_cold":"Bianco freddo","light_bulb":"Lampadina","color_bulb":"Lampadina a colori","filament_bulb":"Lampadina a filamento","pendant_light":"Lampada a sospensione","pendant_cluster":"Sospensioni a grappolo","desk_lamp":"Lampada da scrivania","floor_lamp":"Lampada da terra","chandelier":"Lampadario","garden_spotlight":"Faretto da giardino","pool_spot":"Faretti piscina","christmas_tree":"Albero di Natale","on":"Accesa","off":"Spenta","unavailable":"Non disponibile","turn_on":"Accendi","turn_off":"Spegni","color":"Colore","brightness":"Luminosità","power":"Potenza","energy":"Energia","ceiling_spot":"Faretti a incasso","ceiling_globe":"Plafoniera globo","slider_bottom":"Sotto la lampadina","slider_left":"Sinistra","slider_right":"Destra"},"nb":{"white_warm":"Varmhvit","white_neutral":"Nøytralhvit","white_cold":"Kaldhvit","light_bulb":"Lyspære","color_bulb":"Fargepære","filament_bulb":"Glødetrådpære","pendant_light":"Taklampe","pendant_cluster":"Taklampeklynge","desk_lamp":"Skrivebordslampe","floor_lamp":"Gulvlampe","chandelier":"Lysekrone","garden_spotlight":"Hagespot","pool_spot":"Bassenglys","christmas_tree":"Juletre","on":"På","off":"Av","unavailable":"Utilgjengelig","turn_on":"På","turn_off":"Av","color":"Farge","brightness":"Lysstyrke","power":"Effekt","energy":"Energi","ceiling_spot":"Innfelte spotter","ceiling_globe":"Taklampe kule","slider_bottom":"Under pæren","slider_left":"Til venstre","slider_right":"Til høyre"},"nl":{"white_warm":"Warmwit","white_neutral":"Neutraalwit","white_cold":"Koudwit","light_bulb":"Lamp","color_bulb":"Kleurenlamp","filament_bulb":"Filamentlamp","pendant_light":"Hanglamp","pendant_cluster":"Hanglampen-cluster","desk_lamp":"Bureaulamp","floor_lamp":"Staande lamp","chandelier":"Kroonluchter","garden_spotlight":"Tuinspot","pool_spot":"Zwembadspots","christmas_tree":"Kerstboom","on":"Aan","off":"Uit","unavailable":"Niet beschikbaar","turn_on":"Aan","turn_off":"Uit","color":"Kleur","brightness":"Helderheid","power":"Vermogen","energy":"Energie","ceiling_spot":"Inbouwspots","ceiling_globe":"Plafondlamp bol","slider_bottom":"Onder de lamp","slider_left":"Links","slider_right":"Rechts"},"pl":{"white_warm":"Biały ciepły","white_neutral":"Biały neutralny","white_cold":"Biały zimny","light_bulb":"Żarówka","color_bulb":"Żarówka kolorowa","filament_bulb":"Żarówka żarnikowa","pendant_light":"Lampa wisząca","pendant_cluster":"Zespół lamp wiszących","desk_lamp":"Lampka biurkowa","floor_lamp":"Lampa podłogowa","chandelier":"Żyrandol","garden_spotlight":"Reflektor ogrodowy","pool_spot":"Oświetlenie basenu","christmas_tree":"Choinka","on":"Wł.","off":"Wył.","unavailable":"Niedostępny","turn_on":"Wł.","turn_off":"Wył.","color":"Kolor","brightness":"Jasność","power":"Moc","energy":"Energia","ceiling_spot":"Oprawy wpuszczane","ceiling_globe":"Plafon kula","slider_bottom":"Pod żarówką","slider_left":"Po lewej","slider_right":"Po prawej"},"pt-BR":{"ceiling_globe":"Plafon globo","white_warm":"Branco quente","white_neutral":"Branco neutro","white_cold":"Branco frio","light_bulb":"Lâmpada","color_bulb":"Lâmpada de cor","filament_bulb":"Lâmpada de filamento","pendant_light":"Luminária pendente","pendant_cluster":"Conjunto de luminárias pendentes","desk_lamp":"Luminária de mesa","floor_lamp":"Luminária de piso","chandelier":"Lustre","garden_spotlight":"Spot de jardim","pool_spot":"Spots de piscina","christmas_tree":"Árvore de Natal","on":"Ligado","off":"Desligado","unavailable":"Indisponível","turn_on":"Ligado","turn_off":"Desligado","color":"Cor","brightness":"Brilho","power":"Potência","energy":"Energia","ceiling_spot":"Spots embutidos","slider_bottom":"Por baixo da lâmpada","slider_left":"Esquerda","slider_right":"Direita"},"pt-PT":{"ceiling_globe":"Candeeiro de teto globo","white_warm":"Branco quente","white_neutral":"Branco neutro","white_cold":"Branco frio","light_bulb":"Lâmpada","color_bulb":"Lâmpada de cor","filament_bulb":"Lâmpada de filamento","pendant_light":"Candeeiro suspenso","pendant_cluster":"Conjunto de candeeiros suspensos","desk_lamp":"Candeeiro de secretária","floor_lamp":"Candeeiro de pé","chandelier":"Lustre","garden_spotlight":"Foco de jardim","pool_spot":"Focos de piscina","christmas_tree":"Árvore de Natal","on":"Ligado","off":"Desligado","unavailable":"Indisponível","turn_on":"Ligado","turn_off":"Desligado","color":"Cor","brightness":"Brilho","power":"Potência","energy":"Energia","ceiling_spot":"Focos embutidos","slider_bottom":"Por baixo da lâmpada","slider_left":"Esquerda","slider_right":"Direita"},"ro":{"white_warm":"Alb cald","white_neutral":"Alb neutru","white_cold":"Alb rece","light_bulb":"Bec","color_bulb":"Bec color","filament_bulb":"Bec cu filament","pendant_light":"Pendul","pendant_cluster":"Grup de pendule","desk_lamp":"Lampă de birou","floor_lamp":"Lampadar","chandelier":"Candelabru","garden_spotlight":"Spot de grădină","pool_spot":"Spoturi piscină","christmas_tree":"Brad de Crăciun","on":"Aprins","off":"Stins","unavailable":"Indisponibil","turn_on":"Aprinde","turn_off":"Stinge","color":"Culoare","brightness":"Luminozitate","power":"Putere","energy":"Energie","ceiling_spot":"Spoturi încastrate","ceiling_globe":"Plafonieră glob","slider_bottom":"Sub bec","slider_left":"Stânga","slider_right":"Dreapta"},"ru":{"white_warm":"Тёплый белый","white_neutral":"Нейтральный белый","white_cold":"Холодный белый","light_bulb":"Лампа","color_bulb":"Цветная лампа","filament_bulb":"Филаментная лампа","pendant_light":"Подвесной светильник","pendant_cluster":"Группа подвесов","desk_lamp":"Настольная лампа","floor_lamp":"Торшер","chandelier":"Люстра","garden_spotlight":"Садовый прожектор","pool_spot":"Подсветка бассейна","christmas_tree":"Ёлка","on":"Вкл.","off":"Выкл.","unavailable":"Недоступно","turn_on":"Вкл.","turn_off":"Выкл.","color":"Цвет","brightness":"Яркость","power":"Мощность","energy":"Энергия","ceiling_spot":"Встраиваемые светильники","ceiling_globe":"Потолочный светильник-шар","slider_bottom":"Под лампой","slider_left":"Слева","slider_right":"Справа"},"sr":{"white_warm":"Топла бела","white_neutral":"Неутрална бела","white_cold":"Хладна бела","light_bulb":"Сијалица","color_bulb":"Сијалица у боји","filament_bulb":"Филамент сијалица","pendant_light":"Висећа лампа","pendant_cluster":"Група висећих лампи","desk_lamp":"Стона лампа","floor_lamp":"Подна лампа","chandelier":"Лустер","garden_spotlight":"Баштенски рефлектор","pool_spot":"Рефлектори за базен","christmas_tree":"Новогодишња јелка","on":"Укључено","off":"Искључено","unavailable":"Недоступно","turn_on":"Укључи","turn_off":"Искључи","color":"Боја","brightness":"Осветљеност","power":"Снага","energy":"Енергија","ceiling_spot":"Уградни рефлектори","ceiling_globe":"Плафонска кугла","slider_bottom":"Испод сијалице","slider_left":"Лево","slider_right":"Десно"},"sr-Latn":{"white_warm":"Topla bela","white_neutral":"Neutralna bela","white_cold":"Hladna bela","light_bulb":"Sijalica","color_bulb":"Sijalica u boji","filament_bulb":"Filament sijalica","pendant_light":"Viseća lampa","pendant_cluster":"Grupa visećih lampi","desk_lamp":"Stona lampa","floor_lamp":"Podna lampa","chandelier":"Luster","garden_spotlight":"Baštenski reflektor","pool_spot":"Reflektori za bazen","christmas_tree":"Novogodišnja jelka","on":"Uključeno","off":"Isključeno","unavailable":"Nedostupno","turn_on":"Uključi","turn_off":"Isključi","color":"Boja","brightness":"Osvetljenost","power":"Snaga","energy":"Energija","ceiling_spot":"Ugradni reflektori","ceiling_globe":"Plafonska kugla","slider_bottom":"Ispod sijalice","slider_left":"Levo","slider_right":"Desno"},"sv":{"white_warm":"Varmvit","white_neutral":"Neutralvit","white_cold":"Kallvit","light_bulb":"Glödlampa","color_bulb":"Färgglödlampa","filament_bulb":"Glödtrådslampa","pendant_light":"Pendel","pendant_cluster":"Pendelgrupp","desk_lamp":"Skrivbordslampa","floor_lamp":"Golvlampa","chandelier":"Ljuskrona","garden_spotlight":"Trädgårdsspotlight","pool_spot":"Poolspotlights","christmas_tree":"Julgran","on":"På","off":"Av","unavailable":"Otillgänglig","turn_on":"På","turn_off":"Av","color":"Färg","brightness":"Ljusstyrka","power":"Effekt","energy":"Energi","ceiling_spot":"Infällda spotlights","ceiling_globe":"Takglob","slider_bottom":"Under glödlampan","slider_left":"Vänster","slider_right":"Höger"},"tr":{"white_warm":"Sıcak beyaz","white_neutral":"Nötr beyaz","white_cold":"Soğuk beyaz","light_bulb":"Ampul","color_bulb":"Renkli ampul","filament_bulb":"Filament ampul","pendant_light":"Sarkıt lamba","pendant_cluster":"Çoklu sarkıt","desk_lamp":"Masa lambası","floor_lamp":"Lambader","chandelier":"Avize","garden_spotlight":"Bahçe projektörü","pool_spot":"Havuz spotları","christmas_tree":"Yılbaşı ağacı","on":"Açık","off":"Kapalı","unavailable":"Kullanılamıyor","turn_on":"Aç","turn_off":"Kapat","color":"Renk","brightness":"Parlaklık","power":"Güç","energy":"Enerji","ceiling_spot":"Gömme spotlar","ceiling_globe":"Glop tavan lambası","slider_bottom":"Ampulün altında","slider_left":"Solda","slider_right":"Sağda"},"uk":{"ceiling_globe":"Стельовий світильник-куля","white_warm":"Теплий білий","white_neutral":"Нейтральний білий","white_cold":"Холодний білий","light_bulb":"Лампочка","color_bulb":"Кольорова лампочка","filament_bulb":"Філаментна лампочка","pendant_light":"Підвісний світильник","pendant_cluster":"Група підвісних світильників","desk_lamp":"Настільна лампа","floor_lamp":"Торшер","chandelier":"Люстра","garden_spotlight":"Садовий прожектор","pool_spot":"Підсвітка басейну","christmas_tree":"Ялинка","on":"Увімк.","off":"Вимк.","unavailable":"Недоступно","turn_on":"Увімк.","turn_off":"Вимк.","color":"Колір","brightness":"Яскравість","power":"Потужність","energy":"Енергія","ceiling_spot":"Вбудовані світильники","slider_bottom":"Під лампочкою","slider_left":"Ліворуч","slider_right":"Праворуч"}};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); // texte → HTML sûr

  const CSS = `
:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--lc:#ffb347;--b:1;--lt-ok:#f5c45e}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.on .badge{background:color-mix(in srgb,var(--lc) 26%,transparent);color:color-mix(in srgb,var(--lc) 75%,var(--primary-text-color))}
.stage.ph{background:none;border-radius:0}
/* image perso (option image) : la photo remplace le dessin ; éclairée selon la luminosité (--pb = --b x image_max, lueur --gb = --b x glow_max), avec une lueur de la couleur de l'ampoule */
.uph{position:relative;display:flex;align-items:center;justify-content:center;padding:6px 0}
.uph .glow{position:absolute;inset:8%;border-radius:50%;background:radial-gradient(circle,var(--lc,#ffd98a) 0%,transparent 68%);opacity:calc(var(--gb,0) * .75);filter:blur(16px);transition:opacity .4s}
.uph img{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;-webkit-user-drag:none;pointer-events:none;position:relative;display:block;max-width:100%;max-height:220px;zoom:var(--illus-scale,1);object-fit:contain;filter:brightness(calc(.4 + var(--pb,0) * .6)) saturate(calc(.55 + var(--pb,0) * .45)) drop-shadow(0 0 calc(var(--gb,0) * 12px) color-mix(in srgb,var(--lc,#ffd98a) calc(var(--gb,0) * 100%),transparent));transition:filter .4s}
.uph.pair img.on{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);opacity:var(--b,0);filter:drop-shadow(0 0 calc(var(--gb,0) * 12px) color-mix(in srgb,var(--lc,#ffd98a) 70%,transparent));transition:opacity .4s}
.uph.pair img.off{filter:none}
.compact .uph{height:100%}
/* ampoules Hue (option model) : le diffuseur (masque) se teinte de la couleur de l'ampoule et s'éclaire selon la luminosité ;
   la lueur part du seul diffuseur (masque flouté, derrière la photo) : ni halo autour du corps ni du culot, ni lueur découpée à plat */
.uph.hue .glow{display:none}
.uph.hue img{filter:none}
.hw .hb{position:absolute;inset:0;filter:blur(9px);opacity:calc(var(--b,0) * .62);transition:opacity .4s;pointer-events:none}
.hw .hb i{position:absolute;inset:0;-webkit-mask:var(--m) center/100% 100% no-repeat;mask:var(--m) center/100% 100% no-repeat;background:var(--lc,#ffd98a)}
.hw{position:relative;display:inline-block;line-height:0;isolation:isolate}
.hw .hl,.hw .hg{position:absolute;inset:0;pointer-events:none;-webkit-mask:var(--m) center/100% 100% no-repeat;mask:var(--m) center/100% 100% no-repeat;opacity:var(--b,0);transition:opacity .4s}
.hw .hl{background:var(--lc,#ffd98a);mix-blend-mode:multiply}
.hw .hg{background:radial-gradient(ellipse at 50% 38%,rgba(255,255,255,.85),rgba(255,255,255,0) 72%);mix-blend-mode:screen}
/* globe à filament : verre seulement teinté, filament incandescent (net) et son halo de la couleur de l'ampoule */
.hw.fil .hl{opacity:calc(var(--b,0) * .5)}.hw.fil .hg{opacity:calc(var(--b,0) * .35)}
.hw .hf,.hw .hh{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen;transition:opacity .4s}
.hw .hf{-webkit-mask:var(--f) center/100% 100% no-repeat;mask:var(--f) center/100% 100% no-repeat;background:#fffdf0;opacity:var(--b,0)}
.hw .hh{-webkit-mask:var(--h) center/100% 100% no-repeat;mask:var(--h) center/100% 100% no-repeat;background:var(--lc,#ffd98a);opacity:calc(var(--b,0) * .85)}
.stage.ceil{background:var(--ac-illus-bg,radial-gradient(ellipse at 50% 45%,#4a5058,#2c3137 80%))}
.stage{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;position:relative;margin:4px auto 0;max-width:calc(240px * var(--illus-scale,1));border-radius:14px;background:var(--ac-illus-bg,radial-gradient(ellipse at 50% 55%,#1d232b,#12161b 75%));overflow:hidden;cursor:pointer}
svg{display:block;width:100%;height:auto;overflow:visible}
.ctl{display:flex;justify-content:center;gap:6px;margin-top:8px}
.ctl.hide,.ctl button.hide{display:none}
/* palette de couleurs (option color_palette) : teintes RGB et blancs chaud / neutre / froid, un clic = allume avec cette couleur */
.pal{display:none;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:8px}.pal.on{display:flex}
.pal button{width:24px;height:24px;padding:0;border-radius:50%;border:2px solid color-mix(in srgb,var(--primary-text-color) 22%,transparent);cursor:pointer;background:var(--sw);transition:transform .15s}
.pal button:hover{transform:scale(1.15)}.pal button.sel{border-color:var(--primary-text-color)}
.pal .sep{width:1px;background:color-mix(in srgb,var(--primary-text-color) 22%,transparent);margin:2px 0}
.ctl button{flex:1 1 0;max-width:110px;display:flex;align-items:center;justify-content:center;gap:4px;border:0;border-radius:10px;padding:6px 4px;cursor:pointer;
  background:var(--secondary-background-color);color:var(--primary-text-color);font:500 12px/16px var(--paper-font-body1_-_font-family,Roboto,sans-serif);transition:background .3s,color .3s}
.ctl button.sel{background:var(--lt-ok);color:#2a2112}
.ctl button ha-icon{--mdc-icon-size:16px}
.ctl button.ico ha-icon{--mdc-icon-size:22px}
.ctl button:hover{filter:brightness(1.12)}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(76px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}
/* curseur de luminosité (brightness_slider) : posé dans la scène, sous l'ampoule, sans tuile en plus (gagne en hauteur) */
.sb{position:absolute;left:8%;right:8%;bottom:6px;display:none;align-items:center;gap:6px;padding:2px 9px;border-radius:12px;background:rgba(255,255,255,.14);backdrop-filter:blur(3px);cursor:default}
.stage.hasbs .sb{display:flex}
.sb .bs{flex:1 1 auto;min-width:0;margin:0;height:20px;accent-color:var(--lt-ok);cursor:pointer}
.sb .sv{flex:none;min-width:32px;text-align:right;font:600 11px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif);color:#fff}
.sb.dim{opacity:.6}.sb.dim .bs{accent-color:#9aa0a6}
.compact .sb{bottom:3px;padding:0 6px}
/* slider_position left / right : curseur vertical sur le côté de la scène, on glisse vers le haut ou vers le bas */
.stage.sbl .sb,.stage.sbr .sb{top:12%;bottom:12%;left:auto;right:auto;width:30px;flex-direction:column;padding:8px 0 6px;gap:4px;border-radius:15px}
.stage.sbl .sb{left:6px}.stage.sbr .sb{right:6px}
.stage.sbl .sb .bs,.stage.sbr .sb .bs{writing-mode:vertical-lr;direction:rtl;-webkit-appearance:slider-vertical;appearance:slider-vertical;width:20px;height:auto;flex:1 1 auto;min-height:0}
.stage.sbl .sb .sv,.stage.sbr .sb .sv{order:-1;min-width:0;text-align:center;font-size:10px}
.compact .stage.sbl .sb,.compact .stage.sbr .sb{top:6%;bottom:6%;padding:5px 0 3px}

/* ---- compact : petits emplacements fixes (ex. 120 × 130 px) ; l'illustration prend la hauteur restante ---- */
ha-card.compact{display:flex;flex-direction:column;padding:6px}
.compact .head{flex:none;gap:4px}
.compact .title{font-size:12px;line-height:16px}
.compact .badge{font-size:10px;padding:0 6px}
.compact .stage{flex:1 1 auto;min-height:0;width:100%;max-width:none;margin-top:3px;border-radius:10px;display:flex;align-items:center;justify-content:center}
/* illustration_size s'applique aussi en compact : la scène garde sa place, le dessin est réduit et centré */
.compact svg{width:calc(100% * min(1, var(--illus-scale,1)));height:calc(100% * min(1, var(--illus-scale,1)))}
.compact .ctl{flex:none;gap:4px;margin-top:4px}
.compact .ctl button{padding:3px;border-radius:8px;font-size:11px;line-height:14px}
.compact .ctl button ha-icon{--mdc-icon-size:14px}
.compact .ctl button.ico ha-icon{--mdc-icon-size:18px}
.compact .tiles{flex:none;gap:4px;margin-top:4px}
.compact .tile{padding:2px 5px;border-radius:8px}
.compact .tile .v{font-size:12px;line-height:15px;margin-top:0}

/* ---- commun : tout ce qui éclaire ne se voit qu'allumé, à proportion de la luminosité ---- */
.lit{opacity:0;transition:opacity .8s}
.on .lit{opacity:calc(var(--b) * var(--k,1))}
.lcf{fill:var(--lc)}.lcs{stroke:var(--lc)}
.halo{transform-box:fill-box;transform-origin:center}
.on .halo{animation:ltbreath 4s ease-in-out infinite}
@keyframes ltbreath{50%{transform:scale(1.06);opacity:calc(var(--b) * var(--k,1) * .8)}}
.wire{fill:none;stroke:#8a8f96;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round;transition:stroke .6s}
.on .wire{stroke:#fff6dc;filter:drop-shadow(0 0 2px var(--lc))}
.cycle .tint{animation:lthue 9s linear infinite}
@keyframes lthue{to{filter:hue-rotate(360deg)}}
@keyframes ltflicker{0%,100%{opacity:calc(var(--b) * var(--k,1))}40%{opacity:calc(var(--b) * var(--k,1) * .82)}55%{opacity:calc(var(--b) * var(--k,1) * .95)}70%{opacity:calc(var(--b) * var(--k,1) * .78)}}
.on .flick{animation:ltflicker 2.3s ease-in-out infinite}
.flick:nth-of-type(2n){animation-delay:-.8s!important}.flick:nth-of-type(3n){animation-delay:-1.5s!important}
@keyframes ltsway{0%,100%{transform:rotate(-1.2deg)}50%{transform:rotate(1.2deg)}}
.sway{transform-box:view-box}
.on .sway{animation:ltsway 6s ease-in-out infinite}
.sway.s2{animation-delay:-2s!important}.sway.s3{animation-delay:-4s!important}
@keyframes ltbeam{0%,100%{opacity:calc(var(--b) * var(--k,1))}50%{opacity:calc(var(--b) * var(--k,1) * .7)}}
.on .beam{animation:ltbeam 3.5s ease-in-out infinite}
.wave{animation:ltwave 5s linear infinite}@keyframes ltwave{to{transform:translateX(-40px)}}
.caus{opacity:.16;mix-blend-mode:screen}.on .caus{opacity:.34}.caus .c1{animation:ltcaus 7s linear infinite}.caus .c2{animation:ltcaus 9s linear infinite reverse}
@keyframes ltcaus{to{transform:translateX(56px)}}
.noanim .wave,.noanim .caus path{animation:none}
.bub{fill:#fff;opacity:0}.on .bub{animation:ltbub 4s ease-in infinite}
@keyframes ltbub{0%{opacity:0;transform:translateY(0)}15%{opacity:.75}100%{opacity:0;transform:translateY(-110px)}}
.mote{fill:#fff;opacity:0}
.on .mote{animation:ltmote 5s linear infinite}
.mote:nth-of-type(2){animation-delay:-1.2s!important}.mote:nth-of-type(3){animation-delay:-2.6s!important}.mote:nth-of-type(4){animation-delay:-3.8s!important}
@keyframes ltmote{0%{opacity:0;transform:translateY(0)}20%{opacity:calc(var(--b) * .7)}100%{opacity:0;transform:translateY(-70px)}}
.spark{opacity:0}
.on .spark{animation:ltspark 2.6s ease-in-out infinite}
.spark:nth-of-type(2){animation-delay:-.5s!important}.spark:nth-of-type(3){animation-delay:-1.1s!important}.spark:nth-of-type(4){animation-delay:-1.7s!important}.spark:nth-of-type(5){animation-delay:-2.2s!important}
@keyframes ltspark{0%,70%,100%{opacity:0}80%{opacity:var(--b)}}
/* sapin : guirlande qui clignote en séquence, étoile qui rayonne */
.xb{opacity:.35;transition:opacity .4s}
.on .xb{animation:lttwinkle 2.4s steps(1) infinite}
@keyframes lttwinkle{0%{opacity:var(--b)}50%{opacity:.4}}
.on .star{filter:drop-shadow(0 0 6px #ffd54f)}
.star .rays{opacity:0;transform-box:fill-box;transform-origin:center}
.on .star .rays{opacity:var(--b);animation:ltspin 10s linear infinite}
@keyframes ltspin{to{transform:rotate(360deg)}}
.spot .lit{transition-delay:var(--d,0s)}
.noanim *{animation:none!important}
.noanim .lit{transition:none}
`;

  // ---- dessins (viewBox 0 0 200 180), gradients préfixés par la sorte pour rester uniques ----
  const halo = (cx, cy, r, k = 0.55) => `<circle class="lit halo lcf" cx="${cx}" cy="${cy}" r="${r}" style="--k:${k}" filter="url(#ltblur)"/>`;
  const DEFS = `<defs>
   <filter id="ltblur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="14"/></filter>
   <filter id="ltsoft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter>
   <radialGradient id="ltglass" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#fff" stop-opacity=".02"/></radialGradient>
   <radialGradient id="ltfill" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".35" stop-color="var(--lc)" stop-opacity=".95"/><stop offset="1" stop-color="var(--lc)" stop-opacity=".55"/></radialGradient>
   <linearGradient id="ltsteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6f767e"/><stop offset=".45" stop-color="#e2e6ea"/><stop offset="1" stop-color="#5a6067"/></linearGradient>
   <linearGradient id="ltbrass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a5f22"/><stop offset=".45" stop-color="#f1cf7a"/><stop offset="1" stop-color="#7b521b"/></linearGradient>
   <linearGradient id="ltcone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--lc)" stop-opacity=".75"/><stop offset="1" stop-color="var(--lc)" stop-opacity="0"/></linearGradient>
   <radialGradient id="ltspot" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="color-mix(in srgb,var(--lc) 45%,#fff)"/><stop offset="1" stop-color="var(--lc)"/></radialGradient>
   <radialGradient id="ltceil" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#4a5058"/><stop offset="1" stop-color="#2c3137"/></radialGradient>
   <radialGradient id="ltbezel" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#e9ecef"/><stop offset="1" stop-color="#c9ced4"/></radialGradient>
   <radialGradient id="ltdiff" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#f3f4f6"/><stop offset="1" stop-color="#d4d8dd"/></radialGradient>
   <linearGradient id="ltconeh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="var(--lc)" stop-opacity=".85"/><stop offset=".6" stop-color="var(--lc)" stop-opacity=".25"/><stop offset="1" stop-color="var(--lc)" stop-opacity="0"/></linearGradient>
   <linearGradient id="ltwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5bb7e4"/><stop offset=".35" stop-color="#2b86bb"/><stop offset="1" stop-color="#0f4d78"/></linearGradient>
   <linearGradient id="ltsurf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9f1ff"/><stop offset="1" stop-color="#7cc4ec"/></linearGradient>
   <radialGradient id="ltflange" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#e3e8ec"/><stop offset="1" stop-color="#b7c0c7"/></radialGradient>
   <linearGradient id="ltsteel2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1f3f5"/><stop offset=".5" stop-color="#9aa2aa"/><stop offset="1" stop-color="#d9dde1"/></linearGradient>
   <linearGradient id="ltup" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="var(--lc)" stop-opacity=".8"/><stop offset="1" stop-color="var(--lc)" stop-opacity="0"/></linearGradient>
  </defs>`;
  const screw = (x, y, w) => `<g><rect x="${x}" y="${y}" width="${w}" height="22" rx="3" fill="url(#ltsteel)"/>
    ${[4, 9, 14].map((d) => `<path d="M${x} ${y + d} L${x + w} ${y + d + 3}" stroke="#4d535a" stroke-width="1.2"/>`).join('')}
    <path d="M${x + 3} ${y + 22} Q${x + w / 2} ${y + 32} ${x + w - 3} ${y + 22} Z" fill="#3b4046"/></g>`;
  const GU10 = () => `<g transform="matrix(1 0 0 -1 0 145)"><g class="tint"><path class="lit" d="M64 42 L30 -6 L170 -6 L136 42 Z" fill="url(#ltup)" style="--k:.5"/><ellipse class="lit halo lcf" cx="100" cy="12" rx="40" ry="24" style="--k:.45" filter="url(#ltblur)"/><ellipse class="lit lcf" cx="100" cy="40" rx="36" ry="7" style="--k:.5" filter="url(#ltsoft)"/></g>
      <path d="M58 42 Q100 50 142 42 L121 106 Q100 111 79 106 Z" fill="#e6eaef" stroke="#c4cad1" stroke-width="1"/>
      <path d="M58 42 Q100 50 142 42 L121 106 Q100 111 79 106 Z" fill="url(#ltglass)"/>
      <path d="M68 62 Q100 69 132 62 M74 82 Q100 88 126 82" fill="none" stroke="#c4cad1" stroke-width="1" opacity=".8"/>
      <ellipse cx="100" cy="42" rx="42" ry="11" fill="#f4f6f8" stroke="#c4cad1" stroke-width="1.2"/>
      <ellipse cx="100" cy="42" rx="35" ry="8.5" fill="#d9dee4"/>
      <g class="tint"><ellipse class="lit" cx="100" cy="42" rx="35" ry="8.5" fill="url(#ltfill)" style="--k:1"/></g>
      <ellipse cx="94" cy="40" rx="16" ry="3" fill="#fff" opacity=".35"/>
      <rect x="83" y="104" width="34" height="18" rx="3" fill="#f4f6f8" stroke="#c4cad1" stroke-width="1"/>
      <path d="M86 110 H114" stroke="#d4d9df" stroke-width="1"/>
      ${[91, 109].map((x) => `<rect x="${x - 2}" y="121" width="4" height="12" fill="url(#ltsteel)"/><ellipse cx="${x}" cy="133" rx="4.2" ry="2.4" fill="url(#ltsteel)" stroke="#4d535a" stroke-width=".6"/>`).join('')}</g>`;
  const BULB = 'M100 22 C126 22 142 42 142 64 C142 82 130 92 122 104 C118 110 117 116 117 122 L83 122 C83 116 82 110 78 104 C70 92 58 82 58 64 C58 42 74 22 100 22 Z';

  const SVGS = {
    // ampoule classique : verre clair et filament gris, puis verre plein de lumière et filament incandescent
    light_bulb: () => `${halo(100, 70, 70)}
      <path d="${BULB}" fill="#fff" fill-opacity=".06" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/>
      <path class="lit" d="${BULB}" fill="url(#ltfill)" style="--k:.9"/>
      <path class="wire" d="M92 120 L92 86 M108 120 L108 86"/>
      <path class="wire" d="M92 86 l2 -5 l2 5 l2 -5 l2 5 l2 -5 l2 5 l2 -5 l2 5" stroke-width="1.8"/>
      <path d="${BULB}" fill="url(#ltglass)"/>
      ${screw(83, 122, 34)}`,
    // ampoule connectée : verre dépoli opaque, qui se teinte de la couleur choisie (ou fait défiler les teintes)
    // shape: gu10 (#1010) : spot GU10 culot en haut, vu un peu de dessous, qui éclaire vers le bas ; boîtier blanc évasé, culot céramique
    // à deux broches ; lueur seulement sous la lentille (faisceau et tache ovale), pas autour du spot ; la lentille et le faisceau prennent la couleur (et la luminosité) de l'ampoule
    color_bulb: (c) => String((c && c.shape) || '').toLowerCase() === 'gu10' ? GU10() : `<g class="tint">${halo(100, 70, 72, .65)}
      <path d="${BULB}" fill="#e6eaef"/>
      <path class="lit" d="${BULB}" fill="url(#ltfill)" style="--k:1"/></g>
      <path d="${BULB}" fill="url(#ltglass)"/><path d="${BULB}" fill="none" stroke="#fff" stroke-opacity=".5"/>
      <rect x="83" y="118" width="34" height="6" rx="2" fill="#f4f6f8"/>
      ${screw(83, 124, 34)}`,
    // ampoule à filament vintage : verre ambré, filaments verticaux en ressort qui rougeoient et vacillent
    filament_bulb: () => {
      const glass = 'M100 14 C124 14 136 34 136 58 C136 84 124 100 118 112 C116 117 116 120 116 124 L84 124 C84 120 84 117 82 112 C76 100 64 84 64 58 C64 34 76 14 100 14 Z';
      const coil = (x) => `M${x} 104 ${Array.from({ length: 9 }, (_, i) => `q2 -3 0 -6`).join(' ')}`;
      return `${halo(100, 64, 66, .6)}
      <path d="${glass}" fill="#c98a2b" fill-opacity=".28" stroke="#e7b260" stroke-opacity=".55" stroke-width="1.5"/>
      <path class="lit" d="${glass}" fill="url(#ltfill)" style="--k:.55"/>
      <path class="wire" d="M100 118 V52 M86 104 L100 118 L114 104 M86 50 L100 52 L114 50" stroke-width="1.1"/>
      <g class="flick lit" style="--k:1"><path d="${coil(86)} ${coil(93)} ${coil(100)} ${coil(107)} ${coil(114)}" fill="none" stroke="#fff3c4" stroke-width="1.6" filter="url(#ltsoft)"/></g>
      <path d="${coil(86)} ${coil(93)} ${coil(100)} ${coil(107)} ${coil(114)}" class="wire" stroke-width="1.2"/>
      <path d="${glass}" fill="url(#ltglass)"/>
      ${screw(84, 124, 32).replace(/url\(#ltsteel\)/, 'url(#ltbrass)')}`;
    },
    // suspension à abat-jour dôme : l'intérieur s'illumine et un cône de lumière chaude descend
    pendant_light: () => `<path d="M100 0 V40" stroke="#3a3f45" stroke-width="2"/><rect x="94" y="0" width="12" height="5" rx="1.5" fill="#cfd5db"/>
      <path class="lit beam" d="M58 104 L18 180 L182 180 L142 104 Z" fill="url(#ltcone)" style="--k:.7"/>
      <ellipse class="lit" cx="100" cy="176" rx="74" ry="6" fill="var(--lc)" style="--k:.25" filter="url(#ltsoft)"/>
      <rect x="92" y="38" width="16" height="10" rx="2" fill="url(#ltbrass)"/>
      <path d="M100 46 C66 46 46 70 42 102 L158 102 C154 70 134 46 100 46 Z" fill="#525b66"/>
      <path d="M100 46 C80 46 62 58 54 78 C70 60 86 54 100 54 Z" fill="#fff" fill-opacity=".18"/>
      <ellipse cx="100" cy="102" rx="58" ry="7" fill="#2a2f35"/>
      <ellipse class="lit" cx="100" cy="102" rx="56" ry="6" fill="url(#ltfill)" style="--k:1"/>
      <ellipse class="lit" cx="100" cy="104" rx="16" ry="6" fill="#fff8e6" style="--k:1"/>
      <path d="M42 102 L158 102" stroke="#c99a3e" stroke-width="2.5"/>`,
    // grappe de trois globes de verre sur une même barre : chacun brille et éclaire en dessous
    pendant_cluster: () => {
      const globe = (x, y, cls) => `<g class="sway ${cls}" style="transform-origin:${x}px 22px">
        <path d="M${x} 24 V${y - 18}" stroke="#2f3439" stroke-width="1.5"/>
        <rect x="${x - 5}" y="${y - 22}" width="10" height="6" rx="1.5" fill="url(#ltbrass)"/>
        ${halo(x, y, 34, .7)}
        <circle cx="${x}" cy="${y}" r="17" fill="#fff" fill-opacity=".07" stroke="#fff" stroke-opacity=".4"/>
        <circle class="lit" cx="${x}" cy="${y}" r="16" fill="url(#ltfill)" style="--k:.95"/>
        <path class="wire" d="M${x - 4} ${y + 4} q2 -6 4 0 t4 0"/>
        <circle cx="${x}" cy="${y}" r="17" fill="url(#ltglass)"/></g>`;
      return `<rect x="46" y="16" width="108" height="7" rx="3.5" fill="url(#ltbrass)"/><path d="M100 0 V16" stroke="#2f3439" stroke-width="2"/>
      <ellipse class="lit" cx="100" cy="174" rx="80" ry="7" fill="var(--lc)" style="--k:.3" filter="url(#ltsoft)"/>
      ${globe(66, 92, 's1')}${globe(134, 84, 's2')}${globe(100, 124, 's3')}`;
    },
    // lampe de bureau articulée : l'ampoule brille sous l'abat-jour et éclaire le plan de travail
    desk_lamp: () => `<rect x="0" y="168" width="200" height="12" fill="#2a2420"/>
      <path class="lit beam" d="M126 92 L108 168 L200 168 L168 66 Z" fill="url(#ltcone)" style="--k:.7"/>
      <ellipse class="lit" cx="156" cy="168" rx="44" ry="5" fill="var(--lc)" style="--k:.55" filter="url(#ltsoft)"/>
      <ellipse cx="54" cy="166" rx="26" ry="6" fill="url(#ltsteel)"/><rect x="50" y="150" width="8" height="16" rx="2" fill="#7c838b"/>
      <path d="M54 152 L74 96 L126 56" fill="none" stroke="url(#ltsteel)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="74" cy="96" r="5" fill="#9aa1a8"/><circle cx="128" cy="58" r="4.5" fill="#9aa1a8"/>
      <g transform="rotate(-32 140 66)"><path d="M126 52 L154 52 L166 80 L114 80 Z" fill="#4c555e"/><path d="M126 52 L134 52 L118 80 L114 80 Z" fill="#fff" fill-opacity=".14"/>
       <ellipse cx="140" cy="80" rx="26" ry="4.5" fill="#2a2f35"/><ellipse class="lit" cx="140" cy="80" rx="24" ry="4" fill="url(#ltfill)" style="--k:1"/></g>`,
    // lampadaire trépied : l'abat-jour en tissu rayonne et la lumière filtre en haut et en bas
    floor_lamp: () => `<path class="lit beam" d="M70 42 L40 0 L160 0 L130 42 Z" fill="url(#ltup)" style="--k:.55"/>
      <path class="lit beam" d="M72 104 L52 160 L148 160 L128 104 Z" fill="url(#ltcone)" style="--k:.45"/>
      <path d="M100 104 L64 178 M100 104 L136 178 M100 104 L102 172" stroke="#b07a46" stroke-width="4" stroke-linecap="round"/>
      <circle cx="100" cy="106" r="4" fill="#7a5530"/>
      ${halo(100, 74, 56, .45)}
      <path d="M70 42 L130 42 L140 106 L60 106 Z" fill="#e9e1d2"/>
      <path class="lit" d="M70 42 L130 42 L140 106 L60 106 Z" fill="url(#ltfill)" style="--k:.95"/>
      <path d="M70 42 L84 42 L76 106 L60 106 Z" fill="#000" fill-opacity=".1"/><path d="M118 42 L130 42 L140 106 L126 106 Z" fill="#000" fill-opacity=".14"/>
      <path d="M70 42 L130 42 M60 106 L140 106" stroke="#c9bda7" stroke-width="1.5"/>`,
    // lustre à pampilles : les bougies s'allument en vacillant, les cristaux scintillent
    chandelier: () => {
      const candles = [[46, 92], [72, 82], [100, 78], [128, 82], [154, 92]];
      const arm = (x, y) => `<path d="M100 104 C${(100 + x) / 2} 128 ${x} 120 ${x} ${y + 18}" fill="none" stroke="url(#ltbrass)" stroke-width="4" stroke-linecap="round"/>`;
      const candle = ([x, y]) => `<ellipse cx="${x}" cy="${y + 18}" rx="7" ry="2.5" fill="url(#ltbrass)"/><rect x="${x - 3.5}" y="${y + 2}" width="7" height="16" rx="1.5" fill="#f4efe6"/>
        <circle class="lit halo lcf" cx="${x}" cy="${y - 3}" r="12" style="--k:.6" filter="url(#ltsoft)"/>
        <path class="lit flick" d="M${x} ${y - 10} C${x + 4} ${y - 4} ${x + 4} ${y + 2} ${x} ${y + 2} C${x - 4} ${y + 2} ${x - 4} ${y - 4} ${x} ${y - 10} Z" fill="url(#ltfill)" style="--k:1"/>
        <path d="M${x} ${y - 10} C${x + 4} ${y - 4} ${x + 4} ${y + 2} ${x} ${y + 2} C${x - 4} ${y + 2} ${x - 4} ${y - 4} ${x} ${y - 10} Z" fill="#fff" fill-opacity=".14" stroke="#fff" stroke-opacity=".3" stroke-width=".8"/>`;
      const crystal = (x, y) => `<path d="M${x} ${y} L${x + 3} ${y + 6} L${x} ${y + 13} L${x - 3} ${y + 6} Z" fill="#e8f3ff" fill-opacity=".75" stroke="#fff" stroke-opacity=".6" stroke-width=".6"/>`;
      const sparks = [[61, 128], [100, 146], [139, 128], [80, 118], [120, 118]].map(([x, y]) => `<path class="spark" d="M${x} ${y - 5} L${x + 1.2} ${y - 1.2} L${x + 5} ${y} L${x + 1.2} ${y + 1.2} L${x} ${y + 5} L${x - 1.2} ${y + 1.2} L${x - 5} ${y} L${x - 1.2} ${y - 1.2} Z" fill="#fff"/>`).join('');
      return `${halo(100, 96, 84, .4)}
      <rect x="90" y="0" width="20" height="6" rx="2" fill="url(#ltbrass)"/><path d="M100 6 V44" stroke="#9c7a3a" stroke-width="2" stroke-dasharray="3 2"/>
      <path d="M94 44 L106 44 L104 64 Q110 70 106 78 L108 104 L92 104 L94 78 Q90 70 96 64 Z" fill="url(#ltbrass)"/>
      ${candles.map(([x, y]) => arm(x, y)).join('')}
      <circle cx="100" cy="106" r="7" fill="url(#ltbrass)"/>
      ${[[61, 122], [80, 112], [100, 132], [120, 112], [139, 122]].map(([x, y]) => `<path d="M${x} ${y - 8} V${y}" stroke="#d9c79a" stroke-width=".6"/>${crystal(x, y)}`).join('')}
      ${candles.map(candle).join('')}${sparks}`;
    },
    // spots de piscine, vus de dans le bassin : paroi carrelée, projecteurs encastrés (collerette blanche, anneau inox, lentille et couronne de LED),
    // halo de la couleur de la lumière qui éclaire le carrelage, reflets d'eau qui ondulent (caustiques), surface en haut, bulles
    pool_spot: (c) => {
      const n = Math.max(1, Math.min(4, Math.round(Number(c && c.spot_count) || 3))), pos = { 1: [[100, 104]], 2: [[64, 104], [136, 104]], 3: [[46, 106], [100, 106], [154, 106]], 4: [[36, 82], [164, 82], [36, 134], [164, 134]] }[n];
      const leds = (x, y) => Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return `<circle class="lit" cx="${(x + Math.cos(a) * 9).toFixed(1)}" cy="${(y + Math.sin(a) * 9).toFixed(1)}" r="1.5" fill="#fff" style="--k:1"/>`; }).join('');
      const spot = ([x, y]) => `<circle class="lit halo lcf" cx="${x}" cy="${y}" r="58" style="--k:.62" filter="url(#ltblur)"/><circle class="lit lcf" cx="${x}" cy="${y}" r="26" style="--k:.5" filter="url(#ltsoft)"/>
        <circle cx="${x}" cy="${y}" r="20" fill="url(#ltflange)" stroke="#aeb7bf" stroke-width="1"/>
        ${[45, 135, 225, 315].map((d) => `<circle cx="${(x + Math.cos(d * Math.PI / 180) * 16.5).toFixed(1)}" cy="${(y + Math.sin(d * Math.PI / 180) * 16.5).toFixed(1)}" r="1.5" fill="#8d969e"/>`).join('')}
        <circle cx="${x}" cy="${y}" r="14" fill="url(#ltsteel2)" stroke="#6f767e" stroke-width="1"/><circle cx="${x}" cy="${y}" r="11.5" fill="#1d2126"/>
        <circle class="lit" cx="${x}" cy="${y}" r="11.5" fill="url(#ltspot)" style="--k:1"/>${leds(x, y)}
        <circle class="lit" cx="${x}" cy="${y}" r="3.2" fill="#fff" style="--k:1"/><path d="M${x - 8} ${y - 6} A10 10 0 0 1 ${x + 2} ${y - 11}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.4" stroke-linecap="round"/>`;
      const tiles = Array.from({ length: 11 }, (_, i) => `<path d="M0 ${44 + i * 14} H200"/>`).join('') + Array.from({ length: 15 }, (_, i) => `<path d="M${i * 14} 44 V180"/>`).join('');
      return `<rect x="0" y="0" width="200" height="180" fill="url(#ltwall)"/>
      <g stroke="#0b3d63" stroke-opacity=".35" stroke-width="1" fill="none">${tiles}</g>
      <rect class="lit" x="0" y="44" width="200" height="136" fill="var(--lc)" style="--k:.22"/>
      <g class="caus" fill="none" stroke="#fff" stroke-linecap="round">
        <path class="c1" d="M-20 70 q14 -10 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0" stroke-width="2.2"/><path class="c2" d="M-20 100 q14 10 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0" stroke-width="1.8"/>
        <path class="c1" d="M-20 132 q14 -9 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0" stroke-width="2"/><path class="c2" d="M-20 160 q14 9 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0" stroke-width="1.6"/></g>
      ${pos.map(spot).join('')}
      <g>${[[24, 168, 0], [70, 172, 1.5], [128, 170, 2.6], [176, 169, .8], [102, 173, 3.2]].map(([x, y, d]) => `<circle class="bub" cx="${x}" cy="${y}" r="1.7" style="animation-delay:${-d}s"/>`).join('')}</g>
      <rect x="0" y="0" width="200" height="44" fill="url(#ltsurf)"/><g class="wavew"><path class="wave" d="M-20 44 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 V30 H-20 Z" fill="#dff3ff" fill-opacity=".85"/></g>
      <rect x="0" y="0" width="200" height="14" fill="#f2efe8"/><rect x="0" y="12" width="200" height="3" fill="#cfc9ba"/>`;
    },
    // spot de jardin planté dans la pelouse : la lentille s'allume et un faisceau monte vers le ciel
    garden_spotlight: () => `<path class="lit beam" d="M86 60 L40 0 L160 0 L114 60 Z" fill="url(#ltup)" style="--k:.8"/>
      <g><circle class="mote" cx="92" cy="50" r="1.4"/><circle class="mote" cx="108" cy="46" r="1.1"/><circle class="mote" cx="100" cy="54" r="1.6"/><circle class="mote" cx="96" cy="40" r="1"/></g>
      <path d="M0 160 Q50 152 100 158 T200 156 V180 H0 Z" fill="#20361f"/>
      <g fill="#3f7a3a">${[12, 34, 58, 142, 166, 188].map((x) => `<path d="M${x} 162 l-4 -14 l6 12 l2 -16 l3 18 l6 -12 l-3 14 Z"/>`).join('')}</g>
      <path d="M96 140 L100 172 L104 140 Z" fill="#7c838b"/>
      <rect x="86" y="70" width="28" height="64" rx="5" fill="url(#ltsteel)"/>
      ${[86, 98, 110, 122].map((y) => `<path d="M86 ${y} H114" stroke="#4d535a" stroke-width="1.2" opacity=".6"/>`).join('')}
      <rect x="90" y="132" width="20" height="9" rx="2" fill="#5a6067"/>
      <ellipse cx="100" cy="68" rx="15" ry="5" fill="#3b4046"/><ellipse cx="100" cy="64" rx="15" ry="5" fill="url(#ltsteel)"/>
      <ellipse cx="100" cy="64" rx="11" ry="3.5" fill="#2a2f35"/><ellipse class="lit" cx="100" cy="64" rx="11" ry="3.5" fill="url(#ltfill)" style="--k:1"/>
      <ellipse class="lit" cx="100" cy="60" rx="22" ry="10" fill="var(--lc)" style="--k:.45" filter="url(#ltsoft)"/>`,
    // spots encastrés vus de dessous : collerette blanche à plat au plafond, diffuseur en léger retrait qui s'éclaire
    // uniformément, halo sur le plafond autour ; 1 à 4 spots (spot_count), allumés en cascade
    ceiling_spot: (c) => {
      const n = Math.max(1, Math.min(4, Math.round(Number(c && c.spot_count) || 1)));
      const L = { 1: [[100, 90, 34]], 2: [[60, 90, 28], [140, 90, 28]], 3: [[100, 56, 23], [56, 124, 23], [144, 124, 23]],
        4: [[58, 56, 23], [142, 56, 23], [58, 124, 23], [142, 124, 23]] }[n];
      const spot = ([x, y, r], i) => `<g class="spot" style="--d:${(i * 0.15).toFixed(2)}s">
        <circle class="lit halo lcf" cx="${x}" cy="${y}" r="${r * 2.3}" style="--k:.55" filter="url(#ltblur)"/>
        <circle cx="${x}" cy="${y + 1.5}" r="${r + 1}" fill="#000" opacity=".35" filter="url(#ltsoft)"/>
        <circle cx="${x}" cy="${y}" r="${r}" fill="url(#ltbezel)"/>
        <circle cx="${x}" cy="${y}" r="${r * 0.72}" fill="#b7bcc3"/>
        <circle cx="${x}" cy="${y}" r="${r * 0.68}" fill="url(#ltdiff)"/>
        <circle class="lit" cx="${x}" cy="${y}" r="${r * 0.7}" fill="url(#ltspot)" style="--k:1"/>
        <circle class="lit" cx="${x}" cy="${y}" r="${r * 0.9}" fill="var(--lc)" style="--k:.35" filter="url(#ltsoft)"/></g>`;
      // le plafond est le fond de la scène (.stage.ceil), pour remplir aussi les côtés en compact
      return `        <rect class="lit" x="-300" y="-100" width="800" height="380" fill="var(--lc)" style="--k:.12"/>
        ${L.map(spot).join('')}`;
    },
    // sapin de Noël : guirlande d'ampoules qui clignotent en séquence et étoile qui rayonne
    christmas_tree: () => {
      const bulbs = [[78, 64], [96, 70], [114, 66], [70, 96], [88, 104], [108, 104], [128, 98], [62, 132], [80, 140], [100, 142], [120, 140], [140, 134]];
      const cols = ['#ff4b4b', '#ffd54f', '#4fc3f7', '#69f0ae', '#ff80ab', '#ffa726'];
      return `<path d="M100 22 L132 70 L118 70 L146 106 L128 106 L158 146 L42 146 L72 106 L54 106 L82 70 L68 70 Z" fill="#1f6b3a"/>
      <path d="M100 22 L132 70 L118 70 L146 106 L128 106 L158 146 L100 146 Z" fill="#000" fill-opacity=".14"/>
      <path d="M78 62 Q100 76 120 64 M68 94 Q98 112 132 96 M58 130 Q100 148 144 132" fill="none" stroke="#d6dde3" stroke-width="1" opacity=".7"/>
      <rect x="92" y="146" width="16" height="12" fill="#6b4524"/><path d="M80 156 L120 156 L114 176 L86 176 Z" fill="#e8edf2"/><path d="M80 156 L120 156" stroke="#c9d1d8" stroke-width="2"/>
      ${bulbs.map(([x, y], i) => `<circle class="xb" cx="${x}" cy="${y}" r="3.6" fill="${cols[i % cols.length]}" data-i="${i}" style="animation-delay:${-(i % 4) * 0.6}s"/>`).join('')}
      <g class="star"><g class="rays"><path d="M100 2 V-6 M100 38 V46 M82 20 H74 M118 20 H126 M88 8 L83 3 M112 8 L117 3 M88 32 L83 37 M112 32 L117 37" stroke="#ffe082" stroke-width="1.6" stroke-linecap="round"/></g>
       <path d="M100 6 L104 16 L115 17 L106 24 L109 35 L100 29 L91 35 L94 24 L85 17 L96 16 Z" fill="#e0b84a"/>
       <path class="lit" d="M100 6 L104 16 L115 17 L106 24 L109 35 L100 29 L91 35 L94 24 L85 17 L96 16 Z" fill="#ffe27a" style="--k:1"/></g>`;
    },
  };

  // plafonnier globe : photo détourée intégrée (pas de dessin), même traitement que l'option image (éclairée selon la luminosité, lueur de la couleur de l'ampoule)
  // ampoules Philips Hue (option model) : photo détourée « éteinte » (diffuseur dépoli neutre) et masque du diffuseur ;
  // le masque reste dans le code (préfixe data: séparé) : le build sort les images dans dist/assets et ne les réhydrate que dans
  // les attributs src / href, pas dans la variable CSS --m qui sert de mask-image
  // à l'allumage, le diffuseur prend la couleur de l'ampoule (multiplication, le modelé reste) et une lueur claire selon la luminosité
  // Les Signe affichent la couleur globale de l'entité, sans déduire les zones du dégradé.
  const LAMPS = [
    ['floor_lamp', 'hue_signe_floor', 'Philips Hue Signe Gradient Floor'],
    ['desk_lamp', 'hue_signe_table', 'Philips Hue Signe Gradient Table'],
    ['desk_lamp', 'hue_bloom', 'Philips Hue Bloom'],
    ['desk_lamp', 'hue_go', 'Philips Hue Go'],
  ].flatMap(([kind, id, label]) => (id === 'hue_go' ? ['white'] : ['black', 'white'])
    .map((finish) => ({ kind, id, label, finish, value: id + '_' + finish })));

  const hueLamp = (m) => {
    const white = m.finish === 'white', table = m.id === 'hue_signe_table';
    const ink = white ? '#adb4bf' : '#12141b', edge = white ? '#f8fbff' : '#555863';
    const base = `<defs>
      <radialGradient id="hue-falloff"><stop stop-color="var(--lc)" stop-opacity=".97"/><stop offset=".45" stop-color="var(--lc)" stop-opacity=".45"/><stop offset="1" stop-color="var(--lc)" stop-opacity="0"/></radialGradient>
      <linearGradient id="hue-coat"><stop stop-color="${ink}"/><stop offset=".23" stop-color="${edge}"/>
       <stop offset=".86" stop-color="${ink}"/><stop offset="1" stop-color="${edge}"/></linearGradient>
      <linearGradient id="hue-core" x2="0" y2="1"><stop stop-color="var(--lc)"/><stop offset=".5" stop-color="color-mix(in srgb,var(--lc) 65%,white)"/><stop offset="1" stop-color="var(--lc)"/></linearGradient>
    </defs><ellipse cx="101" cy="163" rx="59" ry="6" opacity=".32" filter="url(#ltsoft)"/>`;
    if (m.id.startsWith('hue_signe')) {
      const w = table ? 20 : 9, y = table ? 147 : 137, r = table ? 4 : 2, top = table ? 26 : 8;
      return `<g class="hue-signe">${base}
       <ellipse class="lit halo" cx="100" cy="85" rx="83" ry="92" fill="url(#hue-falloff)" style="--k:.64"/>
       <path d="M100 160C123 171 152 160 179 171" fill="none" stroke="${ink}" stroke-width="1.4"/>
       <path d="M${100-w} ${y}v${161-y}a${w} 4 0 0 0 ${2*w} 0V${y}Z" fill="url(#hue-coat)"/>
       <ellipse cx="100" cy="${y}" rx="${w}" ry="4" fill="${edge}" stroke="${ink}"/>
       <rect x="${100-r*1.5}" y="${top}" width="${r*2.5}" height="${y-top}" rx="1" fill="${ink}"/>
       <rect x="${100-r}" y="${top}" width="${r*1.6}" height="${y-top}" fill="#d5d7db"/>
       <rect class="lit" x="${100-r}" y="${top}" width="${r*1.6}" height="${y-top}" fill="url(#hue-core)"/>
       <path class="lit beam lcs" d="M100 ${top}V${y}" stroke-width="11" filter="url(#ltsoft)" style="--k:.55"/></g>`;
    }
    const go = m.id === 'hue_go';
    return `<g class="${go ? 'hue-go' : 'hue-bloom'}">${base}
      <ellipse class="lit halo" cx="126" cy="77" rx="95" ry="84" fill="url(#hue-falloff)" style="--k:.78"/>
      ${go ? '<rect x="74" y="141" width="38" height="19" rx="6" fill="#b9c3cd"/>' :
        `<path d="M80 152Q34 169 9 157" fill="none" stroke="${ink}" stroke-width="2"/>
         <path d="M84 119l-25 35q13 13 51 2v-26" fill="url(#hue-coat)"/>`}
      <g transform="translate(110 92) rotate(39)">
       <path d="M-72 0A72 70 0 0 0 72 0" fill="url(#hue-coat)" stroke="${ink}"/>
       ${go ? '<path class="lit lcf" d="M-72 0A72 70 0 0 0 72 0"/>' : ''}
       <ellipse rx="72" ry="32" fill="${edge}" stroke="${ink}" stroke-width="2"/>
       <ellipse rx="68" ry="29" fill="url(#ltbezel)"/>
       <ellipse class="lit" rx="68" ry="29" fill="url(#hue-core)"/>
       <ellipse class="lit beam" rx="58" ry="22" fill="url(#ltfill)"/>
       ${go ? '' : '<ellipse rx="54" ry="23" fill="none" stroke="#747a84" opacity=".34"/>'}
       <ellipse rx="68" ry="29" fill="url(#ltglass)"/>
      </g></g>`;
  };

  const HUE = {
    hue_white: { off: window.__acImg("lights",0), mask: 'data:image/webp;base64,' + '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' },
    hue_candle: { off: window.__acImg("lights",1), mask: 'data:image/webp;base64,' + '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' },
    hue_color: { off: window.__acImg("lights",2), mask: 'data:image/webp;base64,' + 'UklGRoQEAABXRUJQVlA4WAoAAAAQAAAAtgAAUwEAQUxQSLwDAAABkCxr29o2v+XISsqeUJmZ1DroutxumT3KNtNVd13xNndQZpXRVxBmu3wRgTI4csaRZqxfPxjeVWcUEQ4cSYqbGSJW7OCDNVmskA+QglJRNS/LK/VoTJJRvbJcY1JVSAlSUblDtNMwO3sk2WkaO7mjVypdFZUdU94Q9X34OmFJcuLrhz7u6LFDryrF6mMFle7LHaLJKUeaU5P80aNDzwh68UkV1fUxgkr3lR+ifIyeJ/SMoNNSVSmm4+7I+RhBFehb+K6ecaOk3nAXyXG7cj7hMSqicaOljHAXsEHRWMdl+opcygj3Dr1SUwr1TEbi4scthXB3mfFIzijMM/k4xTluiUknvqYexyP0/Mr/M2l5Wkq0wcoZ1PwKB/NjcZ/J0jbo+XWwJg8lGI7EpZ/J0ptfI28O12qK7PSvPWim3GcSCrOjCSMi80UcmLkputNIjFAWmPI99djYsWmmaAltvtre9+F71hEigsnVea1uulhRZuzs+EVPf0jG5J9ka0TEVLTK+jMfMw4wTv1O3RAwlZlb4o/f/7YdaOVvsrUuHOR8ptfdGKa/uLCZ73mpIzAz0pr861roijXy5nA1q2hbb6R+i3/QpI43B8MBb10ZH3JtjGXErNO8dd3j8SkHJa2kUUs3BWuNpOXAhP09QTcFwgcT320XYJu0OnMk6yCllYxXBtw+dBvQpq+Pc1VIN8dzbXirih1daQcs7HFTD1UaHzIOWqY7oppufrXhwurbVRHtSDtwkflgVMZ6LLywv5o6BcQOzLB6Yv9pI90RRb6owLyEc1eekBfMmNf5PTEN9ltVxa4+C7EypOUciJWBkOsArCQB1wFYSYjrwKvMQYv1WICVhLhCwEpCKCFeJaGFgJW0ELCSFgJW0kLASo8QrtIrhKv0CuEq8QrtcUrpFaL9WZEwhFh/VSQsIdCjVgUIwStMd+1wjwrXkR15qIeYW/gejmShbqvwOsIH34xlMfpbatl7y4LVhxPfbZh+dqlt+ZiBmuLYB0Ga4jgHQZrieAeBWzN2aoGtWfviQK4nuO66x19tiK9T/KYq40MG5OuUyIHBAuTLVbojKgGQqVkk02HMFmKZDuLOa8FMB3CFL5rp8G0XJ8KZDt6CQjzTIVtQSNDdHwxsQSGDsjVt3Z+/IGLyrq4SKc6ItT16DohPb51dUib579J5R89dvgKHl8+3bqwgklTnbztw9PgJLDx+eH/dHEX+37wzFyxfux4L1y0PlysENX3/4fsP33/4/sP3H77/8P2H7z98/+H7D785EFZQOCCiAAAAcBEAnQEqtwBUAT6dTqROJaQjoiAoALATiWlu4XdhG0AJ7APfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99smIAAD+/9YYAAAAAAAAAAAA' },
    hue_gu10: { off: window.__acImg("lights",3), mask: 'data:image/webp;base64,' + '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' },
    // globe à filament : en plus, le filament (spirale et tige, net) et son halo flou, qui s'illuminent à l'allumage
    hue_filament: { off: window.__acImg("lights",4), mask: 'data:image/webp;base64,' + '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', fil: 'data:image/webp;base64,' + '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', halo: 'data:image/webp;base64,' + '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' },
  };
  const GLOBE_IMG = window.__acImg("lights",5);

  // couleur par défaut de chaque luminaire (blanc chaud, sauf les cas particuliers)
  const KINDS = {
    light_bulb: { color: '#ffc46b', re: /ampoule|bulb|lampe|lamp/i, icon: 'mdi:lightbulb' },
    color_bulb: { color: '#ff7ad9', re: /ampoule|bulb|rgb|couleur|color|hue/i, icon: 'mdi:lightbulb-variant' },
    filament_bulb: { color: '#ff9f3d', re: /filament|edison|vintage|ampoule|bulb/i, icon: 'mdi:lightbulb-on-outline' },
    pendant_light: { color: '#ffc46b', re: /suspension|pendant|cuisine|kitchen|ilot|island|table/i, icon: 'mdi:ceiling-light' },
    pendant_cluster: { color: '#ffbf5e', re: /suspension|pendant|cluster|grappe|salon|living/i, icon: 'mdi:ceiling-light-multiple' },
    desk_lamp: { color: '#ffd8a0', re: /bureau|desk|lampe|lamp/i, icon: 'mdi:desk-lamp' },
    floor_lamp: { color: '#ffc46b', re: /lampadaire|floor|lampe|lamp|salon/i, icon: 'mdi:floor-lamp' },
    chandelier: { color: '#ffb44d', re: /lustre|chandelier/i, icon: 'mdi:chandelier' },
    pool_spot: { color: '#4fc3ff', re: /piscine|pool|spot|projecteur|underwater|bassin/i, icon: 'mdi:pool' },
    garden_spotlight: { color: '#fff1c9', re: /jardin|garden|spot|exterieur|outdoor/i, icon: 'mdi:spotlight-beam' },
    christmas_tree: { color: '#ffd54f', re: /sapin|noel|noël|christmas|xmas|guirlande/i, icon: 'mdi:pine-tree' },
    ceiling_spot: { color: '#ffd9a0', re: /spot|encastr|downlight|recessed|plafond|ceiling/i, icon: 'mdi:light-recessed' },
    ceiling_globe: { color: '#ffe2b0', re: /globe|boule|plafonnier|opaline|ceiling|plafond/i, icon: 'mdi:ceiling-light' },
  };
  // couleurs proposées par le bouton « Couleur » de l'ampoule couleur
  const modesOf = (a) => (Array.isArray(a.supported_color_modes) ? a.supported_color_modes : []);
  const PRESETS = [[255, 122, 217], [64, 156, 255], [52, 211, 153], [255, 196, 70], [255, 82, 82], [167, 114, 255]];

  // température de blanc (K) → couleur affichable
  const kelvin = (k) => {
    const t = Math.max(1000, Math.min(12000, k)) / 100;
    const cl = (v) => Math.round(Math.max(0, Math.min(255, v)));
    const r = t <= 66 ? 255 : cl(329.698727446 * Math.pow(t - 60, -0.1332047592));
    const g = t <= 66 ? cl(99.4708025861 * Math.log(t) - 161.1195681661) : cl(288.1221695283 * Math.pow(t - 60, -0.0755148492));
    const b = t >= 66 ? 255 : t <= 19 ? 0 : cl(138.5177312231 * Math.log(t - 10) - 305.0447927307);
    return `rgb(${r},${g},${b})`;
  };
  // préréglages de couleur (option presets) : seulement des triplets [r, g, b] entiers 0-255 (rien de brut dans le HTML)
  const rgb3 = (v) => (Array.isArray(v) && v.length === 3 ? v.map((x) => Math.max(0, Math.min(255, Math.round(Number(x) || 0)))) : null);
  const presetsOf = (c) => { const l = Array.isArray(c.presets) ? c.presets.map(rgb3).filter(Boolean) : []; return l.length ? l : PRESETS; };
  // couleur de l'option : [r, g, b] (sélecteur de l'éditeur) ou texte CSS (#ffaa00, orange…)
  const cfgColor = (v) => (Array.isArray(v) && v.length === 3 ? `rgb(${v.map((x) => Math.round(Number(x) || 0)).join(',')})` :
    typeof v === 'string' && /^[#a-z0-9(),.\s%]+$/i.test(v.trim()) ? v.trim() : '');

  /* Ring Smart Lighting (model: ring_…): the lamp follows the light (state and brightness), the detector glows and sends waves when it sees a movement.
   * kind: card that offers the model */
  const RK = window.applianceRing || { css: '', models: () => [], finish: () => [], fields: () => [], label: (n) => n }; // card-helpers périmé (cache)
  const BEAM = '<linearGradient id="rkbeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--lc)" stop-opacity=".85"/><stop offset="1" stop-color="var(--lc)" stop-opacity="0"/></linearGradient><radialGradient id="rkbulb"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="var(--lc)"/><stop offset="1" stop-color="var(--lc)" stop-opacity="0"/></radialGradient>';
  // Smart Lighting Spotlight Battery, straight from the front, 1 unit = 1 mm of the data sheet (9.7 x 16.3 x 11.8 cm)
  const SPOT = (F, S) => {
    const w = F.a === '#ffffff', [hi, a, mid, lo, dk, line] = w ? ['#ffffff', '#f3f3f2', '#e3e3e1', '#c8c8c6', '#8f8f8d', '#b4b4b1'] : ['#8a8a89', '#363637', '#222223', '#131314', '#050505', '#565657'], g = (id, x1, y1, x2, y2, ...st) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${st.map(([p, k]) => `<stop offset="${p}" stop-color="${k}"/>`).join('')}</linearGradient>`;
    const HEAD = 'M46.8 0C46.2 5.1 45.6 10.1 45 15.2C44.6 17.6 44.1 20 43.5 22.4C43.1 24.3 42.5 26.2 41.9 28C41.3 29.6 40.6 31.1 39.9 32.6C39.2 34 38.4 35.2 37.6 36.5C37.2 37.1 36.8 37.7 36.3 38.2C35.3 39.2 34.4 40.3 33.4 41.2C32.4 42.1 31.3 42.9 30.1 43.6C28.9 44.4 27.6 45 26.3 45.6C24.8 46.2 23.4 46.7 21.8 47C20 47.4 18.2 47.7 16.4 48C15.3 48.1 14.1 48.2 13 48.3C8.7 48.4 4.3 48.5 0 48.5C-4.3 48.5 -8.7 48.4 -13 48.3C-15.1 48.2 -17.2 47.9 -19.3 47.5C-20.9 47.3 -22.5 46.8 -24.2 46.4C-24.9 46.2 -25.6 45.9 -26.3 45.6C-27.6 45 -28.9 44.4 -30.1 43.6C-31.3 42.9 -32.4 42.1 -33.4 41.2C-34.4 40.3 -35.4 39.3 -36.3 38.2C-37.2 37.1 -38 35.9 -38.8 34.7C-39.2 34 -39.6 33.3 -39.9 32.6C-40.6 31.1 -41.2 29.6 -41.9 28C-42.2 27.1 -42.5 26.3 -42.7 25.4C-43.3 23.3 -43.9 21.2 -44.3 19.1C-44.8 16.1 -45.3 13.2 -45.6 10.2C-46.4 3.4 -47.1 -3.4 -47.8 -10.2C-48 -11.9 -48.1 -13.5 -48.2 -15.2C-48.3 -16.5 -48.3 -17.8 -48.3 -19.1C-48.2 -21.2 -48.1 -23.3 -48 -25.4C-47.9 -26.2 -47.8 -27.1 -47.6 -28C-47.2 -29.6 -46.8 -31.1 -46.3 -32.6C-46.1 -33.3 -45.8 -34 -45.5 -34.7C-44.8 -35.9 -44.1 -37.1 -43.2 -38.2C-42.4 -39.3 -41.4 -40.2 -40.4 -41.2C-39.9 -41.7 -39.3 -42.1 -38.7 -42.5C-37.4 -43.3 -36.1 -44 -34.7 -44.7C-34 -45 -33.2 -45.3 -32.4 -45.6C-30.7 -46.1 -28.9 -46.6 -27.1 -47C-26.1 -47.3 -25 -47.4 -24 -47.5C-21.4 -47.8 -18.8 -48.1 -16.2 -48.3C-14.5 -48.4 -12.7 -48.4 -10.9 -48.4C-3.6 -48.5 3.6 -48.5 10.9 -48.4C12.7 -48.4 14.5 -48.4 16.2 -48.3C18.8 -48.1 21.4 -47.8 24 -47.5C25 -47.4 26.1 -47.3 27.1 -47C28.9 -46.6 30.7 -46.2 32.4 -45.6C33.9 -45.1 35.4 -44.3 36.8 -43.6C37.5 -43.3 38.1 -42.9 38.7 -42.5C39.8 -41.6 40.9 -40.8 41.9 -39.8C42.8 -38.8 43.6 -37.6 44.4 -36.5C44.8 -36 45.2 -35.3 45.5 -34.7C46 -33.3 46.7 -31.9 47 -30.4C47.5 -28.8 47.8 -27.1 48 -25.4C48.2 -23.3 48.3 -21.2 48.3 -19.1C48.2 -16.1 48.1 -13.2 47.8 -10.2C47.6 -6.8 47.2 -3.4 46.8 0Z', PL = 'M35 61C35 64.4 35 67.7 35 71.1C34.9 73.6 34.8 76 34.7 78.4C34.6 80.1 34.3 81.8 34.1 83.4C33.8 84.7 33.5 86 33.1 87.3C32.8 88.4 32.5 89.4 31.9 90.4C31.2 91.8 30.3 93 29.4 94.2C28.8 95 28 95.5 27.3 96.2C26.9 96.5 26.5 96.8 26.1 97C25.2 97.5 24.3 98.1 23.3 98.4C21.5 99 19.7 99.5 17.8 99.8C16.1 100.1 14.4 100.3 12.6 100.3C5.4 100.4 -1.8 100.5 -9 100.5C-11.9 100.4 -14.9 100.2 -17.8 99.8C-19.7 99.6 -21.5 98.9 -23.3 98.4C-23.8 98.3 -24.3 98 -24.7 97.8C-25.6 97.3 -26.5 96.7 -27.3 96.2C-27.7 95.9 -28.1 95.6 -28.4 95.2C-29.1 94.5 -29.8 93.9 -30.3 93.1C-31.2 91.7 -32 90.4 -32.6 88.9C-33.2 87.1 -33.8 85.3 -34.1 83.4C-34.5 80.7 -34.8 78 -34.8 75.3C-35 67.1 -35 59 -35 50.9C-34.9 47.6 -34.7 44.2 -34.4 40.9C-34.2 38.8 -33.7 36.7 -33.1 34.7C-32.7 33.1 -31.9 31.7 -31.2 30.2C-30.7 29.3 -30.1 28.5 -29.4 27.8C-28.8 27.1 -28.1 26.4 -27.3 25.8C-26.5 25.2 -25.6 24.7 -24.7 24.2C-24.3 24 -23.8 23.7 -23.3 23.6C-21.5 23.1 -19.7 22.5 -17.8 22.2C-16.1 21.9 -14.4 21.7 -12.6 21.7C-5.4 21.6 1.8 21.5 9 21.5C11.1 21.5 13.3 21.7 15.5 21.9C16.9 22 18.4 22.3 19.8 22.6C21 22.8 22.2 23.2 23.3 23.6C24.3 24 25.2 24.4 26.1 25C26.9 25.5 27.7 26.1 28.4 26.8C29.1 27.4 29.7 28.2 30.3 28.9C30.7 29.3 30.9 29.7 31.2 30.2C31.7 31.1 32.2 32.1 32.6 33.1C33 34.2 33.4 35.4 33.6 36.6C34 38 34.2 39.4 34.4 40.9C34.6 42.8 34.8 44.8 34.8 46.7C34.9 51.5 35 56.2 35 61Z';
    return `<defs>${BEAM}${g('rkhull', -48, 0, 48, 0, [0, w ? '#dcdcda' : '#3f3f40'], [.12, a], [.5, w ? '#fdfdfc' : '#39393a'], [.88, a], [1, w ? '#cfcfcc' : '#1a1a1b'])}${g('rkbez', 0, -48, 0, 48, [0, w ? '#ffffff' : '#6a6a6b'], [.12, w ? '#f7f7f6' : '#3a3a3b'], [.6, w ? '#ececea' : '#262627'], [1, w ? '#cdcdca' : '#0e0e0f'])}${g('rkfront', -20, -44, 14, 44, [0, w ? '#ffffff' : '#515152'], [.35, w ? '#f8f8f7' : '#2d2d2e'], [1, w ? '#dfdfdc' : '#161617'])}${g('rkplate', -35, 0, 35, 0, [0, w ? '#dededc' : '#39393a'], [.14, w ? '#f4f4f3' : '#2b2b2c'], [.86, w ? '#ececea' : '#212122'], [1, w ? '#c6c6c3' : '#101011'])}${g('rkneck', -14, 0, 14, 0, [0, w ? '#a9a9a6' : '#0a0a0b'], [.4, w ? '#efefed' : '#444445'], [1, w ? '#a4a4a2' : '#101011'])}
      <radialGradient id="rklens" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#d9dddc"/><stop offset=".5" stop-color="#b2b8b7"/><stop offset="1" stop-color="#868e8d"/></radialGradient><radialGradient id="rkpird" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#dcdcda"/><stop offset="1" stop-color="#8d8d8b"/></radialGradient><radialGradient id="rkaura"><stop offset=".3" stop-color="var(--lc)" stop-opacity=".95"/><stop offset=".6" stop-color="var(--lc)" stop-opacity=".34"/><stop offset=".82" stop-color="var(--lc)" stop-opacity=".09"/><stop offset="1" stop-color="var(--lc)" stop-opacity="0"/></radialGradient><radialGradient id="rkspill"><stop offset=".5" stop-color="var(--lc)" stop-opacity=".95"/><stop offset=".72" stop-color="var(--lc)" stop-opacity=".38"/><stop offset="1" stop-color="var(--lc)" stop-opacity="0"/></radialGradient><filter id="rks1" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.4"/></filter><filter id="rks3" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter><clipPath id="rkcp"><path d="${PL}"/></clipPath><clipPath id="rkch"><path d="${HEAD}"/></clipPath></defs>
      <g transform="translate(120 63) scale(1.13)"><path d="${PL}" transform="translate(0 4)" fill="#000" opacity=".4" filter="url(#rks3)"/><path d="${HEAD}" transform="translate(0 5)" fill="#000" opacity=".34" filter="url(#rks3)"/><circle class="lit" r="82" fill="url(#rkaura)" style="--k:.62"/>
      <path d="M-6.4 97H6.4L5 109Q4.4 112.6 0 112.6T-5 109Z" fill="${mid}" stroke="${line}" stroke-width=".6"/><path d="M-2.4 101V110.6" stroke="${dk}" stroke-width="1.4" opacity=".5"/><path d="M2.6 101V110.6" stroke="${hi}" stroke-width=".8" opacity=".6"/>
      <path d="${PL}" fill="${w ? '#bdbdba' : '#0d0d0e'}" stroke="${line}" stroke-width=".6"/><path d="M33.4 61C33.4 64.2 33.4 67.5 33.4 70.7C33.3 73 33.2 75.4 33.1 77.7C33 79.3 32.8 80.9 32.5 82.5C32.3 83.7 32 85 31.6 86.2C31.3 87.2 31 88.3 30.5 89.2C29.8 90.5 29 91.8 28.1 92.9C27.2 93.9 26 94.8 24.9 95.6C24.1 96.1 23.2 96.6 22.2 96.9C20.5 97.4 18.8 97.9 17 98.2C15.4 98.5 13.7 98.7 12.1 98.7C5.2 98.8 -1.7 98.9 -8.5 98.9C-11.4 98.8 -14.2 98.6 -17 98.2C-18.8 98 -20.5 97.5 -22.2 96.9C-23.6 96.4 -24.9 95.6 -26.1 94.8C-27.2 93.9 -28.2 92.9 -29 91.8C-29.8 90.6 -30.6 89.2 -31.1 87.8C-31.7 86.1 -32.2 84.3 -32.5 82.5C-32.9 79.9 -33.2 77.3 -33.3 74.7C-33.4 66.9 -33.4 59.1 -33.4 51.3C-33.4 48.1 -33.1 44.9 -32.8 41.7C-32.6 39.7 -32.2 37.7 -31.6 35.8C-31.2 34.3 -30.5 32.8 -29.7 31.4C-29.3 30.6 -28.7 29.8 -28.1 29.1C-27.5 28.4 -26.8 27.7 -26.1 27.2C-24.8 26.4 -23.6 25.6 -22.2 25.1C-20.5 24.5 -18.8 24.1 -17 23.8C-15.4 23.5 -13.7 23.3 -12.1 23.3C-5.2 23.2 1.7 23.1 8.5 23.1C10.6 23.1 12.7 23.3 14.8 23.5C16.2 23.6 17.6 23.8 18.9 24.1C20.1 24.4 21.1 24.7 22.2 25.1C23.1 25.5 24 25.9 24.9 26.4C25.7 26.9 26.5 27.5 27.1 28.1C28.1 29.2 29 30.3 29.7 31.4C30.3 32.3 30.7 33.2 31.1 34.2C31.5 35.3 31.8 36.4 32.1 37.6C32.4 38.9 32.7 40.3 32.8 41.7C33 43.6 33.2 45.4 33.3 47.3C33.3 51.9 33.4 56.4 33.4 61Z" fill="url(#rkplate)" stroke="${w ? hi : '#5c5c5d'}" stroke-width=".7"/>
      <g clip-path="url(#rkcp)"><circle cy="57" r="28.6" fill="${w ? '#c3c3c0' : '#0c0c0d'}"/><path d="M-26 45A28.6 28.6 0 0 0 26 45" fill="none" stroke="${w ? hi : '#6a6a6b'}" stroke-width="1.2" transform="translate(0 .6)"/><circle cy="56" r="25.4" fill="${w ? '#dcdcda' : '#1c1c1d'}"/><path d="M-13 40H13L11 66Q0 76 -11 66Z" fill="url(#rkneck)" stroke="${line}" stroke-width=".6"/><path d="${HEAD}" transform="translate(0 9)" fill="#000" opacity="${w ? .34 : .75}" filter="url(#rks3)"/>${[-24, 24].map((x) => `<circle cx="${x}" cy="88" r="5.8" fill="${w ? '#a4a4a1' : '#050506'}"/><path d="M${x - 5} 91A5.8 5.8 0 0 0 ${x + 5} 91" fill="none" stroke="${w ? hi : '#6a6a6b'}" stroke-width=".9"/>`).join('')}</g>
      <path d="${HEAD}" fill="url(#rkhull)" stroke="${w ? '#c9c9c6' : '#4a4a4b'}" stroke-width=".7"/><path d="M44.8 0C44.5 3.1 44.2 6.2 43.8 9.3C43.4 12.1 42.9 14.9 42.4 17.7C42.2 18.8 42 19.9 41.7 21C41.2 22.8 40.7 24.6 40.1 26.4C39.5 27.9 38.9 29.4 38.1 30.9C37.5 32.2 36.7 33.4 35.9 34.7C35.5 35.2 35.1 35.8 34.6 36.3C33.7 37.3 32.8 38.3 31.8 39.2C30.8 40.1 29.7 40.9 28.6 41.6C27.4 42.4 26.1 43 24.8 43.5C23.4 44.1 22 44.6 20.5 44.9C18.8 45.3 17 45.6 15.3 45.9C14.2 46 13.1 46.1 12 46.2C8 46.3 4 46.4 0 46.4C-4 46.4 -8 46.3 -12 46.2C-14 46.1 -16 45.8 -18 45.5C-19.6 45.2 -21.2 44.7 -22.8 44.3C-23.5 44.1 -24.2 43.8 -24.8 43.5C-26.1 42.9 -27.4 42.4 -28.6 41.6C-29.7 40.9 -30.8 40.1 -31.8 39.2C-32.8 38.3 -33.7 37.4 -34.6 36.3C-35.5 35.2 -36.3 34 -37 32.8C-37.5 32.2 -37.8 31.5 -38.1 30.9C-38.8 29.4 -39.5 27.9 -40.1 26.4C-40.4 25.5 -40.7 24.7 -40.9 23.8C-41.5 21.8 -42 19.8 -42.4 17.7C-43 15 -43.5 12.2 -43.8 9.3C-44.6 1.6 -45.3 -6.2 -46.1 -14C-46.2 -15.2 -46.2 -16.5 -46.2 -17.7C-46.1 -19.8 -46 -21.8 -45.9 -23.8C-45.8 -24.7 -45.7 -25.5 -45.5 -26.4C-45.1 -27.9 -44.7 -29.4 -44.2 -30.9C-44 -31.5 -43.7 -32.2 -43.4 -32.8C-42.7 -34 -42 -35.2 -41.2 -36.3C-40.4 -37.4 -39.3 -38.3 -38.4 -39.2C-37.9 -39.7 -37.3 -40.1 -36.7 -40.5C-35.4 -41.2 -34.2 -42 -32.9 -42.6C-32.1 -43 -31.4 -43.3 -30.6 -43.5C-28.9 -44 -27.2 -44.5 -25.5 -44.9C-24.5 -45.2 -23.5 -45.4 -22.4 -45.5C-20 -45.7 -17.5 -46 -15 -46.2C-13.4 -46.3 -11.7 -46.3 -10 -46.3C-3.3 -46.4 3.3 -46.4 10 -46.3C11.7 -46.3 13.4 -46.3 15 -46.2C17.5 -46 20 -45.7 22.4 -45.5C23.5 -45.4 24.5 -45.2 25.5 -44.9C27.2 -44.5 28.9 -44.1 30.6 -43.5C32.1 -43 33.5 -42.3 34.9 -41.6C35.5 -41.3 36.2 -40.9 36.7 -40.5C37.8 -39.6 38.9 -38.8 39.9 -37.8C40.8 -36.9 41.6 -35.7 42.4 -34.7C42.8 -34.1 43.1 -33.5 43.4 -32.8C43.9 -31.5 44.5 -30.1 44.9 -28.7C45.4 -27.1 45.7 -25.5 45.9 -23.8C46.1 -21.8 46.2 -19.8 46.2 -17.7C46.1 -14.9 46 -12.1 45.8 -9.3C45.5 -6.2 45.2 -3.1 44.8 0Z" fill="url(#rkbez)"/><path d="M38.7 0C38.4 2.4 38.2 4.9 37.9 7.3C37.5 9.7 37.2 12 36.7 14.4C36.4 16.2 35.9 17.9 35.4 19.7C34.9 21.2 34.4 22.6 33.7 24C33.2 25.3 32.5 26.5 31.8 27.7C31.2 28.8 30.4 29.8 29.6 30.8C28.8 31.8 28 32.7 27.1 33.5C26.1 34.3 25.2 35 24.1 35.6C23.1 36.3 22 36.9 20.8 37.4C19.6 37.9 18.3 38.3 17 38.7C15.5 39 13.9 39.3 12.4 39.5C11.5 39.7 10.6 39.8 9.6 39.8C6.4 39.9 3.2 40 0 40C-3.2 40 -6.4 39.9 -9.6 39.8C-11.4 39.7 -13.1 39.4 -14.8 39.1C-16.2 38.9 -17.6 38.5 -19 38.1C-19.6 37.9 -20.2 37.7 -20.8 37.4C-22 36.8 -23.1 36.3 -24.1 35.6C-25.2 35 -26.1 34.3 -27.1 33.5C-28 32.7 -28.9 31.8 -29.6 30.8C-30.8 29.3 -31.9 27.7 -32.8 25.9C-33.8 23.9 -34.7 21.8 -35.4 19.7C-36.2 16.9 -36.9 14.1 -37.3 11.2C-38.1 5.1 -38.7 -1.1 -39.4 -7.3C-39.6 -8.6 -39.7 -9.9 -39.7 -11.2C-39.7 -13.2 -39.7 -15.2 -39.7 -17.2C-39.7 -18 -39.6 -18.9 -39.4 -19.7C-39.2 -21.1 -38.9 -22.6 -38.6 -24C-38.4 -24.7 -38.2 -25.3 -37.9 -25.9C-37.4 -27.1 -36.8 -28.2 -36.2 -29.3C-35.9 -29.9 -35.6 -30.4 -35.2 -30.8C-34.3 -31.7 -33.5 -32.7 -32.6 -33.5C-31.6 -34.3 -30.5 -34.9 -29.5 -35.6C-28.9 -36 -28.3 -36.3 -27.6 -36.6C-26.3 -37.1 -24.9 -37.6 -23.5 -38.1C-22.7 -38.3 -21.9 -38.5 -21.1 -38.7C-19.2 -39 -17.3 -39.3 -15.5 -39.5C-14.3 -39.7 -13.2 -39.8 -12 -39.8C-5.4 -39.9 1.2 -39.9 7.8 -39.9C10.4 -39.9 12.9 -39.7 15.5 -39.5C16.5 -39.5 17.5 -39.3 18.4 -39.1C20.1 -38.8 21.8 -38.5 23.5 -38.1C24.9 -37.7 26.3 -37.1 27.6 -36.6C28.3 -36.3 28.9 -36 29.5 -35.6C30.5 -34.9 31.6 -34.3 32.6 -33.5C33.5 -32.7 34.3 -31.7 35.2 -30.8C35.6 -30.4 35.9 -29.9 36.2 -29.3C36.8 -28.2 37.5 -27.1 37.9 -25.9C38.4 -24.6 38.7 -23.3 39.1 -21.9C39.3 -21.2 39.4 -20.4 39.4 -19.7C39.6 -17.9 39.8 -16.2 39.8 -14.4C39.7 -12 39.6 -9.6 39.4 -7.3C39.2 -4.8 39 -2.4 38.7 0Z" fill="url(#rkfront)" filter="url(#rks1)"/><path d="M-36 -40Q0 -46.6 36 -40" fill="none" stroke="${w ? '#fff' : '#a2a2a3'}" stroke-width="1.6" opacity="${w ? .9 : .5}" filter="url(#rks1)"/>
      <circle class="lit" cx="0" cy="-4" r="52" fill="url(#rkspill)" style="--k:.75"/><path d="M-21 17Q-13 33 -4 37.4Q0 39.4 4 37.4Q13 33 21 17Z" fill="${w ? '#d9d9d6' : '#0d0d0e'}"/><path d="M-20 20Q-12.6 33.4 -4 37.6Q0 39.6 4 37.6Q12.6 33.4 20 20" fill="none" stroke="${w ? hi : '#5a5a5b'}" stroke-width=".9"/>
        <path d="M-13.4 23A31 31 0 1 1 13.4 23Q12 26 9.8 22.4A13 13 0 0 0 -9.8 22.4Q-12 26 -13.4 23Z" fill="${w ? '#c3c3bf' : '#050505'}" stroke="${w ? '#c3c3bf' : '#050505'}" stroke-width="4" stroke-linejoin="round"/><path d="M22 -27A31 31 0 0 1 13.4 23" fill="none" stroke="${w ? hi : '#6a6a6b'}" stroke-width="1" transform="translate(1.6 1.4)"/>
        <path d="M-13.4 23A31 31 0 1 1 13.4 23Q12 26 9.8 22.4A13 13 0 0 0 -9.8 22.4Q-12 26 -13.4 23Z" fill="url(#rklens)" stroke="#eef1f1" stroke-width="1.5" stroke-linejoin="round"/><path d="M-22.6 -26.4A31 31 0 0 0 -13.4 23" fill="none" stroke="#6e7674" stroke-width=".8"/><path d="M17.4 -2.9L25.4 -1.9M16.4 1.2L23.9 4.1M14.4 4.9L21.1 9.5M11.6 8.1L17.0 14.2M8.1 10.5L11.9 17.7M4.2 12.0L6.1 19.9M0.0 12.5L0.0 20.6M-4.2 12.0L-6.1 19.9M-8.1 10.5L-11.9 17.7M-11.6 8.1L-17.0 14.2M-14.4 4.9L-21.1 9.5M-16.4 1.2L-23.9 4.1M-17.4 -2.9L-25.4 -1.9M-17.4 -7.1L-25.4 -8.1M-16.4 -11.2L-23.9 -14.1M-14.4 -14.9L-21.1 -19.5M-11.6 -18.1L-17.0 -24.2M-8.1 -20.5L-11.9 -27.7M-4.2 -22.0L-6.1 -29.9M-0.0 -22.5L-0.0 -30.6M4.2 -22.0L6.1 -29.9M8.1 -20.5L11.9 -27.7M11.6 -18.1L17.0 -24.2M14.4 -14.9L21.1 -19.5M16.4 -11.2L23.9 -14.1M17.4 -7.1L25.4 -8.1" stroke="#59605f" stroke-width="2.3" stroke-linecap="round" opacity=".8"/><circle cx="0" cy="-5" r="15" fill="#c6cbca" opacity=".8"/><circle cx="0" cy="-5" r="12.8" fill="#aeb5b5" stroke="#f6f8f8" stroke-width=".9"/><path d="M3.4 -3.9L11.8 -1.2L10.0 2.3L2.9 -2.9ZM0.0 -1.4L0.0 7.4L-3.8 6.8L-1.1 -1.6ZM-2.1 -2.1L-7.3 5.0L-10.0 2.3L-2.9 -2.9ZM-3.4 -3.9L-11.8 -1.2L-12.4 -5.0L-3.6 -5.0ZM-0.0 -8.6L-0.0 -17.4L3.8 -16.8L1.1 -8.4ZM2.1 -7.9L7.3 -15.0L10.0 -12.3L2.9 -7.1ZM3.4 -6.1L11.8 -8.8L12.4 -5.0L3.6 -5.0Z" fill="#fff"/><path d="M3.6 -5.0L12.4 -5.0L11.8 -1.2L3.4 -3.9ZM2.1 -2.1L7.3 5.0L3.8 6.8L1.1 -1.6ZM-1.1 -1.6L-3.8 6.8L-7.3 5.0L-2.1 -2.1ZM-2.9 -2.9L-10.0 2.3L-11.8 -1.2L-3.4 -3.9ZM-3.4 -6.1L-11.8 -8.8L-10.0 -12.3L-2.9 -7.1ZM-2.1 -7.9L-7.3 -15.0L-3.8 -16.8L-1.1 -8.4ZM1.1 -8.4L3.8 -16.8L7.3 -15.0L2.1 -7.9ZM2.9 -7.1L10.0 -12.3L11.8 -8.8L3.4 -6.1Z" fill="#3a4041"/><circle cx="0" cy="-5" r="4.4" fill="#8f9893" stroke="#e8ecec" stroke-width=".7"/><path d="M-2.4 -5H-.6M.6 -5H2.4M0 -7.4V-5.6M0 -4.4V-2.6" stroke="#2f3433" stroke-width=".9"/><path d="M-26 -14Q-19 -30 -2 -32Q-15 -25 -20 -10Z" fill="#fff" opacity=".42"/>
        <g class="lit" style="--k:2.6"><path d="M-13.4 23A31 31 0 1 1 13.4 23Q12 26 9.8 22.4A13 13 0 0 0 -9.8 22.4Q-12 26 -13.4 23Z" fill="var(--lc)"/><path d="M-13.4 23A31 31 0 1 1 13.4 23Q12 26 9.8 22.4A13 13 0 0 0 -9.8 22.4Q-12 26 -13.4 23Z" fill="url(#rkhot)" stroke="#fff" stroke-width="1.3" stroke-opacity=".8"/><path d="M20.0 -4.0L29.0 -4.0M19.4 0.8L28.2 2.9M17.7 5.3L25.7 9.5M15.0 9.3L21.7 15.2M11.4 12.5L16.5 19.9M7.1 14.7L10.3 23.1M2.4 15.9L3.5 24.8M-2.4 15.9L-3.5 24.8M-7.1 14.7L-10.3 23.1M-11.4 12.5L-16.5 19.9M-15.0 9.3L-21.7 15.2M-17.7 5.3L-25.7 9.5M-19.4 0.8L-28.2 2.9M-20.0 -4.0L-29.0 -4.0M-19.4 -8.8L-28.2 -10.9M-17.7 -13.3L-25.7 -17.5M-15.0 -17.3L-21.7 -23.2M-11.4 -20.5L-16.5 -27.9M-7.1 -22.7L-10.3 -31.1M-2.4 -23.9L-3.5 -32.8M2.4 -23.9L3.5 -32.8M7.1 -22.7L10.3 -31.1M11.4 -20.5L16.5 -27.9M15.0 -17.3L21.7 -23.2M17.7 -13.3L25.7 -17.5M19.4 -8.8L28.2 -10.9" stroke="var(--lc)" stroke-width=".9" opacity=".5"/></g><radialGradient id="rkhot" gradientUnits="userSpaceOnUse" cx="-1" cy="-6" r="31"><stop offset="0" stop-color="#fff"/><stop offset=".78" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity=".25"/></radialGradient>
        <circle cx="0" cy="25" r="11.4" fill="${w ? '#ecece9' : '#161617'}"/><path d="M-11.4 25A11.4 11.4 0 0 1 11.4 25" fill="none" stroke="#fff" stroke-width=".9" opacity="${w ? 1 : .45}"/><circle cx="0" cy="25.6" r="9.2" fill="${w ? '#a8a8a5' : '#000'}"/><circle cx="0" cy="25" r="8.6" fill="url(#rkpird)"/><path d="M-7 20L7 30M7 20L-7 30M0 16.4V33.6M-8.6 25H8.6M-5 18L5 32M5 18L-5 32" stroke="#8b8b89" stroke-width=".35" opacity=".7"/><circle class="rk-eye" cx="0" cy="25" r="8.6"/>${S.waves(0, 25, 13)}</g>`;
  };
  // Smart Lighting Floodlight Wired, straight from the front, with the sizes of the data sheet (21.2 x 17.8 x 18.4 cm); both heads are one drawing
  const FLOOD = (F, S) => {
    const w = F.a === '#ffffff', c = (a, b) => (w ? a : b), g = (id, x1, y1, x2, y2, ...st) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${st.map(([p, k]) => `<stop offset="${p}" stop-color="${k}"/>`).join('')}</linearGradient>`;
    const HEAD = 'M79.3 58.3C79.3 54.2 79.3 50.2 79.4 46.2C79.4 44.3 79.6 42.3 79.8 40.4C79.9 39.1 80.2 37.8 80.5 36.5C81.2 34 81.9 31.5 82.7 29.1C83 27.9 83.6 26.7 84.2 25.5C84.8 24.5 85.5 23.5 86.3 22.5C87.2 21.4 88.2 20.3 89.2 19.3C90.1 18.5 91 17.8 92 17.2C93 16.6 94.1 16.1 95.2 15.6C96 15.2 96.8 14.9 97.7 14.7C99.6 14.3 101.5 13.8 103.5 13.7C106.6 13.5 109.7 13.4 112.8 13.5C115.1 13.5 117.3 13.8 119.6 14.1C120.9 14.3 122.3 14.7 123.6 15.1C124.4 15.4 125.1 15.7 125.9 16.1C126.6 16.4 127.3 16.8 128 17.2C128.7 17.6 129.3 18.1 129.9 18.6C130.5 19 131 19.6 131.6 20.1C132.3 20.9 133.1 21.7 133.7 22.5C134.3 23.1 134.7 23.8 135.2 24.5C135.6 25.2 136 25.9 136.4 26.7C136.7 27.4 137.1 28.3 137.3 29.1C138.1 31.6 138.8 34 139.5 36.5C139.8 37.8 140.1 39.1 140.2 40.4C140.4 43.4 140.6 46.4 140.7 49.3C140.7 55.8 140.7 62.3 140.7 68.7C140.6 71.7 140.5 74.7 140.2 77.7C140.1 79.4 139.7 81 139.2 82.6C138.8 83.8 138.2 85 137.5 86.1C137.1 86.8 136.4 87.4 135.8 88.1C135.4 88.5 134.9 88.8 134.4 89.1C133.5 89.6 132.7 90.1 131.8 90.4C130.7 90.8 129.6 91.1 128.4 91.3C126.9 91.5 125.3 91.7 123.7 91.8C122 91.9 120.2 91.9 118.5 91.9C111.1 91.9 103.7 91.9 96.3 91.8C94.3 91.7 92.3 91.4 90.4 91C89 90.7 87.7 90.2 86.4 89.6C85.6 89.2 84.9 88.7 84.2 88.1C83.6 87.5 83 86.8 82.5 86.1C82 85.3 81.5 84.5 81.2 83.6C80.8 82.6 80.4 81.5 80.2 80.4C79.9 78.3 79.5 76.3 79.5 74.2C79.3 68.9 79.3 63.6 79.3 58.3Z', RIM = 'M140.7 59.8C140.7 64.6 140.6 69.4 140.5 74.2C140.5 75.3 140.4 76.5 140.2 77.7C140 79 139.8 80.3 139.5 81.6C139.2 82.6 138.9 83.5 138.4 84.5C138 85.3 137.5 86.1 137 86.8C136.6 87.3 136.2 87.7 135.8 88.1C135.3 88.5 134.9 88.8 134.4 89.1C133.5 89.6 132.7 90.1 131.8 90.4C130.2 90.8 128.7 91.2 127.1 91.5C125.2 91.7 123.4 91.9 121.5 91.9C114.8 91.9 108.2 92 101.5 91.9C98.6 91.9 95.8 91.7 92.9 91.5C91.7 91.4 90.4 91.1 89.2 90.7C88 90.3 86.8 89.7 85.6 89.1C85.1 88.9 84.7 88.5 84.2 88.1C83.8 87.7 83.3 87.3 83 86.8C82.4 85.8 81.6 84.7 81.2 83.6C80.6 82.1 80.2 80.6 80 79.1C79.7 76.7 79.4 74.3 79.4 71.9C79.3 64.9 79.3 57.9 79.3 50.9C79.3 47.9 79.5 44.9 79.8 42C79.9 40.3 80.3 38.6 80.8 37C81.2 35.8 81.9 34.7 82.5 33.5C82.8 33 83.2 32.6 83.6 32.2C84 31.8 84.4 31.3 84.9 31C86 30.4 87.1 29.7 88.2 29.3C89.3 28.8 90.4 28.6 91.6 28.4C93.1 28.1 94.7 27.9 96.3 27.9C104.7 27.8 113.1 27.8 121.5 27.8C122.8 27.8 124.2 27.9 125.5 28C126.9 28.1 128.3 28.4 129.6 28.6C130.4 28.8 131.1 29 131.8 29.3C132.7 29.6 133.5 30 134.4 30.5C135.1 31 135.8 31.5 136.4 32.2C137 32.8 137.5 33.5 138 34.3C138.5 35.2 138.8 36.1 139.2 37C139.5 37.7 139.7 38.5 139.8 39.3C140.1 41.3 140.5 43.4 140.5 45.5C140.7 50.3 140.7 55 140.7 59.8Z', INNER = 'M139 59.7C139 64.2 139 68.7 138.8 73.3C138.8 75.2 138.4 77.2 138.1 79.1C138.1 79.9 137.8 80.6 137.6 81.2C137.3 82.1 136.9 83 136.4 83.8C136 84.5 135.5 85.2 134.9 85.8C134.4 86.4 133.7 87 133 87.4C132.3 87.9 131.4 88.2 130.6 88.6C129.9 88.9 129.3 89.1 128.6 89.2C127.3 89.4 126 89.6 124.7 89.8C123.4 89.9 122.1 90 120.9 90C112.9 90 105 90 97.1 89.9C95.6 89.9 94.1 89.7 92.6 89.4C91.5 89.2 90.4 89 89.4 88.6C88.3 88.1 87.2 87.6 86.3 86.9C85.4 86.3 84.6 85.4 84 84.5C83.3 83.5 82.8 82.4 82.4 81.2C82 79.7 81.6 78.2 81.4 76.6C81.2 73.8 81 70.9 81 68.1C81 61.5 81 54.9 81.1 48.3C81.1 46 81.3 43.8 81.6 41.5C81.8 40 82.2 38.6 82.8 37.2C83.2 36.2 83.8 35.1 84.5 34.2C85.2 33.4 86 32.6 87 32C88 31.4 89.2 30.9 90.4 30.5C91.5 30.1 92.7 29.9 93.9 29.8C96.6 29.6 99.3 29.4 102 29.4C108.3 29.3 114.6 29.4 120.9 29.4C122.6 29.4 124.4 29.6 126.1 29.8C127.6 30 129.1 30.4 130.6 30.8C131.4 31.1 132.3 31.5 133 32C133.9 32.7 134.7 33.4 135.5 34.2C136.1 34.8 136.5 35.6 136.9 36.4C137.3 37.3 137.6 38.2 137.9 39.2C138.2 40.4 138.4 41.6 138.6 42.8C138.7 43.9 138.8 45 138.8 46.2C138.9 50.7 139 55.2 139 59.7Z', DOME = 'M83.5 166.5L84.1 166.2C84.6 166.1 85.2 166 85.8 165.9C87.6 165.8 89.4 165.5 91.3 165.5C97.5 165.3 103.8 165 110 165C116.2 165 122.5 165.3 128.7 165.5C130.6 165.5 132.4 165.8 134.2 165.9C134.8 166 135.4 166.1 135.9 166.2L136.5 166.5C136.5 166.5 136.4 168.3 136.3 169.1C136.2 170 136 170.8 135.7 171.6C135.5 172.5 135.1 173.3 134.7 174.2C134.4 174.9 133.9 175.7 133.4 176.5C132.9 177.2 132.4 177.9 131.7 178.6C131.1 179.3 130.4 179.9 129.7 180.5C128.9 181.1 128.1 181.7 127.3 182.3C126.4 182.8 125.5 183.3 124.6 183.7C123.6 184.1 122.5 184.5 121.5 184.9C120.2 185.2 119 185.5 117.7 185.7C116.3 186 115 186.1 113.6 186.2C112.4 186.3 111.2 186.3 110 186.3C108.8 186.3 107.6 186.3 106.4 186.2C105 186.1 103.7 186 102.3 185.7C101 185.5 99.8 185.2 98.5 184.9C97.5 184.5 96.4 184.1 95.4 183.7C94.5 183.3 93.6 182.8 92.7 182.3C91.9 181.7 91.1 181.1 90.3 180.5C89.6 179.9 88.9 179.3 88.3 178.6C87.6 177.9 87.1 177.2 86.6 176.5C86.1 175.7 85.6 174.9 85.3 174.2C84.9 173.3 84.5 172.5 84.3 171.6C84 170.8 83.8 170 83.7 169.1C83.6 168.3 83.5 166.5 83.5 166.5Z', BLOCK = 'M81.2 52.4C81.2 48.4 81.2 44.5 81.2 40.6C81.2 39.5 81.3 38.5 81.4 37.5C81.5 36.5 81.6 35.5 81.8 34.5C82 33.8 82.2 33.1 82.5 32.5C82.8 31.9 83.1 31.3 83.5 30.9C83.9 30.4 84.3 30 84.8 29.6C85.3 29.3 85.9 28.9 86.5 28.7C87.2 28.4 87.9 28.2 88.6 28C89.6 27.8 90.6 27.6 91.6 27.6C94.2 27.4 96.7 27.3 99.2 27.3C108 27.3 116.8 27.3 125.5 27.4C126.9 27.4 128.2 27.5 129.5 27.7C130.6 27.8 131.8 28.1 132.9 28.4C133.7 28.7 134.5 29.1 135.2 29.6C135.9 30.1 136.4 30.7 136.9 31.3C137.3 32.1 137.7 32.9 138 33.8C138.2 34.6 138.4 35.5 138.5 36.4C138.7 38.6 138.8 40.8 138.8 43C138.8 50.1 138.8 57.1 138.8 64.2C138.8 65.6 138.7 67 138.5 68.4C138.4 69.5 138.1 70.6 137.7 71.7C137.5 72.5 137 73.2 136.5 73.9C136 74.5 135.4 75.1 134.7 75.5C133.9 75.9 133.1 76.3 132.2 76.5C130.9 76.9 129.7 77.1 128.4 77.2C125.8 77.4 123.3 77.5 120.8 77.5C112.7 77.5 104.5 77.5 96.4 77.4C94.4 77.4 92.5 77.3 90.5 77.1C89.4 77 88.2 76.6 87.1 76.3C86.5 76.1 85.8 75.8 85.3 75.5C84.6 75 84 74.5 83.5 73.9C83.1 73.4 82.8 72.9 82.5 72.3C82.2 71.6 82 70.9 81.8 70.2C81.6 69.2 81.5 68.2 81.4 67.3C81.3 66.2 81.2 65.2 81.2 64.2C81.2 60.3 81.2 56.3 81.2 52.4Z';
    const head = (x) => `<g transform="translate(${x} 0)"><path d="${HEAD}" transform="translate(0 6)" fill="#000" opacity="${c('.22', '.5')}" filter="url(#rks1)"/><path d="${HEAD}" fill="url(#rkhd)" stroke="${c('#c4c4c1', '#565658')}" stroke-width=".6"/><path d="M84 27Q86 17.4 97 16H123Q134 17.4 136 27" fill="none" stroke="${c('#fff', '#77777a')}" stroke-width="1.6" opacity=".8" filter="url(#rks2)"/><path d="${RIM}" transform="translate(0 -1.5)" fill="${c('#a9a9a6', '#000')}" opacity=".6"/><path d="${RIM}" fill="url(#rkrm)"/><path d="${INNER}" fill="url(#rkin)"/><g clip-path="url(#rkic)"><path d="M138.5 57.1C138.5 61.6 138.5 66 138.4 70.5C138.4 71.6 138.3 72.7 138.1 73.7C137.9 75 137.7 76.2 137.4 77.4C137.2 78.3 136.9 79.2 136.4 80.1C136.1 80.9 135.7 81.6 135.1 82.2C134.4 83 133.5 83.8 132.7 84.4C131.9 84.9 131.1 85.3 130.2 85.6C128.8 86 127.3 86.4 125.9 86.6C124.1 86.8 122.4 86.9 120.7 87C114.5 87 108.3 87 102.1 87C99.4 87 96.8 86.8 94.1 86.6C93 86.5 91.8 86.2 90.7 85.9C89.5 85.5 88.4 85 87.3 84.4C86.4 83.8 85.6 83.1 84.9 82.2C84.2 81.3 83.6 80.3 83.2 79.2C82.7 77.9 82.3 76.5 82.1 75.1C81.8 72.8 81.6 70.6 81.5 68.3C81.5 61.8 81.4 55.3 81.5 48.9C81.5 46.1 81.6 43.3 81.9 40.5C82 39 82.4 37.4 82.9 35.9C83.2 34.8 83.8 33.7 84.4 32.7C85 31.8 85.8 31 86.7 30.4C87.6 29.7 88.7 29.2 89.8 28.7C90.7 28.3 91.8 28.1 92.9 27.9C94.3 27.7 95.8 27.4 97.3 27.4C105.1 27.4 112.9 27.3 120.7 27.3C121.9 27.3 123.2 27.4 124.4 27.5C125.7 27.7 127 27.9 128.3 28.1C128.9 28.3 129.6 28.5 130.2 28.7C131.1 29.1 131.9 29.4 132.7 29.9C133.3 30.3 134 30.8 134.5 31.4C135.1 32 135.6 32.7 136 33.4C136.5 34.2 136.8 35.1 137.1 35.9C137.4 36.6 137.6 37.3 137.7 38C138 39.9 138.3 41.9 138.4 43.8C138.5 48.2 138.5 52.7 138.5 57.1Z" transform="translate(6.6 6.6) scale(.94)" fill="url(#rkbw)"/><path d="${INNER}" fill="none" stroke="#000" stroke-width="5" opacity="${c('.16', '.5')}" filter="url(#rks2)"/><path d="${INNER}" class="lit" fill="url(#rkis)" style="--k:1.5"/><g transform="matrix(0.93 0 0 0.891 110 56.1)"><circle r="29" fill="${c('#bdbdb8', '#141413')}"/><circle r="27.6" fill="url(#rkls)"/>${[-7.6, 7.6].map((i) => [-7.6, 7.6].map((j) => `<rect x="${i - 5}" y="${j - 5}" width="10" height="10" rx="1.4" fill="#e9d86a" stroke="#fbf6d8" stroke-width="1" opacity=".62"/>`).join('')).join('')}<circle r="27.6" fill="url(#rklv)"/><path d="M-22 -10A24 24 0 0 1 -4 -23.6Q-14 -17 -17 -4Z" fill="#fff" opacity=".6"/><g class="lit" style="--k:2.6"><circle r="29.2" fill="var(--lc)"/><circle r="29.2" fill="url(#rkhot)"/></g></g></g><path d="${INNER}" fill="none" stroke="${c('#a9a9a5', '#000')}" stroke-width=".6" opacity=".7"/></g>`;
    return `<defs>${BEAM}${g('rkhd', 79, 0, 141, 0, [0, c('#d9d9d6', '#3e3e40')], [.14, c('#f4f4f3', '#2b2b2c')], [.5, c('#fcfcfb', '#39393b')], [.86, c('#ededeb', '#222223')], [1, c('#c3c3c0', '#0d0d0e')])}${g('rkrm', 84, 28, 134, 92, [0, c('#fff', '#8e8e8c')], [.5, c('#f3f3f1', '#5f5f5e')], [1, c('#d6d6d3', '#3f3f3e')])}${g('rkin', 110, 28, 110, 90, [0, c('#b9b9b4', '#141413')], [.35, c('#d6d6d1', '#2c2b2a')], [1, c('#f0f0ed', '#504f4c')])}${g('rkbw', 110, 30, 110, 86, [0, c('#cbcbc6', '#1c1b1a')], [.6, c('#e6e6e2', '#33322f')], [1, c('#f2f2ef', '#494743')])}${g('rkpf', 62, 40, 158, 132, [0, c('#fafaf9', '#3a3a3b')], [.5, c('#ededeb', '#262627')], [1, c('#d6d6d3', '#151516')])}${g('rkbk', 81, 0, 139, 0, [0, c('#d6d6d3', '#1b1b1c')], [.16, c('#efefed', '#2f2f30')], [.5, c('#f7f7f6', '#373739')], [.84, c('#e9e9e6', '#262627')], [1, c('#c4c4c1', '#0e0e0f')])}${g('rkbd', 76, 0, 144, 0, [0, c('#c9c9c6', '#111112')], [.08, c('#efefed', '#434344')], [.14, c('#f4f4f2', '#2d2d2e')], [.5, c('#fbfbfa', '#343435')], [.86, c('#ededeb', '#28282a')], [.92, c('#e2e2df', '#3b3b3d')], [1, c('#bfbfbc', '#0c0c0d')])}${g('rktp', 76, 0, 144, 0, [0, c('#b4b4b0', '#0a0a0b')], [.12, c('#d2d2cf', '#232324')], [.2, c('#dededb', '#161617')], [.8, c('#d6d6d3', '#141415')], [.88, c('#e4e4e1', '#2a2a2b')], [1, c('#a9a9a5', '#050506')])}
      <radialGradient id="rkls" cx=".38" cy=".3" r=".85"><stop offset="0" stop-color="#f6f7f4"/><stop offset=".6" stop-color="#dfe2dd"/><stop offset="1" stop-color="#b4bab5"/></radialGradient><radialGradient id="rklv"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#eef0ec" stop-opacity=".62"/></radialGradient><radialGradient id="rkhot"><stop offset="0" stop-color="#fff"/><stop offset=".8" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity=".3"/></radialGradient><radialGradient id="rkis" gradientUnits="userSpaceOnUse" cx="110" cy="56" r="44"><stop offset=".4" stop-color="var(--lc)"/><stop offset="1" stop-color="var(--lc)" stop-opacity=".45"/></radialGradient><radialGradient id="rkaura"><stop offset=".22" stop-color="var(--lc)" stop-opacity=".9"/><stop offset=".52" stop-color="var(--lc)" stop-opacity=".34"/><stop offset=".8" stop-color="var(--lc)" stop-opacity=".08"/><stop offset="1" stop-color="var(--lc)" stop-opacity="0"/></radialGradient>
      <radialGradient id="rkdm" gradientUnits="userSpaceOnUse" cx="102" cy="164" r="34"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#f1f1f0"/><stop offset="1" stop-color="${c('#c2c2bf', '#9a9a98')}"/></radialGradient><filter id="rks1" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter><filter id="rks2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.3"/></filter><clipPath id="rkic"><path d="${INNER}"/></clipPath><clipPath id="rkfc"><circle cx="110" cy="84" r="49.3"/></clipPath></defs>
      <g transform="translate(11 0)"><circle cx="110" cy="91" r="55" fill="#000" opacity=".36" filter="url(#rks1)"/><circle class="lit" cx="42.1" cy="56" r="66" fill="url(#rkaura)" style="--k:.6"/><circle class="lit" cx="177.9" cy="56" r="66" fill="url(#rkaura)" style="--k:.6"/>
      <circle cx="110" cy="84" r="54.9" fill="${c('#d5d5d2', '#18181a')}" stroke="${c('#bcbcb9', '#4a4a4c')}" stroke-width=".6"/><path d="M64 60A52 52 0 0 1 156 60" fill="none" stroke="${c('#fff', '#5e5e60')}" stroke-width="2.4" filter="url(#rks2)"/><circle cx="110" cy="84" r="49.3" fill="url(#rkpf)" stroke="${c('#fff', '#4a4a4b')}" stroke-width=".7"/><g clip-path="url(#rkfc)"><path d="M76 74H144V150H76Z" fill="#000" opacity="${c('.2', '.55')}" filter="url(#rks1)"/>${[72, 148].map((x) => `<circle cx="${x}" cy="88" r="5" fill="${c('#a9a9a6', '#030303')}"/><path d="M${x - 4.4} 90.6A5 5 0 0 0 ${x + 4.4} 90.6" fill="none" stroke="${c('#fff', '#66666a')}" stroke-width=".9"/>`).join('')}</g>
      <circle cx="110" cy="109" r="16.7" fill="${c('#dcdcd9', '#1a1a1b')}" stroke="${c('#b4b4b0', '#565658')}" stroke-width=".6"/><circle cx="110" cy="111" r="11.6" fill="${c('#e9e9e6', '#242425')}" stroke="${c('#adada9', '#4c4c4d')}" stroke-width=".6"/><path d="M95.6 103L102 96" stroke="${c('#a9a9a6', '#59595b')}" stroke-width="1"/><circle cx="96.5" cy="97.4" r="3.2" fill="${c('#f5f5f3', '#2c2c2d')}" stroke="${c('#aaaaa6', '#59595a')}" stroke-width=".5"/><path d="M96.5 95.7L98 96.6V98.2L96.5 99.1L95 98.2V96.6Z" fill="${c('#8d8d89', '#000')}"/>
      ${[[71, 78], [142, 149]].map(([a, b]) => `<rect x="${a}" y="24" width="${b - a}" height="42" rx="3" fill="${c('#d9d9d6', '#1a1a1b')}" stroke="${c('#b4b4b1', '#4c4c4e')}" stroke-width=".6"/>`).join('')}<path d="${BLOCK}" fill="url(#rkbk)" stroke="${c('#c4c4c1', '#4a4a4c')}" stroke-width=".6"/><path d="M86 30Q110 27.6 134 30" fill="none" stroke="${c('#fff', '#7a7a7d')}" stroke-width="1.3" opacity=".8" filter="url(#rks2)"/>
      ${head(-67.9)}${head(67.9)}
      <path d="M75 116H145L143 154L133 166H87L77 154Z" transform="translate(0 5)" fill="#000" opacity="${c('.18', '.45')}" filter="url(#rks1)"/><path d="M76 145H144L136.4 166H83.6Z" fill="url(#rktp)"/><path d="M82.6 164.6H137.4L136.4 167.4H83.6Z" fill="${c('#a4a4a0', '#000')}"/><path d="${DOME}" fill="url(#rkdm)"/><path d="M92 170Q97 180 107 183.4" fill="none" stroke="#fff" stroke-width="2.4" opacity=".7" filter="url(#rks2)"/><path class="rk-eye" d="${DOME}"/>
      <path d="M81 114H139Q142.8 114.4 143 118L144 146.4H76L77 118Q77.2 114.4 81 114Z" fill="url(#rkbd)" stroke="${c('#c4c4c1', '#4a4a4c')}" stroke-width=".5"/><path d="M78 115.8Q80 115 83 115H137Q140 115 142 115.8" fill="none" stroke="${c('#fff', '#7d7d80')}" stroke-width="1"/><path d="M76 146.6H144" stroke="${c('#a9a9a5', '#000')}" stroke-width=".9"/>${S.logo(c('#9d9d99', '#a4a4a6'), 'translate(98 124.6) scale(.95)', 1.3)}${S.waves(110, 173, 25, '', 14)}</g>`;
  };
  // Solar Steplight, straight from the front, with the sizes of the data sheet (10.2 x 8.7 x 5.6 cm): solar panel on the sloping top, detector, lamp under the edge
  const STEP = (F, S) => {
    const w = F.a === '#ffffff', c = (a, b) => (w ? a : b), g = (id, x1, y1, x2, y2, ...st) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${st.map(([p, k]) => `<stop offset="${p}" stop-color="${k}"/>`).join('')}</linearGradient>`;
    const TOP = 'M20 15.5H200Q206.4 15.5 206.4 22V45.8C206 62 187 71.4 160.8 71.4H59.2C33 71.4 14 62 13.6 45.8V22Q13.6 15.5 20 15.5Z', BAND = 'M13.6 45.8C14 62 33 71.4 59.2 71.4H160.8C187 71.4 206 62 206.4 45.8V150.2C206 134 187 124.6 160.8 124.6H59.2C33 124.6 14 134 13.6 150.2Z', LOW = 'M13.6 150.2C14 134 33 124.6 59.2 124.6H160.8C187 124.6 206 134 206.4 150.2V174Q206.4 180.5 200 180.5H20Q13.6 180.5 13.6 174Z', HOLE = 'M18.2 151C18.6 136 36 126.6 60 126.6H160C184 126.6 201.4 136 201.8 151V170Q201.8 176 196 176H24Q18.2 176 18.2 170Z';
    return `<defs>${BEAM}${g('rksd', 13, 0, 207, 0, [0, c('#b9b9b7', '#161617')], [.05, c('#d9d9d7', '#48484a')], [.13, c('#f0f0ee', '#353537')], [.25, c('#f8f8f7', '#29292b')], [.75, c('#f4f4f2', '#28282a')], [.87, c('#e6e6e4', '#333335')], [.95, c('#cfcfcd', '#3a3a3c')], [1, c('#a9a9a7', '#0f0f10')])}${g('rktp', 0, 15, 0, 72, [0, c('#dfdfdd', '#232325')], [.7, c('#f1f1ef', '#2f2f31')], [1, c('#fdfdfc', '#434345')])}${g('rkpn', 40, 20, 170, 64, [0, '#3c3c41'], [.3, '#232327'], [.55, '#37373c'], [.75, '#1c1c1f'], [1, '#2b2b2f'])}${g('rkhl', 0, 126, 0, 176, [0, c('#a3a3a1', '#050505')], [.3, c('#cfcfcd', '#161617')], [1, c('#efefed', '#333335')])}${g('rkrm', 0, 124, 0, 181, [0, c('#e9e9e7', '#29292b')], [.8, c('#d3d3d1', '#1a1a1b')], [1, c('#bcbcba', '#3a3a3c')])}
      <linearGradient id="rkwl" gradientUnits="userSpaceOnUse" x1="0" y1="127" x2="0" y2="176"><stop offset="0" stop-color="#fff"/><stop offset=".2" stop-color="#fff" stop-opacity=".96"/><stop offset=".34" stop-color="var(--lc)" stop-opacity=".92"/><stop offset=".62" stop-color="var(--lc)" stop-opacity=".45"/><stop offset="1" stop-color="var(--lc)" stop-opacity=".12"/></linearGradient><radialGradient id="rkfall"><stop offset="0" stop-color="var(--lc)" stop-opacity=".8"/><stop offset=".5" stop-color="var(--lc)" stop-opacity=".28"/><stop offset="1" stop-color="var(--lc)" stop-opacity="0"/></radialGradient><radialGradient id="rkeyb" cx=".5" cy=".62" r=".6"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#e6eaec"/><stop offset=".85" stop-color="#b3babf"/><stop offset="1" stop-color="#7f868a"/></radialGradient><filter id="rks1" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter><filter id="rks2" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="1.8"/></filter><clipPath id="rkho"><path d="${HOLE}"/></clipPath></defs>
      <g transform="translate(10 0)"><rect x="16" y="22" width="188" height="166" rx="10" fill="#000" opacity=".4" filter="url(#rks1)"/><ellipse class="lit" cx="110" cy="176" rx="112" ry="34" fill="url(#rkfall)" style="--k:.95"/>
      <path d="${LOW}" fill="url(#rkrm)" stroke="${c('#c4c4c2', '#48484a')}" stroke-width=".6"/><path d="${HOLE}" fill="url(#rkhl)"/><g clip-path="url(#rkho)"><path d="M18 126H40V178H18ZM180 126H202V178H180Z" fill="#000" opacity="${c('.13', '.5')}" filter="url(#rks2)"/><path d="M12 120H208V148L190 139H30L12 148Z" fill="#000" opacity="${c('.24', '.5')}" filter="url(#rks2)"/><path d="M12 120H208V146L186 134.6H34L12 146Z" fill="${c('#e2e2dc', '#716f6b')}"/><path class="lit" d="${HOLE}" fill="url(#rkwl)" style="--k:1.9"/><path class="lit" d="M12 118H208V146L186 136H34L12 146Z" fill="#fff" filter="url(#rks2)" style="--k:4"/></g><path d="${HOLE}" fill="none" stroke="${c('#a4a4a2', '#000')}" stroke-width=".7"/>
      <path d="${BAND}" fill="url(#rksd)"/><path d="M14.4 144C18 131 36 124 59.2 124H160.8C184 124 202 131 205.6 144" fill="none" stroke="${c('#b4b4b2', '#59595b')}" stroke-width=".8"/><path d="${TOP}" fill="url(#rktp)" stroke="${c('#cfcfcd', '#48484a')}" stroke-width=".5"/><path d="M13.8 47C15 62.6 33.4 72.2 59.2 72.2H160.8C186.6 72.2 205 62.6 206.2 47" fill="none" stroke="${c('#c9c9c7', '#050505')}" stroke-width="1"/><path d="M13.8 45.8C15 61.6 33.4 71 59.2 71H160.8C186.6 71 205 61.6 206.2 45.8" fill="none" stroke="${c('#fff', '#78787b')}" stroke-width=".8"/>
      <rect x="34" y="20.3" width="152" height="43.8" rx="1.6" fill="url(#rkpn)" stroke="${c('#fbfbfa', '#0a0a0a')}" stroke-width="1.8"/><path d="${Array.from({ length: 37 }, (_, i) => `M${38 + i * 4} 21.6V62.8`).join('')}" stroke="#a9a49a" stroke-width=".38" opacity=".62"/><path d="M35 23.2H185M35 61.4H185" stroke="#a9a49a" stroke-width=".5" opacity=".6"/><path d="M96 21H128L104 63.4H72Z" fill="#fff" opacity=".07"/>
      <g transform="translate(110 98) scale(1.86)"><circle r="8.5" fill="${c('#8c8c8a', '#000')}"/><path d="M-6 6A8.5 8.5 0 0 0 8.4 1" fill="none" stroke="${c('#fff', '#58585a')}" stroke-width=".7"/><circle r="7.6" fill="url(#rkeyb)"/><path d="M-6.8 -2.6Q-3.4 -1.4 -2.6 -7M-7.3 1.6Q-3 1 -2.2 -1.6Q0 -3.6 2.6 -2Q5.4 -2.6 5.4 -5M-2.2 -1.6L-2.6 -7M2.6 -2L2.4 -7M-5.6 4.8Q-2.4 3.6 -2.6 .2M-2 7.2Q-.4 4.8 -2.4 3M3.4 6.6Q1.6 4.4 3 2.4Q5.6 2.4 7.4 1.4M3 2.4Q3.8 0 2.6 -2M-2.4 3Q.4 4 3 2.4" fill="none" stroke="#98a2a8" stroke-width=".45" opacity=".8"/><path d="M-4.6 -4.4A6.4 6.4 0 0 1 1 -6.2Q-2.6 -4.4 -4.4 -1.6Z" fill="#fff" opacity=".85"/><circle class="rk-eye" r="7.6"/></g>${S.waves(110, 98, 19)}</g>`;
  };
  const lin = (id, x1, y1, x2, y2, ...st) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${st.map(([p, k, o = 1]) => `<stop offset="${p}" stop-color="${k}" stop-opacity="${o}"/>`).join('')}</linearGradient>`;
  // Solar Pathlight, 426 x 110 mm: straight from the front: detector in the cap, clear window with the lamp above it, name on the pole
  const PATHSUN = (F, S) => {
    const CAP = 'M71.6 16.6Q72.2 14.7 74.8 14.5Q120 12.4 165.2 14.5Q167.8 14.7 168.4 16.6L173.6 45.4Q174 46.8 173.6 48.6L172.6 50.4H67.4L66.4 48.6Q66 46.8 66.4 45.4Z', GLASS = 'M70.6 51H169.4L145.8 91.4Q143.6 95 139.2 95H100.8Q96.4 95 94.2 91.4Z', POLE = 'M98 100H142V421.4L152.6 431.4Q153.4 434 150 434H90Q86.6 434 87.4 431.4L98 421.4Z';
    return `<defs>${BEAM}${lin('rkqc', 66, 0, 174, 0, [0, '#1a1a1c'], [.08, '#3b3b3e'], [.3, '#2f2f32'], [.62, '#434347'], [.85, '#2a2a2c'], [1, '#111112'])}${lin('rkqp', 98, 0, 142, 0, [0, '#0f0f10'], [.12, '#262628'], [.36, '#2d2d2f'], [.58, '#59595d'], [.68, '#4c4c50'], [.86, '#232325'], [1, '#0c0c0d'])}${lin('rkqg', 0, 50, 0, 95, [0, '#5e676d', .75], [.3, '#a9b4bb', .5], [1, '#d5dde2', .62])}${lin('rkqw', 0, 50, 0, 96, [0, '#fff'], [.35, 'var(--lc)'], [.75, 'var(--lc)'], [1, '#fff'])}<radialGradient id="rkqb" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><radialGradient id="rkqa"><stop offset=".2" stop-color="var(--lc)" stop-opacity=".85"/><stop offset=".55" stop-color="var(--lc)" stop-opacity=".3"/><stop offset="1" stop-color="var(--lc)" stop-opacity="0"/></radialGradient><radialGradient id="rkql" cx=".42" cy=".34" r=".72"><stop offset="0" stop-color="#fbfdfe"/><stop offset=".5" stop-color="#ccd6dd"/><stop offset="1" stop-color="#8494a0"/></radialGradient><filter id="rkqs" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3.4"/></filter><filter id="rkqt" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.4"/></filter><clipPath id="rkqi"><path d="${GLASS}"/></clipPath><clipPath id="rkqk"><path d="${CAP}"/></clipPath></defs><g transform="translate(66.5 3) scale(.446)">
      <ellipse class="lit" cx="120" cy="80" rx="200" ry="136" fill="url(#rkqa)" style="--k:.95"/><ellipse class="lit" cx="120" cy="431" rx="236" ry="20" fill="url(#rkqa)" style="--k:.8"/><ellipse cx="122" cy="433" rx="52" ry="6" fill="#000" opacity=".45" filter="url(#rkqs)"/>
      <path d="${POLE}" transform="translate(2 3)" fill="#000" opacity=".4" filter="url(#rkqs)"/><path d="${POLE}" fill="url(#rkqp)"/><path d="M98 421.4H142L152.6 431.4Q153.4 434 150 434H90Q86.6 434 87.4 431.4Z" fill="url(#rkqc)"/><path d="M98.7 100V421.6L88 431.6M141.3 100V421.6L152 431.6" fill="none" stroke="#66666b" stroke-width="1.2" opacity=".75"/><path d="M98.6 421.4H141.4" stroke="#000" stroke-width="1.4" opacity=".7"/><path d="M99 423.2H141" stroke="#77777c" stroke-width="1" opacity=".6"/>${S.logo('#c3c4c6', 'translate(108.6 382) scale(.9)', 1.3)}<path class="lit" d="M98 100H142V170H98Z" fill="url(#rkbeam)" style="--k:.6"/>
      <path d="${CAP}" transform="translate(1.5 5)" fill="#000" opacity=".4" filter="url(#rkqs)"/><path d="M68.4 50H171.6L146.6 93.6Q144.6 97.6 143.6 102H96.4Q95.4 97.6 93.4 93.6Z" fill="#1b1b1d" stroke="#47474a" stroke-width=".6"/><path d="M95.4 97.4H144.6" stroke="#57575b" stroke-width=".8"/><path d="M96.4 101.4H143.6" stroke="#000" stroke-width=".9"/>
      <path d="${GLASS}" fill="#878f95"/><path d="${GLASS}" fill="url(#rkqg)"/><g clip-path="url(#rkqi)"><path d="M78 95L70 50H86L104 95ZM162 95L170 50H154L136 95Z" fill="#30363a" opacity=".34" filter="url(#rkqt)"/><ellipse cx="120" cy="51" rx="44" ry="3.6" fill="#232527"/><ellipse cx="120" cy="52" rx="10" ry="2.4" fill="#e8dfae"/><ellipse cx="120" cy="96" rx="24" ry="5.4" fill="#3b4145" opacity=".7"/><path d="M84 52L103 88" stroke="#fff" stroke-width="4" opacity=".34" filter="url(#rkqt)"/>
      <path class="lit" d="${GLASS}" fill="url(#rkqw)" style="--k:1.5"/><path class="lit" d="M106 50H134Q124 70 136 96H104Q116 70 106 50Z" fill="#fff" filter="url(#rkqs)" style="--k:2"/><ellipse class="lit" cx="120" cy="52" rx="34" ry="9" fill="url(#rkqb)" style="--k:2.4"/><ellipse class="lit" cx="120" cy="93" rx="30" ry="8" fill="url(#rkqb)" style="--k:1.8"/></g><path d="${GLASS}" fill="none" stroke="#0c0c0d" stroke-width="1.1"/>
      <path d="${CAP}" fill="url(#rkqc)"/><g clip-path="url(#rkqk)"><path d="M66 45.6H174" stroke="#626266" stroke-width=".9"/><path d="M66 47.4H174V52H66Z" fill="#000" opacity=".5"/><path d="M74 16.6Q120 14.2 166 16.6" fill="none" stroke="#8b8b90" stroke-width="1.5" opacity=".85" filter="url(#rkqt)"/><path class="lit" d="M92 51Q120 34 148 51Z" fill="var(--lc)" filter="url(#rkqs)" style="--k:.7"/></g><path d="${CAP}" fill="none" stroke="#4c4c50" stroke-width=".6"/>
      <circle cx="120" cy="32" r="11.4" fill="#070708"/><path d="M109.4 35.6A11.2 11.2 0 0 0 130.6 35.6" fill="none" stroke="#6b6b70" stroke-width=".8"/><circle cx="120" cy="31.6" r="10" fill="url(#rkql)"/><path d="M116.6 22.4V40.8M120 21.8V41.4M123.4 22.4V40.8M111 28H129M110.2 32H129.8M111 36H129" stroke="#8fa0ac" stroke-width=".5" opacity=".65"/><path d="M112.8 29A8 8 0 0 1 119 23.8" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" opacity=".9"/><circle class="rk-eye" cx="120" cy="31.6" r="10"/>${S.waves(120, 31.6, 22)}</g>`;
  };
  // Pathlight Battery, 430 x 105 mm: sloping cap, clear glass with a cone of light in it, detector and button on the pole, turned foot
  const PATHBAT = (F, S) => {
    const CAP = 'M95 9Q97.4 6.2 101 6H139Q142.6 6.2 145 9L170.6 33.4Q173.4 36.4 172.6 40.4L170.4 45.6Q169.8 47 168 47H72Q70.2 47 69.6 45.6L67.4 40.4Q66.6 36.4 69.4 33.4Z', GLASS = 'M72.4 47H167.6L144.6 87.6Q142.2 91.6 137.6 91.6H102.4Q97.8 91.6 95.4 87.6Z', POLE = 'M97.2 97H142.8V421H97.2Z', FOOT = 'M97.2 421H142.8Q149 424.4 152.8 432.4V435Q152.8 436.6 151 436.6H89Q87.2 436.6 87.2 435V432.4Q91 424.4 97.2 421Z';
    return `<defs>${BEAM}${lin('rkqc', 66, 0, 174, 0, [0, '#1b1b1d'], [.2, '#313134'], [.36, '#4a4a4e'], [.5, '#1d1d1f'], [.7, '#101011'], [.84, '#2c2c2f'], [1, '#0d0d0e'])}${lin('rkqv', 0, 6, 0, 47, [0, '#000', .5], [.2, '#000', 0], [.72, '#000', .1], [.8, '#fff', .16], [.88, '#000', .3], [1, '#000', .6])}${lin('rkqp', 97, 0, 143, 0, [0, '#0c0c0d'], [.1, '#1c1c1e'], [.24, '#5a5a5e'], [.34, '#2c2c2e'], [.56, '#131314'], [.78, '#39393c'], [.92, '#2b2b2e'], [1, '#0f0f10'])}${lin('rkqf', 87, 0, 153, 0, [0, '#1a1a1b'], [.2, '#6e6e72'], [.42, '#38383a'], [.62, '#77777b'], [.85, '#3b3b3d'], [1, '#141415'])}${lin('rkqg', 0, 47, 0, 92, [0, '#59626a', .8], [.3, '#a5b0b7', .55], [1, '#dfe6ea', .7])}${lin('rkqn', 106, 0, 134, 0, [0, '#dfe5e9', .5], [.4, '#fff', .95], [.62, '#c4ccd2', .85], [1, '#e6ebee', .5])}${lin('rkqw', 0, 47, 0, 92, [0, '#fff'], [.35, 'var(--lc)'], [.75, 'var(--lc)'], [1, '#fff'])}<radialGradient id="rkqa"><stop offset=".2" stop-color="var(--lc)" stop-opacity=".85"/><stop offset=".55" stop-color="var(--lc)" stop-opacity=".3"/><stop offset="1" stop-color="var(--lc)" stop-opacity="0"/></radialGradient><radialGradient id="rkql" cx=".42" cy=".34" r=".72"><stop offset="0" stop-color="#fbfdfe"/><stop offset=".5" stop-color="#ccd2da"/><stop offset="1" stop-color="#868f9b"/></radialGradient><filter id="rkqs" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3.4"/></filter><filter id="rkqt" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.4"/></filter><clipPath id="rkqi"><path d="${GLASS}"/></clipPath></defs><g transform="translate(67.2 3) scale(.44)">
      <ellipse class="lit" cx="120" cy="72" rx="205" ry="138" fill="url(#rkqa)" style="--k:.95"/><ellipse class="lit" cx="120" cy="434" rx="240" ry="20" fill="url(#rkqa)" style="--k:.8"/><ellipse cx="122" cy="435" rx="52" ry="6" fill="#000" opacity=".45" filter="url(#rkqs)"/>
      <path d="${POLE}" transform="translate(2 3)" fill="#000" opacity=".4" filter="url(#rkqs)"/><path d="${POLE}" fill="url(#rkqp)"/><path d="M97.8 97V421M142.2 97V421" stroke="#66666b" stroke-width="1.1" opacity=".75"/><path d="${FOOT}" fill="url(#rkqf)" stroke="#2b2b2d" stroke-width=".8"/><path d="M97.2 421.4H142.8" stroke="#000" stroke-width="1.6" opacity=".8"/><path d="M87.8 433.4H152.2" stroke="#000" stroke-width="1.4" opacity=".6"/>${S.logo('#c3c4c6', 'translate(107.3 383.5) scale(1)', 1.2)}<path class="lit" d="M97.2 97H142.8V175H97.2Z" fill="url(#rkbeam)" style="--k:.5"/>
      <path d="M69 46H171L144 93.6Q143 95.4 143 98H97Q97 95.4 96 93.6Z" fill="#161617" stroke="#4c4c50" stroke-width=".7"/><path d="M97 98.4H143" stroke="#000" stroke-width="1.2"/><path d="M98 95.6H142" stroke="#66666b" stroke-width=".9"/>
      <path d="${GLASS}" fill="#7f878d"/><path d="${GLASS}" fill="url(#rkqg)"/><g clip-path="url(#rkqi)"><path d="M72 47H90L108 92H96ZM168 47H150L132 92H144Z" fill="#30363a" opacity=".3" filter="url(#rkqt)"/><path d="M104 47H136L122 56.6Q120 57.8 118 56.6Z" fill="#6c757c" opacity=".8"/><path d="M106.6 92L117.8 62.4H122.2L133.4 92Z" fill="url(#rkqn)" stroke="#8d979f" stroke-width=".5"/><path d="M83 50L102 86" stroke="#fff" stroke-width="4" opacity=".4" filter="url(#rkqt)"/>
      <path class="lit" d="${GLASS}" fill="url(#rkqw)" style="--k:1.5"/><path class="lit" d="M104 46H136Q123 68 138 93H102Q117 68 104 46Z" fill="#fff" filter="url(#rkqt)" style="--k:2.4"/></g><path d="${GLASS}" fill="none" stroke="#0c0c0d" stroke-width="1.1"/>
      <path d="${CAP}" fill="url(#rkqc)"/><path d="${CAP}" fill="url(#rkqv)" stroke="#4c4c50" stroke-width=".7"/><path d="M99 8.4Q120 7 141 8.4" fill="none" stroke="#a0a0a5" stroke-width="1.3" opacity=".7" filter="url(#rkqt)"/><path d="M69.6 38.6Q120 41.8 170.4 38.6" fill="none" stroke="#8b8b90" stroke-width="1.2" opacity=".6"/>
      <rect x="104.4" y="107" width="31.2" height="41" rx="4.6" fill="#0c0c0d" stroke="#47474a" stroke-width=".8"/><path d="M109 147.4H131Q134.8 147 135 143" fill="none" stroke="#8a8a8f" stroke-width=".8" opacity=".8"/><circle cx="120" cy="124.5" r="11.6" fill="#77777c"/><circle cx="120" cy="124.9" r="10.9" fill="#19191a"/><circle cx="120" cy="124.5" r="10" fill="url(#rkql)"/><path d="M116.6 115.3V133.7M120 114.7V134.3M123.4 115.3V133.7M111 121H129M110.2 125H129.8M111 129H129" stroke="#8fa0ac" stroke-width=".5" opacity=".65"/><path d="M112.8 121.9A8 8 0 0 1 119 116.7" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" opacity=".9"/><circle cx="120" cy="160.8" r="6.3" fill="#151516" stroke="#000" stroke-width="1"/><path d="M114.2 163A6.3 6.3 0 0 0 125.8 163" fill="none" stroke="#8a8a8f" stroke-width=".9"/>
      <circle class="rk-eye" cx="120" cy="124.5" r="10"/>${S.waves(120, 124.5, 20)}</g>`;
  };
  // A19 Smart LED Bulb, 63 x 110.5 mm: milky dome of .4 of the height, white neck, E26 cap with a blue tip
  const A19 = (F, S) => {
    const dome = 'M74.4 82.3A51 51 0 1 1 165.6 82.3Z', neck = 'M74.4 82.3H165.6L152.5 107.5Q147.4 117.5 147.4 127V142.4H92.6V127Q92.6 117.5 87.5 107.5Z', cap = `M98.9 147.5H141.1V156.5${[0, 1, 2, 3].map((k) => `Q138.9 ${158.5 + k * 5.2} 141.3 ${160.5 + k * 5.2}T${k < 3 ? 141.1 : 137.5} ${161.7 + k * 5.2}`).join('')}Q136 184.2 129 184.2H111Q104 184.2 102.5 178.5${[3, 2, 1, 0].map((k) => `Q101.1 ${161.5 + k * 5.2} 98.7 ${159.8 + k * 5.2}T98.9 ${157 + k * 5.2}`).join('')}Z`;
    return `<defs>${BEAM}<radialGradient id="rkfrost" cx=".5" cy=".5" r=".62"><stop offset="0" stop-color="#f3f0eb"/><stop offset=".5" stop-color="#e9e5df"/><stop offset=".82" stop-color="#d3ccc4"/><stop offset="1" stop-color="#b3aba2"/></radialGradient><radialGradient id="rkwarm" cx=".5" cy=".52" r=".6"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#fffaf2"/><stop offset=".78" stop-color="#ffe9cc"/><stop offset="1" stop-color="var(--lc)"/></radialGradient>${lin('rkneck', 88, 0, 152, 0, [0, '#c9ccce'], [.2, '#eceeef'], [.5, '#fdfdfd'], [.78, '#f3f4f4'], [1, '#d3d6d8'])}${lin('rkcap', 99, 0, 141, 0, [0, '#4a4d4c'], [.12, '#6d706e'], [.3, '#4a4c4b'], [.48, '#b9bab8'], [.6, '#f4f4f2'], [.72, '#a5a7a5'], [.86, '#4d504f'], [1, '#33353a'])}${lin('rktip', 0, 184, 0, 192, [0, '#0a66a0'], [.3, '#0d7cbd'], [1, '#0a5f95'])}${lin('rkfade', 0, 142, 0, 148, [0, '#b3b6b8'], [1, '#dadcdd'])}<filter id="rkab" x="-40%" y="-300%" width="180%" height="700%"><feGaussianBlur stdDeviation="2.5"/></filter></defs>
      <ellipse cx="116" cy="192" rx="32" ry="2.6" fill="#000" opacity=".3" filter="url(#rkab)"/><circle class="lit" cx="120" cy="60" r="104" fill="url(#rkbulb)" style="--k:.62"/>
      <path d="M107 184H133L128.8 190.2Q120 192.6 111.4 190.2Z" fill="url(#rktip)"/><path d="${cap}" fill="url(#rkcap)" stroke="#2c2e2f" stroke-width=".5"/>${[0, 1, 2, 3].map((k) => `<path d="M99.5 ${158.4 + k * 5.2}Q120 ${158.9 + k * 5.2} 140.5 ${157 + k * 5.2}" fill="none" stroke="#1d1f20" stroke-width="1.7" opacity=".62"/><path d="M99.3 ${160.7 + k * 5.2}Q120 ${161.2 + k * 5.2} 140.7 ${159.4 + k * 5.2}" fill="none" stroke="#fff" stroke-width="1" opacity=".5"/>`).join('')}<path d="M103 179.5Q120 181 137 179.5" fill="none" stroke="#1d1f20" stroke-width="1" opacity=".5"/><path d="M99 148.3H141" stroke="#222" stroke-width="1" opacity=".5"/>
      <path d="M92.6 142.4H147.4L141.5 147.7H98.5Z" fill="url(#rkfade)" stroke="#a4a7a9" stroke-width=".3"/><path d="${neck}" fill="url(#rkneck)" stroke="#b9bdc0" stroke-width=".5"/><path d="M92.8 142H147.2" stroke="#fff" stroke-width=".8"/>
      <path d="${dome}" fill="url(#rkfrost)" stroke="#beb7ae" stroke-width=".5"/><path class="lit" d="${dome}" fill="url(#rkwarm)"/><path d="M147.5 20.5Q161 31 166 48L155.5 54.5Q151 40 141.5 31.5Z" fill="#fff" opacity=".55"/><path d="M74.6 82.3H165.4" stroke="#a89f95" stroke-width=".6" opacity=".7"/><path d="M75.2 83.2H164.8" stroke="#fff" stroke-width=".8"/>
      ${S.logo('#b4b8bb', 'translate(115.6 109) rotate(-90) scale(.8)', 1.3)}`;
  };
  const RINGS = {
    ring_pathlight: { n: 'Pathlight Battery', kind: 'garden_spotlight', f: ['black'], cls: 'rkr', draw: (F, S) => PATHBAT(F, S) },
    ring_pathlight_solar: { n: 'Solar Pathlight', kind: 'garden_spotlight', f: ['black'], cls: 'rkr', draw: (F, S) => PATHSUN(F, S) },
    ring_steplight: { n: 'Solar Steplight', kind: 'garden_spotlight', f: ['black', 'white'], cls: 'rkr', draw: STEP },
    ring_spotlight: { n: 'Smart Lighting Spotlight Battery', kind: 'garden_spotlight', f: ['black', 'white'], cls: 'rkr', draw: SPOT },
    ring_floodlight: { n: 'Smart Lighting Floodlight Wired', kind: 'garden_spotlight', f: ['black', 'white'], cls: 'rkr', draw: FLOOD },
    ring_a19: { n: 'A19 Smart LED Bulb', kind: 'light_bulb', f: ['white'], cls: 'rkr', draw: A19 },
  };
  const RING_CSS = RK.css + `.rk-eye{fill:#35b4ff;opacity:0;transition:opacity .4s}.moving .rk-eye{opacity:.8;animation:rkpulse .8s infinite}.moving .rk-w{opacity:.65;animation:rkwave 1.5s ease-out infinite}`;

  class ApplianceLightCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'power energy', entity: 'light:main|light+one;light+one',
      };
    }

    // config exposée sous le nom standard : card-mod (findConfig) lit node.config / node._config

    get _config() { return this._c; }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { show_status: true, show_controls: true, show_brightness: true, show_power: true, show_energy: true, show_button_labels: true, follow_light_color: true, ...c };
      this._built = false; this._lastLc = null;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    // libellé perso (option labels) sinon traduction
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass.states[id]; }
    // entity_bulb : ampoule qui règle la luminosité et la couleur quand `entity` (relais, interrupteur) allume et éteint
    _lt() { return this._c.entity_bulb || this._c.entity; }
    _num(id) { return window.applianceNum(this._st(id)); }
    _unit(id, d) { const s = this._st(id); return (s && s.attributes && s.attributes.unit_of_measurement) || d; }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const color = this.kind === 'color_bulb', cfgImg = String(this._c.image || '').trim(), imgOn = String(this._c.image_on || '').trim(), imgOff = String(this._c.image_off || '').trim();
      // image_on / image_off : deux photos distinctes ; la photo « allumée » apparaît en fondu selon la luminosité (l'une des deux peut retomber sur `image`)
      const lamp = LAMPS.find((m) => m.kind === this.kind && m.value === this._c.model);
      const pair = !!(imgOn || imgOff), hue = !pair && !cfgImg ? (Object.hasOwn(HUE, this._c.model) && HUE[this._c.model]) : null;
      const ring = !imgOn && !imgOff && !cfgImg && RINGS[this._c.model] && RINGS[this._c.model].kind === this.kind ? RINGS[this._c.model] : null; this._ring = ring;
      const img = pair ? (imgOff || cfgImg || imgOn) : cfgImg || (hue ? hue.off : this.kind === 'ceiling_globe' ? GLOBE_IMG : '');
      root.innerHTML = `<style>${CSS}${ring ? RING_CSS : ''}</style><ha-card>
        <div class="head"><div class="title" id="lttitle"></div><div class="badge" id="ltbadge"></div></div>
        <div class="stage${img && this._c.image_background !== true ? ' ph' : this.kind === 'ceiling_spot' ? ' ceil' : ''}">${img ? `<div class="uph${pair ? ' pair' : ''}${hue ? ' hue' : ''}"><div class="glow"></div>${hue ? '<div class="hw' + (hue.fil ? ' fil' : '') + '" style="--m:url(' + hue.mask + ')' + (hue.fil ? ';--f:url(' + hue.fil + ');--h:url(' + hue.halo + ')' : '') + '"><div class="hb"><i></i></div>' : ''}<img class="off" draggable="false" src="${esc(img)}" alt="${esc(this._c.name || this._t(this.kind))}">${hue ? '<div class="hl"></div><div class="hg"></div>' + (hue.fil ? '<div class="hh"></div><div class="hf"></div>' : '') + '</div>' : ''}${pair ? `<img class="on" draggable="false" src="${esc(imgOn || cfgImg || imgOff)}" alt="">` : ''}</div>` : ring ? RK.svg(this._c.name || this._t(this.kind), ring, this._c.finish) : `<svg viewBox="0 0 200 180" role="img" aria-label="${esc(this._c.name || this._t(this.kind))}">${DEFS}${lamp ? hueLamp(lamp) : SVGS[this.kind](this._c)}</svg>`}<div class="sb" id="ltsb"><input class="bs" id="ltbs" type="range" min="0" max="100" step="1"><span class="sv" id="ltsv"></span></div></div>
        <div class="ctl" id="ltctl">
          <button data-a="on"><ha-icon icon="mdi:lightbulb-on"></ha-icon><span></span></button>
          <button data-a="color" class="hide"><ha-icon icon="mdi:palette"></ha-icon><span></span></button>
          <button data-a="off"><ha-icon icon="mdi:lightbulb-off-outline"></ha-icon><span></span></button>
        </div>
        <div class="pal" id="ltpal"></div>
        <div class="tiles">${[['brightness', 'mdi:brightness-6'], ['power', 'mdi:flash'], ['energy', 'mdi:lightning-bolt-circle']].map(([k, ic]) =>
          `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      // illustration : tap_action / hold_action (appui long 0,5 s) ; par défaut, la fiche de l'entité
      const stage = root.querySelector('.stage'), stop = () => clearTimeout(this._holdTimer);
      // le curseur ne déclenche ni tap_action ni hold_action de la scène
      for (const ev of ['click', 'pointerdown']) root.getElementById('ltsb').addEventListener(ev, (e) => e.stopPropagation());
      stage.addEventListener('click', () => {
        if (this._held) { this._held = false; return; } // clic qui suit un appui long : ignoré
        if (this._c.tap_action) this._run(this._c.tap_action); else this._more(this._c.entity);
      });
      stage.addEventListener('pointerdown', (ev) => {
        this._held = false;
        if (!this._c.hold_action || (ev.button != null && ev.button > 0)) return;
        stop();
        this._holdTimer = setTimeout(() => { this._held = true; window.__acOnRelease(ev, () => this._run(this._c.hold_action)); }, 500);
      });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach((t) => stage.addEventListener(t, stop));
      stage.addEventListener('contextmenu', (ev) => { if (this._c.hold_action) ev.preventDefault(); });
      root.querySelectorAll('.ctl button').forEach((b) => b.addEventListener('click', () => this._action(b.dataset.a)));
      root.getElementById('ltpal').addEventListener('click', (e) => {
        const b = e.target.closest('button[data-sw]'); if (!b || !this._hass || !this._lt()) return;
        const [kind, v] = b.dataset.sw.split(':'), data = { entity_id: this._lt() };
        if (kind === 'k') data.color_temp_kelvin = Number(v); else data.rgb_color = v.split(',').map(Number);
        this._hass.callService('light', 'turn_on', data);
        this._palOpen = false; this._render();
      });
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const k = el.dataset.k; this._more(k === 'brightness' ? this._lt() : this._c[`entity_${k}`]);
      }));
      // curseur de luminosité : la valeur suit le doigt, l'appel part au relâchement (0 = éteindre)
      const bs = root.getElementById('ltbs');
      bs.addEventListener('input', () => { this._sliding = true; root.getElementById('ltsv').textContent = `${bs.value} %`; });
      bs.addEventListener('change', () => {
        const v = Number(bs.value), h = this._hass, id = this._lt();
        this._sliding = false;
        if (!h || !id) return;
        h.callService('light', v > 0 ? 'turn_on' : 'turn_off', v > 0 ? { entity_id: id, brightness_pct: v } : { entity_id: id });
      });
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    // action standard Home Assistant : more-info / toggle / none gérés ici,
    // le reste (navigate, url, perform-action…) confié à Home Assistant via l'événement hass-action
    _run(a0) {
      // confirmation (option HA standard) : fenêtre Annuler / OK avant l'action, retirée ensuite pour ne pas être redemandée par Home Assistant
      const a = a0 && typeof a0 === 'object' && a0.confirmation ? { ...a0, confirmation: undefined } : a0;
      if (window.applianceConfirm) { window.applianceConfirm(this, a0, () => this._run1(a)); return; }
      this._run1(a);
    }
    _run1(a) {
      const c = this._c;
      const type = typeof a === 'string' ? a : a && a.action;
      if (!type || type === 'none' || !this._hass) return;
      if (type === 'more-info') { this._more((a && a.entity) || c.entity); return; }
      if (type === 'toggle' && c.entity) {
        // service adapté au domaine (verrou, scène, script, bouton, cover…), défini dans editor-labels
        if (window.applianceToggle) { window.applianceToggle(this._hass, c.entity); return; }
        const d = c.entity.split('.')[0];
        this._hass.callService(['light', 'switch', 'input_boolean', 'fan'].includes(d) ? d : 'homeassistant', 'toggle', { entity_id: c.entity });
        return;
      }
      this.dispatchEvent(new CustomEvent('hass-action', { detail: { config: { entity: c.entity, tap_action: typeof a === 'string' ? { action: a } : a }, action: 'tap' }, bubbles: true, composed: true }));
    }

    _action(a) {
      const c = this._c, h = this._hass; if (!h || !c.entity) return;
      const d = c.entity.split('.')[0];
      if (a === 'color' && c.color_palette === true) { this._palOpen = !this._palOpen; this._render(); return; } // ouvre ou ferme la palette
      if (a === 'color') {
        // couleur suivante de la liste (presets en configuration, sinon une palette de six teintes)
        const list = presetsOf(c);
        this._preset = ((this._preset ?? -1) + 1) % list.length;
        h.callService('light', 'turn_on', { entity_id: this._lt(), rgb_color: list[this._preset] });
        return;
      }
      if (d === 'light') {
        const data = { entity_id: c.entity };
        // allumage avec la couleur choisie dans la carte, si la carte ne suit pas la couleur de l'ampoule
        if (a === 'on' && c.follow_light_color === false && Array.isArray(c.color)) data.rgb_color = c.color;
        h.callService('light', a === 'on' ? 'turn_on' : 'turn_off', data);
      } else h.callService('homeassistant', a === 'on' ? 'turn_on' : 'turn_off', { entity_id: c.entity });
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card, K = KINDS[this.kind];
      const s = this._st(c.entity), a = (s && s.attributes) || {};
      // couleur, luminosité et modes viennent de l'ampoule (entity_bulb) si elle est configurée, sinon de l'entité principale
      const bs0 = c.entity_bulb && this._st(c.entity_bulb), la = bs0 ? bs0.attributes || {} : a, dl = (this._lt() || '').split('.')[0];
      const raw = s ? String(s.state) : '';
      const pw = this._num(c.entity_power);
      let st;
      if (s && /^(unavailable|unknown)$/.test(raw)) st = 'unavailable';
      else if (s) st = /^(on|true|1|home|open)$/i.test(raw) ? 'on' : 'off';
      else st = !isNaN(pw) ? (pw > Number(c.threshold ?? 1) ? 'on' : 'off') : 'unavailable';

      // couleur : celle de l'ampoule (RVB ou kelvins) si on la suit, sinon l'option color, sinon celle du luminaire
      let col = '';
      if (c.follow_light_color !== false) {
        // kelvins / mireds à null (lampe éteinte) : Number(null) = 0 donnerait un rouge-orangé pendant le fondu
        const pos = (v) => v != null && v !== '' && isFinite(Number(v)) && Number(v) > 0;
        const rgb = rgb3(la.rgb_color);
        if (rgb) col = `rgb(${rgb.join(',')})`;
        else if (pos(la.color_temp_kelvin)) col = kelvin(Number(la.color_temp_kelvin));
        else if (pos(la.color_temp)) col = kelvin(1e6 / Number(la.color_temp));
        // éteinte : on garde la dernière couleur connue de l'ampoule pour le fondu
        if (col) this._lastLc = col; else if (st !== 'on') col = this._lastLc || '';
      }
      col = col || cfgColor(c.color) || K.color;
      // luminosité réelle (tuile) ; plancher de 15 % seulement pour la lueur, pour qu'une lampe très tamisée reste visible
      const briReal = la.brightness != null && isFinite(Number(la.brightness)) ? Number(la.brightness) / 255 : 1;
      const bri = Math.max(0.15, briReal);
      const cycle = (this.kind === 'color_bulb' || this.kind === 'pool_spot') && st === 'on' && (c.color_cycle === true || /loop|rainbow|cycle|colou?r/i.test(String(la.effect || '')));
      card.className = `${st}${cycle ? ' cycle' : ''} ${c.animations === false ? 'noanim' : ''}${c.compact === true ? ' compact' : ''}`;
      if (this._ring) {
        const mv = this._st(c.entity_motion), seen = !!mv && /^(on|detected|true)$/i.test(String(mv.state));
        card.classList.toggle('moving', seen); card.classList.toggle('unknown', raw === 'unknown');
        window.applianceMarks(r.querySelector('.marks'), this._hass, [['lamp', c.entity], ['motion', c.entity_motion], ['timer', c.entity_duration], ['battery', c.entity_battery, RK.battery(this._hass, c)], ['tamper', c.entity_tamper], ['comm', c.entity_info]]);
      }
      card.style.setProperty('--lc', col);
      card.style.setProperty('--b', (st === 'on' ? bri : 0).toFixed(3));
      // photo perso : plafond de l'éclairage de la photo (image_max), plancher de l'éclairage de la photo allumée (image_min) et plafond de la lueur (glow_max), en % de la luminosité de la lampe
      const cap = (v) => (isFinite(Number(v)) && v !== '' && v !== null ? Math.max(0, Math.min(100, Number(v))) / 100 : 1);
      // ampoule Hue (model) : plancher par défaut plus clair, pour qu'une ampoule éteinte reste reconnaissable
      const imin = isFinite(Number(c.image_min)) && c.image_min !== '' && c.image_min !== null ? Math.max(0, Math.min(100, Number(c.image_min))) / 100 : HUE[String(c.model || '')] && !String(c.image || '').trim() ? 0.6 : 0;
      // image_min : plancher de l'éclairage de la photo, lampe allumée (même dimmée très bas) ET éteinte, pour qu'on la reconnaisse toujours
      card.style.setProperty('--pb', (st === 'on' ? Math.max(bri * cap(c.image_max), imin) : imin).toFixed(3));
      card.style.setProperty('--gb', (st === 'on' ? bri * cap(c.glow_max) : 0).toFixed(3));
      // sapin : guirlande d'une seule couleur si multicolor: false
      if (this.kind === 'christmas_tree') r.querySelectorAll('.xb').forEach((el, i) => {
        const multi = c.multicolor !== false, cc = multi ? el.getAttribute('fill') : col;
        el.style.fill = multi ? '' : col; el.style.filter = st === 'on' ? `drop-shadow(0 0 3px ${cc})` : 'none';
      });

      r.getElementById('lttitle').textContent = c.name || this._t(this.kind);
      const badge = r.getElementById('ltbadge'); badge.textContent = this._t(st); badge.style.display = c.show_status === false ? 'none' : '';
      const d = (c.entity || '').split('.')[0];
      const ctl = r.getElementById('ltctl');
      ctl.classList.toggle('hide', c.show_controls === false || !['light', 'switch', 'input_boolean'].includes(d));
      ctl.querySelectorAll('button').forEach((b) => {
        const k = b.dataset.a;
        const txt = this._l(k === 'on' ? 'turn_on' : k === 'off' ? 'turn_off' : 'color');
        const span = b.querySelector('span');
        span.textContent = txt;
        // icônes seules : libellé masqué, conservé en tooltip / accessibilité
        const icoOnly = c.show_button_labels === false;
        span.style.display = icoOnly ? 'none' : '';
        b.classList.toggle('ico', icoOnly);
        b.title = icoOnly ? txt : '';
        if (icoOnly) b.setAttribute('aria-label', txt); else b.removeAttribute('aria-label');
        b.classList.toggle('sel', k === 'on' ? st === 'on' && !cycle : k === 'off' ? st !== 'on' : cycle);
        if (k === 'color') {
          const m = modesOf(la), can = m.some((x) => ['hs', 'xy', 'rgb', 'rgbw', 'rgbww', 'color_temp'].includes(x)) || la.min_color_temp_kelvin != null;
          // bouton Couleur : ampoule couleur (défilement des teintes) ou, avec color_palette, toute lumière qui gère la couleur / le blanc réglable
          b.classList.toggle('hide', dl !== 'light' || !(c.color_palette === true ? can : (this.kind === 'color_bulb' || this.kind === 'pool_spot')));
          if (c.color_palette === true) b.classList.toggle('sel', !!this._palOpen);
        }
      });

      // palette de couleurs (option color_palette) : seulement pour une entité light qui gère la couleur ou le blanc réglable
      const pal = r.getElementById('ltpal');
      const rgbOk = modesOf(la).some((m) => ['hs', 'xy', 'rgb', 'rgbw', 'rgbww'].includes(m)), ctOk = modesOf(la).some((m) => ['color_temp', 'rgbw', 'rgbww'].includes(m)) || la.min_color_temp_kelvin != null;
      const showPal = c.color_palette === true && dl === 'light' && st !== 'unavailable' && (rgbOk || ctOk) && !!this._palOpen;
      pal.classList.toggle('on', showPal);
      if (showPal) {
        const list = presetsOf(c);
        const lo = Number(la.min_color_temp_kelvin) || 2000, hi = Number(la.max_color_temp_kelvin) || 6500;
        const WHITES = [[Math.max(lo, 2700), 'warm', 'rgb(255,167,87)'], [Math.min(Math.max(lo, 4000), hi), 'neutral', 'rgb(255,228,206)'], [Math.min(hi, 6500), 'cold', 'rgb(206,224,255)']];
        const html = (ctOk ? WHITES.map(([k, n, col]) => `<button type="button" style="--sw:${col}" data-sw="k:${k}" title="${esc(this._l('white_' + n))}" aria-label="${esc(this._l('white_' + n))}"></button>`).join('') : '')
          + (ctOk && rgbOk ? '<span class="sep"></span>' : '')
          + (rgbOk ? list.map((rgb) => `<button type="button" style="--sw:rgb(${rgb.join(',')})" data-sw="c:${rgb.join(',')}" aria-label="rgb(${rgb.join(',')})"></button>`).join('') : '');
        if (pal.dataset.h !== html) { pal.innerHTML = html; pal.dataset.h = html; }
      }
      const energy = this._num(c.entity_energy);
      // curseur : option brightness_slider (par défaut sur les spots encastrés), entité light réglable en intensité
      const modes = Array.isArray(la.supported_color_modes) ? la.supported_color_modes : [];
      const dimmable = dl === 'light' && (st !== 'unavailable' || this._ring) && (modes.some((m) => m !== 'onoff') || la.brightness != null);
      const slider = dimmable && (c.brightness_slider ?? this.kind === 'ceiling_spot') !== false;
      const pct = st === 'on' && isFinite(Number(la.brightness)) ? Math.max(1, Math.round(Number(la.brightness) / 2.55)) : 0;
      const V = {
        // a Ring light keeps its tile when it is off, so that the drawing does not move in a compact card
        brightness: [!slider && (this._ring ? dimmable : st === 'on' && isFinite(Number(la.brightness))), !this._ring || st === 'on' ? Math.round(briReal * 100) : st === 'off' ? 0 : '–', '%', 'show_brightness'],
        power: [c.entity_power, this._fmt(pw, pw < 10 ? 1 : 0), this._unit(c.entity_power, 'W'), 'show_power'],
        energy: [c.entity_energy, this._fmt(energy, 2), this._unit(c.entity_energy, 'kWh'), 'show_energy'],
      };
      const bs = r.getElementById('ltbs');
      const pos = ['left', 'right'].includes(c.slider_position) ? c.slider_position : 'bottom'; // emplacement : sous l'ampoule (défaut), à gauche ou à droite
      const stg = r.querySelector('.stage');
      stg.classList.toggle('hasbs', slider); stg.classList.toggle('sbl', pos === 'left'); stg.classList.toggle('sbr', pos === 'right');
      r.getElementById('ltsb').classList.toggle('dim', st !== 'on');
      if (slider && !this._sliding) { bs.value = String(pct); r.getElementById('ltsv').textContent = `${pct} %`; }
      bs.setAttribute('aria-label', this._l('brightness'));
      r.querySelectorAll('.tile:not(.extra)').forEach((el) => {
        const [show, val, unit, opt] = V[el.dataset.k];
        el.classList.toggle('hide', !show || c[opt] === false);
        el.querySelector('.lbl').textContent = this._l(el.dataset.k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
    }
  }

  const OWN = (kind) => Object.fromEntries(Object.entries(RINGS).filter(([, m]) => m.kind === kind)); // Ring models of one card
  /* ---- éditeur visuel ---- */
  class ApplianceLightCardEditor extends HTMLElement {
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
      const ent = (name, domain) => ({ name, selector: { entity: domain ? { domain } : {} } });
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      this._form.hass = this._hass;
      this._form.data = this._c;
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'labels', selector: { object: {} } },
        ...(LAMPS.some((m) => m.kind === this.kind) ? [{ name: 'model', selector: { select: { mode: 'dropdown', options: [
          { value: '', label: window.applianceEditorLabel('bulb_model_drawing', this._hass) },
          ...LAMPS.filter((m) => m.kind === this.kind).map(({ value, label, finish }) =>
            ({ value, label: label + ' · ' + window.applianceEditorLabel('finish_' + finish, this._hass) })),
        ] } } }] : []),
        ...(['light_bulb', 'color_bulb'].includes(this.kind) ? [{ name: 'model', selector: { select: { mode: 'dropdown', options: [['', window.applianceEditorLabel('bulb_model_drawing', this._hass)], ['hue_white', 'Philips Hue White (A60)'], ['hue_candle', 'Philips Hue White ambiance (E14)'], ['hue_color', 'Philips Hue White and color (A60)'], ['hue_gu10', 'Philips Hue GU10'], ['hue_filament', 'Philips Hue Filament globe (G125)']].map(([value, label]) => ({ value, label })).concat(RK.models(OWN(this.kind))) } } }] : []),
        ...(this.kind === 'garden_spotlight' ? [{ name: 'model', selector: { select: { mode: 'dropdown', options: [{ value: '', label: T[window.applianceLang(T, this._c, this._hass)][this.kind] ?? T.en[this.kind] }, ...RK.models(OWN(this.kind))] } } }] : []),
        ...RK.finish(OWN(this.kind), this._c),
        ...(OWN(this.kind)[this._c.model] ? [...RK.fields('motion duration'), { name: 'entity_battery', selector: { entity: { domain: ['sensor', 'binary_sensor'] } } }, ...RK.fields('tamper info')] : []),
        ...(this.kind === 'color_bulb' ? [{ name: 'shape', selector: { select: { mode: 'dropdown', options: [['', window.applianceEditorLabel('bulb_shape_a60', this._hass)], ['gu10', 'GU10']].map(([value, label]) => ({ value, label })) } } }] : []),
        { name: 'image', selector: { text: {} } },
        { name: 'image_off', selector: { image: { original: true } } },
        { name: 'image_on', selector: { image: { original: true } } },
        ...(String(this._c.image || '').trim() || this._c.image_on || this._c.image_off ? [
          { name: 'image_background', selector: { boolean: {} } },
          { name: 'image_min', selector: { number: { min: 0, max: 100, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
          { name: 'image_max', selector: { number: { min: 0, max: 100, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
          { name: 'glow_max', selector: { number: { min: 0, max: 100, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        ] : []),
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ent('entity'), ent('entity_bulb', 'light'), ent('entity_power', 'sensor'), ent('entity_energy', 'sensor'),
        { name: 'tap_action', selector: { ui_action: { actions: ['more-info', 'toggle', 'navigate', 'url', 'perform-action', 'none'] } } },
        { name: 'hold_action', selector: { ui_action: { actions: ['more-info', 'toggle', 'navigate', 'url', 'perform-action', 'none'] } } },
        { name: 'confirm_action', selector: { boolean: {} } }, { name: 'confirm_text', selector: { text: {} } },
        { name: 'slider_position', default: 'bottom', selector: { select: { mode: 'dropdown', options: ['bottom', 'left', 'right'].map((value) => ({ value, label: T[window.applianceLang(T, this._c, this._hass)][`slider_${value}`] ?? T.en[`slider_${value}`] })) } } },
        { name: 'color', selector: { color_rgb: {} } },
        { type: 'grid', name: '', schema: [
          bool('follow_light_color'),
          bool('color_palette', false),
          bool('brightness_slider', this.kind === 'ceiling_spot'),
          ...(['color_bulb', 'pool_spot'].includes(this.kind) ? [bool('color_cycle', false)] : []),
          ...(this.kind === 'christmas_tree' ? [bool('multicolor')] : []),
        ] },
        // spots encastrés : nombre de spots pilotés par la même entité
        ...(this.kind === 'pool_spot' ? [{ name: 'spot_count', default: 3, selector: { number: { min: 1, max: 4, step: 1, mode: 'slider' } } }] : []),
        ...(this.kind === 'ceiling_spot' ? [{ name: 'spot_count', default: 1, selector: { number: { min: 1, max: 4, step: 1, mode: 'slider' } } }] : []),
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [
          bool('show_status'), bool('compact', false), bool('show_controls'), bool('show_button_labels'), bool('show_brightness'), bool('show_power'), bool('show_energy'), bool('animations'),
        ] },
      ];
      this._form.computeLabel = (s) => window.applianceEditorLabel(s.name === 'model' ? (this.kind === 'garden_spotlight' ? 'door_model' : ['desk_lamp', 'floor_lamp'].includes(this.kind) ? 'mini_pc_model' : 'bulb_model') : RK.label(s.name, 1), this._hass);
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
    }
  }

  hiddenCards = hiddenCards || [];
  for (const kind of Object.keys(KINDS)) {
    const tag = `appliance-${kind.replace(/_/g, '-')}-card`;
    const K = KINDS[kind];
    collect(tag, class extends ApplianceLightCard {
      get kind() { return kind; }
      static getConfigElement() { return document.createElement(tag + '-editor'); }
      static getStubConfig(hass) {
        const ids = Object.keys((hass && hass.states) || {});
        return { entity: ids.find((i) => i.startsWith('light.') && K.re.test(i)) || ids.find((i) => i.startsWith('light.')) || '' };
      }
    });
    collect(tag + '-editor', class extends ApplianceLightCardEditor { get kind() { return kind; } });
    hiddenCards.push({ type: tag, name: `Appliance – ${T.en[kind]} / ${T.fr[kind]}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l][kind]])), preview: true,
      description: `${T.fr[kind]} animé(e) : la lumière suit l'état, la luminosité et la couleur de l'ampoule.`,
      documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards' });
  }
})();

/* Cartes « Lumières » — treize luminaires animés qui partagent ce fichier
 * custom:appliance-light-bulb-card, -color-bulb-, -filament-bulb-, -pendant-light-, -pendant-cluster-,
 * -desk-lamp-, -floor-lamp-, -chandelier-, -garden-spotlight-, -pool-spot-, -christmas-tree-, -ceiling-spot-, -ceiling-globe-card.
 * Spots encastrés (#213) : 1 à 4 spots (option spot_count) pilotés par la même entité, allumage en cascade.
 * La couleur de la lumière (--lc) vient de l'ampoule dans Home Assistant (rgb_color, sinon température
 * de blanc en kelvins) ou de l'option `color` ; l'intensité de la lueur (--b) suit la luminosité.
 * Entité light (Allumer / Éteindre, et Couleur pour l'ampoule couleur), switch ou input_boolean.
 */
(() => {
  if ((window.__acHasReal||customElements.get.bind(customElements))('appliance-light-bulb-card')) return;

  const T = {"en":{"white_warm":"Warm white","white_neutral":"Neutral white","white_cold":"Cold white","light_bulb":"Bulb","color_bulb":"Colour bulb","filament_bulb":"Filament bulb","pendant_light":"Pendant light","pendant_cluster":"Pendant cluster","desk_lamp":"Desk lamp","floor_lamp":"Floor lamp","chandelier":"Chandelier","garden_spotlight":"Garden spotlight","pool_spot":"Pool spots","christmas_tree":"Christmas tree","on":"On","off":"Off","unavailable":"Unavailable","turn_on":"On","turn_off":"Off","color":"Colour","brightness":"Brightness","power":"Power","energy":"Energy","ceiling_spot":"Recessed spotlights","ceiling_globe":"Ceiling globe light","slider_bottom":"Below the bulb","slider_left":"Left","slider_right":"Right"},"cs":{"white_warm":"Teplá bílá","white_neutral":"Neutrální bílá","white_cold":"Studená bílá","light_bulb":"Žárovka","color_bulb":"Barevná žárovka","filament_bulb":"Filamentová žárovka","pendant_light":"Závěsné svítidlo","pendant_cluster":"Závěsný lustr (shluk)","desk_lamp":"Stolní lampa","floor_lamp":"Stojací lampa","chandelier":"Lustr","garden_spotlight":"Zahradní reflektor","pool_spot":"Bazénová světla","christmas_tree":"Vánoční stromek","on":"Zapnuto","off":"Vypnuto","unavailable":"Nedostupné","turn_on":"Zap","turn_off":"Vyp","color":"Barva","brightness":"Jas","power":"Výkon","energy":"Energie","ceiling_spot":"Zápustné bodovky","ceiling_globe":"Stropní svítidlo koule","slider_bottom":"Pod žárovkou","slider_left":"Vlevo","slider_right":"Vpravo"},"da":{"white_warm":"Varm hvid","white_neutral":"Neutral hvid","white_cold":"Kold hvid","light_bulb":"Pære","color_bulb":"Farvepære","filament_bulb":"Filamentpære","pendant_light":"Pendel","pendant_cluster":"Pendelklynge","desk_lamp":"Skrivebordslampe","floor_lamp":"Gulvlampe","chandelier":"Lysekrone","garden_spotlight":"Havespot","pool_spot":"Poolspots","christmas_tree":"Juletræ","on":"Tændt","off":"Slukket","unavailable":"Utilgængelig","turn_on":"Tænd","turn_off":"Sluk","color":"Farve","brightness":"Lysstyrke","power":"Effekt","energy":"Energi","ceiling_spot":"Indbygningsspots","ceiling_globe":"Loftlampe kugle","slider_bottom":"Under pæren","slider_left":"Til venstre","slider_right":"Til højre"},"de":{"white_warm":"Warmweiß","white_neutral":"Neutralweiß","white_cold":"Kaltweiß","light_bulb":"Glühbirne","color_bulb":"Farbige Glühbirne","filament_bulb":"Filament-Glühbirne","pendant_light":"Pendelleuchte","pendant_cluster":"Pendelleuchten-Gruppe","desk_lamp":"Schreibtischlampe","floor_lamp":"Stehlampe","chandelier":"Kronleuchter","garden_spotlight":"Gartenstrahler","pool_spot":"Poolscheinwerfer","christmas_tree":"Weihnachtsbaum","on":"An","off":"Aus","unavailable":"Nicht verfügbar","turn_on":"Ein","turn_off":"Aus","color":"Farbe","brightness":"Helligkeit","power":"Leistung","energy":"Energie","ceiling_spot":"Einbaustrahler","ceiling_globe":"Deckenleuchte Kugel","slider_bottom":"Unter der Glühbirne","slider_left":"Links","slider_right":"Rechts"},"es":{"ceiling_globe":"Plafón globo","white_warm":"Blanco cálido","white_neutral":"Blanco neutro","white_cold":"Blanco frío","light_bulb":"Bombilla","color_bulb":"Bombilla de color","filament_bulb":"Bombilla de filamento","pendant_light":"Lámpara colgante","pendant_cluster":"Conjunto de colgantes","desk_lamp":"Lámpara de escritorio","floor_lamp":"Lámpara de pie","chandelier":"Lámpara de araña","garden_spotlight":"Foco de jardín","pool_spot":"Focos de piscina","christmas_tree":"Árbol de Navidad","on":"Encendida","off":"Apagada","unavailable":"No disponible","turn_on":"Encender","turn_off":"Apagar","color":"Color","brightness":"Brillo","power":"Potencia","energy":"Energía","ceiling_spot":"Focos empotrados","slider_bottom":"Debajo de la bombilla","slider_left":"Izquierda","slider_right":"Derecha"},"fr":{"white_warm":"Blanc chaud","white_neutral":"Blanc neutre","white_cold":"Blanc froid","light_bulb":"Ampoule","color_bulb":"Ampoule couleur","filament_bulb":"Ampoule à filament","pendant_light":"Suspension","pendant_cluster":"Suspensions en grappe","desk_lamp":"Lampe de bureau","floor_lamp":"Lampadaire","chandelier":"Lustre","garden_spotlight":"Spot de jardin","pool_spot":"Spots de piscine","christmas_tree":"Sapin de Noël","on":"Allumée","off":"Éteinte","unavailable":"Indisponible","turn_on":"Allumer","turn_off":"Éteindre","color":"Couleur","brightness":"Luminosité","power":"Puissance","energy":"Énergie","ceiling_spot":"Spots encastrés","ceiling_globe":"Plafonnier globe","slider_bottom":"Sous l'ampoule","slider_left":"Gauche","slider_right":"Droite"},"hu":{"white_warm":"Melegfehér","white_neutral":"Semleges fehér","white_cold":"Hidegfehér","light_bulb":"Izzó","color_bulb":"Színes izzó","filament_bulb":"Filament izzó","pendant_light":"Függesztett lámpa","pendant_cluster":"Függesztett csoport","desk_lamp":"Asztali lámpa","floor_lamp":"Állólámpa","chandelier":"Csillár","garden_spotlight":"Kerti spotlámpa","pool_spot":"Medencevilágítás","christmas_tree":"Karácsonyfa","on":"Be","off":"Ki","unavailable":"Nem elérhető","turn_on":"Be","turn_off":"Ki","color":"Szín","brightness":"Fényerő","power":"Teljesítmény","energy":"Energia","ceiling_spot":"Süllyesztett spotok","ceiling_globe":"Mennyezeti gömblámpa","slider_bottom":"Az izzó alatt","slider_left":"Balra","slider_right":"Jobbra"},"it":{"white_warm":"Bianco caldo","white_neutral":"Bianco neutro","white_cold":"Bianco freddo","light_bulb":"Lampadina","color_bulb":"Lampadina a colori","filament_bulb":"Lampadina a filamento","pendant_light":"Lampada a sospensione","pendant_cluster":"Sospensioni a grappolo","desk_lamp":"Lampada da scrivania","floor_lamp":"Lampada da terra","chandelier":"Lampadario","garden_spotlight":"Faretto da giardino","pool_spot":"Faretti piscina","christmas_tree":"Albero di Natale","on":"Accesa","off":"Spenta","unavailable":"Non disponibile","turn_on":"Accendi","turn_off":"Spegni","color":"Colore","brightness":"Luminosità","power":"Potenza","energy":"Energia","ceiling_spot":"Faretti a incasso","ceiling_globe":"Plafoniera globo","slider_bottom":"Sotto la lampadina","slider_left":"Sinistra","slider_right":"Destra"},"nb":{"white_warm":"Varmhvit","white_neutral":"Nøytralhvit","white_cold":"Kaldhvit","light_bulb":"Lyspære","color_bulb":"Fargepære","filament_bulb":"Glødetrådpære","pendant_light":"Taklampe","pendant_cluster":"Taklampeklynge","desk_lamp":"Skrivebordslampe","floor_lamp":"Gulvlampe","chandelier":"Lysekrone","garden_spotlight":"Hagespot","pool_spot":"Bassenglys","christmas_tree":"Juletre","on":"På","off":"Av","unavailable":"Utilgjengelig","turn_on":"På","turn_off":"Av","color":"Farge","brightness":"Lysstyrke","power":"Effekt","energy":"Energi","ceiling_spot":"Innfelte spotter","ceiling_globe":"Taklampe kule","slider_bottom":"Under pæren","slider_left":"Til venstre","slider_right":"Til høyre"},"nl":{"white_warm":"Warmwit","white_neutral":"Neutraalwit","white_cold":"Koudwit","light_bulb":"Lamp","color_bulb":"Kleurenlamp","filament_bulb":"Filamentlamp","pendant_light":"Hanglamp","pendant_cluster":"Hanglampen-cluster","desk_lamp":"Bureaulamp","floor_lamp":"Staande lamp","chandelier":"Kroonluchter","garden_spotlight":"Tuinspot","pool_spot":"Zwembadspots","christmas_tree":"Kerstboom","on":"Aan","off":"Uit","unavailable":"Niet beschikbaar","turn_on":"Aan","turn_off":"Uit","color":"Kleur","brightness":"Helderheid","power":"Vermogen","energy":"Energie","ceiling_spot":"Inbouwspots","ceiling_globe":"Plafondlamp bol","slider_bottom":"Onder de lamp","slider_left":"Links","slider_right":"Rechts"},"pl":{"white_warm":"Biały ciepły","white_neutral":"Biały neutralny","white_cold":"Biały zimny","light_bulb":"Żarówka","color_bulb":"Żarówka kolorowa","filament_bulb":"Żarówka żarnikowa","pendant_light":"Lampa wisząca","pendant_cluster":"Zespół lamp wiszących","desk_lamp":"Lampka biurkowa","floor_lamp":"Lampa podłogowa","chandelier":"Żyrandol","garden_spotlight":"Reflektor ogrodowy","pool_spot":"Oświetlenie basenu","christmas_tree":"Choinka","on":"Wł.","off":"Wył.","unavailable":"Niedostępny","turn_on":"Wł.","turn_off":"Wył.","color":"Kolor","brightness":"Jasność","power":"Moc","energy":"Energia","ceiling_spot":"Oprawy wpuszczane","ceiling_globe":"Plafon kula","slider_bottom":"Pod żarówką","slider_left":"Po lewej","slider_right":"Po prawej"},"pt-BR":{"ceiling_globe":"Plafon globo","white_warm":"Branco quente","white_neutral":"Branco neutro","white_cold":"Branco frio","light_bulb":"Lâmpada","color_bulb":"Lâmpada de cor","filament_bulb":"Lâmpada de filamento","pendant_light":"Luminária pendente","pendant_cluster":"Conjunto de luminárias pendentes","desk_lamp":"Luminária de mesa","floor_lamp":"Luminária de piso","chandelier":"Lustre","garden_spotlight":"Spot de jardim","pool_spot":"Spots de piscina","christmas_tree":"Árvore de Natal","on":"Ligado","off":"Desligado","unavailable":"Indisponível","turn_on":"Ligado","turn_off":"Desligado","color":"Cor","brightness":"Brilho","power":"Potência","energy":"Energia","ceiling_spot":"Spots embutidos","slider_bottom":"Por baixo da lâmpada","slider_left":"Esquerda","slider_right":"Direita"},"pt-PT":{"ceiling_globe":"Candeeiro de teto globo","white_warm":"Branco quente","white_neutral":"Branco neutro","white_cold":"Branco frio","light_bulb":"Lâmpada","color_bulb":"Lâmpada de cor","filament_bulb":"Lâmpada de filamento","pendant_light":"Candeeiro suspenso","pendant_cluster":"Conjunto de candeeiros suspensos","desk_lamp":"Candeeiro de secretária","floor_lamp":"Candeeiro de pé","chandelier":"Lustre","garden_spotlight":"Foco de jardim","pool_spot":"Focos de piscina","christmas_tree":"Árvore de Natal","on":"Ligado","off":"Desligado","unavailable":"Indisponível","turn_on":"Ligado","turn_off":"Desligado","color":"Cor","brightness":"Brilho","power":"Potência","energy":"Energia","ceiling_spot":"Focos embutidos","slider_bottom":"Por baixo da lâmpada","slider_left":"Esquerda","slider_right":"Direita"},"ro":{"white_warm":"Alb cald","white_neutral":"Alb neutru","white_cold":"Alb rece","light_bulb":"Bec","color_bulb":"Bec color","filament_bulb":"Bec cu filament","pendant_light":"Pendul","pendant_cluster":"Grup de pendule","desk_lamp":"Lampă de birou","floor_lamp":"Lampadar","chandelier":"Candelabru","garden_spotlight":"Spot de grădină","pool_spot":"Spoturi piscină","christmas_tree":"Brad de Crăciun","on":"Aprins","off":"Stins","unavailable":"Indisponibil","turn_on":"Aprinde","turn_off":"Stinge","color":"Culoare","brightness":"Luminozitate","power":"Putere","energy":"Energie","ceiling_spot":"Spoturi încastrate","ceiling_globe":"Plafonieră glob","slider_bottom":"Sub bec","slider_left":"Stânga","slider_right":"Dreapta"},"ru":{"white_warm":"Тёплый белый","white_neutral":"Нейтральный белый","white_cold":"Холодный белый","light_bulb":"Лампа","color_bulb":"Цветная лампа","filament_bulb":"Филаментная лампа","pendant_light":"Подвесной светильник","pendant_cluster":"Группа подвесов","desk_lamp":"Настольная лампа","floor_lamp":"Торшер","chandelier":"Люстра","garden_spotlight":"Садовый прожектор","pool_spot":"Подсветка бассейна","christmas_tree":"Ёлка","on":"Вкл.","off":"Выкл.","unavailable":"Недоступно","turn_on":"Вкл.","turn_off":"Выкл.","color":"Цвет","brightness":"Яркость","power":"Мощность","energy":"Энергия","ceiling_spot":"Встраиваемые светильники","ceiling_globe":"Потолочный светильник-шар","slider_bottom":"Под лампой","slider_left":"Слева","slider_right":"Справа"},"sr":{"white_warm":"Топла бела","white_neutral":"Неутрална бела","white_cold":"Хладна бела","light_bulb":"Сијалица","color_bulb":"Сијалица у боји","filament_bulb":"Филамент сијалица","pendant_light":"Висећа лампа","pendant_cluster":"Група висећих лампи","desk_lamp":"Стона лампа","floor_lamp":"Подна лампа","chandelier":"Лустер","garden_spotlight":"Баштенски рефлектор","pool_spot":"Рефлектори за базен","christmas_tree":"Новогодишња јелка","on":"Укључено","off":"Искључено","unavailable":"Недоступно","turn_on":"Укључи","turn_off":"Искључи","color":"Боја","brightness":"Осветљеност","power":"Снага","energy":"Енергија","ceiling_spot":"Уградни рефлектори","ceiling_globe":"Плафонска кугла","slider_bottom":"Испод сијалице","slider_left":"Лево","slider_right":"Десно"},"sr-Latn":{"white_warm":"Topla bela","white_neutral":"Neutralna bela","white_cold":"Hladna bela","light_bulb":"Sijalica","color_bulb":"Sijalica u boji","filament_bulb":"Filament sijalica","pendant_light":"Viseća lampa","pendant_cluster":"Grupa visećih lampi","desk_lamp":"Stona lampa","floor_lamp":"Podna lampa","chandelier":"Luster","garden_spotlight":"Baštenski reflektor","pool_spot":"Reflektori za bazen","christmas_tree":"Novogodišnja jelka","on":"Uključeno","off":"Isključeno","unavailable":"Nedostupno","turn_on":"Uključi","turn_off":"Isključi","color":"Boja","brightness":"Osvetljenost","power":"Snaga","energy":"Energija","ceiling_spot":"Ugradni reflektori","ceiling_globe":"Plafonska kugla","slider_bottom":"Ispod sijalice","slider_left":"Levo","slider_right":"Desno"},"sv":{"white_warm":"Varmvit","white_neutral":"Neutralvit","white_cold":"Kallvit","light_bulb":"Glödlampa","color_bulb":"Färgglödlampa","filament_bulb":"Glödtrådslampa","pendant_light":"Pendel","pendant_cluster":"Pendelgrupp","desk_lamp":"Skrivbordslampa","floor_lamp":"Golvlampa","chandelier":"Ljuskrona","garden_spotlight":"Trädgårdsspotlight","pool_spot":"Poolspotlights","christmas_tree":"Julgran","on":"På","off":"Av","unavailable":"Otillgänglig","turn_on":"På","turn_off":"Av","color":"Färg","brightness":"Ljusstyrka","power":"Effekt","energy":"Energi","ceiling_spot":"Infällda spotlights","ceiling_globe":"Takglob","slider_bottom":"Under glödlampan","slider_left":"Vänster","slider_right":"Höger"},"tr":{"white_warm":"Sıcak beyaz","white_neutral":"Nötr beyaz","white_cold":"Soğuk beyaz","light_bulb":"Ampul","color_bulb":"Renkli ampul","filament_bulb":"Filament ampul","pendant_light":"Sarkıt lamba","pendant_cluster":"Çoklu sarkıt","desk_lamp":"Masa lambası","floor_lamp":"Lambader","chandelier":"Avize","garden_spotlight":"Bahçe projektörü","pool_spot":"Havuz spotları","christmas_tree":"Yılbaşı ağacı","on":"Açık","off":"Kapalı","unavailable":"Kullanılamıyor","turn_on":"Aç","turn_off":"Kapat","color":"Renk","brightness":"Parlaklık","power":"Güç","energy":"Enerji","ceiling_spot":"Gömme spotlar","ceiling_globe":"Glop tavan lambası","slider_bottom":"Ampulün altında","slider_left":"Solda","slider_right":"Sağda"},"uk":{"ceiling_globe":"Стельовий світильник-куля","white_warm":"Теплий білий","white_neutral":"Нейтральний білий","white_cold":"Холодний білий","light_bulb":"Лампочка","color_bulb":"Кольорова лампочка","filament_bulb":"Філаментна лампочка","pendant_light":"Підвісний світильник","pendant_cluster":"Група підвісних світильників","desk_lamp":"Настільна лампа","floor_lamp":"Торшер","chandelier":"Люстра","garden_spotlight":"Садовий прожектор","pool_spot":"Підсвітка басейну","christmas_tree":"Ялинка","on":"Увімк.","off":"Вимк.","unavailable":"Недоступно","turn_on":"Увімк.","turn_off":"Вимк.","color":"Колір","brightness":"Яскравість","power":"Потужність","energy":"Енергія","ceiling_spot":"Вбудовані світильники","slider_bottom":"Під лампочкою","slider_left":"Ліворуч","slider_right":"Праворуч"}};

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
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); // texte → HTML sûr

  const CSS = `
:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--lc:#ffb347;--b:1;--lt-ok:#f5c45e}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.on .badge{background:color-mix(in srgb,var(--lc) 26%,transparent);color:color-mix(in srgb,var(--lc) 75%,var(--primary-text-color))}
.stage.ph{background:none;border-radius:0}
/* image perso (option image) : la photo remplace le dessin ; éclairée selon la luminosité (--pb = --b x image_max, lueur --gb = --b x glow_max), avec une lueur de la couleur de l'ampoule */
.uph{position:relative;display:flex;align-items:center;justify-content:center;padding:6px 0}
.uph .glow{position:absolute;inset:8%;border-radius:50%;background:radial-gradient(circle,var(--lc,#ffd98a) 0%,transparent 68%);opacity:calc(var(--gb,0) * .75);filter:blur(16px);transition:opacity .4s}
.uph img{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;-webkit-user-drag:none;pointer-events:none;position:relative;display:block;max-width:100%;max-height:220px;zoom:var(--illus-scale,1);object-fit:contain;filter:brightness(calc(.4 + var(--pb,0) * .6)) saturate(calc(.55 + var(--pb,0) * .45)) drop-shadow(0 0 calc(var(--gb,0) * 12px) color-mix(in srgb,var(--lc,#ffd98a) calc(var(--gb,0) * 100%),transparent));transition:filter .4s}
.uph.pair img.on{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);opacity:var(--b,0);filter:drop-shadow(0 0 calc(var(--gb,0) * 12px) color-mix(in srgb,var(--lc,#ffd98a) 70%,transparent));transition:opacity .4s}
.uph.pair img.off{filter:none}
.compact .uph{height:100%}
/* ampoules Hue (option model) : le diffuseur (masque) se teinte de la couleur de l'ampoule et s'éclaire selon la luminosité ;
   la lueur part du seul diffuseur (masque flouté, derrière la photo) : ni halo autour du corps ni du culot, ni lueur découpée à plat */
.uph.hue .glow{display:none}
.uph.hue img{filter:none}
.hw .hb{position:absolute;inset:0;filter:blur(9px);opacity:calc(var(--b,0) * .62);transition:opacity .4s;pointer-events:none}
.hw .hb i{position:absolute;inset:0;-webkit-mask:var(--m) center/100% 100% no-repeat;mask:var(--m) center/100% 100% no-repeat;background:var(--lc,#ffd98a)}
.hw{position:relative;display:inline-block;line-height:0;isolation:isolate}
.hw .hl,.hw .hg{position:absolute;inset:0;pointer-events:none;-webkit-mask:var(--m) center/100% 100% no-repeat;mask:var(--m) center/100% 100% no-repeat;opacity:var(--b,0);transition:opacity .4s}
.hw .hl{background:var(--lc,#ffd98a);mix-blend-mode:multiply}
.hw .hg{background:radial-gradient(ellipse at 50% 38%,rgba(255,255,255,.85),rgba(255,255,255,0) 72%);mix-blend-mode:screen}
/* photo large (IKEA VARMBLIXT) : reflet plus discret, le creux reste visible ; en compact, elle tient entière dans la place restante (--ar = largeur / hauteur) */
.hw.wide .hg{opacity:calc(var(--b,0) * .4)}
.compact .uph.wide{width:100%;min-height:90px;padding:0;container-type:size}
.compact .uph.wide .hw{width:min(100cqw,calc(100cqh * var(--ar)))}
/* globe à filament : verre seulement teinté, filament incandescent (net) et son halo de la couleur de l'ampoule */
.hw.fil .hl{opacity:calc(var(--b,0) * .5)}.hw.fil .hg{opacity:calc(var(--b,0) * .35)}
.hw .hf,.hw .hh{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen;transition:opacity .4s}
.hw .hf{-webkit-mask:var(--f) center/100% 100% no-repeat;mask:var(--f) center/100% 100% no-repeat;background:#fffdf0;opacity:var(--b,0)}
.hw .hh{-webkit-mask:var(--h) center/100% 100% no-repeat;mask:var(--h) center/100% 100% no-repeat;background:var(--lc,#ffd98a);opacity:calc(var(--b,0) * .85)}
.stage.ceil{background:var(--ac-illus-bg,radial-gradient(ellipse at 50% 45%,#4a5058,#2c3137 80%))}
.stage{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;position:relative;margin:4px auto 0;max-width:calc(240px * var(--illus-scale,1));border-radius:14px;background:var(--ac-illus-bg,radial-gradient(ellipse at 50% 55%,#1d232b,#12161b 75%));overflow:hidden;cursor:pointer}
svg{display:block;width:100%;height:auto;overflow:visible}
.ctl{display:flex;justify-content:center;gap:6px;margin-top:8px}
.ctl.hide,.ctl button.hide{display:none}
/* palette de couleurs (option color_palette) : teintes RGB et blancs chaud / neutre / froid, un clic = allume avec cette couleur */
.pal{display:none;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:8px}.pal.on{display:flex}
.pal button{width:24px;height:24px;padding:0;border-radius:50%;border:2px solid color-mix(in srgb,var(--primary-text-color) 22%,transparent);cursor:pointer;background:var(--sw);transition:transform .15s}
.pal button:hover{transform:scale(1.15)}.pal button.sel{border-color:var(--primary-text-color)}
.pal .sep{width:1px;background:color-mix(in srgb,var(--primary-text-color) 22%,transparent);margin:2px 0}
.ctl button{flex:1 1 0;max-width:110px;display:flex;align-items:center;justify-content:center;gap:4px;border:0;border-radius:10px;padding:6px 4px;cursor:pointer;
  background:var(--secondary-background-color);color:var(--primary-text-color);font:500 12px/16px var(--paper-font-body1_-_font-family,Roboto,sans-serif);transition:background .3s,color .3s}
.ctl button.sel{background:var(--lt-ok);color:#2a2112}
.ctl button ha-icon{--mdc-icon-size:16px}
.ctl button.ico ha-icon{--mdc-icon-size:22px}
.ctl button:hover{filter:brightness(1.12)}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(76px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}
/* curseur de luminosité (brightness_slider) : posé dans la scène, sous l'ampoule, sans tuile en plus (gagne en hauteur) */
.sb{position:absolute;left:8%;right:8%;bottom:6px;display:none;align-items:center;gap:6px;padding:2px 9px;border-radius:12px;background:rgba(255,255,255,.14);backdrop-filter:blur(3px);cursor:default}
.stage.hasbs .sb{display:flex}
.sb .bs{flex:1 1 auto;min-width:0;margin:0;height:20px;accent-color:var(--lt-ok);cursor:pointer}
.sb .sv{flex:none;min-width:32px;text-align:right;font:600 11px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif);color:#fff}
.sb.dim{opacity:.6}.sb.dim .bs{accent-color:#9aa0a6}
.compact .sb{bottom:3px;padding:0 6px}
/* slider_position left / right : curseur vertical sur le côté de la scène, on glisse vers le haut ou vers le bas */
.stage.sbl .sb,.stage.sbr .sb{top:12%;bottom:12%;left:auto;right:auto;width:30px;flex-direction:column;padding:8px 0 6px;gap:4px;border-radius:15px}
.stage.sbl .sb{left:6px}.stage.sbr .sb{right:6px}
.stage.sbl .sb .bs,.stage.sbr .sb .bs{writing-mode:vertical-lr;direction:rtl;-webkit-appearance:slider-vertical;appearance:slider-vertical;width:20px;height:auto;flex:1 1 auto;min-height:0}
.stage.sbl .sb .sv,.stage.sbr .sb .sv{order:-1;min-width:0;text-align:center;font-size:10px}
.compact .stage.sbl .sb,.compact .stage.sbr .sb{top:6%;bottom:6%;padding:5px 0 3px}

/* ---- compact : petits emplacements fixes (ex. 120 × 130 px) ; l'illustration prend la hauteur restante ---- */
ha-card.compact{display:flex;flex-direction:column;padding:6px}
.compact .head{flex:none;gap:4px}
.compact .title{font-size:12px;line-height:16px}
.compact .badge{font-size:10px;padding:0 6px}
.compact .stage{flex:1 1 auto;min-height:0;width:100%;max-width:none;margin-top:3px;border-radius:10px;display:flex;align-items:center;justify-content:center}
/* illustration_size s'applique aussi en compact : la scène garde sa place, le dessin est réduit et centré */
.compact svg{width:calc(100% * min(1, var(--illus-scale,1)));height:calc(100% * min(1, var(--illus-scale,1)))}
.compact .ctl{flex:none;gap:4px;margin-top:4px}
.compact .ctl button{padding:3px;border-radius:8px;font-size:11px;line-height:14px}
.compact .ctl button ha-icon{--mdc-icon-size:14px}
.compact .ctl button.ico ha-icon{--mdc-icon-size:18px}
.compact .tiles{flex:none;gap:4px;margin-top:4px}
.compact .tile{padding:2px 5px;border-radius:8px}
.compact .tile .v{font-size:12px;line-height:15px;margin-top:0}

/* ---- commun : tout ce qui éclaire ne se voit qu'allumé, à proportion de la luminosité ---- */
.lit{opacity:0;transition:opacity .8s}
.on .lit{opacity:calc(var(--b) * var(--k,1))}
.lcf{fill:var(--lc)}.lcs{stroke:var(--lc)}
.halo{transform-box:fill-box;transform-origin:center}
.on .halo{animation:ltbreath 4s ease-in-out infinite}
@keyframes ltbreath{50%{transform:scale(1.06);opacity:calc(var(--b) * var(--k,1) * .8)}}
.wire{fill:none;stroke:#8a8f96;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round;transition:stroke .6s}
.on .wire{stroke:#fff6dc;filter:drop-shadow(0 0 2px var(--lc))}
.cycle .tint{animation:lthue 9s linear infinite}
@keyframes lthue{to{filter:hue-rotate(360deg)}}
@keyframes ltflicker{0%,100%{opacity:calc(var(--b) * var(--k,1))}40%{opacity:calc(var(--b) * var(--k,1) * .82)}55%{opacity:calc(var(--b) * var(--k,1) * .95)}70%{opacity:calc(var(--b) * var(--k,1) * .78)}}
.on .flick{animation:ltflicker 2.3s ease-in-out infinite}
.flick:nth-of-type(2n){animation-delay:-.8s!important}.flick:nth-of-type(3n){animation-delay:-1.5s!important}
@keyframes ltsway{0%,100%{transform:rotate(-1.2deg)}50%{transform:rotate(1.2deg)}}
.sway{transform-box:view-box}
.on .sway{animation:ltsway 6s ease-in-out infinite}
.sway.s2{animation-delay:-2s!important}.sway.s3{animation-delay:-4s!important}
@keyframes ltbeam{0%,100%{opacity:calc(var(--b) * var(--k,1))}50%{opacity:calc(var(--b) * var(--k,1) * .7)}}
.on .beam{animation:ltbeam 3.5s ease-in-out infinite}
.wave{animation:ltwave 5s linear infinite}@keyframes ltwave{to{transform:translateX(-40px)}}
.caus{opacity:.16;mix-blend-mode:screen}.on .caus{opacity:.34}.caus .c1{animation:ltcaus 7s linear infinite}.caus .c2{animation:ltcaus 9s linear infinite reverse}
@keyframes ltcaus{to{transform:translateX(56px)}}
.noanim .wave,.noanim .caus path{animation:none}
.bub{fill:#fff;opacity:0}.on .bub{animation:ltbub 4s ease-in infinite}
@keyframes ltbub{0%{opacity:0;transform:translateY(0)}15%{opacity:.75}100%{opacity:0;transform:translateY(-110px)}}
.mote{fill:#fff;opacity:0}
.on .mote{animation:ltmote 5s linear infinite}
.mote:nth-of-type(2){animation-delay:-1.2s!important}.mote:nth-of-type(3){animation-delay:-2.6s!important}.mote:nth-of-type(4){animation-delay:-3.8s!important}
@keyframes ltmote{0%{opacity:0;transform:translateY(0)}20%{opacity:calc(var(--b) * .7)}100%{opacity:0;transform:translateY(-70px)}}
.spark{opacity:0}
.on .spark{animation:ltspark 2.6s ease-in-out infinite}
.spark:nth-of-type(2){animation-delay:-.5s!important}.spark:nth-of-type(3){animation-delay:-1.1s!important}.spark:nth-of-type(4){animation-delay:-1.7s!important}.spark:nth-of-type(5){animation-delay:-2.2s!important}
@keyframes ltspark{0%,70%,100%{opacity:0}80%{opacity:var(--b)}}
/* sapin : guirlande qui clignote en séquence, étoile qui rayonne */
.xb{opacity:.35;transition:opacity .4s}
.on .xb{animation:lttwinkle 2.4s steps(1) infinite}
@keyframes lttwinkle{0%{opacity:var(--b)}50%{opacity:.4}}
.on .star{filter:drop-shadow(0 0 6px #ffd54f)}
.star .rays{opacity:0;transform-box:fill-box;transform-origin:center}
.on .star .rays{opacity:var(--b);animation:ltspin 10s linear infinite}
@keyframes ltspin{to{transform:rotate(360deg)}}
.spot .lit{transition-delay:var(--d,0s)}
.noanim *{animation:none!important}
.noanim .lit{transition:none}
`;

  // ---- dessins (viewBox 0 0 200 180), gradients préfixés par la sorte pour rester uniques ----
  const halo = (cx, cy, r, k = 0.55) => `<circle class="lit halo lcf" cx="${cx}" cy="${cy}" r="${r}" style="--k:${k}" filter="url(#ltblur)"/>`;
  const DEFS = `<defs>
   <filter id="ltblur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="14"/></filter>
   <filter id="ltsoft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter>
   <radialGradient id="ltglass" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#fff" stop-opacity=".02"/></radialGradient>
   <radialGradient id="ltfill" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".35" stop-color="var(--lc)" stop-opacity=".95"/><stop offset="1" stop-color="var(--lc)" stop-opacity=".55"/></radialGradient>
   <linearGradient id="ltsteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6f767e"/><stop offset=".45" stop-color="#e2e6ea"/><stop offset="1" stop-color="#5a6067"/></linearGradient>
   <linearGradient id="ltbrass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a5f22"/><stop offset=".45" stop-color="#f1cf7a"/><stop offset="1" stop-color="#7b521b"/></linearGradient>
   <linearGradient id="ltcone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--lc)" stop-opacity=".75"/><stop offset="1" stop-color="var(--lc)" stop-opacity="0"/></linearGradient>
   <radialGradient id="ltspot" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="color-mix(in srgb,var(--lc) 45%,#fff)"/><stop offset="1" stop-color="var(--lc)"/></radialGradient>
   <radialGradient id="ltceil" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#4a5058"/><stop offset="1" stop-color="#2c3137"/></radialGradient>
   <radialGradient id="ltbezel" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#e9ecef"/><stop offset="1" stop-color="#c9ced4"/></radialGradient>
   <radialGradient id="ltdiff" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#f3f4f6"/><stop offset="1" stop-color="#d4d8dd"/></radialGradient>
   <linearGradient id="ltconeh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="var(--lc)" stop-opacity=".85"/><stop offset=".6" stop-color="var(--lc)" stop-opacity=".25"/><stop offset="1" stop-color="var(--lc)" stop-opacity="0"/></linearGradient>
   <linearGradient id="ltwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5bb7e4"/><stop offset=".35" stop-color="#2b86bb"/><stop offset="1" stop-color="#0f4d78"/></linearGradient>
   <linearGradient id="ltsurf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9f1ff"/><stop offset="1" stop-color="#7cc4ec"/></linearGradient>
   <radialGradient id="ltflange" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#e3e8ec"/><stop offset="1" stop-color="#b7c0c7"/></radialGradient>
   <linearGradient id="ltsteel2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1f3f5"/><stop offset=".5" stop-color="#9aa2aa"/><stop offset="1" stop-color="#d9dde1"/></linearGradient>
   <linearGradient id="ltup" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="var(--lc)" stop-opacity=".8"/><stop offset="1" stop-color="var(--lc)" stop-opacity="0"/></linearGradient>
  </defs>`;
  const screw = (x, y, w) => `<g><rect x="${x}" y="${y}" width="${w}" height="22" rx="3" fill="url(#ltsteel)"/>
    ${[4, 9, 14].map((d) => `<path d="M${x} ${y + d} L${x + w} ${y + d + 3}" stroke="#4d535a" stroke-width="1.2"/>`).join('')}
    <path d="M${x + 3} ${y + 22} Q${x + w / 2} ${y + 32} ${x + w - 3} ${y + 22} Z" fill="#3b4046"/></g>`;
  const GU10 = () => `<g transform="matrix(1 0 0 -1 0 145)"><g class="tint"><path class="lit" d="M64 42 L30 -6 L170 -6 L136 42 Z" fill="url(#ltup)" style="--k:.5"/><ellipse class="lit halo lcf" cx="100" cy="12" rx="40" ry="24" style="--k:.45" filter="url(#ltblur)"/><ellipse class="lit lcf" cx="100" cy="40" rx="36" ry="7" style="--k:.5" filter="url(#ltsoft)"/></g>
      <path d="M58 42 Q100 50 142 42 L121 106 Q100 111 79 106 Z" fill="#e6eaef" stroke="#c4cad1" stroke-width="1"/>
      <path d="M58 42 Q100 50 142 42 L121 106 Q100 111 79 106 Z" fill="url(#ltglass)"/>
      <path d="M68 62 Q100 69 132 62 M74 82 Q100 88 126 82" fill="none" stroke="#c4cad1" stroke-width="1" opacity=".8"/>
      <ellipse cx="100" cy="42" rx="42" ry="11" fill="#f4f6f8" stroke="#c4cad1" stroke-width="1.2"/>
      <ellipse cx="100" cy="42" rx="35" ry="8.5" fill="#d9dee4"/>
      <g class="tint"><ellipse class="lit" cx="100" cy="42" rx="35" ry="8.5" fill="url(#ltfill)" style="--k:1"/></g>
      <ellipse cx="94" cy="40" rx="16" ry="3" fill="#fff" opacity=".35"/>
      <rect x="83" y="104" width="34" height="18" rx="3" fill="#f4f6f8" stroke="#c4cad1" stroke-width="1"/>
      <path d="M86 110 H114" stroke="#d4d9df" stroke-width="1"/>
      ${[91, 109].map((x) => `<rect x="${x - 2}" y="121" width="4" height="12" fill="url(#ltsteel)"/><ellipse cx="${x}" cy="133" rx="4.2" ry="2.4" fill="url(#ltsteel)" stroke="#4d535a" stroke-width=".6"/>`).join('')}</g>`;
  const BULB = 'M100 22 C126 22 142 42 142 64 C142 82 130 92 122 104 C118 110 117 116 117 122 L83 122 C83 116 82 110 78 104 C70 92 58 82 58 64 C58 42 74 22 100 22 Z';

  const SVGS = {
    // ampoule classique : verre clair et filament gris, puis verre plein de lumière et filament incandescent
    light_bulb: () => `${halo(100, 70, 70)}
      <path d="${BULB}" fill="#fff" fill-opacity=".06" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/>
      <path class="lit" d="${BULB}" fill="url(#ltfill)" style="--k:.9"/>
      <path class="wire" d="M92 120 L92 86 M108 120 L108 86"/>
      <path class="wire" d="M92 86 l2 -5 l2 5 l2 -5 l2 5 l2 -5 l2 5 l2 -5 l2 5" stroke-width="1.8"/>
      <path d="${BULB}" fill="url(#ltglass)"/>
      ${screw(83, 122, 34)}`,
    // ampoule connectée : verre dépoli opaque, qui se teinte de la couleur choisie (ou fait défiler les teintes)
    // shape: gu10 (#1010) : spot GU10 culot en haut, vu un peu de dessous, qui éclaire vers le bas ; boîtier blanc évasé, culot céramique
    // à deux broches ; lueur seulement sous la lentille (faisceau et tache ovale), pas autour du spot ; la lentille et le faisceau prennent la couleur (et la luminosité) de l'ampoule
    color_bulb: (c) => String((c && c.shape) || '').toLowerCase() === 'gu10' ? GU10() : `<g class="tint">${halo(100, 70, 72, .65)}
      <path d="${BULB}" fill="#e6eaef"/>
      <path class="lit" d="${BULB}" fill="url(#ltfill)" style="--k:1"/></g>
      <path d="${BULB}" fill="url(#ltglass)"/><path d="${BULB}" fill="none" stroke="#fff" stroke-opacity=".5"/>
      <rect x="83" y="118" width="34" height="6" rx="2" fill="#f4f6f8"/>
      ${screw(83, 124, 34)}`,
    // ampoule à filament vintage : verre ambré, filaments verticaux en ressort qui rougeoient et vacillent
    filament_bulb: () => {
      const glass = 'M100 14 C124 14 136 34 136 58 C136 84 124 100 118 112 C116 117 116 120 116 124 L84 124 C84 120 84 117 82 112 C76 100 64 84 64 58 C64 34 76 14 100 14 Z';
      const coil = (x) => `M${x} 104 ${Array.from({ length: 9 }, (_, i) => `q2 -3 0 -6`).join(' ')}`;
      return `${halo(100, 64, 66, .6)}
      <path d="${glass}" fill="#c98a2b" fill-opacity=".28" stroke="#e7b260" stroke-opacity=".55" stroke-width="1.5"/>
      <path class="lit" d="${glass}" fill="url(#ltfill)" style="--k:.55"/>
      <path class="wire" d="M100 118 V52 M86 104 L100 118 L114 104 M86 50 L100 52 L114 50" stroke-width="1.1"/>
      <g class="flick lit" style="--k:1"><path d="${coil(86)} ${coil(93)} ${coil(100)} ${coil(107)} ${coil(114)}" fill="none" stroke="#fff3c4" stroke-width="1.6" filter="url(#ltsoft)"/></g>
      <path d="${coil(86)} ${coil(93)} ${coil(100)} ${coil(107)} ${coil(114)}" class="wire" stroke-width="1.2"/>
      <path d="${glass}" fill="url(#ltglass)"/>
      ${screw(84, 124, 32).replace(/url\(#ltsteel\)/, 'url(#ltbrass)')}`;
    },
    // suspension à abat-jour dôme : l'intérieur s'illumine et un cône de lumière chaude descend
    pendant_light: () => `<path d="M100 0 V40" stroke="#3a3f45" stroke-width="2"/><rect x="94" y="0" width="12" height="5" rx="1.5" fill="#cfd5db"/>
      <path class="lit beam" d="M58 104 L18 180 L182 180 L142 104 Z" fill="url(#ltcone)" style="--k:.7"/>
      <ellipse class="lit" cx="100" cy="176" rx="74" ry="6" fill="var(--lc)" style="--k:.25" filter="url(#ltsoft)"/>
      <rect x="92" y="38" width="16" height="10" rx="2" fill="url(#ltbrass)"/>
      <path d="M100 46 C66 46 46 70 42 102 L158 102 C154 70 134 46 100 46 Z" fill="#525b66"/>
      <path d="M100 46 C80 46 62 58 54 78 C70 60 86 54 100 54 Z" fill="#fff" fill-opacity=".18"/>
      <ellipse cx="100" cy="102" rx="58" ry="7" fill="#2a2f35"/>
      <ellipse class="lit" cx="100" cy="102" rx="56" ry="6" fill="url(#ltfill)" style="--k:1"/>
      <ellipse class="lit" cx="100" cy="104" rx="16" ry="6" fill="#fff8e6" style="--k:1"/>
      <path d="M42 102 L158 102" stroke="#c99a3e" stroke-width="2.5"/>`,
    // grappe de trois globes de verre sur une même barre : chacun brille et éclaire en dessous
    pendant_cluster: () => {
      const globe = (x, y, cls) => `<g class="sway ${cls}" style="transform-origin:${x}px 22px">
        <path d="M${x} 24 V${y - 18}" stroke="#2f3439" stroke-width="1.5"/>
        <rect x="${x - 5}" y="${y - 22}" width="10" height="6" rx="1.5" fill="url(#ltbrass)"/>
        ${halo(x, y, 34, .7)}
        <circle cx="${x}" cy="${y}" r="17" fill="#fff" fill-opacity=".07" stroke="#fff" stroke-opacity=".4"/>
        <circle class="lit" cx="${x}" cy="${y}" r="16" fill="url(#ltfill)" style="--k:.95"/>
        <path class="wire" d="M${x - 4} ${y + 4} q2 -6 4 0 t4 0"/>
        <circle cx="${x}" cy="${y}" r="17" fill="url(#ltglass)"/></g>`;
      return `<rect x="46" y="16" width="108" height="7" rx="3.5" fill="url(#ltbrass)"/><path d="M100 0 V16" stroke="#2f3439" stroke-width="2"/>
      <ellipse class="lit" cx="100" cy="174" rx="80" ry="7" fill="var(--lc)" style="--k:.3" filter="url(#ltsoft)"/>
      ${globe(66, 92, 's1')}${globe(134, 84, 's2')}${globe(100, 124, 's3')}`;
    },
    // lampe de bureau articulée : l'ampoule brille sous l'abat-jour et éclaire le plan de travail
    desk_lamp: () => `<rect x="0" y="168" width="200" height="12" fill="#2a2420"/>
      <path class="lit beam" d="M126 92 L108 168 L200 168 L168 66 Z" fill="url(#ltcone)" style="--k:.7"/>
      <ellipse class="lit" cx="156" cy="168" rx="44" ry="5" fill="var(--lc)" style="--k:.55" filter="url(#ltsoft)"/>
      <ellipse cx="54" cy="166" rx="26" ry="6" fill="url(#ltsteel)"/><rect x="50" y="150" width="8" height="16" rx="2" fill="#7c838b"/>
      <path d="M54 152 L74 96 L126 56" fill="none" stroke="url(#ltsteel)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="74" cy="96" r="5" fill="#9aa1a8"/><circle cx="128" cy="58" r="4.5" fill="#9aa1a8"/>
      <g transform="rotate(-32 140 66)"><path d="M126 52 L154 52 L166 80 L114 80 Z" fill="#4c555e"/><path d="M126 52 L134 52 L118 80 L114 80 Z" fill="#fff" fill-opacity=".14"/>
       <ellipse cx="140" cy="80" rx="26" ry="4.5" fill="#2a2f35"/><ellipse class="lit" cx="140" cy="80" rx="24" ry="4" fill="url(#ltfill)" style="--k:1"/></g>`,
    // lampadaire trépied : l'abat-jour en tissu rayonne et la lumière filtre en haut et en bas
    floor_lamp: () => `<path class="lit beam" d="M70 42 L40 0 L160 0 L130 42 Z" fill="url(#ltup)" style="--k:.55"/>
      <path class="lit beam" d="M72 104 L52 160 L148 160 L128 104 Z" fill="url(#ltcone)" style="--k:.45"/>
      <path d="M100 104 L64 178 M100 104 L136 178 M100 104 L102 172" stroke="#b07a46" stroke-width="4" stroke-linecap="round"/>
      <circle cx="100" cy="106" r="4" fill="#7a5530"/>
      ${halo(100, 74, 56, .45)}
      <path d="M70 42 L130 42 L140 106 L60 106 Z" fill="#e9e1d2"/>
      <path class="lit" d="M70 42 L130 42 L140 106 L60 106 Z" fill="url(#ltfill)" style="--k:.95"/>
      <path d="M70 42 L84 42 L76 106 L60 106 Z" fill="#000" fill-opacity=".1"/><path d="M118 42 L130 42 L140 106 L126 106 Z" fill="#000" fill-opacity=".14"/>
      <path d="M70 42 L130 42 M60 106 L140 106" stroke="#c9bda7" stroke-width="1.5"/>`,
    // lustre à pampilles : les bougies s'allument en vacillant, les cristaux scintillent
    chandelier: () => {
      const candles = [[46, 92], [72, 82], [100, 78], [128, 82], [154, 92]];
      const arm = (x, y) => `<path d="M100 104 C${(100 + x) / 2} 128 ${x} 120 ${x} ${y + 18}" fill="none" stroke="url(#ltbrass)" stroke-width="4" stroke-linecap="round"/>`;
      const candle = ([x, y]) => `<ellipse cx="${x}" cy="${y + 18}" rx="7" ry="2.5" fill="url(#ltbrass)"/><rect x="${x - 3.5}" y="${y + 2}" width="7" height="16" rx="1.5" fill="#f4efe6"/>
        <circle class="lit halo lcf" cx="${x}" cy="${y - 3}" r="12" style="--k:.6" filter="url(#ltsoft)"/>
        <path class="lit flick" d="M${x} ${y - 10} C${x + 4} ${y - 4} ${x + 4} ${y + 2} ${x} ${y + 2} C${x - 4} ${y + 2} ${x - 4} ${y - 4} ${x} ${y - 10} Z" fill="url(#ltfill)" style="--k:1"/>
        <path d="M${x} ${y - 10} C${x + 4} ${y - 4} ${x + 4} ${y + 2} ${x} ${y + 2} C${x - 4} ${y + 2} ${x - 4} ${y - 4} ${x} ${y - 10} Z" fill="#fff" fill-opacity=".14" stroke="#fff" stroke-opacity=".3" stroke-width=".8"/>`;
      const crystal = (x, y) => `<path d="M${x} ${y} L${x + 3} ${y + 6} L${x} ${y + 13} L${x - 3} ${y + 6} Z" fill="#e8f3ff" fill-opacity=".75" stroke="#fff" stroke-opacity=".6" stroke-width=".6"/>`;
      const sparks = [[61, 128], [100, 146], [139, 128], [80, 118], [120, 118]].map(([x, y]) => `<path class="spark" d="M${x} ${y - 5} L${x + 1.2} ${y - 1.2} L${x + 5} ${y} L${x + 1.2} ${y + 1.2} L${x} ${y + 5} L${x - 1.2} ${y + 1.2} L${x - 5} ${y} L${x - 1.2} ${y - 1.2} Z" fill="#fff"/>`).join('');
      return `${halo(100, 96, 84, .4)}
      <rect x="90" y="0" width="20" height="6" rx="2" fill="url(#ltbrass)"/><path d="M100 6 V44" stroke="#9c7a3a" stroke-width="2" stroke-dasharray="3 2"/>
      <path d="M94 44 L106 44 L104 64 Q110 70 106 78 L108 104 L92 104 L94 78 Q90 70 96 64 Z" fill="url(#ltbrass)"/>
      ${candles.map(([x, y]) => arm(x, y)).join('')}
      <circle cx="100" cy="106" r="7" fill="url(#ltbrass)"/>
      ${[[61, 122], [80, 112], [100, 132], [120, 112], [139, 122]].map(([x, y]) => `<path d="M${x} ${y - 8} V${y}" stroke="#d9c79a" stroke-width=".6"/>${crystal(x, y)}`).join('')}
      ${candles.map(candle).join('')}${sparks}`;
    },
    // spots de piscine, vus de dans le bassin : paroi carrelée, projecteurs encastrés (collerette blanche, anneau inox, lentille et couronne de LED),
    // halo de la couleur de la lumière qui éclaire le carrelage, reflets d'eau qui ondulent (caustiques), surface en haut, bulles
    pool_spot: (c) => {
      const n = Math.max(1, Math.min(4, Math.round(Number(c && c.spot_count) || 3))), pos = { 1: [[100, 104]], 2: [[64, 104], [136, 104]], 3: [[46, 106], [100, 106], [154, 106]], 4: [[36, 82], [164, 82], [36, 134], [164, 134]] }[n];
      const leds = (x, y) => Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return `<circle class="lit" cx="${(x + Math.cos(a) * 9).toFixed(1)}" cy="${(y + Math.sin(a) * 9).toFixed(1)}" r="1.5" fill="#fff" style="--k:1"/>`; }).join('');
      const spot = ([x, y]) => `<circle class="lit halo lcf" cx="${x}" cy="${y}" r="58" style="--k:.62" filter="url(#ltblur)"/><circle class="lit lcf" cx="${x}" cy="${y}" r="26" style="--k:.5" filter="url(#ltsoft)"/>
        <circle cx="${x}" cy="${y}" r="20" fill="url(#ltflange)" stroke="#aeb7bf" stroke-width="1"/>
        ${[45, 135, 225, 315].map((d) => `<circle cx="${(x + Math.cos(d * Math.PI / 180) * 16.5).toFixed(1)}" cy="${(y + Math.sin(d * Math.PI / 180) * 16.5).toFixed(1)}" r="1.5" fill="#8d969e"/>`).join('')}
        <circle cx="${x}" cy="${y}" r="14" fill="url(#ltsteel2)" stroke="#6f767e" stroke-width="1"/><circle cx="${x}" cy="${y}" r="11.5" fill="#1d2126"/>
        <circle class="lit" cx="${x}" cy="${y}" r="11.5" fill="url(#ltspot)" style="--k:1"/>${leds(x, y)}
        <circle class="lit" cx="${x}" cy="${y}" r="3.2" fill="#fff" style="--k:1"/><path d="M${x - 8} ${y - 6} A10 10 0 0 1 ${x + 2} ${y - 11}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.4" stroke-linecap="round"/>`;
      const tiles = Array.from({ length: 11 }, (_, i) => `<path d="M0 ${44 + i * 14} H200"/>`).join('') + Array.from({ length: 15 }, (_, i) => `<path d="M${i * 14} 44 V180"/>`).join('');
      return `<rect x="0" y="0" width="200" height="180" fill="url(#ltwall)"/>
      <g stroke="#0b3d63" stroke-opacity=".35" stroke-width="1" fill="none">${tiles}</g>
      <rect class="lit" x="0" y="44" width="200" height="136" fill="var(--lc)" style="--k:.22"/>
      <g class="caus" fill="none" stroke="#fff" stroke-linecap="round">
        <path class="c1" d="M-20 70 q14 -10 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0" stroke-width="2.2"/><path class="c2" d="M-20 100 q14 10 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0" stroke-width="1.8"/>
        <path class="c1" d="M-20 132 q14 -9 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0" stroke-width="2"/><path class="c2" d="M-20 160 q14 9 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0" stroke-width="1.6"/></g>
      ${pos.map(spot).join('')}
      <g>${[[24, 168, 0], [70, 172, 1.5], [128, 170, 2.6], [176, 169, .8], [102, 173, 3.2]].map(([x, y, d]) => `<circle class="bub" cx="${x}" cy="${y}" r="1.7" style="animation-delay:${-d}s"/>`).join('')}</g>
      <rect x="0" y="0" width="200" height="44" fill="url(#ltsurf)"/><g class="wavew"><path class="wave" d="M-20 44 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 V30 H-20 Z" fill="#dff3ff" fill-opacity=".85"/></g>
      <rect x="0" y="0" width="200" height="14" fill="#f2efe8"/><rect x="0" y="12" width="200" height="3" fill="#cfc9ba"/>`;
    },
    // spot de jardin planté dans la pelouse : la lentille s'allume et un faisceau monte vers le ciel
    garden_spotlight: () => `<path class="lit beam" d="M86 60 L40 0 L160 0 L114 60 Z" fill="url(#ltup)" style="--k:.8"/>
      <g><circle class="mote" cx="92" cy="50" r="1.4"/><circle class="mote" cx="108" cy="46" r="1.1"/><circle class="mote" cx="100" cy="54" r="1.6"/><circle class="mote" cx="96" cy="40" r="1"/></g>
      <path d="M0 160 Q50 152 100 158 T200 156 V180 H0 Z" fill="#20361f"/>
      <g fill="#3f7a3a">${[12, 34, 58, 142, 166, 188].map((x) => `<path d="M${x} 162 l-4 -14 l6 12 l2 -16 l3 18 l6 -12 l-3 14 Z"/>`).join('')}</g>
      <path d="M96 140 L100 172 L104 140 Z" fill="#7c838b"/>
      <rect x="86" y="70" width="28" height="64" rx="5" fill="url(#ltsteel)"/>
      ${[86, 98, 110, 122].map((y) => `<path d="M86 ${y} H114" stroke="#4d535a" stroke-width="1.2" opacity=".6"/>`).join('')}
      <rect x="90" y="132" width="20" height="9" rx="2" fill="#5a6067"/>
      <ellipse cx="100" cy="68" rx="15" ry="5" fill="#3b4046"/><ellipse cx="100" cy="64" rx="15" ry="5" fill="url(#ltsteel)"/>
      <ellipse cx="100" cy="64" rx="11" ry="3.5" fill="#2a2f35"/><ellipse class="lit" cx="100" cy="64" rx="11" ry="3.5" fill="url(#ltfill)" style="--k:1"/>
      <ellipse class="lit" cx="100" cy="60" rx="22" ry="10" fill="var(--lc)" style="--k:.45" filter="url(#ltsoft)"/>`,
    // spots encastrés vus de dessous : collerette blanche à plat au plafond, diffuseur en léger retrait qui s'éclaire
    // uniformément, halo sur le plafond autour ; 1 à 4 spots (spot_count), allumés en cascade
    ceiling_spot: (c) => {
      const n = Math.max(1, Math.min(4, Math.round(Number(c && c.spot_count) || 1)));
      const L = { 1: [[100, 90, 34]], 2: [[60, 90, 28], [140, 90, 28]], 3: [[100, 56, 23], [56, 124, 23], [144, 124, 23]],
        4: [[58, 56, 23], [142, 56, 23], [58, 124, 23], [142, 124, 23]] }[n];
      const spot = ([x, y, r], i) => `<g class="spot" style="--d:${(i * 0.15).toFixed(2)}s">
        <circle class="lit halo lcf" cx="${x}" cy="${y}" r="${r * 2.3}" style="--k:.55" filter="url(#ltblur)"/>
        <circle cx="${x}" cy="${y + 1.5}" r="${r + 1}" fill="#000" opacity=".35" filter="url(#ltsoft)"/>
        <circle cx="${x}" cy="${y}" r="${r}" fill="url(#ltbezel)"/>
        <circle cx="${x}" cy="${y}" r="${r * 0.72}" fill="#b7bcc3"/>
        <circle cx="${x}" cy="${y}" r="${r * 0.68}" fill="url(#ltdiff)"/>
        <circle class="lit" cx="${x}" cy="${y}" r="${r * 0.7}" fill="url(#ltspot)" style="--k:1"/>
        <circle class="lit" cx="${x}" cy="${y}" r="${r * 0.9}" fill="var(--lc)" style="--k:.35" filter="url(#ltsoft)"/></g>`;
      // le plafond est le fond de la scène (.stage.ceil), pour remplir aussi les côtés en compact
      return `        <rect class="lit" x="-300" y="-100" width="800" height="380" fill="var(--lc)" style="--k:.12"/>
        ${L.map(spot).join('')}`;
    },
    // sapin de Noël : guirlande d'ampoules qui clignotent en séquence et étoile qui rayonne
    christmas_tree: () => {
      const bulbs = [[78, 64], [96, 70], [114, 66], [70, 96], [88, 104], [108, 104], [128, 98], [62, 132], [80, 140], [100, 142], [120, 140], [140, 134]];
      const cols = ['#ff4b4b', '#ffd54f', '#4fc3f7', '#69f0ae', '#ff80ab', '#ffa726'];
      return `<path d="M100 22 L132 70 L118 70 L146 106 L128 106 L158 146 L42 146 L72 106 L54 106 L82 70 L68 70 Z" fill="#1f6b3a"/>
      <path d="M100 22 L132 70 L118 70 L146 106 L128 106 L158 146 L100 146 Z" fill="#000" fill-opacity=".14"/>
      <path d="M78 62 Q100 76 120 64 M68 94 Q98 112 132 96 M58 130 Q100 148 144 132" fill="none" stroke="#d6dde3" stroke-width="1" opacity=".7"/>
      <rect x="92" y="146" width="16" height="12" fill="#6b4524"/><path d="M80 156 L120 156 L114 176 L86 176 Z" fill="#e8edf2"/><path d="M80 156 L120 156" stroke="#c9d1d8" stroke-width="2"/>
      ${bulbs.map(([x, y], i) => `<circle class="xb" cx="${x}" cy="${y}" r="3.6" fill="${cols[i % cols.length]}" data-i="${i}" style="animation-delay:${-(i % 4) * 0.6}s"/>`).join('')}
      <g class="star"><g class="rays"><path d="M100 2 V-6 M100 38 V46 M82 20 H74 M118 20 H126 M88 8 L83 3 M112 8 L117 3 M88 32 L83 37 M112 32 L117 37" stroke="#ffe082" stroke-width="1.6" stroke-linecap="round"/></g>
       <path d="M100 6 L104 16 L115 17 L106 24 L109 35 L100 29 L91 35 L94 24 L85 17 L96 16 Z" fill="#e0b84a"/>
       <path class="lit" d="M100 6 L104 16 L115 17 L106 24 L109 35 L100 29 L91 35 L94 24 L85 17 L96 16 Z" fill="#ffe27a" style="--k:1"/></g>`;
    },
  };

  // plafonnier globe : photo détourée intégrée (pas de dessin), même traitement que l'option image (éclairée selon la luminosité, lueur de la couleur de l'ampoule)
  // ampoules Philips Hue (option model) : photo détourée « éteinte » (diffuseur dépoli neutre) et masque du diffuseur ;
  // le masque reste dans le code (préfixe data: séparé) : le build sort les images dans dist/assets et ne les réhydrate que dans
  // les attributs src / href, pas dans la variable CSS --m qui sert de mask-image
  // à l'allumage, le diffuseur prend la couleur de l'ampoule (multiplication, le modelé reste) et une lueur claire selon la luminosité
  // Les Signe affichent la couleur globale de l'entité, sans déduire les zones du dégradé.
  const LAMPS = [
    ['floor_lamp', 'hue_signe_floor', 'Philips Hue Signe Gradient Floor'],
    ['desk_lamp', 'hue_signe_table', 'Philips Hue Signe Gradient Table'],
    ['desk_lamp', 'hue_bloom', 'Philips Hue Bloom'],
    ['desk_lamp', 'hue_go', 'Philips Hue Go'],
  ].flatMap(([kind, id, label]) => (id === 'hue_go' ? ['white'] : ['black', 'white'])
    .map((finish) => ({ kind, id, label, finish, value: id + '_' + finish })));

  const hueLamp = (m) => {
    const white = m.finish === 'white', table = m.id === 'hue_signe_table';
    const ink = white ? '#adb4bf' : '#12141b', edge = white ? '#f8fbff' : '#555863';
    const base = `<defs>
      <radialGradient id="hue-falloff"><stop stop-color="var(--lc)" stop-opacity=".97"/><stop offset=".45" stop-color="var(--lc)" stop-opacity=".45"/><stop offset="1" stop-color="var(--lc)" stop-opacity="0"/></radialGradient>
      <linearGradient id="hue-coat"><stop stop-color="${ink}"/><stop offset=".23" stop-color="${edge}"/>
       <stop offset=".86" stop-color="${ink}"/><stop offset="1" stop-color="${edge}"/></linearGradient>
      <linearGradient id="hue-core" x2="0" y2="1"><stop stop-color="var(--lc)"/><stop offset=".5" stop-color="color-mix(in srgb,var(--lc) 65%,white)"/><stop offset="1" stop-color="var(--lc)"/></linearGradient>
    </defs><ellipse cx="101" cy="163" rx="59" ry="6" opacity=".32" filter="url(#ltsoft)"/>`;
    if (m.id.startsWith('hue_signe')) {
      const w = table ? 20 : 9, y = table ? 147 : 137, r = table ? 4 : 2, top = table ? 26 : 8;
      return `<g class="hue-signe">${base}
       <ellipse class="lit halo" cx="100" cy="85" rx="83" ry="92" fill="url(#hue-falloff)" style="--k:.64"/>
       <path d="M100 160C123 171 152 160 179 171" fill="none" stroke="${ink}" stroke-width="1.4"/>
       <path d="M${100-w} ${y}v${161-y}a${w} 4 0 0 0 ${2*w} 0V${y}Z" fill="url(#hue-coat)"/>
       <ellipse cx="100" cy="${y}" rx="${w}" ry="4" fill="${edge}" stroke="${ink}"/>
       <rect x="${100-r*1.5}" y="${top}" width="${r*2.5}" height="${y-top}" rx="1" fill="${ink}"/>
       <rect x="${100-r}" y="${top}" width="${r*1.6}" height="${y-top}" fill="#d5d7db"/>
       <rect class="lit" x="${100-r}" y="${top}" width="${r*1.6}" height="${y-top}" fill="url(#hue-core)"/>
       <path class="lit beam lcs" d="M100 ${top}V${y}" stroke-width="11" filter="url(#ltsoft)" style="--k:.55"/></g>`;
    }
    const go = m.id === 'hue_go';
    return `<g class="${go ? 'hue-go' : 'hue-bloom'}">${base}
      <ellipse class="lit halo" cx="126" cy="77" rx="95" ry="84" fill="url(#hue-falloff)" style="--k:.78"/>
      ${go ? '<rect x="74" y="141" width="38" height="19" rx="6" fill="#b9c3cd"/>' :
        `<path d="M80 152Q34 169 9 157" fill="none" stroke="${ink}" stroke-width="2"/>
         <path d="M84 119l-25 35q13 13 51 2v-26" fill="url(#hue-coat)"/>`}
      <g transform="translate(110 92) rotate(39)">
       <path d="M-72 0A72 70 0 0 0 72 0" fill="url(#hue-coat)" stroke="${ink}"/>
       ${go ? '<path class="lit lcf" d="M-72 0A72 70 0 0 0 72 0"/>' : ''}
       <ellipse rx="72" ry="32" fill="${edge}" stroke="${ink}" stroke-width="2"/>
       <ellipse rx="68" ry="29" fill="url(#ltbezel)"/>
       <ellipse class="lit" rx="68" ry="29" fill="url(#hue-core)"/>
       <ellipse class="lit beam" rx="58" ry="22" fill="url(#ltfill)"/>
       ${go ? '' : '<ellipse rx="54" ry="23" fill="none" stroke="#747a84" opacity=".34"/>'}
       <ellipse rx="68" ry="29" fill="url(#ltglass)"/>
      </g></g>`;
  };

  const HUE = {
    // IKEA VARMBLIXT connectée (« donut », lampe de bureau, #1150) : tout le verre s'éclaire, le socle prend un reflet
    ikea_varmblixt: { off: {"off": window.__acImg("lights",6)}.off, mask: 'data:image/webp;base64,' + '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', ar: 1.739 },
    hue_white: { off: window.__acImg("lights",0), mask: 'data:image/webp;base64,' + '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' },
    hue_candle: { off: window.__acImg("lights",1), mask: 'data:image/webp;base64,' + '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' },
    hue_color: { off: window.__acImg("lights",2), mask: 'data:image/webp;base64,' + 'UklGRoQEAABXRUJQVlA4WAoAAAAQAAAAtgAAUwEAQUxQSLwDAAABkCxr29o2v+XISsqeUJmZ1DroutxumT3KNtNVd13xNndQZpXRVxBmu3wRgTI4csaRZqxfPxjeVWcUEQ4cSYqbGSJW7OCDNVmskA+QglJRNS/LK/VoTJJRvbJcY1JVSAlSUblDtNMwO3sk2WkaO7mjVypdFZUdU94Q9X34OmFJcuLrhz7u6LFDryrF6mMFle7LHaLJKUeaU5P80aNDzwh68UkV1fUxgkr3lR+ifIyeJ/SMoNNSVSmm4+7I+RhBFehb+K6ecaOk3nAXyXG7cj7hMSqicaOljHAXsEHRWMdl+opcygj3Dr1SUwr1TEbi4scthXB3mfFIzijMM/k4xTluiUknvqYexyP0/Mr/M2l5Wkq0wcoZ1PwKB/NjcZ/J0jbo+XWwJg8lGI7EpZ/J0ptfI28O12qK7PSvPWim3GcSCrOjCSMi80UcmLkputNIjFAWmPI99djYsWmmaAltvtre9+F71hEigsnVea1uulhRZuzs+EVPf0jG5J9ka0TEVLTK+jMfMw4wTv1O3RAwlZlb4o/f/7YdaOVvsrUuHOR8ptfdGKa/uLCZ73mpIzAz0pr861roijXy5nA1q2hbb6R+i3/QpI43B8MBb10ZH3JtjGXErNO8dd3j8SkHJa2kUUs3BWuNpOXAhP09QTcFwgcT320XYJu0OnMk6yCllYxXBtw+dBvQpq+Pc1VIN8dzbXirih1daQcs7HFTD1UaHzIOWqY7oppufrXhwurbVRHtSDtwkflgVMZ6LLywv5o6BcQOzLB6Yv9pI90RRb6owLyEc1eekBfMmNf5PTEN9ltVxa4+C7EypOUciJWBkOsArCQB1wFYSYjrwKvMQYv1WICVhLhCwEpCKCFeJaGFgJW0ELCSFgJW0kLASo8QrtIrhKv0CuEq8QrtcUrpFaL9WZEwhFh/VSQsIdCjVgUIwStMd+1wjwrXkR15qIeYW/gejmShbqvwOsIH34xlMfpbatl7y4LVhxPfbZh+dqlt+ZiBmuLYB0Ga4jgHQZrieAeBWzN2aoGtWfviQK4nuO66x19tiK9T/KYq40MG5OuUyIHBAuTLVbojKgGQqVkk02HMFmKZDuLOa8FMB3CFL5rp8G0XJ8KZDt6CQjzTIVtQSNDdHwxsQSGDsjVt3Z+/IGLyrq4SKc6ItT16DohPb51dUib579J5R89dvgKHl8+3bqwgklTnbztw9PgJLDx+eH/dHEX+37wzFyxfux4L1y0PlysENX3/4fsP33/4/sP3H77/8P2H7z98/+H7D785EFZQOCCiAAAAcBEAnQEqtwBUAT6dTqROJaQjoiAoALATiWlu4XdhG0AJ7APfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99smIAAD+/9YYAAAAAAAAAAAA' },
    hue_gu10: { off: window.__acImg("lights",3), mask: 'data:image/webp;base64,' + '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' },
    // globe à filament : en plus, le filament (spirale et tige, net) et son halo flou, qui s'illuminent à l'allumage
    hue_filament: { off: window.__acImg("lights",4), mask: 'data:image/webp;base64,' + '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', fil: 'data:image/webp;base64,' + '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', halo: 'data:image/webp;base64,' + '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' },
  };
  const GLOBE_IMG = window.__acImg("lights",5);

  // couleur par défaut de chaque luminaire (blanc chaud, sauf les cas particuliers)
  const KINDS = {
    light_bulb: { color: '#ffc46b', re: /ampoule|bulb|lampe|lamp/i, icon: 'mdi:lightbulb' },
    color_bulb: { color: '#ff7ad9', re: /ampoule|bulb|rgb|couleur|color|hue/i, icon: 'mdi:lightbulb-variant' },
    filament_bulb: { color: '#ff9f3d', re: /filament|edison|vintage|ampoule|bulb/i, icon: 'mdi:lightbulb-on-outline' },
    pendant_light: { color: '#ffc46b', re: /suspension|pendant|cuisine|kitchen|ilot|island|table/i, icon: 'mdi:ceiling-light' },
    pendant_cluster: { color: '#ffbf5e', re: /suspension|pendant|cluster|grappe|salon|living/i, icon: 'mdi:ceiling-light-multiple' },
    desk_lamp: { color: '#ffd8a0', re: /bureau|desk|lampe|lamp/i, icon: 'mdi:desk-lamp' },
    floor_lamp: { color: '#ffc46b', re: /lampadaire|floor|lampe|lamp|salon/i, icon: 'mdi:floor-lamp' },
    chandelier: { color: '#ffb44d', re: /lustre|chandelier/i, icon: 'mdi:chandelier' },
    pool_spot: { color: '#4fc3ff', re: /piscine|pool|spot|projecteur|underwater|bassin/i, icon: 'mdi:pool' },
    garden_spotlight: { color: '#fff1c9', re: /jardin|garden|spot|exterieur|outdoor/i, icon: 'mdi:spotlight-beam' },
    christmas_tree: { color: '#ffd54f', re: /sapin|noel|noël|christmas|xmas|guirlande/i, icon: 'mdi:pine-tree' },
    ceiling_spot: { color: '#ffd9a0', re: /spot|encastr|downlight|recessed|plafond|ceiling/i, icon: 'mdi:light-recessed' },
    ceiling_globe: { color: '#ffe2b0', re: /globe|boule|plafonnier|opaline|ceiling|plafond/i, icon: 'mdi:ceiling-light' },
  };
  // couleurs proposées par le bouton « Couleur » de l'ampoule couleur
  const modesOf = (a) => (Array.isArray(a.supported_color_modes) ? a.supported_color_modes : []);
  const PRESETS = [[255, 122, 217], [64, 156, 255], [52, 211, 153], [255, 196, 70], [255, 82, 82], [167, 114, 255]];

  // température de blanc (K) → couleur affichable
  const kelvin = (k) => {
    const t = Math.max(1000, Math.min(12000, k)) / 100;
    const cl = (v) => Math.round(Math.max(0, Math.min(255, v)));
    const r = t <= 66 ? 255 : cl(329.698727446 * Math.pow(t - 60, -0.1332047592));
    const g = t <= 66 ? cl(99.4708025861 * Math.log(t) - 161.1195681661) : cl(288.1221695283 * Math.pow(t - 60, -0.0755148492));
    const b = t >= 66 ? 255 : t <= 19 ? 0 : cl(138.5177312231 * Math.log(t - 10) - 305.0447927307);
    return `rgb(${r},${g},${b})`;
  };
  // préréglages de couleur (option presets) : seulement des triplets [r, g, b] entiers 0-255 (rien de brut dans le HTML)
  const rgb3 = (v) => (Array.isArray(v) && v.length === 3 ? v.map((x) => Math.max(0, Math.min(255, Math.round(Number(x) || 0)))) : null);
  const presetsOf = (c) => { const l = Array.isArray(c.presets) ? c.presets.map(rgb3).filter(Boolean) : []; return l.length ? l : PRESETS; };
  // couleur de l'option : [r, g, b] (sélecteur de l'éditeur) ou texte CSS (#ffaa00, orange…)
  const cfgColor = (v) => (Array.isArray(v) && v.length === 3 ? `rgb(${v.map((x) => Math.round(Number(x) || 0)).join(',')})` :
    typeof v === 'string' && /^[#a-z0-9(),.\s%]+$/i.test(v.trim()) ? v.trim() : '');

  class ApplianceLightCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'power energy', entity: 'light:main|light+one;light+one',
      };
    }

    // config exposée sous le nom standard : card-mod (findConfig) lit node.config / node._config

    get _config() { return this._c; }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { show_status: true, show_controls: true, show_brightness: true, show_power: true, show_energy: true, show_button_labels: true, follow_light_color: true, ...c };
      this._built = false; this._lastLc = null;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    // libellé perso (option labels) sinon traduction
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass.states[id]; }
    // entity_bulb : ampoule qui règle la luminosité et la couleur quand `entity` (relais, interrupteur) allume et éteint
    _lt() { return this._c.entity_bulb || this._c.entity; }
    _num(id) { return window.applianceNum(this._st(id)); }
    _unit(id, d) { const s = this._st(id); return (s && s.attributes && s.attributes.unit_of_measurement) || d; }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }

    // drawing of a floodlight with its own state marks (option model of the garden spotlight), unless a picture replaces it
    _floodlight() { const c = this._c; return this.kind === 'garden_spotlight' && c.model === 'unifi_floodlight' && ![c.image, c.image_on, c.image_off].some((x) => String(x || '').trim()) ? c.model : ''; }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const color = this.kind === 'color_bulb', cfgImg = String(this._c.image || '').trim(), imgOn = String(this._c.image_on || '').trim(), imgOff = String(this._c.image_off || '').trim();
      // image_on / image_off : deux photos distinctes ; la photo « allumée » apparaît en fondu selon la luminosité (l'une des deux peut retomber sur `image`)
      const lamp = LAMPS.find((m) => m.kind === this.kind && m.value === this._c.model);
      const pair = !!(imgOn || imgOff), hue = !pair && !cfgImg ? (Object.hasOwn(HUE, this._c.model) && HUE[this._c.model]) : null;
      const img = pair ? (imgOff || cfgImg || imgOn) : cfgImg || (hue ? hue.off : this.kind === 'ceiling_globe' ? GLOBE_IMG : '');
      const usp = this._floodlight();
      root.innerHTML = `<style>${CSS}${usp ? USP.css + '.stage{max-width:calc(320px * var(--illus-scale,1));background:none}.stage svg.usp{margin:0 auto}' : ''}</style><ha-card>
        <div class="head"><div class="title" id="lttitle"></div><div class="badge" id="ltbadge"></div></div>
        <div class="stage${img && this._c.image_background !== true ? ' ph' : this.kind === 'ceiling_spot' ? ' ceil' : ''}">${img ? `<div class="uph${pair ? ' pair' : ''}${hue ? ' hue' : ''}${hue && hue.ar ? ' wide' : ''}"><div class="glow"></div>${hue ? '<div class="hw' + (hue.fil ? ' fil' : '') + (hue.ar ? ' wide' : '') + '" style="--m:url(' + hue.mask + ')' + (hue.ar ? ';--ar:' + hue.ar : '') + (hue.fil ? ';--f:url(' + hue.fil + ');--h:url(' + hue.halo + ')' : '') + '"><div class="hb"><i></i></div>' : ''}<img class="off" draggable="false" src="${esc(img)}" alt="${esc(this._c.name || this._t(this.kind))}">${hue ? '<div class="hl"></div><div class="hg"></div>' + (hue.fil ? '<div class="hh"></div><div class="hf"></div>' : '') + '</div>' : ''}${pair ? `<img class="on" draggable="false" src="${esc(imgOn || cfgImg || imgOff)}" alt="">` : ''}</div>` : usp ? USP.svg(this._c.name || USP.title(usp)) : `<svg viewBox="0 0 200 180" role="img" aria-label="${esc(this._c.name || this._t(this.kind))}">${DEFS}${lamp ? hueLamp(lamp) : SVGS[this.kind](this._c)}</svg>`}<div class="sb" id="ltsb"><input class="bs" id="ltbs" type="range" min="0" max="100" step="1"><span class="sv" id="ltsv"></span></div></div>
        <div class="ctl" id="ltctl">
          <button data-a="on"><ha-icon icon="mdi:lightbulb-on"></ha-icon><span></span></button>
          <button data-a="color" class="hide"><ha-icon icon="mdi:palette"></ha-icon><span></span></button>
          <button data-a="off"><ha-icon icon="mdi:lightbulb-off-outline"></ha-icon><span></span></button>
        </div>
        <div class="pal" id="ltpal"></div>
        <div class="tiles">${[['brightness', 'mdi:brightness-6'], ['power', 'mdi:flash'], ['energy', 'mdi:lightning-bolt-circle']].map(([k, ic]) =>
          `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      // illustration : tap_action / hold_action (appui long 0,5 s) ; par défaut, la fiche de l'entité
      const stage = root.querySelector('.stage'), stop = () => clearTimeout(this._holdTimer);
      // le curseur ne déclenche ni tap_action ni hold_action de la scène
      for (const ev of ['click', 'pointerdown']) root.getElementById('ltsb').addEventListener(ev, (e) => e.stopPropagation());
      stage.addEventListener('click', () => {
        if (this._held) { this._held = false; return; } // clic qui suit un appui long : ignoré
        if (this._c.tap_action) this._run(this._c.tap_action); else this._more(this._c.entity);
      });
      stage.addEventListener('pointerdown', (ev) => {
        this._held = false;
        if (!this._c.hold_action || (ev.button != null && ev.button > 0)) return;
        stop();
        this._holdTimer = setTimeout(() => { this._held = true; window.__acOnRelease(ev, () => this._run(this._c.hold_action)); }, 500);
      });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach((t) => stage.addEventListener(t, stop));
      stage.addEventListener('contextmenu', (ev) => { if (this._c.hold_action) ev.preventDefault(); });
      root.querySelectorAll('.ctl button').forEach((b) => b.addEventListener('click', () => this._action(b.dataset.a)));
      root.getElementById('ltpal').addEventListener('click', (e) => {
        const b = e.target.closest('button[data-sw]'); if (!b || !this._hass || !this._lt()) return;
        const [kind, v] = b.dataset.sw.split(':'), data = { entity_id: this._lt() };
        if (kind === 'k') data.color_temp_kelvin = Number(v); else data.rgb_color = v.split(',').map(Number);
        this._hass.callService('light', 'turn_on', data);
        this._palOpen = false; this._render();
      });
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const k = el.dataset.k; this._more(k === 'brightness' ? this._lt() : this._c[`entity_${k}`]);
      }));
      // curseur de luminosité : la valeur suit le doigt, l'appel part au relâchement (0 = éteindre)
      const bs = root.getElementById('ltbs');
      bs.addEventListener('input', () => { this._sliding = true; root.getElementById('ltsv').textContent = `${bs.value} %`; });
      bs.addEventListener('change', () => {
        const v = Number(bs.value), h = this._hass, id = this._lt();
        this._sliding = false;
        if (!h || !id) return;
        h.callService('light', v > 0 ? 'turn_on' : 'turn_off', v > 0 ? { entity_id: id, brightness_pct: v } : { entity_id: id });
      });
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    // action standard Home Assistant : more-info / toggle / none gérés ici,
    // le reste (navigate, url, perform-action…) confié à Home Assistant via l'événement hass-action
    _run(a0) {
      // confirmation (option HA standard) : fenêtre Annuler / OK avant l'action, retirée ensuite pour ne pas être redemandée par Home Assistant
      const a = a0 && typeof a0 === 'object' && a0.confirmation ? { ...a0, confirmation: undefined } : a0;
      if (window.applianceConfirm) { window.applianceConfirm(this, a0, () => this._run1(a)); return; }
      this._run1(a);
    }
    _run1(a) {
      const c = this._c;
      const type = typeof a === 'string' ? a : a && a.action;
      if (!type || type === 'none' || !this._hass) return;
      if (type === 'more-info') { this._more((a && a.entity) || c.entity); return; }
      if (type === 'toggle' && c.entity) {
        // service adapté au domaine (verrou, scène, script, bouton, cover…), défini dans editor-labels
        if (window.applianceToggle) { window.applianceToggle(this._hass, c.entity); return; }
        const d = c.entity.split('.')[0];
        this._hass.callService(['light', 'switch', 'input_boolean', 'fan'].includes(d) ? d : 'homeassistant', 'toggle', { entity_id: c.entity });
        return;
      }
      this.dispatchEvent(new CustomEvent('hass-action', { detail: { config: { entity: c.entity, tap_action: typeof a === 'string' ? { action: a } : a }, action: 'tap' }, bubbles: true, composed: true }));
    }

    _action(a) {
      const c = this._c, h = this._hass; if (!h || !c.entity) return;
      const d = c.entity.split('.')[0];
      if (a === 'color' && c.color_palette === true) { this._palOpen = !this._palOpen; this._render(); return; } // ouvre ou ferme la palette
      if (a === 'color') {
        // couleur suivante de la liste (presets en configuration, sinon une palette de six teintes)
        const list = presetsOf(c);
        this._preset = ((this._preset ?? -1) + 1) % list.length;
        h.callService('light', 'turn_on', { entity_id: this._lt(), rgb_color: list[this._preset] });
        return;
      }
      if (d === 'light') {
        const data = { entity_id: c.entity };
        // allumage avec la couleur choisie dans la carte, si la carte ne suit pas la couleur de l'ampoule
        if (a === 'on' && c.follow_light_color === false && Array.isArray(c.color)) data.rgb_color = c.color;
        h.callService('light', a === 'on' ? 'turn_on' : 'turn_off', data);
      } else h.callService('homeassistant', a === 'on' ? 'turn_on' : 'turn_off', { entity_id: c.entity });
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card, K = KINDS[this.kind];
      const s = this._st(c.entity), a = (s && s.attributes) || {};
      // couleur, luminosité et modes viennent de l'ampoule (entity_bulb) si elle est configurée, sinon de l'entité principale
      const bs0 = c.entity_bulb && this._st(c.entity_bulb), la = bs0 ? bs0.attributes || {} : a, dl = (this._lt() || '').split('.')[0];
      const raw = s ? String(s.state) : '';
      const pw = this._num(c.entity_power);
      let st;
      if (s && /^(unavailable|unknown)$/.test(raw)) st = 'unavailable';
      else if (s) st = /^(on|true|1|home|open)$/i.test(raw) ? 'on' : 'off';
      else st = !isNaN(pw) ? (pw > Number(c.threshold ?? 1) ? 'on' : 'off') : 'unavailable';

      // couleur : celle de l'ampoule (RVB ou kelvins) si on la suit, sinon l'option color, sinon celle du luminaire
      let col = '';
      if (c.follow_light_color !== false) {
        // kelvins / mireds à null (lampe éteinte) : Number(null) = 0 donnerait un rouge-orangé pendant le fondu
        const pos = (v) => v != null && v !== '' && isFinite(Number(v)) && Number(v) > 0;
        const rgb = rgb3(la.rgb_color);
        if (rgb) col = `rgb(${rgb.join(',')})`;
        else if (pos(la.color_temp_kelvin)) col = kelvin(Number(la.color_temp_kelvin));
        else if (pos(la.color_temp)) col = kelvin(1e6 / Number(la.color_temp));
        // éteinte : on garde la dernière couleur connue de l'ampoule pour le fondu
        if (col) this._lastLc = col; else if (st !== 'on') col = this._lastLc || '';
      }
      col = col || cfgColor(c.color) || K.color;
      // luminosité réelle (tuile) ; plancher de 15 % seulement pour la lueur, pour qu'une lampe très tamisée reste visible
      const briReal = la.brightness != null && isFinite(Number(la.brightness)) ? Number(la.brightness) / 255 : 1;
      const bri = Math.max(0.15, briReal);
      const cycle = (this.kind === 'color_bulb' || this.kind === 'pool_spot') && st === 'on' && (c.color_cycle === true || /loop|rainbow|cycle|colou?r/i.test(String(la.effect || '')));
      card.className = `${st}${cycle ? ' cycle' : ''} ${c.animations === false ? 'noanim' : ''}${c.compact === true ? ' compact' : ''}`;
      card.style.setProperty('--lc', col);
      card.style.setProperty('--b', (st === 'on' ? bri : 0).toFixed(3));
      // photo perso : plafond de l'éclairage de la photo (image_max), plancher de l'éclairage de la photo allumée (image_min) et plafond de la lueur (glow_max), en % de la luminosité de la lampe
      const cap = (v) => (isFinite(Number(v)) && v !== '' && v !== null ? Math.max(0, Math.min(100, Number(v))) / 100 : 1);
      // ampoule Hue (model) : plancher par défaut plus clair, pour qu'une ampoule éteinte reste reconnaissable
      const imin = isFinite(Number(c.image_min)) && c.image_min !== '' && c.image_min !== null ? Math.max(0, Math.min(100, Number(c.image_min))) / 100 : HUE[String(c.model || '')] && !String(c.image || '').trim() ? 0.6 : 0;
      // image_min : plancher de l'éclairage de la photo, lampe allumée (même dimmée très bas) ET éteinte, pour qu'on la reconnaisse toujours
      card.style.setProperty('--pb', (st === 'on' ? Math.max(bri * cap(c.image_max), imin) : imin).toFixed(3));
      card.style.setProperty('--gb', (st === 'on' ? bri * cap(c.glow_max) : 0).toFixed(3));
      // sapin : guirlande d'une seule couleur si multicolor: false
      if (this.kind === 'christmas_tree') r.querySelectorAll('.xb').forEach((el, i) => {
        const multi = c.multicolor !== false, cc = multi ? el.getAttribute('fill') : col;
        el.style.fill = multi ? '' : col; el.style.filter = st === 'on' ? `drop-shadow(0 0 3px ${cc})` : 'none';
      });

      const usp = this._floodlight();
      r.getElementById('lttitle').textContent = c.name || (usp ? USP.title(usp) : this._t(this.kind));
      if (usp) USP.draw(this, [[c.entity, 'light'], ...(Array.isArray(c.indicators) ? c.indicators : []).map((id) => [id])], undefined, st === 'on' ? briReal : 1);
      const badge = r.getElementById('ltbadge'); badge.textContent = this._t(st); badge.style.display = c.show_status === false ? 'none' : '';
      const d = (c.entity || '').split('.')[0];
      const ctl = r.getElementById('ltctl');
      ctl.classList.toggle('hide', c.show_controls === false || !['light', 'switch', 'input_boolean'].includes(d));
      ctl.querySelectorAll('button').forEach((b) => {
        const k = b.dataset.a;
        const txt = this._l(k === 'on' ? 'turn_on' : k === 'off' ? 'turn_off' : 'color');
        const span = b.querySelector('span');
        span.textContent = txt;
        // icônes seules : libellé masqué, conservé en tooltip / accessibilité
        const icoOnly = c.show_button_labels === false;
        span.style.display = icoOnly ? 'none' : '';
        b.classList.toggle('ico', icoOnly);
        b.title = icoOnly ? txt : '';
        if (icoOnly) b.setAttribute('aria-label', txt); else b.removeAttribute('aria-label');
        b.classList.toggle('sel', k === 'on' ? st === 'on' && !cycle : k === 'off' ? st !== 'on' : cycle);
        if (k === 'color') {
          const m = modesOf(la), can = m.some((x) => ['hs', 'xy', 'rgb', 'rgbw', 'rgbww', 'color_temp'].includes(x)) || la.min_color_temp_kelvin != null;
          // bouton Couleur : ampoule couleur (défilement des teintes) ou, avec color_palette, toute lumière qui gère la couleur / le blanc réglable
          b.classList.toggle('hide', dl !== 'light' || !(c.color_palette === true ? can : (this.kind === 'color_bulb' || this.kind === 'pool_spot')));
          if (c.color_palette === true) b.classList.toggle('sel', !!this._palOpen);
        }
      });

      // palette de couleurs (option color_palette) : seulement pour une entité light qui gère la couleur ou le blanc réglable
      const pal = r.getElementById('ltpal');
      const rgbOk = modesOf(la).some((m) => ['hs', 'xy', 'rgb', 'rgbw', 'rgbww'].includes(m)), ctOk = modesOf(la).some((m) => ['color_temp', 'rgbw', 'rgbww'].includes(m)) || la.min_color_temp_kelvin != null;
      const showPal = c.color_palette === true && dl === 'light' && st !== 'unavailable' && (rgbOk || ctOk) && !!this._palOpen;
      pal.classList.toggle('on', showPal);
      if (showPal) {
        const list = presetsOf(c);
        const lo = Number(la.min_color_temp_kelvin) || 2000, hi = Number(la.max_color_temp_kelvin) || 6500;
        const WHITES = [[Math.max(lo, 2700), 'warm', 'rgb(255,167,87)'], [Math.min(Math.max(lo, 4000), hi), 'neutral', 'rgb(255,228,206)'], [Math.min(hi, 6500), 'cold', 'rgb(206,224,255)']];
        const html = (ctOk ? WHITES.map(([k, n, col]) => `<button type="button" style="--sw:${col}" data-sw="k:${k}" title="${esc(this._l('white_' + n))}" aria-label="${esc(this._l('white_' + n))}"></button>`).join('') : '')
          + (ctOk && rgbOk ? '<span class="sep"></span>' : '')
          + (rgbOk ? list.map((rgb) => `<button type="button" style="--sw:rgb(${rgb.join(',')})" data-sw="c:${rgb.join(',')}" aria-label="rgb(${rgb.join(',')})"></button>`).join('') : '');
        if (pal.dataset.h !== html) { pal.innerHTML = html; pal.dataset.h = html; }
      }
      const energy = this._num(c.entity_energy);
      // curseur : option brightness_slider (par défaut sur les spots encastrés), entité light réglable en intensité
      const modes = Array.isArray(la.supported_color_modes) ? la.supported_color_modes : [];
      const dimmable = dl === 'light' && st !== 'unavailable' && (modes.some((m) => m !== 'onoff') || la.brightness != null);
      const slider = dimmable && (c.brightness_slider ?? this.kind === 'ceiling_spot') !== false;
      const pct = st === 'on' && isFinite(Number(la.brightness)) ? Math.max(1, Math.round(Number(la.brightness) / 2.55)) : 0;
      const V = {
        brightness: [!slider && st === 'on' && isFinite(Number(la.brightness)), Math.round(briReal * 100), '%', 'show_brightness'],
        power: [c.entity_power, this._fmt(pw, pw < 10 ? 1 : 0), this._unit(c.entity_power, 'W'), 'show_power'],
        energy: [c.entity_energy, this._fmt(energy, 2), this._unit(c.entity_energy, 'kWh'), 'show_energy'],
      };
      const bs = r.getElementById('ltbs');
      const pos = ['left', 'right'].includes(c.slider_position) ? c.slider_position : 'bottom'; // emplacement : sous l'ampoule (défaut), à gauche ou à droite
      const stg = r.querySelector('.stage');
      stg.classList.toggle('hasbs', slider); stg.classList.toggle('sbl', pos === 'left'); stg.classList.toggle('sbr', pos === 'right');
      r.getElementById('ltsb').classList.toggle('dim', st !== 'on');
      if (slider && !this._sliding) { bs.value = String(pct); r.getElementById('ltsv').textContent = `${pct} %`; }
      bs.setAttribute('aria-label', this._l('brightness'));
      r.querySelectorAll('.tile:not(.extra)').forEach((el) => {
        const [show, val, unit, opt] = V[el.dataset.k];
        el.classList.toggle('hide', !show || c[opt] === false);
        el.querySelector('.lbl').textContent = this._l(el.dataset.k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
    }
  }

  /* ---- éditeur visuel ---- */
  class ApplianceLightCardEditor extends HTMLElement {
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
      const ent = (name, domain) => ({ name, selector: { entity: domain ? { domain } : {} } });
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      this._form.hass = this._hass;
      this._form.data = this._c;
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'labels', selector: { object: {} } },
        ...(LAMPS.some((m) => m.kind === this.kind) ? [{ name: 'model', selector: { select: { mode: 'dropdown', options: [
          { value: '', label: window.applianceEditorLabel('bulb_model_drawing', this._hass) },
          ...LAMPS.filter((m) => m.kind === this.kind).map(({ value, label, finish }) =>
            ({ value, label: label + ' · ' + window.applianceEditorLabel('finish_' + finish, this._hass) })),
          ...(this.kind === 'desk_lamp' ? [{ value: 'ikea_varmblixt', label: 'IKEA VARMBLIXT' }] : []),
        ] } } }] : []),
        ...(['light_bulb', 'color_bulb'].includes(this.kind) ? [{ name: 'model', selector: { select: { mode: 'dropdown', options: [['', window.applianceEditorLabel('bulb_model_drawing', this._hass)], ['hue_white', 'Philips Hue White (A60)'], ['hue_candle', 'Philips Hue White ambiance (E14)'], ['hue_color', 'Philips Hue White and color (A60)'], ['hue_gu10', 'Philips Hue GU10'], ['hue_filament', 'Philips Hue Filament globe (G125)']].map(([value, label]) => ({ value, label })) } } }] : []),
        ...(this.kind === 'garden_spotlight' ? [{ name: 'model', selector: { select: { mode: 'dropdown', options: [{ value: '', label: window.applianceEditorLabel('bulb_model_drawing', this._hass) }, ...USP.options('unifi_floodlight')] } } }, ...(USP.has(this._c.model) ? [{ name: 'indicators', selector: { entity: { multiple: true } } }] : [])] : []),
        ...(this.kind === 'color_bulb' ? [{ name: 'shape', selector: { select: { mode: 'dropdown', options: [['', window.applianceEditorLabel('bulb_shape_a60', this._hass)], ['gu10', 'GU10']].map(([value, label]) => ({ value, label })) } } }] : []),
        { name: 'image', selector: { text: {} } },
        { name: 'image_off', selector: { image: { original: true } } },
        { name: 'image_on', selector: { image: { original: true } } },
        ...(String(this._c.image || '').trim() || this._c.image_on || this._c.image_off ? [
          { name: 'image_background', selector: { boolean: {} } },
          { name: 'image_min', selector: { number: { min: 0, max: 100, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
          { name: 'image_max', selector: { number: { min: 0, max: 100, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
          { name: 'glow_max', selector: { number: { min: 0, max: 100, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        ] : []),
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ent('entity'), ent('entity_bulb', 'light'), ent('entity_power', 'sensor'), ent('entity_energy', 'sensor'),
        { name: 'tap_action', selector: { ui_action: { actions: ['more-info', 'toggle', 'navigate', 'url', 'perform-action', 'none'] } } },
        { name: 'hold_action', selector: { ui_action: { actions: ['more-info', 'toggle', 'navigate', 'url', 'perform-action', 'none'] } } },
        { name: 'confirm_action', selector: { boolean: {} } }, { name: 'confirm_text', selector: { text: {} } },
        { name: 'slider_position', default: 'bottom', selector: { select: { mode: 'dropdown', options: ['bottom', 'left', 'right'].map((value) => ({ value, label: T[window.applianceLang(T, this._c, this._hass)][`slider_${value}`] ?? T.en[`slider_${value}`] })) } } },
        { name: 'color', selector: { color_rgb: {} } },
        { type: 'grid', name: '', schema: [
          bool('follow_light_color'),
          bool('color_palette', false),
          bool('brightness_slider', this.kind === 'ceiling_spot'),
          ...(['color_bulb', 'pool_spot'].includes(this.kind) ? [bool('color_cycle', false)] : []),
          ...(this.kind === 'christmas_tree' ? [bool('multicolor')] : []),
        ] },
        // spots encastrés : nombre de spots pilotés par la même entité
        ...(this.kind === 'pool_spot' ? [{ name: 'spot_count', default: 3, selector: { number: { min: 1, max: 4, step: 1, mode: 'slider' } } }] : []),
        ...(this.kind === 'ceiling_spot' ? [{ name: 'spot_count', default: 1, selector: { number: { min: 1, max: 4, step: 1, mode: 'slider' } } }] : []),
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [
          bool('show_status'), bool('compact', false), bool('show_controls'), bool('show_button_labels'), bool('show_brightness'), bool('show_power'), bool('show_energy'), bool('animations'),
        ] },
      ];
      this._form.computeLabel = (s) => window.applianceEditorLabel(s.name === 'model' ? (this.kind === 'garden_spotlight' ? 'model_drawing' : ['desk_lamp', 'floor_lamp'].includes(this.kind) ? 'mini_pc_model' : 'bulb_model') : s.name, this._hass);
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
    }
  }

  window.customCards = window.customCards || [];
  for (const kind of Object.keys(KINDS)) {
    const tag = `appliance-${kind.replace(/_/g, '-')}-card`;
    const K = KINDS[kind];
    register(tag, class extends ApplianceLightCard {
      get kind() { return kind; }
      static getConfigElement() { return document.createElement(tag + '-editor'); }
      static getStubConfig(hass) {
        const ids = Object.keys((hass && hass.states) || {});
        return { entity: ids.find((i) => i.startsWith('light.') && K.re.test(i)) || ids.find((i) => i.startsWith('light.')) || '' };
      }
    });
    register(tag + '-editor', class extends ApplianceLightCardEditor { get kind() { return kind; } });
    window.customCards.push({ type: tag, name: `Appliance – ${T.en[kind]} / ${T.fr[kind]}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l][kind]])), preview: true,
      description: `${T.fr[kind]} animé(e) : la lumière suit l'état, la luminosité et la couleur de l'ampoule.`,
      documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards' });
  }
})();

})();
