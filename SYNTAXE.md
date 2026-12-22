# Ma fiche de syntaxe

Cette fiche est à remplir au fil des exercices, avec mes propres exemples : une rubrique est complète quand je peux la recopier de tête.

## Variables et template literals

Mon modèle :

```js
let prenom = "Mathis";
const ville = "Tours";
console.log(`Je m'appelle ${prenom} et j'habite à ${ville}.`);
```

let n'existe que dans son bloc, const bloque la réaffectation mais pas le contenu d'un tableau.

## Types et conversions

Mon modèle :

```js
console.log(typeof "Bonjour"); // "string"
console.log(Number("22")); // 22
console.log(Array.isArray([1, 2])); // true
```

Pièges :

- typeof null donne "object" (défaut du langage), et typeof [] aussi.
- Number("xyz") donne NaN, pas une erreur.

## Comparaisons

Mon modèle :

```js
console.log(5 === "5"); // false : === ne convertit pas les types
console.log(5 == "5"); // true : == convertit avant de comparer
console.log(null === undefined); // false
console.log(Number.isNaN(NaN)); // true
if (!valeur) {
  // vrai si valeur est fausse
}
```

Pièges :

- Écris toujours === sauf besoin précis.
- NaN n'est égal à rien, même pas à lui-même : NaN === NaN donne false. On teste avec Number.isNaN.
- Les 6 valeurs fausses : false, 0, "", null, undefined, NaN. Tout le reste est vrai, y compris "0" et [].
- null == undefined donne true, mais null === undefined donne false.

## Conditions (if, switch, ternaire)

Mon modèle :

```js
if (note >= 16) {
  console.log("très bien");
} else if (note >= 10) {
  console.log("admis");
} else {
  console.log("refusé");
}

switch (jour) {
  case 1:
    return "lundi";
  case 2:
    return "mardi";
  default:
    return "inconnu";
}

console.log(note >= 10 ? "admis" : "refusé");
console.log(0 || "x"); // "x" : || renvoie la première valeur vraie
```

Pièges :

- Dans un if / else if / else, seule la première branche vraie s'exécute : l'ordre des conditions compte.
- Dans un switch, chaque case finit par return ou break, sinon l'exécution continue dans le case suivant.
- Pour savoir si une valeur est un nombre, utilise typeof valeur === "number". isNaN convertit d'abord le texte en nombre.
- Dans une fonction, return renvoie la valeur : console.log affiche seulement, et la fonction renvoie undefined.

## Boucles (for, while, for...of)

Mon modèle :

## Fonctions

Mon modèle :

## Fonctions fléchées

Mon modèle :

## Tableaux et objets (map, filter, find)

Mon modèle :
