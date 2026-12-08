// Complete import of the 66 supplied captures; provenance in projectCaptureSources.json.
const capture = (path, label, alt, width, height) => ({
  image: `${process.env.PUBLIC_URL || ""}/assets/images/projects/captures/${path}.webp`,
  label, alt, width, height,
});

export const projectCaptures = {
  "aerobay": {
    cover: capture("aerobay/couverture", "Accueil · Refonte", "Page d’accueil Aero-Bay présentant des aéronefs devant un hangar.", 1600, 814),
    gallery: [
      capture("aerobay/choix-espace", "Choix de l’espace", "Choix entre la recherche de pièces Aero-Bay et les services de maintenance SEAMP.", 1600, 814),
      capture("aerobay/accueil-boutique", "Shop Aero-Bay · Accueil", "Entrée du catalogue avec barre de recherche et avions garés dans un hangar.", 1600, 814),
      capture("aerobay/resultats-pieces", "Catalogue · Résultats", "Résultats de recherche de pièces avec filtres, disponibilités et prix.", 1600, 814),
      capture("aerobay/fiche-piece", "Catalogue · Fiche pièce", "Fiche d’un indicateur aéronautique avec photo, référence et offres.", 1600, 814),
      capture("aerobay/configurateur-cockpit", "Configurateur de cockpit", "Tableau de bord d’hélicoptère en 3D avec options de configuration.", 1600, 814),
      capture("aerobay/accueil-seamp", "SEAMP · Accueil", "Présentation des services de maintenance à côté d’une photo d’un hangar au coucher du soleil.", 1600, 814),
      capture("aerobay/catalogue-reparation", "SEAMP · Catalogue de réparation", "Liste d’équipements aéronautiques réparables et filtres de recherche.", 1600, 814),
      capture("aerobay/recherche-reparation", "SEAMP · Recherche de réparation", "Résultats de recherche de casques aéronautiques affichés sous forme de cartes.", 1600, 814),
      capture("aerobay/intervention-seamp", "SEAMP · Votre intervention", "Fiche d’intervention pour un casque aéronautique, avec choix du service et récapitulatif.", 1600, 814),
    ],
  },
  "devxr": {
    cover: capture("devxr/couverture", "Accueil · Site actuel", "Accueil DevXR avec aperçus d’un véhicule, d’un modèle architectural et d’une carte augmentée.", 1600, 814),
    gallery: [
      capture("devxr/parcours-publication", "Parcours de publication", "Étapes qui relient l’import d’un modèle 3D à sa livraison.", 1600, 814),
      capture("devxr/ecosysteme", "Écosystème · Studio et Cards", "Présentation des deux produits Studio et Cards.", 1600, 814),
      capture("devxr/page-produit", "3D sur une page produit", "Exemples d’interactions client avec un modèle 3D sur une page produit.", 1600, 814),
      capture("devxr/apercu-editeur", "Aperçu de l’éditeur", "Démonstration de Studio avec un modèle de maison et ses réglages de présentation.", 1600, 814),
      capture("devxr/usages-livraison", "Cas d’usage", "Exemples de livraison 3D pour l’architecture, une page produit et un usage sur le terrain.", 1600, 814),
      capture("devxr/lien-et-integration", "Lien public et intégration", "Présentation des options de partage par lien public ou par intégration dans une page.", 1600, 814),
    ],
  },
  "devxr-studio": {
    cover: capture("devxr-studio/couverture", "Éditeur · Le Penseur", "Éditeur de DevXR Studio avec une sculpture du Penseur et ses réglages de présentation.", 1600, 814),
    gallery: [
      capture("devxr-studio/accueil", "Site de présentation · Accueil", "Accueil DevXR Studio avec un véhicule de course dans le visualiseur 3D.", 1600, 814),
      capture("devxr-studio/demo", "Site de présentation · Démonstration", "Démonstration interactive avec le modèle architectural Frame House.", 1600, 814),
      capture("devxr-studio/connexion", "Connexion · Espace Studio", "Page de connexion au Studio avec aperçu de l’éditeur 3D.", 1600, 814),
      capture("devxr-studio/projets", "Application · Projets", "Espace de gestion des projets et accès à la bibliothèque de modèles.", 1600, 814),
      capture("devxr-studio/bibliotheque-modeles", "Application · Bibliothèque de modèles", "Bibliothèque des modèles importés avec aperçus et indicateur de stockage.", 1600, 814),
      capture("devxr-studio/publication", "Éditeur · Publication et partage", "Le Penseur dans l’éditeur avec son lien public et les options de partage.", 1600, 814),
      capture("devxr-studio/modele-optimise", "Modèle · Versions et intégration", "Fiche du modèle Z-optimized avec versions, projets associés et options de partage.", 1600, 814),
      capture("devxr-studio/visualiseur", "Visualiseur · Frame House", "Modèle Frame House affiché dans le visualiseur de partage de Studio.", 1600, 814),
      capture("devxr-studio/realite-augmentee", "Visualiseur · Accès à la réalité augmentée", "Modèle Frame House et QR code pour ouvrir l’expérience en réalité augmentée.", 1600, 814),
    ],
  },
  "catacombes": {
    cover: capture("catacombes/couverture", "Guérinet · Vue 3D", "Relevé 3D de la salle Guérinet et panneau d’information des Catacombes de Paris.", 1600, 814),
    gallery: [
      capture("catacombes/accueil", "Accueil · Atlas souterrain", "Accueil de l’atlas avec une scène souterraine et la présentation de la salle Guérinet.", 1600, 814),
      capture("catacombes/catalogue-salles", "Catalogue des salles", "Grille de salles souterraines avec aperçus photographiques et liens vers les relevés.", 1600, 814),
      capture("catacombes/salle-ptt", "Fiche · PTT", "Fiche de la salle PTT avec un aperçu coloré du relevé.", 1600, 814),
      capture("catacombes/fiche-guerinet", "Fiche · Guérinet", "Fiche de la salle Guérinet avec photographie et contexte.", 1600, 814),
      capture("catacombes/guerinet-vue-dessus", "Guérinet · Vue de dessus", "Relevé de la salle Guérinet observé de dessus, avec les outils de navigation 3D.", 1600, 814),
      capture("catacombes/coupe-guerinet", "Guérinet · Coupe du relevé", "Vue en coupe du relevé de la salle Guérinet.", 1600, 814),
      capture("catacombes/geologie", "Histoire · Géologie", "Article illustré sur la formation du sous-sol parisien.", 1600, 814),
      capture("catacombes/galerie-photos", "Galerie photographique", "Carrousel de photographies des espaces souterrains.", 1600, 814),
      capture("catacombes/photo-salle", "Galerie · Salle Sabactarus", "Photographie sélectionnée de la salle Sabactarus.", 1600, 814),
      capture("catacombes/carte", "Carte des salles", "Carte de Paris avec repères associés aux salles documentées.", 1600, 814),
      capture("catacombes/cartes-augmentees", "Cartes augmentées", "Présentation des cartes physiques avec un aperçu de l’expérience sur smartphone.", 1600, 814),
      capture("catacombes/ar-mobile", "Accès à la réalité augmentée", "Panneau d’accès à la réalité augmentée mobile depuis le visualiseur.", 1600, 814),
    ],
  },
  "ds-n8": {
    cover: capture("ds-n8/couverture", "DS N°8 · Réalité augmentée", "Modèle 3D de la DS N°8 posé sur un sol en bois dans la vue en réalité augmentée.", 900, 1952),
    gallery: [
      capture("ds-n8/guide-mobile", "Guide utilisateur · Mobile", "Écran mobile avec les instructions de prise en main de la réalité augmentée.", 900, 1817),
      capture("ds-n8/presentation-mobile", "Présentation de la DS N°8 · Mobile", "Présentation verticale de la DS N°8 et de son habitacle.", 900, 1817),
      capture("ds-n8/page-mobile", "Site DS · Accès à la réalité augmentée", "Section du site mobile DS qui présente la N°8 et permet de lancer l’expérience.", 900, 1843),
    ],
  },
  "devxr-cards": {
    cover: capture("devxr-cards/couverture", "Accueil · Site actuel", "Accueil DevXR Cards avec une carte imprimée et son expérience augmentée sur un smartphone.", 1600, 814),
    gallery: [
      capture("devxr-cards/bibliotheque", "Application · Bibliothèque de cartes", "Bibliothèque des expériences augmentées Guérinet et Pokémon dans DevXR Cards.", 1600, 814),
      capture("devxr-cards/partage", "Application · Partage d’une carte", "Fiche Guérinet avec aperçu de l’expérience, lien public et QR code pour smartphone.", 1600, 814),
    ],
  },
  "sophie-marechal": {
    cover: capture("sophie-marechal/couverture", "Accueil 2026", "Accueil du cabinet de Sophie Maréchal avec le nom de l’avocate sur une façade parisienne.", 1600, 814),
    gallery: [
      capture("sophie-marechal/competences", "Compétences", "Section Compétences du cabinet avec un titre sur fond bleu nuit.", 1600, 814),
      capture("sophie-marechal/rendez-vous", "Contact · Rendez-vous", "Calendrier de prise de rendez-vous en ligne du cabinet.", 1600, 814),
    ],
  },
  "matiere-en-mouvement": {
    cover: capture("matiere-en-mouvement/couverture", "Portail · Fond sombre", "Page d’entrée avec la forme 3D multicolore et les liens Site web et Portfolio sur fond sombre.", 1600, 814),
    gallery: [
      capture("matiere-en-mouvement/fond-clair", "Portail · Fond clair", "Variante claire de la page d’entrée animée et de sa forme multicolore.", 1600, 814),
      capture("matiere-en-mouvement/survol-site", "Interaction · Lien Site web", "Variante claire du portail avec le curseur au-dessus du lien Site web.", 1600, 814),
      capture("matiere-en-mouvement/survol-portfolio", "Interaction · Lien Portfolio", "État de survol du lien Portfolio avec le curseur circulaire au premier plan.", 1600, 814),
    ],
  },
  "cv-3d": {
    cover: capture("cv-3d/couverture", "CV26 · Accueil", "Accueil CV26 avec composition typographique et un ensemble de sphères 3D.", 1600, 814),
    gallery: [
      capture("cv-3d/accueil-animation", "CV26 · Animation d’accueil", "Composition CV26 et sphères 3D dans leur position initiale.", 1600, 814),
      capture("cv-3d/a-propos", "CV26 · À propos", "Fenêtre À propos ouverte au-dessus de la scène et de la composition CV26.", 1600, 814),
      capture("cv-3d/formation", "CV26 · Formation", "Fenêtre Formation avec le parcours d’études.", 1600, 814),
      capture("cv-3d/projets", "CV26 · Projets", "Fenêtre Projets présentant une liste de réalisations.", 1600, 814),
      capture("cv-3d/projets-survol", "CV26 · Aperçu d’un projet", "Fenêtre Projets avec l’aperçu d’une réalisation au survol.", 1600, 814),
      capture("cv-3d/competences", "CV26 · Compétences", "Fenêtre avec les compétences en développement, 3D et design.", 1600, 814),
      capture("cv-3d/scene-3d", "CV26 · Animation", "Scène de sphères animées avec indicateur de progression.", 1600, 814),
    ],
  },
  "portfolio-immersif-2022": {
    gallery: [
      capture("portfolio-immersif-2022/ancien-accueil", "Autre version · Accueil", "Accueil d’une autre version archivée du portfolio avec un carrousel de projets sur fond sombre.", 1600, 814),
      capture("portfolio-immersif-2022/ancien-projets", "Autre version · Projets", "Page Projets d’une autre version du portfolio avec une galerie de cartes verticales.", 1600, 814),
      capture("portfolio-immersif-2022/ancien-transition", "Autre version · Transition", "Animation typographique sur une grille claire dans une autre version du portfolio.", 1600, 814),
      capture("portfolio-immersif-2022/ancien-medias", "Autre version · Médias", "Page Médias d’une autre version du portfolio avec trois articles sur le projet Catacombes.", 1600, 814),
    ],
  },
};
