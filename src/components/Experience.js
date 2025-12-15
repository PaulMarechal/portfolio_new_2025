import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import styles from './experience.css';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
};

export default function Experience() {
  const containerRef = useRef(null);
  const storyRef = useRef(null);

  // Progress de scroll pour la section "formations" (autodidacte / ESIEE / Sorbonne)
  const { scrollYProgress } = useScroll({
    container: containerRef,
    target: storyRef,
    offset: ['start center', 'end center'],
  });

  // Opacités progressives des trois textes
  const slide1Opacity = useTransform(scrollYProgress, [0, 0.25, 0.45], [1, 1, 0]);
  const slide2Opacity = useTransform(scrollYProgress, [0.3, 0.5, 0.7], [0, 1, 0]);
  const slide3Opacity = useTransform(scrollYProgress, [0.55, 0.75, 1], [0, 1, 1]);

  return (
    <div className="container" ref={containerRef}>
      <div className="mx-auto px-6 sm:px-8 lg:px-16 py-20 font-sans text-gray-900">

        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} variants={fadeUp} className="text-center main_title max-w-5xl mx-auto mb-32">
          <h1 className="text-5xl sm:text-6xl font-semibold leading-tight tracking-tight mb-16">Rendre le web plus vivant... plus immersif</h1>
        </motion.section>

        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} variants={fadeUp} className="first_section max-w-5xl mx-auto mb-32">
          <div className="w-full h-[300px] bg-gray-100 rounded-xl mb-12 flex items-center justify-center pos_abs">
            <span className="text-gray-400">[Image ici]</span>
          </div>
          <p className="text-lg leading-relaxed mb-6">Mon parcours a commencé en salle, s’est affiné en cuisine… et s’exprime désormais en pixels.</p>
          <p className="text-lg leading-relaxed mb-6">Pendant près de 10 ans, j’ai évolué dans l’univers exigeant de la restauration gastronomique. J’ai appris à écouter, à anticiper, à manager des équipe. Le moindre détail comptait, chaque geste avait son importance.</p>
          <p className="text-lg leading-relaxed mb-6">Ce métier m’a forgé une rigueur, un sens de l'excellence et une résilience dans la pression. Pourtant, au fil du temps, une nouvelle passion est née : celui de créer autrement.</p>
        </motion.section>

        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} variants={fadeUp} className="quote_first_section max-w-5xl mx-auto mb-32">
          <h2>
            <blockquote className="italic text-3xl font-medium text-center text-gray-700 max-w-3xl mx-auto">
              « Je ne voulais plus être spectateur, mais acteur de ce monde en perpétuel changement et renouvellement. »
            </blockquote>
          </h2>
        </motion.section>

        <motion.section ref={storyRef} initial="visible" whileInView="visible" viewport={{ once: true, amount: 0.4 }} variants={fadeUp} className="second_section max-w-5xl mx-auto mb-32">
          <div className="w-full h-[300px] bg-gray-100 rounded-xl mb-12 flex items-center justify-center pos_abs">
            <span className="text-gray-400">[Image ici]</span>
          </div>
          <div className="second-section-wrapper">
            <div className="display_logo_div">
              <div className="logo-wrapper" id="openClass_logo_div">
                <img src="https://paulmarechal.xyz/assets/logos/openclassrooms_logo.webp" alt="OpenClassrooms Logo" />
              </div>
              <div className="logo-wrapper" id="esiee_it_logo_div">
                <img src="https://paulmarechal.xyz/assets/logos/esiee_it_logo.webp" alt="Esiee[it] Logo" />
              </div>
              <div className="logo-wrapper" id="sorbonne_logo_div">
                <img src="https://paulmarechal.xyz/assets/logos/sorbonne_logo.webp" alt="Sorbonne Université Logo" />
              </div>
            </div>

            <div className="slides">
              <motion.div className="slide-card mb-16" style={{ opacity: slide1Opacity }}>
                <p className="text-lg leading-relaxed mb-6">J’ai commencé seul, par passion. Chaque soir, après le travail, j’ouvrais mon ordinateur et je me plongeais dans les tutos du Site du Zéro. J’y ai découvert les balises HTML, les feuilles de style CSS, les premiers scripts JavaScript.</p>
                <p className="text-lg leading-relaxed mb-6">Ce site a été une révélation. Il m’a permis de comprendre les fondamentaux du web, d’apprendre à mon rythme, de tester, de rater... et de recommencer. Chaque mini-projet, chaque build réussi me donnait envie d’en apprendre plus.</p>
                <p className="text-lg leading-relaxed mb-6">C’est à ce moment-là que j&apos;ai souhaité entreprendre ma reconversion pour faire du développement web mon métier et la 3D mon langage.</p>
              </motion.div>

              <motion.div className="slide-card mb-16" style={{ opacity: slide2Opacity }}>
                <p className="text-lg leading-relaxed mb-6">Après cette première immersion en autodidacte, j’ai voulu structurer mes connaissances. J’ai intégré l’ESIEE [IT], une école qui m’a immédiatement séduit par sa méthodologie, fondée sur le modèle eduScrum.</p>
                <p className="text-lg leading-relaxed mb-6">On n’apprenait pas en assistant à des cours magistraux ou sur du par coeur. On apprenait en créant. En équipe ou en solo, on enchaînait les projets concrets : applications métiers, interfaces interactives etc..</p>
                <p className="text-lg leading-relaxed mb-6">Avec de nombreux langages : JavaScript, React, Node, PHP, MongoDB, MySQL... Mais ce qui comptait vraiment, c’était la capacité à se dépasser et a trouver dans la documentation les informaitons dont nous avions besoin pour mener a bien un projet. Analyser un besoin, imaginer une solution, itérer et présenter devant un jury et les autres éléves.</p>
                <p className="text-lg leading-relaxed mb-6">C’est là que j’ai commencé à me spécialiser dans le front-end, les interfaces utilisateurs et ainsi rendre la navigation la plus intuitive possible pour les utilisateurs. </p>
              </motion.div>

              <motion.div className="slide-card mb-16" style={{ opacity: slide3Opacity }}>
                <p className="text-lg leading-relaxed mb-6">Pour approfondir mes compétences et aller plus loin, j’ai souhaité rejoindre la Sorbonne, au sein du Campus Pierre et Marie Curie.</p>
                <p className="text-lg leading-relaxed mb-6">Le cadre était plus académique, mais les intervenants, tous experts dans leurs domaine, apportaient une approche exigeante et concrète. Les projets étaient plus ambitieux, plus complexes, et m’ont permis d&apos;améliorer mon niveau technique.</p>
                <p className="text-lg leading-relaxed mb-6">C’est aussi à la Sorbonne que j’ai découvert la puissance du web immersif. J’ai eu l’opportunité d&apos;apprendre Three.js et React Three Fiber, de travailler sur des projets en 3D temps réel, et de mieux comprendre les ponts entre code, design et expérience immersive.</p>
                <p className="text-lg leading-relaxed mb-6">C&apos;est là que j&apos;ai su ce que je voulais faire après ma formation. Réaliser des expériences web intuitives, esthétiques et vivantes.</p>
              </motion.div>
            </div>
          </div>
        </motion.section>

        <motion.section>
          <section className="bento-grid">
  
            {/* Bloc 1 - Performance */}
            <div className="bento-item performces_bento">
              <span className="bento-icon" >
                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.75" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-chart-arrows-vertical"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M18 21v-14" /><path d="M9 15l3 -3l3 3" /><path d="M15 10l3 -3l3 3" /><path d="M3 21l18 0" /><path d="M12 21l0 -9" /><path d="M3 6l3 -3l3 3" /><path d="M6 21v-18" /></svg>
              </span>
              <h3>SEO</h3>
              <p>SEO (+300% en trois mois), vitesse de chargement améliorée...</p>
            </div>

            {/* Bloc 1 - Performance */}
            <div className="bento-item">
              <span className="bento-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.75" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-brand-speedtest"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M5.636 19.364a9 9 0 1 1 12.728 0" /><path d="M16 9l-4 4" /></svg>
              </span>
              <h3>Performance</h3>
              <p>Vitesse de chargement améliorée</p>
            </div>

            {/* Bloc 2 - Composants */}
            <div className="bento-item">
              <span className="bento-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.75" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-brand-react"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M6.306 8.711c-2.602 .723 -4.306 1.926 -4.306 3.289c0 2.21 4.477 4 10 4c.773 0 1.526 -.035 2.248 -.102" /><path d="M17.692 15.289c2.603 -.722 4.308 -1.926 4.308 -3.289c0 -2.21 -4.477 -4 -10 -4c-.773 0 -1.526 .035 -2.25 .102" /><path d="M6.305 15.287c-.676 2.615 -.485 4.693 .695 5.373c1.913 1.105 5.703 -1.877 8.464 -6.66c.387 -.67 .733 -1.339 1.036 -2" /><path d="M17.694 8.716c.677 -2.616 .487 -4.696 -.694 -5.376c-1.913 -1.105 -5.703 1.877 -8.464 6.66c-.387 .67 -.733 1.34 -1.037 2" /><path d="M12 5.424c-1.925 -1.892 -3.82 -2.766 -5 -2.084c-1.913 1.104 -1.226 5.877 1.536 10.66c.386 .67 .793 1.304 1.212 1.896" /><path d="M12 18.574c1.926 1.893 3.821 2.768 5 2.086c1.913 -1.104 1.226 -5.877 -1.536 -10.66c-.375 -.65 -.78 -1.283 -1.212 -1.897" /><path d="M11.5 12.866a1 1 0 1 0 1 -1.732a1 1 0 0 0 -1 1.732z" /></svg>
              </span>
              <h3>Architecture Front</h3>
              <p>Composants modulaires & réutilisables.</p>
            </div>

            {/* Bloc 3 - Business Vision */}
            <div className="bento-item">
              <span className="bento-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.75" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-stack-front"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 4l-8 4l8 4l8 -4l-8 -4" fill="currentColor" /><path d="M8 14l-4 2l8 4l8 -4l-4 -2" /><path d="M8 10l-4 2l8 4l8 -4l-4 -2" /></svg>
              </span>
              <h3>Vision Business</h3>
              <p>Alignement UX/UI avec la stratégie produit.</p>
            </div>

            {/* Bloc 4 - DevXR */}
            <div className="bento-item">
              <span className="bento-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.75" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-augmented-reality-2"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10 21h-2a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v3.5" /><path d="M17 17l-4 -2.5l4 -2.5l4 2.5v4.5l-4 2.5z" /><path d="M13 14.5v4.5l4 2.5" /><path d="M17 17l4 -2.5" /><path d="M11 4h2" /></svg>
              </span>
              <h3>DevXR</h3>
              <p>Projets en réalité virtuelle & augmentée pour le web.</p>
            </div>

            {/* Bloc 5 - Innovation */}
            <div className="bento-item">
              <span className="bento-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.75" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-cube-3d-sphere"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M6 17.6l-2 -1.1v-2.5" /><path d="M4 10v-2.5l2 -1.1" /><path d="M10 4.1l2 -1.1l2 1.1" /><path d="M18 6.4l2 1.1v2.5" /><path d="M20 14v2.5l-2 1.12" /><path d="M14 19.9l-2 1.1l-2 -1.1" /><path d="M12 12l2 -1.1" /><path d="M18 8.6l2 -1.1" /><path d="M12 12l0 2.5" /><path d="M12 18.5l0 2.5" /><path d="M12 12l-2 -1.12" /><path d="M6 8.6l-2 -1.1" /></svg>
              </span>
              <h3>Innovation Continue</h3>
              <p>Prototypage de nouvelles expériences interactives.</p>
            </div>

          </section>
        </motion.section>

        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} variants={fadeUp} className="third_section max-w-5xl mx-auto mb-32">
          <div className="flex flex-wrap gap-6 justify-center items-center mb-12 text-gray-700">
            {/* Ici tu peux coller les SVG */}
          </div>
          <div className="text-wrapper max-w-3xl mx-auto">
            <p className="text-lg leading-relaxed mb-6">Tout commence avec une idée, ensuite je prends une feuille et un stylo pour une premiere architecture puis ensuite le code : rendre le web plus vivant, plus immersif.</p>
            <p className="text-lg leading-relaxed mb-6">Pour moi, un site ne doit pas simplement transmettre de l’information. Il doit provoquer une émotion. Créer une atmosphère. Laisser une empreinte.</p>
          </div>
        </motion.section>
        <br/><br/>

        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} variants={fadeUp} className="third_section max-w-5xl mx-auto mb-32">
          <div className="flex flex-wrap gap-6 justify-center items-center mb-12 text-gray-700">
            <div className="display_image">
              <img src="/assets/images/experience/homepage_aerobay.webp" alt="" title=""/>
              <img src="/assets/images/experience/search_page_aerobay.webp" alt="" title=""/>
              <img src="/assets/images/experience/product_page_aerobay.webp" alt="" title=""/>
            </div>
          </div>
          <div className="text-wrapper max-w-3xl mx-auto">
            <p className="text-lg leading-relaxed mb-6">Chez AeroBay, une marketplace spécialisée dans la vente de pièce détachées dans l'aéronautique, j’ai eu l’opportunité de transformer completement les site, a la fois le site marchand mais aussi l'intranet. Je me suis occupé de la refonte complete du front, introduit des composants réutilisables, ajouté de nombreuses fonctionnaliéts, optimisé les performances, tout en renforçant sécurité et SEO.</p>
            <p className="text-lg leading-relaxed mb-6">Au-delà du code, j’ai appris à concilier performance et expérience utilisateur.</p>
            <p className="text-lg leading-relaxed mb-6">Ce projet m’a donné confiance. Il m’a appris que je pouvais gérer un produit digital de A à Z... et même l’amener plus loin que prévu.</p>
          </div>
        </motion.section>
        <br/>

        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} variants={fadeUp} className="third_section max-w-5xl mx-auto mb-32">
          <div className="flex flex-wrap gap-6 justify-center items-center mb-12 text-gray-700">
            {/* Ici tu peux coller les SVG */}
          </div>
          <div className="text-wrapper max-w-3xl mx-auto">
            <p className="text-lg leading-relaxed mb-6">Mais je souhaite repousser les limites du web. Explorer des langages et frameworks encore émergents.</p>
            <p className="text-lg leading-relaxed mb-6">C’est ainsi qu’est née DevXR, un laboratoire personnel où j’expérimente la WebXR : la réalité virtuelle et augmentée, ou la 3D en direct dans le navigateur. Une manière d’inviter l’utilisateur dans un espace immersif, sans le couper du réel.</p>
          </div>
        </motion.section>

        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} variants={fadeUp} className="third_section max-w-5xl mx-auto mb-32">
          <div className="flex flex-wrap gap-6 justify-center items-center mb-12 text-gray-700">
            {/* Ici tu peux coller les SVG */}
          </div>
          <div className="text-wrapper max-w-3xl mx-auto">
            <p className="text-lg leading-relaxed mb-6">Cette expertise m’a ouvert les portes d’un projet exceptionnel : la DS N°8, le flagship électrique premium de DS Automobiles, nouveau fleuron du groupe.</p>
            <p className="text-lg leading-relaxed mb-6">Ma mission : concevoir la présentation produit en 3D en temps réel, accessible sur mobile et en réalité augmentée. Le site se veut fluide, élégant et souhaite mettre en avant le fait de pouvoir visualiser de chez soi la voiture tout en insistant sur le rendu premium des finitions. </p>
            <p className="text-lg leading-relaxed mb-6">Je voulais mettre en avant chaque détail, chaque polygone, faire attention aux matériaux et a la lumineausité de la scene sans jamais nuire à l’expérience. Fusionner l’esthétique de la DS N°8 et la puissance du web immersif.</p>
          </div>
        </motion.section>

        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} variants={fadeUp} className="third_section max-w-5xl mx-auto mb-32">
          <div className="flex flex-wrap gap-6 justify-center items-center mb-12 text-gray-700">
            {/* Ici tu peux coller les SVG */}
          </div>
          <div className="text-wrapper max-w-3xl mx-auto">
            <p className="text-lg leading-relaxed mb-6">J'ai aussi souhaité transmettre cette passion en tant qu’enseignant à l’IIM - Institute of Internet and Multimedia à Nanterre.</p>
            <p className="text-lg leading-relaxed mb-6">J’y enseigne Three.js, R3F et la création d’expériences interactives, et surtout : l’art de faire vivre une idée dans un environnement 3D. Car derrière chaque interaction, il y a une émotion, une intention. C'est ceci qui donne envie aux utilsuateurs de plus s'approprier le produit ou l'expérience et il passe beaucoup plus de temps que sur un site classique.</p>
            <p className="text-lg leading-relaxed mb-6">Et c’est cette magie-là que je veux partager.</p>
          </div>
        </motion.section>

        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} variants={fadeUp} className="third_section max-w-5xl mx-auto mb-32">
          <div className="flex flex-wrap gap-6 justify-center items-center mb-12 text-gray-700">
            {/* Ici tu peux coller les SVG */}
          </div>
          <div className="text-wrapper max-w-3xl mx-auto">
            <p className="text-lg leading-relaxed mb-6">Sur mon temps libre j'aime développer un site immersif qui permet de décourir le Paris souterrain, espace souvent méconnu de la capitale et qui poutant a été un espace central pendant plusieurs siècles car il a permis d'extraire la roche qui a ensuite permis de construire les diiférentes version de Paris.</p>
            <p className="text-lg leading-relaxed mb-6">Cela me permet de faire de la captation d'environnement grace a un capteur lidar, ensuite je retravailles les modeles et les textures avec des logiciels 3D. Je les exporte dans différents extensions pour les afficher en 3D dans un viewer, mais aussi en réalité augmentée via un mobile compatible, optimisé pour iPhone et Android et en réalité virtuelle avec casque compatible comme un Oculus Quest.</p>
            <p className="text-lg leading-relaxed mb-6">Cela me permet d'améliorer mes méthodes de captages et de montrer aux utilisateurs ce qu'on peut faire pour mettre en avant un patrimoine méconnu.</p>
            <p className="text-lg leading-relaxed mb-6">Plus récemment j'ai réalisé des cartes avec des tags NFC qui renvoient vers une page permettant de faire apparaitre une salle 3D directement sur la carte. Avec un principe d'ancre, ce qui permet de suivre le mouvement de la carte et de donner l'impression que la salle flotte au dessus.</p>
          </div>
        </motion.section>

      </div>
    </div>
  );
}
