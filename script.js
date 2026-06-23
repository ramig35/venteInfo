// Ce fichier utilise le tableau "produits" defini dans produits.js
// (verifie que produits.js est bien charge avant script.js dans le HTML)


// ===== VARIABLES POUR LA RECHERCHE ET LE FILTRE =====

var categorieActuelle = "Tous";
var texteRecherche = "";


// ===== AFFICHER LES PRODUITS DANS LA GRILLE =====

function afficherProduits() {
  var grille = document.getElementById("grille-produits");
  var messageAucunResultat = document.getElementById("aucun-resultat");

  // On vide la grille avant de la remplir
  grille.innerHTML = "";

  var nombreAffiches = 0;

  // On parcourt tous les produits
  for (var i = 0; i < produits.length; i++) {
    var produit = produits[i];

    // On verifie si le produit correspond a la categorie choisie
    var correspondCategorie = (categorieActuelle === "Tous" || produit.categorie === categorieActuelle);

    // On verifie si le nom du produit contient le texte recherche
    var correspondRecherche = produit.nom.toLowerCase().includes(texteRecherche.toLowerCase());

    // Si les deux conditions sont remplies, on affiche le produit
    if (correspondCategorie && correspondRecherche) {
      grille.appendChild(creerCarteProduit(produit));
      nombreAffiches = nombreAffiches + 1;
    }
  }

  // Si aucun produit ne correspond, on affiche un message
  if (nombreAffiches === 0) {
    messageAucunResultat.style.display = "block";
  } else {
    messageAucunResultat.style.display = "none";
  }
}

// ===== CREER UNE CARTE PRODUIT (HTML) =====

function creerCarteProduit(produit) {
  var carte = document.createElement("div");
  carte.className = "carte-produit";

  // Cliquer sur la carte amene a la page detail
  carte.onclick = function() {
    window.location.href = "detail.html?id=" + produit.id;
  };

  // Image
  var image = document.createElement("img");
  image.src = produit.image;
  image.alt = produit.nom;
  carte.appendChild(image);

  // Nom
  var titre = document.createElement("h3");
  titre.textContent = produit.nom;
  carte.appendChild(titre);

  // Categorie
  var categorie = document.createElement("p");
  categorie.className = "categorie-produit";
  categorie.textContent = produit.categorie;
  carte.appendChild(categorie);

  // Prix
  var prix = document.createElement("span");
  prix.className = "prix";
  prix.textContent = produit.prix.toLocaleString() + " Ar";
  carte.appendChild(prix);

  // Bouton ajouter au panier
  var bouton = document.createElement("button");
  bouton.textContent = "Ajouter au panier";
  bouton.onclick = function(event) {
    // On empeche le clic d'aller jusqu'a la carte (donc pas de navigation)
    event.stopPropagation();
    ajouterAuPanier(produit.nom, produit.prix);
  };
  carte.appendChild(bouton);

  return carte;
}


// ===== FILTRER PAR CATEGORIE =====

function filtrerParCategorie(categorie) {
  categorieActuelle = categorie;

  // On met a jour le style du bouton actif
  var boutons = document.getElementsByClassName("btn-filtre");
  for (var i = 0; i < boutons.length; i++) {
    boutons[i].classList.remove("actif");
  }
  event.target.classList.add("actif");

  afficherProduits();
}


// ===== RECHERCHE EN DIRECT =====

document.getElementById("champ-recherche").addEventListener("input", function(event) {
  texteRecherche = event.target.value;
  afficherProduits();
});


// ===== GESTION DU PANIER =====
// Le panier est sauvegarde dans localStorage pour etre partage entre les pages

function lirePanier() {
  var donnees = localStorage.getItem("panier");
  if (donnees === null) {
    return [];
  }
  return JSON.parse(donnees);
}

function sauvegarderPanier(panier) {
  localStorage.setItem("panier", JSON.stringify(panier));
}

// --- Ajouter un article au panier ---
function ajouterAuPanier(nom, prix) {
  var panier = lirePanier();

  // On cherche si l'article est deja dans le panier
  var articleExistant = null;
  for (var i = 0; i < panier.length; i++) {
    if (panier[i].nom === nom) {
      articleExistant = panier[i];
    }
  }

  if (articleExistant !== null) {
    articleExistant.quantite = articleExistant.quantite + 1;
  } else {
    panier.push({ nom: nom, prix: prix, quantite: 1 });
  }

  sauvegarderPanier(panier);
  afficherPanier();
}

// --- Afficher le contenu du panier ---
function afficherPanier() {
  var panier = lirePanier();

  var listePanier = document.getElementById("liste-panier");
  var totalPanier = document.getElementById("total-panier");
  var btnVider = document.getElementById("btn-vider");
  var btnCommander = document.getElementById("btn-commander");

  if (panier.length === 0) {
    listePanier.innerHTML = "<p>Votre panier est vide.</p>";
    totalPanier.textContent = "";
    btnVider.style.display = "none";
    btnCommander.style.display = "none";
    return;
  }

  listePanier.innerHTML = "";
  var total = 0;

  for (var i = 0; i < panier.length; i++) {
    var article = panier[i];
    var sousTotal = article.prix * article.quantite;
    total = total + sousTotal;

    var ligne = document.createElement("p");
    ligne.textContent = article.nom + " x" + article.quantite + " — " + sousTotal.toLocaleString() + " Ar";
    listePanier.appendChild(ligne);
  }

  totalPanier.textContent = "Total : " + total.toLocaleString() + " Ar";
  btnVider.style.display = "inline-block";
  btnCommander.style.display = "inline-block";
}

