import React, { useMemo, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import styles from './experience.css';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
};

const MotionSection = ({ className = '', children, ...props }) => (
  <motion.section
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.4 }}
    variants={fadeUp}
    className={className}
    {...props}
  >
    {children}
  </motion.section>
);

const BentoGrid = ({ items }) => (
  <section className="bento-grid">
    {items.map((it, idx) => (
      <div key={idx} className={`bento-item ${it.className || ''}`.trim()}>
        <span className="bento-icon" dangerouslySetInnerHTML={{ __html: it.icon }} />
        <h3>{it.title}</h3>
        <p>{it.text}</p>
      </div>
    ))}
  </section>
);

const ProjectImages = ({ images }) => (
  <div className="display_image">
    {images.map((img, idx) => (
      <img key={idx} src={img.src} alt={img.alt || ''} title={img.title || ''} />
    ))}
  </div>
);

export default function Experience() {
  const containerRef = useRef(null);
  const storyRef = useRef(null);

  // Tu gardes ton setup scroll (si tu veux le réutiliser plus tard)
  const { scrollYProgress } = useScroll({
    container: containerRef,
    target: storyRef,
    offset: ['start center', 'end center'],
  });

  const slide1Opacity = useTransform(scrollYProgress, [0, 0.25, 0.45], [1, 1, 0]);
  const slide2Opacity = useTransform(scrollYProgress, [0.3, 0.5, 0.7], [0, 1, 0]);
  const slide3Opacity = useTransform(scrollYProgress, [0.55, 0.75, 1], [0, 1, 1]);

  // évite les warnings “unused” si ton linter est strict
  void slide1Opacity; void slide2Opacity; void slide3Opacity;

  const content = useMemo(() => ({
    heroTitle: 'À propos',
    locationLine: "J’ai grandi à Saint-Germain. J’ai étudié à Amiens et Paris. J’ai travaillé à Toulouse et Paris.",
    creatorTitle: "J’ai toujours aimé créer.",
    creatorText:
      "Au début dans la cuisine et le service, aujourd’hui dans le code — avec la 3D comme langage pour créer des expériences web vivantes et immersives.",
    nowTitle: "Aujourd’hui",
    nowBullets: [
      "Développeur front orienté 3D / WebXR (Three.js, R3F).",
      "Je conçois des expériences interactives : performance, UX et rendu réaliste.",
      "Je prototype vite et j’itère jusqu’à obtenir une expérience fluide et propre."
    ],
    highlightsTitle: "Quelques repères",
    highlights: [
      { label: "Études", value: "Amiens → Paris" },
      { label: "Travail", value: "Toulouse → Paris" },
      { label: "Focus", value: "3D temps réel, WebXR" },
    ],
    passionsTitle: "Passions",
    passionsText:
      "Cuisine, cinéma, musique, et grandes randonnées à pied ou à vélo (8 000 km lors d’un tour d’Europe).",
    projectsTitle: "Projets",
    projects: [
      {
        title: "AeroBay",
        meta: "Refonte front + perf/SEO + composants réutilisables",
        images: [
          { src: '/assets/images/experience/homepage_aerobay.webp', alt: 'AeroBay homepage' },
          { src: '/assets/images/experience/search_page_aerobay.webp', alt: 'AeroBay search page' },
          { src: '/assets/images/experience/product_page_aerobay.webp', alt: 'AeroBay product page' },
        ]
      },
      { title: "DevXR", meta: "Lab perso WebXR : VR/AR dans le navigateur" },
      { title: "DS N°8", meta: "Présentation produit 3D temps réel + AR mobile" },
      { title: "Enseignement", meta: "Three.js / R3F à l’IIM (Nanterre)" },
      { title: "Paris souterrain", meta: "Captation LiDAR + assets 3D + AR/VR" },
    ]
  }), []);

  const bentoItems = useMemo(() => ([
    {
      title: 'SEO',
      text: 'SEO (+300% en trois mois), vitesse de chargement améliorée...',
      className: 'performces_bento',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.75" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M18 21v-14" /><path d="M9 15l3 -3l3 3" /><path d="M15 10l3 -3l3 3" /><path d="M3 21l18 0" /><path d="M12 21l0 -9" /><path d="M3 6l3 -3l3 3" /><path d="M6 21v-18" /></svg>`
    },
    {
      title: 'Performance',
      text: 'Vitesse de chargement améliorée',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.75" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M5.636 19.364a9 9 0 1 1 12.728 0" /><path d="M16 9l-4 4" /></svg>`
    },
    {
      title: 'Architecture Front',
      text: 'Composants modulaires & réutilisables.',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.75" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M6.306 8.711c-2.602 .723 -4.306 1.926 -4.306 3.289c0 2.21 4.477 4 10 4c.773 0 1.526 -.035 2.248 -.102" /><path d="M17.692 15.289c2.603 -.722 4.308 -1.926 4.308 -3.289c0 -2.21 -4.477 -4 -10 -4c-.773 0 -1.526 .035 -2.25 .102" /><path d="M6.305 15.287c-.676 2.615 -.485 4.693 .695 5.373c1.913 1.105 5.703 -1.877 8.464 -6.66c.387 -.67 .733 -1.339 1.036 -2" /><path d="M17.694 8.716c.677 -2.616 .487 -4.696 -.694 -5.376c-1.913 -1.105 -5.703 1.877 -8.464 6.66c-.387 -.67 .793 1.304 1.212 1.896" /><path d="M12 5.424c-1.925 -1.892 -3.82 -2.766 -5 -2.084c-1.913 1.104 -1.226 5.877 1.536 10.66c.386 .67 .793 1.304 1.212 1.896" /><path d="M12 18.574c1.926 1.893 3.821 2.768 5 2.086c1.913 -1.104 1.226 -5.877 -1.536 -10.66c-.375 -.65 -.78 -1.283 -1.212 -1.897" /><path d="M11.5 12.866a1 1 0 1 0 1 -1.732a1 1 0 0 0 -1 1.732z" /></svg>`
    },
    {
      title: 'Vision Business',
      text: 'Alignement UX/UI avec la stratégie produit.',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.75" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 4l-8 4l8 4l8 -4l-8 -4" fill="currentColor" /><path d="M8 14l-4 2l8 4l8 -4l-4 -2" /><path d="M8 10l-4 2l8 4l8 -4l-4 -2" /></svg>`
    },
    {
      title: 'DevXR',
      text: 'Projets en réalité virtuelle & augmentée pour le web.',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.75" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10 21h-2a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v3.5" /><path d="M17 17l-4 -2.5l4 -2.5l4 2.5v4.5l-4 2.5z" /><path d="M13 14.5v4.5l4 2.5" /><path d="M17 17l4 -2.5" /><path d="M11 4h2" /></svg>`
    },
    {
      title: 'Innovation Continue',
      text: 'Prototypage de nouvelles expériences interactives.',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.75" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M6 17.6l-2 -1.1v-2.5" /><path d="M4 10v-2.5l2 -1.1" /><path d="M10 4.1l2 -1.1l2 1.1" /><path d="M18 6.4l2 1.1v2.5" /><path d="M20 14v2.5l-2 1.12" /><path d="M14 19.9l-2 1.1l-2 -1.1" /><path d="M12 12l2 -1.1" /><path d="M18 8.6l2 -1.1" /><path d="M12 12l0 2.5" /><path d="M12 18.5l0 2.5" /><path d="M12 12l-2 -1.12" /><path d="M6 8.6l-2 -1.1" /></svg>`
    }
  ]), []);

  return (
    <div className="container" ref={containerRef}>
      <div className="mx-auto px-6 sm:px-8 lg:px-16 py-20 font-sans text-gray-900">

        <MotionSection className="text-center main_title max-w-5xl mx-auto mb-20">
          <h1 className="text-5xl sm:text-6xl font-semibold leading-tight tracking-tight mb-8">
            {content.heroTitle}
          </h1>
          <p className="text-xl sm:text-2xl text-gray-700 leading-relaxed max-w-4xl mx-auto">
            {content.locationLine}
          </p>
        </MotionSection>

        <MotionSection className="first_section max-w-5xl mx-auto mb-16">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-6">{content.creatorTitle}</h2>
          <p className="text-lg leading-relaxed text-gray-800">{content.creatorText}</p>
        </MotionSection>

        <MotionSection className="first_section max-w-5xl mx-auto mb-16">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-6">{content.nowTitle}</h2>
          <ul className="text-lg leading-relaxed text-gray-800 list-disc pl-6 space-y-2">
            {content.nowBullets.map((b, i) => <li key={i}>{b}</li>)}
          </ul>
        </MotionSection>

        <MotionSection className="first_section max-w-5xl mx-auto mb-16">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-8">{content.highlightsTitle}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {content.highlights.map((h, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-black/5">
                <div className="text-sm uppercase tracking-wide text-gray-500">{h.label}</div>
                <div className="text-lg font-medium text-gray-900 mt-2">{h.value}</div>
              </div>
            ))}
          </div>
        </MotionSection>

        <MotionSection>
          <BentoGrid items={bentoItems} />
        </MotionSection>

        <MotionSection className="first_section max-w-5xl mx-auto mb-16">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-6">{content.passionsTitle}</h2>
          <p className="text-lg leading-relaxed text-gray-800">{content.passionsText}</p>
        </MotionSection>

        <MotionSection className="first_section max-w-5xl mx-auto mb-16">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-10">{content.projectsTitle}</h2>

          <div className="space-y-10">
            {content.projects.map((p, i) => (
              <div key={i}>
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                  <h3 className="text-xl font-semibold">{p.title}</h3>
                  <p className="text-gray-600">{p.meta}</p>
                </div>

                {p.images?.length ? (
                  <div className="mt-6">
                    <ProjectImages images={p.images} />
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </MotionSection>

      </div>
    </div>
  );
}