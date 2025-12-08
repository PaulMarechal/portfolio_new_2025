import React from 'react';
import { motion } from 'framer-motion';
import styles from './experience.css';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
};

export default function Experience() {
  return (
    <div className="container">
      <div className="mx-auto px-6 sm:px-8 lg:px-16 py-20 font-sans text-gray-900">

        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} variants={fadeUp} className="text-center main_title max-w-5xl mx-auto mb-32">
          <h1 className="text-5xl sm:text-6xl font-semibold leading-tight tracking-tight mb-16">Rendre le web plus vivant, plus immersif</h1>
        </motion.section>

        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} variants={fadeUp} className="first_section max-w-5xl mx-auto mb-32">
          <div className="w-full h-[300px] bg-gray-100 rounded-xl mb-12 flex items-center justify-center pos_abs">
            <span className="text-gray-400">[Image ici]</span>
          </div>
          <p className="text-lg leading-relaxed mb-6">Mon parcours a commencé en salle, s’est affiné en cuisine… et s’exprime désormais en pixels.</p>
          <p className="text-lg leading-relaxed mb-6">Pendant près de 10 ans, j’ai évolué dans l’univers exigeant de la restauration gastronomique. J’ai appris à écouter, à anticiper, à manager une équipe. Le moindre détail comptait, chaque geste avait son importance.</p>
          <p className="text-lg leading-relaxed mb-6">Ce métier m’a forgé une rigueur, un sens de l'excellence, une résilience dans la pression, mais aussi une profonde compréhension de l’humain. Pourtant, au fil du temps, une nouvelle passion est née : celui de créer autrement.</p>
        </motion.section>

        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} variants={fadeUp} className="quote_first_section max-w-5xl mx-auto mb-32">
          <blockquote className="italic text-3xl font-medium text-center text-gray-700 max-w-3xl mx-auto">
            « Je ne voulais plus être spectateur, mais acteur de ce monde en perpétuel changement. »
          </blockquote>
        </motion.section>

        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} variants={fadeUp} className="second_section max-w-5xl mx-auto mb-32">
          <div className="w-full h-[300px] bg-gray-100 rounded-xl mb-12 flex items-center justify-center pos_abs">
            <span className="text-gray-400">[Image ici]</span>
          </div>
          <div className="second-section-wrapper">
            <div className="display_logo_div">
              <div class="logo-wrapper" id="openClass_logo_div">
                <img src="https://paulmarechal.xyz/assets/logos/openclassrooms_logo.webp" alt="OpenClassrooms Logo" />
              </div>
              <div class="logo-wrapper" id="esiee_it_logo_div">
                <img src="https://paulmarechal.xyz/assets/logos/esiee_it_logo.webp" alt="Esiee[it] Logo" />
              </div>
              <div class="logo-wrapper" id="sorbonne_logo_div">
                <img src="https://paulmarechal.xyz/assets/logos/sorbonne_logo.webp" alt="Sorbonne Université Logo" />
              </div>
            </div>

            {/* <div className="block-1 mb-16">
              <p className="text-lg leading-relaxed mb-6">J’ai commencé seul, par passion. Chaque soir, après le travail, j’ouvrais mon ordinateur et je me plongeais dans les tutos du Site du Zéro. J’y ai découvert les balises HTML, les feuilles de style CSS, les premiers scripts JavaScript.</p>
              <p className="text-lg leading-relaxed mb-6">Ce site a été une révélation. Il m’a permis de comprendre les fondations du web, d’apprendre à mon rythme, de tester, de rater, de recommencer. Chaque mini-projet, chaque ligne de code affichée dans le navigateur me donnait envie d’en apprendre plus.</p>
              <p className="text-lg leading-relaxed mb-6">C’est là que j’ai compris que ce monde-là, celui du web, me fascinait. Et surtout : qu’il était accessible à ceux qui étaient prêts à s’investir.</p>
            </div>
            <div className="block-2 mb-16">
              <p className="text-lg leading-relaxed mb-6">Après cette première immersion en autodidacte, j’ai voulu structurer mes connaissances. J’ai intégré l’ESIEE IT, une école qui m’a immédiatement séduit par sa pédagogie active, fondée sur le modèle eduScrum.</p>
              <p className="text-lg leading-relaxed mb-6">Ici, on n’apprenait pas en récitant des cours. On apprenait en créant. En équipe ou en solo, on enchaînait les projets concrets : applications métiers, interfaces interactives, back-ends robustes…</p>
              <p className="text-lg leading-relaxed mb-6">Les langages s’enchaînaient : HTML, CSS, JavaScript, React, Node, PHP, MongoDB… Mais ce qui comptait vraiment, c’était la capacité à penser en développeur. Analyser un besoin, concevoir une solution, itérer, présenter.</p>
              <p className="text-lg leading-relaxed mb-6">C’est là que j’ai commencé à me spécialiser dans le front-end, attiré par la capacité de l’interface à transformer une logique technique en expérience humaine.</p>
            </div>
            <div className="block-3 mb-16">
              <p className="text-lg leading-relaxed mb-6">Pour approfondir mes compétences et aller plus loin dans la rigueur, j’ai rejoint la Sorbonne, au sein du prestigieux Campus Pierre et Marie Curie.</p>
              <p className="text-lg leading-relaxed mb-6">Le cadre était plus académique, mais les intervenants, tous experts du secteur, apportaient une approche concrète et exigeante. Les projets y étaient plus ambitieux, plus complexes, et m’ont permis d’élever mon niveau technique.</p>
              <p className="text-lg leading-relaxed mb-6">C’est aussi à la Sorbonne que j’ai découvert la puissance du web immersif. J’ai eu l’opportunité d’explorer Three.js, de travailler sur des projets en 3D temps réel, et de mieux comprendre les ponts entre code, design et expérience sensorielle.</p>
              <p className="text-lg leading-relaxed mb-6">C’est à ce moment-là que mon orientation est devenue claire : je voulais faire du web un espace d’interaction, un terrain de jeu pour des expériences intuitives, esthétiques, vivantes.</p>
            </div> */}
          </div>
        </motion.section>

        <motion.section>
          <section className="bento-grid">
  
            {/* Bloc 1 - Performance */}
            <div className="bento-item">
              <img src="/assets/icons/performance.svg" alt="Performance" className="bento-icon" />
              <h3>Performance Boost</h3>
              <p>SEO +45%, vitesse de chargement améliorée sur AeroBay.</p>
            </div>

            {/* Bloc 2 - Composants */}
            <div className="bento-item">
              <img src="/assets/icons/components.svg" alt="Composants" className="bento-icon" />
              <h3>Architecture Front</h3>
              <p>Composants modulaires & réutilisables.</p>
            </div>

            {/* Bloc 3 - Business Vision */}
            <div className="bento-item">
              <img src="/assets/icons/business.svg" alt="Business" className="bento-icon" />
              <h3>Vision Business</h3>
              <p>Alignement UX/UI avec la stratégie produit.</p>
            </div>

            {/* Bloc 4 - DevXR */}
            <div className="bento-item">
              <img src="/assets/icons/vr.svg" alt="WebXR" className="bento-icon" />
              <h3>DevXR Lab</h3>
              <p>Exploration de la réalité virtuelle & augmentée sur le web.</p>
            </div>

            {/* Bloc 5 - Innovation */}
            <div className="bento-item">
              <img src="/assets/icons/innovation.svg" alt="Innovation" className="bento-icon" />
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

        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} variants={fadeUp} className="third_section max-w-5xl mx-auto mb-32">
          <div className="flex flex-wrap gap-6 justify-center items-center mb-12 text-gray-700">
            {/* Ici tu peux coller les SVG */}
          </div>
          <div className="text-wrapper max-w-3xl mx-auto">
            <p className="text-lg leading-relaxed mb-6">Chez AeroBay, une marketplace aéronautique, j’ai eu l’opportunité de transformer les site de l’intérieur, a la fois le site marchand mais aussi l'intranet. Je me suis occupé de la refonte complete du front, introduit des composants réutilisables, optimisé les performances, tout en renforçant sécurité et SEO.</p>
            <p className="text-lg leading-relaxed mb-6">Au-delà du code, j’ai appris à comprendre les enjeux business, à concilier performance et expérience utilisateur.</p>
            <p className="text-lg leading-relaxed mb-6">Ce projet m’a donné confiance. Il m’a appris que je pouvais gérer un produit digital de A à Z — et même l’amener plus loin que prévu.</p>
          </div>
        </motion.section>

        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} variants={fadeUp} className="third_section max-w-5xl mx-auto mb-32">
          <div className="flex flex-wrap gap-6 justify-center items-center mb-12 text-gray-700">
            {/* Ici tu peux coller les SVG */}
          </div>
          <div className="text-wrapper max-w-3xl mx-auto">
            <p className="text-lg leading-relaxed mb-6">Mais je souhaite repousser les limites du web. Explorer des technologies encore émergentes.</p>
            <p className="text-lg leading-relaxed mb-6">C’est ainsi qu’est née DevXR, un laboratoire personnel où j’expérimente la WebXR : la réalité virtuelle et augmentée, ou en direct dans le navigateur. Une manière d’inviter l’utilisateur dans un espace immersif, sans le couper du réel.</p>
          </div>
        </motion.section>

        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} variants={fadeUp} className="third_section max-w-5xl mx-auto mb-32">
          <div className="flex flex-wrap gap-6 justify-center items-center mb-12 text-gray-700">
            {/* Ici tu peux coller les SVG */}
          </div>
          <div className="text-wrapper max-w-3xl mx-auto">
            <p className="text-lg leading-relaxed mb-6">Cette expertise m’a ouvert les portes d’un projet exceptionnel : la DS N°8, SUV électrique premium de DS Automobiles, nouveau fleuron du groupe.</p>
            <p className="text-lg leading-relaxed mb-6">Ma mission : concevoir la présentation produit 3D en temps réel, accessible sur mobile en réalité augmentée. Le site se veut fluide, élégant et insister sur le côté futuriste — à l’image du véhicule. </p>
            <p className="text-lg leading-relaxed mb-6">J’ai voulu sublimer chaque polygone du modèle, chaque détail, faire attention aux matériaux et a la lumineausité de la scene sans jamais nuire à l’expérience. Fusionner l’esthétique automobile et la puissance du web immersif.</p>
          </div>
        </motion.section>

        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} variants={fadeUp} className="third_section max-w-5xl mx-auto mb-32">
          <div className="flex flex-wrap gap-6 justify-center items-center mb-12 text-gray-700">
            {/* Ici tu peux coller les SVG */}
          </div>
          <div className="text-wrapper max-w-3xl mx-auto">
            <p className="text-lg leading-relaxed mb-6">Aujourd’hui, je transmets cette passion à la nouvelle génération, en tant qu’enseignant à l’IIM - Institute of Internet and Multimedia à Nanterre.</p>
            <p className="text-lg leading-relaxed mb-6">J’y enseigne Three.js, la création d’expériences interactives, et surtout : l’art de faire vivre une idée dans l’espace 3D. Car derrière chaque interaction, il y a une émotion, une intention.</p>
            <p className="text-lg leading-relaxed mb-6">Et c’est cette magie-là que je veux partager.</p>
          </div>
        </motion.section>

      </div>
    </div>
  );
}

