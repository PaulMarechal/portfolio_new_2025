# Paul Maréchal — Galerie optique

Portfolio React 18 / React Three Fiber : galerie orbitale, lentille réfractive et fiches de projets, avec une composition dédiée au mobile.

## Développement

Node 22 recommandé (`.nvmrc`), Node 20 minimum.

```sh
nvm use
npm ci
npm start
```

Ouvrir `http://localhost:3000/portfolio/`. Le préfixe `/portfolio` existant est conservé.

```sh
npm test -- --watchAll=false --watchman=false --runInBand
npm run build
```

Le build est écrit dans `build/`. Le serveur de production doit servir `index.html` pour les routes `/portfolio/*`, notamment les fiches `/portfolio/projets/:id`.

## Contenus

`src/data/projects.js` est la source commune de la galerie et des 12 fiches. L’union des projets des anciennes pages est conservée ; les variantes DevXR et réalité mixte sont présentées dans les galeries d’archives. Léon et Cyprien regroupe les anciennes entrées du simulateur de terrasse. Portail paulmarechal.xyz regroupe les anciennes entrées de la page d’accueil animée de 2022. Une destination devenue indisponible reste documentée, sans bouton vers un site en erreur.

Les 66 captures fournies le 3 décembre 2026 sont intégrées dans `src/data/projectCaptures.js` : Aero-Bay (10), Catacombes (13), CV (8), DevXR (7), Cards (3), Studio (10), DS N°8 (4), Sophie Maréchal (3), portail (4) et ancien portfolio (4). `src/data/projectCaptureSources.json` conserve la correspondance avec chaque fichier fourni et son empreinte SHA-256. Les images sont optimisées en WebP sans recadrage. Les versions antérieures sont accessibles séparément sous « Versions précédentes » ; les anciennes vues redondantes de Studio ne sont plus ajoutées à sa galerie. Les vues complémentaires ordinateur/mobile du cabinet sont conservées sans répéter la capture 2025 sous la galerie. Images locales : `public/assets/images/projects/captures/`.

Les fiches distinguent une accroche, un résumé, le contexte, l’intervention et le résultat. `src/data/projectIdentities.js` documente les palettes et typographies des projets (la refonte Sophie Maréchal reste dans `projects.js`). La période précise la version concernée. Les palettes des trois démonstrations sans sources sont indicatives ; leurs polices sont signalées comme restant à confirmer. Les échantillons Inter, Antonio et Bebas Neue sont hébergés localement, avec leurs licences dans `public/licenses/project-fonts/`. Les polices propriétaires DS sont nommées sans faux échantillon.

## Rendu et accessibilité

- Scènes 3D chargées séparément du contenu et suspendues hors écran et lorsque l’onglet est masqué.
- Galerie 3D montée à l’approche de l’écran, avec captures en décalage et titres superposés. Les vignettes locales en 640/1280 px gardent leurs proportions. Les vignettes DS N°8 excluent les bandes transparentes du fichier d’archive.
- Défilement en boucle dans les deux sens par molette, trackpad, glissement ou flèches, avec inertie, profondeur et réaction au survol. La molette verticale reste libre hors de la scène. Ctrl/Cmd + molette conserve le zoom et Échap rend le défilement à la page jusqu’au prochain survol.
- Repères cliquables des 12 projets, commandes clavier flèches/Home/End et progression par chapitres dans la navigation latérale.
- Ouverture : pierre taillée en verre avec couronne, ceinture et pavillon. Un matériau de réfraction trace les rayons dans le volume fermé (trois rebonds sur ordinateur, deux sur mobile), à partir d'un studio local. Une réflexion de surface distincte, pondérée par le Fresnel, capte les bandes blanches du studio ; la contribution réfractée diffuse est atténuée pour éviter un voile gris. Le corps est composé avec un alpha de base de 9 %, renforcé progressivement sur les reflets intermédiaires, les éclats et la silhouette : le fond de la page reste visible à travers le volume. Les projets sont décrits par des panneaux virtuels répartis autour de la pierre, échantillonnés depuis un atlas local en haute définition. Le cadrage élargi et la réduction du voile diffus rendent les pages plus reconnaissables dans les reflets, sans renforcer l’opacité du corps du verre. Les rayons réfléchis et, plus discrètement, les rayons sortant du volume déterminent leur apparition, leur perspective et leur déplacement ; aucune image n’est appliquée aux UV des facettes. L’atlas est limité à 3072² sur ordinateur et 1536² sur mobile, sans capture de scène supplémentaire par image.
- Interaction du cristal : le survol lance une rotation lente ; chaque clic accélère immédiatement la rotation et cumule son impulsion avec les précédentes, jusqu’à un plafond de 16 rad/s. La vitesse diminue ensuite progressivement. Une simple pression conserve l’impulsion en cours ; dès qu’un véritable glissement commence, la rotation automatique cède la place au contrôle manuel. Le glissement à la souris oriente le diamant sur deux axes avec une courte inertie ; un glissement horizontal tactile le fait tourner en préservant le défilement vertical natif. La capture du pointeur conserve le geste hors de la pierre, et toute annulation coupe l'inertie. Un glissement ne déclenche pas l'accélération du clic. Un bouton HTML permet aussi d'activer cette dernière au clavier ou au toucher. En mouvement réduit, le glissement reste direct, sans inertie, et le bouton change immédiatement de facette.
- Qualité et résolution adaptées aux appareils ; pas d’environnement HDRI téléchargé depuis un service tiers.
- Commandes HTML équivalentes aux interactions 3D, sélection tactile, navigation clavier et mouvement réduit.
- Repli par image si WebGL est indisponible.
- Fiches projet en plein écran avec le menu principal visible et une croix de fermeture. Échap ferme la fiche. Avec View Transitions, l’image relie la carte à sa fiche dans les deux sens. Au retour, la galerie retrouve sa position et sa sélection.
- Montserrat hébergée localement, licence OFL dans `public/assets/fonts/OFL.txt`.

Le formulaire conserve le point d’entrée Formspree existant. Les tests simulent les réponses d’erreur et de succès ; aucun message réel n’est envoyé pendant les vérifications.
