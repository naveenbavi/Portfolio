import React from 'react'
import './contact.css';
import { AiOutlineMail } from "react-icons/ai";
import { IoMdCall } from "react-icons/io";
import { IoLocationOutline } from "react-icons/io5";





const Contact = () => {

    const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "4ec8a778-23f9-4cfa-b24e-2447603a8e80");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };


    
  return (
    <div className='contact' id='contact'>
        <div className='contact-title'>
            <h1>Get in touch</h1>
            {/* <img src="" alt="pattern image" /> */}
            {/* <img src="" alt="theme pattern" /> */}
        </div>
        <div className='contact-section'>
            <div className='contact-left'>
                <h1>Lets talk</h1>
                <p>I am currently abalilable share the things with me</p>
                <div className="contact-details">
                    <div className='contact-detail'>
                        <AiOutlineMail /><a href='mailto:naveenbavi652@gmail.com'>naveenbavi652@gmail.com</a>

                    </div>

                     <div className='contact-detail'>
                         <IoMdCall /><a href='tel:+919483257303'>+91 9483257303</a>
                        
                    </div>

                     <div className='contact-detail'>
                         <IoLocationOutline /><a href="https://www.google.com/maps/dir/12.9167981,77.6491692/HSR+Layout,
                         +Bengaluru,+Karnataka/@12.9143427,77.6442865,17z/data=!3m1!4b1!4m19!1m8!3m7!1s0x3bae1491bfdc6ecd:0xf232718439fbc879!2sHSR+Layout,
                         +Bengaluru,+Karnataka!3b1!8m2!3d12.9121181!4d77.6445548!16zL20vMDd2ZjQ4!4m9!1m1!4e1!1m5!1m1!1s0x3bae1491bfdc6ecd:0xf232718439fbc879!2m2!1d77.
                         6445548!2d12.9121181!3e9?entry=ttu&g_ep=EgoyMDI1MDgwNi4wIKXMDSoASAFQAw%3D%3D">Bengaluru</a>
                    </div>

                </div>
            </div>
            <form className='contact-right' onSubmit={onSubmit}>
                <label htmlFor="">
                    Your Name
                </label>
                <input type="text" placeholder='Enter your name'name='name' required />

                <label htmlFor="">Your Email</label>
                <input type="email" name="email" placeholder='Enter the email here' required />
                
                <label htmlFor="">Write your message here</label>
                <textarea name="message" rows="8" placeholder='Enter your message' required>
                </textarea>
                <button className='submit' type='submit'>Submit Now</button>

            </form>
            <span className='result'>{result}</span>
        </div>
    </div>
  )
}

export default Contact
