// ===== LISTE DE TOUS LES PRODUITS DU SITE =====
// Ce fichier est utilise par index.html ET detail.html
// categorie sert pour le tri et la recherche

var produits = [

  // --- LAPTOP ---
  {
    id: 1,
    nom: "Laptop Pro 15",
    categorie: "Laptop",
    prix: 899000,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=400&fit=crop",
    description: "Un laptop puissant pour les professionnels et les etudiants. Ideal pour le travail, la programmation et le multimedia.",
    caracteristiques: ["Processeur Intel Core i7", "16 Go de RAM", "512 Go SSD", "Ecran 15 pouces Full HD", "Batterie 10h", "Windows 11"]
  },
  {
    id: 2,
    nom: "Laptop Leger Air 13",
    categorie: "Laptop",
    prix: 650000,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=400&fit=crop",
    description: "Un laptop fin et leger, parfait pour la mobilite et le travail de bureau au quotidien.",
    caracteristiques: ["Processeur Intel Core i5", "8 Go de RAM", "256 Go SSD", "Ecran 13 pouces", "Poids 1.2 kg", "Windows 11"]
  },
  {
    id: 3,
    nom: "Laptop Gamer X17",
    categorie: "Laptop",
    prix: 1450000,
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=400&fit=crop",
    description: "Laptop gaming haute performance avec carte graphique dediee pour les jeux et la creation graphique.",
    caracteristiques: ["Processeur Intel Core i9", "32 Go de RAM", "1 To SSD", "Carte graphique dediee 8 Go", "Ecran 17 pouces 144 Hz", "Retroeclairage RGB"]
  },
  {
    id: 4,
    nom: "Laptop Etudiant Basic",
    categorie: "Laptop",
    prix: 420000,
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&h=400&fit=crop",
    description: "Laptop simple et abordable pour les taches courantes et les etudes.",
    caracteristiques: ["Processeur Intel Core i3", "8 Go de RAM", "256 Go SSD", "Ecran 14 pouces", "Batterie 8h", "Windows 11"]
  },
  {
    id: 5,
    nom: "MacBook Style Pro",
    categorie: "Laptop",
    prix: 1750000,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=400&fit=crop",
    description: "Laptop premium avec un design metallique fin et un ecran haute resolution.",
    caracteristiques: ["Processeur 8 coeurs", "16 Go de RAM", "512 Go SSD", "Ecran Retina 14 pouces", "Batterie 18h", "Châssis aluminium"]
  },

  // --- ACCESSOIRES ---
  {
    id: 6,
    nom: "Pack Clavier + Souris",
    categorie: "Accessoires",
    prix: 85000,
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&h=400&fit=crop",
    description: "Un pack sans fil ergonomique, compatible avec tous les systemes d'exploitation. Connexion Bluetooth stable.",
    caracteristiques: ["Sans fil Bluetooth", "Portee 10 metres", "Autonomie 12 mois", "Compatible Windows, Mac, Linux", "Touches silencieuses"]
  },
  {
    id: 7,
    nom: "Webcam HD",
    categorie: "Accessoires",
    prix: 65000,
    image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&h=400&fit=crop",
    description: "Webcam ideale pour les reunions en ligne, les cours a distance et le streaming.",
    caracteristiques: ["Resolution 1080p Full HD", "Micro integre avec reduction de bruit", "Compatible Zoom, Teams, Meet", "Connexion USB plug & play", "Clip universel pour ecran ou bureau"]
  },
  {
    id: 8,
    nom: "Casque Audio sans fil",
    categorie: "Accessoires",
    prix: 95000,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=400&fit=crop",
    description: "Casque confortable avec reduction de bruit, ideal pour la musique et les appels.",
    caracteristiques: ["Bluetooth 5.0", "Autonomie 20h", "Reduction de bruit active", "Micro integre", "Coussinets en mousse a memoire de forme"]
  },
  {
    id: 9,
    nom: "Tapis de souris XL",
    categorie: "Accessoires",
    prix: 25000,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&h=400&fit=crop",
    description: "Grand tapis de souris confortable, surface lisse pour une precision optimale.",
    caracteristiques: ["Dimensions 90x40 cm", "Base antiderapante", "Surface resistante a l'eau", "Bords cousus anti-effilochage"]
  },
  {
    id: 10,
    nom: "Support pour Laptop",
    categorie: "Accessoires",
    prix: 45000,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&h=400&fit=crop",
    description: "Support ergonomique en aluminium pour surelever le laptop et ameliorer la posture.",
    caracteristiques: ["Aluminium leger", "Hauteur reglable", "Compatible 11 a 17 pouces", "Pliable et portable"]
  },

  // --- ECRANS ---
  {
    id: 11,
    nom: "Ecran 24 pouces",
    categorie: "Ecrans",
    prix: 320000,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&h=400&fit=crop",
    description: "Un ecran de qualite avec une dalle IPS pour des couleurs precises et un grand angle de vision.",
    caracteristiques: ["Dalle IPS Full HD (1920x1080)", "75 Hz", "Temps de reponse 5ms", "Entrees HDMI et VGA", "Pied reglable en hauteur"]
  },
  {
    id: 12,
    nom: "Ecran 27 pouces 2K",
    categorie: "Ecrans",
    prix: 480000,
    image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=600&h=400&fit=crop",
    description: "Ecran haute resolution ideal pour le design graphique et le multitache.",
    caracteristiques: ["Resolution 2560x1440", "Dalle IPS", "100 Hz", "Entrees HDMI, DisplayPort", "Support VESA"]
  },
  {
    id: 13,
    nom: "Ecran Gamer 144Hz",
    categorie: "Ecrans",
    prix: 590000,
    image: "https://images.unsplash.com/photo-1616763355548-1b606f439f86?w=600&h=400&fit=crop",
    description: "Ecran rapide concu pour le gaming avec un temps de reponse tres court.",
    caracteristiques: ["Full HD 144 Hz", "Temps de reponse 1ms", "Technologie anti-tearing", "Entrees HDMI et DisplayPort", "Pied incline et pivotant"]
  },
  {
    id: 14,
    nom: "Ecran Portable 15 pouces",
    categorie: "Ecrans",
    prix: 280000,
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&h=400&fit=crop",
    description: "Ecran portable leger, ideal pour etendre l'affichage d'un laptop en deplacement.",
    caracteristiques: ["Full HD tactile", "Connexion USB-C unique", "Poids 800g", "Etui de protection inclus"]
  },
  {
    id: 15,
    nom: "Double Ecran 22 pouces (lot de 2)",
    categorie: "Ecrans",
    prix: 540000,
    image: "https://images.unsplash.com/photo-1547082299-de196ea013d6?w=600&h=400&fit=crop",
    description: "Deux ecrans identiques pour configurer un poste de travail double affichage.",
    caracteristiques: ["2x ecrans Full HD 22 pouces", "Dalle IPS", "Pieds reglables", "Entrees HDMI et VGA chacun"]
  },

  // --- STOCKAGE ---
  {
    id: 16,
    nom: "Disque Dur Externe 1 To",
    categorie: "Stockage",
    prix: 120000,
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&h=400&fit=crop",
    description: "Stockez et transportez vos fichiers facilement avec ce disque dur externe compact et rapide.",
    caracteristiques: ["Capacite 1 To (1000 Go)", "USB 3.0 haute vitesse", "Compatible Mac et PC", "Format compact portable", "Pas d'alimentation externe requise"]
  },
  {
    id: 17,
    nom: "SSD Externe 500 Go",
    categorie: "Stockage",
    prix: 180000,
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600&h=400&fit=crop",
    description: "SSD externe ultra rapide, ideal pour le transfert de gros fichiers et le montage video.",
    caracteristiques: ["Capacite 500 Go", "Vitesse jusqu'a 540 Mo/s", "USB-C", "Resistant aux chocs", "Format tres compact"]
  },
  {
    id: 18,
    nom: "Cle USB 64 Go",
    categorie: "Stockage",
    prix: 25000,
    image: "https://images.unsplash.com/photo-1618410320928-25228d811631?w=600&h=400&fit=crop",
    description: "Cle USB pratique pour transporter vos documents et fichiers au quotidien.",
    caracteristiques: ["Capacite 64 Go", "USB 3.0", "Petit et resistant", "Capuchon de protection"]
  },
  {
    id: 19,
    nom: "Carte Memoire 128 Go",
    categorie: "Stockage",
    prix: 55000,
    image: "https://images.unsplash.com/photo-1591290619762-cdf04097ac8d?w=600&h=400&fit=crop",
    description: "Carte memoire haute vitesse, compatible appareils photo et smartphones.",
    caracteristiques: ["Capacite 128 Go", "Classe 10 / U3", "Lecture jusqu'a 100 Mo/s", "Adaptateur SD inclus"]
  },
  {
    id: 20,
    nom: "Disque Dur Interne 2 To",
    categorie: "Stockage",
    prix: 210000,
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600&h=400&fit=crop",
    description: "Disque dur interne pour augmenter l'espace de stockage de votre ordinateur de bureau.",
    caracteristiques: ["Capacite 2 To", "Interface SATA III", "7200 tours/min", "Garantie 2 ans"]
  },

  // --- COMPOSANTS ---
  {
    id: 21,
    nom: "Carte Graphique 8 Go",
    categorie: "Composants",
    prix: 750000,
    image: "https://images.unsplash.com/photo-1591405351990-4726e331f141?w=600&h=400&fit=crop",
    description: "Carte graphique performante pour le gaming et la creation de contenu.",
    caracteristiques: ["Memoire 8 Go GDDR6", "Sortie HDMI et DisplayPort", "Refroidissement double ventilateur", "Compatible PCIe 4.0"]
  },
  {
    id: 22,
    nom: "Barrette RAM 16 Go",
    categorie: "Composants",
    prix: 95000,
    image: "https://images.unsplash.com/photo-1562976540-1502c2145186?w=600&h=400&fit=crop",
    description: "Memoire RAM pour ameliorer la rapidite et le multitache de votre ordinateur.",
    caracteristiques: ["Capacite 16 Go", "Type DDR4", "Frequence 3200 MHz", "Compatible PC de bureau"]
  },
  {
    id: 23,
    nom: "Alimentation 600W",
    categorie: "Composants",
    prix: 130000,
    image: "https://images.unsplash.com/photo-1591405351990-4726e331f141?w=600&h=400&fit=crop",
    description: "Bloc d'alimentation fiable pour ordinateur de bureau, certifie efficacite energetique.",
    caracteristiques: ["Puissance 600W", "Certification 80+ Bronze", "Ventilateur silencieux", "Cables modulaires"]
  },
  {
    id: 24,
    nom: "Carte Mere ATX",
    categorie: "Composants",
    prix: 280000,
    image: "https://images.unsplash.com/photo-1562976540-1502c2145186?w=600&h=400&fit=crop",
    description: "Carte mere fiable et evolutive pour construire ou mettre a niveau un ordinateur de bureau.",
    caracteristiques: ["Format ATX", "Support DDR4", "4 emplacements RAM", "Ports USB 3.0 et reseau integre"]
  }
];
