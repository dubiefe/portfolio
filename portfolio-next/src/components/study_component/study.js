'use client';

import React from 'react';
import './study.css'
import Erasmus from '../erasmus_component/erasmus';

export default function Study(props) {

  return (
    <div className='study_container'>
        {!props.study.on_going && <hr className="separator horizontal"/>}
        <div className='study_details'>
          <img src={props.school.id_image}/>
          <hr className="separator vertical"/>
          <div className='text'>
            {!props.study.on_going && <h1>{props.study.title} - {props.study.year}</h1>}
            {props.study.on_going && <h1>{props.study.title} (En cours) - {props.study.year}</h1>}
            <h2>{props.school.name} ({props.school.city}, {props.school.department})</h2>
            <p>{props.study.details}</p>
            {props.study.erasmus && <Erasmus/>}
          </div>
        </div>
    </div>
  );
}