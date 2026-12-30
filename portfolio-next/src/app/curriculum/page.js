"use client"

import "./page.css";
import { useState } from "react";

import Study from "@/components/study_component/study";

export default function Home() {

  const [schools, setSchools] = useState([
    {id_image: "/school/Lycee.jpg", name:"Institution Sainte Cécile", city:"La Côte Saint-André", department:"Isère", link:"https://www.institution-saint-francois.fr/index.php/lycee/presentation"},
    {id_image: "/school/BUT_Info.jpg", name:"IUT 2", city:"Grenoble", department:"Isère", link:"https://iut2.univ-grenoble-alpes.fr/"},
    {id_image: "/school/U_Tad.png", name:"U-Tad", city:"Las Rozas", department:"Espagne", link:"https://u-tad.com/en/"},
    {id_image: "/school/Ensimag.png", name:"Ensimag", city:"Grenoble", department:"Isère", link:"https://ensimag.grenoble-inp.fr/"},
  ])

  const [studies, setStudies] = useState([
    {title:"Lycée", school:0, year:"2020/2023", on_going:false, erasmus: false, details:"Bac général mention Très bien avec les félicitations du jury, spécialités Mathématiques et Langues Littérature et Cultures Etrangères - Anglais Monde Comptemporain (LLCE - AMC)"},
    {title:"BUT Informatique", school:1, year:"2023/2024", on_going:false, erasmus: false, details:"Première année de BUT Informatique"},
    {title:"BUT Informatique", school:1, year:"2024/2025", on_going:false, erasmus: false, details:"Deuxième année de BUT Informatique, avec un stage de 10 semaines dans l'entreprise TotalEnergies entre avril 2025 et juin 2025."},
    {title:"BUT Informatique", school:2, year:"2025/2026", on_going:false, erasmus: true, details:"Troisème année de BUT Informatique en ERASMUS en Espagne"},
    {title:"Ecole d'ingénieur", school:3, year:"2026/2027", on_going:true, erasmus: false, details:"Première année d'école d'ingénieur en informatique et mathématiques appliquées."},
  ])

  return (
    <main className="curriculum_container">
      <div className="studies_container">
        {studies && studies.reverse().map(item => {
            return <Study key={item.title} study={item} school={schools[item.school]}/>
        })}
      </div>
    </main>
  );
}
