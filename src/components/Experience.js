import React from 'react';
import { motion } from 'framer-motion';
import styles from './experience.css';


const sections = [
    {
        type: 'hero',
        class: 'main_title',
        content: 'Rendre le web plus vivant, plus immersif'
      },
      {
        image: true,
        class: 'first_section',
        content: [
          "Mon parcours a commencé en salle, s’est affiné en cuisine… et s’exprime désormais en pixels.",
          "Pendant près de 10 ans, j’ai évolué dans l’univers exigeant de la restauration gastronomique. J’ai appris à écouter, à anticiper, à manager une équipe. Le moindre détail comptait, chaque geste avait son importance.",
          "Ce métier m’a forgé une rigueur, un sens de l'excellence, une résilience dans la pression, mais aussi une profonde compréhension de l’humain. Pourtant, au fil du temps, une nouvelle passion est née : celui de créer autrement."
        ]
      },
      {
        type: 'quote',
        class: 'quote_first_section',
        content: '« Je ne voulais plus être spectateur, mais acteur de ce monde en perpétuel changement. »'
      },
      {
        image: true,
        class: 'second_section',
        content: [
          // ajouter juste une div avec le logo de l'école quand on click dessus ça ouvre une modele avec une image de l'école et le texte ( voir site apple )
          {
            block: 'block-1',
            paragraphs: [
              "J’ai commencé seul, par passion. Chaque soir, après le travail, j’ouvrais mon ordinateur et je me plongeais dans les tutos du Site du Zéro. J’y ai découvert les balises HTML, les feuilles de style CSS, les premiers scripts JavaScript.",
              "Ce site a été une révélation. Il m’a permis de comprendre les fondations du web, d’apprendre à mon rythme, de tester, de rater, de recommencer. Chaque mini-projet, chaque ligne de code affichée dans le navigateur me donnait envie d’en apprendre plus.",
              "C’est là que j’ai compris que ce monde-là, celui du web, me fascinait. Et surtout : qu’il était accessible à ceux qui étaient prêts à s’investir."
            ]
          },
          {
            block: 'block-2',
            paragraphs: [
              "Après cette première immersion en autodidacte, j’ai voulu structurer mes connaissances. J’ai intégré l’ESIEE IT, une école qui m’a immédiatement séduit par sa pédagogie active, fondée sur le modèle eduScrum.",
              "Ici, on n’apprenait pas en récitant des cours. On apprenait en créant. En équipe ou en solo, on enchaînait les projets concrets : applications métiers, interfaces interactives, back-ends robustes…",
              "Les langages s’enchaînaient : HTML, CSS, JavaScript, React, Node, PHP, MongoDB… Mais ce qui comptait vraiment, c’était la capacité à penser en développeur. Analyser un besoin, concevoir une solution, itérer, présenter.",
              "C’est là que j’ai commencé à me spécialiser dans le front-end, attiré par la capacité de l’interface à transformer une logique technique en expérience humaine."
            ]
          },
          {
            block: 'block-3',
            paragraphs: [
              "Pour approfondir mes compétences et aller plus loin dans la rigueur, j’ai rejoint la Sorbonne, au sein du prestigieux Campus Pierre et Marie Curie.",
              "Le cadre était plus académique, mais les intervenants, tous experts du secteur, apportaient une approche concrète et exigeante. Les projets y étaient plus ambitieux, plus complexes, et m’ont permis d’élever mon niveau technique.",
              "C’est aussi à la Sorbonne que j’ai découvert la puissance du web immersif. J’ai eu l’opportunité d’explorer Three.js, de travailler sur des projets en 3D temps réel, et de mieux comprendre les ponts entre code, design et expérience sensorielle.",
              "C’est à ce moment-là que mon orientation est devenue claire : je voulais faire du web un espace d’interaction, un terrain de jeu pour des expériences intuitives, esthétiques, vivantes."
            ]
          }
        ]
      },      
      {
        class: 'third_section',
        content: [
          "Tout commence avec une idée, ensuite je prends une feuille et un stylo pour une premiere architecture puis ensuite le code : rendre le web plus vivant, plus immersif.",
          "Pour moi, un site ne doit pas simplement transmettre de l’information. Il doit provoquer une émotion. Créer une atmosphère. Laisser une empreinte."
        ]
      },
      {
        image: true,
        class: 'fourth_section',
        content: [
          "Chez AeroBay, une marketplace aéronautique, j’ai eu l’opportunité de transformer les site de l’intérieur, a la fois le site marchand mais aussi l'intranet. Je me suis occupé de la refonte complete du front, introduit des composants réutilisables, optimisé les performances, tout en renforçant sécurité et SEO.",
          "Au-delà du code, j’ai appris à comprendre les enjeux business, à concilier performance et expérience utilisateur.",
          "Ce projet m’a donné confiance. Il m’a appris que je pouvais gérer un produit digital de A à Z — et même l’amener plus loin que prévu."
        ]
      },
      {
        image: true,
        content: [
          "Mais je souhaite repousser les limites du web. Explorer des technologies encore émergentes.",
          "C’est ainsi qu’est née DevXR, un laboratoire personnel où j’expérimente la WebXR : la réalité virtuelle et augmentée, ou en direct dans le navigateur. Une manière d’inviter l’utilisateur dans un espace immersif, sans le couper du réel."
        ]
      },
      {
        image: true,
        content: [
          "Cette expertise m’a ouvert les portes d’un projet exceptionnel : la DS N°8, SUV électrique premium de DS Automobiles, nouveau fleuron du groupe.",
          "Ma mission : concevoir la présentation produit 3D en temps réel, accessible sur mobile en réalité augmentée. Le site se veut fluide, élégant et insister sur le côté futuriste — à l’image du véhicule. ",
          "J’ai voulu sublimer chaque polygone du modèle, chaque détail, faire attention aux matériaux et a la lumineausité de la scene sans jamais nuire à l’expérience. Fusionner l’esthétique automobile et la puissance du web immersif."
        ]
      },
      {
        image: true,
        content: [
          "Aujourd’hui, je transmets cette passion à la nouvelle génération, en tant qu’enseignant à l’IIM - Institute of Internet and Multimedia à Nanterre.",
          "J’y enseigne Three.js, la création d’expériences interactives, et surtout : l’art de faire vivre une idée dans l’espace 3D. Car derrière chaque interaction, il y a une émotion, une intention.",
          "Et c’est cette magie-là que je veux partager."
        ]
      }
      
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
};

