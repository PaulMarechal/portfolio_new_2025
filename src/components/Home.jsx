import React, { useRef } from "react";
import { Link } from "react-router-dom";
import {
  IconCode,
  IconDiamond,
  IconLayoutGrid,
  IconMessageCircle,
} from "@tabler/icons-react";
import { projects } from "../data/projects";
import { Arrow, Scene } from "./Primitives";
import ImmersiveGallery from "./ImmersiveGallery";
import useScrollStory from "./useScrollStory";
import "./home-motion.css";
const chapters = [
  ["signature", "Signature", "signature", IconDiamond],
  ["collection", "Galerie", "selected-work", IconLayoutGrid],
  ["approche", "Approche", "approche", IconCode],
  ["suite", "La suite", "la-suite", IconMessageCircle],
];

export default function Home({ activeIndex, setActiveIndex, reducedMotion }) {
  const { homeRef, story, chapter } = useScrollStory(reducedMotion);
  const heroAction = useRef(null);
  return (
    <div
      ref={homeRef}
      className={`home-page immersive-home ${reducedMotion ? "motion-reduced" : ""}`}
    >
      <nav className="story-minimap" aria-label="Chapitres de la page">
        <span className="story-progress" aria-hidden="true" />
        {chapters.map(([id, label, target, Icon]) => (
          <a
            key={id}
            href={`#${target}`}
            aria-label={label}
            aria-current={chapter === id ? "location" : undefined}
          >
            <Icon
              className="story-icon"
              size={18}
              stroke={1.15}
              aria-hidden="true"
            />
            <span className="story-label">{label}</span>
          </a>
        ))}
      </nav>
      <section
        id="signature"
        data-chapter="signature"
        className="hero-section"
        aria-labelledby="hero-title"
      >
        <div className="hero-atmosphere" aria-hidden="true" />
        <div className="hero-scene">
          <Scene
            mode="hero"
            projects={projects}
            activeIndex={0}
            reducedMotion={reducedMotion}
            scrollState={story}
            heroAction={heroAction}
          />
          <div className="hero-lens-caption">
            <span aria-hidden="true">
              <i /> GLISSER POUR ORIENTER
            </span>
            <button
              type="button"
              className="crystal-spin-button"
              aria-label={
                reducedMotion
                  ? "Voir une autre facette du diamant"
                  : "Accélérer la rotation du diamant"
              }
              onClick={() => heroAction.current?.()}
            >
              {reducedMotion ? "Changer de facette" : "Cliquer pour accélérer"}{" "}
              <span aria-hidden="true">↻</span>
            </button>
          </div>
        </div>
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            <span className="tiny-line" /> PAUL MARÉCHAL / PORTFOLIO
          </p>
          <h1 id="hero-title">
            PAUL
            <br />
            MARÉCHAL<span className="hero-period">.</span>
          </h1>
          <p className="hero-specialty">
            Front-end <span>·</span> 3D <span>·</span> WebXR
          </p>
          <p className="hero-description">
            Je donne une autre dimension
            <br />
            aux expériences sur le web.
          </p>
          <div className="hero-actions">
            <a href="#selected-work" className="text-link hero-cta">
              Explorer les projets <Arrow />
            </a>
            <Link to="/contact" className="hero-contact-link">
              Parlons de votre projet <Arrow direction="diagonal" />
            </Link>
          </div>
        </div>
        <div className="hero-floor" aria-hidden="true" />
        <div className="hero-bottom">
          <a href="#selected-work" className="scroll-cue">
            <span className="scroll-track" aria-hidden="true" /> FAIRE DÉFILER
            POUR EXPLORER
          </a>
          <p>INTERFACES. MATIÈRES. ÉMOTIONS.</p>
          <span className="hero-coordinates">PARIS, FR</span>
        </div>
      </section>
      <section
        id="selected-work"
        data-chapter="collection"
        className="selected-work"
        aria-labelledby="selected-title"
      >
        <ImmersiveGallery
          projects={projects}
          activeIndex={activeIndex}
          setActiveIndex={setActiveIndex}
          reducedMotion={reducedMotion}
          story={story}
        />
      </section>
      <section
        id="approche"
        data-chapter="approche"
        className="home-about paper-section"
        aria-labelledby="home-about-title"
      >
        <div className="home-about-grid">
          <h2 id="home-about-title">
            <span className="reveal-line">
              <span>Du code</span>
            </span>
            <span className="reveal-line">
              <span>
                à <em>l’immersion.</em>
              </span>
            </span>
          </h2>
          <div className="home-about-copy">
            <p>
              Une interface se regarde.
              <br />
              Une expérience se ressent.
            </p>
            <p>
              Je réunis développement front-end, design d’interaction et 3D
              temps réel pour créer des expériences à la fois sensibles et
              accessibles. Du produit métier à l’exploration WebXR, chaque
              détail a son rôle.
            </p>
            <Link to="/experience" className="text-link">
              Mon parcours <Arrow />
            </Link>
          </div>
        </div>
        <div className="expertise-row">
          <span>FRONT-END</span>
          <span>3D TEMPS RÉEL</span>
          <span>WEBXR</span>
          <span>UI / UX</span>
        </div>
      </section>
      <section
        id="la-suite"
        data-chapter="suite"
        className="home-contact"
        aria-labelledby="home-contact-title"
      >
        <h2 id="home-contact-title">
          Une idée en tête ?<br />
          <span>Donnons-lui vie.</span>
        </h2>
        <Link to="/contact" className="contact-invitation">
          Parlons de votre projet{" "}
          <span className="round-button">
            <Arrow direction="diagonal" />
          </span>
        </Link>
      </section>
    </div>
  );
}
