import React from 'react'
import { CgProfile } from "react-icons/cg";
import AnchorLink from 'react-anchor-link-smooth-scroll';
import './hero.css'

const Hero = () => {
  return (
    <div className='hero' id='home'>
      <CgProfile className='image' />

      <h1>NAVEEN B.K. </h1>
      {/* <h1>Front-end developer</h1> */}
      <p><span>Front end developer</span></p>
      <div className='hero-action'>
        <div className="hero-connect">
           <AnchorLink id='anchor-link' offset={50}  href='#contact'><p onClick={() => setMenu("Contact")}>Connect with me</p></AnchorLink>
        </div>
        {/* <div className='hero-resume'>My resume</div> */}
      </div>
    </div>
  )
}

export default Hero
