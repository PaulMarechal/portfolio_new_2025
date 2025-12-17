import React from 'react';
import { useForm, ValidationError } from '@formspree/react';

function Contact() {

    return (
        <div className="container">

            [A propos de moi]

            <h1>Developpeur frontend à Paris</h1>

            img de moi sur le coté avec un effet locomotive 

            <div>
                <span>ID</span>
                Né à Abbeville, j'ai grandi à Saint-Germain, étudié à Paris et Amiens. 
                <p>Ou j'ai pu travailler ma créativité au début en cuisine, puis en salle et enfin en pixels.</p>
            </div>
            <div>
                <span>Body</span>
                <p>Depuis petit j'aime créer, démonter, re-créer et réessayer... J'ai toujours été attiré par la création</p>
            </div>
            <div>
                <span>Footer</span>
                <p>Sur mon temps libre j'aime cuisiner, randonnée mais aussi faire du vélo. J'ai fait un tour d'Europe sur les Eurovelo de plus de 8000km et de très nombreux GR en France ou en Europe. </p>
            </div>

            <div>
                <p>Après une premiere carrire dans la restauration haute gamme de serveur a responsable de restaurant. J'ai pousuivi sur ma seconde passion, le développement web</p>
                <p>L'endroit parfait ou se mele créativité, nouvelles technologies</p>

                <p>Après de très nombreux projets je souhaite offrir des experiences 3D</p>
            </div>

            Effet de rain code ( matrix ) qui au scroll s'affiche normalement dans la fenetre 
            Ajouter pleins d'images des projets que j'ai fait et des videos 
            et regarder cet effet svg du texte en rond: https://www.maxmilkin.com/about 
        </div>
    );
}

export default Contact;