// --- Vider le panier ---
function viderPanier() {
  localStorage.removeItem("panier");
  afficherPanier();
}

// --- Ouvrir le formulaire de commande ---
function ouvrirCommande() {
  var panier = lirePanier();

  var recap = document.getElementById("recap-commande");
  var total = 0;
  var texte = "<h3>Recapitulatif :</h3>";

  for (var i = 0; i < panier.length; i++) {
    var sousTotal = panier[i].prix * panier[i].quantite;
    total = total + sousTotal;
    texte += "<p>" + panier[i].nom + " x" + panier[i].quantite + " — " + sousTotal.toLocaleString() + " Ar</p>";
  }

  texte += "<p><strong>Total : " + total.toLocaleString() + " Ar</strong></p>";
  recap.innerHTML = texte;

  document.getElementById("formulaire-commande").style.display = "block";
  document.getElementById("formulaire-commande").scrollIntoView();
}

// --- Fermer le formulaire de commande ---
function fermerCommande() {
  document.getElementById("formulaire-commande").style.display = "none";
}

// --- Confirmer la commande ---
function confirmerCommande() {
  // On efface les anciens messages d'erreur avant de revérifier
  effacerErreurs();

  var nom = document.getElementById("nom-client").value.trim();
  var carte = document.getElementById("num-carte").value.trim();
  var date = document.getElementById("date-expiration").value.trim();
  var cvv = document.getElementById("cvv").value.trim();

  var formulaireValide = true;

  // --- Verification du nom ---
  // Le nom ne doit pas etre vide
  if (nom === "") {
    afficherErreur("nom-client", "Veuillez entrer votre nom.");
    formulaireValide = false;
  }

  // --- Verification du numero de carte ---
  // On enleve les espaces pour ne garder que les chiffres
  var carteSansEspace = carte.replace(/\s/g, "");

  if (carteSansEspace === "") {
    afficherErreur("num-carte", "Veuillez entrer un numero de carte.");
    formulaireValide = false;
  } else if (!/^[0-9]+$/.test(carteSansEspace)) {
    afficherErreur("num-carte", "Le numero de carte ne doit contenir que des chiffres.");
    formulaireValide = false;
  } else if (carteSansEspace.length !== 16) {
    afficherErreur("num-carte", "Le numero de carte doit contenir 16 chiffres.");
    formulaireValide = false;
  }

  // --- Verification de la date d'expiration (format MM/AA) ---
  if (date === "") {
    afficherErreur("date-expiration", "Veuillez entrer une date d'expiration.");
    formulaireValide = false;
  } else if (!/^[0-9]{2}\/[0-9]{2}$/.test(date)) {
    afficherErreur("date-expiration", "Le format doit etre MM/AA (ex : 09/27).");
    formulaireValide = false;
  } else {
    // On verifie que le mois est entre 01 et 12
    var mois = parseInt(date.substring(0, 2));
    if (mois < 1 || mois > 12) {
      afficherErreur("date-expiration", "Le mois doit etre entre 01 et 12.");
      formulaireValide = false;
    }
  }

  // --- Verification du CVV ---
  if (cvv === "") {
    afficherErreur("cvv", "Veuillez entrer le code CVV.");
    formulaireValide = false;
  } else if (!/^[0-9]+$/.test(cvv)) {
    afficherErreur("cvv", "Le CVV ne doit contenir que des chiffres.");
    formulaireValide = false;
  } else if (cvv.length !== 3) {
    afficherErreur("cvv", "Le CVV doit contenir exactement 3 chiffres.");
    formulaireValide = false;
  }

  // Si un champ est invalide, on arrete ici (pas de validation de commande)
  if (formulaireValide === false) {
    return;
  }

  // Tous les champs sont valides : on valide la commande
  document.getElementById("message-commande").style.display = "block";

  localStorage.removeItem("panier");
  afficherPanier();
}

// --- Afficher un message d'erreur sous un champ donne ---
function afficherErreur(idChamp, message) {
  var champ = document.getElementById(idChamp);

  // On ajoute une bordure rouge au champ invalide
  champ.classList.add("champ-invalide");

  // On cree un message d'erreur juste apres le champ
  var erreur = document.createElement("p");
  erreur.className = "message-erreur";
  erreur.textContent = message;
  champ.insertAdjacentElement("afterend", erreur);
}

// --- Effacer tous les messages d'erreur du formulaire ---
function effacerErreurs() {
  // On supprime les anciens messages d'erreur
  var anciensMessages = document.getElementsByClassName("message-erreur");
  while (anciensMessages.length > 0) {
    anciensMessages[0].remove();
  }

  // On enleve la bordure rouge de tous les champs
  var champs = document.getElementsByClassName("champ-invalide");
  while (champs.length > 0) {
    champs[0].classList.remove("champ-invalide");
  }
}


// ===== AU CHARGEMENT DE LA PAGE =====

afficherProduits();
afficherPanier();
