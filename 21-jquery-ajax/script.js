// ============================================================
// ÉTAPE 1 : un exemple qui marche déjà. Lance-le et lis la console.
// ============================================================
$.get("message.txt", function (texte) {
  console.log("Message :", texte.trim());
});

$.ajax({ url: "films.json", method: "GET", dataType: "json" })
  .done(function (films) {
    console.log("Nombre de films :", films.length);
  })
  .fail(function (requete) {
    console.log("Échec, statut :", requete.status);
  });

// ============================================================
// ÉTAPE 2 : modifie l'exemple ci-dessus.
// 1. Demande un fichier absent dans $.ajax et lis le statut.
// 2. Ajoute .always(...) avec un message affiché dans tous les cas.
// 3. Remplace $.ajax par $.getJSON, en gardant done et fail.
// ============================================================

// ============================================================
// ÉTAPE 3 : À toi.
// Complète les fonctions. Chaque console.log doit afficher
// la valeur écrite après « attendu ».
// ============================================================
function titresApres(films, annee) {
  // À toi : retourne les titres des films sortis après cette année
}

function afficherFilms(url) {
  // À toi : charge le fichier JSON avec jQuery.
  // En cas de succès, ajoute un <li> par film dans la liste « films », avec son titre,
  // et mets « Chargé » dans l'élément « etat ».
  // En cas d'échec, mets « Erreur 404 » dans « etat », avec le bon statut.
}

console.log(String(titresApres([{ titre: "Ancien", annee: 1990 }, { titre: "Récent", annee: 2020 }], 2000))); // attendu : Récent

$(document).one("ajaxStop", function () {
  // Ce bloc s'exécute quand toutes les requêtes du départ sont terminées.
  $("#films").empty();
  afficherFilms("films.json");
  $(document).one("ajaxStop", function () {
    console.log("Films affichés :", $("#films li").length); // attendu : Films affichés : 3
    console.log("État :", $("#etat").text()); // attendu : État : Chargé
    afficherFilms("absent.json");
    $(document).one("ajaxStop", function () {
      console.log("Après l'échec :", $("#etat").text()); // attendu : Après l'échec : Erreur 404
    });
  });
});
