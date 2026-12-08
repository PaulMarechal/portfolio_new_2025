import React, { useEffect, useRef } from "react";
import Lenis from "lenis";
import { Link } from "react-router-dom";
import {
  IconAugmentedReality,
  IconBox,
  IconBrandCss3,
  IconBrandJavascript,
  IconBrandReact,
  IconBrandThreejs,
  IconCards,
  IconCode,
  IconDeviceDesktopCode,
  IconGauge,
  IconLayout,
  IconPlane,
  IconSearch,
  IconSparkles,
  IconTimeline,
} from "@tabler/icons-react";
import { projects } from "../data/projects";
import GlassRefraction from "./GlassRefraction";
import { Arrow, ProjectLink } from "./Primitives";
import "lenis/dist/lenis.css";
import "./experience.css";

const assetBase = process.env.PUBLIC_URL || "";
const journeyProjects = [
  {
    name: "Aero-Bay",
    role: "Responsable IT",
    text: "Refonte du front-end, composants réutilisables, interfaces métier, performance et référencement d’une plateforme B2B aéronautique.",
    href: "https://www.aero-bay.com/",
    image: "thumbnails/aerobay-1280.webp",
    alt: "Accueil de la refonte Aero-Bay avec un hangar aéronautique en arrière-plan",
    width: 1269,
    height: 714,
  },
  {
    name: "DevXR",
    role: "Création & développement",
    text: "Explorer la 3D dans le navigateur, puis construire un écosystème autour de la publication de modèles 3D et des expériences augmentées.",
    href: "https://devxr.fr/",
    image: "projects/devxr-studio-interface.webp",
    alt: "Éditeur de DevXR Studio avec le modèle Frame House et son panneau de réglages",
    width: 2084,
    height: 1059,
  },
];
const practices = [
  {
    id: "interfaces",
    name: "Interfaces",
    project: "sophie-marechal",
    projectName: "Sophie Maréchal",
    text: "Une hiérarchie claire, des composants réutilisables et une attention constante aux usages.",
    skills: [
      { name: "React", icon: IconBrandReact, color: "97 218 251" },
      { name: "JavaScript", icon: IconBrandJavascript, color: "255 219 92" },
      { name: "CSS", icon: IconBrandCss3, color: "147 167 255" },
      { name: "UI & UX", icon: IconLayout, color: "232 166 248" },
    ],
    visuals: [
      {
        image: "projects/sophie-refonte-accueil.webp",
        alt: "Accueil du cabinet Sophie Maréchal sur ordinateur",
        width: 1490,
        height: 1160,
      },
      {
        image: "projects/sophie-refonte-accueil-mobile.webp",
        alt: "Adaptation de la même page sur mobile",
        width: 408,
        height: 867,
      },
    ],
  },
  {
    id: "immersion",
    name: "Immersion",
    project: "catacombes",
    projectName: "Catacombes",
    text: "La lumière, les matières et l’interaction pour donner une présence aux expériences web.",
    skills: [
      { name: "Three.js", icon: IconBrandThreejs, color: "224 225 246" },
      { name: "R3F", icon: IconBox, color: "108 220 238" },
      { name: "GLSL", icon: IconCode, color: "205 161 255" },
      { name: "WebXR", icon: IconAugmentedReality, color: "255 151 200" },
    ],
    visuals: [
      {
        image: "thumbnails/catacombes-1280.webp",
        alt: "Relevé 3D de la salle Guérinet dans l’expérience Catacombes",
        width: 1280,
        height: 720,
      },
    ],
  },
  {
    id: "precision",
    name: "Précision",
    project: "leon-cyprien",
    projectName: "Léon et Cyprien",
    text: "Des réglages fins et des interactions fluides, avec une attention portée à la performance.",
    skills: [
      { name: "Animation", icon: IconTimeline, color: "255 172 113" },
      { name: "Performance", icon: IconGauge, color: "122 232 185" },
      { name: "SEO", icon: IconSearch, color: "159 202 255" },
    ],
    visuals: [
      {
        image: "thumbnails/terrasse-3d-1280.webp",
        alt: "Panneau de dimensions et aperçu en temps réel du simulateur de terrasse Léon et Cyprien",
        width: 1280,
        height: 649,
      },
    ],
  },
];

