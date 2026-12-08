import React from "react";
import { IconChevronDown } from "@tabler/icons-react";
import ScreenshotLoop from "./ScreenshotLoop";
import "./project-showcase.css";

export function ScreenshotDepth({ depth, opening = false, children }) {
  return (
    <div className="detail-depth-frame" data-project-depth={depth} data-parallax-opening={opening || undefined}>
      <div className="detail-depth-plane">{children}</div>
    </div>
  );
}

function Screenshot({ shot }) {
  const { image, alt, width, height } = shot;
  return (
    <figure className="detail-showcase-shot">
      <img src={image} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
    </figure>
  );
}

export default function ProjectShowcase({ project }) {
  const { showcase, video } = project;
  const shots = showcase
    ? [
      ...showcase.desktop.map((shot) => ({ ...shot, label: `${shot.label} · Ordinateur` })),
      ...showcase.mobile.map((shot) => ({ ...shot, label: `${shot.label} · Mobile` })),
    ]
    : project.gallery ?? [];

  return (
    <section className="detail-media detail-showcase" id="detail-media" data-project-chapter>
      <header className="detail-section-heading detail-showcase-heading">
        <h2 className="detail-section-title" tabIndex={-1}>
          {shots.length ? project.galleryTitle ?? "Captures du projet" : "L’expérience en mouvement"}
        </h2>
      </header>
      {video && (
        <video controls playsInline preload="none" poster={project.image} aria-label={`Démonstration de ${project.title}`}>
          <source src={video} type="video/mp4" />
          Votre navigateur ne peut pas lire cette vidéo.{" "}
          <a href={video}>Ouvrir la vidéo</a>
        </video>
      )}
      {shots.length > 1 && <ScreenshotLoop shots={shots} />}
      {shots.length === 1 && (
        <div className="detail-showcase-single">
          <Screenshot shot={shots[0]} />
        </div>
      )}
      {project.archiveGallery?.length > 0 && (
        <details className="detail-showcase-archive">
          <summary>
            <span>Version{project.archiveGallery.length > 1 ? "s" : ""} précédente{project.archiveGallery.length > 1 ? "s" : ""}</span>
            <span className="detail-archive-count">{project.archiveGallery.length} capture{project.archiveGallery.length > 1 ? "s" : ""}</span>
            <IconChevronDown className="detail-archive-chevron" size={20} stroke={1.5} aria-hidden="true" />
          </summary>
          {project.archiveGallery.map((shot) => <Screenshot key={shot.image} shot={shot} />)}
        </details>
      )}
    </section>
  );
}
