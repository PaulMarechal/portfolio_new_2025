import React, { useLayoutEffect, useMemo, useRef, useState } from "react";
import { IconX } from "@tabler/icons-react";
import { Link, useNavigate } from "react-router-dom";
import { projects } from "../data/projects";
import GlassRefraction from "./GlassRefraction";
import Header from "./Header";
import ProjectShowcase, { ScreenshotDepth } from "./ProjectShowcase";
import {
  animateProject,
  Arrow,
  finishProjectTransition,
  projectMotionEnabled,
} from "./Primitives";
import "./project-detail.css";

export function ProjectNotFound() {
  return (
    <section className="page-shell not-found">
      <p className="eyebrow">PROJET INTROUVABLE</p>
      <h1>Hors champ.</h1>
      <Link to="/projets" className="text-link">
        Retour à la collection <Arrow />
      </Link>
    </section>
  );
}

function ProjectVisual({ project }) {
  const cover = project.showcase?.cover;
  const preview = cover ? project.galleryPreview : project.thumbnail;
  const [source, setSource] = useState(cover?.image || project.image);
  const picture = (
    <div
      className="detail-hero-image"
      style={{ backgroundImage: `url("${preview}")` }}
    >
      <img
        src={source}
        alt={cover?.alt || project.imageAlt || `Vue du projet ${project.title}`}
        width={cover?.width}
        height={cover?.height}
        fetchpriority="high"
        onError={() => setSource(preview)}
      />
    </div>
  );
  return (
    <figure
      className="detail-cover"
      data-project-parallax={cover ? undefined : 24}
      data-parallax-opening={cover ? undefined : true}
    >
      {cover ? <ScreenshotDepth depth={14} opening>{picture}</ScreenshotDepth> : picture}
    </figure>
  );
}

