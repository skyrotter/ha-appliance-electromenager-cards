---
name: nouvelle-option
description: Ajoute une option à une carte existante du dépôt, de la proposition aux tests (code, éditeur visuel, 20 langues, fiche, tests, GIF). À utiliser dès qu'une demande ou une issue réclame un nouveau réglage, une nouvelle entité ou un nouveau choix sur une carte. Pas pour créer une carte.
---

# Nouvelle option d'une carte

Deux scripts évitent les oublis : `libelles.cjs` écrit les traductions, `verifier.cjs` liste ce qui manque. Ne pas modifier les 20 fichiers de langue à la main.

## 1. Comprendre

- Lire le code de la carte (`src/cards/<carte>.js`, ou `src/core/` pour les cartes principales), sa fiche et ses tests.
- Chercher si l'option existe déjà, sur cette carte ou sous un autre nom sur une carte voisine. Reprendre le même nom et les mêmes valeurs.

## 2. Proposer, puis attendre « ok »

Donner le nom, les valeurs acceptées, le défaut, ce qui change à l'écran et si c'est une bonne idée. Sauter l'attente seulement si le mainteneur a déjà dit « fais-le ».

- Sans l'option, une carte existante ne change pas.
- Une valeur invalide revient au défaut, sans erreur.
- Une entité absente ou indisponible ne casse pas la carte.

## 3. Coder

- Écrire l'option dans le code et dans le commentaire d'en-tête du fichier, s'il liste les options.
- Ajouter le champ dans l'éditeur, avec le sélecteur adapté. Le montrer seulement quand il sert (ex. `window_model` après `entity_window`), et seulement sur les cartes concernées.
- Les choix d'une liste ont aussi un texte traduit.

## 4. Traduire

Le libellé d'un champ est en général dans la section `editor`, sous le nom de l'option. Regarder `computeLabel` dans l'éditeur de la carte : si le nom a déjà un autre sens ailleurs, il faut une clé à part (ex. `ev_entity_duration`).

Écrire un fichier dans le dossier temporaire de la session :

```json
[
  {
    "section": "editor",
    "key": "same_height",
    "after": "window_model",
    "texts": { "en": "Same drawing height as a card with a door", "fr": "Même hauteur de dessin qu'une carte avec porte", "de": "…" }
  }
]
```

`texts` contient les 20 langues. `after` est facultatif : sans lui, la clé va à la fin de la section. Puis :

```
node .claude/skills/nouvelle-option/libelles.cjs <fichier.json>
```

Le script n'écrit rien s'il manque une langue, si la clé existe ou si un `{paramètre}` diffère de l'anglais. Une « note » signale un texte anglais identique : réutiliser cette clé si le sens est le même.

Traduire le sens, pas mot à mot, avec les termes déjà présents dans chaque fichier. `sr` est en cyrillique, `sr-Latn` en latin ; `pt-PT` et `pt-BR` ont chacun leur vocabulaire.

## 5. Documenter

Ajouter la ligne dans la fiche `docs/cards/`, en anglais : valeurs, défaut, limites.

## 6. Tester

Dans `docs/tests.html`, à côté des tests de la même carte, avec le numéro de l'issue dans le nom :

- l'option active, chaque valeur possible ;
- l'option absente et une valeur invalide : la carte d'avant ;
- pour une entité : absente, `unavailable` et `unknown` ;
- le champ de l'éditeur et son libellé ;
- les autres cartes du même fichier, inchangées.

## 7. Contrôler

```
node build.js
node .claude/skills/nouvelle-option/verifier.cjs <carte> <option> [clé du libellé]
node build.js --check
node tests/i18n.cjs
node tests/portuguese.cjs
node tests/card.cjs <carte>
```

`<carte>` est le type sans `appliance-` ni `-card` (ex. `roller-shutter`). Donner la clé du libellé seulement si elle n'est pas le nom de l'option.

`verifier.cjs` cherche des noms dans les fichiers, il ne prouve pas que l'option marche. Pour une carte de `src/core/`, il regarde tout le dossier : vérifier soi-même que l'option agit sur la bonne carte.

## 8. Montrer

Si l'option se voit, utiliser le skill `gif-carte` (avant, puis après) et ajouter le GIF à la fiche. Pour la PR, le merge et la réponse, suivre `CLAUDE.md`.
