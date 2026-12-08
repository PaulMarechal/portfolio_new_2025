import React, { useRef } from "react";
import { Link } from "react-router-dom";
import GlassRefraction from "./GlassRefraction";
import { Arrow } from "./Primitives";
import "./medias.css";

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

function MediaCard({ article }) {
  const surface = useRef(null);

  return (
    <article className="medias-card liquid-glass" ref={surface}>
      <GlassRefraction surface={surface} displacement={34} />
      <div className="medias-card-image">
        <img
          src={`${process.env.PUBLIC_URL}/assets/images/press/${article.id}.webp`}
          alt=""
          loading="lazy"
          decoding="async"
          width="960"
          height="600"
        />
      </div>
      <div className="medias-card-copy">
        <p className="eyebrow">{article.category}</p>
        <h2>{article.name}</h2>
        <p className="medias-card-title">{article.title}</p>
        <p className="medias-card-description">{article.text}</p>
        <a
          className="text-link"
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Lire l’article de ${article.name} (nouvel onglet)`}
        >
          Lire l’article <Arrow direction="diagonal" />
        </a>
      </div>
    </article>
  );
}

export default function Medias() {
  return (
    <div className="medias-page">
      <div className="medias-inner">
        <header className="collection-intro">
          <div className="medias-heading">
            <p className="eyebrow">
              <span className="tiny-line" aria-hidden="true" /> Revue de presse
            </p>
            <h1>
              Médias<span>.</span>
            </h1>
          </div>
          <p>
            Trois regards sur Catacombes, une visite immersive des souterrains
            parisiens.
          </p>
        </header>
        <section
          className="medias-articles"
          aria-label="Articles consacrés au projet Catacombes"
        >
          {articles.map((article) => (
            <MediaCard article={article} key={article.id} />
          ))}
        </section>
        <div className="collection-outro medias-outro">
          <p>Rendre accessible ce qui se cache sous nos pieds.</p>
          <Link className="text-link" to="/projets/catacombes">
            Découvrir Catacombes <Arrow />
          </Link>
        </div>
      </div>
    </div>
  );
}
