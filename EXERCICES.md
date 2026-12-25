# Exercices

Chaque section donne la consigne, le critère de réussite et quatre questions de cours (QCM). Les réponses sont repliées sous chaque série de questions : j'essaie d'abord, je déplie ensuite.

**Comment lire `attendu`.** Dans la zone « À toi » de chaque `script.js`, chaque `console.log` est suivi d'un commentaire `// attendu : ...`. La valeur y est écrite comme en JavaScript : les textes entre guillemets, les tableaux entre crochets. La console du navigateur affiche les textes sans guillemets, et ajoute la taille devant un tableau, par exemple `(3) ['Léa', 'Tom', 'Ines']`. C'est normal.

<!-- Les sections d'exercices sont ajoutées ci-dessous -->

## 01 - Variables, let/const, portée, template literals (10 min)

**Consigne**

1. Ouvre `01-variables/index.html` avec Live Server, ouvre la console (F12), lance la page et lis le code de l'ÉTAPE 1 en regardant ce qui s'affiche.
2. ÉTAPE 2 : modifie l'exemple (change les valeurs, ajoute une variable, provoque l'erreur de `const`).
3. ÉTAPE 3 : complète `phrase(prenom, age)` avec un template literal et `aireRectangle(largeur, hauteur)`.

**Critère de réussite** : chaque `console.log` de la zone « À toi » affiche la valeur indiquée après `attendu`.

**Questions de cours**

1. Que se passe-t-il quand on réassigne une variable déclarée avec `const` ?
   - a) la valeur change normalement
   - b) une `TypeError` est levée
   - c) la valeur est ignorée sans erreur
2. Après `{ let x = 1; }`, que donne `console.log(x)` en dehors du bloc ?
   - a) `1`
   - b) `undefined`
   - c) une `ReferenceError`
3. Quelle écriture insère la variable `prenom` dans une chaîne ?
   - a) `"Bonjour ${prenom}"`
   - b) `` `Bonjour ${prenom}` ``
   - c) `'Bonjour {prenom}'`
4. Que fait `const tab = []; tab.push(1);` ?
   - a) ça fonctionne : `const` interdit de réaffecter la variable, pas de modifier son contenu
   - b) une `TypeError`
   - c) ça ne fonctionne qu'avec `let`

<details>
<summary>Réponses</summary>

1. **b** : `const` interdit la réaffectation, JavaScript lève une `TypeError`.
2. **c** : une variable `let` n'existe que dans son bloc.
3. **b** : les backticks avec `${...}` (template literal). Entre guillemets, le texte reste tel quel.
4. **a** : `tab` pointe toujours vers le même tableau, seul son contenu change.

</details>

## 02 - Types et transtypage (10 min)

**Consigne**

1. Ouvre `02-types/index.html` avec Live Server, ouvre la console (F12), lance la page et lis le code de l'ÉTAPE 1 en regardant ce qui s'affiche.
2. ÉTAPE 2 : essaie `typeof` sur d'autres valeurs (`null`, `[]`, `{}`) et des conversions (`Number("abc")`).
3. ÉTAPE 3 : complète `typeDe(valeur)` et `enNombre(texte)`.

**Critère de réussite** : chaque `console.log` de la zone « À toi » affiche la valeur indiquée après `attendu`.

**Questions de cours**

1. Que donne `typeof null` ?
   - a) `"null"`
   - b) `"object"`
   - c) `"undefined"`
2. Que vaut `"5" + 3` ?
   - a) `"53"`
   - b) `8`
   - c) `NaN`
3. Comment savoir si une valeur est un tableau ?
   - a) `typeof valeur === "array"`
   - b) `valeur === Array`
   - c) `Array.isArray(valeur)`
4. Que donne `Number("abc")` ?
   - a) `0`
   - b) `NaN`
   - c) une erreur

<details>
<summary>Réponses</summary>

1. **b** : c'est un défaut historique du langage, `null` est de type `"object"`.
2. **a** : avec une chaîne, `+` concatène, le nombre est converti en texte.
3. **c** : `typeof []` donne aussi `"object"`, d'où `Array.isArray`.
4. **b** : la conversion échoue sans erreur et renvoie `NaN`.

</details>

## 03 - Comparaisons == et === (10 min)

**Consigne**

