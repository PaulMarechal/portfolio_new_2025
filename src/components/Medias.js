import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ProjectLink, useReducedMotion } from "./Primitives";
import "./medias.css";

const assetBase = process.env.PUBLIC_URL || "";

const articles = [
  {
    id: "mac4ever",
    name: "Mac4Ever",
    category: "Technologie & innovation",
    title: "Une plongée virtuelle dans les catacombes interdites de Paris.",
    text: "Le projet Catacombes et la captation LiDAR de l’iPhone, au service d’une exploration immersive du patrimoine souterrain.",
    url: "https://www.mac4ever.com/divers/185476-plongee-virtuelle-dans-les-catacombes-interdites-de-paris",
  },
  {
    id: "numerama",
    name: "Numerama",
    category: "Culture numérique",
    title: "Explorer les catacombes en 3D et en réalité virtuelle.",
    text: "Une autre façon de découvrir les souterrains parisiens : une visite interactive accessible directement dans le navigateur.",
    url: "https://www.numerama.com/tech/1266844-visitez-les-catacombes-de-paris-en-3d-et-en-vr-avec-ce-site.html",
  },
  {
    id: "paris-zigzag",
    name: "Paris ZigZag",
    category: "Patrimoine & découvertes",
    title: "Un nouveau regard sur le Paris souterrain.",
    text: "Une exploration du patrimoine caché de la capitale, à la rencontre de l’histoire, de la culture et de l’expérience numérique.",
    url: "https://www.pariszigzag.fr/insolite/histoire-insolite-paris/une-visite-inedite-dans-les-catacombes-patrimoine-meconnu-des-souterrains-parisiens",
  },
];

