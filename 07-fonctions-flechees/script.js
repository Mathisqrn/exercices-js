// ============================================================
// ÉTAPE 1 : un exemple qui marche déjà. Lance-le et lis la console.
// ============================================================
const doubler = (x) => x * 2;
const additionner = (a, b) => a + b;
const direBonjour = (nom) => {
  return "Bonjour " + nom;
};
console.log(doubler(4));
console.log(additionner(2, 3));
console.log(direBonjour("Léa"));

// ============================================================
// ÉTAPE 2 : modifie l'exemple ci-dessus.
// 1. Écris une fonction fléchée triple SANS accolades, puis affiche triple(5).
// 2. Écris une autre fonction fléchée AVEC accolades et return.
// 3. Retire le mot return de direBonjour : que s'affiche-t-il ? Remets-le.
// ============================================================

// ============================================================
// ÉTAPE 3 : À toi.
// Complète les fonctions. Chaque console.log doit afficher
// la valeur écrite après « attendu ».
// ============================================================
const carre = (x) => {
  // À toi : retourne x au carré
};

const estPair = (n) => {
  // À toi : retourne true si n est pair, sinon false
};

const mettreEnMajuscules = (texte) => {
  // À toi : retourne le texte en majuscules
};

const appliquer = (valeur, fonction) => {
  // À toi : appelle fonction avec valeur et retourne le résultat (c'est un callback)
};

console.log(carre(5)); // attendu : 25

console.log(estPair(4)); // attendu : true
console.log(estPair(7)); // attendu : false
console.log(estPair(0)); // attendu : true

console.log(mettreEnMajuscules("salut")); // attendu : "SALUT"

console.log(appliquer(3, carre)); // attendu : 9
console.log(appliquer("js", mettreEnMajuscules)); // attendu : "JS"