const bentoProjects = [
  { id: "devxr-studio", area: "studio", summary: "Éditeur 3D", icon: IconBrandThreejs, color: "255 164 112" },
  { id: "ds-n8", area: "ds", summary: "Réalité augmentée", icon: IconAugmentedReality, color: "249 191 123" },
  { id: "aerobay", area: "aerobay", summary: "Plateforme B2B", icon: IconPlane, color: "111 199 255", extraCapture: "Configurateur de cockpit" },
  { id: "devxr-cards", area: "cards", summary: "Cartes augmentées", icon: IconCards, color: "202 167 255" },
  { id: "cv-3d", area: "cv", summary: "Parcours interactif", icon: IconDeviceDesktopCode, color: "255 157 204" },
  { id: "matiere-en-mouvement", area: "portail", name: "Portail 3D", summary: "WebGL & shaders", icon: IconSparkles, color: "130 231 197" },
].map((tile) => ({ ...tile, project: projects.find(({ id }) => id === tile.id) }));

function BentoProject({ area, name, summary, icon: Icon, color, project, extraCapture }) {
  const labelSurface = useRef(null);
  const { src, small, width, height, alt } = project.collectionImage;
  const extra = extraCapture && project.gallery?.find(({ label }) => label === extraCapture);
  const desktopSize = ["aerobay", "studio", "cv"].includes(area) ? "min(36vw, 580px)" : "22vw";

  return (
    <ProjectLink
      className={`experience-bento-project experience-bento-project--${area}`}
      to={`/projets/${project.id}`}
      style={{ gridArea: area, "--project-accent": color }}
      aria-label={`Voir le projet ${name ?? project.title}`}
      aria-describedby={`bento-${area}-summary`}
      data-experience-reveal=""
    >
      <div className="experience-bento-project-heading liquid-glass" ref={labelSurface}>
        <GlassRefraction surface={labelSurface} displacement={11} />
        <span className="experience-bento-project-icon">
          <Icon size={20} stroke={1.6} aria-hidden="true" />
        </span>
        <div>
          <h3>{name ?? project.title}</h3>
          <p id={`bento-${area}-summary`}>{summary}</p>
        </div>
      </div>
      <div className="experience-bento-project-art">
        <img
          src={small ?? src}
          srcSet={small ? `${small} 640w, ${src} ${width}w` : undefined}
          sizes={`(min-width: 1000px) ${desktopSize}, ${area === "studio" ? "90vw" : "45vw"}`}
          alt={alt ?? ""}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
        />
        {extra && (
          <img
            src={extra.image}
            alt={extra.alt}
            width={extra.width}
            height={extra.height}
            loading="lazy"
            decoding="async"
          />
        )}
      </div>
    </ProjectLink>
  );
}

const interests = [
  {
    id: "cuisine",
    name: "Cuisine",
    alt: "Des mains étirent une pâte farinée sur une table en bois.",
    detail: "J’ai commencé dans la restauration et je cuisine toujours sur mon temps libre.",
  },
  {
    id: "cinema",
    name: "Cinéma",
    alt: "Un projecteur éclaire une salle aux fauteuils de velours rouge.",
  },
  {
    id: "musique",
    name: "Musique",
    alt: "Le bras de lecture d’une platine est posé sur un vinyle.",
  },
];

