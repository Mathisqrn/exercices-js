// ============================================================
// ÉTAPE 1 : un exemple qui marche déjà. Lance-le et lis le terminal.
// ============================================================
const fs = require("node:fs");

console.log("Version de Node :", process.version);
console.log("Arguments reçus :", process.argv.slice(2));

const contenu = fs.readFileSync(__dirname + "/gares.txt", "utf8");
console.log(contenu.trim().split("\n"));

// ============================================================
// ÉTAPE 2 : modifie l'exemple ci-dessus.
// 1. Lance node script.js Tours Paris et regarde les arguments.
// 2. Ajoute une gare dans gares.txt et relance, puis retire-la.
// 3. Écris document.title dans le script, lis l'erreur, puis retire la ligne.
// ============================================================

// ============================================================
// ÉTAPE 3 : À toi.
// Complète les fonctions. Chaque console.log doit afficher
// la valeur écrite après « attendu ».
// ============================================================
function lireGares(chemin) {
  // À toi : lis le fichier et retourne un tableau avec une gare par case
}

function chercher(gares, debut) {
  // À toi : retourne les gares qui commencent par ce texte, sans tenir compte des majuscules
}

module.exports = { lireGares, chercher };

const gares = lireGares(__dirname + "/gares.txt") ?? [];
console.log("Nombre :", gares.length); // attendu : Nombre : 4
console.log("Trouvées :", String(chercher(gares, "saint"))); // attendu : Trouvées : Saint-Pierre-des-Corps,Saint-Avertin