1. Ouvre `03-comparaisons/index.html` avec Live Server, ouvre la console (F12), lance la page et lis le code de l'ÉTAPE 1 en regardant ce qui s'affiche.
2. ÉTAPE 2 : devine le résultat de quelques comparaisons surprenantes (`"1" == 1`, `NaN == NaN`, `[] == false`), puis vérifie dans la console.
3. ÉTAPE 3 : complète `sontEgaux(a, b)`, `filtrerFalsy(liste)` et `valeurAbsente(v)`.

**Critère de réussite** : chaque `console.log` de la zone « À toi » affiche la valeur indiquée après `attendu`.

**Questions de cours**

1. Que donnent `0 == ""` et `0 === ""` ?
   - a) `true` et `true`
   - b) `true` et `false`
   - c) `false` et `false`
2. Que donnent `null == undefined` et `null === undefined` ?
   - a) `false` et `false`
   - b) `true` et `true`
   - c) `true` et `false`
3. Que donne `NaN === NaN` ?
   - a) `false`, on teste avec `Number.isNaN`
   - b) `true`
   - c) une erreur
4. Quelle liste contient uniquement des valeurs fausses ?
   - a) `[]`, `""`, `null`
   - b) `false`, `0`, `""`, `null`, `undefined`, `NaN`
   - c) `"0"`, `0`, `false`

<details>
<summary>Réponses</summary>

1. **b** : `==` convertit les types avant de comparer, `===` non. Pense à utiliser `===` par défaut.
2. **c** : `==` considère `null` et `undefined` comme égaux, pas `===`.
3. **a** : `NaN` n'est égal à rien, pas même à lui-même.
4. **b** : ce sont les six valeurs fausses. `[]` et `"0"` sont des valeurs vraies.

</details>

## 04 - Conditions (15 min)

**Consigne**

1. Ouvre `04-conditions/index.html` avec Live Server, ouvre la console (F12), lance la page et lis le code de l'ÉTAPE 1 en regardant ce qui s'affiche.
2. ÉTAPE 2 : change la température pour voir chaque branche du `if`, puis ajoute une branche `"glacial"`.
3. ÉTAPE 3 : complète `categorieAge(age)` et `jourDeLaSemaine(n)` (avec un `switch`).

**Critère de réussite** : chaque `console.log` de la zone « À toi » affiche la valeur indiquée après `attendu`.

**Questions de cours**

1. Dans une suite `if / else if / else`, que se passe-t-il si plusieurs conditions sont vraies ?
   - a) toutes les branches vraies s'exécutent
   - b) seule la première branche vraie s'exécute
   - c) seule la dernière branche vraie s'exécute
2. Que se passe-t-il à la fin d'un `case` de `switch` écrit sans `break` ?
   - a) l'exécution continue dans le `case` suivant
   - b) le `switch` s'arrête toujours
   - c) une erreur est levée
3. Que vaut `15 >= 18 ? "adulte" : "mineur"` ?
   - a) `"adulte"`
   - b) `true`
   - c) `"mineur"`
4. Que vaut `0 || "x"` ?
   - a) `0`
   - b) `"x"`
   - c) `true`

<details>
<summary>Réponses</summary>

1. **b** : dès qu'une condition est vraie, les suivantes ne sont plus testées. L'ordre des conditions compte.
2. **a** : c'est le « fall through », d'où l'importance du `break`.
3. **c** : le ternaire `condition ? a : b` renvoie `a` si la condition est vraie, sinon `b`.
4. **b** : `||` renvoie le premier opérande vrai, et `0` est faux.

</details>

## 05 - Boucles (15 min)

**Consigne**

1. Ouvre `05-boucles/index.html` avec Live Server, ouvre la console (F12), lance la page et lis le code de l'ÉTAPE 1 en regardant ce qui s'affiche.
2. ÉTAPE 2 : change le nombre de tours du `for` et ajoute une boucle `for...of` sur les lettres de `"abc"`.
3. ÉTAPE 3 : complète `somme(n)`, `table(n)` et `compterVoyelles(texte)`.

**Critère de réussite** : chaque `console.log` de la zone « À toi » affiche la valeur indiquée après `attendu`.

**Questions de cours**

