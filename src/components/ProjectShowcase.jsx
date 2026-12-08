import React from "react";
import ScreenshotLoop, { ScreenshotCaption } from "./ScreenshotLoop";
import "./project-showcase.css";

export function ScreenshotDepth({ depth, opening = false, children }) {
  return (
    <div className="detail-depth-frame" data-project-depth={depth} data-parallax-opening={opening || undefined}>
      <div className="detail-depth-plane">{children}</div>
    </div>
  );
}

function Screenshot({ shot }) {
  const { image, alt, label, width, height } = shot;
  return (
    <figure className="detail-showcase-shot">
      <img src={image} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
      <ScreenshotCaption image={image} label={label} />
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
        {project.galleryIntro && <p>{project.galleryIntro}</p>}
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
          <summary>Versions précédentes · {project.archiveGallery.length} captures</summary>
          {project.archiveGallery.map((shot) => <Screenshot key={shot.image} shot={shot} />)}
        </details>
      )}
    </section>
  );
}
