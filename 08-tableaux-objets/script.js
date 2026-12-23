// ============================================================
// ÉTAPE 1 : un exemple qui marche déjà. Lance-le et lis la console.
// ============================================================
const nombres = [1, 2, 3];
const personne = { nom: "Léa", age: 17, ville: "Angers" };
console.log(nombres.map((n) => n * 10));
console.log(nombres.filter((n) => n > 1));
console.log(nombres.find((n) => n > 1));
console.log(personne.nom, personne["age"]);
nombres.push(4);
console.log(nombres);

// ============================================================
// ÉTAPE 2 : modifie l'exemple ci-dessus.
// 1. Ajoute un map qui calcule le carré de chaque nombre.
// 2. Ajoute une propriété ville à l'objet personne et affiche-la.
// 3. Après le push, affiche nombres.map(...) puis nombres : lequel a changé ?
// ============================================================
console.log(nombres.map((n) => n ** 2));
console.log(personne.ville);

// ============================================================
// ÉTAPE 3 : À toi.
// Complète les fonctions. Chaque console.log doit afficher
// la valeur écrite après « attendu ».
// Aucune fonction ne doit modifier le tableau reçu.
// ============================================================
const personnes = [
  { nom: "Léa", age: 17, ville: "Tours" },
  { nom: "Tom", age: 25, ville: "Limoges" },
  { nom: "Ines", age: 31, ville: "Tours" },
];

function noms(personnes) {
  // À toi : retourne un tableau avec le nom de chaque personne
  return personnes.map((p) => p.nom);
}

function majeurs(personnes) {
  // À toi : retourne les personnes de 18 ans ou plus
  return personnes.filter((p) => p.age >= 18);
}

function totalAges(personnes) {
  // À toi : retourne la somme des âges (0 si le tableau est vide)
  let total = 0;
  for (const personne of personnes) {
    total = total + personne.age;
  }
  return total;
}

function trouver(personnes, nom) {
  // À toi : retourne la personne qui porte ce nom, ou undefined si personne ne correspond
  return personnes.find((p) => p.nom === nom);
}

function resume(personne) {
  // À toi : retourne "<nom> (<age> ans, <ville>)", par exemple "Léa (17 ans, Tours)"
  return `${personne.nom} (${personne.age} ans, ${personne.ville})`;
}

console.log(noms(personnes)); // attendu : ["Léa", "Tom", "Ines"]

console.log(majeurs(personnes)); // attendu : [{ nom: "Tom", age: 25, ville: "Limoges" }, { nom: "Ines", age: 31, ville: "Tours" }]
console.log(personnes.length); // attendu : 3

console.log(totalAges(personnes)); // attendu : 73
console.log(totalAges([])); // attendu : 0

console.log(trouver(personnes, "Tom")); // attendu : { nom: "Tom", age: 25, ville: "Limoges" }
console.log(trouver(personnes, "Zoe")); // attendu : undefined

console.log(resume(personnes[0])); // attendu : "Léa (17 ans, Tours)"