1. Que reçoit `x` à chaque tour de `for (const x in ["a", "b"])` ?
   - a) `0` puis `1` (des nombres)
   - b) `"a"` puis `"b"`
   - c) `"0"` puis `"1"` (des chaînes)
2. Que se passe-t-il avec `while (i < 3) { ... }` si on ne modifie jamais `i` dans la boucle ?
   - a) elle s'arrête après 3 tours
   - b) elle ne s'arrête jamais
   - c) elle ne s'exécute pas
3. Quelle est la différence entre `break` et `continue` ?
   - a) `break` sort de la boucle, `continue` passe au tour suivant
   - b) `break` passe au tour suivant, `continue` sort de la boucle
   - c) il n'y en a pas
4. Combien de tours fait `for (let i = 0; i < 3; i++)` ?
   - a) 2
   - b) 3
   - c) 4

<details>
<summary>Réponses</summary>

1. **c** : `for...in` parcourt les indices (des chaînes). Pour les valeurs, on utilise `for...of`.
2. **b** : c'est une boucle infinie, la condition reste toujours vraie.
3. **a** : `break` arrête toute la boucle, `continue` saute juste la fin du tour en cours.
4. **b** : `i` vaut 0, 1 puis 2, et la boucle s'arrête quand `i` atteint 3.

</details>

## 06 - Fonctions (15 min)

**Consigne**

1. Ouvre `06-fonctions/index.html` avec Live Server, ouvre la console (F12), lance la page et lis le code de l'ÉTAPE 1 en regardant ce qui s'affiche.
2. ÉTAPE 2 : écris une fonction `triple` sur le modèle de `doubler` et explique pourquoi `bonjour` affiche aussi `undefined`.
3. ÉTAPE 3 : complète `moyenne(notes)`, `maxDe(a, b, c)` (sans `Math.max`) et `saluer(nom)` (avec un paramètre par défaut).

**Critère de réussite** : chaque `console.log` de la zone « À toi » affiche la valeur indiquée après `attendu`.

**Questions de cours**

1. Peut-on appeler `f()` avant la ligne `function f() { ... }` ?
   - a) non, c'est une `ReferenceError`
   - b) oui, les déclarations de fonction sont remontées
   - c) oui, mais seulement si `f` est déclarée avec `const`
2. Que retourne une fonction qui n'a pas de `return` ?
   - a) `undefined`
   - b) `null`
   - c) `0`
3. Comment écrit-on un paramètre avec une valeur par défaut ?
   - a) `function f(x == 1)`
   - b) `function f(x := 1)`
   - c) `function f(x = 1)`
4. Une variable déclarée avec `let` dans une fonction est-elle utilisable en dehors de cette fonction ?
   - a) oui, partout dans le fichier
   - b) non, une `ReferenceError` est levée
   - c) oui, mais seulement si elle est déclarée avec `const`

<details>
<summary>Réponses</summary>

1. **b** : une déclaration `function f() {}` est remontée. Une fonction rangée dans une `const` ne peut pas être appelée avant sa ligne (`ReferenceError`).
2. **a** : sans `return`, le résultat est `undefined`.
3. **c** : on écrit `= valeur` dans la liste des paramètres.
4. **b** : la variable n'existe que dans sa fonction (portée locale).

</details>

## 07 - Fonctions fléchées (15 min)

**Consigne**

1. Ouvre `07-fonctions-flechees/index.html` avec Live Server, ouvre la console (F12), lance la page et lis le code de l'ÉTAPE 1 en regardant ce qui s'affiche.
2. ÉTAPE 2 : écris une fonction fléchée `triple` sans accolades, puis une autre avec accolades et `return`.
3. ÉTAPE 3 : complète `carre`, `estPair`, `mettreEnMajuscules` et `appliquer(valeur, fonction)`, toutes en fonctions fléchées.

**Critère de réussite** : chaque `console.log` de la zone « À toi » affiche la valeur indiquée après `attendu`.

**Questions de cours**

1. Que retourne `x => x * 2` appelée avec `4` ?
   - a) `8`, le résultat est retourné sans écrire `return`
   - b) `undefined`, il manque `return`
   - c) une erreur de syntaxe
2. Que retourne `(x) => { x * 2 }` appelée avec `4` ?
   - a) `8`
   - b) `undefined`
   - c) une erreur de syntaxe