export default function Experience() {
  return (
    <div className="container">
    <div className="mx-auto px-6 sm:px-8 lg:px-16 py-20 font-sans text-gray-900">
      {sections.map((section, index) => (
        <motion.section
          key={index}
          className={`max-w-5xl mx-auto mb-32 ${section.type === 'hero' ? 'text-center' : ''} ${section.class}`}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
        >
          {section.type === 'hero' ? (
            <h1 className={`text-5xl sm:text-6xl font-semibold leading-tight tracking-tight mb-16 ${section.class || ''}`}>
                {section.content}
            </h1>
          ) : section.type === 'quote' ? (
            <blockquote className="italic text-3xl font-medium text-center text-gray-700 max-w-3xl mx-auto">
              {section.content}
            </blockquote>
          ) : (
            <>
              {section.image && (
                <div className="w-full h-[300px] bg-gray-100 rounded-xl mb-12 flex items-center justify-center pos_abs">
                  <span className="text-gray-400">[Image ici]</span>
                </div>
              )}
              {section.class === 'second_section' ? (
                <div className="second-section-wrapper">
                  {section.content.map((block, i) => (
                    <div key={i} className={`${block.block} mb-16`}>
                      {block.paragraphs.map((para, j) => (
                        <p key={j} className="text-lg leading-relaxed mb-6">
                          {para}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>
              ) : section.class === 'third_section' ? (
                <div className="third-section-wrapper">
                  <div className="flex flex-wrap gap-6 justify-center items-center mb-12 text-gray-700">
                    <svg  xmlns="http://www.w3.org/2000/svg"  width="40"  height="40"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="1"  stroke-linecap="round"  stroke-linejoin="round"  class="icon icon-tabler icons-tabler-outline icon-tabler-bulb"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 12h1m8 -9v1m8 8h1m-15.4 -6.4l.7 .7m12.1 -.7l-.7 .7" /><path d="M9 16a5 5 0 1 1 6 0a3.5 3.5 0 0 0 -1 3a2 2 0 0 1 -4 0a3.5 3.5 0 0 0 -1 -3" /><path d="M9.7 17l4.6 0" /></svg>
                    <svg  xmlns="http://www.w3.org/2000/svg"  width="40"  height="40"  viewBox="0 0 24 24"  fill="currentColor" stroke-width="1"  class="icon icon-tabler icons-tabler-filled icon-tabler-arrow-guide"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M18.707 3.293l3 3q .054 .053 .097 .112l.071 .11l.054 .114l.035 .105l.03 .148l.006 .118l-.003 .075l-.017 .126l-.03 .111l-.044 .111l-.052 .098l-.067 .096l-.08 .09l-3 3a1 1 0 0 1 -1.414 -1.414l1.292 -1.293h-4.585a1 1 0 0 0 -1 1v8a3 3 0 0 1 -3 3h-2.171a3.001 3.001 0 0 1 -5.829 -1l.005 -.176a3 3 0 0 1 5.825 -.824h2.17a1 1 0 0 0 1 -1v-8a3 3 0 0 1 3 -3h4.585l-1.292 -1.293a1 1 0 0 1 -.083 -1.32l.083 -.094a1 1 0 0 1 1.414 0" /></svg>
                    <svg  xmlns="http://www.w3.org/2000/svg"  width="40"  height="40"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="1"  stroke-linecap="round"  stroke-linejoin="round"  class="icon icon-tabler icons-tabler-outline icon-tabler-writing-sign"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 19c3.333 -2 5 -4 5 -6c0 -3 -1 -3 -2 -3s-2.032 1.085 -2 3c.034 2.048 1.658 2.877 2.5 4c1.5 2 2.5 2.5 3.5 1c.667 -1 1.167 -1.833 1.5 -2.5c1 2.333 2.333 3.5 4 3.5h2.5" /><path d="M20 17v-12c0 -1.121 -.879 -2 -2 -2s-2 .879 -2 2v12l2 2l2 -2z" /><path d="M16 7h4" /></svg>
                    <svg  xmlns="http://www.w3.org/2000/svg"  width="40"  height="40"  viewBox="0 0 24 24"  fill="currentColor" stroke-width="1"  class="icon icon-tabler icons-tabler-filled icon-tabler-arrow-guide"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M18.707 3.293l3 3q .054 .053 .097 .112l.071 .11l.054 .114l.035 .105l.03 .148l.006 .118l-.003 .075l-.017 .126l-.03 .111l-.044 .111l-.052 .098l-.067 .096l-.08 .09l-3 3a1 1 0 0 1 -1.414 -1.414l1.292 -1.293h-4.585a1 1 0 0 0 -1 1v8a3 3 0 0 1 -3 3h-2.171a3.001 3.001 0 0 1 -5.829 -1l.005 -.176a3 3 0 0 1 5.825 -.824h2.17a1 1 0 0 0 1 -1v-8a3 3 0 0 1 3 -3h4.585l-1.292 -1.293a1 1 0 0 1 -.083 -1.32l.083 -.094a1 1 0 0 1 1.414 0" /></svg>
                    <svg  xmlns="http://www.w3.org/2000/svg"  width="40"  height="40"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="1"  stroke-linecap="round"  stroke-linejoin="round"  class="icon icon-tabler icons-tabler-outline icon-tabler-code"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M7 8l-4 4l4 4" /><path d="M17 8l4 4l-4 4" /><path d="M14 4l-4 16" /></svg>
                  </div>

                  <div className="text-wrapper max-w-3xl mx-auto">
                    {section.content.map((p, i) => (
                      <p key={i} className="text-lg leading-relaxed mb-6">
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              ) : (
                section.content.map((p, i) => (
                  <p key={i} className="text-lg leading-relaxed mb-6">
                    {p}
                  </p>
                ))
              )}
            </>
          )}
        </motion.section>
      ))}
    </div>
    </div>
  );
}

