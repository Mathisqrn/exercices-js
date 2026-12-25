// ============================================================
// ÉTAPE 1 : un exemple qui marche déjà. Lance-le et lis la console.
// ============================================================
$("#intro").text("Texte changé avec jQuery");
$("#intro").css("color", "teal").addClass("important");
console.log($("#intro").text());
console.log($("#intro").hasClass("important"));

$("#bouton-exemple").on("click", function () {
  $("#intro").toggle();
});

// ============================================================
// ÉTAPE 2 : modifie l'exemple ci-dessus.
// 1. Change la couleur et le texte de l'introduction.
// 2. Remplace toggle par slideToggle et clique plusieurs fois.
// 3. Écris la première ligne en JavaScript classique, avec querySelector.
// ============================================================

// ============================================================
// ÉTAPE 3 : À toi.
// Complète les fonctions. Chaque console.log doit afficher
// la valeur écrite après « attendu ». Teste ensuite les clics dans la page.
// ============================================================
function changerTitre(texte) {
  // À toi : change le texte de l'élément qui a l'id « titre »
}

function ajouterTache(texte) {
  // À toi : ajoute un <li> avec ce texte à la fin de la liste « taches »
}

function nombreTaches() {
  // À toi : retourne le nombre de <li> dans la liste « taches »
}

// À toi : au clic sur le bouton « ajouter », ajoute la valeur du champ « champ » à la liste,
// puis vide le champ

// À toi : au clic sur un <li>, ajoute ou retire la classe « faite ».
// Cela doit marcher aussi pour les tâches ajoutées plus tard (indice : on("click", "li", ...))

changerTitre("Mes tâches");
console.log($("#titre").text()); // attendu : Mes tâches
ajouterTache("Réviser jQuery");
console.log($("#taches li").last().text()); // attendu : Réviser jQuery
console.log(nombreTaches()); // attendu : 2
