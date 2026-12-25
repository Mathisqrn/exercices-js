// ============================================================
// Lance ce fichier avec : node serveur.js
// Puis ouvre http://localhost:3000 dans le navigateur.
// Pour arrêter : Ctrl + C. Après une modification, il faut relancer.
// ============================================================
const http = require("node:http");

const serveur = http.createServer(function (requete, reponse) {
  const adresse = new URL(requete.url, "http://localhost:3000");
  console.log(requete.method, adresse.pathname);

  // Exemple qui marche déjà
  if (adresse.pathname === "/") {
    reponse.setHeader("Content-Type", "text/plain; charset=utf-8");
    reponse.end("Accueil");
    return;
  }

  // À toi 1 : /bonjour?nom=Tom répond « Bonjour Tom », et « Bonjour inconnu » sans nom
  // (indice : adresse.searchParams.get)

  // À toi 2 : /api/gares répond avec les gares de gares.txt au format JSON,
  // avec le Content-Type application/json; charset=utf-8

  // À toi 3 : pour toute autre adresse, réponds avec le statut 404 et le texte « Page introuvable »
  reponse.statusCode = 200;
  reponse.setHeader("Content-Type", "text/plain; charset=utf-8");
  reponse.end("Page à compléter");
});

serveur.listen(3000, function () {
  console.log("Serveur prêt : http://localhost:3000");
});