3. Qu'est-ce qu'un callback ?
   - a) une variable globale
   - b) une fonction qui s'exécute deux fois
   - c) une fonction passée en argument à une autre fonction
4. Les parenthèses autour du paramètre d'une fonction fléchée à un seul paramètre sont-elles obligatoires ?
   - a) oui, toujours
   - b) non, `x => x * 2` est valide
   - c) non, elles sont interdites

<details>
<summary>Réponses</summary>

1. **a** : sans accolades, la valeur de l'expression est retournée automatiquement.
2. **b** : avec des accolades, il faut écrire `return` soi-même.
3. **c** : comme dans `addEventListener("click", fonction)` ou `setTimeout(fonction, 1000)`. Tu en verras beaucoup dans le bloc DOM.
4. **b** : elles deviennent obligatoires à partir de deux paramètres, `(a, b) => a + b`, ou sans paramètre.

</details>

## 08 - Tableaux et objets (20 min)

**Consigne**

1. Ouvre `08-tableaux-objets/index.html` avec Live Server, ouvre la console (F12), lance la page et lis le code de l'ÉTAPE 1 en regardant ce qui s'affiche.
2. ÉTAPE 2 : ajoute un `map` qui calcule le carré de chaque nombre, une propriété `ville` à `personne`, et compare `map` et `push`.
3. ÉTAPE 3 : complète `noms`, `majeurs`, `totalAges`, `trouver` et `resume`, sans modifier le tableau reçu.

**Critère de réussite** : chaque `console.log` de la zone « À toi » affiche la valeur indiquée après `attendu`.

**Questions de cours**

1. Quelle méthode retourne toujours un tableau de la même taille que l'original ?
   - a) `filter`
   - b) `map`
   - c) `find`
2. Que retourne `[1, 2, 3].find(n => n > 5)` ?
   - a) `undefined`
   - b) `[]`
   - c) `-1`
3. Que donnent `personne.nom` et `personne["nom"]` ?
   - a) seul le premier fonctionne
   - b) le même résultat
   - c) seul le second fonctionne
4. Quelle méthode modifie le tableau d'origine ?
   - a) `map`
   - b) `filter`
   - c) `push`

<details>
<summary>Réponses</summary>

1. **b** : `map` transforme chaque élément, `filter` peut en retirer.
2. **a** : `find` renvoie `undefined` quand rien ne correspond (`findIndex` renvoie `-1`).
3. **b** : les deux écritures sont équivalentes. Les crochets servent quand le nom de la propriété est dans une variable.
4. **c** : `push` modifie le tableau, `map` et `filter` en créent un nouveau.

</details>

## 14 - XHR sur du texte (20 min)

**Consigne**

1. Ouvre `14-xhr-texte/index.html` avec Live Server, ouvre la console (F12), lance la page et lis le code de l'ÉTAPE 1 en regardant ce qui s'affiche.
2. ÉTAPE 2 : change le fichier texte, puis observe l'ordre des messages.
3. ÉTAPE 3 : complète `charger`, `compterLignes` et `afficher`. Si rien ne s'affiche, commence par `charger`.

**Critère de réussite** : chaque `console.log` de la zone « À toi » affiche la valeur indiquée après `attendu`.

**Questions de cours**

1. Que veut dire « asynchrone » ?
   - a) la page attend la réponse
   - b) le code continue sans attendre la réponse
   - c) la requête est plus rapide
2. Quelle méthode envoie vraiment la requête ?
   - a) open
   - b) onload
   - c) send
3. Où lit-on le texte reçu ?
   - a) responseText
   - b) innerHTML
   - c) status
4. Pourquoi utiliser Live Server ?
   - a) pour colorer le code
   - b) pour servir les fichiers en HTTP
   - c) pour installer AJAX

<details>
<summary>Réponses</summary>

1. **b** : la fonction `onload` est appelée plus tard, quand la réponse est là.
2. **c** : `open` prépare la requête, `send` l'envoie.
3. **a** : `responseText` contient la réponse sous forme de chaîne.
4. **b** : ouverte en double-clic (`file://`), la page n'a pas le droit de charger les autres fichiers.

</details>

## 15 - readyState et status (20 min)

**Consigne**

