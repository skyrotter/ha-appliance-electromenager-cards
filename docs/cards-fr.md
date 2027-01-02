# Cartes : descriptions détaillées (français)

[← README en français](../README.fr.md) · Les tableaux d'options complets sont dans les [pages de chaque carte](cards/) (en anglais).

Quarante-quatre cartes Lovelace pour l'électroménager et l'énergie (lave-linge, sèche-linge, lave-vaisselle, ballon d'eau chaude, four, micro-ondes, réfrigérateur, poêle à granulés, pompe de piscine, imprimante 3D, congélateur coffre, congélateur à tiroirs, panneaux solaires, VMC, plaques de cuisson, radiateur électrique, airfryer, cafetière, téléviseur, hotte aspirante, climatiseur et pompe à chaleur) : illustration animée, état en direct, puissance, énergie et coût. Elles suivent le thème de Home Assistant et s'affichent en français si Home Assistant est en français.

**Installation HACS** : dans HACS, cherche **Appliance Cards**, installe, puis recharge le navigateur (Ctrl+F5). Si la carte n'apparaît pas encore dans la recherche (en attente d'ajout au catalogue HACS par défaut) : HACS → ⋮ → *Dépôts personnalisés* → `https://github.com/skyrotter/ha-appliance-electromenager-cards`, catégorie **Dashboard**.

**Configuration** : éditeur visuel disponible ; les entités sont détectées automatiquement à l'ajout (noms contenant `lave_linge`, `seche_linge`, `lave_vaisselle`, `ballon`, `four`, `micro_ondes`, `frigo`, `washer`, `dryer`, `fridge`…). Les options sont les mêmes que ci-dessus.

**Choisir l'appareil** : l'option `device` (un appareil ou plusieurs) laisse la carte trouver elle-même les entités. Ce que vous remplissez garde la priorité, `false` laisse une option vide, et rien de ce qui coupe, ouvre, déverrouille ou redémarre n'est rempli tout seul. Détails : [Choose the device](configuration.md#choose-the-device). Dans l'éditeur, la section « Trouvé sur l'appareil : 9 sur 12 » montre sous chaque champ l'entité trouvée et son état ; les champs restent vides et ne se remplissent que pour corriger.

```yaml
type: custom:appliance-washer-card
entity: binary_sensor.lave_linge_en_cours
power: sensor.lave_linge_puissance
energy: sensor.lave_linge_energie_jour
cost: sensor.lave_linge_cout_jour
```

**Prise connectée + détection de cycle** : pour le lave-linge, le sèche-linge et le lave-vaisselle, utilise l'automatisation de détection de cycle décrite plus haut (section *Smart plug + cycle detection*). Elle allume un `input_boolean` au démarrage (plus de 100 W pendant 30 s) et l'éteint à la fin (moins de 20 W pendant 8 min). Ça évite que la carte passe en « Veille » pendant le trempage.

**Poêle à granulés** : avec une simple prise connectée, la carte distingue l'**allumage** (plus de 250 W, la résistance chauffe) de la **chauffe** (20 à 250 W, ventilateur et vis sans fin). L'extinction et les alarmes viennent d'une entité d'état ou de l'intégration du poêle. ⚠️ Ne coupe jamais l'alimentation d'un poêle en fonctionnement ou en extinction : le ventilateur doit évacuer les fumées.

**Pompe de piscine** : l'eau circule sur le dessin (bassin → préfiltre → pompe → bassin) avec le ventilateur du moteur qui tourne. Au-dessus de 50 W, la carte affiche « Filtration ». La vitesse de l'animation suit la vitesse de la pompe (tr/min, %, ou puissance / `max_power`). Tuiles : température de l'eau et durée de filtration du jour (capteur `history_stats`, exemple ci-dessus).

**Imprimante 3D** : la tête va et vient, le portique monte couche par couche et la pièce grandit selon la progression. Fonctionne avec l'intégration Bambu Lab, OctoPrint, Moonraker… (états `prepare`, `running`, `pause`, `finish`, `failed`), ou avec une simple prise (au-dessus de 40 W = impression, la pièce grandit alors en boucle). Couleur du filament réglable (`filament_color`). **Photo de l'imprimante** (`model`, champ « Imprimante » de l'éditeur) : `neptune4pro` (Elegoo Neptune 4 Pro), `kobrax` (Anycubic Kobra X), `mk4` (Prusa MK4 / MK4S) ou `mk3` (Prusa i3 MK3 / MK3S+) remplace le dessin par la photo de l'imprimante, avec les mêmes états : buse rouge en chauffe, jaune en impression, chaleur au-dessus du plateau, pièce qui monte sur le plateau avec la progression, écran noir éteint, rouge en erreur. `model: p1s` : photo de la Bambu Lab P1S avec son AMS, plateau qui descend pendant l'impression. Pour tous les modèles : `current_layer` et `total_layers` (couche en cours), `ams` (liste des capteurs de bobines : couleur, matière, reste, bobine active) et `camera` (bouton qui ouvre l'image).

**Congélateurs** : le coffre lève son couvercle quand le capteur d'ouverture s'ouvre (intérieur éclairé, froid qui s'échappe). Le congélateur armoire ouvre sa porte sur 4 tiroirs, et un tiroir sort. Alerte « Trop chaud » au-dessus de −12 °C (réglable) et alerte porte ouverte. Couper un congélateur demande toujours une confirmation.

**Panneaux solaires** : uniquement le soleil, deux panneaux sur leur structure et l'onduleur (sans fond). En production, le soleil jaune grossit selon la production (par rapport à `max_power`), un reflet balaie les panneaux et l'énergie circule jusqu'à l'onduleur. Sans production, le soleil devient gris et les panneaux s'assombrissent. Tuiles : production, énergie du jour, économies, % de la crête.

**VMC** : façade blanche murale, grille ronde à lamelles et hélice visible, sur un mur carrelé. L'hélice tourne, l'air humide est aspiré vers la grille, et en cas d'humidité élevée la buée monte et la condensation coule sur le carrelage. Petite vitesse (5–35 W) et grande vitesse (au-dessus de 35 W) détectées par la prise, via une entité de vitesse, ou via `preset_mode` / `percentage` (au-dessus de 60 %) d'une entité `fan`. Alerte humidité au-dessus de 70 %. VMC simple flux à deux interrupteurs (petite et grande vitesse) : renseigne `switch_low` et `switch_high`, l'état suit les interrupteurs et deux boutons « Petite vitesse / Grande vitesse » apparaissent (allumer l'une coupe l'autre).

**VMC double flux** : `custom:appliance-heat-recovery-card`, schéma en coupe animé : l'échangeur au centre, deux filtres, deux ventilateurs et les quatre flux d'air avec leur température (air neuf, soufflé, extrait, rejeté). L'air et les ventilateurs suivent les vitesses réelles ; bypass ouvert, l'air neuf contourne l'échangeur. Rendement mesuré ou calculé à partir des températures, alertes filtre et défaut, boutons de vitesse, boost, bypass et listes de modes. Tout est facultatif : une seule température suffit. Options : voir [heat-recovery.md](cards/heat-recovery.md).

```yaml
type: custom:appliance-heat-recovery-card
entity: fan.vmc_double_flux
entity_outdoor_temp: sensor.vmc_air_neuf_temperature
entity_supply_temp: sensor.vmc_air_souffle_temperature
entity_extract_temp: sensor.vmc_air_extrait_temperature
entity_exhaust_temp: sensor.vmc_air_rejete_temperature
```

**Plaques de cuisson** : table vitrocéramique noire avec 4 foyers qui rougeoient selon leur niveau, une casserole qui fume (couvercle qui tremble à feu fort) et une poêle qui grésille. Le bandeau affiche le niveau de chaque foyer et un « H » de chaleur résiduelle après l'arrêt. Niveaux par foyer via l'intégration de la plaque, ou déduits de la puissance totale (≈ 1500 W par foyer). ⚠️ Une plaque n'est jamais sur une prise connectée : mesure-la avec un compteur modulaire ou une pince au tableau.

**Radiateur électrique** : radiateur à inertie mural à 6 éléments avec son boîtier de commande (écran, icônes de mode, boutons). En chauffe, les éléments rougeoient et des ondes de chaleur montent (selon la puissance). Mode affiché : soleil = Confort, lune = Éco, flocon = Hors-gel (fil pilote, `climate` ou liste) ; Confort -1 et Confort -2 (fil pilote 6 ordres) ont leur bouton et s'affichent comme Confort. Fenêtre ouverte : air froid et alerte. Capteur d'humidité facultatif (`humidity`, aussi sur le sèche-serviettes), sinon l'humidité du thermostat `climate` s'il la fournit. Fonctionne avec un thermostat `climate`, un fil pilote ou une simple mesure de puissance.

**Airfryer** : airfryer noir double bac avec bandeau tactile et deux tiroirs inox à hublot (frites à gauche, nuggets à droite). En cuisson (au-dessus de 50 W sur la prise), les bacs s'éclairent, les résistances rougeoient, l'air chaud tourbillonne, les frites sautillent et de la vapeur sort du dessus. L'écran affiche le temps restant (`remaining`), sinon la température, sinon `ON` ; `End` en vert quand c'est terminé. Type : `custom:appliance-air-fryer-card`. `baskets` gère chaque bac à part (état, temps restant, température, pause, reprise, arrêt) et `model: cosori_turbo_tower` montre la Cosori Turbo Tower Pro Smart à bacs superposés en photo animée (blanche, ou `cosori_turbo_tower_black` en noir et doré) : voir [la fiche](cards/air-fryer.md).

**Cafetière** : trois dessins au choix avec `style` : `filtre` (verseuse en verre, par défaut), `dosette` (Senseo, Nespresso, Dolce Gusto…) ou `expresso` (machine à grains). Au-dessus de 300 W sur la prise, le café coule, la verseuse ou la tasse se remplit, le réservoir d'eau se vide et la vapeur monte (écran `CAFE`). Entre 5 et 300 W : « Maintien au chaud » (plaque rouge) pour une cafetière filtre, « Prêt » pour les autres. Type : `custom:appliance-coffee-maker-card`.

**Téléviseur** : écran plat fixé au mur, sans pied. À l'allumage, une ligne lumineuse s'ouvre, des faisceaux convergent vers un logo de démarrage, puis l'écran d'accueil de streaming apparaît ; à l'extinction, l'image se replie en une ligne puis un point. Allumée : écran d'accueil animé (bannière, rangées de vignettes qui défilent) ; veille : écran noir et voyant rouge ; éteinte : rien. Avec une prise : allumée au-dessus de 25 W, veille entre 0,2 et 25 W. Avec un `media_player`, l'appli ou la source s'affiche (« Allumée · Netflix »). Type : `custom:appliance-tv-card`. En télécommande : `screen: source` affiche l'icône ou le logo de la source sur l'écran (`source_icons` pour tes logos), `show_navigation: true` ajoute un pavé avec OK, Retour et Accueil, et `shortcuts` des raccourcis ronds vers une chaîne, une appli, une source ou n'importe quelle action. Option `ambilight` (entité `light`, `switch`… ou `true`) : lueur multicolore animée derrière la télé quand elle est allumée et l'Ambilight aussi, à la luminosité de l'entité ; `ambilight_sides: 3` ou `4` (avec le bas), `ambilight_mode: video` (couleurs de l'écran animé) ou `light` (couleur réelle de l'entité).

**Vidéoprojecteur** (même carte, option `model` : `projector` = classique focale courte, `projector_compact` = compact laser) : photo du projecteur, faisceau et halo de l'objectif allumé (montée en puissance au démarrage), voyant vert allumé / rouge en veille. Fonctions à cocher dans l'éditeur : boutons de commande (marche, source suivante, volume, lecture / pause, sourdine), source, volume, appli, heures de lampe (`lamp_hours`), mode d'image (`picture_mode`), température (`temperature`).

**PlayStation 5** (`custom:appliance-ps5-card`) : console debout sur son socle, manette posée au pied (silhouette seule, sans logo). **Éteinte** : bandeaux gris. **Mode repos** : bandeaux orange qui respirent, manette en charge (câble branché, barre lumineuse orange). **Allumée** : au démarrage, balayage bleu des bandeaux puis blanc fixe, barre de la manette bleue, un peu d'air chaud par les ouïes. **En jeu** : halo bleu, air chaud plus marqué, la manette est prise en main (elle se soulève et bouge, les boutons s'allument). Avec une prise (`power`) : allumée au-dessus de 25 W (`threshold`), en jeu au-dessus de 100 W (`gaming_threshold`), mode repos entre 0,8 W (`standby_threshold`) et 25 W. Avec l'intégration **PlayStation Network** (`entity: media_player.…`) : « En jeu » et le titre du jeu (« En jeu · Astro Bot ») ; sans prise, elle suffit. Avec un `switch`, couper la prise console allumée ou en mode repos demande deux clics (« Console allumée – cliquer encore pour couper », `confirm_off: false` pour désactiver). `model: ps4` dessine une PlayStation 4 posée à plat (dessus mat et brillant, barre lumineuse entre les deux) et sa manette DualShock 4, mêmes états, en jeu au-dessus de 75 W. Voir [ps5.md](cards/ps5.md).

**Xbox One** (`custom:appliance-xbox-one-card`) : Xbox One S blanche à plat et sa manette (dessin, sans logo). **Éteinte** : bouton gris. **Mode repos** : bouton orange qui respire, manette en charge. **Allumée** : boutons éclairés, un peu d'air chaud. **En jeu** : halo vert, air chaud plus marqué, la manette bouge. Avec une prise (`power`) : allumée au-dessus de 20 W (`threshold`), en jeu au-dessus de 45 W (`gaming_threshold`), mode repos à partir de 2 W (`standby_threshold`) ; valeurs estimées pour la One S, à ajuster. Avec l'intégration **Xbox** (`entity: media_player.…`) : « En jeu » et le titre du jeu ; sans prise, elle suffit. `model: series_x` dessine une Xbox Series X debout (tour noire, grille du dessus ajourée laissant voir du vert) et sa manette noire, mêmes états, en jeu au-dessus de 80 W ; `model: series_s` dessine une Series S (45 W). Autres couleurs et éditions : `series_x_white`, `series_x_galaxy`, `series_x_halo`, `series_x_25`, `series_s_black`. Voir [xbox-one.md](cards/xbox-one.md).

