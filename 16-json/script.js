// ============================================================
// ÉTAPE 1 : un exemple qui marche déjà. Lance-le et lis la console.
// ============================================================
const texte = '{ "titre": "Balade", "duree": 3 }';
const chanson = JSON.parse(texte);
console.log(typeof texte, typeof chanson);
console.log(chanson.titre);
console.log(JSON.stringify(chanson));

const requete = new XMLHttpRequest();
requete.open("GET", "velos.json");
requete.onload = function () {
  const velos = JSON.parse(requete.responseText);
  console.log("Premier vélo :", velos[0].nom);
};
requete.send();

// ============================================================
// ÉTAPE 2 : modifie l'exemple ci-dessus.
// 1. Ajoute un vélo dans velos.json et affiche le nombre de vélos.
// 2. Affiche le prix du dernier vélo.
// 3. Retire un guillemet dans velos.json, lis l'erreur, puis remets-le.
// ============================================================

// ============================================================
// ÉTAPE 3 : À toi.
// Complète les fonctions. Chaque console.log doit afficher
// la valeur écrite après « attendu ».
// L'ordre des lignes peut changer : les requêtes répondent quand elles sont prêtes.
// ============================================================
function chargerJson(url, suite) {
  // À toi : envoie une requête GET.
  // Si le statut est 200, appelle suite(...) avec les données converties en JavaScript.
}

function nomsMoinsChers(velos, max) {
  // À toi : retourne les noms des vélos dont le prix est inférieur ou égal à max
}

function afficherListe(noms) {
  // À toi : ajoute un <li> par nom dans la liste qui a l'id « liste »
  // (indice : createElement, textContent et append)
}

chargerJson("velos.json", function (velos) {
  const noms = nomsMoinsChers(velos, 300);
  console.log("Moins chers :", noms.join(", ")); // attendu : Moins chers : Mistral, Brume
  afficherListe(noms);
  console.log("Éléments dans la page :", document.querySelectorAll("#liste li").length); // attendu : Éléments dans la page : 2
});
