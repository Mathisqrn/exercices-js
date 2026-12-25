// ============================================================
// ÉTAPE 1 : un exemple qui marche déjà. Lance-le et lis la console.
// ============================================================
const requete = new XMLHttpRequest();
console.log("État au départ :", requete.readyState);

requete.onreadystatechange = function () {
  console.log("Nouvel état :", requete.readyState);
  if (requete.readyState === 4) {
    console.log("Statut HTTP :", requete.status);
  }
};

requete.open("GET", "bonjour.txt");
requete.send();

// ============================================================
// ÉTAPE 2 : modifie l'exemple ci-dessus.
// 1. Demande un fichier qui n'existe pas et lis le statut.
// 2. Affiche responseText seulement si l'état vaut 4 et le statut 200.
// 3. Ouvre l'onglet Réseau (F12) et retrouve la requête et son statut.
// ============================================================

// ============================================================
// ÉTAPE 3 : À toi.
// Complète les fonctions. Chaque console.log doit afficher
// la valeur écrite après « attendu ».
// L'ordre des lignes peut changer : les requêtes répondent quand elles sont prêtes.
// ============================================================
function nomEtat(etat) {
  // À toi : retourne le nom de l'état
  // 0 : "non initialisée", 1 : "ouverte", 2 : "en-têtes reçus", 3 : "chargement", 4 : "terminée"
}

function messageStatut(statut) {
  // À toi : 200 donne "Succès", 404 donne "Page introuvable", 500 donne "Erreur du serveur"
  // Tout autre nombre donne "Statut inconnu"
}

function verifier(url, suite) {
  // À toi : envoie une requête GET avec onreadystatechange.
  // Quand elle est terminée, appelle suite(...) avec le message qui correspond au statut.
}

console.log(nomEtat(0)); // attendu : non initialisée
console.log(nomEtat(4)); // attendu : terminée
console.log(messageStatut(500)); // attendu : Erreur du serveur
console.log(messageStatut(302)); // attendu : Statut inconnu

verifier("bonjour.txt", function (message) {
  console.log("bonjour.txt :", message); // attendu : bonjour.txt : Succès
});
verifier("absent.txt", function (message) {
  console.log("absent.txt :", message); // attendu : absent.txt : Page introuvable
});
