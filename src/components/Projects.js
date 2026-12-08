import React, { useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { IconArrowsHorizontal } from "@tabler/icons-react";
import { projects } from "../data/projects";
import { Arrow, ProjectLink, useReducedMotion } from "./Primitives";
import GlassRefraction from "./GlassRefraction";
import ProjectPrint, { projectPrintPose } from "./ProjectPrint";
import useProjectCylinder, { projectOffset } from "./useProjectCylinder";
import "./project-cylinder.css";

const categories = ["Tous", "Web & produit", "3D & XR", "Explorations"];
const formatCount = (index) => String(index).padStart(2, "0");

function ProjectCard({ project, index, position, lean, count, active, reducedMotion, onFocus }) {
  const action = useRef(null);
  const offset = projectOffset(index, position, count);
  const distance = Math.abs(offset);
  const { src, small, width, height, alt } = project.collectionImage;

  return (
    <ProjectLink
      className="project-card"
      to={`/projets/${project.id}`}
      aria-label={`Voir le projet ${project.title}`}
      aria-current={active || undefined}
      draggable={false}
      data-active={active || undefined}
      data-face-on={(offset === 0 && lean === 0) || undefined}
      data-in-range={distance < 1.49 || undefined}
      style={{
        ...projectPrintPose(offset, lean),
        "--orbit-aspect": width / height,
      }}
      onFocus={onFocus}
    >
      <div className="project-image-wrap">
        <img
          src={small || src}
          srcSet={small ? `${small} 640w, ${src} ${width}w` : undefined}
          sizes={small ? "(max-width: 720px) 75vw, (max-width: 1520px) 43vw, 650px" : undefined}
          alt={alt || ""}
          loading={distance < 1.7 ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
          width={width}
          height={height}
        />
        {!reducedMotion && distance < 1.6 && (
          <ProjectPrint src={src} small={small} />
        )}
      </div>
      <span className="cylinder-card-action liquid-glass liquid-glass-control" ref={action} aria-hidden="true">
        {active && <GlassRefraction surface={action} />}
        Voir le projet <Arrow direction="diagonal" />
      </span>
    </ProjectLink>
  );
}

function ProjectCylinder({ items }) {
  const reducedMotion = useReducedMotion();
  const { viewport, viewportProps, position, lean, activeIndex, settledIndex, move, select } =
    useProjectCylinder(items.length, reducedMotion);
  const previousButton = useRef(null);
  const nextButton = useRef(null);
  const stageId = useId();
  const instructionsId = useId();
  const active = items[activeIndex];

  function onKeyDown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next = {
      ArrowLeft: (activeIndex - 1 + items.length) % items.length,
      ArrowRight: (activeIndex + 1) % items.length,
      Home: 0,
      End: items.length - 1,
    }[event.key];

    if (event.target.closest(".project-card")) {
      select(next, true);
      viewport.current.querySelectorAll(".project-card")[next].focus({ preventScroll: true });
    } else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      move(event.key === "ArrowLeft" ? -1 : 1);
    } else {
      select(next);
    }
  }

  return (
    <section
      className="project-cylinder"
      aria-label="Galerie des projets"
      onKeyDown={onKeyDown}
    >
      <p className="sr-only" id={instructionsId}>
        Utilisez la molette, le glissement ou les flèches gauche et droite pour parcourir les projets.
      </p>
      <div
        className="cylinder-stage"
        id={stageId}
        ref={viewport}
        role="group"
        aria-label="Aperçus des projets"
        aria-describedby={instructionsId}
        tabIndex={0}
        data-flat={reducedMotion || undefined}
        {...viewportProps}
      >
        <div className="cylinder-perspective">
          {items.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              position={position}
              lean={lean}
              count={items.length}
              active={index === activeIndex}
              reducedMotion={reducedMotion}
              onFocus={(event) => {
                if (event.currentTarget.matches(":focus-visible")) select(index, true);
              }}
            />
          ))}
        </div>
        <span className="cylinder-gesture" aria-hidden="true">
          <IconArrowsHorizontal size={17} stroke={1.5} />
          <span className="cylinder-gesture-touch">Balayez horizontalement</span>
          <span className="cylinder-gesture-pointer">Défilez ou faites glisser</span>
        </span>
      </div>
      <div className="cylinder-caption">
        <div className="cylinder-project">
          <p className="cylinder-meta">{active.category} <span>·</span> {active.year}</p>
          <h2>{active.title}</h2>
          <p className="cylinder-subtitle">{active.subtitle}</p>
        </div>
        {items.length > 1 && (
          <div className="cylinder-navigation" aria-label="Navigation dans les projets" role="group">
            <div className="cylinder-count" aria-hidden="true">
              <span>{formatCount(activeIndex + 1)}</span>
              <span className="cylinder-count-line" />
              <span>{formatCount(items.length)}</span>
            </div>
            <button
              type="button"
              ref={previousButton}
              className="liquid-glass liquid-glass-control"
              aria-label="Projet précédent"
              aria-controls={stageId}
              onClick={() => move(-1)}
            >
              <GlassRefraction surface={previousButton} />
              <Arrow direction="left" />
            </button>
            <button
              type="button"
              ref={nextButton}
              className="liquid-glass liquid-glass-control"
              aria-label="Projet suivant"
              aria-controls={stageId}
              onClick={() => move(1)}
            >
              <GlassRefraction surface={nextButton} />
              <Arrow />
            </button>
          </div>
        )}
      </div>
      <p className="sr-only" role="status" aria-atomic="true">
        {items[settledIndex].title}, projet {settledIndex + 1} sur {items.length}
      </p>
    </section>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("Tous");
  const filters = useRef(null);
  const filtered = filter === "Tous"
    ? projects
    : projects.filter((project) => project.category === filter);

  return (
    <div className="collection-page">
      <header className="collection-intro">
        <h1>Projets<span>.</span></h1>
        <p>Des interfaces métier aux mondes en trois dimensions.</p>
      </header>
      <div className="collection-toolbar">
        <div
          className="project-filters liquid-glass liquid-glass-control"
          ref={filters}
          role="group"
          aria-label="Filtrer les projets"
        >
          <GlassRefraction surface={filters} />
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <p className="collection-total" role="status">{filtered.length} projets</p>
      </div>
      <ProjectCylinder key={filter} items={filtered} />
      <div className="collection-outro">
        <p>Un projet à imaginer ensemble ?</p>
        <Link to="/contact" className="text-link">
          Ouvrons la conversation <Arrow />
        </Link>
      </div>
    </div>
  );
}
