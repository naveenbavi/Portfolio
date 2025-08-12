import React from 'react'
import './service.css';
import services from '../../assets/services.json'
import { FaArrowRight } from "react-icons/fa";
import alphaImg from '../../assets/images/alpha.png';



const Services = () => {
  return (
    <div className='services' id='services'>
        <div className='services-title'>
            <h1>My Services</h1>
            {/* <img src={alphaImg} alt="this is an image" /> */}
        </div>

        <div className='service-container'>
            
                {services.map((service, index) => {
                    return <div key={index} className='services-formate'>
                        <h3>{service.s_no}</h3>
                        <h3>{service.s_name}</h3>
                        <p>{service.s_desc}</p>
                        <div className='services-readmore'>
                            <p>Read More</p>
                            <FaArrowRight id='arrow'/>
                            
                        </div>
                    </div>
                })}
            
        </div>
      
    </div>
  )
}

export default Services