1. Ouvre `15-readystate-status/index.html` avec Live Server, ouvre la console (F12), lance la page et lis le code de l'ÉTAPE 1 en regardant ce qui s'affiche.
2. ÉTAPE 2 : provoque un statut 404, puis vérifie l'état et le statut avant de lire la réponse.
3. ÉTAPE 3 : complète `nomEtat`, `messageStatut` et `verifier`. La ligne rouge de la console pour `absent.txt` est normale.

**Critère de réussite** : chaque `console.log` de la zone « À toi » affiche la valeur indiquée après `attendu`.

**Questions de cours**

1. Que signifie `readyState === 4` ?
   - a) la requête a réussi
   - b) la requête est terminée
   - c) la requête est ouverte
2. Quel statut indique que la page n'existe pas ?
   - a) 200
   - b) 500
   - c) 404
3. Que signale un statut 500 ?
   - a) une erreur du serveur
   - b) une page introuvable
   - c) un succès
4. Quelle condition faut-il avant d'utiliser la réponse ?
   - a) readyState === 1
   - b) readyState === 4 et status === 200
   - c) status === 4

<details>
<summary>Réponses</summary>

1. **b** : terminée ne veut pas dire réussie : il faut aussi regarder `status`.
2. **c** : les statuts 4xx signalent une erreur dans la demande.
3. **a** : les statuts 5xx viennent d'un problème côté serveur.
4. **b** : la requête doit être terminée et réussie.

</details>

## 16 - JSON (20 min)

**Consigne**

1. Ouvre `16-json/index.html` avec Live Server, ouvre la console (F12), lance la page et lis le code de l'ÉTAPE 1 en regardant ce qui s'affiche.
2. ÉTAPE 2 : ajoute un vélo, puis provoque une erreur de format. Remets ensuite les trois vélos de départ.
3. ÉTAPE 3 : complète `chargerJson`, `nomsMoinsChers` et `afficherListe`.

**Critère de réussite** : chaque `console.log` de la zone « À toi » affiche la valeur indiquée après `attendu`.

**Questions de cours**

1. Que fait `JSON.parse` ?
   - a) transforme un objet en texte
   - b) transforme un texte JSON en valeur JavaScript
   - c) charge un fichier
2. Quelle ligne est du JSON valide ?
   - a) { nom: "Léa" }
   - b) { 'nom': 'Léa' }
   - c) { "nom": "Léa" }
3. Que se passe-t-il si le texte n'est pas du JSON valide ?
   - a) JSON.parse lance une erreur
   - b) on obtient null
   - c) on obtient un tableau vide
4. Pourquoi préférer `textContent` à `innerHTML` pour afficher une donnée reçue ?
   - a) c'est plus court
   - b) les balises reçues ne sont pas interprétées
   - c) le texte est en gras

<details>
<summary>Réponses</summary>

1. **b** : `JSON.stringify` fait l'inverse.
2. **c** : en JSON, les clés et les textes prennent des guillemets doubles.
3. **a** : c'est une `SyntaxError`.
4. **b** : cela évite d'exécuter du code injecté dans les données.

</details>

## 17 - XML (20 min)

**Consigne**

1. Ouvre `17-xml/index.html` avec Live Server, ouvre la console (F12), lance la page et lis le code de l'ÉTAPE 1 en regardant ce qui s'affiche.
2. ÉTAPE 2 : lis une autre recette, puis casse et répare le fichier XML. Remets ensuite les trois recettes de départ.
3. ÉTAPE 3 : complète `noms`, `dureeTotale` et `niveauDe`.

**Critère de réussite** : chaque `console.log` de la zone « À toi » affiche la valeur indiquée après `attendu`.

**Questions de cours**

1. Quelle propriété donne le document XML reçu ?
   - a) responseText
   - b) responseXML
   - c) responseJSON
2. Comment lire l'attribut `niveau` ?
   - a) element.niveau
   - b) element.textContent
   - c) element.getAttribute("niveau")
3. Que renvoie `getElementsByTagName` ?
   - a) une collection d'éléments
   - b) un seul élément
   - c) un texte
4. Quelle règle s'applique au XML ?
   - a) les balises sont facultatives
   - b) chaque balise ouverte doit être fermée
   - c) les clés sont entre guillemets

<details>
<summary>Réponses</summary>

