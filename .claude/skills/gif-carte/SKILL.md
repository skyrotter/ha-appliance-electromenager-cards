---
name: gif-carte
description: Crée le GIF de démonstration d'une carte du dépôt avec des entités simulées. À utiliser pour tout GIF de carte ou de nouveauté visible (nouvelle carte, nouvelle option, avant / après), ou pour refaire un GIF existant.
---

# GIF d'une carte

`gif.cjs` ouvre les cartes de `dist/` dans Chrome, joue une scène et l'enregistre avec `ffmpeg`. Ne pas réécrire de script : décrire seulement la scène.

## Étapes

1. `node build.js` si `src/` a changé : le GIF montre `dist/`.
2. Lire la fiche de la carte dans `docs/cards/` et ses tests dans `docs/tests.html` pour prendre les bons noms d'options, d'entités et d'états.
3. Écrire la scène dans le dossier temporaire de la session, pas dans le dépôt. Partir de `exemple.cjs`.
4. Lancer :
   ```
   node .claude/skills/gif-carte/gif.cjs <scene.cjs> docs/<numéro>-<sujet>.gif
   ```
5. Ouvrir l'image indiquée par « steps to check » (la fin de chaque étape) et vérifier la liste ci-dessous. Corriger la scène et relancer si besoin.
6. Ajouter le GIF à la fiche de la carte. Le montrer au mainteneur.

## La scène

```js
module.exports = {
  width: 480,          // largeur en px ; 860 pour 4 cartes côte à côte
  columns: 1,          // cartes par ligne
  theme: 'light',      // ou 'dark'
  language: 'en',      // langue des cartes
  duration: 9000,      // durée totale en ms
  caption: 'before',   // texte au-dessus des cartes (facultatif)
  cards: [{ type: 'appliance-washer-card', name: 'Washer', entity: 'sensor.w' }],
  states: {
    'sensor.w': { state: '5', attributes: { unit_of_measurement: 'W' }, minutes_ago: 60 },
    'sun.sun': 'above_horizon',   // forme courte : l'état seul
  },
  steps: [
    { at: 2500, states: { 'sensor.w': '850' } },            // les attributs sont gardés
    { at: 5000, caption: 'after', config: { name: 'New' } }, // pour toutes les cartes, ou [{…}, {…}] carte par carte
    { at: 7000, click: [0, 'button'] },                      // numéro de la carte, puis sélecteur dans la carte
  ],
};
```

Facultatif : `height` (sinon calculée sur l'étape la plus haute), `fps` (10), `colors` (128).

Un clic n'appelle aucun service : ajouter l'état qui en résulte dans `states`.

## À vérifier sur l'image

- La nouveauté se voit sans explication. Pour une option : avant, puis après, avec une légende.
- Aucune carte coupée, aucun texte tronqué, aucune étape identique à la précédente.
- Aucune entité « indisponible » ou « inconnue » par oubli.
- Appareil fidèle au modèle demandé, sans rectangle gris derrière.
- Aucun message `WARNING` du script (icône introuvable, hauteur trop petite).

## Durée et poids

- Viser 8 à 15 secondes, et laisser chaque étape au moins 2 secondes.
- Viser moins de 700 Ko. Trop lourd : raccourcir, réduire `width`, ou montrer moins de cartes.
- Dégradés en bandes sur une photo : `colors: 256`, le fichier grossit.

## Publier

Suivre « Images et GIF » de `CLAUDE.md` : lien avec le SHA du merge, jamais `main`, et texte du lien dans la langue du message.
