import React from 'react';
import styles from './Experience.module.css';

function Experience() {
  return (
    <div className={styles.container + ' container'}>
        <div className={styles.grid}>
            <div className={styles.card + ' ' + styles.span3}>
                <h1>Expérience</h1>
                <p>Mon parcours a commencé en salle, s’est affiné en cuisine… et s’exprime désormais en pixels.</p>
            </div>

            <div className={styles.card + ' ' + styles.span3}>
                <p>Pendant près de 10 ans, j’ai évolué dans l’univers exigeant de la restauration gastronomique, gravissant les échelons de chef de rang à directeur de site. Des restaurants étoilés aux salons de thé renommés, j’ai appris la rigueur, la gestion d’équipe, le sens du détail, et l’excellence du service. Mais au fil du temps, une conviction s’est imposée :</p>
                <p className={styles.quote}>"Je ne voulais plus être spectateur, mais acteur de ce monde en perpétuel changement."</p>
            </div>

            <div className={styles.card + ' ' + styles.span2}>
                <p>C’est ce déclic qui m’a mené vers le développement web. Autodidacte passionné, je me forme, j’expérimente, je code avant de reprendre des études. J'intégre l'ESIEE[it] pour devenir Développeur d'applciations web puis je continue ma formation à la Sorbonne, plus précisément au Campus Pierre et Marie Curie à Paris. Ce qui me permet d'approfondir mes connaissances a travers des projets passionnants et des intervenants triès sur le volet qui veulent nous transmettre leurs passion. Très vite, j’allie mon sens de l’esthétique à la technologie interactive.</p>
            </div>

            <div className={styles.card + ' ' + styles.span2}>
                <p>Tout commence avec une ligne de code, une idée et une envie : rendre le web plus vivant, plus immersif.</p>
            </div>

            <div className={styles.card + ' ' + styles.span2}>
                <p>J’ai fait mes armes chez AeroBay, une marketplace aéronautique où j’ai rapidement dépassé le rôle de développeur. J’ai pris en main la refonte complète du front, ajouté de nombreuses fonctionnalités, amélioré l’expérience utilisateur, la sécurité, le SEO, et géré la coordination technique. Résultat : une plateforme repensée de A à Z, plus rapide, plus claire, plus performante.</p>
            </div>

            <div className={styles.card + ' ' + styles.span3}>
                <p>Mais j’avais aussi cette envie de repousser les limites du web classique. C’est là qu’est née DevXR, mon propre terrain de jeu, devenu aujourd’hui une vitrine d’expériences en WebXR : de la réalité virtuelle aux interactions augmentées, toutes pensées pour fonctionner directement dans un navigateur, sur mobile ou casque immersif.</p>
            </div>

            <div className={styles.card + ' ' + styles.span3}>
                <p>C’est cette expertise qui m’a amené à collaborer sur un projet unique : la DS N°8, le SUV électrique haut de gamme de DS Automobiles. J’y ai conçu toute la présentation produit en 3D et réalité augmentée, visible sur smartphone ou casque VR — pour une exploration élégante, fluide, futuriste, à l’image du véhicule lui-même.</p>
            </div>

            <div className={styles.card + ' ' + styles.span4}>
                <p>Aujourd’hui, je partage également cette passion avec les étudiants de l’IIM, où j’enseigne Three.js et la création d’expériences immersives. Car comprendre le code, c’est bien — mais comprendre comment faire vivre une idée dans l’espace 3D, c’est ce qui me motive au quotidien.</p>
            </div>

            <div className={styles.card + ' ' + styles.span2}>
                {/* <p>J’enseigne aujourd’hui à l’IIM, où je partage ma passion de Three.js et de la 3D interactive.</p> */}
            </div>
        </div>
    </div>
  );
}

export default Experience;

{/* <h1 className="title">Expérience</h1>
<p></p>

<p></p>
<p></p>
<p></p>
<p></p>
<p></p>
<p></p>
<p></p>
<p></p> */}