function MediaArrow({ down = false }) {
  return (
    <svg className="medias-arrow" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={down ? "M12 4v16M5 13l7 7 7-7" : "M6 18 18 6M6 6h12v12"} stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LinkArrow() {
  return <span className="medias-link-arrow" aria-hidden="true"><MediaArrow /><MediaArrow /></span>;
}

export default function Medias() {
  const page = useRef(null);
  const chapters = useRef([]);
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();
  const current = articles[active];

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const centers = chapters.current.map((chapter) => {
        const bounds = chapter.getBoundingClientRect();
        return bounds.top + bounds.height / 2;
      });
      const readingLine = window.innerHeight * 0.52;
      const nearest = centers.reduce((best, center, index) =>
        Math.abs(center - readingLine) < Math.abs(centers[best] - readingLine) ? index : best, 0);
      setActive(nearest);
      const distance = centers[centers.length - 1] - centers[0];
      const progress = distance > 0 ? Math.max(0, Math.min(1, (readingLine - centers[0]) / distance)) : 0;
      page.current.style.setProperty("--reading-progress", progress);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(schedule) : null;
    chapters.current.forEach((chapter) => observer?.observe(chapter));
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (reducedMotion || typeof IntersectionObserver !== "function") return undefined;
    const targets = [...page.current.querySelectorAll("[data-medias-reveal]")];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.dataset.mediasReveal = "visible";
        observer.unobserve(target);
      });
    }, { threshold: 0.12 });
    targets.forEach((target) => {
      if (target.getBoundingClientRect().top < window.innerHeight) return;
      target.dataset.mediasReveal = "pending";
      observer.observe(target);
    });
    return () => {
      observer.disconnect();
      targets.forEach((target) => { target.dataset.mediasReveal = ""; });
    };
  }, [reducedMotion]);

  return (
    <div className="medias-page" ref={page} data-chapter={active}>
      <div className="medias-inner">
        <header className="medias-intro">
          <div className="medias-intro-topline">
            <p className="eyebrow"><span className="tiny-line" aria-hidden="true" /> Médias</p>
            <span>Catacombes · Revue de presse</span>
          </div>
          <div className="medias-intro-main">
            <h1><span className="medias-title-line"><span>Dans la</span></span><span className="medias-title-line"><span>presse.</span></span></h1>
            <div className="medias-intro-copy">
              <p>Un autre regard<br />sur le Paris souterrain.</p>
              <p>Trois médias explorent Catacombes, mon projet de visite immersive en 3D.</p>
              <a className="medias-start" href="#revue-de-presse"><span>Parcourir les articles</span><MediaArrow down /></a>
            </div>
          </div>
          <div className="medias-intro-bottom"><span>03 parutions</span><span>Technologie · Culture · Patrimoine</span></div>
        </header>

        <section className="medias-story" id="revue-de-presse" aria-label="Les articles consacrés à Catacombes">
          <div className="medias-stage">
            <div className="medias-stage-top" aria-hidden="true">
              <span className="eyebrow">Aperçu de l’article</span>
              <span className="medias-counter"><span key={active}>{String(active + 1).padStart(2, "0")}</span><span> / 03</span></span>
            </div>
            <a className="medias-preview" href={current.url} target="_blank" rel="noopener noreferrer" aria-label={`Ouvrir l’article de ${current.name} (nouvel onglet)`}>
              <div className="medias-preview-images" aria-hidden="true">
                {articles.map((article, index) => (
                  <img key={article.id} src={`${assetBase}/assets/images/press/${article.id}.webp`} alt="" width="960" height="600" className={index === active ? "is-active" : ""} decoding="async" />
                ))}
              </div>
              <div className="medias-preview-caption"><span key={active}>{current.name}</span><span className="medias-preview-open">Lire l’article <LinkArrow /></span></div>
            </a>
            <nav className="medias-chapter-nav" aria-label="Parcourir les médias">
              {articles.map((article, index) => (
                <a key={article.id} href={`#media-${article.id}`} aria-current={index === active ? "location" : undefined}>
                  <span className="medias-nav-number">0{index + 1}</span><span>{article.name}</span>
                </a>
              ))}
            </nav>
            <div className="medias-progress" aria-hidden="true"><span /></div>
            <p className="medias-stage-note" aria-hidden="true">Faites défiler pour découvrir les trois regards.</p>
          </div>

          <div className="medias-chapters">
            {articles.map((article, index) => (
              <article className="medias-chapter" id={`media-${article.id}`} ref={(node) => { chapters.current[index] = node; }} key={article.id} data-active={index === active}>
                <div className="medias-chapter-content" data-medias-reveal="">
                  <p className="medias-chapter-meta"><span>0{index + 1} /</span><span className="eyebrow">{article.category}</span></p>
                  <h2>{article.name}<span>.</span></h2>
                  <div className="medias-mobile-image"><img src={`${assetBase}/assets/images/press/${article.id}.webp`} alt="" width="960" height="600" loading="lazy" decoding="async" /></div>
                  <p className="medias-chapter-title">{article.title}</p>
                  <p className="medias-chapter-description">{article.text}</p>
                  <a className="medias-read-link" href={article.url} target="_blank" rel="noopener noreferrer" aria-label={`Lire l’article de ${article.name} (nouvel onglet)`}>
                    <span>Lire l’article</span><LinkArrow />
                  </a>
                  <span className="medias-external-note">S’ouvre dans un nouvel onglet</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="medias-project" aria-labelledby="medias-project-title" data-medias-reveal="">
          <div className="medias-project-copy">
            <p className="eyebrow">De la lecture à l’exploration</p>
            <h2 id="medias-project-title">À vous de<br /><span>descendre.</span></h2>
            <p>Découvrez le projet Catacombes, sa conception et son expérience immersive.</p>
            <ProjectLink className="medias-read-link" to="/projets/catacombes"><span>Explorer le projet</span><LinkArrow /></ProjectLink>
          </div>
          <ProjectLink className="medias-project-visual" to="/projets/catacombes" aria-label="Découvrir le projet Catacombes">
            <img src={`${assetBase}/assets/images/thumbnails/catacombes-1280.webp`} srcSet={`${assetBase}/assets/images/thumbnails/catacombes-640.webp 640w, ${assetBase}/assets/images/thumbnails/catacombes-1280.webp 1280w`} sizes="(max-width: 900px) 90vw, 50vw" alt="La salle Guérinet reconstituée en 3D dans Catacombes." width="1280" height="720" loading="lazy" decoding="async" />
            <span>Catacombes · Paris <LinkArrow /></span>
          </ProjectLink>
        </section>
        <aside className="medias-contact" aria-label="Contact presse"><p>Une question, un article, une idée ?</p><Link className="medias-read-link" to="/contact"><span>Échangeons</span><LinkArrow /></Link></aside>
      </div>
    </div>
  );
}
