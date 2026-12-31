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
.stage.hasbs:not(.sbl):not(.sbr) .hue-go-table{transform:translateX(14px) scale(.86)}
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
    ['desk_lamp', 'hue_go_table', 'Philips Hue Go portable table lamp'],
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
    // Hue Go portable table lamp (#1150) : seul le bord inférieur diffuse la lumière.
    // La Go en forme de bol conserve son dessin et sa clé hue_go_white.
    if (m.id === 'hue_go_table') {
      const grip = white ? '#92b1a6' : '#61636a';
      const rim = 'M71 53Q100 56 129 53L130 58Q100 62 70 58Z';
      return `<g class="hue-go-table">${base}
       <defs>
        <linearGradient id="go-shade">
         <stop stop-color="${ink}"/><stop offset=".27" stop-color="${edge}"/>
         <stop offset=".72" stop-color="${white ? '#d7dbe0' : '#1a1c21'}"/><stop offset="1" stop-color="${ink}"/>
        </linearGradient>
        <linearGradient id="go-grip">
         <stop stop-color="${grip}"/><stop offset=".35" stop-color="color-mix(in srgb,${grip} 70%,white)"/>
         <stop offset="1" stop-color="color-mix(in srgb,${grip} 72%,black)"/>
        </linearGradient>
       </defs>
       <ellipse class="lit halo" cx="100" cy="66" rx="69" ry="47" fill="url(#hue-falloff)" style="--k:.65"/>
       <path class="lit beam" d="M72 57H128L180 154H20Z" fill="url(#ltcone)" filter="url(#ltsoft)" style="--k:.72"/>
       <ellipse class="lit" cx="100" cy="154" rx="95" ry="24" fill="url(#hue-falloff)" style="--k:.78"/>
       <path d="M69 154Q76 164 81 165Q100 169 119 165Q124 164 131 154Z" fill="#16171b"/>
       <ellipse cx="100" cy="154" rx="31" ry="7" fill="url(#hue-coat)"/>
       <ellipse cx="100" cy="152" rx="31" ry="7" fill="${white ? '#eceef1' : '#303238'}"/>
       <ellipse class="lit lcf" cx="100" cy="152" rx="31" ry="7" style="--k:${white ? .45 : .22}"/>
       <path d="M96.5 57h7v94q-3.5 2-7 0Z" fill="url(#hue-coat)"/>
       <rect x="95.7" y="73" width="8.6" height="32" rx="1.2" fill="url(#go-grip)"/>
       <path class="lit" d="M96.5 58h7v93h-7Z" fill="url(#ltcone)" style="--k:.85"/>
       <path d="M79 13C80 9 120 9 121 13L129 54Q100 57 71 54Z" fill="url(#go-shade)" stroke="${edge}" stroke-width=".45"/>
       <path d="${rim}" fill="url(#ltdiff)"/>
       <path class="lit lcf" d="${rim}" filter="url(#ltsoft)"/>
       <path class="lit" d="${rim}" fill="url(#hue-core)"/>
       <path class="lit" d="M71 57.7Q100 61.5 129 57.7" fill="none" stroke="white" stroke-width="1" style="--k:.8"/>
      </g>`;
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
    ikea_varmblixt: { off: {"off": window.__acImg("lights",0)}.off, mask: 'data:image/webp;base64,' + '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', ar: 1.739 },
    hue_white: { off: window.__acImg("lights",1), mask: 'data:image/webp;base64,' + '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' },
    hue_candle: { off: window.__acImg("lights",2), mask: 'data:image/webp;base64,' + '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' },
    hue_color: { off: window.__acImg("lights",3), mask: 'data:image/webp;base64,' + 'UklGRoQEAABXRUJQVlA4WAoAAAAQAAAAtgAAUwEAQUxQSLwDAAABkCxr29o2v+XISsqeUJmZ1DroutxumT3KNtNVd13xNndQZpXRVxBmu3wRgTI4csaRZqxfPxjeVWcUEQ4cSYqbGSJW7OCDNVmskA+QglJRNS/LK/VoTJJRvbJcY1JVSAlSUblDtNMwO3sk2WkaO7mjVypdFZUdU94Q9X34OmFJcuLrhz7u6LFDryrF6mMFle7LHaLJKUeaU5P80aNDzwh68UkV1fUxgkr3lR+ifIyeJ/SMoNNSVSmm4+7I+RhBFehb+K6ecaOk3nAXyXG7cj7hMSqicaOljHAXsEHRWMdl+opcygj3Dr1SUwr1TEbi4scthXB3mfFIzijMM/k4xTluiUknvqYexyP0/Mr/M2l5Wkq0wcoZ1PwKB/NjcZ/J0jbo+XWwJg8lGI7EpZ/J0ptfI28O12qK7PSvPWim3GcSCrOjCSMi80UcmLkputNIjFAWmPI99djYsWmmaAltvtre9+F71hEigsnVea1uulhRZuzs+EVPf0jG5J9ka0TEVLTK+jMfMw4wTv1O3RAwlZlb4o/f/7YdaOVvsrUuHOR8ptfdGKa/uLCZ73mpIzAz0pr861roijXy5nA1q2hbb6R+i3/QpI43B8MBb10ZH3JtjGXErNO8dd3j8SkHJa2kUUs3BWuNpOXAhP09QTcFwgcT320XYJu0OnMk6yCllYxXBtw+dBvQpq+Pc1VIN8dzbXirih1daQcs7HFTD1UaHzIOWqY7oppufrXhwurbVRHtSDtwkflgVMZ6LLywv5o6BcQOzLB6Yv9pI90RRb6owLyEc1eekBfMmNf5PTEN9ltVxa4+C7EypOUciJWBkOsArCQB1wFYSYjrwKvMQYv1WICVhLhCwEpCKCFeJaGFgJW0ELCSFgJW0kLASo8QrtIrhKv0CuEq8QrtcUrpFaL9WZEwhFh/VSQsIdCjVgUIwStMd+1wjwrXkR15qIeYW/gejmShbqvwOsIH34xlMfpbatl7y4LVhxPfbZh+dqlt+ZiBmuLYB0Ga4jgHQZrieAeBWzN2aoGtWfviQK4nuO66x19tiK9T/KYq40MG5OuUyIHBAuTLVbojKgGQqVkk02HMFmKZDuLOa8FMB3CFL5rp8G0XJ8KZDt6CQjzTIVtQSNDdHwxsQSGDsjVt3Z+/IGLyrq4SKc6ItT16DohPb51dUib579J5R89dvgKHl8+3bqwgklTnbztw9PgJLDx+eH/dHEX+37wzFyxfux4L1y0PlysENX3/4fsP33/4/sP3H77/8P2H7z98/+H7D785EFZQOCCiAAAAcBEAnQEqtwBUAT6dTqROJaQjoiAoALATiWlu4XdhG0AJ7APfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99smIAAD+/9YYAAAAAAAAAAAA' },
    hue_gu10: { off: window.__acImg("lights",4), mask: 'data:image/webp;base64,' + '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' },
    // globe à filament : en plus, le filament (spirale et tige, net) et son halo flou, qui s'illuminent à l'allumage
    hue_filament: { off: window.__acImg("lights",5), mask: 'data:image/webp;base64,' + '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', fil: 'data:image/webp;base64,' + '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', halo: 'data:image/webp;base64,' + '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' },
  };
  const GLOBE_IMG = window.__acImg("lights",6);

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

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const color = this.kind === 'color_bulb', cfgImg = String(this._c.image || '').trim(), imgOn = String(this._c.image_on || '').trim(), imgOff = String(this._c.image_off || '').trim();
      // image_on / image_off : deux photos distinctes ; la photo « allumée » apparaît en fondu selon la luminosité (l'une des deux peut retomber sur `image`)
      const lamp = LAMPS.find((m) => m.kind === this.kind && m.value === this._c.model);
      const pair = !!(imgOn || imgOff), hue = !pair && !cfgImg ? (Object.hasOwn(HUE, this._c.model) && HUE[this._c.model]) : null;
      const img = pair ? (imgOff || cfgImg || imgOn) : cfgImg || (hue ? hue.off : this.kind === 'ceiling_globe' ? GLOBE_IMG : '');
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="lttitle"></div><div class="badge" id="ltbadge"></div></div>
        <div class="stage${img && this._c.image_background !== true ? ' ph' : this.kind === 'ceiling_spot' ? ' ceil' : ''}">${img ? `<div class="uph${pair ? ' pair' : ''}${hue ? ' hue' : ''}${hue && hue.ar ? ' wide' : ''}"><div class="glow"></div>${hue ? '<div class="hw' + (hue.fil ? ' fil' : '') + (hue.ar ? ' wide' : '') + '" style="--m:url(' + hue.mask + ')' + (hue.ar ? ';--ar:' + hue.ar : '') + (hue.fil ? ';--f:url(' + hue.fil + ');--h:url(' + hue.halo + ')' : '') + '"><div class="hb"><i></i></div>' : ''}<img class="off" draggable="false" src="${esc(img)}" alt="${esc(this._c.name || this._t(this.kind))}">${hue ? '<div class="hl"></div><div class="hg"></div>' + (hue.fil ? '<div class="hh"></div><div class="hf"></div>' : '') + '</div>' : ''}${pair ? `<img class="on" draggable="false" src="${esc(imgOn || cfgImg || imgOff)}" alt="">` : ''}</div>` : `<svg viewBox="0 0 200 180" role="img" aria-label="${esc(this._c.name || this._t(this.kind))}">${DEFS}${lamp ? hueLamp(lamp) : SVGS[this.kind](this._c)}</svg>`}<div class="sb" id="ltsb"><input class="bs" id="ltbs" type="range" min="0" max="100" step="1"><span class="sv" id="ltsv"></span></div></div>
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
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => window.applianceEditorLabel(s.name === 'model' ? (['desk_lamp', 'floor_lamp'].includes(this.kind) ? 'mini_pc_model' : 'bulb_model') : s.name, this._hass);
    }
  }

  window.customCards = window.customCards || [];
  for (const kind of Object.keys(KINDS)) {
    const tag = `appliance-${kind.replace(/_/g, '-')}-card`;
    const K = KINDS[kind];
    (window.__acDefine||customElements.define.bind(customElements))(tag, class extends ApplianceLightCard {
      get kind() { return kind; }
      static getConfigElement() { return document.createElement(tag + '-editor'); }
      static getStubConfig(hass) {
        const ids = Object.keys((hass && hass.states) || {});
        return { entity: ids.find((i) => i.startsWith('light.') && K.re.test(i)) || ids.find((i) => i.startsWith('light.')) || '' };
      }
    });
    (window.__acDefine||customElements.define.bind(customElements))(tag + '-editor', class extends ApplianceLightCardEditor { get kind() { return kind; } });
    window.customCards.push({ type: tag, name: `Appliance – ${T.en[kind]} / ${T.fr[kind]}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l][kind]])), preview: true,
      description: `${T.fr[kind]} animé(e) : la lumière suit l'état, la luminosité et la couleur de l'ampoule.`,
      documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards' });
  }
})();