function ProjectDesign({ design, tags }) {
  return (
    <section className="detail-design" id="detail-design" data-project-chapter>
      <header className="detail-design-heading">
        <h2 className="detail-section-title" tabIndex={-1}>
          Identité visuelle
        </h2>
        <p className="detail-design-direction">{design.direction}</p>
      </header>
      <div className="detail-design-grid">
        <div className="detail-brand-type">
          <h3>Typographies</h3>
          <dl className="detail-type-grid">
            {design.typography.map(({ use, name, type, family }) => (
              <div key={name}>
                <dt><span>{name}</span><span className="detail-type-kind">{type}</span></dt>
                <dd>
                  {family && <>
                    <span className="detail-type-sample" style={{ fontFamily: family }} aria-hidden="true">Aa</span>
                    <span className="detail-type-alphabet" style={{ fontFamily: family }} aria-hidden="true">abcdefghijklm<br />nopqrstuvwxyz<br />0123456789</span>
                  </>}
                  <span className="detail-type-caption">{use}</span>
                </dd>
              </div>
            ))}
          </dl>
          {!design.typography.length && <p className="detail-type-pending">Police à confirmer</p>}
          {design.typographyNote && <p className="detail-design-note">{design.typographyNote}</p>}
        </div>
        <div className="detail-brand-color">
          <h3>Couleurs principales</h3>
          <ul className="detail-swatches">
            {design.colors.map(({ name, hex, ink }) => (
              <li key={hex} style={{ backgroundColor: hex, color: ink }}>
                <code>{hex}</code>
                <strong>{name}</strong>
              </li>
            ))}
          </ul>
          {design.paletteNote && <p className="detail-design-note">{design.paletteNote}</p>}
        </div>
        <div className="detail-technologies">
          <h3>Technologies</h3>
          <dl>
            {(design.technologies ?? [{ use: "Outils et technologies", names: tags }]).map(({ use, names }) => (
              <div key={use}>
                <dt className={design.technologies ? undefined : "sr-only"}>{use}</dt>
                <dd>{names.map((name) => <span className="detail-technology-tag" key={name}>{name}</span>)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function waitForDialogRemoval(dialog, navigateBack) {
  if (!dialog.isConnected) return;
  return new Promise((resolve) => {
    const observer = new MutationObserver(() => {
      if (!dialog.isConnected) finish();
    });
    const finish = () => {
      observer.disconnect();
      clearTimeout(timeout);
      resolve();
    };
    const timeout = setTimeout(finish, 600);
    observer.observe(dialog.parentElement, { childList: true });
    navigateBack();
  });
}

function ProjectMinimap({ chapters, scroll }) {
  const surface = useRef(null);
  const [active, setActive] = useState(chapters[0].id);
  const [indicator, setIndicator] = useState(null);

  useLayoutEffect(() => {
    const navigation = surface.current;
    const measure = () => {
      const button = navigation.querySelector("button[aria-current]");
      if (!button) return;
      setIndicator({
        transform: `translate(${button.offsetLeft}px, ${button.offsetTop}px)`,
        width: button.offsetWidth,
        height: button.offsetHeight,
      });
    };
    measure();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    observer?.observe(navigation);
    navigation.querySelectorAll("button").forEach((button) => observer?.observe(button));
    window.addEventListener("resize", measure);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [active, chapters]);

  useLayoutEffect(() => {
    const viewport = scroll.current;
    const dialog = viewport.closest("dialog");
    const header = dialog.querySelector(".project-site-header");
    const article = viewport.firstElementChild;
    const sections = [...article.querySelectorAll("[data-project-chapter]")];
    const identity = sections.find((section) => section.id === "detail-design");
    const panels = [...article.querySelectorAll("[data-project-parallax], [data-project-depth]")].map((panel) => {
      const framed = panel.hasAttribute("data-project-depth");
      return {
        panel,
        depth: Number(panel.dataset.projectDepth ?? panel.dataset.projectParallax),
        opening: panel.hasAttribute("data-parallax-opening"),
        framed,
        property: framed ? "--detail-depth-position" : "--detail-parallax",
      };
    });
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame;

    const update = () => {
      frame = undefined;
      const headerHeight = header.offsetHeight;
      const height = viewport.clientHeight - headerHeight;
      if (height <= 0) return;
      const top = viewport.scrollTop;
      const range = viewport.scrollHeight - viewport.clientHeight;
      const viewportTop = viewport.getBoundingClientRect().top + headerHeight;
      const threshold = viewportTop + 48;
      let current = sections[0];
      if (range > 0 && range - top <= 2) {
        current = sections[sections.length - 1];
      } else {
        for (const section of sections) {
          if (section.getBoundingClientRect().top > threshold) break;
          current = section;
        }
      }
      const offsets = panels.map(({ panel, depth, opening, framed }) => {
        if (motion.matches) return 0;
        const rect = panel.getBoundingClientRect();
        if (rect.bottom < viewportTop - 100 || rect.top > viewportTop + height + 100) return 0;
        const distance = framed ? (height + rect.height) / 2 : height;
        const offset = opening
          ? top / height
          : (height / 2 - (rect.top - viewportTop + rect.height / 2)) / distance;
        const travel = Math.min(1, Math.max(-1, offset)) * depth;
        return framed ? travel.toFixed(2) : Math.round(travel);
      });
      panels.forEach(({ panel, property }, index) => {
        panel.style.setProperty(property, `${offsets[index]}px`);
      });
      const progress = range > 0 ? Math.min(1, Math.max(0, top / range)) : 0;
      dialog.style.setProperty("--detail-progress", progress);
      dialog.dataset.projectChapter = current.id;
      const navigationRect = surface.current.getBoundingClientRect();
      const identityRect = identity?.getBoundingClientRect();
      const navigationCenter = navigationRect.top + navigationRect.height / 2;
      dialog.dataset.projectControls = identityRect && navigationCenter >= identityRect.top
        && navigationCenter <= identityRect.bottom ? "light" : "dark";
      setActive(current.id);
    };
    const schedule = () => {
      if (frame === undefined) frame = requestAnimationFrame(update);
    };

    schedule();
    viewport.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(schedule);
    observer?.observe(article);
    observer?.observe(viewport);
    return () => {
      cancelAnimationFrame(frame);
      viewport.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
      observer?.disconnect();
      delete dialog.dataset.projectChapter;
      delete dialog.dataset.projectControls;
    };
  }, [chapters, scroll]);

  const goToChapter = (id) => {
    const viewport = scroll.current;
    const header = viewport.closest("dialog").querySelector(".project-site-header");
    const section = viewport.querySelector(`#${id}`);
    const heading = section.querySelector("h1, h2");
    const top = id === chapters[0].id
      ? 0
      : viewport.scrollTop + section.getBoundingClientRect().top
        - viewport.getBoundingClientRect().top - header.offsetHeight - 20;
    heading?.focus({ preventScroll: true });
    viewport.scrollTo({
      top: Math.max(0, top),
      behavior: projectMotionEnabled() ? "smooth" : "instant",
    });
  };

  return (
    <nav className="project-minimap liquid-glass liquid-glass-control" aria-label="Chapitres du projet" ref={surface}>
      <GlassRefraction surface={surface} />
      {indicator && <span className="project-minimap-indicator" style={indicator} aria-hidden="true" />}
      <ol>
        {chapters.map(({ id, label, shortLabel }) => (
          <li key={id}>
            <button
              type="button"
              aria-label={label}
              aria-controls={id}
              aria-current={active === id ? "location" : undefined}
              onClick={() => goToChapter(id)}
            >
              {shortLabel || label}
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default function ProjectDetail({ project, background }) {
  const dialog = useRef(null);
  const scroll = useRef(null);
  const heading = useRef(null);
  const thumbnail = useRef(null);
  const closeButton = useRef(null);
  const closing = useRef(false);
  const navigate = useNavigate();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const { showcase } = project;
  const hasGallery = Boolean(showcase || project.gallery?.length);
  const projectUrl = project.galleryUrl ?? project.url;
  const chapters = useMemo(() => {
    const list = [{
      id: "detail-overview",
      label: "Aperçu",
    }];
    if (hasGallery || project.video) {
      list.push({
        id: "detail-media",
        label: hasGallery ? "Captures" : "Démo",
      });
    }
    list.push({ id: "detail-story", label: "Le projet" });
    if (project.design) {
      list.push({ id: "detail-design", label: "Identité visuelle", shortLabel: "Identité" });
    }
    list.push({ id: "detail-next", label: "À suivre", shortLabel: "Suivant" });
    return list;
  }, [project, hasGallery]);

  useLayoutEffect(() => {
    const element = dialog.current;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
      if (previousFocus?.isConnected)
        previousFocus.focus({ preventScroll: true });
    };
  }, []);

  useLayoutEffect(() => {
    scroll.current.scrollTop = 0;
    heading.current.focus({ preventScroll: true });
  }, [project.id]);

  const close = async () => {
    if (closing.current) return;
    closing.current = true;
    const element = dialog.current;
    const fromGallery = background?.pathname === "/";
    const returnToSource = () => {
      if (!element.isConnected) return;
      if (background) navigate(-1);
      else navigate("/#selected-work", { replace: true });
    };
    await finishProjectTransition();
    if (!element.isConnected) return;

    if (projectMotionEnabled()) {
      const poster = fromGallery
        ? document.querySelector(".gallery-transition-poster")
        : null;
      if (
        poster?.dataset.projectId === project.id &&
        document.startViewTransition
      ) {
        const cover = element.querySelector(".detail-hero-image");
        const coverRect = cover.getBoundingClientRect();
        const scrollRect = scroll.current.getBoundingClientRect();
        const header = element.querySelector(".project-site-header");
        const coverVisible =
          coverRect.top >= scrollRect.top + header.offsetHeight &&
          coverRect.top + Math.min(120, coverRect.height / 2) < scrollRect.bottom;
        animateProject(
          coverVisible ? cover : thumbnail.current,
          () => waitForDialogRemoval(element, returnToSource),
          poster,
        );
        return;
      }
      if (element.animate) {
        const exit = element.animate(
          [{ opacity: 1 }, { opacity: 0, transform: "translateY(16px)" }],
          { duration: 220, easing: "ease-in", fill: "forwards" },
        );
        await exit.finished.catch(() => {});
      }
    }
    returnToSource();
  };

  return (
    <dialog
      ref={dialog}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      style={{
        "--detail-accent": project.detailAccent,
        "--detail-cover-ratio": showcase ? `${showcase.cover.width} / ${showcase.cover.height}` : undefined,
      }}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
    >
      <Header
        projectClose={closeButton}
        context={
          <div className="project-dialog-current" aria-hidden="true">
            <img ref={thumbnail} src={project.thumbnailSmall} alt="" />
            <span>{project.title}</span>
          </div>
        }
      />
      <button
        ref={closeButton}
        className="round-button project-dialog-close"
        type="button"
        aria-label="Fermer le projet"
        onClick={close}
      >
        <IconX size={22} stroke={1.4} aria-hidden="true" />
      </button>
      <div className="project-dialog-body">
        <div className="project-dialog-scroll" role="region" aria-label="Contenu du projet" ref={scroll} tabIndex={0}>
          <article className={`project-detail${showcase ? " project-detail--showcase" : ""}`} key={project.id}>
            <header className="project-detail-heading" id="detail-overview" data-project-chapter>
              <div className="detail-opening">
                <div className="detail-hero">
                  <p className="detail-project-meta">
                    {showcase?.period || project.year || "Archive"}
                  </p>
                  <h1 className="detail-title" id="project-dialog-title" ref={heading} tabIndex={-1}>
                    {project.title}
                  </h1>
                  <div className="detail-opening-intro">
                    <p className="detail-introduction">{project.description}</p>
                    {projectUrl && (
                      <a className="text-link detail-visit" href={projectUrl} target="_blank" rel="noreferrer">
                        {showcase ? "Voir le site actuel" : project.id === "aerobay" ? "Voir la refonte" : "Visiter le site"}
                      </a>
                    )}
                  </div>
                </div>
                <ProjectVisual project={project} />
              </div>
            </header>
            {(hasGallery || project.video) && <ProjectShowcase project={project} />}
            <section className="detail-story" id="detail-story" data-project-chapter>
              <div className="detail-lead">
                <h2 className="detail-chapter-label" tabIndex={-1}>Le projet</h2>
                <div className="detail-summary">
                  <h3>{project.headline}</h3>
                </div>
              </div>
              <div className="detail-sections">
                <div className="detail-story-context">
                  <h3>Le point de départ</h3>
                  <div className="detail-section-copy"><p>{project.context}</p></div>
                </div>
                <div className="detail-story-contribution">
                  <h3>Mon intervention</h3>
                  <div className="detail-section-copy">
                    {project.role && <p className="detail-role">{project.role}</p>}
                    <ul>
                      {project.contribution.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="detail-story-outcome">
                  <h3>Le résultat</h3>
                  <div className="detail-section-copy"><p>{project.outcome}</p></div>
                </div>
              </div>
            </section>
            {project.design && <ProjectDesign design={project.design} tags={project.tags} />}
            <section className="detail-next" id="detail-next" data-project-chapter>
              <h2 className="detail-chapter-label" tabIndex={-1}>Projet suivant</h2>
              <Link
                className="next-case"
                to={`/projets/${next.id}`}
                state={background ? { projectBackground: background } : undefined}
                replace={Boolean(background)}
              >
                <span className="next-case-title">{next.title}</span>
                <img src={next.thumbnailSmall} alt="" loading="lazy" />
              </Link>
            </section>
          </article>
        </div>
        <ProjectMinimap key={project.id} chapters={chapters} scroll={scroll} />
      </div>
    </dialog>
  );
}
