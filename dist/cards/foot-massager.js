/* Carte « Masseur de pieds shiatsu » — custom:appliance-foot-massager-card
 * Masseur de pieds vu de dessus : deux logements pour les pieds avec leurs rouleaux de pétrissage shiatsu (animés, vitesse selon le
 * niveau), le cadre pointillé et les coussins de compression d'air (qui pulsent) et le rougeoiement de la chaleur ; le bandeau de
 * commande reprend les voyants de l'appareil (durée 15 / 30 min, niveaux L / M / H, chaleur, marche).
 * Pensée pour les appareils à télécommande infrarouge SANS retour d'état (Harmony, Broadlink…) : les boutons appellent une entité
 * (button, script, scene, switch, select, number) ou n'importe quelle action (action_*), et la carte retient l'état commandé
 * (« état supposé », conservé dans le navigateur) avec un compte à rebours de la durée choisie. Dès qu'une vraie entité d'état existe
 * (interrupteur, capteur, select, minuterie…), elle prend le dessus. Tout est facultatif.
 */
(() => {
  const TAG = 'appliance-foot-massager-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Foot massager","off":"Off","on":"Massaging","unavailable":"Unavailable","remaining":"Remaining massage time","assumed":"Estimated state (the device gives no feedback)","btn_power":"Power","btn_timer":"Time","btn_heat":"Heat","btn_kneading":"Kneading","btn_air":"Air compression","v_on":"On","v_off":"Off","lv1":"Low","lv2":"Medium","lv3":"High","min":"min","heat":"Heating","kneading":"Shiatsu kneading","air":"Air compression","timer":"Duration","power":"Electric","energy":"Elec. energy","f_entity_status":"Status (switch / sensor)","f_entity_switch":"Power (switch, button, script…)","f_entity_timer":"Duration 15 / 30 min (button, select, number…)","f_entity_heat":"Heating (switch, button, script…)","f_entity_kneading":"Shiatsu kneading level (button, select, number…)","f_entity_air":"Air compression level (button, select, number…)","f_entity_remaining":"Remaining time (sensor or timer)","f_entity_power":"Power sensor (W)","f_entity_energy":"Energy sensor","f_action_switch":"Power: action instead of entity","f_action_timer":"Duration: action instead of entity","f_action_heat":"Heating: action instead of entity","f_action_kneading":"Kneading: action instead of entity","f_action_air":"Air compression: action instead of entity","f_durations":"Duration cycle (minutes)","f_default_duration":"Duration at power-on (min)","f_default_heat":"Heating at power-on","f_default_kneading":"Kneading level at power-on (0-3)","f_default_air":"Air compression level at power-on (0-3)","f_off_threshold":"On above (W)","f_assumed_state":"Remember the commanded state (IR devices)","f_show_remaining":"Show remaining time","f_show_buttons":"Show buttons","f_show_status":"Show status","f_show_heat":"Heating tile","f_show_kneading":"Kneading tile","f_show_air":"Air compression tile","f_show_timer":"Duration tile","f_show_power":"Power tile","f_show_energy":"Energy tile","f_compact":"Compact layout","f_animations":"Animations"},"de":{"name":"Fußmassagegerät","off":"Aus","on":"Massage","unavailable":"Nicht verfügbar","remaining":"Verbleibende Massagezeit","assumed":"Geschätzter Zustand (das Gerät meldet nichts zurück)","btn_power":"Ein/Aus","btn_timer":"Zeit","btn_heat":"Wärme","btn_kneading":"Kneten","btn_air":"Luftkompression","v_on":"An","v_off":"Aus","lv1":"Niedrig","lv2":"Mittel","lv3":"Hoch","min":"Min.","heat":"Wärme","kneading":"Shiatsu-Kneten","air":"Luftkompression","timer":"Dauer","power":"Strom","energy":"Strom (Energie)","f_entity_status":"Status (Schalter / Sensor)","f_entity_switch":"Ein/Aus (Schalter, Taste, Skript…)","f_entity_timer":"Dauer 15 / 30 Min. (Taste, Select, Number…)","f_entity_heat":"Wärme (Schalter, Taste, Skript…)","f_entity_kneading":"Shiatsu-Knetstufe (Taste, Select, Number…)","f_entity_air":"Luftkompressionsstufe (Taste, Select, Number…)","f_entity_remaining":"Restzeit (Sensor oder Timer)","f_entity_power":"Leistungssensor (W)","f_entity_energy":"Energiesensor","f_action_switch":"Ein/Aus: Aktion statt Entität","f_action_timer":"Dauer: Aktion statt Entität","f_action_heat":"Wärme: Aktion statt Entität","f_action_kneading":"Kneten: Aktion statt Entität","f_action_air":"Luftkompression: Aktion statt Entität","f_durations":"Dauer-Zyklus (Minuten)","f_default_duration":"Dauer beim Einschalten (Min.)","f_default_heat":"Heizung beim Einschalten","f_default_kneading":"Knetstufe beim Einschalten (0-3)","f_default_air":"Luftkompression beim Einschalten (0-3)","f_off_threshold":"Ein ab (W)","f_assumed_state":"Befohlenen Zustand merken (IR-Geräte)","f_show_remaining":"Restzeit anzeigen","f_show_buttons":"Tasten anzeigen","f_show_status":"Status anzeigen","f_show_heat":"Kachel Wärme","f_show_kneading":"Kachel Kneten","f_show_air":"Kachel Luftkompression","f_show_timer":"Kachel Dauer","f_show_power":"Kachel Leistung","f_show_energy":"Kachel Energie","f_compact":"Kompaktes Layout","f_animations":"Animationen"},"es":{"name":"Masajeador de pies","off":"Apagado","on":"Masaje","unavailable":"No disponible","remaining":"Tiempo de masaje restante","assumed":"Estado estimado (el aparato no devuelve su estado)","btn_power":"Encendido","btn_timer":"Tiempo","btn_heat":"Calor","btn_kneading":"Amasado","btn_air":"Compresión de aire","v_on":"On","v_off":"Off","lv1":"Bajo","lv2":"Medio","lv3":"Alto","min":"min","heat":"Calor","kneading":"Amasado shiatsu","air":"Compresión de aire","timer":"Duración","power":"Eléctrica","energy":"Energía eléc.","f_entity_status":"Estado (interruptor / sensor)","f_entity_switch":"Encendido (interruptor, botón, script…)","f_entity_timer":"Duración 15 / 30 min (botón, select, number…)","f_entity_heat":"Calor (interruptor, botón, script…)","f_entity_kneading":"Nivel de amasado shiatsu (botón, select, number…)","f_entity_air":"Nivel de compresión de aire (botón, select, number…)","f_entity_remaining":"Tiempo restante (sensor o temporizador)","f_entity_power":"Sensor de potencia (W)","f_entity_energy":"Sensor de energía","f_action_switch":"Encendido: acción en lugar de entidad","f_action_timer":"Duración: acción en lugar de entidad","f_action_heat":"Calor: acción en lugar de entidad","f_action_kneading":"Amasado: acción en lugar de entidad","f_action_air":"Compresión de aire: acción en lugar de entidad","f_durations":"Ciclo de duraciones (minutos)","f_default_duration":"Duración al encender (min)","f_default_heat":"Calor al encender","f_default_kneading":"Nivel de amasado al encender (0-3)","f_default_air":"Nivel de compresión de aire al encender (0-3)","f_off_threshold":"Encendido por encima de (W)","f_assumed_state":"Recordar el estado ordenado (aparatos IR)","f_show_remaining":"Mostrar el tiempo restante","f_show_buttons":"Mostrar los botones","f_show_status":"Mostrar el estado","f_show_heat":"Tarjeta calor","f_show_kneading":"Tarjeta amasado","f_show_air":"Tarjeta compresión de aire","f_show_timer":"Tarjeta duración","f_show_power":"Tarjeta potencia","f_show_energy":"Tarjeta energía","f_compact":"Diseño compacto","f_animations":"Animaciones"},"fr":{"name":"Masseur de pieds","off":"Arrêt","on":"Massage","unavailable":"Indisponible","remaining":"Durée de massage restante","assumed":"État estimé (l'appareil ne renvoie pas son état)","btn_power":"Marche","btn_timer":"Durée","btn_heat":"Chaleur","btn_kneading":"Pétrissage","btn_air":"Compression d'air","v_on":"On","v_off":"Off","lv1":"Faible","lv2":"Moyen","lv3":"Fort","min":"min","heat":"Chaleur","kneading":"Pétrissage shiatsu","air":"Compression d'air","timer":"Durée","power":"Électrique","energy":"Énergie élec.","f_entity_status":"État (interrupteur / capteur)","f_entity_switch":"Marche (interrupteur, bouton, script…)","f_entity_timer":"Durée 15 / 30 min (bouton, select, number…)","f_entity_heat":"Chaleur (interrupteur, bouton, script…)","f_entity_kneading":"Niveau de pétrissage shiatsu (bouton, select, number…)","f_entity_air":"Niveau de compression d'air (bouton, select, number…)","f_entity_remaining":"Temps restant (capteur ou minuteur)","f_entity_power":"Capteur de puissance (W)","f_entity_energy":"Capteur d'énergie","f_action_switch":"Marche : action à la place de l'entité","f_action_timer":"Durée : action à la place de l'entité","f_action_heat":"Chaleur : action à la place de l'entité","f_action_kneading":"Pétrissage : action à la place de l'entité","f_action_air":"Compression d'air : action à la place de l'entité","f_durations":"Cycle des durées (minutes)","f_default_duration":"Durée à la mise en marche (min)","f_default_heat":"Chaleur à la mise en marche","f_default_kneading":"Niveau de pétrissage à la mise en marche (0-3)","f_default_air":"Niveau de compression d'air à la mise en marche (0-3)","f_off_threshold":"En marche au-dessus de (W)","f_assumed_state":"Retenir l'état commandé (appareils infrarouges)","f_show_remaining":"Afficher le temps restant","f_show_buttons":"Afficher les boutons","f_show_status":"Afficher l'état","f_show_heat":"Tuile chaleur","f_show_kneading":"Tuile pétrissage","f_show_air":"Tuile compression d'air","f_show_timer":"Tuile durée","f_show_power":"Tuile puissance","f_show_energy":"Tuile énergie","f_compact":"Disposition compacte","f_animations":"Animations"},"pt-BR":{"name":"Massageador de pés","off":"Desligado","on":"Massagem","unavailable":"Indisponível","remaining":"Tempo de massagem restante","assumed":"Estado estimado (o aparelho não retorna o estado)","btn_power":"Ligar","btn_timer":"Tempo","btn_heat":"Calor","btn_kneading":"Amassamento","btn_air":"Compressão de ar","v_on":"On","v_off":"Off","lv1":"Baixo","lv2":"Médio","lv3":"Alto","min":"min","heat":"Calor","kneading":"Amassamento shiatsu","air":"Compressão de ar","timer":"Duração","power":"Elétrica","energy":"Energia elétr.","f_entity_status":"Estado (interruptor / sensor)","f_entity_switch":"Ligar (interruptor, botão, script…)","f_entity_timer":"Duração 15 / 30 min (botão, select, number…)","f_entity_heat":"Calor (interruptor, botão, script…)","f_entity_kneading":"Nível de amassamento shiatsu (botão, select, number…)","f_entity_air":"Nível de compressão de ar (botão, select, number…)","f_entity_remaining":"Tempo restante (sensor ou temporizador)","f_entity_power":"Sensor de potência (W)","f_entity_energy":"Sensor de energia","f_action_switch":"Ligar: ação em vez da entidade","f_action_timer":"Duração: ação em vez da entidade","f_action_heat":"Calor: ação em vez da entidade","f_action_kneading":"Amassamento: ação em vez da entidade","f_action_air":"Compressão de ar: ação em vez da entidade","f_durations":"Ciclo de durações (minutos)","f_default_duration":"Duração ao ligar (min)","f_default_heat":"Aquecimento ao ligar","f_default_kneading":"Nível de amassamento ao ligar (0-3)","f_default_air":"Nível de compressão de ar ao ligar (0-3)","f_off_threshold":"Ligado acima de (W)","f_assumed_state":"Lembrar o estado comandado (aparelhos IR)","f_show_remaining":"Mostrar o tempo restante","f_show_buttons":"Mostrar os botões","f_show_status":"Mostrar o estado","f_show_heat":"Cartão calor","f_show_kneading":"Cartão amassamento","f_show_air":"Cartão compressão de ar","f_show_timer":"Cartão duração","f_show_power":"Cartão potência","f_show_energy":"Cartão energia","f_compact":"Layout compacto","f_animations":"Animações"},"pt-PT":{"name":"Massageador de pés","off":"Desligado","on":"Massagem","unavailable":"Indisponível","remaining":"Tempo de massagem restante","assumed":"Estado estimado (o aparelho não devolve o seu estado)","btn_power":"Ligar","btn_timer":"Tempo","btn_heat":"Calor","btn_kneading":"Amassamento","btn_air":"Compressão de ar","v_on":"On","v_off":"Off","lv1":"Baixo","lv2":"Médio","lv3":"Alto","min":"min","heat":"Calor","kneading":"Amassamento shiatsu","air":"Compressão de ar","timer":"Duração","power":"Elétrica","energy":"Energia elétr.","f_entity_status":"Estado (interruptor / sensor)","f_entity_switch":"Ligar (interruptor, botão, script…)","f_entity_timer":"Duração 15 / 30 min (botão, select, number…)","f_entity_heat":"Calor (interruptor, botão, script…)","f_entity_kneading":"Nível de amassamento shiatsu (botão, select, number…)","f_entity_air":"Nível de compressão de ar (botão, select, number…)","f_entity_remaining":"Tempo restante (sensor ou temporizador)","f_entity_power":"Sensor de potência (W)","f_entity_energy":"Sensor de energia","f_action_switch":"Ligar: ação em vez da entidade","f_action_timer":"Duração: ação em vez da entidade","f_action_heat":"Calor: ação em vez da entidade","f_action_kneading":"Amassamento: ação em vez da entidade","f_action_air":"Compressão de ar: ação em vez da entidade","f_durations":"Ciclo de durações (minutos)","f_default_duration":"Duração ao ligar (min)","f_default_heat":"Aquecimento ao ligar","f_default_kneading":"Nível de amassamento ao ligar (0-3)","f_default_air":"Nível de compressão de ar ao ligar (0-3)","f_off_threshold":"Ligado acima de (W)","f_assumed_state":"Lembrar o estado comandado (aparelhos IV)","f_show_remaining":"Mostrar o tempo restante","f_show_buttons":"Mostrar os botões","f_show_status":"Mostrar o estado","f_show_heat":"Cartão calor","f_show_kneading":"Cartão amassamento","f_show_air":"Cartão compressão de ar","f_show_timer":"Cartão duração","f_show_power":"Cartão potência","f_show_energy":"Cartão energia","f_compact":"Layout compacto","f_animations":"Animações"},"sr":{"name":"Масажер за стопала","off":"Искључено","on":"Масажа у току","unavailable":"Недоступно","remaining":"Преостало време масаже","assumed":"Процењено стање (уређај не шаље повратну информацију)","btn_power":"Напајање","btn_timer":"Време","btn_heat":"Грејање","btn_kneading":"Гњечење","btn_air":"Ваздушна компресија","v_on":"Укључено","v_off":"Искључено","lv1":"Ниско","lv2":"Средње","lv3":"Високо","min":"min","heat":"Грејање","kneading":"Шијацу гњечење","air":"Ваздушна компресија","timer":"Трајање","power":"Ел. снага","energy":"Ел. енергија","f_entity_status":"Статус (прекидач / сензор)","f_entity_switch":"Напајање (прекидач, дугме, скрипта…)","f_entity_timer":"Трајање 15 / 30 min (дугме, избор, број…)","f_entity_heat":"Грејање (прекидач, дугме, скрипта…)","f_entity_kneading":"Ниво шијацу гњечења (дугме, избор, број…)","f_entity_air":"Ниво ваздушне компресије (дугме, избор, број…)","f_entity_remaining":"Преостало време (сензор или тајмер)","f_entity_power":"Сензор снаге (W)","f_entity_energy":"Сензор енергије","f_action_switch":"Напајање: радња уместо ентитета","f_action_timer":"Трајање: радња уместо ентитета","f_action_heat":"Грејање: радња уместо ентитета","f_action_kneading":"Гњечење: радња уместо ентитета","f_action_air":"Ваздушна компресија: радња уместо ентитета","f_durations":"Циклус трајања (минути)","f_default_duration":"Трајање при укључивању (min)","f_default_heat":"Грејање при укључивању","f_default_kneading":"Ниво гњечења при укључивању (0–3)","f_default_air":"Ниво ваздушне компресије при укључивању (0–3)","f_off_threshold":"Укључено изнад (W)","f_assumed_state":"Запамти задато стање (IR уређаји)","f_show_remaining":"Прикажи преостало време","f_show_buttons":"Прикажи дугмад","f_show_status":"Прикажи статус","f_show_heat":"Плочица грејања","f_show_kneading":"Плочица гњечења","f_show_air":"Плочица ваздушне компресије","f_show_timer":"Плочица трајања","f_show_power":"Плочица снаге","f_show_energy":"Плочица енергије","f_compact":"Компактан распоред","f_animations":"Анимације"},"sr-Latn":{"name":"Masažer za stopala","off":"Isključeno","on":"Masaža u toku","unavailable":"Nedostupno","remaining":"Preostalo vreme masaže","assumed":"Procenjeno stanje (uređaj ne šalje povratnu informaciju)","btn_power":"Napajanje","btn_timer":"Vreme","btn_heat":"Grejanje","btn_kneading":"Gnječenje","btn_air":"Vazdušna kompresija","v_on":"Uključeno","v_off":"Isključeno","lv1":"Nisko","lv2":"Srednje","lv3":"Visoko","min":"min","heat":"Grejanje","kneading":"Šijacu gnječenje","air":"Vazdušna kompresija","timer":"Trajanje","power":"El. snaga","energy":"El. energija","f_entity_status":"Status (prekidač / senzor)","f_entity_switch":"Napajanje (prekidač, dugme, skripta…)","f_entity_timer":"Trajanje 15 / 30 min (dugme, izbor, broj…)","f_entity_heat":"Grejanje (prekidač, dugme, skripta…)","f_entity_kneading":"Nivo šijacu gnječenja (dugme, izbor, broj…)","f_entity_air":"Nivo vazdušne kompresije (dugme, izbor, broj…)","f_entity_remaining":"Preostalo vreme (senzor ili tajmer)","f_entity_power":"Senzor snage (W)","f_entity_energy":"Senzor energije","f_action_switch":"Napajanje: radnja umesto entiteta","f_action_timer":"Trajanje: radnja umesto entiteta","f_action_heat":"Grejanje: radnja umesto entiteta","f_action_kneading":"Gnječenje: radnja umesto entiteta","f_action_air":"Vazdušna kompresija: radnja umesto entiteta","f_durations":"Ciklus trajanja (minuti)","f_default_duration":"Trajanje pri uključivanju (min)","f_default_heat":"Grejanje pri uključivanju","f_default_kneading":"Nivo gnječenja pri uključivanju (0–3)","f_default_air":"Nivo vazdušne kompresije pri uključivanju (0–3)","f_off_threshold":"Uključeno iznad (W)","f_assumed_state":"Zapamti zadato stanje (IR uređaji)","f_show_remaining":"Prikaži preostalo vreme","f_show_buttons":"Prikaži dugmad","f_show_status":"Prikaži status","f_show_heat":"Pločica grejanja","f_show_kneading":"Pločica gnječenja","f_show_air":"Pločica vazdušne kompresije","f_show_timer":"Pločica trajanja","f_show_power":"Pločica snage","f_show_energy":"Pločica energije","f_compact":"Kompaktan raspored","f_animations":"Animacije"},"sv":{"name":"Fotmassage","off":"Av","on":"Masserar","unavailable":"Otillgänglig","remaining":"Tid kvar för massage","assumed":"Uppskattat tillstånd (enheten ger ingen återkoppling)","btn_power":"Ström","btn_timer":"Tid","btn_heat":"Värme","btn_kneading":"Knådning","btn_air":"Luftkompression","v_on":"På","v_off":"Av","lv1":"Låg","lv2":"Medel","lv3":"Hög","min":"min","heat":"Värmer","kneading":"Shiatsu-knådning","air":"Luftkompression","timer":"Tid","power":"Elektrisk","energy":"El-energi","f_entity_status":"Status (switch / sensor)","f_entity_switch":"Ström (switch, knapp, skript…)","f_entity_timer":"Tid 15 / 30 min (knapp, select, number…)","f_entity_heat":"Värme (switch, knapp, skript…)","f_entity_kneading":"Nivå för shiatsu-knådning (knapp, select, number…)","f_entity_air":"Nivå för luftkompression (knapp, select, number…)","f_entity_remaining":"Återstående tid (sensor eller timer)","f_entity_power":"Effektsensor (W)","f_entity_energy":"Energisensor","f_action_switch":"Ström: åtgärd i stället för entitet","f_action_timer":"Tid: åtgärd i stället för entitet","f_action_heat":"Värme: åtgärd i stället för entitet","f_action_kneading":"Knådning: åtgärd i stället för entitet","f_action_air":"Luftkompression: åtgärd i stället för entitet","f_durations":"Tidscykel (minuter)","f_default_duration":"Tid vid start (min)","f_default_heat":"Värme vid start","f_default_kneading":"Knådningsnivå vid start (0-3)","f_default_air":"Luftkompression vid start (0-3)","f_off_threshold":"På över (W)","f_assumed_state":"Kom ihåg det kommenderade tillståndet (IR-enheter)","f_show_remaining":"Visa återstående tid","f_show_buttons":"Visa knappar","f_show_status":"Visa status","f_show_heat":"Värmebricka","f_show_kneading":"Knådningsbricka","f_show_air":"Bricka för luftkompression","f_show_timer":"Tidsbricka","f_show_power":"Effektbricka","f_show_energy":"Energibricka","f_compact":"Kompakt layout","f_animations":"Animationer"}};
  const OFF_RE = /^(off|false|no|0|aus|arr[eê]t|[ée]teint|apagad[ao]|desligad[ao]|standby|idle|closed|inactive)$/i;
  const STATEFUL = /^(switch|input_boolean|fan|light|binary_sensor)\./;
  const VALUE = /^(select|input_select|number|input_number|sensor|input_text|text)\./; // entités qui portent une valeur (un script ou un bouton n'en a pas)

  const CSS = `
:host{display:block;height:100%}
ha-card{height:100%;box-sizing:border-box;display:block;padding:10px 12px 12px;overflow:hidden;--fm-heat:var(--appliance-heat-color,#ff9a3c);--fm-air:var(--appliance-cold-color,#5aa8ff);
  --fm-ok:var(--appliance-ok-color,#43d17a)}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.on .badge{background:color-mix(in srgb,var(--fm-ok) 22%,transparent);color:var(--fm-ok)}
.body{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin-top:4px}
svg.fm{display:block;flex:0 1 calc(230px * var(--illus-scale,1));width:calc(230px * var(--illus-scale,1));max-width:100%;height:auto;margin:0 auto;cursor:pointer;overflow:visible}
.side{flex:1 1 150px;min-width:0}
.rem{display:none;margin-bottom:8px}.rem.on{display:block}
.rt{font-size:30px;line-height:34px;font-weight:700;color:var(--fm-ok);font-variant-numeric:tabular-nums}
.rl{font-size:11px;color:var(--secondary-text-color)}
.bar{height:6px;margin-top:5px;border-radius:3px;background:var(--secondary-background-color,rgba(127,127,127,.2));overflow:hidden}
.bar i{display:block;height:100%;width:0;border-radius:3px;background:var(--fm-ok);transition:width .9s linear}
.btns{display:grid;grid-template-columns:repeat(auto-fit,minmax(78px,1fr));gap:6px;margin-bottom:6px}.btns.hide{display:none}
.fb{display:flex;flex-direction:column;align-items:center;gap:1px;min-width:0;border:0;border-radius:10px;padding:6px 4px;cursor:pointer;background:var(--secondary-background-color);color:var(--primary-text-color);font:500 11px/14px var(--paper-font-body1_-_font-family,inherit)}
.fb.hide{display:none}.fb ha-icon{--mdc-icon-size:20px}
.fb .n{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--secondary-text-color);font-size:10px}
.fb .v{font-weight:600;font-size:12px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fb.lit{background:color-mix(in srgb,var(--c,var(--fm-heat)) 24%,var(--secondary-background-color))}.fb.lit ha-icon{color:var(--c,var(--fm-heat))}
.fb[data-f="power"]{--c:var(--fm-ok)}.fb[data-f="air"],.fb[data-f="timer"]{--c:var(--fm-air)}
.fb:disabled{opacity:.5;cursor:default}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}
/* ---- compact : petits emplacements fixes ---- */
ha-card.compact{display:flex;flex-direction:column;padding:6px}
.compact .head{flex:none;gap:4px}.compact .title{font-size:12px;line-height:16px}.compact .badge{font-size:10px;padding:0 6px}
.compact .body{flex:1 1 auto;min-height:0;flex-wrap:nowrap;gap:6px;margin-top:3px;align-items:stretch}
.compact svg.fm{flex:1 1 0;min-width:0;width:auto;height:100%;max-width:none;margin:0}
.compact .side{flex:0 0 42%;display:flex;flex-direction:column;justify-content:center}
.compact .rt{font-size:20px;line-height:24px}.compact .tiles{grid-template-columns:1fr;gap:3px}
.compact .tile{padding:2px 5px;border-radius:8px}.compact .tile .v{font-size:12px;line-height:15px;margin-top:0}
/* ---- illustration ---- */
.body-c{fill:url(#fmbody);stroke:#5a5f69;stroke-width:1.2}
.pnl{fill:#0d0e11;stroke:#2d3038}
.rg{fill:none;stroke:#5b606a;stroke-width:1.5;transition:stroke .3s}.gl{fill:none;stroke:#9097a3;stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round}
.pw .rg{stroke:#d63a31}.on .pw .rg{stroke:var(--fm-ok)}
.lit-heat .rg{stroke:#ff9a3c}.lit-kn .rg{stroke:#ff9a3c}.lit-air .rg,.lit-time .rg{stroke:#5aa8ff}
.pd{fill:#33363d;transition:fill .3s}.pd.lit{fill:#ff4d3f}.pd.t30.lit{fill:#4db4ff}
/* voyant de marche : fixe allumé, clignote en veille (comme l'appareil) */
.off .pd.pwl{fill:#ff4d3f;animation:fmstby 1.6s steps(2) infinite}.unavailable .pd.pwl{fill:#33363d}
@keyframes fmstby{50%{fill:#5a2622}}
.rim{fill:#2a2c33;stroke:#454953;stroke-width:1.2}.cav{fill:#15161a;transition:fill .6s}.ht .cav{fill:#2a1a12}
.heatg{fill:url(#fmheat);opacity:0;transition:opacity .8s}.ht .heatg{opacity:.7;animation:fmheat 2.4s ease-in-out infinite alternate}
.shim{fill:none;stroke:#ffc08a;stroke-width:1.6;stroke-linecap:round;opacity:0}
.ht .shim{animation:fmshim 2.6s ease-in-out infinite}.ht .shim.s2{animation-delay:-.9s}.ht .shim.s3{animation-delay:-1.8s}
.rl1{fill:#5b5e68;transition:fill .4s}.bag{fill:#383b43;transition:fill .4s}.ring{fill:none;stroke:#454953;stroke-width:1.6;stroke-dasharray:5 4;transition:stroke .4s}
.kn1 .rl1,.kn2 .rl1,.kn3 .rl1{fill:var(--fm-heat);animation:fmroll var(--kd) ease-in-out infinite}
.kn1{--kd:2.2s}.kn2{--kd:1.4s}.kn3{--kd:.8s}
.rl1.r2{animation-delay:calc(var(--kd) * -.33)!important}.rl1.r3{animation-delay:calc(var(--kd) * -.66)!important}
.ar1,.ar2,.ar3{--ad:3s}.ar2{--ad:2s}.ar3{--ad:1.2s}
.ar1 .ring,.ar2 .ring,.ar3 .ring{stroke:var(--fm-air);transform-box:fill-box;transform-origin:center;animation:fmring var(--ad) ease-in-out infinite}
.ar1 .bag,.ar2 .bag,.ar3 .bag{fill:#4a90d9}
.ar1 .bag.l,.ar2 .bag.l,.ar3 .bag.l{animation:fmbagl var(--ad) ease-in-out infinite}.ar1 .bag.r,.ar2 .bag.r,.ar3 .bag.r{animation:fmbagr var(--ad) ease-in-out infinite}
.unavailable svg.fm{opacity:.55;filter:grayscale(.5)}.off svg.fm{filter:grayscale(.25)}
.noanim *{animation:none!important}
@keyframes fmroll{0%,100%{transform:translateY(-9px)}50%{transform:translateY(9px)}}
@keyframes fmring{0%,100%{transform:scale(.95)}50%{transform:scale(1.03)}}
@keyframes fmbagl{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes fmbagr{0%,100%{transform:translateX(0)}50%{transform:translateX(-6px)}}
@keyframes fmheat{to{opacity:.38}}
@keyframes fmshim{0%{opacity:0;transform:translateY(4px)}40%{opacity:.7}100%{opacity:0;transform:translateY(-12px)}}
`;

  // Un logement pour le pied, centré en x = 0 (placé ensuite en x = 70 et x = 170)
  const WELL = `<rect class="rim" x="-46" y="62" width="92" height="124" rx="32"/><rect class="cav" x="-38" y="70" width="76" height="108" rx="26"/>
    <ellipse class="heatg" cx="0" cy="124" rx="38" ry="52"/>
    <rect class="bag l" x="-36" y="92" width="9" height="64" rx="4.5"/><rect class="bag r" x="27" y="92" width="9" height="64" rx="4.5"/>
    <ellipse class="ring" cx="0" cy="124" rx="31" ry="46"/>
    <rect class="rl1 r1" x="-21" y="95" width="42" height="10" rx="5"/><rect class="rl1 r2" x="-21" y="119" width="42" height="10" rx="5"/><rect class="rl1 r3" x="-21" y="143" width="42" height="10" rx="5"/>
    <path class="shim" d="M-14 80q4-6 0-12"/><path class="shim s2" d="M0 80q4-6 0-12"/><path class="shim s3" d="M14 80q4-6 0-12"/>`;
  // glyphes du bandeau de commande, centrés en 0,0
  const GL = {
    time: '<circle r="4.2"/><path d="M0-2.4V0h2"/>',
    heat: '<path d="M-3-3.5q-1.5 1.75 0 3.5t0 3.5M0-3.5q-1.5 1.75 0 3.5t0 3.5M3-3.5q-1.5 1.75 0 3.5t0 3.5"/>',
    pw: '<path d="M0-4.6v4.2M-3-2.8a4.2 4.2 0 1 0 6 0"/>',
    kn: '<path d="M-3-3.6h3.4q2.2 0 2.2 2v1.6h-5.6z"/><circle cx="-3" cy="3" r=".9"/><circle cx="0" cy="3" r=".9"/><circle cx="3" cy="3" r=".9"/>',
    air: '<path d="M-3-3.6v7.2M0-3.6v7.2M3-3.6v7.2"/>',
  };
  const ICONS = [['time', 64, 'time'], ['heat', 92, 'heat'], ['pw', 120, 'pw'], ['kn', 148, 'kn'], ['air', 176, 'air']];
  const SVG = (label) => `<svg class="fm" viewBox="0 0 240 200" role="img" aria-label="${String(label).replace(/[&<>"]/g, '')}"><defs>
    <linearGradient id="fmbody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4d515b"/><stop offset="1" stop-color="#23252b"/></linearGradient>
    <radialGradient id="fmheat" cx=".5" cy=".5" r=".55"><stop offset="0" stop-color="#ff8a2a"/><stop offset=".65" stop-color="#ff5a14" stop-opacity=".5"/><stop offset="1" stop-color="#ff3d00" stop-opacity="0"/></radialGradient>
    <radialGradient id="fmsh"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="120" cy="194" rx="104" ry="5" fill="url(#fmsh)"/>
    <rect class="body-c" x="8" y="6" width="224" height="186" rx="30"/>
    <rect class="pnl" x="40" y="16" width="160" height="38" rx="19"/>
    <circle class="pd t15" data-i="t15" cx="58" cy="22.5" r="2"/><circle class="pd t30" data-i="t30" cx="70" cy="22.5" r="2"/>
    <circle class="pd" data-i="ht" cx="92" cy="22.5" r="2"/><circle class="pd pwl" data-i="pw" cx="120" cy="22.5" r="2"/>
    ${[1, 2, 3].map((n) => `<circle class="pd" data-i="k${n}" cx="${132 + n * 8}" cy="22.5" r="2"/><circle class="pd" data-i="a${n}" cx="${160 + n * 8}" cy="22.5" r="2"/>`).join('')}
    ${ICONS.map(([k, x, g]) => `<g class="ic ${g}" data-ic="${k}" transform="translate(${x} 38)"><circle class="rg" r="8.5"/><g class="gl">${GL[g]}</g></g>`).join('')}
    <g transform="translate(70 0)">${WELL}</g><g transform="translate(170 0)">${WELL}</g></svg>`;

  const F = {
    power: { ent: 'entity_switch', act: 'action_switch', icon: 'mdi:power' },
    timer: { ent: 'entity_timer', act: 'action_timer', icon: 'mdi:timer-outline' },
    heat: { ent: 'entity_heat', act: 'action_heat', icon: 'mdi:heat-wave' },
    kneading: { ent: 'entity_kneading', act: 'action_kneading', icon: 'mdi:shoe-print' },
    air: { ent: 'entity_air', act: 'action_air', icon: 'mdi:arrow-collapse-horizontal' },
  };
  const TILES = [['heat', 'mdi:heat-wave', 'show_heat'], ['kneading', 'mdi:shoe-print', 'show_kneading'], ['air', 'mdi:arrow-collapse-horizontal', 'show_air'],
    ['timer', 'mdi:timer-outline', 'show_timer'], ['watts', 'mdi:flash', 'show_power'], ['energy', 'mdi:lightning-bolt-circle', 'show_energy']];
  const TENT = { heat: 'entity_heat', kneading: 'entity_kneading', air: 'entity_air', timer: 'entity_timer', watts: 'entity_power', energy: 'entity_energy' };

  const Base = window.ApplianceStandaloneBase || HTMLElement;
  class ApplianceFootMassagerCard extends Base {
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {});
      return { entity_switch: ids.find((i) => /^(switch|input_boolean|script|button)\./.test(i) && /(massag|foot|pied|fu(ss|ß)|pie\b|p[eé]s\b)/i.test(i)) || '' };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { default_duration: 15, default_heat: false, default_kneading: 0, default_air: 0, off_threshold: 5, show_status: true, show_buttons: true, show_remaining: true, assumed_state: true,
        ...Object.fromEntries(TILES.map(([, , o]) => [o, true])), ...c };
      this._loadAs(); this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }
    connectedCallback() { this._startTick(); }
    disconnectedCallback() { clearInterval(this._iv); this._iv = null; }
    // compte à rebours : un rendu par seconde, seulement tant que le massage tourne
    _startTick() {
      if (this._iv) return;
      this._iv = setInterval(() => { if (this._hass && this._c && this._cur && this._cur.on && this._cur.rem != null) this._render(); }, 1000);
    }

    _t(k) { return (T[this._lang(T)] || {})[k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _unit(id, d) { const s = this._st(id); return String((s && s.attributes && s.attributes.unit_of_measurement) || d || '').trim(); }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(this._loc(), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    _clock(s) { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60, p = (n) => String(n).padStart(2, '0'); return h ? `${h}:${p(m)}:${p(x)}` : `${p(m)}:${p(x)}`; }
    _lvName(n) { return n > 0 ? this._t(`lv${n}`) : this._t('v_off'); }
    _durations() { const d = this._c.durations; const l = (Array.isArray(d) ? d : [15, 30]).map(Number).filter((n) => n > 0); return l.length ? l : [15, 30]; }

    // ---- état supposé (appareils infrarouges sans retour d'état), conservé dans le navigateur ----
    _key() { const c = this._c; return 'appliance-foot-massager:' + JSON.stringify([c.name || '', c.entity_status || '', c.entity_switch || '', c.entity_heat || '', c.entity_kneading || '', c.entity_air || '', c.entity_timer || '']); }
    _loadAs() {
      const d = { on: false, heat: false, kn: 0, ar: 0, dur: Number(this._c.default_duration) || 15, t0: 0 };
      let a = null; try { a = JSON.parse(localStorage.getItem(this._key())); } catch (e) { /* stockage indisponible */ }
      this._as = a && typeof a === 'object' ? { ...d, ...a } : d;
    }
    _saveAs() { try { localStorage.setItem(this._key(), JSON.stringify(this._as)); } catch (e) { /* stockage indisponible */ } }
    // à la mise en marche, l'appareil repart toujours des mêmes réglages (default_heat / default_kneading / default_air)
    _resetAs(on) { const c = this._c, lv = (v) => Math.max(0, Math.min(3, Math.round(Number(v)) || 0)); Object.assign(this._as, { on, heat: !!on && c.default_heat === true, kn: on ? lv(c.default_kneading) : 0, ar: on ? lv(c.default_air) : 0, t0: on ? Date.now() : 0 }); }

    // ---- lecture des entités réelles ----
    _flag(id) { const s = this._st(id); return id && STATEFUL.test(id) && this._ok(s) ? /^(on|true|1|open|active|heat|heating|running)$/i.test(String(s.state).trim()) : null; }
    _real() {
      const c = this._c, s = this._st(c.entity_status);
      if (this._ok(s)) return !OFF_RE.test(String(/^climate\./.test(c.entity_status) ? (s.attributes || {}).hvac_action || s.state : s.state).trim());
      const f = this._flag(c.entity_switch); if (f !== null) return f;
      const p = c.entity_power ? this._watts(c.entity_power) : NaN;
      return isFinite(p) ? p > Number(c.off_threshold) : null;
    }
    // niveau 0..3 : texte (off / faible / moyen / fort), nombre (ramené à 3 si l'échelle est plus large) ou option d'un select
    _level(id) {
      const s = this._st(id); if (!id || !VALUE.test(id) || !this._ok(s)) return null;
      const a = s.attributes || {}, raw = String(s.state).trim(), f = parseFloat(raw.replace(',', '.')), t = raw.toLowerCase();
      if (isFinite(f) && !/[a-z]/i.test(raw)) { const mx = parseFloat(a.max); return Math.max(0, Math.min(3, Math.round(isFinite(mx) && mx > 3 ? (f / mx) * 3 : f))); }
      if (OFF_RE.test(t)) return 0;
      if (/low|faible|bas|niedrig|bajo|baixo|^l$/.test(t)) return 1;
      if (/med|moy|mittel|medio|m[eé]dio|^m$/.test(t)) return 2;
      if (/high|fort|haut|hoch|alto|^h$/.test(t)) return 3;
      if (Array.isArray(a.options) && a.options.length > 1) { const i = a.options.indexOf(s.state); return i < 0 ? null : Math.min(3, OFF_RE.test(String(a.options[0])) ? i : i + 1); }
      return null;
    }
    // durée choisie, en minutes
    _selMin(id) {
      const s = this._st(id); if (!id || !VALUE.test(id) || !this._ok(s)) return null;
      const m = String(s.state).match(/(\d+(?:[.,]\d+)?)/); if (!m) return null;
      const v = parseFloat(m[1].replace(',', '.')) * (/^h/i.test(this._unit(id)) ? 60 : 1);
      return v > 0 ? v : null;
    }
    // temps restant en secondes (entité, sinon compte à rebours supposé), null si inconnu
    _remaining(on) {
      const c = this._c, id = c.entity_remaining, s = this._st(id);
      if (id && this._ok(s)) {
        let raw = String(s.state);
        const a = s.attributes || {};
        // aide « timer » : actif → fin prévue (compte à rebours en direct), en pause → temps restant, sinon terminé
        if (/^timer\./.test(id)) {
          if (raw === 'active' && a.finishes_at) return Math.max(0, (Date.parse(a.finishes_at) - Date.now()) / 1000);
          if (raw === 'paused' && a.remaining) raw = String(a.remaining);
          else return raw === 'idle' ? 0 : null;
        }
        const hms = raw.match(/^(\d+):(\d{2})(?::(\d{2}))?/);
        if (hms) return hms[3] != null ? +hms[1] * 3600 + +hms[2] * 60 + +hms[3] : +hms[1] * 60 + +hms[2];
        const v = parseFloat(raw.replace(',', '.')), u = this._unit(id, 'min');
        return !isFinite(v) ? null : /^s/i.test(u) ? v : /^h/i.test(u) ? v * 3600 : v * 60;
      }
      const A = this._as;
      return on && A.t0 ? Math.max(0, A.dur * 60 - (Date.now() - A.t0) / 1000) : null;
    }

    _calc() {
      const c = this._c, A = this._as, now = Date.now();
      // fin de la durée choisie : l'appareil s'arrête tout seul
      if (A.on && A.t0 && now - A.t0 >= A.dur * 60000) { this._resetAs(false); this._saveAs(); }
      const real = this._real();
      if (real === true && !A.on) { this._resetAs(true); this._saveAs(); }
      else if (real === false && A.on) { this._resetAs(false); this._saveAs(); }
      const on = real !== null ? real : A.on;
      const ids = ['entity_status', 'entity_switch', 'entity_heat', 'entity_kneading', 'entity_air', 'entity_timer', 'entity_remaining', 'entity_power'].map((k) => c[k]).filter(Boolean);
      const unavailable = ids.length > 0 && ids.every((i) => { const s = this._st(i); return !s || s.state === 'unavailable'; });
      const heat = on && (this._flag(c.entity_heat) ?? A.heat);
      const kn = on ? (this._level(c.entity_kneading) ?? A.kn) : 0, ar = on ? (this._level(c.entity_air) ?? A.ar) : 0;
      const dur = this._selMin(c.entity_timer) ?? A.dur;
      const rem = on ? this._remaining(on) : null;
      if (!on) this._remMax = 0; else if (rem != null) this._remMax = Math.max(this._remMax || 0, rem);
      const tot = this._selMin(c.entity_timer) ? dur * 60 : (A.t0 && !c.entity_remaining ? A.dur * 60 : this._remMax);
      return { st: unavailable ? 'unavailable' : on ? 'on' : 'off', on, heat: !!heat, kn, ar, dur, rem, tot, assumed: real === null };
    }

    // ---- commandes ----
    _can(f) {
      const c = this._c, k = F[f], a = c[k.act];
      return !!(c[k.ent] || (a && a.action && a.action !== 'none') || (f === 'power' && /^(switch|input_boolean|fan|light|climate)\./.test(c.entity_status || '')));
    }
    _nextDur(cur) { const l = this._durations(), i = l.findIndex((n) => n === cur); return l[(i + 1) % l.length]; }
    _press(f) {
      const c = this._c, S = this._cur || this._calc(), k = F[f], act = c[k.act];
      // valeur suivante : marche / arrêt, chaleur on / off, durée suivante de la liste, niveau 0 → 1 → 2 → 3 → 0
      const cur = f === 'kneading' ? S.kn : S.ar;
      const nxt = f === 'power' ? !S.on : f === 'heat' ? !S.heat : f === 'timer' ? this._nextDur(S.dur) : (cur + 1) % 4;
      const id = c[k.ent] || (f === 'power' && /^(switch|input_boolean|fan|light|climate)\./.test(c.entity_status || '') ? c.entity_status : '');
      if (act && act.action && act.action !== 'none') window.applianceRunAction(this, act);
      else if (id && this._hass) this._call(f, id, nxt);
      this._assume(f, nxt, S);
    }
    _call(f, id, nxt) {
      const h = this._hass, dom = id.split('.')[0], st = this._st(id), a = (st && st.attributes) || {}, e = { entity_id: id };
      if (dom === 'button' || dom === 'input_button') h.callService(dom, 'press', e);
      else if (dom === 'script' || dom === 'scene') h.callService(dom, 'turn_on', e);
      else if (['switch', 'input_boolean', 'fan', 'light'].includes(dom)) h.callService(dom, f === 'power' || f === 'heat' ? (nxt ? 'turn_on' : 'turn_off') : 'toggle', e);
      else if ((dom === 'select' || dom === 'input_select') && Array.isArray(a.options) && a.options.length) {
        const o = a.options, off = OFF_RE.test(String(o[0]));
        const opt = f === 'timer' ? (o.find((x) => parseFloat(String(x)) === nxt) ?? o[(o.indexOf(st && st.state) + 1) % o.length]) : o[Math.max(0, Math.min(o.length - 1, off ? nxt : nxt - 1))];
        h.callService(dom, 'select_option', { ...e, option: opt });
      } else if (dom === 'number' || dom === 'input_number') {
        const mn = isFinite(parseFloat(a.min)) ? parseFloat(a.min) : 0, mx = isFinite(parseFloat(a.max)) ? parseFloat(a.max) : 3;
        h.callService(dom, 'set_value', { ...e, value: f === 'timer' ? nxt : Math.max(mn, Math.min(mx, mx > 3 ? Math.round((nxt / 3) * mx) : nxt)) });
      } else this._more(id);
    }
    // l'état supposé suit la commande envoyée (l'état réel, s'il existe, reprend le dessus à la prochaine mise à jour)
    _assume(f, nxt, S) {
      const A = this._as; if (this._c.assumed_state === false) return;
      if (f === 'power') { this._resetAs(!!nxt); if (nxt) A.dur = Number(this._c.default_duration) || this._durations()[0]; }
      else if (!S.on) return;
      else if (f === 'heat') A.heat = !!nxt;
      else if (f === 'kneading') A.kn = nxt;
      else if (f === 'air') A.ar = nxt;
      else if (f === 'timer') { A.dur = nxt; A.t0 = Date.now(); }
      this._saveAs(); this._render();
    }

    _build() {
      const c = this._c, root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="fmtitle"></div><div class="badge" id="fmbadge"></div></div>
        <div class="body">${SVG(c.name || this._t('name'))}
          <div class="side"><div class="rem" id="fmrem"><div class="rt" id="fmrt"></div><div class="rl" id="fmrl"></div><div class="bar"><i id="fmbar"></i></div></div>
            <div class="btns" id="fmbtns">${['power', 'timer', 'heat', 'kneading', 'air'].map((f) => `<button type="button" class="fb hide" data-f="${f}"><ha-icon icon="${window.applianceIcon(c, f, F[f].icon)}"></ha-icon><span class="n"></span><span class="v"></span></button>`).join('')}</div>
            <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div></div>
        </div></ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(c.entity_status || c.entity_switch || c.entity_power));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more(c[TENT[el.dataset.k]])));
      root.querySelectorAll('.fb').forEach((b) => b.addEventListener('click', () => this._press(b.dataset.f)));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    _render() {
      if (!this._built) this._build();
      this._startTick();
      const c = this._c, r = this._root, S = this._cur = this._calc();
      this._card.className = `${S.st}${S.on ? ` kn${S.kn} ar${S.ar}${S.heat ? ' ht' : ''}` : ''}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}`;
      r.getElementById('fmtitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('fmbadge'); badge.textContent = this._t(S.st); badge.style.display = c.show_status === false ? 'none' : '';
      badge.title = S.assumed && S.st !== 'unavailable' && Object.keys(F).some((f) => this._can(f)) ? this._t('assumed') : '';

      // bandeau de commande de l'illustration : voyants de durée, de niveau et anneaux des icônes
      const lit = (sel, on) => r.querySelectorAll(sel).forEach((el) => el.classList.toggle('lit', !!on));
      lit('[data-i="ht"]', S.on && S.heat); lit('[data-i="pw"]', S.on);
      lit('[data-i="t15"]', S.on && S.dur === 15); lit('[data-i="t30"]', S.on && S.dur === 30);
      [1, 2, 3].forEach((n) => { lit(`[data-i="k${n}"]`, S.kn === n); lit(`[data-i="a${n}"]`, S.ar === n); });
      [['time', S.on], ['heat', S.heat], ['kn', S.kn > 0], ['air', S.ar > 0]].forEach(([k, v]) => r.querySelector(`.ic[data-ic="${k}"]`).classList.toggle(`lit-${k}`, !!v));

      // temps restant et progression (écoulée)
      const rem = r.getElementById('fmrem'), show = c.show_remaining !== false && S.on && S.rem != null;
      rem.classList.toggle('on', show);
      if (show) {
        r.getElementById('fmrt').textContent = this._clock(S.rem); r.getElementById('fmrl').textContent = this._l('remaining');
        r.getElementById('fmbar').style.width = `${S.tot > 0 ? Math.max(0, Math.min(100, (1 - S.rem / S.tot) * 100)).toFixed(1) : 0}%`;
      }

      // boutons façon télécommande
      const showBtn = c.show_buttons !== false && c.compact !== true; let any = false;
      const V = { power: S.on ? 'v_on' : 'v_off', heat: S.heat ? 'v_on' : 'v_off' };
      r.querySelectorAll('.fb').forEach((b) => {
        const f = b.dataset.f, vis = showBtn && this._can(f); any = any || vis; b.classList.toggle('hide', !vis);
        const val = f === 'timer' ? `${this._fmt(S.dur)} ${this._t('min')}` : f === 'kneading' ? this._lvName(S.kn) : f === 'air' ? this._lvName(S.ar) : this._l(V[f]);
        b.classList.toggle('lit', f === 'power' ? S.on : f === 'timer' ? S.on : f === 'heat' ? S.heat : f === 'kneading' ? S.kn > 0 : S.ar > 0);
        b.querySelector('.n').textContent = this._l(`btn_${f}`); b.querySelector('.v').textContent = val; b.title = `${this._l(`btn_${f}`)} : ${val}`;
        const es = this._st(c[F[f].ent]); b.disabled = !!es && es.state === 'unavailable';
      });
      r.getElementById('fmbtns').classList.toggle('hide', !any);

      // tuiles : les fonctions ne s'affichent ici que sans boutons (compact, show_buttons: false) ; puissance et énergie toujours
      const w = c.entity_power ? this._watts(c.entity_power) : NaN, en = this._num(c.entity_energy);
      const VAL = {
        heat: [this._can('heat'), this._l(S.heat ? 'v_on' : 'v_off'), ''], kneading: [this._can('kneading'), this._lvName(S.kn), ''], air: [this._can('air'), this._lvName(S.ar), ''],
        timer: [this._can('timer'), this._fmt(S.dur), this._t('min')],
        watts: [!!c.entity_power, isNaN(w) ? '--' : w >= 1000 ? this._fmt(w / 1000, 2) : this._fmt(w, w < 10 ? 1 : 0), isNaN(w) ? '' : w >= 1000 ? 'kW' : 'W'],
        energy: [!!c.entity_energy, this._fmt(en, 2), this._unit(c.entity_energy, 'kWh')],
      };
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`), [has, val, unit] = VAL[k], fn = k === 'watts' || k === 'energy';
        el.classList.toggle('hide', !has || c[opt] === false || (!fn && any));
        el.querySelector('.lbl').textContent = this._l(k === 'watts' ? 'power' : k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
    }
  }

  /* ---- éditeur visuel ---- */
  class ApplianceFootMassagerCardEditor extends HTMLElement {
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
      const num = (name, min, max, step, def, unit) => ({ name, default: def, selector: { number: { min, max, step, mode: 'box', ...(unit ? { unit_of_measurement: unit } : {}) } } });
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      const act = (name) => ({ name, selector: { ui_action: { actions: ['perform-action', 'toggle', 'more-info', 'navigate', 'url', 'none'] } } });
      const CMD = ['button', 'input_button', 'script', 'scene', 'switch', 'input_boolean'], LVL = [...CMD, 'select', 'input_select', 'number', 'input_number', 'sensor'];
      this._form.hass = this._hass; this._form.data = { ...this._c };
      this._form.schema = [
        { name: 'name', selector: { text: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'icons', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ent('entity_status', ['switch', 'input_boolean', 'binary_sensor', 'sensor', 'fan']),
        ent('entity_switch', [...CMD, 'fan']), act('action_switch'),
        ent('entity_timer', LVL), act('action_timer'),
        ent('entity_heat', CMD), act('action_heat'),
        ent('entity_kneading', LVL), act('action_kneading'),
        ent('entity_air', LVL), act('action_air'),
        ent('entity_remaining', ['sensor', 'timer', 'number', 'input_number']),
        ent('entity_power', 'sensor'), ent('entity_energy', 'sensor'),
        { name: 'durations', selector: { object: {} } },
        { type: 'grid', name: '', schema: [num('default_duration', 1, 180, 1, 15, 'min'), bool('default_heat', false), num('default_kneading', 0, 3, 1, 0), num('default_air', 0, 3, 1, 0), num('off_threshold', 0, 100, 0.5, 5, 'W')] },
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('assumed_state'), bool('compact', false), bool('show_status'), bool('show_buttons'), bool('show_remaining'), ...TILES.map(([, , o]) => bool(o)), bool('animations')] },
      ];
      this._form.computeLabel = (s) => {
        const l = window.applianceLang(T, this._c, this._hass);
        return T[l]?.[`f_${s.name}`] ?? T.en[`f_${s.name}`] ?? window.applianceEditorLabel(s.name, this._hass);
      };
    }
  }
  if (!(window.__acHasReal||customElements.get.bind(customElements))(TAG + '-editor')) (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceFootMassagerCardEditor);

  window.applianceDefine(TAG, ApplianceFootMassagerCard, {
    name: `Appliance – ${T.en.name} / ${T.fr.name}`,
    names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Masseur de pieds shiatsu animé : rouleaux, compression d\'air, chaleur, durée et niveaux L / M / H ; pour les appareils infrarouges sans retour d\'état (état supposé) ou connectés.',
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/foot-massager.md',
  });
})();