**Nintendo Switch 2 et Nintendo Switch** (`custom:appliance-switch2-card`) : console sur son dock, lue depuis une prise connectée (aucune intégration ne donne l'état de la console). Par défaut la Switch 2 en photo ; `model: switch` dessine la première Switch (Joy-Con bleu et rouge) avec des seuils plus bas : allumée au-dessus de 3 W, en jeu au-dessus de 9 W, veille à partir de 0,3 W (estimations à ajuster) ; `model: switch_oled` dessine la Switch OLED (console, Joy-Con et dock blancs) avec les mêmes seuils. Voir [switch2.md](cards/switch2.md).

**Thermomix** (`custom:appliance-thermomix-card`) : TM6 (blanc) ou TM7 (noir), au choix avec `model` dans l'éditeur. Lu depuis la prise (`power`) : éteint sous 0,5 W (`standby_threshold`), veille (écran allumé, voyants verts) jusqu'à 15 W (`threshold`), mixage (la machine vibre), turbo au-dessus de 250 W (`turbo_threshold`, forte vibration), chauffe au-dessus de 650 W (`heat_threshold`, vapeur, voyants orange) ; cuisson quand la résistance se coupe et se rallume pour maintenir la température (forte et faible puissance en alternance : vapeur, voyants orange, brassage doux). Éteint : écran en vitre sombre. Avec un `switch`, bouton marche/arrêt (deux clics pour couper pendant le mixage ou la chauffe). Cases de l'éditeur pour afficher ou non la puissance, l'énergie, le coût et le bouton. Voir [thermomix.md](cards/thermomix.md).

**Cookeo** (`custom:appliance-cookeo-card`) : multicuiseur Moulinex (convient aussi aux autres autocuiseurs électriques), en **photo** (l'appareil réel avec calques animés, par défaut) ou en **dessin**, au choix avec `style` dans l'éditeur. Lu depuis la prise (`power`) : éteint sous 0,5 W (`standby_threshold`, écran sombre), veille (écran allumé, la sélection passe d'une tuile à l'autre) jusqu'à 15 W (`threshold`), maintien au chaud au-dessus, montée en température au-dessus de 600 W (`heat_threshold`, vapeur, arc rouge autour de la molette) ; cuisson sous pression quand la résistance se coupe et se rallume pour tenir la pression (vapeur, voyant de pression qui clignote, légère vibration). Options `temperature`, `target_temperature`, `program`, `remaining` et `progress` si tu as ces capteurs ; `entity` (statut) si tu n'as pas de prise. Couper la prise en cuisson demande deux clics.

**Hotte aspirante** : hotte cheminée au-dessus d'une plaque et d'une casserole qui fume. Moteur en marche : l'hélice tourne, la vapeur est aspirée, l'air monte (plus vite en grande vitesse). Éclairage : les spots éclairent la plaque (quelques watts sans moteur = « Éclairage », ou entité `light`). Vitesses : au-dessus de 40 W petite vitesse, au-dessus de 130 W grande vitesse (`high_threshold`), ou entité `speed`. Type : `custom:appliance-range-hood-card`.

**Pack clim** : deux cartes à mettre côte à côte, pilotées par la même entité `climate` (et/ou une prise). **Split intérieur** (`custom:appliance-ac-split-card`) : le volet s'ouvre et balaie, l'air souffle (bleu en froid, orange en chaud, gris en ventilation, gouttes en déshumidification), l'écran affiche la consigne. **Unité extérieure** (`custom:appliance-heat-pump-card`) : l'hélice tourne, le groupe vibre quand le compresseur tourne, ondes d'air chaud en clim et d'air froid en chauffage, vapeur pendant le dégivrage. Consigne atteinte : hélice au ralenti. Sans entité `climate`, régler `hvac: cool` ou `hvac: heat` (par défaut : clim de mai à septembre, chauffage sinon).

**Durée d'utilisation du jour** (TV, écran, PS5, PC fixe, PC portable) : tuile « Utilisation du jour », temps allumé depuis minuit. Elle vient du capteur `usage_time` (par ex. un `history_stats`) s'il est renseigné, sinon la carte la calcule depuis l'historique de Home Assistant : puissance `power` au-dessus du seuil, ou entité allumée / en lecture. `show_usage_time: false` la masque.

**Linge à étendre / vaisselle à ranger** : `unload_entity` (un `input_boolean` ou un `switch` allumé en fin de cycle par une automatisation, ou un `binary_sensor`) affiche un contour rouge et un badge rouge « Linge à étendre » (lave-linge), « Linge à sortir » (sèche-linge) ou « Vaisselle à ranger » (lave-vaisselle) ; un appui sur la carte l'éteint (`unload_tap: false` pour garder l'appui habituel), `unload_label` change le texte.

**Sans les tuiles** : `show_tiles: false` (case *Afficher les tuiles* de l'éditeur) masque toutes les tuiles et garde le titre, l'état et le dessin, sur toutes les cartes qui ont des tuiles.

**Statistiques dans une tuile** (`stat_type` et `period` d'une entrée `extra_tiles`, toutes les cartes à tuiles, #1245) : affiche une valeur des statistiques longue durée de Home Assistant au lieu de l'état, sans Utility Meter, avec la syntaxe de la carte Statistique native. `stat_type` : `change` (défaut, compteur d'énergie ou de coût), `mean`, `min` ou `max`. `period` : `calendar` (`day`, `week`, `month`, `year`, avec `offset: -1` pour la période précédente), `rolling_window` (`duration`) ou `fixed_period`. L'entité doit avoir un `state_class` ; « – » s'affiche sans statistiques. Exemple, l'énergie du mois : `extra_tiles: [{ entity: sensor.energie_totale, name: Ce mois, stat_type: change, period: { calendar: { period: month } } }]`.

**Commandes supplémentaires** (`extra_controls`, toutes les cartes, #1027) : liste `{ entity, name, icon, control, visible, confirm }`, même forme que `extra_tiles`, affichée sous les tuiles en commandes compactes. La commande dépend du domaine : `switch`, `input_boolean`, `light`, `fan` → pastille marche / arrêt ; `select`, `input_select` → menu ; `number`, `input_number` → − valeur +, ou un curseur sur toute la largeur avec `control: slider` (valeur envoyée au relâchement) ; `button`, `input_button`, `script`, `scene` → bouton d'action. `visible: { entity, state }` n'affiche une commande que dans cet état (options avant le cycle, Stop pendant) ; `confirm: true` demande un 2e clic dans les 4 s (fenêtre Annuler / OK pour un menu ou une valeur). Les entités indisponibles sont masquées. `extra_controls_collapsed: true` replie tout sur une ligne « Réglages » qui résume ce qui est actif. Exemple : [configuration.md](configuration.md#extra-controls-extra_controls).

**Sécurité du bouton marche/arrêt** : sur le lave-linge, le sèche-linge, le lave-vaisselle et le poêle à granulés, couper la prise pendant un cycle (ou poêle allumé) demande deux clics (le bouton devient rouge et affiche « Cycle en cours – cliquer encore pour couper »). Sur le PC fixe et la baie serveur, couper la prise machine allumée ou en veille demande aussi deux clics (« Ordinateur allumé – cliquer encore pour couper »). Option `confirm_off: false` pour désactiver. Case « Toujours confirmer avant de couper (prise allumée) » (`confirm_always: true`, ou `confirm_off: always`) : deux clics sur n'importe quelle carte dès que la prise est allumée, même sans cycle (ex. ordinateur sur prise connectée). Conseil : sur un lave-linge, ne mets pas de `switch:` du tout.

**Clic sur l'illustration** (cartes principales) : `tap_action` et `hold_action` (appui long, 0,5 s) acceptent les actions standard de Home Assistant (`more-info`, `toggle`, `navigate`, `url`, `perform-action`, `none`). `toggle` allume / éteint la prise `switch`, avec la même confirmation que le bouton pendant un cycle. Par défaut, un clic ouvre la fiche de l'entité ; les tuiles ouvrent toujours la fiche de leur propre entité.

```yaml
type: custom:appliance-washer-card
entity: input_boolean.washer_running
switch: switch.washer_plug
tap_action:
  action: toggle
hold_action:
  action: more-info
```

**Pompe à bière** (`custom:appliance-beer-tap-card`) : tireuse avec fenêtre du fût, robinet chromé et pinte. Au-dessus de 30 W : refroidissement (flocon, brume froide, buée sur le verre) ; prise allumée sous le seuil : prête (pinte pleine, bulles). Avec un capteur `pouring` : la manette bascule, la bière coule et le verre se remplit. `temperature` sur l'écran, `keg_level` (%) remplit la fenêtre du fût avec alerte « Fût presque vide ».

**Ampli home cinéma** (`custom:appliance-av-receiver-card`) : ampli avec écran, gros bouton de volume et égaliseur. En lecture, les barres dansent, l'anneau du volume s'illumine, des ondes et des notes sortent ; l'amplitude suit le volume (`media_player`) ou la puissance. L'écran affiche la source, `MUTE` en sourdine ; veille : voyant rouge. Avec une prise : lecture au-dessus de 40 W.

**Enceinte connectée** (`custom:appliance-smart-speaker-card`) : vraie photo de l'enceinte, au choix avec `model` : Amazon Echo (Pop, Dot avec ou sans horloge, Dot 3e gén., Show 5 / 8 / 10 / 11 / 15, Spot), Amazon Fire TV Cube (2e et 3e gén., dessins), Google Nest (Mini, Audio, Hub, Hub 2e gén., Hub Max) Samsung (barre de son HW-Q800C avec son caisson, en photo `samsung_hw_q800c` ou en dessin `samsung_hw_q800c_svg` : le caisson « pompe » sur les basses, les haut-parleurs pulsent, l'afficheur montre un égaliseur et des ondes montent vers le plafond), IKEA SYMFONISK (cadre, lampe, enceinte étagère), Sonos (Play:1, Play:3, Play:5, One, One SL, Era 100, Era 300, Beam / Arc, Sub Mini, Sub), Devialet (Phantom 1re gén., Reactor, Phantom I, II, Ultimate, en blanc ou noir avec `finish`) ou Apple (HomePod 2e gén. minuit ou blanc, HomePod mini 2 en blanc, rose, vert, bleu ou minuit). En lecture, des ondes sortent de l'enceinte (plus rapides avec le volume) ; l'anneau bleu des Echo Pop / Dot respire, l'écran des Echo Show, Spot et Nest Hub s'anime (reflet, lueur, égaliseur), les 4 points des Nest Mini / Audio s'allument en vague, les Sonos et les Devialet « pompent » sur les basses, le halo Siri des HomePod tourne. Pause : atténuée ; éteinte : grisée, écran noir. Lit un `media_player` (état, volume, sourdine, appli, artiste et titre) ; boutons marche / arrêt, volume −, lecture / pause, volume +, sourdine (`show_controls`). Sans `model`, devine Sonos ou Nest depuis le nom de l'entité, sinon Echo Dot.

**Ventilateur** (`custom:appliance-fan-card`) : ventilateur sur pied avec grille, cinq pales et un petit ruban. Trois vitesses : les pales tournent plus vite, l'air souffle plus fort, le ruban s'agite et les voyants du socle s'allument (1, 2 ou 3) ; la tête oscille (`oscillating: false` pour l'arrêter). Avec une entité `fan` : le pourcentage et l'oscillation sont lus. Avec une prise : vitesse 1 au-dessus de 5 W, vitesse 2 au-dessus de 30 W (`mid_threshold`), vitesse 3 au-dessus de 40 W (`high_threshold`).

**Ventilateur de plafond** (`custom:appliance-ceiling-fan-card`) : quatre pales en bois vues en perspective, bloc moteur, globe lumineux et chaînettes. Trois vitesses comme le ventilateur sur pied (`percentage` de l'entité `fan`, ou puissance : `threshold` 5 W, `mid_threshold` 30 W, `high_threshold` 40 W) : les pales tournent plus vite, l'air descend et les chaînettes se balancent. Avec une entité `light`, le globe s'allume et éclaire la pièce, même pales arrêtées (état « Éclairage »).

**Bouilloire** (`custom:appliance-kettle-card`) : bouilloire en verre sur son socle. Au-dessus de `threshold` (500 W) : « Ébullition », le socle s'éclaire en bleu, les bulles montent, la surface frémit et la vapeur sort du bec. Après la coupure : « Eau chaude » (voyant orange, légère vapeur) pendant `hot_minutes` (5 min). Avec un capteur `temperature`, tuile et barre de température de l'eau, et « Eau chaude » tant que l'eau dépasse `hot_temperature` (60 °C). Voir [kettle-toaster.md](cards/kettle-toaster.md).

**Fer à repasser et centrale vapeur** (`custom:appliance-iron-card`, `custom:appliance-steam-station-card`) : photo détourée sur prise connectée. Au-dessus de `threshold` (100 W) : « Chauffe » (voyant orange, lueur sous la semelle) ; « Prêt à repasser ! » après `preheat_minutes` (2 min fer, 4 min centrale) et encore `ready_minutes` (10 min) après la coupure, voyant vert ; « Vapeur en cours » quand l'entité `steam` est active (voyant bleu, vapeur). Tuiles `temperature` et niveau d'eau (`water_level`, alerte « Niveau d'eau bas » sous `water_low`). Voir [iron-steam.md](cards/iron-steam.md).

**Grille-pain** (`custom:appliance-toaster-card`) : grille-pain inox deux fentes. Au-dessus de `threshold` (200 W) : « Grillage », le levier descend, les tranches s'enfoncent, les fentes rougeoient. À la coupure, les toasts dorés sautent : « Toasts prêts ! » pendant `ready_minutes` (2 min).

**Multiprise** (`custom:appliance-power-strip-card`) : multiprise française vue de trois quarts. Sous tension (puissance au-dessus de 1 W, `switch` allumé ou une prise commandée allumée), l'interrupteur rougeoie et le courant circule dans le cordon. `outlets` : une entité `switch` par prise, chacune dessine une fiche avec un anneau LED bleu quand elle est allumée, et un bouton numéroté sous la carte la bascule (nom de l'entité en infobulle). `outlets` seul suffit si la multiprise n'a pas d'entité globale (ex. Lidl TS011F, un `switch` par prise) : elle est allumée dès qu'une prise l'est, et le bouton marche / arrêt coupe toutes les prises (si une est allumée) ou les allume toutes. `sockets` (2 à 6) règle le nombre de prises.

**Prise connectée** (`custom:appliance-smart-plug-card`) : variante de la multiprise, une seule prise française. Allumée (puissance au-dessus de 1 W ou `switch` allumé) : voyant, éclair, anneau, halo et courant dans le câble s'animent. `switch` allumé sans consommation : « Veille ». `indicators` choisit parmi `led`, `bolt`, `ring`, `glow`, `flow` (défaut `led` et `bolt`). `image` (URL) et / ou `icon` (`mdi:...`) affichent l'appareil branché dans une pastille au-dessus (l'image prime), grisé quand la prise est coupée.

**Imprimantes réseau** — Les [41 modèles en lecture seule](cards/printer-category-models.md) affichent les états signalés. Pour les [onze façades supplémentaires](cards/office-printer-ipp-fronts.md), renseignez les capteurs explicitement. Les PIXMA TS5350, TS5351, TS5352, TR4650 et TR4651 utilisent `ink_black` et `ink_color` pour leurs deux cartouches. La puissance ne déclenche pas un état d’impression.

**Imprimante / scanner** (`custom:appliance-printer-card`) : imprimante laser ou multifonction (ex. Samsung Xpress C480W) sur une prise connectée, sans intégration imprimante : l'état vient de la `power` de la prise. Au-dessus de `threshold` (100 W) : « Impression » (une feuille sort, l'écran s'allume, le voyant bleu clignote) ; au-dessus de `scan_threshold` (45 W) : « Numérisation » (un trait de lumière balaie le couvercle) ; au-dessus de `standby_threshold` (1 W) : « Veille » ; sinon éteinte. Sans capteur de puissance, `switch` allumé = veille. Une `entity` dont l'état contient `print`, `scan` ou `error` (capteur IPP) prime sur la puissance. `model` : vide = dessin SVG, `samsung_c480` = photo de la Samsung Xpress C480W. `model: epson_et2850` : photo de l'Epson EcoTank ET-2850 blanche, dont les réservoirs suivent les capteurs d'encre (`ink_black`, `ink_cyan`, `ink_magenta`, `ink_yellow`). Avec l'intégration IPP, l'état `stopped` s'affiche comme une erreur.

**Imprimante Brother MFC-J5955DW** : `model: brother_mfcj5955dw` affiche la photo détourée de la multifonction jet d'encre A3 avec les mêmes calques animés (écran, voyant vert, faisceau du scanner, feuille dans le bac) et, **pour ce modèle seulement**, quatre barres d'encre colorées. `entity` = capteur d'état de l'imprimante (`idle`, `sleep`, `printing`…, sans prise connectée), `ink_black`, `ink_cyan`, `ink_magenta`, `ink_yellow` = niveaux restants en %, `ink_low` = seuil d'encre faible (15 % par défaut : barre rouge qui clignote), `status_message` = message de l'imprimante affiché en alerte (ex. « Paper tray1 low »).

**Imprimante HP Color LaserJet Pro 3202dw** : `model: hp_3202dw` affiche sa photo détourée : la feuille sort sur le bac du dessus et le petit écran montre l'impression en cours ou une erreur. `model: hp_3201dw` : même boîtier, bac et logo gris. Pour tous les modèles, `counter` (capteur du nombre de pages, ex. `…_impressions_completed` de l'intégration IPP) ajoute la tuile « Pages ».

```yaml
type: custom:appliance-printer-card
model: brother_mfcj5955dw
entity: sensor.office_mfc_j5955dw_printer_status
status_message: sensor.mfc_j5955dw_status
ink_black: sensor.mfc_j5955dw_black_ink_remaining
ink_cyan: sensor.mfc_j5955dw_cyan_ink_remaining
ink_magenta: sensor.mfc_j5955dw_magenta_ink_remaining
ink_yellow: sensor.mfc_j5955dw_yellow_ink_remaining
```

**Chargeur de téléphone** (`custom:appliance-phone-charger-card`) : smartphone sur un socle à induction. Au-dessus de 2 W : « En charge », l'anneau pulse en bleu, l'écran affiche l'heure et la batterie qui se remplit (`battery_level`). Entre 0,3 W et le seuil, ou à 100 % : « Chargée », anneau vert.

**Piano numérique** (`custom:appliance-piano-card`) : au-dessus de 3 W l'écran s'allume, les touches jouent et des notes s'envolent ; veille entre 0,3 W et le seuil.

**Projecteur d'étoiles / galaxie** : `custom:appliance-star-projector-card`, dessiné d'après le Govee H6095 mais utilisable avec tout projecteur vu comme une entité `light` (ou un simple `switch`). Allumé : faisceau, nuages colorés qui dérivent et étoiles qui scintillent, à la couleur et à la luminosité de la lampe ; éteint : fondu. Pendant un effet, la nébuleuse devient multicolore (la lampe n'indique pas ses vraies couleurs). Bouton marche / arrêt, luminosité, menu des effets (`entity_scene`, sinon les effets de la lampe), menu des scènes perso (`entity_diy_scene`), mode musique (`entity_music`, animation), hors ligne (`entity_connectivity`). Bouton palette si la lampe gère la couleur (`show_color: false` pour le masquer), jusqu'à 7 zones de couleur (`entity_zones`), nébuleuse et étoiles (`entity_nebula`, `entity_stars` : éteintes, elles disparaissent du dessin), son d'ambiance (`entity_sound`), choix du son (`entity_sound_track`) et volume (`entity_volume`). `tiles_position: right` met les commandes à droite du projecteur. Voir [star-projector.md](cards/star-projector.md).

```yaml
type: custom:appliance-star-projector-card
entity: light.projecteur_etoiles
entity_scene: select.projecteur_etoiles_scene
entity_music: switch.projecteur_etoiles_mode_musique
```

**Diffuseur de parfum** : `custom:appliance-perfume-diffuser-card`, dessiné d'après le Rituals Perfume Genie 3.0 mais utilisable avec tout diffuseur qui s'allume et s'éteint dans Home Assistant. La brume suit l'intensité ; alertes parfum presque vide (`low_level`, 15 % par défaut), cartouche absente et batterie faible. Avec l'intégration officielle Rituals, les entités sont remplies toutes seules à l'ajout de la carte. Toutes les options : [fiche en anglais](cards/perfume-diffuser.md).

```yaml
type: custom:appliance-perfume-diffuser-card
name: Perfume Genie
entity: switch.genie
entity_intensity: number.genie_perfume_amount
entity_perfume: sensor.genie_perfume
entity_level: sensor.genie_fill
entity_cartridge: binary_sensor.genie_cartridge
entity_room_size: select.genie_room_size
```

**Détecteur d'ouverture, modèles en image** : `model: interior_door` (porte intérieure blanche), `wooden_door` (porte en bois) ou `wooden_double_window` (fenêtre en bois à deux vantaux, mêmes options que `double_window`).

**Détecteur d'ouverture de fenêtre à deux vantaux** : `custom:appliance-door-sensor-card` avec `model: double_window`. Un seul détecteur ouvre les deux vantaux ; avec un détecteur par vantail, `side: left` ou `side: right` dit lequel chacun surveille.

```yaml
type: custom:appliance-door-sensor-card
model: double_window
entity: binary_sensor.fenetre_gauche
side: left
entities:
  - entity: binary_sensor.fenetre_droite
    side: right
```

**Détecteur d'ouverture de fenêtre de toit** : `custom:appliance-door-sensor-card` avec `model: roof_window`, pour un Velux ouvert à la main et équipé d'un simple détecteur (pour un Velux motorisé, prendre `custom:appliance-roof-window-card`). `entity_rain` (facultatif, aussi pour `model: window`) : capteur de pluie ou météo ; s'il pleut et que la fenêtre est ouverte, l'alerte s'affiche tout de suite. Toutes les options : [fiche en anglais](cards/door-sensor.md).

```yaml
type: custom:appliance-door-sensor-card
model: roof_window
name: Velux chambre
entity: binary_sensor.velux_chambre_contact
entity_rain: binary_sensor.pluie
```

**Graveur laser** : `custom:appliance-laser-engraver-card`, avec la photo animée de la xTool M2 (`model: xtool_m2`) ou un dessin pour les autres machines. Capot ouvert ou fermé, cadrage, gravure ligne par ligne, cadre rouge clignotant en cas de feu (`entity_fire`) ou d'alarme. Durées, sessions, niveaux d'encre, pause, reprise, annulation (avec confirmation), extraction, éclairage et caméras. L'avancement réel n'est affiché qu'avec `entity_progress`. Garde une notification Home Assistant pour l'alerte feu : la carte n'est visible que tableau de bord ouvert. [Toutes les options](cards/laser-engraver.md)

```yaml
type: custom:appliance-laser-engraver-card
name: xTool M2
model: xtool_m2
entity_status: sensor.xtool_m2_status
entity_cover: binary_sensor.xtool_m2_cover_open
entity_alarm: binary_sensor.xtool_m2_alarm
entity_fire: event.xtool_m2_fire_warning
entity_task_time: sensor.xtool_m2_task_time
entity_last_job: sensor.xtool_m2_last_job_time
entity_hours: sensor.xtool_m2_working_seconds
entity_sessions: sensor.xtool_m2_session_count
entity_ink_cyan: sensor.xtool_m2_ink_cyan
entity_ink_magenta: sensor.xtool_m2_ink_magenta
entity_ink_yellow: sensor.xtool_m2_ink_yellow
entity_ink_black: sensor.xtool_m2_ink_black
entity_pause: button.xtool_m2_pause_job
entity_resume: button.xtool_m2_resume_job
entity_cancel: button.xtool_m2_cancel_job
entity_fan: switch.xtool_m2_smoking_fan
entity_light: light.xtool_m2_fill_light
entity_camera:
  - camera.xtool_m2_overview
  - camera.xtool_m2_close_up
```

**Broyeur de déchets alimentaires** : `custom:appliance-food-recycler-card`, dessiné d'après le Dreame SF25 WiFi mais utilisable avec tout appareil du même genre, même derrière une simple prise mesurée (`entity_power` + `threshold`). Le grand hublot montre le broyage, le séchage, l'autonettoyage ou la poudre finie. Temps restant, filtre, programme, pause, ouverture du couvercle (avec confirmation si c'est chaud). Avec l'intégration HACS « Dreame SF25 Waste Disposer », les entités reconnues sont remplies à l'ajout de la carte. Toutes les options : [fiche en anglais](cards/food-recycler.md).

```yaml
type: custom:appliance-food-recycler-card
name: Dreame SF25
entity_status: sensor.sf25_status
entity_running: binary_sensor.sf25_running
entity_program: select.sf25_program
entity_time: sensor.sf25_remaining_time
entity_lid: binary_sensor.sf25_lid
entity_error: sensor.sf25_error
entity_temperature: sensor.sf25_temperature
entity_humidity: sensor.sf25_humidity
entity_filter: sensor.sf25_carbon_filter_life
entity_filter_days: sensor.sf25_carbon_filter_remaining
entity_power: sensor.sf25_power
entity_energy: sensor.sf25_energy
entity_pause: button.sf25_pause
entity_resume: button.sf25_resume
entity_wake: button.sf25_wake
entity_open: button.sf25_open_lid
entity_child_lock: switch.sf25_child_lock
entity_silent: switch.sf25_silent_mode
```

**Guirlande LED** (`custom:appliance-garland-card`) : globes en festons sous une poutre de terrasse. Avec une entité `light` (ou une prise au-dessus de 1 W), la scène passe en nuit et les globes brillent en arc-en-ciel. Une couleur choisie sur la lumière (autre que le blanc chaud) sans effet les allume de cette couleur ; la luminosité règle le halo ; l'effet en cours s'affiche dans une tuile. `multicolor: false` utilise toujours la couleur de la lumière. Le bouton marche/arrêt pilote la lumière. Voir [plugs-piano-garland.md](cards/plugs-piano-garland.md).

**Compteur d'eau** (`custom:appliance-water-meter-card`) : compteur laiton à cadran bleu, totalisateur m³ (noir) et litres (rouge), étoile de débit qui tourne selon le débit, eau qui circule dans les tuyaux. Tous les capteurs sont facultatifs : `entity_index` (m³, L, gal, ft³ convertis), `entity_flow` (L/min, L/h, m³/h, gal/min convertis ; **sans lui, le débit est calculé à partir de l'index**), `entity_today`, `entity_cost`, `entity_leak` (détecteur de fuite : une entité **ou une liste**, le bandeau nomme les sondes mouillées), `entity_temperature` et `entity_pressure` (tuiles ; pression sans conversion), `freeze_threshold` (alerte « Risque de gel » sous ce seuil en °C, 3 par défaut, 0 = désactivée), `entity_valve` (vanne d'arrêt : bouton Fermer / Ouvrir la vanne). Sans détecteur : « Fuite possible » si l'eau coule sans interruption plus de `leak_minutes` (60 min). Voir [water-meter.md](cards/water-meter.md).

**Compteur de gaz** (`custom:appliance-gas-meter-card`) : compteur jaune, totalisateur (5 chiffres + 3 décimales), roue de contrôle et flamme animées selon le débit. Capteurs facultatifs : `entity_index` (unité du capteur, sans conversion), `entity_flow` (**sans lui, le débit est calculé à partir de l'index**), `entity_today`, `entity_cost`, `entity_leak` (détecteur de gaz : une entité ou une liste, le bandeau nomme les détecteurs déclenchés), `entity_valve` (vanne d'arrêt). Voir [gas-meter.md](cards/gas-meter.md).

**Bouteille de gaz GPL / propane** (`custom:appliance-gas-cylinder-card`) : bouteille de propane de 5, 11 ou 33 kg (`cylinder_size`) dessinée en SVG, dont le gaz liquide monte et descend avec une surface qui ondule et des bulles ; le liquide passe à l'orange au niveau bas (`low_level`, 20 %) puis au rouge au niveau critique (`critical_level`, 10 %). Formats américains : bouteilles `20lb`, `24gal`, `48gal`, `100gal`, cuves couchées `320gal`, `500gal`, `1000gal`, et les mêmes enterrées (`320gal_underground`…), avec le cadran de leur jauge. `unit` choisit l'unité du gaz restant et de `capacity` : `kg` (par défaut), `lb`, `gal` (gallons US) ou `L`. Capteurs facultatifs : `entity` (niveau en %, ou en kg, lb, gal, L), `entity_remaining` (gaz restant), `entity_battery` et `entity_signal` (capteur Bluetooth : Mopeka, EPTTECH…). Couleur au choix (`cylinder_color` : blanc, gris, rouge, vert, bleu, orange ou une couleur CSS). Voir [gas-cylinder.md](cards/gas-cylinder.md).

**Thermomètre barbecue (sonde)** (`custom:appliance-bbq-thermometer-card`) : sondes de cuisson filaires (Weber iGrill, Inkbird, MEATER…) dessinées comme un boîtier à **LED d'état par sonde** : bleu en cuisson, orange à moins de `almost_margin` de la cible (10 °C), vert à la cible, rouge qui clignote au-delà de `over_margin` (8 °C) ; de la vapeur monte quand c'est prêt. Une sonde (`entity` + `target`) ou jusqu'à 4 (`probes`), température ambiante du gril (`entity_ambient`), temps restant (`entity_time`), batterie, signal Bluetooth, graphique optionnel (`show_graph`). Voir [bbq-thermometer.md](cards/bbq-thermometer.md).

**Compteur électrique** (`custom:appliance-electric-meter-card`) : compteur à disque dont le disque tourne selon la puissance, LED d'impulsion, totalisateur kWh. Capteurs facultatifs : `entity_power` (W / kW convertis ; sans lui, la puissance est calculée à partir de l'index), `entity_index` (Wh / kWh / MWh convertis), `entity_today`, `entity_cost`, `entity_tariff`, `entity_power_l1` / `_l2` / `_l3`, `subscribed_power` (kVA : état « Dépassement » au-delà). Voir [electric-meter.md](cards/electric-meter.md).

**Tête thermostatique** (`custom:appliance-trv-card`) : tête thermostatique de radiateur à eau (photo d'une Tado X), écran redessiné en direct (consigne, température, ondes de chauffe, OFF, flocon fenêtre ouverte), halo orange en chauffe. `entity` : l'entité `climate` de la tête. Consigne réglable − / + (sur le modèle `nest`, on peut aussi faire glisser l'arc autour du cadran : la consigne suit en direct et part au relâchement), boutons de mode (`show_hvac_modes`), boutons de preset Confort / Éco / Hors-gel / Boost… (`show_presets`, sur l'entité ou sur `preset_entity`, ex. Versatile Thermostat), fenêtre ouverte (`entity_window`, sinon l'attribut `window_open`), batterie (`entity_battery`, sinon l'attribut `battery`), ouverture de vanne (`entity_valve_position`, sinon `pi_heating_demand`). Option `model` pour un thermostat mural : `netatmo`, `nest` (Google Nest), `tado` (Tado X mural), `t6` (Honeywell Home T6), `bht6000` (Tuya BHT6000 et thermostats ronds à écran noir, dessiné), `vitotrol` (Viessmann Vitotrol 200 RF / E, photo détourée, écran LCD gris : consigne en grand, température mesurée à gauche, circuit `HK1`, date et heure, flamme en chauffe), chacun avec son écran redessiné en direct. Voir [trv.md](cards/trv.md). `entity_temperature` : capteur de température externe affiché à la place de la mesure de la tête (ex. capteur de référence d'une Danfoss Ally), utilisé pour l'écran, la tuile et la détection de chauffe ; sans lui (ou indisponible), la mesure de la tête est utilisée. Thermostats Atlantic io / Zone Control (Overkiz) : `model: atlantic_io` (mural carré) et `model: atlantic_io2` (vertical à molette), écran LCD turquoise redessiné en direct (consigne, température mesurée, heure et date, radiateur ou flamme en chauffe). Vannes Sonoff : `model: sonoff_trvzb` (Gen1) et `model: sonoff_trv_zbt` (Gen2, écran couleur), montées sur un radiateur qui rougeoie selon l'ouverture de la vanne (`show_radiator: false` pour la tête seule). Avec Zigbee2MQTT, la batterie, la sécurité enfant (`entity_child_lock`), la fenêtre (Gen2) et l'ouverture sont trouvées d'après le préfixe de l'entité `climate`. Alertes batterie faible et pièce trop froide depuis longtemps (`show_alerts`, actives par défaut sur ces modèles ; `cold_delta`, 2 °C par défaut ; `cold_delay`, 120 minutes par défaut).

**Fenêtre de toit** (`custom:appliance-roof-window-card`) : fenêtre de toit à rotation (Velux, Fakro…) sur un toit en tuiles. L'ouvrant pivote selon `current_position` et laisse voir la pièce (éclairée la nuit). Mêmes états, boutons et options que les volets. `entity_blind` : volet roulant extérieur qui descend sur la vitre, bouton et tuile **Volet** ; `entity_rain` : ciel gris et pluie, tuile **Pluie**. `entity` est l'ouvrant ; `entity_blind` est le volet roulant extérieur (lames grises), ignoré s'il est identique à `entity`. **Volet seul** (Velux à volet motorisé et ouvrant manuel) : `entity_blind` sans `entity`, les boutons, le curseur et le badge pilotent alors le volet.

**Climat de la pièce** (`custom:appliance-room-climate-card`) : carte compacte pour la température et l'humidité d'une pièce. Le mercure du thermomètre monte, l'eau ondule dans la goutte, un halo coloré suit le confort et la courbe des 24 h s'affiche sous les valeurs, avec la tendance sur 1 h. Badge **Confort / Frais / Chaud / Humide / Sec** selon les seuils réglés dans l'éditeur (`comfort_temp_min`, `comfort_temp_max`, `humidity_min`, `humidity_max`) ; **alertes** au-dessus ou en dessous d'un seuil (`alert_temp_max`, `alert_temp_min`, `alert_humidity_max`, `alert_humidity_min`). **Point de rosée**, **risque de moisissure** (humidité au-dessus de `mold_humidity`, 70 %) et **risque de condensation** sur les vitres (avec une température extérieure). Capteurs extérieurs (`entity_outdoor_temperature`, `entity_outdoor_humidity`) : comparaison et conseil **Aérer** quand l'air extérieur est plus sec (humidité absolue) ou plus frais. **Fenêtre ouverte** : capteur `entity_window`, sinon détectée par une chute brutale de température (`window_drop` en 15 min, 1,5 °C ; `0` désactive). **Batterie faible** : `entity_battery` ou attribut `battery_level` du capteur, seuil `battery_low` (20 %). **Un clic ouvre le pop-up d'historique** : 24 h / 7 jours / 30 jours, Les deux / Température / Humidité, actuelle, moyenne, min, max, infobulle, zone idéale, extérieur en pointillés et récap jour par jour ; 7 et 30 jours viennent des statistiques long terme de Home Assistant. Ouverture par défaut réglable (`history_days`, `history_mode`) ; bouton **Comparer** : période précédente (hier en 24 h) en pointillés. **12 styles animés** (`variant` ; l'ancien nom `style` marche encore, sauf dans une carte `picture-elements` où `style` sert au positionnement) : `standard`, `gauge` (jauge), `gradient` (dégradé et vagues), `minimal`, `lcd` (station météo, `lcd_color` : auto / green / blue / amber), `tile` (tuile mini), `thermometer` (grand thermomètre gradué, min / moy / max 24 h), `gradient_ring` (anneau dégradé, mini-courbes sur le côté), `double_ring` (double anneau, min / moy / max avec l'heure), `dial` (cadran laiton à aiguilles), `neon`, `bars` (barres). `icon` : icône de la pièce, dans tous les styles. `entity_climate` : thermostat lié, consigne et boutons − / + ; `show_hvac_modes`, `show_fan_modes`, `show_preset_modes` (désactivés par défaut) ajoutent les boutons de mode, la liste ventilation et la liste préréglages. `tap_action` : `history` (pop-up), `more-info`, `navigate` (`navigation_path`), `none`. Couleurs personnalisées : `color_comfort`, `color_cool`, `color_warm`, `color_humidity`, `color_dry`, `color_alert`. Voir [room-climate.md](cards/room-climate.md). **Position de la vanne** : `entity_valve_position` (capteur ou `number`, 0 à 100 %) l'affiche sous la température, à côté du point de rosée (*Vanne 45 %*) ; sans elle et avec `entity_climate`, elle est lue dans les attributs `pi_heating_demand`, `valve_position`, `heating_demand`, `valve` ou `position` du thermostat lié (`show_valve: false` pour la masquer). Variante `vaillant_sensocomfort` : photo du thermostat Vaillant sensoCOMFORT VRC 720 (myVAILLANT), écran redessiné en direct (extérieur, flamme en chauffe, heure, consigne en grand, température de la pièce), points verts de la bande tactile allumés selon la consigne et zones + / − qui la changent, tuiles à côté de la photo (pièce, consigne, extérieur, départ, état du circuit), pensée pour une carte pleine largeur. **Mode extérieur** : `outdoor_mode: true` pour un thermomètre de jardin ou de balcon (badge Gel, Froid, Doux, Chaud ou Très chaud, échelle de −20 à 45 °C, sans les conseils ni les alertes propres à une pièce).

**Déshumidificateur** (`custom:appliance-dehumidifier-card`) : déshumidificateur mobile avec grille de sortie en haut, grille avant et bac à eau transparent. En marche, l'air humide est aspiré sur les côtés, les gouttelettes sont captées derrière la grille, le ventilateur tourne, l'air sec sort par le haut et des gouttes tombent dans le bac. L'écran affiche l'humidité, `FULL` quand le bac est plein, `OFF` à l'arrêt. Fonctionne avec une entité `humidifier` (état, `action`, humidité, consigne, mode ; le bouton marche/arrêt la pilote s'il n'y a pas de `switch`) et/ou une prise (en marche au-dessus de 50 W, « Consigne atteinte » entre 1 W et le seuil). Options : `humidity`, `target_humidity`, `temperature`, `tank_full` (bac dessiné plein, alerte « Videz le bac »), `fan_speed` (texte bas / moyen / haut, pourcentage ou entité `fan` : règle la vitesse de l'animation), `mode`, `humidity_max` (alerte humidité). Voir [dehumidifier.md](cards/dehumidifier.md).

**Purificateur d'air** (`custom:appliance-air-purifier-card`) : purificateur colonne (style IKEA FÖRNUFTIG) avec façade textile, grille de sortie en haut et bouton rotatif 0-1-2-3. En marche, la poussière est aspirée par la façade, l'air monte à travers le filtre et ressort propre par le haut ; le bouton tourne sur la vitesse en cours. Prévu pour un purificateur sur simple prise connectée (la vitesse est déduite de la puissance : `mid_threshold` 5 W, `high_threshold` 9 W), ou une entité `fan` (STARKVIND…). Options `pm25` (alerte au-dessus de `pm25_max`, 35 µg/m³) et `filter` (% de vie restante ou capteur « filtre à changer », alerte sous `filter_alert`, 10 %).

**Aspirateur traîneau** (`custom:appliance-canister-vacuum-card`) : aspirateur filaire sans sac (ex. Philips FC9557) en photo détourée sur prise connectée ; au-dessus de `threshold` (150 W) le cyclone tourne, la brosse s'éclaire et la poussière est aspirée. Voir [canister-vacuum.md](cards/canister-vacuum.md).

**Cafetière Philips 5400 LatteGo** : `style: latte`. **Cafetière De'Longhi Eletta Explore** : `style: eletta_explore`. **Micro-ondes Samsung MS23F301TAK** : `model: samsung_ms23f301tak`. **VMC Ventoxx Harmony** : `model: ventoxx` + `direction` (sens Befúvás / Elszívás, vitesse 1 à 3).

**Aspirateur laveur** (`custom:appliance-wet-vacuum-card`) : balai laveur sans fil (manche, écran rond, réservoir d'eau propre à l'arrière, bac d'eau sale transparent, rouleau), sur sa base ou en train de laver. **Lavage** : la base disparaît, l'appareil va et vient, le rouleau tourne et mouille le sol. **Auto-nettoyage** : rouleau rapide, eau et bulles dans le bac de la base. **Séchage** : air chaud autour de la tête. **En charge / Chargée** : éclair et anneau verts. L'écran affiche la batterie, `FULL` quand le bac sale est plein. Deux sources, ensemble ou séparément : une entité de statut (`vacuum` ou capteur dont l'état contient `cleaning`, `self_cleaning`, `drying`, `charging`… ou leurs équivalents français), ou une prise sur la base (`power` : au-dessus de `selfclean_threshold`, 60 W = auto-nettoyage, au-dessus de 3 W = charge ; le séchage n'est visible qu'avec une entité de statut). Options : `battery_level`, `clean_water` et `dirty_water` (% ou capteur binaire ; alertes « Réservoir d'eau propre vide », « Bac d'eau sale plein »), `mode`, `battery_low` (alerte « Batterie faible », 20 %). Voir [wet-vacuum.md](cards/wet-vacuum.md).

**Chargeur de batterie d'outils** (`custom:appliance-tool-charger-card`) : batterie d'outil sans fil (perceuse, visseuse…) posée sur son chargeur, avec le cordon, les voyants du socle et la jauge 4 LED de la batterie. En charge (au-dessus de `threshold`, 10 W) : le voyant clignote en vert, l'énergie circule dans le cordon, un halo et un éclair pulsent et la jauge se remplit LED par LED. Chargée (entre `standby_threshold`, 1 W, et `threshold`, la plupart des chargeurs consomment un peu pour maintenir la batterie) : les quatre LED restent allumées. En dessous : veille (socle vide). `battery_level` (%) en option : la jauge affiche le vrai niveau (25 % par LED, la suivante clignote), avec barre de progression et pastille Batterie ; la batterie est considérée chargée à partir de `full_level` (100 %).

**Réfrigérateur : quatre modèles** avec `style` (aussi dans l'éditeur visuel) : `top` (congélateur en haut, par défaut), `bottom` (combiné : frigo en haut, deux tiroirs de congélation en bas), `french` (deux portes en haut, deux tiroirs en bas), `american` (side-by-side : congélateur à gauche avec distributeur de glaçons et d'eau qui s'éclaire et goutte pendant le froid, frigo à droite). `door` ouvre la ou les portes du frigo, `freezer_door` ouvre la porte du congélateur ou sort le tiroir du haut.

**Cave à vin bi-zone** : ajoute `zone2_temperature` (zone basse, vins blancs) pour avoir deux afficheurs, une séparation, une zone basse plus froide et deux pastilles Zone haute / Zone basse. `max_temperature_2` règle l'alerte de la zone basse (par défaut `max_temperature`).

**Zone flex du frigo** : `flex_temperature` (capteur) ajoute une tuile « Zone flex » pour le 3e compartiment à température réglable, et un petit écran sur la porte basse droite (`style: four_door`) ou le tiroir du haut (`style: french`) ; `flex_max_temperature` déclenche l'alerte « Trop chaud ».

**Taille des cartes** : dans un tableau de bord en sections, toutes les cartes se redimensionnent à la souris, en largeur (dès 3 colonnes) et en hauteur. `illustration_size` (en %, 30 à 300, champ « Taille de l'illustration » de l'éditeur) agrandit ou réduit le dessin, sur toutes les cartes et dans tous les types de tableau de bord. `transparent: true` (« Fond transparent » dans l'éditeur) retire le fond, l'ombre et la bordure de la carte, pour laisser voir le fond d'écran du tableau de bord.

**°C ou °F** : les cartes aquarium, batterie, chaudières à granulés, gaz et diesel, jacuzzi, pompes, robot de piscine, sauna, plancher chauffant et PAC eau/eau affichent les températures dans l'unité de Home Assistant, ou dans celle forcée par `temperature_unit: C|F` (« Unité de température » dans l'éditeur). Chaque capteur est converti depuis sa propre unité. Les seuils de température se saisissent dans l'unité affichée ; les valeurs par défaut (en °C dans cette page) sont converties, par exemple 40 °C → 104 °F.

**Plusieurs appareils du même type** : chaque carte est indépendante (ses propres entités, son état, ses minuteries). Deux lave-linge ou plusieurs frigos peuvent cohabiter, il suffit de donner à chaque carte ses entités (et un `name`).

**Consommation du jour** : avec un compteur d'énergie cumulé (la plupart des prises connectées), `energy_period: day` (ou `week`, `month`) affiche ce qui a été consommé depuis minuit (depuis lundi, depuis le 1er) au lieu du compteur total. En glissant : `24h`, `7d` ou `30d` affichent les 24 dernières heures, les 7 ou les 30 derniers jours. Home Assistant le calcule à partir des statistiques longue durée, comme le tableau de bord Énergie : plus besoin de créer un Utility Meter par appareil. Il faut un capteur avec statistiques (`state_class: total_increasing`), sinon la carte affiche le compteur. `energy_period: none` (« Aucune » dans l'éditeur) masque la tuile énergie ; le compteur sert encore au dernier cycle.

```yaml
type: custom:appliance-washer-card
power: sensor.prise_lave_linge_puissance
energy: sensor.prise_lave_linge_energie
energy_period: day
```

**Porte ouverte sur le dessin** : avec `door` (`binary_sensor`), le hublot du lave-linge, du sèche-linge et de la lavante-séchante s'ouvre sur le dessin, et la porte du lave-vaisselle se rabat, même appareil éteint. Vues de face et de côté (la lavante-séchante n'a que la vue de face).

**Dernier cycle** (lave-linge, sèche-linge, lave-vaisselle) : `last_cycle: true` affiche entre deux cycles les tuiles du **dernier cycle** : heure de début → fin (avec « hier » ou la date si ce n'était pas aujourd'hui), durée, conso et, avec `price_per_kwh`, son coût. La carte les calcule à partir de l'historique de `power` (4 derniers jours) : pas de helper, d'automatisation ni de capteur template. Un creux sous `threshold` plus court que `cycle_gap` (**15 min** par défaut) reste dans le même cycle (trempage, séchage). La conso est l'écart du compteur `energy` sur le cycle, sinon l'intégrale de la puissance. `price_per_kwh` accepte un nombre ou une entité de tarif ; le coût est dans la devise de Home Assistant.

**Temps restant et progression estimés** (sans capteur) : `estimate: true` estime pendant le cycle le temps restant et la progression à partir de l'historique de `power` (10 derniers jours) : la durée de référence est la **médiane des 7 derniers cycles**. La carte affiche « ≈ 1 h 30 », « Fin estimée à 12:19 » et la barre de progression ; au-delà de la durée de référence, « Bientôt fini » (barre à 99 %). Idéal si tu utilises surtout le même programme. Un capteur `remaining` ou `progress` reste prioritaire. Il faut au moins un cycle complet dans l'historique. `typical_duration: 150` (minutes) fixe la durée habituelle du cycle à la main : elle remplace la médiane de l'historique (utile quand de longues pauses sous le seuil coupent le cycle, ce qui laisse « Bientôt fini » en permanence) et fonctionne sans capteur de puissance, le départ du cycle venant de l'état de `entity`.

**kWh ou €** : `display: energy` n'affiche que les kWh (pas de coût du cycle) ; `display: cost` n'affiche que les coûts : la conso du cycle disparaît et, avec `energy_period`, la tuile de la période devient son coût (« Coût du jour », « Coût sur 7 jours »…) (conso × `price_per_kwh`). Sans prix valide, les kWh restent affichés. `display: both` affiche, avec `energy_period`, la conso de la période **et** une seconde tuile avec son coût (« Coût du jour »…). Par défaut : les kWh et le coût du cycle.

```yaml
type: custom:appliance-dishwasher-card
power: sensor.prise_lave_vaisselle_puissance
energy: sensor.prise_lave_vaisselle_energie
last_cycle: true
price_per_kwh: 0.2516
```

**Libellés perso des tuiles** : l'option `labels` renomme les tuiles sous le dessin, dans la langue de ton choix. Tu donnes la clé de la tuile et ton texte ; les tuiles non listées gardent la traduction. Le champ **Libellés perso des tuiles** de l'éditeur visuel prend les mêmes lignes `clé: texte`. La liste des clés par carte est dans [configuration.md](configuration.md#custom-tile-labels).

```yaml
type: custom:appliance-sauna-card
entity: switch.sauna
labels:
  temp: Chaleur
  power: Conso
  energy: Total
```

**Carte générique** (`custom:appliance-generic-card`) : pour tout appareil sans carte dédiée (enceinte, lampe, pompe…), renseigne ta propre image dans `image` (`/local/mon-appareil.png` pour un fichier de `config/www/`, ou une URL `https://`). La carte garde le statut (en cours / inactif / éteint), la puissance, l'énergie, le coût et le bouton ; l'image est atténuée quand l'appareil est éteint et brille doucement en marche. **Plusieurs images selon l'état** : `images` est une liste d'entrées `image` avec des conditions ; la carte affiche la dernière entrée dont toutes les conditions sont vraies (une entrée sans condition sert d'image par défaut, à mettre en premier). `above` / `below` comparent la puissance en W (ou la valeur de l'`entity` de l'entrée), `state` l'état de l'entité de la carte (ou de l'`entity` de l'entrée).

```yaml
type: custom:appliance-generic-card
name: VMC double flux
power: sensor.vmc_puissance
images:
  - image: /local/vmc-arret.png        # par défaut
  - above: 20
    image: /local/vmc-vitesse1.png     # au-dessus de 20 W
  - above: 60
    image: /local/vmc-vitesse2.png     # au-dessus de 60 W
```


**Sèche-serviettes, baie informatique, PC fixe, PC portable, cave à vin** : cinq cartes pilotées par une prise connectée (`power`). `custom:appliance-towel-dryer-card` : au-dessus de 50 W, les barres rougeoient, la chaleur monte, les serviettes se balancent et fument ; prise allumée sous le seuil : « Consigne atteinte ». `custom:appliance-server-rack-card` (homelab) : au-dessus de 30 W, les LED clignotent, les ventilateurs tournent, les baies de disques s'allument en bleu et les données circulent dans les câbles ; la vitesse suit la charge (`max_power`, 300 W par défaut) et l'onduleur affiche la puissance. `custom:appliance-desktop-pc-card` : au-dessus de 40 W, l'écran s'allume (code qui s'écrit, graphique, curseur) et les ventilateurs RGB tournent ; entre 0,5 W et le seuil : veille (voyant orange). `custom:appliance-laptop-card` : au-dessus de 15 W, l'écran affiche un tableau de bord animé et le clavier est rétroéclairé ; en dessous : veille. `custom:appliance-wine-cooler-card` : cave vitrée ; quand le compresseur tourne (au-dessus de 15 W), l'intérieur s'éclaire, l'air froid circule entre les bouteilles et la condensation coule ; la porte s'ouvre avec un capteur `door` ; alerte au-dessus de `max_temperature` (18 °C).

**Aquarium, Linky, batterie, borne de recharge, robots, chaudière à granulés** : sept cartes avec leurs propres options (`entity_…`, voir le tableau en anglais) et l'éditeur visuel. Chaque tuile se masque avec son option `show_…`. `custom:appliance-aquarium-card` : poissons qui nagent, bulles et queues plus rapides selon la puissance, eau qui change de couleur selon la température (alerte hors plage), éclairage jour/nuit. `custom:appliance-linky-card` : compteur vert anis avec écran LCD qui défile (puissance, index HP/HC, période en cours, coût — les boutons changent de page), jauge par rapport à la puissance souscrite (alerte au-delà de 95 %), voyant conso qui clignote plus vite quand ça consomme ; en triphasé, avec `entity_power_l1`…`l3` (`SINSTS1`…`3`), chaque phase est comparée à 1/3 de la puissance souscrite, avec une barre par phase ; `phase_gauge` choisit la jauge : `needles` (par défaut) une aiguille de couleur par phase, `cycle` L1 → L2 → L3 toutes les 3 s, `max` la phase la plus chargée ; l'alerte suit toujours la phase la plus chargée ; `entity_active_power` (capteur en W, par ex. le helper « Dérivée » sur la somme des index) affiche la consommation réelle sous la jauge et sur l'écran ; `indexes` (liste d'`entity` + `name`) remplace HP/HC par autant de pages que d'index (les 6 index Tempo, semaine/week-end…), en kWh même si le capteur est en Wh ; `entity_injection` (`EAIT`) et `entity_power_injection` (`SINSTI`) ajoutent l'index et la puissance injectés, avec un voyant « prod » allumé pendant l'injection. `custom:appliance-battery-card` : trois modules reliés par des câbles orange, sans fond ; le niveau monte dans les modules, l'énergie circule dans un sens en charge et dans l'autre en décharge, avec le temps restant avant plein ou vide ; `model: izypower_titan` dessine une **IZYPOWER Titan** (boîtier noir dont la bande verte suit la charge, une barre par module d'extension Link avec sa propre charge, tuile **Solaire** = somme des entrées PV1 à PV4), et retrouve seule les entités de l'intégration « izypower titan » (`TITAN - Pile Average`, `TITAN - Discharging Power`, `LINK - SOC`…) quand on les laisse vides. `custom:appliance-ev-charger-card` : wallbox murale et voiture de profil ; voyant selon le statut, énergie qui circule dans le câble, jauge de batterie sur la portière, durée et coût de la session. `custom:appliance-robot-vacuum-solo-card` et `custom:appliance-robot-mower-solo-card` : le robot seul, sans fond ; brosses, lidar et anneau de batterie pour l'aspirateur, roues, lame, herbe projetée et pluie pour la tondeuse, avec les boutons **Démarrer / Pause / Base**. `layout: compact` donne aux deux robots le même format que les cartes électroménager (vignette à gauche, nom et point d'état, tuiles, boutons dessous) ; `image` remplace le dessin par ta propre photo (`/local/mon-robot.png`). `custom:appliance-pellet-boiler-card` : chaudière à granulés sans fond, avec trémie, hublot de niveau et vis sans fin ; à l'allumage la résistance rougit, en chauffe la flamme danse, les granulés montent dans la vis et l'eau circule dans les tuyaux départ/retour qui rougissent avec la température ; alerte « Granulés bas » sous `pellet_alert` (15 %).

**Tesla** : `custom:appliance-tesla-card`, photo de la voiture (`car_color`), ouvrants, autonomie, kilométrage, jauge de batterie à aiguille avec la limite de charge, vitesse et puissance de charge, températures, dernière charge, puis la voiture vue de dessus avec la pression des pneus : portes, frunk et coffre s'y ouvrent en rouge. États : garée, en route, en charge, en veille, indisponible. Commandes : serrure, climatisation et consigne, coffre, frunk, vitres, trappe, charge et limite, Sentinelle, phares, klaxon, réveil ; déverrouiller ou ouvrir demande deux appuis (`confirm: false` pour un seul). Choisis seulement le véhicule (`device`) : les entités des intégrations Tesla Fleet, Teslemetry et Tessie sont trouvées toutes seules, quelle que soit leur langue. TeslaFi (intégration HACS) aussi, par la fin des entity_id : frunk, coffre et portes y sont en lecture seule. Options : voir la [fiche en anglais](cards/tesla.md).

**Véhicule** : `custom:appliance-vehicle-card`, voiture électrique, hybride rechargeable ou thermique, dessinée de profil et vue de dessus à la même échelle. Portes, vitres, capot, hayon, toit ouvrant, trappes, pneus, ampoules, liquides, entretien, serrure, charge, batterie, carburant et autonomie se voient sur le dessin ; la voiture ne change jamais de taille ni de place. Première marque : Volvo (intégration Volvo de Home Assistant) ; choisir l'appareil dans `device` suffit, puis `model`, `car_color` et `powertrain`. Aucun bouton par défaut : les choisir dans `controls` (le bouton Déverrouiller demande aussi `entity_lock`). Détails : [docs/cards/vehicle.md](cards/vehicle.md).

**Aquarium récifal** (`custom:appliance-reef-aquarium-card`) : bac d'eau de mer sous 1 à 3 rampes LED (`lights`), pierres vivantes, coraux, poissons et brasseurs dessinés en SVG. Faisceaux et reflets selon la luminosité des rampes, nuit au clair de lune, courant des brasseurs, flocons en mode nourrissage, résistance qui rougeoie. Paramètres : température, salinité (ppt ou densité), pH, ORP, KH, calcium, magnésium, nitrates, phosphates, réserve d'osmolation ; chacun passe en rouge hors de sa plage (`<param>_min` / `_max`). Équipements : remontée, brasseurs, écumeur, chauffage, osmolation. Boutons **Éclairage** et **Nourrissage**. Voir [reef-aquarium.md](cards/reef-aquarium.md).

**PAC eau/eau (géothermie, nappe)** : `custom:appliance-water-heat-pump-card`, sans ventilateur ni flux d'air, contrairement à l'unité extérieure de la carte *Pompe à chaleur*. Le compresseur vibre entre l'évaporateur (boucle de captage qui descend dans le sol, à gauche) et le condenseur (boucle de chauffage vers un radiateur, à droite). Le départ et le retour passent du bleu (20 °C) au rouge (55 °C), l'eau circule quand le débit est non nul. Le COP vient de `entity_cop`, ou est calculé avec un compteur de chaleur (`entity_heat_power`) et un compteur électrique (`entity_power`). Températures de captage facultatives. Options : voir le tableau en anglais.

**PAC air/eau 2 zones** : `custom:appliance-air-water-heat-pump-card`, unité extérieure (ventilateur, flux d'air), module intérieur puis deux circuits avec leur circulateur : zone 1 (radiateurs) et zone 2 (plancher chauffant). Le ventilateur tourne tant que le compresseur fonctionne (`entity_frequency` au-dessus de `frequency_threshold`, sinon `entity_power` au-dessus de `threshold`), plus vite avec `entity_demand`. Départ en rouge, retour en bleu ; l'eau d'une zone circule tant que son circulateur (`entity_pump_1`, `entity_pump_2`) tourne. Vanne 3 voies activée (`entity_valve`) : les zones s'estompent et le badge indique *Eau chaude*. Tuiles : puissance thermique, électrique, COP (capteur ou calculé), fréquence, demande, départ, retour, ΔT, ballon ECS, ballon tampon, extérieur, énergies, appoint, résistance d'immersion et chaudière. Les noms de zones se changent avec `labels` (`zone1`, `zone2`). Voir la [page de la carte](cards/air-water-heat-pump.md) (en anglais).

**Chauffage diesel** : `custom:appliance-diesel-heater-card`, poêle à gazole en volume (plateau fonte en perspective, conduit inox). La chambre de combustion montre la couronne bleue du brûleur à mèche et des flammes en trois couches ; le hublot de niveau de gazole passe au rouge sous `fuel_alert` (15 %). États : arrêt, veille, allumage (bougie rougeoyante, petites flammes), chauffe, purge (le souffleur tourne vite après l'extinction, braises qui s'éteignent) et défaut. Sans entité d'état, il se déduit de la puissance (60 W allumage, 15 W chauffe). Options : voir le tableau en anglais.

**Chaudière fioul** : `custom:appliance-oil-furnace-card`, caisson de chaudière avec hublot de flamme, brûleur à moteur et ventilateur sur le côté, conduit de fumée et cuve à fioul avec niveau (rouge sous `oil_alert`, 15 %). `entity_oil_level` en % ou en L / m³ (avec `tank_capacity` en litres). États : arrêt, veille, allumage (étincelle), chauffe (flammes selon `entity_modulation`), post-ventilation et défaut (bouton de réarmement rouge clignotant). Tuiles facultatives : puissance, énergie, cuve, fioul utilisé, coût, chaudière, pièce, fumées, pression (alerte sous `pressure_low`, 0,8 bar), heures et démarrages du brûleur. Sans entité d'état, il se déduit de la puissance. Options : voir le tableau en anglais.

**Insert bouilleur** : `custom:appliance-hydro-fireplace-card`, foyer à bois hydro (insert ou poêle bouilleur) qui chauffe les radiateurs et le ballon d'eau chaude : insert à grande vitre avec bûches et flammes, conduit de fumée, départ vers le circulateur, le ballon ECS et un radiateur, retour en bas. Les tuyaux et le ballon prennent la couleur de la température de l'eau, le circulateur tourne quand il est en marche. États : arrêt, en feu, braises (feu tombé, eau encore chaude) et surchauffe (au-dessus de `overheat_temp`, 90 °C). Entités facultatives : départ, retour, ballon ECS, circulateur (interrupteur ou W), puissance, énergie, heures de fonctionnement. Sans entité d'état, il se déduit de la température de départ (`active_temp` 40 °C, `cool_temp` 30 °C) et du circulateur. Options : voir le tableau en anglais.

**Poêle à bois** : `custom:appliance-wood-stove-card`, poêle à bois sur pied qui chauffe la pièce par l'air (sans circuit d'eau), pensé pour HWAM Smart Control mais générique : porte vitrée avec bûches et flammes, conduit et fumée. États : arrêt, allumage, combustion, braises, recharger (bûche qui clignote), surchauffe (halo rouge) ; la taille des flammes suit le niveau de combustion (boutons − / +), sinon la température du poêle. Porte ouverte : la porte s'entrouvre et une alerte s'affiche. Entités facultatives : phase (phases HWAM reconnues, `phase_map` pour les autres), température du poêle et de la pièce, niveau de combustion, recharge nécessaire, porte, surchauffe, réduit de nuit, bouton d'allumage (avec confirmation). Sans phase, l'état se déduit de la température (`burning_temp` 120 °C, `embers_temp` 50 °C). Options : voir le tableau en anglais.

**Cheminée à gaz** : `custom:appliance-gas-fireplace-card`, cheminée au propane ou au gaz naturel avec manteau et bûches céramiques, `model: ventless` (sans conduit, par défaut) ou `vented` (avec conduit et fumées). États : arrêt, allumage (étincelles, quand `entity_power` atteint `ignition_power` W, 5 par défaut), en marche, surchauffe (`overheat_temp`), indisponible, plus une alerte CO (`entity_co`, seuil `co_alert` 50 ppm). `entity` (marche / arrêt ; sinon déduite de `entity_temp` au-dessus de `burning_temp`), `entity_room_temp`. Bouton Allumer / Éteindre sur `entity_switch` ou `entity`, avec confirmation à l'allumage (`start_confirmation: false` pour la retirer). L'alerte CO ne remplace pas un détecteur certifié. `model: duluth_fdi32r` : photo animée d'une Duluth Forge FDI32R. `finish` : couleur du manteau des modèles dessinés, `white` (par défaut), `walnut` (noyer), `oak` (chêne), `gray` ou `black`.

```yaml
type: custom:appliance-gas-fireplace-card
model: ventless
entity: binary_sensor.cheminee
entity_switch: switch.cheminee
entity_power: sensor.prise_cheminee_puissance
entity_temp: sensor.cheminee_temperature
```

**Ballon d'eau chaude : détecteur de fuite** (`leak`) : un détecteur de fuite posé à côté du ballon (Aqara ou tout `binary_sensor` de classe `moisture`). Sa pastille est dessinée au sol à côté du ballon ; en cas de fuite, une flaque s'étend, des gouttes tombent, le voyant clignote en rouge et la carte affiche l'alerte rouge « Fuite d'eau ! », même avec `hide_when_inactive`. Tuile **Fuite** (Sec / Fuite !), masquable avec `show_leak: false`. Voir [water-heater.md](cards/water-heater.md#leak-sensor-leak).

**Chauffe-eau à cuve haute** (`model: tall_tank`) : cuve haute et étroite nord-américaine (40-80 gallons), arrivée d'eau froide et départ d'eau chaude sur le dessus, soupape de sécurité sur le côté, robinet de vidange et deux trappes d'éléments chauffants qui rougeoient en chauffe. Voir [water-heater.md](cards/water-heater.md#tall-tank-north-america).

**Chauffe-eau instantané** : `custom:appliance-tankless-water-heater-card`, chauffe-eau électrique sans ballon à plusieurs étages (11-27 kW) : boîtier avec 1 à 4 chambres de chauffe en cuivre (une par disjoncteur), eau froide à droite, eau chaude à gauche, afficheur rouge et rangée de disjoncteurs. Chaque chambre rougeoit et son voyant s'allume quand son étage chauffe (au-dessus de `stage_threshold`, 50 W) ; le badge indique les étages actifs (« Chauffe · 2/3 »). L'afficheur montre la température de sortie, sinon les kW. Entités : puissance et énergie de chaque étage (`stage_1_power`… `stage_4_energy`, par exemple d'un Emporia Vue ou d'un Shelly EM), ou une puissance totale ; températures de sortie / d'entrée, débit et `price_per_kwh` facultatifs. Options : voir le tableau en anglais.

**Jacuzzi** : `custom:appliance-jacuzzi-card`, spa vu en plongée avec l'épaisseur d'acrylique au rebord, l'eau en dégradé de profondeur, la banquette immergée, les buses chromées, les appuie-têtes, le bec de cascade et la trappe du spa pack. États : arrêt, veille, filtration, chauffe, jets, défaut. Bulles, jets et cascade accélèrent avec la puissance, la vapeur monte en chauffe, l'éclairage LED suit `entity_light` (couleur `rgb_color` si disponible). Alertes pH hors de `ph_min`–`ph_max` et eau au-dessus de `temp_max` (40 °C). Sans entité d'état, il se déduit de la puissance (30 W filtration, 700 W jets, 1800 W chauffe). Options : voir le tableau en anglais.

**Barrière, portail coulissant, portail battant, porte de garage** : `custom:appliance-barrier-card`, `custom:appliance-sliding-gate-card`, `custom:appliance-swing-gate-card`, `custom:appliance-garage-door-card`, sans fond. Barrière : armoire jaune, bras rayé rouge et blanc qui se lève à 90° puis redescend, LED du bras rouges fermé et vertes ouvert. Portail coulissant : le vantail à barreaux glisse sur son rail derrière le pilier, les roues tournent. Portail battant : un ou deux vantaux (`leaves`) dessinés en 3D qui pivotent **vers l'intérieur** de la propriété. Porte de garage : la porte sectionnelle remonte sous le linteau et dévoile le garage éclairé et la voiture. États : ouvert, fermé, ouverture, fermeture, entrouvert (`current_position` entre 1 et 99), indisponible. Le gyrophare orange clignote pendant le mouvement ou dès que le moteur dépasse `moving_threshold` (15 W). Le mouvement dure le temps de course réel (`travel_time`) ; avec une cover qui fournit `current_position`, le dessin suit la position. Boutons **Ouvrir / Stop / Fermer** pour une `cover`, ou un bouton **Commande** pour une entité d'impulsion (`entity_control` : `button`, `script`, `switch`…). `entity` accepte aussi un `binary_sensor` / `input_boolean` (on = ouvert, `invert: true` pour l'inverse). Tuiles : position, puissance du moteur, énergie, coût et dernier mouvement. Options : voir [access.md](cards/access.md).

```yaml
type: custom:appliance-garage-door-card
name: Garage
entity: cover.porte_garage
entity_power: sensor.prise_garage_puissance
entity_energy: sensor.prise_garage_energie
price_per_kwh: 0.2516
travel_time: 14
```

**Boîte aux lettres** (`custom:appliance-mailbox-card`) : boîte aux lettres vue de trois quarts. Courrier : une lettre tombe par la fente et le volet claque, une pastille affiche le nombre de lettres. Colis : un carton rebondit au pied de la boîte. Porte ouverte : la porte pivote et laisse voir le courrier. Générique : un capteur par type (`entity_mail`, `entity_parcel`), ou un seul capteur dont l'état est `on`, un nombre de lettres ou un texte (« lettre », « colis », « courrier et colis », « vide »… ; `mail_states` / `parcel_states` pour vos propres valeurs). Facultatifs : `entity_door` (porte avant) et `entity_door_back` (porte arrière, boîtes à double porte : badge + tuiles Avant / Arrière), `entity_count`, `entity_battery`, et `entity_reset` pour le bouton **Courrier relevé** (`button`, `input_boolean`, `counter`, `script`…). Couleur : `box_color` (anthracite, blanc, vert… ou `#hex`). Options : voir [mailbox.md](cards/mailbox.md).

```yaml
type: custom:appliance-mailbox-card
entity_mail: binary_sensor.boite_courrier
entity_parcel: binary_sensor.boite_colis
entity_reset: input_boolean.courrier
```

**Détecteur de fumée** (`custom:appliance-smoke-detector-card`) : détecteur fixé au plafond, en deux modèles (`model`) : `cylinder` (cylindre compact, bouton-LED carré, bande grillagée, par défaut) ou `round` (rond plat classique) ; `plug` : détecteur de gaz sur prise murale (type **Shelly Gas**), avec `entity_alarm_state` (`mild` → pré-alarme orange, `heavy` → alarme) et `entity_operation` (`warmup` → préchauffage en bleu, `fault` → défaut) ; ajoutée depuis le sélecteur de cartes, elle retrouve seule les entités Shelly Gas. Alarme : la fumée monte, la LED rouge clignote, des ondes sonores partent du détecteur, la carte s'entoure de rouge. CO (`entity_co`, `binary_sensor` ou capteur en ppm comparé à `co_threshold`, 50 ppm) : nappe de gaz et ondes orange. Test (`entity_test`) : le bouton s'enfonce, ondes bleues. Défaut (`entity_fault`) et pile faible (`entity_battery` en % sous `battery_low`, ou `binary_sensor` battery) : LED orange et pictogramme. Boutons **Tester** (`entity_test_button`) et **Couper l'alarme** (`entity_silence`, visible pendant une alarme). `entity_smoke` accepte un `binary_sensor` ou un texte (« smoke », « alarm », « fumée »…). Capteur indisponible : contour orange en tirets, badge orange et bandeau « Hors ligne depuis 5 jours » (`show_offline_time: false` masque la durée) ; le bouton **Tester** est grisé si son entité est indisponible. Options : voir [smoke-detector.md](cards/smoke-detector.md).

```yaml
type: custom:appliance-smoke-detector-card
name: Couloir
model: cylinder        # ou round
entity_smoke: binary_sensor.detecteur_couloir_fumee
entity_battery: sensor.detecteur_couloir_batterie
```

**Détecteur de fuite d'eau** (`custom:appliance-leak-detector-card`) : palet détecteur posé au sol sous un tuyau. Fuite : la flaque s'étend avec des ondulations, des gouttes tombent du raccord, la LED passe au rouge. `entity_leak` accepte une sonde ou une liste de sondes : l'alerte nomme celles qui sont mouillées et une tuile compte les sondes en fuite. Facultatifs : `entity_valve` (bouton **Fermer / Ouvrir la vanne**, gouttes arrêtées vanne fermée), `entity_siren` (bouton **Couper la sirène**), `entity_battery` (une ou plusieurs, la plus basse est affichée), `entity_temperature` (alerte gel sous `freeze_temp`, 3 °C, givre sur le tuyau), `entity_humidity`. Option `model` : `puck` (palet, défaut), `ikea` (IKEA BADRING E2202) ou `sonoff` (Sonoff SNZB-05P), dessinés d'après la photo de l'appareil, posé dans la flaque avec un avertissement rouge en cas de fuite. Sonde indisponible : contour orange en tirets, badge orange et bandeau qui nomme la sonde hors ligne et la durée (`show_offline_time: false` la masque). Options : voir [leak-detector.md](cards/leak-detector.md).

```yaml
type: custom:appliance-leak-detector-card
name: Sous l'évier
entity_leak: binary_sensor.fuite_evier
entity_valve: valve.arrivee_eau
```

**Sirène et carillon** (`custom:appliance-siren-card`) : une sirène, un carillon de porte ou les deux. Sirène active : flash et ondes rouges, bouton **Arrêter** présent seulement pendant qu'elle sonne. Le bouton qui la déclenche n'apparaît qu'avec `show_start: true` et demande une confirmation. Carillon : cloche orange pendant `ring_seconds` (10) après l'heure donnée par `entity_ring`, note bleue quand un des `buttons` joue un son, volume (`entity_volume`) sur cinq voyants. Facultatifs : `entity_battery`, `indicators` (les autres entités de l'appareil, chacune avec son repère dans le dessin). Modèles : `siren`, `chime`, `unifi_siren`, `unifi_chime`.

```yaml
type: custom:appliance-siren-card
name: Sirène du jardin
entity: siren.jardin
entity_battery: sensor.sirene_jardin_batterie
```

**Clavier, télécommande, centrale et relais d'alarme** (`custom:appliance-alarm-device-card`) : le bouton pressé s'allume sur l'appareil, chaque entrée active à sa propre borne, et le voyant suit la connexion. **Affichage seul** : la carte n'arme, ne désarme et ne commande rien. Modèles : `unifi_keyfob`, `unifi_keyfob_numbers`, `unifi_alarm_keypad`, `unifi_alarm_hub`, `unifi_relay`. Options : `entity_event` (un ou plusieurs événements, affichés pendant `event_seconds`, 30), `entity_status`, `entity_alarm` (panneau d'alarme associé), `inputs` et `outputs` (dans l'ordre des bornes), `entity_battery`, `indicators`, `compact`. Détails : [alarm-device.md](cards/alarm-device.md).

```yaml
type: custom:appliance-alarm-device-card
model: unifi_keyfob
entity_event: event.cles_bouton
entity_status: sensor.cles_etat
entity_battery: sensor.cles_batterie
```

**Porte avec son lecteur d'accès** (`custom:appliance-door-access-card`) : une porte et, à côté, son lecteur UniFi Access, avec sa centrale si vous le souhaitez. La porte s'ouvre et se ferme, la lumière du lecteur dit si l'accès est accordé ou refusé, la sonnette, le confinement et l'évacuation se voient de loin. **Affichage seul** : aucun bouton, la carte n'ouvre et ne déverrouille jamais, même par le YAML (`tap_action`, `hold_action`, `extra_controls` ignorés). L'intégration UniFi Access de Home Assistant ne donne pas l'état de la serrure : sans `entity_lock`, elle est dessinée comme inconnue. Modèles : `generic`, `unifi_g3_reader`, `unifi_g3_reader_pro`, `unifi_g3_reader_flex`, `unifi_g3_reader_fingerprint`, `unifi_retrofit_reader`, `unifi_retrofit_reader_fingerprint`, `unifi_g2_reader`, `unifi_g2_reader_pro` (en blanc avec `_white`), `unifi_reader_lite`, `unifi_access_ultra`. `hub` dessine la centrale à côté du lecteur, `show_hub: false` la cache : `unifi_door_hub`, `unifi_door_hub_mini`, `unifi_gate_hub`, `unifi_enterprise_access_hub` avec les lecteurs G3, G2 et Lite, `unifi_retrofit_hub` avec les lecteurs Retrofit ou un lecteur Wiegand (`generic`). Access Ultra est lecteur et centrale à la fois. `model: none` : porte sans lecteur UniFi Access, centrale seule. Options : `entity_door`, `entity_lock`, `entity_access` et `entity_doorbell` (événements, affichés pendant `event_seconds`, 15), `entity_rule`, `entity_rule_until`, `entity_lockdown`, `entity_evacuation`, `entity_last_access`, `indicators` (réglages du lecteur), `show_person` (nom de la personne, désactivé par défaut), `compact`. Détails : [door-access.md](cards/door-access.md).

```yaml
type: custom:appliance-door-access-card
name: Entrée de service
model: unifi_g3_reader
entity_door: binary_sensor.entree_service
entity_access: event.entree_service_acces
entity_doorbell: event.entree_service_sonnette
```

**Pluviomètre** (`custom:appliance-rain-gauge-card`) : pluviomètre à auget (coupelle en verre, collecteur noir, socle blanc). Il pleut : un nuage apparaît, les gouttes tombent dans la coupelle (5, 9 ou 14 selon l'intensité), des rides se forment, l'auget « bat » à chaque basculement, le niveau d'eau suit le cumul du jour et un éclair éclaire les pluies violentes (≥ 50 mm/h). Intensité : faible, pluie, forte (≥ `heavy_rate`, 7,6 mm/h), violente. Tuiles désactivables : intensité, dernière heure, jour, semaine, mois, année, dernière pluie, batterie, signal. Les pouces (in) sont convertis. Détail : [docs/cards/rain-gauge.md](cards/rain-gauge.md).

```yaml
type: custom:appliance-rain-gauge-card
name: Pluviomètre
entity: sensor.pluviometre_pluie        # intensité (mm/h) ou binary_sensor « il pleut »
entity_hour: sensor.pluviometre_pluie_1h
entity_day: sensor.pluviometre_pluie_24h
entity_battery: sensor.pluviometre_batterie
```

**Anémomètre** (`custom:appliance-anemometer-card`) : capteur de vent animé, trois dessins au choix (`style`) : **rose des vents** (`compass`, 8 ou 16 directions avec `rose_points`, aiguille et filets d'air qui traversent le cadran), **anémomètre à coupelles et girouette** (`cups`, les coupelles tournent à la vitesse du vent, la girouette pointe vers le vent) ou **station ultrasonique** type Ecowitt WS90 (`ultrasonic`, l'air passe entre les deux plateaux). L'indicateur rejoint la nouvelle direction en douceur, par le plus court chemin ; second repère facultatif pour la **direction moyenne** (`entity_wind_direction_avg`). À côté : vitesse, **échelle de Beaufort** colorée (force et description), historique vitesse / rafales sur `hours_to_show` heures (24). Tuiles : rafales, **rafale max du jour** (capteur `entity_gust_max`, sinon calculée depuis minuit), direction, direction moyenne, batterie, tension, signal. Indépendante de l'intégration : capteurs de classe `wind_direction` / `wind_speed`, ou une entité `weather` (`entity_weather`) ; les autres capteurs du même appareil sont trouvés tout seuls. `speed_unit` convertit la vitesse (km/h, m/s, mph, kn, ft/s) ; `needle_color`, `avg_color`. Détail : [docs/cards/anemometer.md](cards/anemometer.md).

```yaml
type: custom:appliance-anemometer-card
style: cups
entity_wind_direction: sensor.ws90_wind_direction
entity_wind_speed: sensor.ws90_wind_speed
entity_wind_gust: sensor.ws90_wind_gust
```

**Chauffage soufflant** (`custom:appliance-fan-heater-card`) : petit radiateur soufflant blanc à grille ronde en biais. Marche : le voyant rouge s'allume, l'hélice tourne derrière la grille, la résistance rougeoie et de l'air chaud sort sur le côté (air bleu en simple ventilation). Trois états : ventilation, chauffe faible (~1000 W) et chauffe forte (~2000 W) ; sans entité d'état, la puissance suffit. Facultatifs : énergie, coût, température de la pièce, consigne, allure, minuterie, alarme renversement / surchauffe, bouton marche / arrêt. Détail : [docs/cards/fan-heater.md](cards/fan-heater.md).

```yaml
type: custom:appliance-fan-heater-card
name: Soufflant bureau
entity_status: switch.soufflant_bureau
entity_power: sensor.soufflant_bureau_puissance
entity_temp: sensor.bureau_temperature
```

**Couverture chauffante** (`custom:appliance-heated-blanket-card`) : couverture électrique vue de dessus, tissu matelassé (`fabric_color`), fils chauffants en serpentin qui rougeoient selon le niveau, halo et ondulations de chaleur ; télécommande avec voyant (rouge = chauffe, vert = température atteinte, clignotant = défaut) et LED de niveau (`max_level`, 5 par défaut). Quatre états : arrêt, chauffe, prête, défaut. Tout est facultatif : une prise connectée avec `entity_power` suffit (l'état se déduit de la puissance). Facultatifs : `entity_status` / `entity_switch` (bouton marche / arrêt), `entity_heat_level` (`number`, `input_number` ou `select` : boutons − / + et curseur avec `show_slider`), `entity_temp`, `entity_target_temp` (`climate`, `number`… : − / +), `entity_timer` (temps de chauffe restant), `entity_auto_off` (compte à rebours d'arrêt auto, `timer` accepté), `entity_energy`, `entity_cost` / `price_per_kwh`, `entity_alarm`. Avec un interrupteur ou un état, la couverture passe en « prête » quand la puissance tombe sous `ready_threshold` (3 W) ou que la température atteint la consigne. Double couverture : `entity_switch2`, `entity_heat_level2`, `entity_temp2`, `entity_target_temp2` (ou `dual: true`) dessinent une deuxième zone à droite. Détail : [docs/cards/heated-blanket.md](cards/heated-blanket.md).

```yaml
type: custom:appliance-heated-blanket-card
name: Couverture lit
entity_switch: switch.couverture_prise
entity_power: sensor.couverture_puissance
entity_heat_level: number.couverture_niveau
entity_auto_off: sensor.couverture_arret_auto
```

**Batterie Deye SE-G5.1 Pro-B** (`custom:appliance-deye-pro-b-battery-card`) : modules rack dessinés et empilables (`count` de 1 à 8, deux colonnes au-delà de 4 ; `module_columns: 1` pour une seule pile), reliés par leurs câbles. Sur chaque module : la charge en % sur un écran (ajouté au dessin) et 5 LED, un voyant de santé vert / orange / rouge (`entity_health` : SOH en %, `binary_sensor` ou texte ; seuils `health_warn` 80 et `health_bad` 60) et l'interrupteur marche / arrêt (`entity_switch`, affichage seulement). `entity_module_soc`, `entity_health` et `entity_switch` acceptent un capteur par module, de haut en bas.

```yaml
type: custom:appliance-deye-pro-b-battery-card
count: 2
entity_soc: sensor.battery_soc
entity_power: sensor.battery_power
entity_health: sensor.battery_soh
entity_switch: binary_sensor.battery_on
```

**Batterie solaire Anker Solix** (`custom:appliance-solarbank-card`) : par défaut (`style: photo`), photos détourées de la Solarbank, de ses batteries d'extension empilées et du Power Dock, avec un halo selon l'état et un reflet au sol ; le bandeau lumineux de la Solarbank sert de jauge de charge, les six voyants du Power Dock défilent quand le courant part vers la maison et des lignes de courant animées relient le nœud solaire, la batterie, le Power Dock et le nœud de sortie. `model: solarbank4` : Solarbank 4 Pro + BP5000, dont l'écran affiche en direct l'entrée solaire, la charge et la sortie (par défaut `solarbank3` : Solarbank 3 Pro + BP2700 ; `solarbank2` : Solarbank 2 Pro + BP1600). **Plusieurs Solarbank sur un même Power Dock** (`units:`, 1 à 4 unités, en YAML) : chaque unité a son modèle (`solarbank2`, `solarbank3`, `solarbank4`), ses batteries d'extension, sa jauge, son entrée solaire et son câble animé vers le Power Dock (bleu quand elle alimente, vert quand elle se recharge) ; une ligne par unité sous le dessin (`show_units`) et les tuiles affichent le total (somme des puissances, charge moyenne pondérée par la capacité), sauf si les entités du Power Dock sont renseignées. `style: illustration` : version dessinée, Solarbank 3 / 4 sur sa station **Power Dock**, avec jusqu'à 5 **batteries d'extension** empilées (`entity_expansion` ou `expansion`). Panneaux solaires à gauche, maison à droite ; chaque module se remplit du bas vers le haut selon la charge (vert, orange puis rouge sous `low_threshold`), le voyant de la station suit l'état (charge, alimente la maison, solaire direct, veille, défaut, hors ligne) et les flux s'animent sur les câbles : jaune des panneaux vers la batterie, bleu de la station vers la maison, plus vite quand la puissance monte (`max_power`). Toutes les entités sont facultatives (intégration Anker Solix) : `entity_soc`, `entity_solar`, `entity_output`, `entity_battery_power` (sinon solaire − sortie ; `invert_power` pour inverser le signe), `entity_home`, `entity_third_party`, `entity_daily_yield`, `entity_total_yield`, `entity_forecast`, `entity_capacity` ou `capacity_wh` (temps avant pleine / vide), `entity_mode`, `entity_savings`, `entity_co2`, `entity_error` (un code autre que 0 passe la carte en défaut) et `entity_cloud` (hors ligne = avertissement). Fiche : [docs/cards/solarbank.md](cards/solarbank.md).

```yaml
type: custom:appliance-solarbank-card
name: Solarbank 3 Pro
entity_soc: sensor.solarbank_3_e2700_pro_state_of_charge
entity_solar: sensor.solarbank_3_e2700_pro_solar_power
entity_output: sensor.solarbank_3_e2700_pro_ac_socket_power
entity_battery_power: sensor.solarbank_3_e2700_pro_battery_power
entity_expansion: sensor.solarbank_3_e2700_pro_expansion_packs
```

**Masseur de pieds** (`custom:appliance-foot-massager-card`) : masseur shiatsu vu de dessus, deux logements avec leurs rouleaux de pétrissage (ils montent et descendent, plus vite à un niveau plus élevé), le cadre pointillé et les coussins latéraux de la compression d'air (ils pulsent) et un rougeoiement orange quand la chaleur est active ; le bandeau de l'illustration reprend celui de l'appareil (voyants de durée 15 / 30 min, voyants L / M / H du pétrissage et de la compression, anneaux chaleur et marche). Dessous : le temps restant en grand avec sa barre de progression, et un bouton par fonction comme sur la télécommande : marche, durée, chaleur, pétrissage, compression d'air. Pensée pour les appareils à **télécommande infrarouge sans retour d'état** (Harmony, HarmonyNG, Broadlink…) : chaque fonction prend une entité (`entity_switch`, `entity_timer`, `entity_heat`, `entity_kneading`, `entity_air` : `button`, `script`, `scene`, `switch`, `select`, `number`) ou une action (`action_switch`, `action_timer`, `action_heat`, `action_kneading`, `action_air` : `remote.send_command`…). La carte retient l'état commandé (conservé dans le navigateur, `assumed_state: false` pour l'éviter) et lance un compte à rebours de la durée choisie (`durations`, `[15, 30]` ; `default_duration`, 15 min) ; l'appareil est considéré à l'arrêt à la fin. Dès qu'une vraie entité existe (`entity_status`, interrupteur, `select` / `number` de niveau, `entity_remaining`, minuteur), elle prend le dessus. Aucun capteur de puissance n'est nécessaire : `entity_power` (au-dessus de `off_threshold`, 5 W) et `entity_energy` sont facultatifs. Les tuiles chaleur, pétrissage, compression et durée n'apparaissent que sans les boutons (`show_buttons: false` ou `compact: true`). Fiche : [docs/cards/foot-massager.md](cards/foot-massager.md).

```yaml
type: custom:appliance-foot-massager-card
name: Masseur de pieds
entity_switch: button.masseur_marche
entity_timer: button.masseur_duree
entity_heat: button.masseur_chaleur
entity_kneading: button.masseur_petrissage
entity_air: button.masseur_compression
```

**Interrupteur simple** (`custom:appliance-simple-switch-card`) : interrupteur mural à bascule pour tout appareil qu'on allume / éteint sans plus de détail (ballon d'eau chaude sur relais Zigbee, pompe, VMC…). Appui sur la bascule ou sur le bouton = marche / arrêt ; tuiles facultatives : temps depuis le dernier changement, programmation (`entity_schedule`), prochain changement (`entity_next`), puissance (`entity_power`). Seule `entity` est nécessaire.

```yaml
type: custom:appliance-simple-switch-card
name: Eau chaude
entity: switch.relais_eau_chaude
entity_power: sensor.relais_eau_chaude_puissance
entity_schedule: schedule.eau_chaude
```

**Compteur de chaleur** (`custom:appliance-heat-meter-card`) : chauffage urbain / collectif, compteur à ultrasons (Landis+Gyr UH50 / T350, Kamstrup Multical, Sharky…) avec écran LCD, tuyau de départ rouge (fin) et de retour bleu (plus gros) avec particules animées, radiateur à eau, ondes de chaleur et badge puissance / ΔT. Tous les capteurs sont facultatifs : `entity_energy` (Wh, kWh, MWh, GJ), `entity_supply_temp` (départ Tv), `entity_return_temp` (retour Tr), `entity_power` (W, kW, MW ; **sans lui, la puissance est calculée** : débit × ΔT × 1,163), `entity_flow` (L/h, L/min, m³/h), `entity_water_volume`, `entity_room_temp`, `power_threshold` (kW, seuil « Chauffe en cours »). Voir [heat-meter.md](cards/heat-meter.md).

```yaml
type: custom:appliance-heat-meter-card
entity_energy: sensor.compteur_chaleur_energie
entity_supply_temp: sensor.compteur_chaleur_depart
entity_return_temp: sensor.compteur_chaleur_retour
entity_power: sensor.compteur_chaleur_puissance
```

**Spa gonflable** (`custom:appliance-inflatable-spa-card`) : spa rond type Lay-Z-Spa (paroi grise effet bois, bloc pompe avec écran de température). Chaque fonction agit seule : chauffage (eau chaude, vapeur), filtration (rides), bulles, jets, lumière LED (couleur `rgb_color`), couvercle fermé. Un bouton par entité renseignée, tuiles désactivables : eau, consigne, puissance, énergie, coût, pH, chlore, minuterie, couvercle. Alertes pH, eau trop chaude et code défaut (`Err`). Détail : [docs/cards/inflatable-spa.md](cards/inflatable-spa.md).

```yaml
type: custom:appliance-inflatable-spa-card
name: Spa jardin
entity_status: climate.spa
entity_heater: switch.spa_chauffage
entity_filter: switch.spa_filtre
entity_bubbles: switch.spa_bulles
entity_temp: sensor.spa_temperature_eau
```

**Moniteur de plante** (`custom:appliance-plant-monitor-card`) : capteur de plante BLE (Xiaomi Mi Flora, Parrot Flower Power…). Quatre illustrations au choix avec `style` : `plant` (plante panachée en SVG, par défaut), `sensor` (capteur planté dans la terre, SVG), `plant_photo` et `sensor_photo` (photos détourées). La terre s'assombrit avec l'humidité, les feuilles s'affaissent et une goutte appelle l'arrosage sous `min_moisture` (20 % par défaut) ; `min_temperature`, `min_brightness`, `min_conductivity` et `min_battery` (15 %) déclenchent une alerte. Tuiles : humidité, température, fertilité, luminosité, batterie, signal (`show_*` pour les masquer).

La température doit être strictement inférieure à `min_temperature`. Le seuil utilise l’unité du capteur par défaut. Pour imposer une unité, choisissez `min_temperature_unit: °C` ou `°F`. Si la mesure manque et qu’aucune autre alerte n’est active, la carte indique que la donnée est indisponible.

Avec `plant_image: /local/plantes/ficus.gif`, une vignette apparaît près du titre sans remplacer l’illustration. Les fichiers JPEG, PNG, WebP et GIF du dossier `www` sont accessibles sans authentification via `/local/`. En mode mouvement réduit ou avec `animations: false`, la vignette reste fixe.

```yaml
type: custom:appliance-plant-monitor-card
name: Schefflera
style: plant
entity_moisture: sensor.ble_moisture
entity_temperature: sensor.ble_temperature
entity_conductivity: sensor.ble_conductivity
entity_brightness: sensor.ble_illuminance
entity_battery: sensor.ble_battery
entity_rssi: sensor.ble_rssi
min_moisture: 20
```

**Humidificateur** (`custom:appliance-humidifier-card`) : humidificateur à évaporation (Xiaomi Smartmi Evaporative Humidifier 2…). `style: svg` (dessin générique, par défaut) ou `style: smartmi` (photo détourée). L'écran LCD est redessiné avec les vraies valeurs (humidité, vitesse A / 1 / 2 / 3, barre du réservoir, `DRY` / `CLEAN`), la brume monte de l'ouverture du dessus pendant l'humidification. États : arrêt, humidification, cible atteinte, mode Dry, nettoyage (mode Clean), et alerte « eau basse » (`water_level` sous `water_low`, 20 % par défaut, ou capteur `low_water`). Boutons : marche / arrêt, humidité cible − / + (`target_humidity`, pas de `target_step` = 5 %), un bouton par mode (`mode` : Auto, Dry, Clean…) et un par vitesse (`fan_speed`).

```yaml
type: custom:appliance-humidifier-card
name: Humidificateur
style: smartmi
entity: humidifier.smartmi_humidifier
humidity: sensor.smartmi_humidity
target_humidity: number.smartmi_target_humidity
temperature: sensor.smartmi_temperature
fan_speed: select.smartmi_fan_level
mode: select.smartmi_mode
water_level: sensor.smartmi_water_level
```

**Sauna** : `custom:appliance-sauna-card`, cabine en lames de bois vue de face avec porte vitrée teintée (banquettes, poêle et pierres visibles), thermomètre mural, panneau de commande et conduit de ventilation. États : arrêt, chauffe, prêt (à `ready_margin` = 3 °C de la consigne), refroidissement (éteint mais au-dessus de 40 °C) et défaut. La lueur du poêle et les braises suivent la température, les ondes de chaleur montent au-dessus des pierres, la vapeur sort du conduit, le thermomètre se remplit ; alerte au-dessus de `temp_max` (110 °C). Avec une entité `climate`, la température et la consigne viennent de ses attributs et les boutons **− / Allumer-Éteindre / +** pilotent le thermostat. Tuiles : température, consigne, humidité, puissance du poêle, énergie, coût. Options : voir [sauna.md](cards/sauna.md).

```yaml
type: custom:appliance-sauna-card
entity: climate.sauna
entity_humidity: sensor.sauna_humidite
entity_power: sensor.poele_sauna_puissance
entity_energy: sensor.poele_sauna_energie
price_per_kwh: 0.2516
```

**Pompe à eau** : `custom:appliance-water-pump-card`, style sobre pour une pompe d'arrosage, de puits, de récupération d'eau de pluie ou de piscine. Cuve source (son niveau suit `entity_level` en %), volute avec roue à aubes qui tourne, moteur à ailettes, tuyau de refoulement qui se déverse dans un bassin. L'eau circule dans les tuyaux, des vagues bougent dans la cuve et le bassin, des ronds se forment sous le jet. La vitesse de l'animation suit le débit (`entity_flow` / `max_flow`), sinon la puissance (`entity_power` / `max_power`). Le capteur de débit peut être en L/min, m³/h, L/h, L/s ou gal/min : il est converti en L/min pour l'animation et les seuils (`max_flow`, `no_flow_threshold` en L/min ; 12 m³/h = 200 L/min), la tuile garde l'unité du capteur.

**Pompe industrielle** : `custom:appliance-industrial-pump-card`, groupe motopompe robuste sur châssis acier : pompe à engrenage interne à brides boulonnées, carter d'accouplement rayé, moteur à ailettes avec plaque affichant la puissance, voyants **RUN / ALERTE / DÉFAUT** et manomètre dont l'aiguille suit `entity_pressure`. En marche, le tuyau de refoulement gonfle à chaque pulsation, des ondes de pression partent de la bride, l'aiguille tremble et le groupe vibre.

Pour les deux pompes : états arrêt, en marche, alerte (en marche avec une alerte), défaut (`entity_fault` à `on`) et indisponible. Alertes : pas de débit en marche (marche à sec), surpression (`pressure_max`), moteur trop chaud (`temp_max`), niveau bas (`level_min`). Bouton Démarrer/Arrêter avec une entité `switch`, `input_boolean` ou `fan`. Couleur du fluide réglable (`fluid_color`). Options : voir [pumps.md](cards/pumps.md).

```yaml
type: custom:appliance-water-pump-card
name: Pompe d'arrosage
entity: switch.pompe_arrosage
entity_power: sensor.pompe_arrosage_puissance
entity_flow: sensor.pompe_arrosage_debit
entity_pressure: sensor.pompe_arrosage_pression
entity_level: sensor.cuve_eau_pluie_niveau
entity_energy: sensor.pompe_arrosage_energie
price_per_kwh: 0.2516
```

**Robot de piscine** : `custom:appliance-pool-robot-card`, bassin vu en coupe (margelle, carrelage, eau avec vagues et reflets au fond) et robot à chenilles avec son câble flottant. En nettoyage, le robot fait des allers-retours sur le fond et fait demi-tour à chaque paroi, chenilles et brosse avant tournent, les débris sont aspirés, des bulles remontent. La surface de l'eau suit `entity_water_level` avec un repère rouge **min** sur la paroi, et la fenêtre du filtre sur la coque se remplit selon `entity_filter` (rouge au-delà de `filter_alert`, 80 %). États : nettoyage, pause, remontée, au repos, erreur, indisponible. Avec une entité `vacuum`, boutons **Démarrer / Pause / Remonter** ; avec un `switch`, un bouton Marche/Arrêt. Les deux se combinent : `entity` = le vacuum, `entity_switch` = la prise qui alimente le robot (bouton Marche/Arrêt en plus ; prise coupée = robot au repos, même si le vacuum est indisponible). Tuiles : état, filtre, niveau d'eau, température de l'eau, temps restant, batterie, mode, puissance, énergie. Options : voir [pool-robot.md](cards/pool-robot.md).

```yaml
type: custom:appliance-pool-robot-card
entity: vacuum.robot_piscine
entity_switch: switch.prise_robot_piscine
entity_power: sensor.prise_robot_piscine_puissance
entity_filter: sensor.robot_piscine_filtre
entity_water_level: sensor.piscine_niveau_eau
entity_water_temp: sensor.piscine_temperature
entity_time: sensor.robot_piscine_temps_restant
entity_mode: select.robot_piscine_mode
```

**Pompe de relevage** : `custom:appliance-sump-pump-card`, fosse enterrée vue en coupe. L'eau arrive goutte à goutte par le drain, le niveau suit `entity_level` (%) avec un repère rouge **max** à `level_max` (80 %), le flotteur flotte à la surface, la pompe immergée vibre et refoule l'eau vers l'égout. Au-dessus de `level_max` ou quand le flotteur d'alarme `entity_float` est à `on`, la carte affiche **Niveau d'eau trop haut** et un gyrophare clignote au sol ; si la pompe est arrêtée à ce moment-là, l'état passe à **Niveau haut**. Sans capteur de niveau, la fosse se vide pendant que la pompe tourne. `entity_starts` affiche le nombre de démarrages (compteur `history_stats` par exemple). Options : voir [pumps.md](cards/pumps.md).

```yaml
type: custom:appliance-sump-pump-card
entity: switch.pompe_relevage
entity_power: sensor.pompe_relevage_puissance
entity_level: sensor.fosse_niveau
entity_float: binary_sensor.fosse_niveau_haut
entity_starts: sensor.pompe_relevage_demarrages_jour
```

**Citerne d'eau de pluie + hydrophore** : `custom:appliance-rainwater-tank-card`, citerne enterrée vue en coupe, alimentée par la descente de gouttière, avec le groupe surpresseur hors sol (pompe, réservoir à vessie, manomètre, pressostat) et un robinet. La crépine plonge au fond de la citerne. Le niveau suit `entity_level` (%), écrit sur l'eau, avec un repère rouge **min** à `level_min`. La gouttière coule quand il pleut (`entity_tank_rain` : capteur binaire `on`, capteur d'intensité de pluie supérieur à 0 ou entité `weather` en pluie), ou, sans cette entité, pendant deux minutes après une hausse du niveau. Le robinet coule et l'aiguille du manomètre suit `entity_pressure` quand la pompe tourne. Tuiles : débit, pression, puissance, niveau, **volume restant** (`entity_tank_volume`, ou niveau × `tank_capacity` en litres), fonctionnement, démarrages, énergie, coût et **appoint d'eau de ville** (`entity_mains`, on = actif). Alertes : **niveau bas** (sous `level_min`, ou `entity_low_float` à on) et **pompe en marche à sec** (pompe allumée avec le flotteur bas ou un niveau à 2 % ou moins).

```yaml
type: custom:appliance-rainwater-tank-card
name: Citerne jardin
entity: switch.hydrophore
entity_power: sensor.hydrophore_puissance
entity_energy: sensor.hydrophore_energie
entity_level: sensor.citerne_niveau
tank_capacity: 5000
entity_pressure: sensor.hydrophore_pression
entity_flow: sensor.hydrophore_debit
entity_tank_rain: binary_sensor.il_pleut
entity_mains: switch.vanne_appoint_eau_de_ville
entity_low_float: binary_sensor.citerne_flotteur_bas
entity_starts: sensor.hydrophore_demarrages_jour
level_min: 15
```

**Récupérateur d'eau de pluie hors sol** : `model: barrel` sur la même carte, cuve beige à robinet en laiton, eau visible à travers la paroi. Un capteur de niveau suffit, sans pompe. Un capteur à ultrasons qui donne une distance se règle avec `entity_distance`, `distance_empty` (distance cuve vide) et `distance_full` (distance cuve pleine, 0 par défaut), dans l'unité du capteur : la carte en déduit le niveau, puis les litres avec `tank_capacity`. Le calcul suppose une section constante : sur une cuve galbée, les litres sont approximatifs.

```yaml
type: custom:appliance-rainwater-tank-card
model: barrel
entity_distance: sensor.cuve_distance   # cm
distance_empty: 150
distance_full: 10
tank_capacity: 500
```

**Onduleur** : `custom:appliance-ups-card`, prise murale → onduleur tour → box internet et NAS protégés. Sur secteur, le courant circule de la prise vers les appareils ; sur batterie, la prise s'éteint (éclair barré), l'écran passe à l'orange, l'onduleur bipe et le courant part de la batterie. La batterie visible sur le flanc suit `entity_charge`, la barre de 5 LED suit `entity_load`. L'état vient de l'intégration **NUT** : codes bruts de `sensor.<onduleur>_status_data` (`OL`, `OB`, `LB`, `CHRG`, `RB`, `OVER`, `OFF`…) ou texte de `sensor.<onduleur>_status`, sinon un `binary_sensor` (on = secteur présent) ou la tension d'entrée. Alertes : batterie faible, surcharge, batterie à remplacer. Tuiles : batterie, autonomie, charge, puissance, tensions d'entrée et de sortie, énergie. Options : voir [ups.md](cards/ups.md).

```yaml
type: custom:appliance-ups-card
entity: sensor.onduleur_status_data
entity_charge: sensor.onduleur_battery_charge
entity_runtime: sensor.onduleur_battery_runtime
entity_load: sensor.onduleur_load
entity_input_voltage: sensor.onduleur_input_voltage
```

**Mini PC** : `custom:appliance-mini-pc-card`, photo détourée du BMAX B9 Max, pour un serveur maison suivi par **Glances** ou **System Monitor**. Le bouton respire en bleu, un reflet balaie le boîtier, l'air chaud sort des ouïes (plus vite quand le CPU travaille), la chaleur monte au-dessus du capot (rouge en surchauffe), les paquets réseau montent et descendent le câble selon le débit, et trois jauges néon montrent CPU, RAM et disque. États : éteint, au repos, en marche, très sollicité, surchauffe, indisponible. Alertes : surchauffe, disque presque plein, mémoire saturée. Options : voir [mini-pc.md](cards/mini-pc.md). `model: rack_4u` : serveur rack 4U à 24 baies. `model: pi4`, `pi5`, `pi3`, `pi3_plus` ou `pi_zero_2w` : carte Raspberry Pi vue de dessus, avec ses propres voyants. `entity_disk` accepte aussi une liste de volumes (une barre par volume, l'alerte suit le plus rempli), chacun avec `used`, `available` et `total` facultatifs pour afficher l'espace utilisé et libre sous la barre (deux suffisent) et `entity_temps` une liste de sondes (`entity`, `name`, `max` facultatif).

```yaml
type: custom:appliance-mini-pc-card
entity: binary_sensor.minipc_ping
entity_cpu: sensor.system_monitor_processor_use
entity_cpu_temp: sensor.system_monitor_processor_temperature
entity_ram: sensor.system_monitor_memory_usage
entity_disk: sensor.system_monitor_disk_usage
entity_uptime: sensor.system_monitor_last_boot
```

**NAS** : `custom:appliance-nas-card`, photo détourée du Synology DS423+ (4 baies), pour l'intégration **Synology DSM**. Les LED des disques clignotent selon l'activité, un faisceau balaie les baies, les paquets volent vers l'anneau du volume ou en repartent, un disque en défaut clignote en orange et sa baie pulse en rouge, la LED STATUS passe à l'orange en alerte. Anneau du volume, barres de débit et de température sur le côté, ligne « Mise à jour DSM disponible ». Clic sur une baie : fiche du disque. Pour 12 disques : `model: synology_ds2419` (photo du Synology DS2419+II, 2 colonnes × 6 rangées) ou `generic_12` (dessin, 6 × 2), avec `entity_drive_1` à `entity_drive_12`. Options : voir [nas.md](cards/nas.md).

```yaml
type: custom:appliance-nas-card
entity_volume: sensor.ds423_volume_1_status
entity_volume_used: sensor.ds423_volume_1_volume_used
entity_cpu: sensor.ds423_cpu_utilization_total
entity_ram: sensor.ds423_memory_usage_real
entity_temp: sensor.ds423_temperature
entity_drive_1: sensor.ds423_drive_1_status
entity_drive_1_temp: sensor.ds423_drive_1_temperature
entity_update: update.ds423_dsm_update
```

**Box TV** : `custom:appliance-tv-box-card`, photo détourée de la box choisie avec `model` : `apple_tv_4k` (Apple TV 4K), `freebox_pop` (Freebox Player Pop), `freebox_revolution` (Freebox Player Révolution), `freebox_devialet` (Player TV Free Devialet vu de dessus : anneau rouge autour du disque noir et halo sous le boîtier), `xiaomi_tv_box_s` (Xiaomi TV Box S) ou `shield_tv_pro` (NVIDIA Shield TV Pro). Un écran flottant affiche la pochette en zoom lent avec un ambilight à sa couleur, l'appli, le titre, un égaliseur et la progression ; pause qui pulse, chargement, aurore animée sur l'accueil, écran noir et LED de veille rouge quand c'est éteint. La bande verte de la Shield, la LED de la Xiaomi ou le halo du Player Pop s'allument, des ondes partent de la box en lecture et le volume s'affiche à l'écran quand il change. Télécommande : marche/arrêt, accueil, précédent, lecture/pause, suivant, volume, sourdine (`entity_remote` recommandé avec Android TV Remote). `unifi_viewport` (UniFi Viewport, dessiné) : `entity` est le `select` ou le `sensor` de la vue en direct, `entity_ssh` l'accès SSH. Options : voir [tv-box.md](cards/tv-box.md).

```yaml
type: custom:appliance-tv-box-card
model: freebox_pop
entity: media_player.freebox_player_pop
```

**Box internet** : `custom:appliance-internet-box-card`, photo détourée (ou dessin SVG avec `illustration: svg`) de la Freebox Pop, de la Freebox Ultra, de la Freebox Révolution (heure sur l'afficheur jaune) ou de la SFR Box (`model: freebox_pop` / `freebox_ultra` / `freebox_revolution` / `sfr_box`), ou d'un routeur Wi-Fi : `router` (routeur générique à quatre antennes, dessiné), `asus_gt_be98` (ASUS ROG Rapture GT-BE98), `asus_rt_ac88u` (ASUS RT-AC88U), `xiaomi_ax3000` (Xiaomi Mesh System AX3000 NE, tour blanche), `bt_whole_home` (disque BT Whole Home Wi-Fi blanc 091073, voyant bleu en ligne et rouge hors ligne : une carte par disque, avec l'intégration Ping). Ondes Wi-Fi, paquets descendants (bleu) et montants (orange) à la vitesse du débit, LED blanche en ligne et rouge clignotante hors ligne, nuage barré en cas de coupure ; boutons Wi-Fi et redémarrage. Tuiles facultatives : `entity_ping` (ms), `entity_wan_ip` (texte), `entity_uptime` (secondes, minutes, heures, jours, ou capteur `timestamp` du dernier démarrage), `entity_cpu` et `entity_memory` (%). Un interrupteur Wi-Fi par bande, en bouton rond : `entity_wifi_24`, `entity_wifi_5`, `entity_wifi_6`, `entity_wifi_guest` (invités), `entity_wifi_iot` (objets connectés). Options : voir [internet-box.md](cards/internet-box.md).

```yaml
type: custom:appliance-internet-box-card
model: sfr_box
entity: binary_sensor.sfr_box_wan
entity_download: sensor.sfr_box_download
entity_upload: sensor.sfr_box_upload
```

**Climatiseur mobile** : `custom:appliance-portable-ac-card`, climatiseur monobloc portable sur roulettes avec sa gaine d'évacuation vers la fenêtre (dessin SVG). Air froid bleu qui sort de la grille (orange en chauffage, gris en ventilation), air chaud qui part par la gaine, gouttes qui tombent dans le réservoir en déshumidification, réservoir plein qui clignote en rouge avec une alerte ; l'écran affiche la consigne et le mode (`COOL`, `DRY`, `FAN`, `HEAT`, `READY`). Fonctionne avec une entité `climate`, ou avec un interrupteur et des capteurs. Boutons marche / arrêt, consigne − / +, mode. Options : `entity`, `entity_temperature`, `entity_target`, `entity_fan`, `entity_timer`, `entity_tank` (binaire plein, ou niveau en %), `entity_power`, `temp_step`. Voir [portable-ac.md](cards/portable-ac.md).

```yaml
type: custom:appliance-portable-ac-card
entity: climate.climatiseur_salon
entity_tank: binary_sensor.climatiseur_reservoir_plein
entity_power: sensor.climatiseur_puissance
```

**Distributeur de croquettes** : `custom:appliance-pet-feeder-card`, photo détourée de l'Aqara Smart Pet Feeder C1 (`model: aqara_c1`, Zigbee2MQTT), ou du **PETKIT Fresh Element Solo** (`model: petkit_solo`, intégration PetKit de Jezza34000 : croquettes visibles à travers le réservoir selon `entity_level`, gamelle qui se remplit avec `entity_weight` / `entity_planned`, distribution de `feed_amount` grammes, `entity_feeding`, programme `entity_schedule`, tuile **Déshydratant** `entity_desiccant` (rouge à `desiccant_low` jours ou moins) et sa réinitialisation `entity_desiccant_reset`, dernier repas `entity_last_feed` ; entités trouvées seules depuis le sélecteur de cartes). Croquettes qui tombent dans la gamelle pendant la distribution, tas qui grossit avec les portions du jour, écran rouge en erreur, cadenas sécurité enfant ; boutons Nourrir, LED, sécurité enfant, mode. Options : voir [pet-feeder.md](cards/pet-feeder.md).

```yaml
type: custom:appliance-pet-feeder-card
entity_feed: select.aqara_feeder_feed
entity_portions: sensor.aqara_feeder_portions_per_day
entity_weight: sensor.aqara_feeder_weight_per_day
```

**Poubelle (jours de collecte)** : `custom:appliance-poubelle-card`, issue du projet [ha-poubelle-card](https://github.com/skyrotter/ha-poubelle-card). La poubelle se remplit au fil des jours, tremble la veille de la collecte, saute le jour J et brille une fois vidée. `entity_out` (facultatif, `out_state` pour un autre état que `on`) affiche « Sortie » de la veille au passage du camion. 10 couleurs, bac, sac, encombrants ou camion de collecte des déchets dangereux (`container: hazardous`), jours fixes, une semaine sur N, jours fériés (intégrations Holiday / Workday) ou une entité (capteur date, `calendar`, Waste Collection Schedule). `tap_action` / `hold_action` sur toute la carte (ouvrir une vue calendrier, une pop-up…). Fiche complète : [docs/cards/poubelle.md](cards/poubelle.md).

```yaml
type: custom:appliance-poubelle-card
bin: yellow
days: [mardi, vendredi]
hour: 9
```

**Balance connectée** : `custom:appliance-scale-card`, photo détourée de la Withings posée au sol en 3D, pour l'intégration **Withings**. À chaque pesée : empreintes lumineuses, plateau qui s'enfonce, chiffres qui défilent puis clignotent, ondes d'impédance et halo au sol ; l'écran alterne ensuite poids, masse grasse et IMC. Jauge IMC à aiguille, courbe sur `trend_days` jours avec l'objectif, « Objectif atteint ». Clic sur la balance : rejoue la pesée. Options : voir [scale.md](cards/scale.md).

**Robinet connecté** (`custom:appliance-smart-tap-card`) : boîtier Zigbee noir à anneau lumineux (type Sonoff SWV) entre le robinet et le tuyau. Ouvert : anneau vert qui pulse, eau qui coule, herbe qui bouge ; pluie, défaut, pile faible, gel. Tout est facultatif. Voir [smart-tap.md](cards/smart-tap.md).

**Vanne motorisée** (`custom:appliance-water-valve-card`) : actionneur noir sur vanne à boule en laiton, levier rose qui tourne d'un quart de tour, eau qui circule dans le tuyau blanc, fuite, gel. Voir [water-valve.md](cards/water-valve.md).

**Adoucisseur d'eau** (`custom:appliance-water-softener-card`) : cuve à résine et bac à sel en écorché, tête de commande avec écran LCD. Service, contre-lavage, aspiration de saumure, rinçage et alerte sel bas, avec les tuyaux animés. Voir [water-softener.md](cards/water-softener.md). Une entité par phase est possible : `entity_backwash`, `entity_brine`, `entity_rinse` (une entité par phase : contre-lavage, aspiration de saumure, rinçage ; **on = en cours**, utilisées quand `entity` ne donne pas la phase).

**Adoucisseur d'eau, dessin générique** : option `model: generic` de la carte adoucisseur (bouteille composite, tube central, crépines, vanne en tête, bac à saumure séparé avec canne, flotteur et trop-plein). `custom:appliance-water-softener-generic-card` reste reconnue. Sans débit en mode service, plus d'animation. Voir [water-softener.md](cards/water-softener.md).

**Caméra** (`custom:appliance-camera-card`) : photo détourée (`model` : `dome`, `bullet`, `turret`, ou `image` pour la vôtre), détections mouvement / personne / animal / véhicule (halo et ondes de la couleur du type), mode nuit, carte SD ; un clic ouvre la vidéo (fiche de `entity_camera`). **NVR** (`custom:appliance-nvr-card`) : photo de l'enregistreur, voyants PWR et HDD animés, mémoire et disque libres, puissance, énergie, uptime, CPU ; les enregistreurs UniFi Protect (`model` : `unifi_unvr`, `unifi_unvr_pro`, `unifi_unvr_g2`, `unifi_unvr_g2_pro`, `unifi_envr`, `unifi_envr_core`, `unifi_unvr_instant`, `unifi_cloudkey_plus`) sont dessinés, chaque disque (`disks`) dans sa baie. Voir [camera.md](cards/camera.md).

**Switch PoE** (`custom:appliance-poe-switch-card`) : face avant du switch dessinée avec ses ports (`model` : `gps208`, `gps204v`, `gps105s`), LED de liaison qui clignote avec le trafic et LED PoE qui respire quand le port alimente un appareil. Une seule option `prefix` retrouve toutes les entités. Un clic sur un port affiche son détail et pilote son PoE (confirmation avant de couper). Voir [poe-switch.md](cards/poe-switch.md).

**Raspberry Pi** (`custom:appliance-raspberry-pi-card`) : carte Raspberry Pi 4 dessinée en SVG (ou, avec `model: pi500_plus` / `pi500`, le clavier-ordinateur **Raspberry Pi 500+** blanc à touches mécaniques et rétroéclairage RGB, dont la vague accélère avec le CPU et vire du bleu au rouge avec la température, ou le **Raspberry Pi 500** blanc et rouge), alimentée par **System Monitor** : LED d'activité qui clignote avec le CPU, halo selon la température, paquets réseau, éclair en cas de sous-tension (`entity_power_status`), tuiles CPU / température / RAM / disque avec barres. Voir [page de la carte](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/raspberry-pi.md). **Serveur Home Assistant** : `model: ha_green` ou `ha_yellow` dessine le boîtier Home Assistant Green (noir, LED blanche) ou Yellow (jaune, LED rouge / verte / jaune) ; `home_assistant: true` ajoute le logo sur le Raspberry Pi. Tuiles des versions Core, OS et Supervisor (entités `update` du Supervisor, trouvées toutes seules), en orange avec la nouvelle version quand une mise à jour attend, et alerte « Mise à jour de Home Assistant disponible » (`update_alert: false` pour la retirer). `model: pi5` : Raspberry Pi 5, avec le refroidisseur officiel en option (`active_cooler: true`, `entity_fan` pour la vitesse réelle). `model: pi3`, `pi3_plus` ou `pi_zero_2w` : Raspberry Pi 3 Model B, 3 Model B+ ou Zero 2 W ; sur le Zero 2 W, sans prise Ethernet, le trafic réseau est montré par des ondes radio à l'antenne.

**Passerelle domotique** (`custom:appliance-gateway-card`) : photo détourée de la passerelle (`model` : `tahoma_switch`, `tahoma`, `hue_bridge`, `legrand_control`, `legrand_control_mobile`, `idiamant`, `zwave_stick`), voyants et ondes radio animés quand elle est en ligne, voyant rouge hors ligne. L'état vient de `entity` (connectivité, ping…) ou, sans elle, de l'intégration (overkiz, hue, netatmo, zwave_js) : en ligne si au moins une de ses entités est disponible. Tuiles : nombre d'appareils, appareils hors ligne, version du micrologiciel (`entity_update`, en orange quand une mise à jour attend) ; bouton Redémarrer (`entity_restart`). Voir [gateway.md](cards/gateway.md).

**Filtre à eau** (`custom:appliance-water-filter-card`) : filtre sous évier à 1, 2 ou 3 cartouches (`stages`) avec son robinet ; fenêtres témoins vertes / orange / rouge selon l'usure (compteur en litres avec `filter_capacity` et `filter_mode`, date de remplacement (`date_mode` : `last` = dernier remplacement, `next` = prochain ; `replace_after_days`), `soon_pct` et `replace_pct`). Gouttes et reflets seulement quand l'eau coule (sans débit, plus d'animation). Bouton **Filtre remplacé** (script, confirmation par un 2e clic). Voir [water-filter.md](cards/water-filter.md).

```yaml
type: custom:appliance-scale-card
entity_weight: sensor.withings_weight
entity_fat_ratio: sensor.withings_fat_ratio
entity_weight_goal: sensor.withings_weight_goal
height: 178
```

**Brosse à dents électrique** (`custom:appliance-toothbrush-card`) : brosse dessinée (SVG) posée sur son socle de charge, pour l'intégration **Oral-B**. Pendant le brossage, l'écran montre les secteurs de la bouche (faits en vert, celui en cours clignote) et la progression vers l'objectif (`target_seconds`, 2 min) ; la bague lumineuse prend la couleur de la pression (vert : bonne, rouge : trop forte, blanc : trop faible) et la tête vibre. En charge : batterie avec éclair et socle éclairé en bleu. Au repos : batterie en grand et durée du dernier brossage. Il suffit de choisir l'appareil (`device`) : les autres entités sont trouvées seules. Voir [toothbrush.md](cards/toothbrush.md).

```yaml
type: custom:appliance-toothbrush-card
device: 0123456789abcdef0123456789abcdef
```

**Plancher chauffant** : `custom:appliance-underfloor-heating-card`, pièce en coupe avec la dalle en perspective. Le carrelage est retiré à gauche pour montrer le serpentin : circuit d'eau avec collecteur départ / retour au mur, ou câble chauffant (`heating_type: electric`). En chauffe, l'eau ou le courant circule, la dalle rougeoit selon la température du sol (de 20 °C à `floor_max`) et des ondes de chaleur montent du sol. États : arrêt, chauffe, en veille (consigne atteinte), défaut. Avec une entité `climate`, `hvac_action` décide entre chauffe et veille, et les boutons **− / Allumer-Éteindre / +** pilotent le thermostat. Alertes : sol trop chaud (au-dessus de `floor_max`, 29 °C) et eau trop chaude (au-dessus de `water_max`, 45 °C). Tuiles : pièce, consigne, sol, départ d'eau, puissance, énergie, coût. Options : voir [underfloor-heating.md](cards/underfloor-heating.md).

```yaml
type: custom:appliance-underfloor-heating-card
name: Plancher séjour
entity: climate.plancher_sejour
entity_floor_temp: sensor.sejour_temperature_sol
entity_water_temp: sensor.plancher_temperature_depart
price_per_kwh: 0.2516
```

**Éclairage** : 12 luminaires animés, `custom:appliance-light-bulb-card` (ampoule), `-color-bulb-` (ampoule couleur), `-filament-bulb-` (ampoule à filament), `-pendant-light-` (suspension), `-pendant-cluster-` (suspensions en grappe), `-desk-lamp-` (lampe de bureau), `-floor-lamp-` (lampadaire), `-chandelier-` (lustre), `-garden-spotlight-` (spot de jardin), `-christmas-tree-card` (sapin de Noël), `-ceiling-spot-card` (spots encastrés vus de dessous, 1 à 4 spots pilotés par la même entité avec `spot_count`, allumage en cascade), `-ceiling-globe-card` (plafonnier globe, photo détourée : le globe s'éclaire de la couleur et de la luminosité de l'ampoule). `brightness_slider` : curseur de luminosité sur la tuile, gardé grisé quand c'est éteint (par défaut sur les spots). Éteints, on voit le luminaire nu ; allumés, ils rayonnent dans la couleur de la lumière, à la luminosité de l'ampoule : verre qui se remplit de lumière, filament incandescent, cône de lumière, globes qui se balancent, bougies qui vacillent, cristaux qui scintillent, faisceau du spot, guirlande qui clignote. **Couleur** : par défaut celle de l'ampoule dans Home Assistant (RVB ou température de blanc) ; décoche `follow_light_color` pour utiliser la couleur choisie dans l'éditeur (`color`). L'ampoule couleur a un bouton **Couleur** et un défilement des teintes (`color_cycle`), le sapin une guirlande multicolore ou d'une seule couleur (`multicolor: false`). Boutons Allumer / Éteindre, tuiles luminosité, puissance, énergie. Options : voir [lights.md](cards/lights.md).

```yaml
type: custom:appliance-chandelier-card
entity: light.salle_a_manger
follow_light_color: false
color: [255, 190, 110]
```

**Volets et stores** : 3 cartes pilotées par une entité `cover`, `custom:appliance-roller-shutter-card` (volet roulant), `-venetian-blind-` (store vénitien), `-swing-shutter-card` (volets battants). La vue par la fenêtre suit le soleil : ciel de jour avec le soleil, ou ciel de nuit avec la lune et les étoiles quand `sun.sun` est sous l'horizon (`sun_entity` pour une autre entité). Volet roulant : les lames alu remontent dans le coffre selon `current_position`, avec des jours de lumière entre les lames et un faisceau dans la pièce quand il est ouvert. Store vénitien : les lamelles se tassent sous le caisson et pivotent selon `current_tilt_position`, avec un curseur **Inclinaison**. Volets battants : deux vantaux à persiennes qui pivotent en 3D et se rabattent contre le mur. Pendant le mouvement, le voyant du coffre clignote et une flèche suit le volet ; `travel_time` (s) règle la vitesse du dessin sur celle du moteur. Boutons Ouvrir / Stop / Fermer, curseur de position, tuiles position, inclinaison, moteur et dernier changement ; `color` change la couleur des lames ou des vantaux. `invert: true` (« Inverser la position » dans l'éditeur) corrige une cover qui remonte sa position à l'envers (0 = ouvert, 100 = fermé), fréquent avec Tuya : dessin, badge, tuiles et curseur sont inversés, les boutons Ouvrir / Fermer ne changent pas. Options : voir [shutters.md](cards/shutters.md).

**Store banne** (`custom:appliance-awning-card`) : store banne à bras articulés devant une maison, au-dessus d'une terrasse en bois avec son salon de jardin. La toile se déploie avec `current_position` (0 = rentré dans le coffre, 100 = déployé), les bras suivent et l'ombre portée sur la terrasse grandit ; avec `current_tilt_position`, l'inclinaison règle la pente de la toile (curseur et tuile Inclinaison). Boutons Déployer / Stop / Rentrer ; `invert: true` si le moteur remonte la position à l'envers. Options : `entity_wind` + `wind_max` (km/h, 40 par défaut : au-dessus, le badge indique « Vent fort », la toile flotte et la tuile passe en orange ; m/s, mph et nœuds sont convertis), `entity_rain` (pluie, toile mouillée), `entity_light` (bouton LED, bandeau lumineux et halo sur la terrasse la nuit), `entity_lux` (tuile Ensoleillement), `entity_temperature` (tuile Température extérieure), `entity_power` (tuile Moteur), `color` (couleur de la toile), `transparent`, `illustration_size`, `show_tilt`, `show_rain`, `show_wind`, `show_lux`, `show_temperature`. Voir [shutters.md](cards/shutters.md).

**Store double sur pied** (`custom:appliance-double-awning-card`) : store autoportant à deux poteaux, coffre central, bras articulés et barre de charge de chaque côté, dans un jardin. La toile se déploie **des deux côtés à la fois** avec `current_position` (0 = rentré dans le coffre, 100 = déployé). Boutons Déployer / Stop / Rentrer ; `invert: true` si le moteur remonte la position à l'envers. Mêmes options que le store banne (`entity_wind` + `wind_max`, `entity_rain`, `entity_light`, `entity_lux`, `entity_temperature`, `entity_power`, `color`, `show_*`), sans l'inclinaison. Voir [shutters.md](cards/shutters.md).

**Pergola bioclimatique** (`custom:appliance-pergola-card`) : pergola alu anthracite devant une maison contemporaine (bardage bois, baie vitrée), terrasse en pierre, canapé d'angle et piscine au premier plan. Mêmes états, boutons et options que les volets. Les lames pivotent selon `current_tilt_position` (sinon `current_position`) : rayons de soleil et ombres rayées sur la terrasse, badge « Ouverte à 40 % » / « Fermeture… 30 % », tuile **Lames**. En option : `entity_rain` (ciel gris, pluie, eau qui descend dans le poteau, tuile Pluie), `entity_light` (bouton **LED**, bandeau et halo sur la terrasse la nuit), `entity_wind` (tuile Vent).

```yaml
type: custom:appliance-roller-shutter-card
name: Volet séjour
entity: cover.volet_sejour
entity_power: sensor.volet_sejour_puissance
travel_time: 20
```

**Développement et traductions** : `dist/` est généré, on modifie `src/` puis on lance `node build.js` (sans dépendance). Le code est découpé en petits fichiers : `src/core/` pour les 28 cartes de base (un dessin par appareil dans `svg/`, un fichier CSS par appareil dans `style/`), `src/cards/` pour les cartes autonomes, et les textes dans un fichier par langue (`src/i18n/en.json`, `src/i18n/fr.json`, `src/i18n/de.json`, `src/i18n/nb.json`, `src/i18n/sv.json`, `src/i18n/nl.json`, `src/i18n/ro.json`). Voir *Development and translations* plus haut.

**Tablette murale** (`custom:appliance-wall-tablet-card`) : tablette tactile fixée au mur (couloir, cuisine…) dessinée en SVG : écran éteint, allumé (tableau de bord avec l'heure) ou en diaporama (mode fond d'écran). Boutons écran, fond d'écran, recharger la page du kiosque et redémarrer le PC (avec confirmation) ; tuiles luminosité, batterie, CPU, RAM, puissance. Voir [la page de la carte](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/wall-tablet.md).
