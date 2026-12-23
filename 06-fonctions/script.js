// ============================================================
// ÉTAPE 1 : un exemple qui marche déjà. Lance-le et lis la console.
// ============================================================
function doubler(x) {
  return x * 2;
}
function bonjour(nom) {
  return "Bonjour " + nom;
}
console.log(doubler(4));
console.log(bonjour("Léa"));

// ============================================================
// ÉTAPE 2 : modifie l'exemple ci-dessus.
// 1. Écris une fonction triple sur le même modèle que doubler et affiche triple(5).
// 2. La dernière ligne de l'exemple affiche "undefined" en plus de "Bonjour Léa".
//    Pourquoi ? Que manque-t-il dans la fonction bonjour ?
// ============================================================
function tripler(x) {
  return x * 3;
}

console.log(tripler(4));
// il fallait changer le console.log par un return pour pas qu'il soit deux fois.

// ============================================================
// ÉTAPE 3 : À toi.
// Complète les fonctions. Chaque console.log doit afficher
// la valeur écrite après « attendu ».
// ============================================================
function moyenne(notes) {
  // À toi : retourne la moyenne des notes (0 si le tableau est vide)
  if (notes.length == 0) {
    return 0;
  }
  let moyenneNotes = 0;
  for (const note of notes) {
    moyenneNotes = moyenneNotes + note;
  }
  moyenneNotes = moyenneNotes / notes.length;
  return moyenneNotes;
}

function maxDe(a, b, c) {
  // À toi : retourne le plus grand des trois nombres, sans utiliser Math.max
  let max = 0;
  if (a >= b && a >= c) {
    max = a;
  } else if (b >= a && b >= c) {
    max = b;
  } else {
    max = c;
  }
  return max;
}

function saluer(nom = "inconnu") {
  // À toi : retourne "Bonjour <nom>". Sans argument, utilise "inconnu"
  // grâce à un paramètre par défaut.
  return `Bonjour ${nom}`;
}

console.log(moyenne([10, 20])); // attendu : 15
console.log(moyenne([12])); // attendu : 12
console.log(moyenne([])); // attendu : 0

console.log(maxDe(1, 5, 3)); // attendu : 5
console.log(maxDe(-1, -5, -3)); // attendu : -1

console.log(saluer("Mathis")); // attendu : "Bonjour Mathis"
console.log(saluer()); // attendu : "Bonjour inconnu"
