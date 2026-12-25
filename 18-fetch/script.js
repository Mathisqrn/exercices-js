// ============================================================
// ÉTAPE 1 : un exemple qui marche déjà. Lance-le et lis la console.
// ============================================================
fetch("message.txt")
  .then(function (reponse) {
    console.log("Statut :", reponse.status, "ok :", reponse.ok);
    return reponse.text();
  })
  .then(function (texte) {
    console.log("Texte :", texte.trim());
  });

fetch("meteo.json")
  .then((reponse) => reponse.json())
  .then((meteo) => console.log("Ville :", meteo.ville));

// ============================================================
// ÉTAPE 2 : modifie l'exemple ci-dessus.
// 1. Affiche aussi la température de meteo.json.
// 2. Demande un fichier absent et regarde status et ok.
// 3. Retire le mot return du premier then et explique l'erreur.
// ============================================================

// ============================================================
// ÉTAPE 3 : À toi.
// Complète les fonctions. Chaque console.log doit afficher
// la valeur écrite après « attendu ».
// L'ordre des lignes peut changer : les requêtes répondent quand elles sont prêtes.
// ============================================================
function lireTexte(url) {
  // À toi : retourne une promesse qui donne le texte du fichier, sans espaces autour
  return Promise.resolve(null); // remplace cette ligne
}

function lireTemperature(url) {
  // À toi : retourne une promesse qui donne la température du fichier JSON
  return Promise.resolve(null); // remplace cette ligne
}

function existe(url) {
  // À toi : retourne une promesse qui donne true si le fichier existe, false sinon (indice : ok)
  return Promise.resolve(null); // remplace cette ligne
}

lireTexte("message.txt").then((texte) => {
  console.log("Texte lu :", texte); // attendu : Texte lu : Il fait beau à Tours
});
lireTemperature("meteo.json").then((temperature) => {
  console.log("Température :", temperature); // attendu : Température : 14
});
existe("meteo.json").then((resultat) => {
  console.log("meteo.json existe :", resultat); // attendu : meteo.json existe : true
});
existe("absent.json").then((resultat) => {
  console.log("absent.json existe :", resultat); // attendu : absent.json existe : false
});
