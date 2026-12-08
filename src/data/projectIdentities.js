// Verified against the project stylesheets (December 2026). Archive palettes
// are visual references from the local captures, not claimed brand tokens.
// Local sources: Aero-Bay_2.0/aero-bay/src/app/globals.css;
// devxr_landing_2026/app/globals.css; devxr_studio_clean/apps/web/src/styles/global.css;
// devxr_cards/src/styles.css; catacombes_2026/src/app/globals.css.
// Public sources: paulmarechal.xyz/main.css; paulmarechal.xyz/new_cv/_next/static/css/9203c99e5589a2ce.css;
// dsautomobiles.fr/etc/clientlibs/ds/head/css/ltr/global.lc-20261029143929-lc.min.css.
const font = (name, use, family, type = "Sans serif") => ({ name, use, family, type });
const colors = (entries) => entries.map(([name, hex, ink = "#FFFFFF"]) => ({ name, hex, ink }));
const inter = font("Inter", "Textes et interface", '"Project Inter", system-ui, sans-serif');
const archiveType = [];
const archiveNote = "La police d’origine reste à confirmer à partir des sources du projet.";
const archivePalette = "Palette indicative relevée dans les captures d’archive.";

export const projectIdentities = {
  aerobay: {
    period: "Refonte 2026",
    direction: "Une interface claire et fonctionnelle. Le bleu structure l’univers Aero-Bay, le vert accompagne les services, et les fonds pâles laissent respirer le catalogue.",
    typography: [font("Helvetica Neue", "Titres, textes et navigation", '"Helvetica Neue", Arial, sans-serif')],
    colors: colors([["Bleu Aero-Bay", "#5465DD"], ["Vert", "#53B88B", "#193247"], ["Encre", "#193247"], ["Fond clair", "#F6F8FB", "#193247"]]),
  },
  devxr: {
    period: "Site actuel · 2026",
    direction: "Une base monochrome et des accents violets pour relier les produits. Les interfaces restent discrètes pour mettre les modèles 3D au premier plan.",
    typography: [inter],
    colors: colors([["Violet", "#635BFF"], ["Encre", "#18181B"], ["Gris clair", "#F6F6F8", "#18181B"], ["Blanc", "#FFFFFF", "#18181B"]]),
  },
  "devxr-studio": {
    period: "Plateforme · 2026",
    direction: "Des surfaces claires, une typographie lisible et un violet commun à DevXR. La scène 3D occupe le centre, les outils s’organisent autour d’elle.",
    typography: [inter],
    colors: colors([["Violet", "#635BFF"], ["Anthracite", "#17171C"], ["Gris interface", "#EFEFF3", "#18181B"], ["Blanc", "#FFFFFF", "#18181B"]]),
  },
  catacombes: {
    period: "Atlas souterrain · 2026",
    direction: "Des caractères à empattements et des tons de pierre, de rouille et d’ombre. Une direction éditoriale qui évoque l’archive et la matière du sous-sol.",
    typography: [font("Iowan Old Style", "Textes et titres · Georgia en repli", '"Iowan Old Style", "Palatino Linotype", Georgia, serif', "Serif")],
    colors: colors([["Ombre", "#070604", "#F2EAD7"], ["Pierre", "#D8C7A1", "#070604"], ["Papier", "#F2EAD7", "#070604"], ["Rouille", "#B3482F"]]),
  },
  "ds-n8": {
    period: "Identité DS Automobiles",
    direction: "L’identité de DS encadre la présentation 3D : contraste noir et blanc, gris chauds et typographies de marque. Le véhicule reste le sujet principal.",
    typography: [font("DS Title", "Titres · Police de marque", null), font("DS Automobiles Pro", "Textes · Police de marque", null)],
    typographyNote: "Polices propriétaires référencées sur le site DS ; les noms sont présentés sans substitution d’échantillon.",
    colors: colors([["Noir", "#1A1B1B"], ["Gris chaud", "#9D8C83", "#1A1B1B"], ["Anthracite", "#3B3938"], ["Blanc", "#FFFFFF", "#1A1B1B"]]),
  },
  "devxr-cards": {
    period: "Application · 2026",
    direction: "Un vert vif signale les actions sur une base sombre et claire. La carte et le smartphone portent la démonstration de l’expérience augmentée.",
    typography: [inter],
    colors: colors([["Vert vif", "#B9FF5A", "#171816"], ["Encre", "#171816"], ["Fond clair", "#F4F4F0", "#171816"], ["Blanc", "#FFFFFF", "#171816"]]),
  },
  "leon-cyprien": {
    period: "Simulateur · 2025",
    direction: "Des commandes claires à côté d’une scène dominée par le bois et l’eau. La couleur distingue les actions sans concurrencer l’aménagement.",
    typography: archiveType,
    typographyNote: archiveNote,
    paletteNote: archivePalette,
    colors: colors([["Bleu interface", "#60B7FF", "#162336"], ["Fond pâle", "#F1F8FF", "#162336"], ["Eau", "#27A8BC", "#101818"], ["Bois", "#30160C"]]),
  },
  "vinyls-ar": {
    period: "Démonstration · 2026",
    direction: "Une interface effacée au profit de l’objet et de la vidéo. Les noirs du vinyle et les touches orangées du visuel composent l’ambiance.",
    typography: archiveType,
    typographyNote: archiveNote,
    paletteNote: archivePalette,
    colors: colors([["Vinyle", "#171717"], ["Orange", "#D67640", "#171717"], ["Gris", "#6E716E"], ["Blanc", "#FCFCFC", "#171717"]]),
  },
  "matiere-en-mouvement": {
    period: "Portail · 2022",
    direction: "Un cadre noir et blanc laisse la couleur aux shaders. Les liens condensés de Bebas Neue donnent un repère stable face à la matière en mouvement.",
    typography: [font("Bebas Neue", "Liens de navigation", '"Project Bebas Neue", Impact, sans-serif', "Sans serif condensée"), font("Cabin", "Textes · Police déclarée dans les styles", null)],
    colors: colors([["Noir", "#000000"], ["Blanc", "#FFFFFF", "#000000"], ["Bleu", "#0082FC", "#000000"], ["Gris sombre", "#252525"]]),
  },
  "cv-3d": {
    period: "Version CV26",
    direction: "Des titres étroits et monumentaux, des textes sobres et des fonds presque blancs. La scène 3D apporte le mouvement dans cette composition typographique.",
    typography: [font("Antonio", "Titres", '"Project Antonio", Impact, sans-serif', "Sans serif condensée"), inter],
    colors: colors([["Encre", "#111111"], ["Gris clair", "#F6F6F6", "#111111"], ["Bleu pâle", "#E6EAF5", "#111111"], ["Noir", "#050505"]]),
  },
  "portfolio-immersif-2022": {
    period: "Île interactive · Archive 2022",
    direction: "Un univers low poly aux couleurs franches. Le bleu de l’eau, les verts de l’île et les tons de terre donnent des repères dans l’espace.",
    typography: archiveType,
    typographyNote: archiveNote,
    paletteNote: archivePalette,
    colors: colors([["Ciel", "#32C1F2", "#132B34"], ["Végétation", "#94D776", "#132B34"], ["Sable", "#D5D779", "#132B34"], ["Terre", "#80533D"]]),
  },
};