export default function Experience({ reducedMotion }) {
  const page = useRef(null);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const lenis = new Lenis({
      eventsTarget: page.current,
      autoRaf: true,
      syncTouch: false,
      stopInertiaOnNavigate: true,
      virtualScroll: () => document.body.style.overflow !== "hidden",
    });

    return () => lenis.destroy();
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || typeof IntersectionObserver !== "function")
      return undefined;

    const targets = [...page.current.querySelectorAll("[data-experience-reveal]")];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;

          target.dataset.experienceReveal = "visible";
          observer.unobserve(target);
        }
      },
      { threshold: 0.08 },
    );

    for (const target of targets) {
      // Initial and restored viewports should display their content immediately.
      if (target.getBoundingClientRect().top < window.innerHeight) continue;

      target.dataset.experienceReveal = "pending";
      observer.observe(target);
    }

    return () => {
      observer.disconnect();
      for (const target of targets) target.dataset.experienceReveal = "";
    };
  }, [reducedMotion]);

  return (
    <div ref={page} className="experience-page">
      <div className="experience-inner">
        <header className="experience-intro">
          <div className="experience-intro-copy">
            <p className="eyebrow experience-kicker">
              <span className="tiny-line" aria-hidden="true" /> À propos
            </p>
            <h1>
              <span className="experience-title-line">
                <span>Du code</span>
              </span>{" "}
              <span className="experience-title-line">
                <span>à l’immersion.</span>
              </span>
            </h1>
            <p className="experience-lead">
              Je conçois des interfaces et des expériences web vivantes, entre
              développement front‑end, 3D temps réel et design d’interaction.
            </p>
            <a className="text-link experience-scroll-link" href="#parcours">
              Découvrir mon parcours <Arrow direction="down" />
            </a>
          </div>
          <figure className="experience-portrait" data-experience-reveal="">
            <div className="experience-portrait-image">
              <img
                src={`${assetBase}/assets/images/experience/paul_img.webp`}
                alt="Portrait de Paul Maréchal"
                width="1626"
                height="2223"
                fetchpriority="high"
              />
            </div>
            <figcaption>
              Paul Maréchal <span>Développeur front-end & 3D</span>
            </figcaption>
          </figure>
        </header>

        <section
          className="experience-profile experience-section"
          aria-labelledby="experience-profile-title"
        >
          <div className="experience-section-heading" data-experience-reveal="">
            <p className="eyebrow experience-kicker">Une même envie de créer</p>
            <h2 id="experience-profile-title">
              Le sens du détail.{" "}
              <span>Le goût d’explorer.</span>
            </h2>
          </div>
          <div className="experience-profile-copy" data-experience-reveal="">
            <p>
              J’ai toujours aimé créer. D’abord dans la cuisine et le service,
              aujourd’hui dans le code, avec la 3D comme langage pour imaginer
              des expériences immersives.
            </p>
            <p>
              Mon travail se situe à la rencontre de l’interface, de l’animation
              et de la performance. J’aime autant façonner un parcours clair que
              trouver la lumière qui donne vie à une scène.
            </p>
            <Link className="text-link" to="/projets">
              Explorer mes projets <Arrow direction="diagonal" />
            </Link>
          </div>
        </section>

        <section
          id="parcours"
          tabIndex={-1}
          className="experience-journey experience-section"
          aria-labelledby="experience-journey-title"
        >
          <div
            className="experience-section-heading experience-journey-heading"
            data-experience-reveal=""
          >
            <p className="eyebrow experience-kicker">Parcours</p>
            <h2 id="experience-journey-title">
              De la matière{" "}
              <span>au numérique.</span>
            </h2>
          </div>
          <div className="experience-journey-grid">
            <article
              className="experience-journey-origin"
              data-experience-reveal=""
            >
              <div className="experience-journey-origin-copy">
                <h3>De la cuisine au code.</h3>
                <p>
                  J’ai commencé dans la restauration haut de gamme, en cuisine
                  et en service. En me reconvertissant dans le développement web,
                  j’ai retrouvé ce goût du détail dans la conception d’interfaces
                  et d’expériences interactives.
                </p>
              </div>
              <img
                src={`${assetBase}/assets/images/experience/geste-en-cuisine.webp`}
                alt=""
                width="1350"
                height="900"
                loading="lazy"
                decoding="async"
              />
            </article>

            {journeyProjects.map((item) => (
              <article
                className="experience-journey-project"
                key={item.name}
                data-experience-reveal=""
              >
                <img
                  src={`${assetBase}/assets/images/${item.image}`}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                />
                <div className="experience-journey-project-copy">
                  <p className="eyebrow experience-kicker">{item.role}</p>
                  <h3>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.name}
                      <span className="round-button">
                        <Arrow direction="diagonal" />
                      </span>
                    </a>
                  </h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}

            <article
              className="experience-journey-teaching"
              data-experience-reveal=""
            >
              <h3>Transmettre la 3D.</h3>
              <p>
                À l’IIM, à Nanterre, j’enseigne Three.js et React Three Fiber.
              </p>
            </article>
          </div>
        </section>

        <section
          id="savoir-faire"
          className="experience-practices experience-section"
          aria-labelledby="experience-practices-title"
        >
          <h2 className="sr-only" id="experience-practices-title">Savoir-faire</h2>
          <div className="experience-practice-grid">
            {practices.map((practice) => (
              <article
                className={`experience-practice experience-practice--${practice.id}`}
                key={practice.id}
                aria-labelledby={`experience-practice-${practice.id}`}
                data-experience-reveal=""
              >
                <ProjectLink
                  className="experience-practice-feature"
                  to={`/projets/${practice.project}`}
                  aria-labelledby={`experience-practice-${practice.id} experience-practice-link-${practice.id}`}
                  aria-describedby={`experience-practice-${practice.id}-description`}
                >
                  <div className="experience-practice-copy">
                    <h3 id={`experience-practice-${practice.id}`}>{practice.name}</h3>
                    <p id={`experience-practice-${practice.id}-description`}>{practice.text}</p>
                  </div>
                  <div className="experience-practice-art">
                    {practice.visuals.map((visual) => (
                      <img
                        key={visual.image}
                        src={`${assetBase}/assets/images/${visual.image}`}
                        alt={visual.alt}
                        width={visual.width}
                        height={visual.height}
                        loading="lazy"
                        decoding="async"
                      />
                    ))}
                  </div>
                  <span className="sr-only" id={`experience-practice-link-${practice.id}`}>
                    Voir le projet {practice.projectName}
                  </span>
                </ProjectLink>
                <ul className="experience-practice-skills" aria-label="Technologies et compétences">
                  {practice.skills.map(({ name, icon: Icon, color }) => (
                    <li key={name}>
                      <span className="experience-skill-icon" style={{ "--skill-color": color }}>
                        <Icon size={22} stroke={1.65} aria-hidden="true" />
                      </span>
                      {name}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
            <div className="experience-bento-projects">
              {bentoProjects.map((tile) => <BentoProject key={tile.id} {...tile} />)}
            </div>
          </div>
        </section>

        <section
          className="experience-outside experience-section"
          aria-labelledby="experience-outside-title"
        >
          <div className="experience-outside-heading" data-experience-reveal="">
            <h2 id="experience-outside-title">En dehors de l’écran.</h2>
            <p>J’aime partir en randonnée, à pied comme à vélo.</p>
          </div>
          <div className="experience-interest-grid">
            <figure
              className="experience-interest experience-interest--travel"
              data-experience-reveal=""
            >
              <img
                src={`${assetBase}/assets/images/experience/hors-ecran-randonnees.webp`}
                alt=""
                width="1296"
                height="864"
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <h3>Un tour du monde à vélo</h3>
                <p className="experience-travel-distance">
                  <span>Plus de</span>{" "}
                  <strong>10&nbsp;000 <span>km</span></strong>{" "}
                  <span>parcourus avec un ami.</span>
                </p>
              </figcaption>
            </figure>
            {interests.map((interest) => (
              <figure
                className={`experience-interest experience-interest--${interest.id}`}
                key={interest.id}
                data-experience-reveal=""
              >
                <img
                  src={`${assetBase}/assets/images/experience/hors-ecran-${interest.id}.webp`}
                  alt={interest.alt}
                  width="1296"
                  height="864"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>
                  <h3>{interest.name}</h3>
                  {interest.detail && <p>{interest.detail}</p>}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
        <div className="experience-next experience-section" data-experience-reveal="">
          <p className="eyebrow experience-kicker">Une idée à faire vivre ?</p>
          <Link className="experience-contact-link" to="/contact">
            Parlons-en.
            <span className="round-button">
              <Arrow direction="diagonal" />
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
