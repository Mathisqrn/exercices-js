// ============================================================
// ÉTAPE 1 : un exemple qui marche déjà. Lance-le et lis la console.
// ============================================================
let prenom = "Mathis";
const ville = "Tours";
let age = 21;
console.log(`Je m'appelle ${prenom} et j'habite à ${ville}.`);
age = age + 1;
console.log(age);
{
  let secret = 42;
  console.log(secret);
}

// ============================================================
// ÉTAPE 2 : modifie l'exemple ci-dessus.
// 1. Change prenom et ville.
// 2. Ajoute une variable metier et affiche une phrase qui l'utilise.
// 3. Écris ville = "Paris"; et regarde l'erreur dans la console.
//    Puis efface cette ligne pour que la suite fonctionne.
// ============================================================

// ============================================================
// ÉTAPE 3 : À toi.
// Complète les fonctions. Chaque console.log doit afficher
// la valeur écrite après « attendu ».
// ============================================================
function phrase(prenom, age) {
  // À toi : retourne "Bonjour <prenom>, tu as <age> ans." avec un template literal
  return `Bonjour ${prenom}, tu as ${age} ans.`;
}

function aireRectangle(largeur, hauteur) {
  // À toi : retourne l'aire du rectangle (largeur fois hauteur)
  return largeur * hauteur;
}

console.log(phrase("Mathis", 21)); // attendu : "Bonjour Mathis, tu as 21 ans."
console.log(aireRectangle(3, 4)); // attendu : 12
console.log(aireRectangle(2.5, 2)); // attendu : 5
