# Widgets de bureau Windows (prototype)

Fenêtres flottantes sans bordure qui affichent les cartes de ce dépôt, animations comprises, en direct depuis Home Assistant. Les cartes sont celles de `dist/`, sans modification.

![Aperçu](apercu.png)

## Lancer

Il faut [Node.js](https://nodejs.org) 22 ou plus récent. Dans ce dossier :

```powershell
npm install
npm start
```

Le premier lancement télécharge Electron. Le widget s'ouvre en haut à droite avec des données de démonstration (mention « Démo »).

## Connecter Home Assistant

1. Dans Home Assistant : ton profil, onglet **Sécurité**, **Jetons d'accès longue durée**, **Créer un jeton**.
2. Dans le widget : roue dentée, saisis l'adresse et le jeton, puis **Connecter**.
3. Sous **Type d'appareil**, choisis la carte (le menu **Catégorie** raccourcit la liste) : ses entités se remplissent depuis l'appareil Home Assistant qui porte ce nom (« Lave-linge », « Prise frigo »…). Vérifie-les. Chaque changement s'applique tout de suite.

Si l'appareil n'est pas reconnu, choisis-le dans **Remplir depuis un appareil**. Un champ sans correspondance claire reste vide.

Le jeton est chiffré par Windows (DPAPI) dans `%APPDATA%\Appliance Widget\widget.json` et n'est envoyé qu'à l'adresse saisie. Il donne les mêmes droits que ton compte Home Assistant : en `http://`, réserve-le au réseau local.

## Utiliser

- Déplacer : glisser la barre du haut. La position est gardée.
- **Ajouter un widget** (réglages ou icône près de l'horloge) : une autre carte, dans sa propre fenêtre.
- Épingle : garder le widget au premier plan.
- Clic sur la carte : l'historique de l'entité s'ouvre dans le navigateur.
- Icône près de l'horloge : réglages, taille, lancement au démarrage de Windows, quitter.
- Connexion perdue : la carte devient grise avec la mention « Hors ligne », et le widget se reconnecte seul.

## Limites

- Les options complexes (libellés, tuiles en plus…) se saisissent en YAML, comme dans la documentation des cartes.
- Win+D masque le widget comme toute autre fenêtre.
- Un certificat HTTPS auto-signé est refusé.
- Pas d'installateur : l'app se lance avec `npm start`.

## Tester

`npm test` vérifie le client WebSocket contre un faux serveur Home Assistant, et le remplissage automatique des entités sur une installation simulée.
