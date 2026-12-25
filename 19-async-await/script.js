// ============================================================
// ÉTAPE 1 : un exemple qui marche déjà. Lance-le et lis la console.
// ============================================================
async function lireJoueur(url) {
  const reponse = await fetch(url);
  if (!reponse.ok) {
    throw new Error(`Statut ${reponse.status}`);
  }
  return reponse.json();
}

async function demarrer() {
  try {
    const joueur = await lireJoueur("joueur-1.json");
    console.log("Joueur :", joueur.nom);
    await lireJoueur("absent.json");
    console.log("Cette ligne n'est jamais affichée.");
  } catch (erreur) {
    console.log("Erreur attrapée :", erreur.message);
  } finally {
    console.log("Fin du chargement.");
  }
}

demarrer();

// ============================================================
// ÉTAPE 2 : modifie l'exemple ci-dessus.
// 1. Remplace absent.json par joueur-2.json : quelles lignes s'affichent ?
// 2. Retire le premier await de demarrer et observe la valeur de joueur.nom.
// 3. Remets await, puis change le message de l'erreur.
// ============================================================

// ============================================================
// ÉTAPE 3 : À toi.
// Complète les fonctions. Chaque console.log doit afficher
// la valeur écrite après « attendu ».
// L'ordre des lignes peut changer : les requêtes répondent quand elles sont prêtes.
// ============================================================
async function chargerJson(url) {
  // À toi : charge le fichier et retourne les données.
  // Si la réponse n'est pas ok, lance une erreur « Chargement impossible (404) », avec le bon statut.
}

async function nomOuInconnu(url) {
  // À toi : retourne le nom du joueur, ou "Inconnu" si le chargement échoue (indice : try et catch)
}

async function totalPoints(urls) {
  // À toi : charge chaque fichier de la liste et retourne la somme des points
}

async function verifier() {
  console.log("Nom :", await nomOuInconnu("joueur-1.json")); // attendu : Nom : Maya
  console.log("Nom absent :", await nomOuInconnu("absent.json")); // attendu : Nom absent : Inconnu
  console.log("Total :", await totalPoints(["joueur-1.json", "joueur-2.json"])); // attendu : Total : 42
  try {
    await chargerJson("absent.json");
    console.log("Aucune erreur lancée");
  } catch (erreur) {
    console.log(erreur.message); // attendu : Chargement impossible (404)
  }
}

verifier();
