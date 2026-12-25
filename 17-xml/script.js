// ============================================================
// ÉTAPE 1 : un exemple qui marche déjà. Lance-le et lis la console.
// ============================================================
const requete = new XMLHttpRequest();
requete.open("GET", "recettes.xml");
requete.onload = function () {
  const xml = requete.responseXML;
  const recettes = xml.getElementsByTagName("recette");
  console.log("Nombre de recettes :", recettes.length);

  const premiere = recettes[0];
  console.log(premiere.getElementsByTagName("nom")[0].textContent);
  console.log(premiere.getAttribute("niveau"));
};
requete.send();

// ============================================================
// ÉTAPE 2 : modifie l'exemple ci-dessus.
// 1. Affiche le nom et la durée de la deuxième recette.
// 2. Ajoute une recette dans recettes.xml et recharge.
// 3. Oublie une balise fermante dans recettes.xml, observe, puis répare.
// ============================================================

// ============================================================
// ÉTAPE 3 : À toi.
// Complète les fonctions. Chaque console.log doit afficher
// la valeur écrite après « attendu ».
// L'ordre des lignes peut changer : les requêtes répondent quand elles sont prêtes.
// ============================================================
function noms(xml) {
  // À toi : retourne un tableau avec le nom de chaque recette
}

function dureeTotale(xml) {
  // À toi : retourne la somme des durées (attention : textContent donne du texte)
}

function niveauDe(xml, nom) {
  // À toi : retourne l'attribut niveau de la recette qui porte ce nom, ou null si elle n'existe pas
}

const requeteXml = new XMLHttpRequest();
requeteXml.open("GET", "recettes.xml");
requeteXml.onload = function () {
  const xml = requeteXml.responseXML;
  console.log("Noms :", String(noms(xml))); // attendu : Noms : Crêpes,Soupe,Tarte
  console.log("Durée totale :", dureeTotale(xml)); // attendu : Durée totale : 95
  console.log("Niveau :", niveauDe(xml, "Tarte")); // attendu : Niveau : moyen
  console.log("Absente :", niveauDe(xml, "Pizza")); // attendu : Absente : null
};
requeteXml.send();
