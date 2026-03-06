import React from 'react'
import './Hero.css'
import dark_arrow from '../../assets/dark-arrow.png'



const Hero = () => {
  return (
    <div className='hero container'>
      <div className="hero-txt">
        <h1>We Ensure better Education for a better world</h1>
        <p>Our cutting-edge curriculum is designed to empower students with th knowledge, skills, and Experience needed to excel in the dynamic field of education </p>

        <button className='btn'> Explore More <img src={dark_arrow} alt="" /></button>
      </div>
    </div>
  )
}

export default Hero
