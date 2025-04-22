import React from 'react';
import './medias.css'; 

function Medias() {

    return (
        <div className="container">
            <div class="display_all_articles">
                <div class="main_div_articles">
                    <img src="https://paulmarechal.xyz/assets/images_articles/mac4ever.webp" alt=""/>
                    <h2>Mac4Ever</h2>
                    <p>
                        Mac4Ever met en lumière un projet innovant qui permet de visiter virtuellement les catacombes interdites de Paris en 3D, AR et VR. Grâce à la technologie LiDAR de l'iPhone 14 Pro et à des outils comme Blender, Paul, un passionné, a recréé ces galeries souterraines pour offrir une expérience immersive unique.
                    </p>
                    <a href="https://www.mac4ever.com/divers/185476-plongee-virtuelle-dans-les-catacombes-interdites-de-paris" target="_blank" rel="noopener noreferrer">Visiter</a>
                </div>

                <div class="main_div_articles">
                    <img src="https://paulmarechal.xyz/assets/images_articles/numerama.webp" alt=""/>
                    <h2>Numerama</h2>
                    <p>
                        Numerama présente un site permettant d'explorer les catacombes de Paris en 3D et en réalité virtuelle. Ce projet, initié par Paul Maréchal, offre la possibilité de se déplacer dans les célèbres sous-terrains parisiens et de les voir à 360 degrés, même avec un casque de réalité virtuelle. 
                    </p>
                    <a href="https://www.numerama.com/tech/1266844-visitez-les-catacombes-de-paris-en-3d-et-en-vr-avec-ce-site.html" target="_blank" rel="noopener noreferrer">Visiter</a>
                </div>

                <div class="main_div_articles">
                    <img src="https://paulmarechal.xyz/assets/images_articles/parisZigZag.webp" alt=""/>
                    <h2>Paris ZigZag</h2>
                    <p>
                        Paris ZigZag propose une visite inédite des catacombes, mettant en avant le patrimoine méconnu des souterrains parisiens. L'article explore l'histoire et les mystères de ces galeries, offrant une perspective unique sur ce lieu emblématique de la capitale.
                    </p>
                    <a href="https://www.pariszigzag.fr/insolite/histoire-insolite-paris/une-visite-inedite-dans-les-catacombes-patrimoine-meconnu-des-souterrains-parisiens" target="_blank" rel="noopener noreferrer">Visiter</a>
                </div>
            </div>

            
        </div>
    );
}

export default Medias;
