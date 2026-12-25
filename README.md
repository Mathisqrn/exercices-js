# Exercices JavaScript

## Pourquoi ce repo

Je suis étudiant en 2e année de Licence Pro Métiers de l'Internet (Application Web) à l'Université de Limoges, en formation à distance, et je cherche une alternance de développeur web.

Ce repo a deux buts :

- réviser le JavaScript de l'UE L220 pour l'examen de janvier (un QCM et un exercice à coder dans un `index.html` et un `script.js`, avec la console du navigateur) ;
- montrer ce que je sais faire : chaque exercice est petit, lisible, avec sa consigne.

## Comment ça marche

- Les consignes, les questions de cours (QCM) et les réponses sont dans [EXERCICES.md](EXERCICES.md).
- Un dossier par exercice (`01-variables`, `02-types`, ...), avec un `index.html` et un `script.js`.
- Un commit par exercice, avec le numéro dans le message (par exemple `01 - Variables`).
- Claude Code joue le rôle de tuteur : il explique, donne des indices et relit mon code, mais il n'écrit pas les solutions (règles dans [CLAUDE.md](CLAUDE.md)).
- Je vérifie la syntaxe et les méthodes sur [MDN](https://developer.mozilla.org/fr/docs/Web/JavaScript).
- [SYNTAXE.md](SYNTAXE.md) est ma fiche personnelle, remplie au fil des exercices.

## Compétences par bloc

| Bloc | Thème             | Compétences visées                                                                                      |
| ---- | ----------------- | ------------------------------------------------------------------------------------------------------- |
| 0    | Bases du langage  | variables, types, comparaisons, conditions, boucles, fonctions, fonctions fléchées, tableaux et objets  |
| 1    | DOM               | sélecteurs, événements, modification du DOM, validation de formulaire, repérage et correction d'erreurs |
| 2    | AJAX              | XMLHttpRequest, états 0 à 4, statuts 200/404/500, formats texte, JSON et XML                            |
| 3    | fetch             | fetch et promesses, async/await, gestion des erreurs                                                    |
| 4    | jQuery et Node.js | jQuery (DOM, événements, AJAX), script Node, serveur `http`                                             |

## Lancer un exercice

1. Ouvrir le dossier du repo dans VS Code.
2. Installer l'extension Live Server si ce n'est pas déjà fait.
3. Clic droit sur le fichier `index.html` de l'exercice, puis « Open with Live Server ».
4. Dans le navigateur, ouvrir la console avec F12 (onglet Console).
5. Modifier `script.js`, enregistrer : la page se recharge toute seule.

L'exercice 22 se lance dans un terminal, avec `node script.js` puis `node serveur.js`.

## Suivi

| N°  | Notion                                          | Statut  |
| --- | ----------------------------------------------- | ------- |
| 01  | Variables, let/const, portée, template literals | Fait    |
| 02  | Types et transtypage                            | Fait    |
| 03  | Comparaisons == et ===                          | Fait    |
| 04  | Conditions                                      | Fait    |
| 05  | Boucles                                         | Fait    |
| 06  | Fonctions                                       | Fait    |
| 07  | Fonctions fléchées                              | Fait    |
| 08  | Tableaux et objets                              | Fait    |
| 09  | Sélecteurs                                      | À faire |
| 10  | Événements                                      | À faire |
| 11  | Modifier le DOM                                 | À faire |
| 12  | Validation de formulaire (regex)                | À faire |
| 13  | Code cassé à réparer                            | À faire |
| 14  | XHR sur du texte                                | À faire |
| 15  | readyState et status                            | À faire |
| 16  | JSON                                            | À faire |
| 17  | XML                                             | À faire |
| 18  | fetch                                           | À faire |
| 19  | async/await et gestion d'erreur                 | À faire |
| 20  | jQuery (DOM et événements)                      | À faire |
| 21  | jQuery AJAX                                     | À faire |
| 22  | Script Node et serveur http                     | À faire |
| SB1 | Sujet blanc 1 (QCM)                             | À faire |
| SB2 | Sujet blanc 2 (exercice codé en temps limité)   | À faire |