1. **b** : on peut ensuite le parcourir comme le DOM.
2. **c** : `textContent` lit le texte placé entre les balises.
3. **a** : même avec un seul résultat, il faut prendre la case `[0]`.
4. **b** : il faut aussi un seul élément racine.

</details>

## 18 - fetch (20 min)

**Consigne**

1. Ouvre `18-fetch/index.html` avec Live Server, ouvre la console (F12), lance la page et lis le code de l'ÉTAPE 1 en regardant ce qui s'affiche.
2. ÉTAPE 2 : lis une autre donnée, demande un fichier absent, puis retire un `return`.
3. ÉTAPE 3 : complète `lireTexte`, `lireTemperature` et `existe`.

**Critère de réussite** : chaque `console.log` de la zone « À toi » affiche la valeur indiquée après `attendu`.

**Questions de cours**

1. Que renvoie `fetch` ?
   - a) le texte de la page
   - b) une promesse
   - c) un objet XMLHttpRequest
2. Que renvoie `reponse.json()` ?
   - a) un texte
   - b) un objet, tout de suite
   - c) une promesse
3. Que fait `fetch` avec un statut 404 ?
   - a) la promesse est tenue et ok vaut false
   - b) la promesse est rejetée
   - c) la page s'arrête
4. Quelle méthode HTTP `fetch(url)` utilise-t-il par défaut ?
   - a) POST
   - b) GET
   - c) PUT

<details>
<summary>Réponses</summary>

1. **b** : la valeur arrive plus tard, dans le `then`.
2. **c** : il faut donc un deuxième `then` pour lire les données.
3. **a** : `fetch` n'échoue seul que si la requête n'aboutit pas, par exemple sans réseau.
4. **b** : pour envoyer des données : `fetch(url, { method: "POST", body: ... })`.

</details>

## 19 - async/await et gestion d'erreur (25 min)

**Consigne**

1. Ouvre `19-async-await/index.html` avec Live Server, ouvre la console (F12), lance la page et lis le code de l'ÉTAPE 1 en regardant ce qui s'affiche.
2. ÉTAPE 2 : fais disparaître l'erreur, puis retire un `await` pour voir ce qui change.
3. ÉTAPE 3 : complète `chargerJson`, `nomOuInconnu` et `totalPoints`.

**Critère de réussite** : chaque `console.log` de la zone « À toi » affiche la valeur indiquée après `attendu`.

**Questions de cours**

1. Que renvoie toujours une fonction `async` ?
   - a) un texte
   - b) une promesse
   - c) undefined
2. Où peut-on écrire `await` dans un script classique ?
   - a) partout
   - b) dans une boucle seulement
   - c) dans une fonction async
3. Que fait `catch` ?
   - a) traite l'erreur lancée dans le try
   - b) répète la requête
   - c) ignore le code
4. Quand le bloc `finally` s'exécute-t-il ?
   - a) en cas d'erreur seulement
   - b) dans tous les cas
   - c) en cas de succès seulement

<details>
<summary>Réponses</summary>

1. **b** : même avec `return 5`, l'appel donne une promesse qui contient 5.
2. **c** : dans un module, il est aussi permis au premier niveau.
3. **a** : une promesse attendue avec `await` et rejetée arrive aussi dans `catch`.
4. **b** : pratique pour cacher un message de chargement.

</details>

## 20 - jQuery (DOM et événements) (25 min)

**Consigne**

1. Ouvre `20-jquery-dom/index.html` avec Live Server, ouvre la console (F12), lance la page et lis le code de l'ÉTAPE 1 en regardant ce qui s'affiche.
2. ÉTAPE 2 : change le style, l'effet au clic, puis compare avec JavaScript.
3. ÉTAPE 3 : complète les trois fonctions et les deux événements.

**Critère de réussite** : chaque `console.log` affiche la valeur indiquée après `attendu`. Dans la page, le bouton ajoute une tâche et vide le champ, et un clic barre ou débarre n'importe quelle tâche, même une nouvelle.

**Questions de cours**

1. Que fait `$("#menu")` ?
   - a) crée un élément
   - b) sélectionne l'élément qui a l'id menu
   - c) sélectionne la classe menu
2. Que fait `.text("Salut")` ?
   - a) lit le texte
   - b) ajoute une classe
   - c) remplace le texte
