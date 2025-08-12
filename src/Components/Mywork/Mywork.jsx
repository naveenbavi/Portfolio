import React from 'react'
import './mywork.css';
import mywork_data from '../../assets/mywork_data';
import { FaArrowRight } from "react-icons/fa";
import service1Img from '../../assets/images/service1.png';
import service2Img from '../../assets/images/service2.png';
import service3Img from '../../assets/images/service3.png';
import service4Img from '../../assets/images/service4.png';
import service5Img from '../../assets/images/service5.png';
import service6Img from '../../assets/images/service6.png';

const images = [service1Img, service2Img, service3Img, service4Img, service5Img, service6Img];




const Mywork = () => {
  return (
    <div className='mywork' id='work'>
        <div className="mywork-title">
            <h1>My latest works</h1>
            {/* <img src="" alt="theme pattern imahe"/> */}

        </div>

        <div className="mywork-container">
            {mywork_data.map((work, index) => {
                return <img key={index} src={images[index]} alt="work image" />
            
            })}
            
        </div>
      <div className='mywork-showmore'>
        <p>Show More </p>
        {/* <img src="" alt="arrow image" /> */}
        <FaArrowRight id='arrow'/>
    </div>
</div>
  )
}

export default Mywork
