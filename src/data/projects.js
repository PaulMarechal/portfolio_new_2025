import { projectCaptures } from "./projectCaptures";
import { projectIdentities } from "./projectIdentities";

const asset = (path) => `${process.env.PUBLIC_URL || ""}/assets/images/${path}`;
const shot = (path, label, alt, width, height) => ({
  image: asset(path), label, alt, width, height,
});
const sophieCaptures = projectCaptures["sophie-marechal"];

// One record per project, shared by the gallery, the 3D scene and project details.
// Historical variants remain in `gallery`; an unverified archive has no external link.
// Copy is grounded in the previous portfolio and the current project repositories.
const projectRecords = [
  {
    id: "aerobay",
    title: "Aero-Bay",
    subtitle: "Plateforme aéronautique · Refonte en cours",
    category: "Web & produit",
    year: "2026",
    image: asset("projects/aerobay.jpg"),
    url: "https://aero-bay.paulmarechal.xyz/",
    tags: ["Next.js", "React", "TypeScript", "Three.js", "SEO"],
    headline: "Simplifier les parcours de l’aéronautique.",
    description:
      "Une refonte de la plateforme B2B, de la recherche de pièces au devis. Les parcours Aero-Bay et SEAMP s’accompagnent d’un configurateur de cockpit EC120 pour comparer les équipements en 3D.",
    role: "Développement front-end · Expérience utilisateur · 3D web",
    context:
      "Refonte en cours de la plateforme B2B Aero-Bay. La préversion présente les nouveaux parcours ; les transactions et l’authentification commerciale restent à raccorder.",
    contribution: [
      "Refonte de la navigation et des interfaces multilingues.",
      "Recherche catalogue, filtres et fiches produit interactives.",
      "Parcours de devis et de réparation en démonstration.",
      "Configurateur de cockpit EC120 avec comparaison de deux configurations.",
    ],
    outcome:
      "Une préversion consultable pour explorer les nouveaux parcours web et le configurateur 3D.",
    featured: true,
    galleryIntro: "Les parcours Aero-Bay et SEAMP : catalogue, cockpit et intervention.",
    gallery: [
      shot("experience/search_page_aerobay.webp", "Recherche catalogue · Version d’origine", "Page de recherche de pièces aéronautiques avec résultats et filtres.", 3004, 1526),
      shot("carousel/aerobay_home.webp", "Accueil · Version d’origine", "Page d’accueil de l’ancien site Aero-Bay.", 3042, 2150),
    ],
  },
  {
    id: "devxr",
    title: "DevXR",
    subtitle: "Écosystème 3D web",
    category: "Web & produit",
    year: "2026",
    image: asset("projects/devxr.jpg"),
    url: "https://devxr.fr/",
    tags: ["React", "3D web", "WebXR", "SEO"],
    headline: "La 3D, de la création au partage.",
    description:
      "DevXR rassemble mes outils pour publier des modèles 3D et créer des expériences augmentées. Le site relie Studio et Cards dans un même parcours de découverte.",
    role: "Fondateur · Conception produit · Développement web",
    context:
      "Un écosystème personnel issu de mes expérimentations WebXR, qui relie aujourd’hui les produits Studio et Cards.",
    contribution: [
      "Conception de la présentation de l’écosystème et de ses produits.",
      "Développement du site public et de ses parcours de découverte.",
      "Explorations historiques : site classique avec interactions 3D, puis site immersif avec salles, mini-jeux et QR code 3D.",
    ],
    outcome:
      "Un point d’entrée public vers Studio, Cards et mes usages de la 3D dans le navigateur.",
    featured: true,
    galleryIntro: "Les 7 captures du site actuel, de l’écosystème au partage des modèles.",
    gallery: [
      shot("carousel/devxr_classic.webp", "Site classique · 2024", "Ancien site de présentation de DevXR dans sa version classique.", 1920, 931),
      shot("carousel/devxr_immersif.webp", "Site immersif · 2024", "Ancien site DevXR dans sa version avec navigation immersive en 3D.", 1920, 931),
    ],
  },
  {
    id: "devxr-studio",
    title: "DevXR Studio",
    subtitle: "Publication et livraison de modèles 3D",
    category: "3D & XR",
    year: "2026",
    image: asset("projects/devxr-studio-interface.webp"),
    url: "https://studio.devxr.fr/fr",
    tags: ["React", "React Three Fiber", "TypeScript", "Viewer 3D"],
    headline: "Un modèle 3D. Un lien à partager.",
    description:
      "Importer un modèle, régler sa présentation et le publier dans un visualiseur web. Chaque mise à jour conserve le même lien, utilisable directement ou intégré à un site.",
    role: "Conception produit · Développement de la plateforme et du viewer",
    context:
      "Un produit DevXR conçu pour simplifier la préparation et la diffusion de modèles 3D sur le web.",
    contribution: [
      "Parcours d’import et de préparation des modèles.",
      "Configuration de la présentation dans un viewer web.",
      "Publication et partage par lien ou intégration iframe.",
      "Mise à jour des versions publiées derrière un même lien.",
    ],
    outcome:
      "Un parcours qui relie le modèle importé à sa présentation partageable dans un navigateur.",
    featured: true,
    imageAlt:
      "Interface utilisateur DevXR Studio : modèle Frame House et réglages de présentation.",
    gallery: [
      shot("projects/devxr-studio-interface.webp", "Studio · Éditeur de présentation", "Interface d’édition du modèle Frame House avec ses réglages de présentation.", 2084, 1059),
      shot("projects/devxr-studio.jpg", "Studio · Site de présentation", "Site public de DevXR Studio présentant le partage de modèles en 3D.", 1265, 712),
    ],
  },
  {
    id: "catacombes",
    title: "Catacombes",
    subtitle: "Exploration immersive des souterrains de Paris",
    category: "3D & XR",
    year: "2026",
    image: asset("projects/catacombes.jpg"),
    url: "https://catacombes.xyz/",
    tags: ["Three.js", "WebXR", "Photogrammétrie", "AR", "VR"],
    headline: "Explorer le patrimoine sous nos pieds.",
    description:
      "Une visite des souterrains de Paris à travers des relevés en photogrammétrie. La navigation 3D, les ambiances et les modes AR/VR rendent ces espaces accessibles depuis le navigateur.",
    role: "Conception de l’expérience · Développement 3D et WebXR",
    context:
      "Un projet personnel de visite virtuelle consacré au patrimoine souterrain parisien.",
    contribution: [
      "Intégration des environnements issus de la photogrammétrie.",
      "Mise en scène, éclairage et navigation de l’expérience 3D.",
      "Parcours immersifs et expérimentations AR/VR dans le navigateur.",
    ],
    outcome:
      "Une visite web immersive également présentée par Mac4Ever, Numerama et Paris ZigZag.",
    featured: true,
  },
  {
    id: "ds-n8",
    title: "DS N°8",
    subtitle: "Présentation automobile en 3D et AR",
    category: "3D & XR",
    year: "2024",
    image: asset("carousel/dsn8.webp"),
    url: "https://www.dsautomobiles.fr/modeles-ds/dsn8.html",
    tags: ["Three.js", "JavaScript", "ARKit", "WebXR"],
    headline: "Découvrir un véhicule au-delà de l’écran.",
    description:
      "Pour le lancement de la DS N°8, j’ai développé une présentation interactive du véhicule en 3D. L’expérience se prolonge en réalité augmentée sur smartphone iOS et Android.",
    role: "Développement de la section 3D et réalité augmentée",
    context:
      "Présentation du véhicule dans le cadre de son lancement par DS Automobiles.",
    contribution: [
      "Conception de la présentation interactive du véhicule.",
      "Intégration de la visualisation 3D sur le web.",
      "Accès à la réalité augmentée sur smartphone.",
    ],
    outcome:
      "Une expérience de découverte du véhicule qui associe visualisation 3D et réalité augmentée.",
    featured: false,
    gallery: [
      shot("carousel/dsn8.webp", "Présentation en réalité augmentée · Archive", "La DS N°8 dans un cadre de smartphone, avec l’accès à la présentation en réalité augmentée.", 1920, 1357),
    ],
  },
  {
    id: "devxr-cards",
    title: "DevXR Cards",
    subtitle: "Du support imprimé à l’expérience augmentée",
    category: "3D & XR",
    year: "2026",
    image: asset("projects/cards-ar.webp"),
    url: "https://cards.devxr.fr/",
    tags: ["Réalité augmentée", "3D web", "Vidéo", "Image tracking"],
    headline: "Une carte imprimée qui prend vie.",
    description:
      "Un support physique devient le point d’entrée vers un contenu 3D ou vidéo sur smartphone. DevXR Cards prolonge mes premières cartes augmentées consacrées aux catacombes.",
    role: "Conception de l’expérience · Développement AR web",
    context:
      "Du prototype de cartes des catacombes à l’application DevXR Cards.",
    contribution: [
      "Association d’un support visuel à un contenu numérique.",
      "Déclenchement d’expériences 3D ou vidéo en réalité augmentée.",
      "Parcours de consultation depuis un smartphone.",
    ],
    outcome:
      "Une application dédiée aux expériences augmentées liées à des supports imprimés.",
    featured: false,
    archiveUrl: "https://catacombes.xyz/Cards/",
    imageAlt: "Capture d’archive des premières cartes AR du projet.",
    gallery: [
      shot("projects/cards-ar.webp", "Premières cartes AR · Archive", "Capture d’archive des premières cartes augmentées du projet.", 1059, 755),
    ],
  },
  {
    id: "leon-cyprien",
    title: "Léon et Cyprien",
    subtitle: "Simulateur de terrasse en 3D",
    category: "3D & XR",
    year: "2025",
    image: asset("projects/terrasse-3d.webp"),
    imageAlt: "Simulateur de terrasse en 3D avec une piscine vue de dessus et des réglages sur le côté.",
    thumbnailId: "terrasse-3d",
    url: null,
    tags: ["React", "React Three Fiber", "Electron", "3D"],
    headline: "Se projeter dans un aménagement extérieur.",
    description:
      "Un simulateur de terrasse et de piscine en 3D. Les réglages de configuration se répercutent dans la scène pour explorer différentes possibilités d’aménagement.",
    role: "Conception de la scène · Développement 3D",
    context: "Ce projet de 2025 était également présenté dans le portfolio sous le nom « Terrasse 3D ».",
    contribution: [
      "Création et mise en scène de la terrasse et de la piscine.",
      "Intégration des réglages dans la scène avec React Three Fiber.",
    ],
    outcome:
      "Un prototype interactif pour explorer différentes configurations d’une terrasse.",
    featured: false,
    archiveUrl: "https://devxr.fr/terrasse",
    gallery: [
      shot("projects/terrasse-3d.webp", "Simulateur · Vue d’ensemble", "Piscine et terrasse vues de dessus à côté du panneau de réglages.", 3014, 1528),
      shot("carousel/leon_cyprien.webp", "Simulateur · Configuration du bois", "Variante de la terrasse avec des lames sombres et les réglages de dimensions.", 2688, 1500),
    ],
  },
  {
    id: "sophie-marechal",
    title: "Sophie Maréchal",
    subtitle: "Site vitrine pour un cabinet d’avocat",
    category: "Web & produit",
    year: "2025",
    image: asset("carousel/sophiemarechal_avocat.webp"),
    imageAlt: "Page d’accueil du cabinet en 2025, avec le nom de Sophie Maréchal superposé à une façade parisienne.",
    detailAccent: "#a9bfea",
    url: null,
    tags: ["React", "UI/UX", "Responsive", "SEO"],
    headline: "Une présence sobre, une relation de confiance.",
    description:
      "Un site de cabinet d’avocat centré sur l’essentiel : découvrir les compétences, comprendre l’accompagnement et prendre contact. La version de 2025 et la refonte de 2026 sont réunies ici.",
    role: "Design de l’interface · Développement front-end",
    context:
      "Création de la première présence web du cabinet en 2025. Le site a ensuite été refondu par DevXR en 2026.",
    contribution: [
      "Organisation de l’information et direction visuelle.",
      "Développement d’une interface responsive.",
      "Animations et parcours vers la prise de contact.",
    ],
    outcome:
      "Une présentation du cabinet centrée sur la lisibilité et la relation de confiance.",
    showcase: {
      period: "2025 — 2026",
      cover: {
        ...sophieCaptures.cover,
        label: "Accueil · Refonte 2026",
      },
      desktop: [
        sophieCaptures.cover,
        { image: asset("carousel/sophiemarechal_avocat.webp"), label: "Accueil 2025", alt: "Page d’accueil du cabinet en 2025, avec le nom de Sophie Maréchal superposé à une façade parisienne.", width: 1920, height: 957 },
        ...sophieCaptures.gallery,
        { image: asset("projects/sophie-refonte-honoraires.webp"), label: "Honoraires", alt: "Page Honoraires avec l’introduction et la présentation de la facturation.", width: 1490, height: 704 },
      ],
      mobile: [
        { image: asset("projects/sophie-refonte-accueil-mobile.webp"), label: "Accueil", alt: "Sur mobile, le nom du cabinet et les liens de contact se détachent sur une photographie de la façade.", width: 408, height: 867 },
        { image: asset("projects/sophie-refonte-competences-mobile.webp"), label: "Compétences", alt: "Sur mobile, le titre et le texte de la page Compétences occupent une seule colonne.", width: 408, height: 867 },
      ],
    },
    galleryTitle: "Captures du site",
    galleryIntro: "La refonte de 2026 par DevXR, sur ordinateur et mobile, et l’accueil de 2025.",
    galleryUrl: "https://www.sophiemarechal-avocat.fr/",
    design: {
      period: "Refonte 2026",
      direction: "Titres à empattements, tons chaleureux et photographie d’architecture donnent au site un registre institutionnel. Le bleu distingue les actions de prise de contact.",
      typography: [
        { use: "Titres", name: "Georgia", type: "Serif", family: 'Georgia, "Times New Roman", serif' },
        { use: "Textes et navigation", name: "Helvetica Neue", type: "Sans serif", family: '"Helvetica Neue", Arial, sans-serif' },
      ],
      colors: [
        { name: "Bleu nuit", hex: "#162336", ink: "#F6F2EA" },
        { name: "Bleu d’action", hex: "#315987", ink: "#FFFFFF" },
        { name: "Ivoire", hex: "#F6F2EA", ink: "#162336" },
        { name: "Or", hex: "#B6935A", ink: "#162336" },
      ],
      technologies: [
        { use: "Langages du web", names: ["HTML", "CSS", "JavaScript"] },
        { use: "Framework et bibliothèque", names: ["Next.js", "React"] },
      ],
    },
    featured: false,
    archiveUrl: "https://devxr.fr/sophie_test/",
  },
  {
    id: "vinyls-ar",
    title: "Vinyls AR",
    subtitle: "Expérimentation vidéo en réalité augmentée",
    category: "Explorations",
    year: "2026",
    image: asset("projects/vinyls-ar.webp"),
    imageAlt:
      "Démo Vinyls AR sur smartphone : une vidéo joue sur la pochette d’un disque vinyle.",
    url: null,
    tags: ["WebXR", "Réalité augmentée", "VideoTexture"],
    headline: "Prolonger le disque par l’image.",
    description:
      "Une vidéo apparaît sur une pochette de vinyle grâce à la réalité augmentée. Cette expérimentation associe un objet musical tangible à un contenu animé, consultable sur smartphone.",
    role: "Expérimentation AR · Intégration vidéo en 3D",
    context:
      "Démonstration d’archive de 2026. La vidéo n’est plus disponible à son ancienne adresse.",
    contribution: [
      "Exploration d’un usage WebXR autour du vinyle.",
      "Intégration d’une vidéo comme texture dans la scène.",
    ],
    outcome: "Une expérimentation conservée comme étape de mes recherches AR.",
    featured: false,
    archiveVideo: "https://devxr.fr/video/vinyls_ra.mp4",
    gallery: [
      shot("projects/vinyls-ar.webp", "Démonstration sur smartphone · Archive", "Un téléphone affiche une vidéo en réalité augmentée sur une pochette de vinyle.", 1564, 884),
    ],
  },
  {
    id: "matiere-en-mouvement",
    title: "Portail paulmarechal.xyz",
    subtitle: "Page d’entrée interactive · Three.js et GLSL",
    category: "Explorations",
    year: "2022",
    image: asset("projects/site-3d.webp"),
    imageAlt: "Page d’accueil de Paul Maréchal avec une forme multicolore animée en 3D.",
    thumbnailId: "site-3d",
    url: "https://paulmarechal.xyz/",
    tags: ["Three.js", "GLSL", "JavaScript", "Direction visuelle"],
    headline: "Une matière vivante comme point d’entrée.",
    description:
      "Une forme multicolore, animée en temps réel, accueille les visiteurs de paulmarechal.xyz. La composition donne accès au site et au portfolio dans un univers de shaders et de mouvement.",
    role: "Direction visuelle · Développement Three.js et GLSL",
    context:
      "Créé en 2022, le portail explore l’usage de shaders GLSL pour animer une page d’accueil.",
    contribution: [
      "Conception de la composition visuelle et de la navigation.",
      "Création de la forme animée avec Three.js et des shaders GLSL.",
      "Intégration de la scène interactive dans la page d’accueil.",
    ],
    outcome:
      "Les deux destinations sont accessibles dès le premier écran, au centre de la composition.",
    featured: false,
    galleryIntro: "Les 4 captures du portail, en clair et en sombre, et ses interactions au survol.",
    gallery: [
      shot("projects/site-3d.webp", "Portail · Accueil", "Forme 3D multicolore et liens de navigation sur la page d’entrée de paulmarechal.xyz.", 1913, 931),
    ],
  },
  {
    id: "cv-3d",
    title: "CV 3D",
    subtitle: "Parcours personnel animé au défilement",
    category: "Explorations",
    year: "2023",
    image: asset("carousel/cv.webp"),
    url: null,
    tags: ["JavaScript", "Three.js", "GLSL", "Blender", "Mixamo"],
    headline: "Faire du parcours une expérience.",
    description:
      "Un CV qui se découvre dans une scène 3D, entre animations, personnages et effets de matière. Les captures réunissent l’exploration de 2023 et sa version CV26.",
    role: "Conception visuelle · Développement 3D",
    context: "Projet personnel conservé dans les archives de 2023.",
    contribution: [
      "Création du parcours et des animations au défilement.",
      "Intégration des ressources Blender et Mixamo.",
      "Expérimentations avec les shaders GLSL et les effets de verre.",
    ],
    outcome:
      "Une interprétation interactive du CV, conçue comme une exploration 3D.",
    featured: false,
    galleryIntro: "Les 8 captures du CV26 : accueil animé, parcours, projets et compétences.",
    gallery: [
      shot("carousel/cv.webp", "CV 3D · Archive 2023", "Capture du parcours personnel en 3D animé au défilement.", 1920, 1013),
    ],
  },
  {
    id: "portfolio-immersif-2022",
    title: "Portfolio immersif",
    subtitle: "Archive 2022 · 3D et réalité mixte",
    category: "Explorations",
    year: "2022",
    image: asset("carousel/portfolio_old.webp"),
    url: null,
    tags: ["Three.js", "WebXR", "Blender", "VR", "Hand tracking"],
    headline: "Un portfolio à parcourir comme un lieu.",
    description:
      "Une île interactive pour découvrir mon parcours et mes expériences. Ce premier portfolio immersif explore la navigation en 3D, la réalité virtuelle et le suivi des mains.",
    role: "Conception de l’environnement · Développement 3D et WebXR",
    context:
      "Portfolio de 2022, également présenté sous le nom « Réalité mixte » dans l’ancienne sélection de projets.",
    contribution: [
      "Création des décors et intégration des ressources Blender.",
      "Navigation entre présentation web et expérience immersive.",
      "Exploration des interactions aux contrôleurs et aux mains.",
    ],
    outcome:
      "Une archive qui témoigne de mes premières recherches de portfolio immersif.",
    featured: false,
    galleryIntro: "Les 4 captures de l’ancienne version du portfolio. L’île de 2022 est conservée dans les archives.",
    gallery: [
      shot("carousel/portfolio_old.webp", "Portfolio immersif · Version d’archive", "Capture de l’ancienne expérience de portfolio en 3D.", 1920, 931),
      shot("projects/realite-mixte.webp", "Île interactive · Réalité mixte", "Île en 3D avec les accès aux expériences, aux formations et au mode VR.", 3016, 1522),
    ],
    archiveUrl: "https://paulmarechal.xyz/portfolio/old/",
  },
];

