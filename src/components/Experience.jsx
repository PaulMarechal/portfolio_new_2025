import React, { useEffect, useRef } from 'react';
import LocomotiveScroll from 'locomotive-scroll';
import 'locomotive-scroll/dist/locomotive-scroll.css';
import './experience.css';

function CircularText() {
  return (
    <div className="circularText" aria-hidden="true">
      <svg viewBox="0 0 200 200" className="circularSvg">
        <defs>
          <path
            id="circlePath"
            d="M 100, 100 m -70, 0 a 70,70 0 1,1 140,0 a 70,70 0 1,1 -140,0"
          />
        </defs>
        <text>
          <textPath href="#circlePath" startOffset="50%" textAnchor="middle">
            • FRONTEND • 3D • WEBXR • GLSL • THREE • R3F •
          </textPath>
        </text>
      </svg>
    </div>
  );
}

export default function Experience() {
  const scrollRef = useRef(null);
  const locoRef = useRef(null);

  // Asset base path: works in CRA (PUBLIC_URL) and Vite (import.meta.env.BASE_URL)
  const getBase = () => {
    // CRA / Webpack
    if (typeof process !== 'undefined' && process?.env?.PUBLIC_URL) {
      const pu = process.env.PUBLIC_URL;
      return pu.endsWith('/') ? pu : `${pu}/`;
    }

    // Vite
    try {
      // eslint-disable-next-line no-undef
      const viteBase = import.meta?.env?.BASE_URL;
      if (viteBase) return viteBase;
    } catch (_) {
      // ignore
    }

    return '/';
  };

  const BASE = getBase();
  const asset = (p) => `${BASE}${String(p).replace(/^\//, '')}`;

  // Locomotive (best-effort). Note: Locomotive is not always reliable inside a nested
  // overflow container depending on version/layout; we keep a fallback below.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    try {
      const loco = new LocomotiveScroll({
        el,
        smooth: true,
        multiplier: 0.9,
        smartphone: { smooth: true },
        tablet: { smooth: true },
      });
      locoRef.current = loco;

      // Update after images load (important for correct positions).
      const onLoad = () => {
        try {
          loco.update();
        } catch (_) {}
      };

      window.addEventListener('load', onLoad);

      return () => {
        window.removeEventListener('load', onLoad);
        try {
          loco.destroy();
        } catch (_) {}
        locoRef.current = null;
      };
    } catch (e) {
      // eslint-disable-next-line no-console
      console.warn('[Experience] Locomotive init failed, using fallback parallax.', e);
      locoRef.current = null;
      return undefined;
    }
  }, []);

  // Fallback parallax for nested scroll containers (always works).
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const targets = () => Array.from(container.querySelectorAll('[data-scroll][data-scroll-speed]'));
    let raf = 0;

    const apply = () => {
      raf = 0;
      const top = container.scrollTop;
      for (const el of targets()) {
        const speed = Number(el.getAttribute('data-scroll-speed'));
        if (!Number.isFinite(speed)) continue;
        // Larger factor = stronger effect
        const y = -top * (speed * 0.10);
        el.style.transform = `translate3d(0, ${y}px, 0)`;
      }
    };

    const onScroll = () => {
      // If Locomotive is actively transforming things, you can comment out the next line.
      // But in practice this keeps the effect visible even when Locomotive does nothing.
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(apply);
    };

    // Initial run + on scroll
    apply();
    container.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      container.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      for (const el of targets()) {
        el.style.transform = '';
      }
    };
  }, []);

  return (
    <div className="container">
      <div className="containerExperience" ref={scrollRef} data-scroll-container>
        <section className="hero" data-scroll-section>
          <CircularText />
          <div className="heroIntro">
            <p className="kicker">Expérience</p>

            <h1 className="bigTitle">
              FRONTEND DEVELOPER
              <br />
              &amp; FREELANCER
            </h1>

            <div className="helloRow" aria-label="Hello">
              <span className="helloWord">HELL</span>
              <span className="helloPhoto" data-scroll data-scroll-speed="1.2">
                <img
                  id="paul_img"
                  src={asset('assets/images/experience/paul_img.webp')}
                  alt="Paul Maréchal"
                  loading="lazy"
                />
              </span>
              <span className="helloWord">OOO</span>
            </div>

            <div className="heroMeta">
              <p className="heroCopy">
                Je m’appelle Paul. Je conçois des interfaces et des expériences web (2D/3D) avec un
                focus sur l’animation, l’interaction et la performance.
              </p>

              <div className="heroLinks">
                <a className="heroLink" href="#projects">More about me</a>
                <a className="heroLink" href="#projects">View work</a>
              </div>
            </div>
          </div>

          <div className="facts">
            <div className="fact">
              <span className="factLabel">Parcours</span>
              <p>Restauration haut de gamme → reconversion dev → projets web & 3D.</p>
            </div>
            <div className="fact">
              <span className="factLabel">Ce que j’aime</span>
              <p>Cuisine, cinéma, musique, rando. 8 000 km à vélo sur les EuroVelo.</p>
            </div>
            <div className="fact">
              <span className="factLabel">Focus</span>
              <p>Expériences immersives, storytelling visuel, textures, lumières, détails.</p>
            </div>
          </div>
        </section>

        <section className="about" data-scroll-section>
          <div className="aboutGrid">
            <div className="aboutLeft">
              <p className="kicker">À propos</p>
              <p className="bigLine">
                Je fais des interfaces
                <br />
                qui bougent bien.
              </p>
              <p className="aboutSmall">
                Je cherche le bon équilibre entre design, sensation et performance — surtout quand il
                y a de l’animation, de la 3D, ou des détails qui doivent rester fluides sur mobile.
              </p>
            </div>

            <div className="aboutRight">
              <div className="aboutCard">
                <p className="aboutLabel">Parcours</p>
                <p className="aboutText">
                  Né à Abbeville, grandi à Saint‑Germain. Études à Amiens puis Paris.
                  <br />
                  J’ai travaillé à Toulouse et à Paris.
                </p>
              </div>

              <div className="aboutCard">
                <p className="aboutLabel">Origine</p>
                <p className="aboutText">
                  J’ai commencé par créer en cuisine et en salle : rythme, précision, sens du détail.
                  Aujourd’hui, je retrouve exactement la même chose dans le code.
                </p>
              </div>

              <div className="aboutCard">
                <p className="aboutLabel">Ce que j’aime</p>
                <p className="aboutText">
                  Cuisine, cinéma, musique, grandes randonnées à pied ou à vélo —
                  <span className="nowrap">8 000 km</span> pendant un tour d’Europe.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="principles" data-scroll-section>
          <div className="principlesHeader">
            <p className="kicker">Méthode</p>
            <h2 className="principlesTitle">Trois règles simples</h2>
          </div>

          <div className="principlesGrid">
            <div className="principle">
              <p className="principleTitle">1. Lisible d’abord</p>
              <p className="principleText">
                Une hiérarchie claire, peu de texte, et des choix typographiques nets.
              </p>
            </div>
            <div className="principle">
              <p className="principleTitle">2. Sensation ensuite</p>
              <p className="principleText">
                Micro‑interactions, easing, timing. Les animations racontent quelque chose.
              </p>
            </div>
            <div className="principle">
              <p className="principleTitle">3. Perf toujours</p>
              <p className="principleText">
                Smooth sur desktop, solide sur mobile. Pas d’effet si ça lag.
              </p>
            </div>
          </div>
        </section>

        <section className="projects" data-scroll-section id="projects">
          <div className="sectionHeader">
            <h2>Projets</h2>
            <p>
              Quelques écrans et livrables. Les images bougent à des vitesses différentes (Locomotive)
              pour créer du relief.
            </p>
          </div>

          <div className="galleryGrid">
            {[
              {
                src: asset('assets/images/carousel/portfolio_home.webp'),
                title: 'Portfolio — Home',
                desc: 'Landing, narration visuelle.',
                size: 'lg',
                speed: -1.2,
              },
              {
                src: asset('assets/images/carousel/devxr_immersif.webp'),
                title: 'DevXR — Immersif',
                desc: 'Expérience 3D / WebXR.',
                size: 'md',
                speed: 1.6,
              },
              {
                src: asset('assets/images/carousel/catacombes.webp'),
                title: 'Catacombes',
                desc: 'Rendu réaliste, ambiance.',
                size: 'sm',
                speed: -0.8,
              },
              {
                src: asset('assets/images/carousel/aerobay_home.webp'),
                title: 'Aerobay — Home',
                desc: 'Structure, lisibilité.',
                size: 'xl',
                speed: 1.1,
              },
              {
                src: asset('assets/images/carousel/aerobay_intranet.webp'),
                title: 'Aerobay — Intranet',
                desc: 'UI interne & composants.',
                size: 'sm',
                speed: -1.4,
              },
              {
                src: asset('assets/images/carousel/devxr_classic.webp'),
                title: 'DevXR — Classic',
                desc: 'Interface, interactions.',
                size: 'md',
                speed: 0.9,
              },
              {
                src: asset('assets/images/carousel/leon_cyprien.webp'),
                title: 'Léon Cyprien',
                desc: 'Direction artistique.',
                size: 'sm',
                speed: 1.8,
              },
              {
                src: asset('assets/images/carousel/sophie_marechal_avocat.webp'),
                title: 'Site vitrine',
                desc: 'Sobriété, typographie.',
                size: 'md',
                speed: -0.7,
              },
              {
                src: asset('assets/images/carousel/portfolio_old.webp'),
                title: 'Portfolio — Old',
                desc: 'Itérations, évolution.',
                size: 'sm',
                speed: 1.3,
              },
              {
                src: asset('assets/images/carousel/cv.webp'),
                title: 'CV',
                desc: 'Version concise.',
                size: 'xs',
                speed: -1.0,
              },
              {
                src: asset('assets/images/carousel/work_.png'),
                title: 'Work',
                desc: 'Sélection de projets.',
                size: 'md',
                speed: 0.6,
              },
            ].map((item) => (
              <figure
                key={item.src}
                className={`galleryCard size-${item.size}`}
                data-scroll
                data-scroll-speed={String(item.speed)}
              >
                <img className="galleryImg" src={item.src} alt={item.title} loading="lazy" />
                <figcaption className="galleryCap">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="footerBlock" data-scroll-section>
          <p className="footerCta">
            Si tu veux, je peux ajouter :
            <span className="pill">plus d’images</span>
            <span className="pill">des vidéos</span>
            <span className="pill">une timeline</span>
            <span className="pill">des liens</span>
            <span className="ctaTail">— en gardant un texte court.</span>
          </p>
        </section>
      </div>
    </div>
  );
}
