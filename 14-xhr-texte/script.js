// ============================================================
// ÉTAPE 1 : un exemple qui marche déjà. Lance-le et lis la console.
// ============================================================
const requete = new XMLHttpRequest();
requete.open("GET", "message.txt");
requete.onload = function () {
  console.log("Réponse reçue :", requete.responseText);
};
requete.send();
console.log("Requête envoyée, la page continue.");

// ============================================================
// ÉTAPE 2 : modifie l'exemple ci-dessus.
// 1. Change le texte de message.txt et recharge la page.
// 2. Quelle ligne s'affiche en premier ? Écris pourquoi en commentaire.
// 3. Dans onload, affiche aussi le nombre de caractères reçus.
// ============================================================

// ============================================================
// ÉTAPE 3 : À toi.
// Complète les fonctions. Chaque console.log doit afficher
// la valeur écrite après « attendu ».
// L'ordre des lignes peut changer : les requêtes répondent quand elles sont prêtes.
// ============================================================
function charger(url, suite) {
  // À toi : envoie une requête GET vers url.
  // Quand la réponse arrive, appelle suite(...) avec le texte reçu.
}

function compterLignes(texte) {
  // À toi : retourne le nombre de lignes qui ne sont pas vides (indice : split et trim)
}

function afficher(texte) {
  // À toi : mets le texte dans l'élément qui a l'id « zone »
}

charger("villes.txt", function (texte) {
  console.log("Lignes :", compterLignes(texte)); // attendu : Lignes : 3
  afficher(texte);
  console.log("Zone remplie :", document.querySelector("#zone").textContent.startsWith("Tours")); // attendu : Zone remplie : true
});

charger("message.txt", function (texte) {
  console.log("Message :", texte.trim()); // attendu : Message : Bonjour depuis le serveur
});
