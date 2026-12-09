// ============================================================
// ÉTAPE 1 : un exemple qui marche déjà. Lance-le et lis la console.
// ============================================================
console.log(typeof 42);
console.log(typeof "texte");
console.log(typeof true);
console.log(typeof undefined);
console.log("5" + 3);
console.log("5" * 3);
console.log(Number("12") + 1);
console.log(String(12) + "!");

// ============================================================
// ÉTAPE 2 : modifie l'exemple ci-dessus.
// 1. Ajoute typeof null, typeof [] et typeof {}. Un résultat te surprend ?
// 2. Ajoute Number("abc") et Number(""). Que reçois-tu ?
// 3. Ajoute Array.isArray([]) et Array.isArray("abc").
// ============================================================

// ============================================================
// ÉTAPE 3 : À toi.
// Complète les fonctions. Chaque console.log doit afficher
// la valeur écrite après « attendu ».
// ============================================================
function typeDe(valeur) {
  // À toi : retourne "null" pour null, "array" pour un tableau, sinon le résultat de typeof
}

function enNombre(texte) {
  // À toi : convertit le texte en nombre et le retourne
}

console.log(typeDe(42)); // attendu : "number"
console.log(typeDe("42")); // attendu : "string"
console.log(typeDe(true)); // attendu : "boolean"
console.log(typeDe(undefined)); // attendu : "undefined"
console.log(typeDe({})); // attendu : "object"
console.log(typeDe(function () {})); // attendu : "function"
console.log(typeDe(null)); // attendu : "null"
console.log(typeDe([])); // attendu : "array"

console.log(enNombre("42")); // attendu : 42
console.log(typeof enNombre("42")); // attendu : "number"
console.log(enNombre("3.5")); // attendu : 3.5
console.log(enNombre("abc")); // attendu : NaN