3. Comment réagir à un clic ?
   - a) .on("click", fonction)
   - b) .click = fonction
   - c) .event("click")
4. Pourquoi charger jQuery avant `script.js` ?
   - a) c'est plus joli
   - b) sinon $ n'existe pas encore
   - c) cela n'a pas d'importance

<details>
<summary>Réponses</summary>

1. **b** : le sélecteur s'écrit comme en CSS : `#` pour un id, `.` pour une classe.
2. **c** : sans argument, `.text()` lit le texte.
3. **a** : `on` accepte aussi `submit`, `input` et les autres événements.
4. **b** : les scripts s'exécutent dans l'ordre. On obtiendrait `$ is not defined`.

</details>

## 21 - jQuery AJAX (20 min)

**Consigne**

1. Ouvre `21-jquery-ajax/index.html` avec Live Server, ouvre la console (F12), lance la page et lis le code de l'ÉTAPE 1 en regardant ce qui s'affiche.
2. ÉTAPE 2 : provoque un échec, ajoute `always`, puis utilise `$.getJSON`.
3. ÉTAPE 3 : complète `titresApres` et `afficherFilms`. Le bloc de vérification est déjà écrit.

**Critère de réussite** : chaque `console.log` de la zone « À toi » affiche la valeur indiquée après `attendu`.

**Questions de cours**

1. Quelle fonction est appelée si la requête réussit ?
   - a) fail
   - b) done
   - c) always
2. Que fait `$.getJSON` ?
   - a) envoie un formulaire
   - b) crée un fichier
   - c) charge du JSON déjà converti en JavaScript
3. Que fait l'option `method: "POST"` ?
   - a) elle envoie la requête en POST
   - b) elle charge du texte
   - c) elle attend dix secondes
4. jQuery est-il obligatoire pour faire de l'AJAX ?
   - a) oui
   - b) non, fetch et XMLHttpRequest existent dans le navigateur
   - c) seulement avec du JSON

<details>
<summary>Réponses</summary>

1. **b** : `always` est appelée dans tous les cas.
2. **c** : pas besoin de `JSON.parse`.
3. **a** : les données à envoyer vont dans l'option `data`.
4. **b** : jQuery propose une écriture plus courte, mais c'est une bibliothèque à charger.

</details>

## 22 - Script Node et serveur http (30 min)

**Consigne**

1. Ouvre un terminal dans `22-node-http`, lance `node script.js` et lis le code de l'ÉTAPE 1 de `script.js`.
2. ÉTAPE 2 : passe des arguments au script, change le fichier texte, puis essaie `document` pour voir l'erreur.
3. ÉTAPE 3 : complète `lireGares` et `chercher` dans `script.js`, puis les trois réponses de `serveur.js`.

**Critère de réussite** : chaque `console.log` de `script.js` affiche la valeur indiquée après `attendu`, et `serveur.js` répond ainsi :

| Adresse | Statut | Réponse |
| ------- | ------ | ------- |
| `/` | 200 | `Accueil` |
| `/bonjour?nom=Tom` | 200 | `Bonjour Tom` |
| `/bonjour` | 200 | `Bonjour inconnu` |
| `/api/gares` | 200 | un tableau JSON de 4 gares |
| `/autre` | 404 | `Page introuvable` |

**Questions de cours**

1. Où s'exécute un script Node ?
   - a) dans le navigateur
   - b) sur la machine ou le serveur, sans navigateur
   - c) dans la base de données
2. Que fait `require("node:http")` ?
   - a) ouvre un site
   - b) installe un paquet
   - c) charge un module fourni avec Node
3. Que fait `reponse.end(...)` ?
   - a) termine et envoie la réponse
   - b) arrête le serveur
   - c) ferme le navigateur
4. Que faut-il faire après avoir modifié `serveur.js` ?
   - a) vider le cache
   - b) relancer le serveur
   - c) rien

<details>
<summary>Réponses</summary>

1. **b** : il n'y a donc ni `document` ni `window`.
2. **c** : `http` permet de créer un serveur sans rien installer.
3. **a** : sans `end`, le navigateur attend sans fin.
4. **b** : on l'arrête avec Ctrl + C, puis on relance `node serveur.js`.

</details>
