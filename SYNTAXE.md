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

```js
// for : je connais le nombre de tours
let total = 0;
for (let i = 1; i <= 5; i++) {
  total = total + i;
}
console.log(total); // 15

// while : je répète tant que la condition est vraie
let n = 3;
while (n > 0) {
  n--;
}

// for...of : je parcours les valeurs
for (const lettre of "abc") {
  console.log(lettre);
}

// remplir un tableau pendant la boucle
const multiples = [];
for (let i = 1; i <= 10; i++) {
  multiples.push(i * 3);
}
```

Pièges :

- Déclare la variable du total (let total = 0) avant la boucle : dans la boucle, elle disparaît à la fin de chaque tour.
- Mets return après la boucle, pas dedans : un return dans la boucle arrête la fonction dès le premier tour.
- for...in donne les indices (des chaînes "0", "1"), for...of donne les valeurs.
- break sort de la boucle, continue passe au tour suivant.
- Un while sans modification de la condition ne s'arrête jamais.

## Fonctions

Mon modèle :

## Fonctions

Mon modèle :

```js
function additionner(a, b) {
  return a + b;
}
console.log(additionner(2, 3)); // 5

function saluer(nom = "inconnu") {
  return `Bonjour ${nom}`;
}
console.log(saluer()); // "Bonjour inconnu"
```

Pièges :

- Sans return, la fonction renvoie undefined. console.log affiche, mais ne renvoie rien.
- = affecte, === compare.
- Le paramètre par défaut s'écrit entre les parenthèses : nom = "inconnu".
- Une variable let déclarée dans une fonction n'existe pas en dehors.
- Avec des nombres égaux, > ne suffit pas toujours : penser à >=.

## Fonctions fléchées

Mon modèle :

```js
const carre = (x) => x ** 2; // sans accolades : renvoi automatique

const direBonjour = (nom) => {
  return `Bonjour ${nom}`; // avec accolades : return obligatoire
};

const appliquer = (valeur, fonction) => fonction(valeur);
console.log(appliquer(3, carre)); // 9
```

Pièges :

- Avec des accolades et sans return, on obtient undefined.
- Un callback se passe sans parenthèses : carre, pas carre().
- n % 2 === 0 donne déjà true ou false, pas besoin de if.

## Tableaux et objets (map, filter, find)

Mon modèle :

```js
const personnes = [
  { nom: "Léa", age: 17 },
  { nom: "Tom", age: 25 },
];

personnes.map((p) => p.nom); // ["Léa", "Tom"] : transforme chaque élément
personnes.filter((p) => p.age >= 18); // garde certains éléments
personnes.find((p) => p.nom === "Tom"); // le premier qui correspond, sinon undefined

let total = 0;
for (const p of personnes) {
  total = total + p.age;
}

console.log(personnes[0].nom); // "Léa"
```

Pièges :

- push modifie le tableau, map et filter en créent un nouveau.
- personne (un élément) et personnes (le tableau) ne diffèrent que d'un s.
- personne.nom et personne["nom"] donnent le même résultat.
