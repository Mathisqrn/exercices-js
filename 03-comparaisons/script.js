// ============================================================
// ÉTAPE 1 : un exemple qui marche déjà. Lance-le et lis la console.
// ============================================================
console.log(5 == "5");
console.log(5 === "5");
console.log(0 == "");
console.log(0 === "");
console.log(null == undefined);
console.log(null === undefined);
console.log(NaN === NaN);
console.log(Boolean("0"));

// ============================================================
// ÉTAPE 2 : modifie l'exemple ci-dessus.
// Ajoute ces lignes, mais devine le résultat AVANT de relancer :
//   "1" == 1      NaN == NaN      [] == false      Boolean([])
// Garde la règle simple : écris toujours === sauf besoin précis.
// ============================================================

// ============================================================
// ÉTAPE 3 : À toi.
// Complète les fonctions. Chaque console.log doit afficher
// la valeur écrite après « attendu ».
// ============================================================
function sontEgaux(a, b) {
  // À toi : retourne true si a et b sont égaux SANS conversion de type
}

function filtrerFalsy(liste) {
  // À toi : retourne un tableau avec seulement les valeurs "fausses" de la liste
}

function valeurAbsente(v) {
  // À toi : retourne true seulement pour null et undefined (pas pour 0, "" ou false)
}

console.log(sontEgaux(5, 5)); // attendu : true
console.log(sontEgaux("5", 5)); // attendu : false
console.log(sontEgaux(0, "")); // attendu : false

console.log(filtrerFalsy([0, "", "a", null, 1, undefined, NaN, "0", []])); // attendu : [0, "", null, undefined, NaN]

console.log(valeurAbsente(null)); // attendu : true
console.log(valeurAbsente(undefined)); // attendu : true
console.log(valeurAbsente(0)); // attendu : false
console.log(valeurAbsente("")); // attendu : false
console.log(valeurAbsente(false)); // attendu : false