const thumbnailDimensions = {
  "portfolio-immersif-2022": [1280, 621],
  "terrasse-3d": [1280, 649],
  "vinyls-ar": [1280, 724],
};

export const projects = projectRecords.map((project) => {
  const thumbnailId = project.thumbnailId ?? project.id;
  const { cover, gallery: captures = [] } = projectCaptures[project.id] ?? {};
  const thumbnailBase = cover
    ? `projects/captures/${project.id}/couverture`
    : `thumbnails/${thumbnailId}`;
  const thumbnail = cover && cover.width < 1280
    ? cover.image
    : asset(`${thumbnailBase}-1280.webp`);
  const thumbnailSmall = asset(`${thumbnailBase}-640.webp`);
  const previewWidth = cover ? Math.min(1280, cover.width) : 0;
  const [width, height] = cover
    ? [previewWidth, Math.ceil(cover.height * previewWidth / cover.width)]
    : thumbnailDimensions[thumbnailId] ?? [1280, 720];
  return {
    ...project,
    design: project.design ?? projectIdentities[project.id],
    ...(cover && !project.showcase ? {
      image: cover.image,
      imageAlt: cover.alt,
      gallery: [cover, ...captures],
      archiveGallery: project.id === "devxr-studio" ? [] : project.gallery ?? [],
    } : {}),
    ...(cover && project.showcase ? { galleryPreview: thumbnailSmall } : {}),
    ...(!cover && captures.length ? {
      gallery: captures,
      archiveGallery: project.gallery ?? [],
    } : {}),
    thumbnail,
    thumbnailSmall,
    collectionImage: { src: thumbnail, small: thumbnailSmall, width, height, alt: cover?.alt ?? project.imageAlt },
  };
});
export const featuredProjects = projects.filter((project) => project.featured);
