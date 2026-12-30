'use client';

import React from 'react';
import './erasmus.css'

export default function Erasmus(props) {

  return (
    <div className='erasmus_container'>
        <div className='video'>
            <iframe
                src="https://youtu.be/ME-jv1Oi9v0"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullScreen>
            </iframe>
            <h2>Ma destination en 180s</h2>
        </div>
        <div className='text'>
            <p>
                Lors de ces 10 mois, j’ai vécu seule pour la première fois dans une ville inconnue et bien loin de mes habitudes et j’ai dû partir de zéro pour me faire des connaissances et m’intégrer dans une classe qui se connaissait déjà depuis des années.
            </p>
            <p>
                J’ai aussi grandement amélioré mon anglais entre les cours, et les discussions avec mes camarades de classe et mes colocataires internationaux.
            </p>
            <p>
                Mes connaissances en informatique ont également été élargies, j'ai su mettre en pratique tous mes acquis de 1ère et 2ème année dans un nouveau contexte.
            </p>
        </div>
    </div>
  );
}