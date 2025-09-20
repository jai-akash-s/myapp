import React from 'react'
import './bootstrap/dist/css/bootstrap.min.css';

function child(props) {
  return (
    <div>
        <h1 style={{color:'orange',textAlign: 'center'}} > hi {props.name}. your'e registered to {props.course} .from {props.dept} deparment</h1>
      
    </div>
  )
}

export default child