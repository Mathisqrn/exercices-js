// ============================================================
// ÉTAPE 1 : un exemple qui marche déjà. Lance-le et lis la console.
// ============================================================
const temperature = 30;
if (temperature < 0) {
  console.log("glacial");
} else if (temperature < 10) {
  console.log("froid");
} else if (temperature < 25) {
  console.log("doux");
} else {
  console.log("chaud");
}
console.log(temperature >= 20 ? "t-shirt" : "pull");

// ============================================================
// ÉTAPE 2 : modifie l'exemple ci-dessus.
// 1. Change temperature (5, 18, 30) et relance pour voir chaque branche.
// 2. Ajoute une branche "glacial" quand temperature est sous 0.
//    Attention : l'ordre des conditions compte.
// ============================================================

// ============================================================
// ÉTAPE 3 : À toi.
// Complète les fonctions. Chaque console.log doit afficher
// la valeur écrite après « attendu ».
// ============================================================
function categorieAge(age) {
  // À toi : "invalide" si age n'est pas un nombre ou est négatif,
  // "enfant" sous 12, "adolescent" sous 18, sinon "adulte"
  if (age < 0 || typeof age !== "number") {
    return "invalide";
  } else if (age < 12) {
    return "enfant";
  } else if (age < 18) {
    return "adolescent";
  } else {
    return "adulte";
  }
}

function jourDeLaSemaine(n) {
  // À toi : avec un switch, 1 donne "lundi" ... 7 donne "dimanche", sinon "inconnu"
  switch (n) {
    case 1:
      return "lundi";
    case 2:
      return "mardi";
    case 3:
      return "mercredi";
    case 4:
      return "jeudi";
    case 5:
      return "vendredi";
    case 6:
      return "samedi";
    case 7:
      return "dimanche";
    default:
      return "inconnu";
  }
}

console.log(categorieAge(11)); // attendu : "enfant"
console.log(categorieAge(12)); // attendu : "adolescent"
console.log(categorieAge(17)); // attendu : "adolescent"
console.log(categorieAge(18)); // attendu : "adulte"
console.log(categorieAge(-1)); // attendu : "invalide"
console.log(categorieAge("12")); // attendu : "invalide"

console.log(jourDeLaSemaine(1)); // attendu : "lundi"
console.log(jourDeLaSemaine(7)); // attendu : "dimanche"
console.log(jourDeLaSemaine(0)); // attendu : "inconnu"
console.log(jourDeLaSemaine(8)); // attendu : "inconnu"
