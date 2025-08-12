import React from 'react'
import './footer.css';
import { AiOutlineMail } from "react-icons/ai";

const Footer = () => {
  return (
    <div className='footer'>
        <div className='footer-top'>
            <div className="footer-top-left">
                {/* <img src="" alt="Footer Logo" /> */}
                {/* <p>I am working as a front end developer</p> */}
            </div>

            <div className="footer-top-right">
                <div className="footer-email">
                    
                    {/* <input className="input-emial" type="email" name="" id="" placeholder='Enter Your email' /> */}

                </div>
                {/* <div className="footer-subscribe">Subscribe</div> */}
            </div>
        </div>
        <hr />
        
        <div className="footer-bottom">
        <div className="footer-bottom-left">@ 2024 Naveen Bavi.All right</div>
        <div className='footer-bottom-right'>
        <p>Privacy policy</p>
        <p>Term of services </p>
        <p>Connect With me</p></div> 

        </div>
    </div>
  )
}

export default Footer
