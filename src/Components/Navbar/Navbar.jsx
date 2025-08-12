import React, { useState } from 'react';
// import { IoMdMenu } from "react-icons/io";
import './Navbar.css'
// import { GrUnderline } from "react-icons/gr";
// import AnchorLink from 'react-anchor-link-smooth-scroll';


import './Navbar.css'
import AnchorLink from 'react-anchor-link-smooth-scroll';
const Navbar = () => {

  const [menu, setMenu] = useState("home");
  return (
    <div className='navbar'>
      {/* <IoMdMenu/> */}
        <ul className="nav-menu">

        <ul className="nav-menu">
            <li><AnchorLink  className='anchor-link'   href='#home'><p onClick={() => setMenu("home")}>Home</p></AnchorLink></li>
            <li><AnchorLink  className='anchor-link' offset={50}  href='#about'><p onClick={() => setMenu("About me")}>About me</p> </AnchorLink> </li>
            <li><AnchorLink  className='anchor-link' offset={50}  href='#services'><p onClick={() => setMenu("Services")}>Services</p></AnchorLink> </li>
            <li><AnchorLink  className='anchor-link' offset={50}  href='#work'><p onClick={() => setMenu("Portfolio")}>Portfolio</p></AnchorLink>  </li>
            <li><AnchorLink  className='anchor-link' offset={50}  href='#contact'><p onClick={() => setMenu("Contact")}>Contact</p></AnchorLink> </li>
        </ul> 
        </ul>
        {/* <div className="nav-connect"><AnchorLink classID='anchor-link' className='anchor-link' offset={50}  href='#contact'><p onClick={() => setMenu("Contact")}>Connect with me</p></AnchorLink></div> */}
    </div>
  )
}

export default Navbar


{/*         
          <ul className="nav-menu">
            <li><AnchorLink classID='anchor-link'   href='#home'><p onClick={() => setMenu("home")}>Home</p></AnchorLink>{menu=="home"?<img src={<GrUnderline />} alt="" /> : <></>}</li>
            <li><AnchorLink classID='anchor-link' offset={50}  href='#about'><p onClick={() => setMenu("About me")}>About me</p> </AnchorLink>{menu=="About me"?<img src={<GrUnderline />} alt="" /> : <></>} </li>
            <li><AnchorLink classID='anchor-link' offset={50}  href='#services'><p onClick={() => setMenu("Services")}>Services</p></AnchorLink> {menu=="Services"?<img src={<GrUnderline />} alt="" /> : <></>} </li>
            <li><AnchorLink classID='anchor-link' offset={50}  href='#portfolio'><p onClick={() => setMenu("Portfolio")}>Portfolio</p></AnchorLink> {menu=="Portfolio"?<img src={<GrUnderline />} alt="" /> : <></>} </li>
            <li><AnchorLink classID='anchor-link' offset={50}  href='#contact'><p onClick={() => setMenu("Contact")}>Contact</p></AnchorLink> {menu=="Contact"?<img src={<GrUnderline />} alt="" /> : <></>} </li>  
</ul> */}