// ============================================================
// ÉTAPE 1 : un exemple qui marche déjà. Lance-le et lis la console.
// ============================================================
for (let i = 1; i <= 3; i++) {
  console.log("Tour", i);
}
let n = 3;
while (n > 0) {
  console.log("n vaut", n);
  n--;
}

// ============================================================
// ÉTAPE 2 : modifie l'exemple ci-dessus.
// 1. Change le nombre de tours de la boucle for.
// 2. Ajoute une boucle for...of qui affiche chaque lettre de "abc".
//    Modèle : for (const x of quelqueChose) { ... }
// ============================================================

// ============================================================
// ÉTAPE 3 : À toi.
// Complète les fonctions. Chaque console.log doit afficher
// la valeur écrite après « attendu ».
// ============================================================
function somme(n) {
  // À toi : retourne 1 + 2 + ... + n (0 si n vaut 0)
}

function table(n) {
  // À toi : retourne un tableau des 10 premiers multiples de n (n, 2n, ... 10n)
}

function compterVoyelles(texte) {
  // À toi : compte les voyelles a, e, i, o, u (majuscules comprises, sans accents)
}

console.log(somme(0)); // attendu : 0
console.log(somme(5)); // attendu : 15
console.log(somme(100)); // attendu : 5050

console.log(table(3)); // attendu : [3, 6, 9, 12, 15, 18, 21, 24, 27, 30]

console.log(compterVoyelles("Bonjour")); // attendu : 3
console.log(compterVoyelles("AEIOU")); // attendu : 5
console.log(compterVoyelles("")); // attendu : 0
console.log(compterVoyelles("rhythm")); // attendu : 0
