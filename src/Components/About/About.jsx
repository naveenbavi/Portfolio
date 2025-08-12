import React from 'react'
import './about.css';
import { FaThemeco } from "react-icons/fa6";
import { ImProfile } from "react-icons/im";
import person from '../../assets/images/person.png';


function About() {
  return (
    <div className='about' id='about'>
        <div className='about-title'>
            <h1>About me</h1>
            <FaThemeco className='image' />
        </div>
        <div className='about-section'>
            <div className="about-left">
                <img src={person} alt="" />
            </div>

            <div className="about-right">
                <div className="about-para">
                    {/* <p>Details for the user</p> */}
                    <p> Passionate Front-End Developer skilled in HTML, CSS, JavaScript, React.js, and Next Js — focused on 
                        creating responsive, user-friendly web interfaces.</p>
                </div>
                <div className="about-skills">
                    <div className="about-skill">
                        <p>HTML CSS</p><hr style={{width : "70%"}} />
                    </div>

                     <div className="about-skill">
                        <p>Java Script</p><hr style={{width : "60%"}} />
                    </div>

                     <div className="about-skill">
                        <p>React js</p><hr style={{width : "50%"}} />
                    </div>

                     <div className="about-skill">
                        <p>Next JS</p><hr style={{width : "50%"}} />
                    </div>
                </div>
            </div>

        </div>

        <div className="about-achivement">
            <div className="about-achive">
                <h1>2</h1>
                <p>Projects Completed</p>
            </div>
            <hr />

            <div className="about-achive">
                <h1>3+ Months</h1>
                <p>Internship </p>
            </div>
            <hr />

            <div className="about-achive">
                <h1>1 Project</h1>
                <p>Going on</p>
            </div>
            
        </div>
      
    </div>
  )
}

export default About
