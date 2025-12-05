import React, { useState } from 'react';
import { CiLinkedin } from "react-icons/ci";
import { FaGithub, FaFacebook, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { SiGmail } from "react-icons/si";

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Message sent by ${formData.name}!`);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="container contact my-5" id='contact' data-aos="zoom-in-up" data-aos-duration="1000">
      <h1>CONTACT ME</h1>      
      <div className="contact-icon">
        <a href="https://www.linkedin.com/in/rifatara4/" target="_blank" className="items"><CiLinkedin className="icons"/></a>
        <a href="https://github.com/rifatara04" target="_blank" className="items"><FaGithub className="icons"/></a>
        <a href="https://web.facebook.com/rifat.ara.4" target="_blank" className="items"><FaFacebook className="icons"/></a>
        <a href="https://www.instagram.com/rifat_ara_04/" target="_blank" className="items"><FaInstagram className="icons"/></a>
        <a href="https://x.com/Rifat_Ara_04" target="_blank" className="items"><FaXTwitter className="icons"/></a>
        <a href="mailto:rifatara42043@gmail.com" target="_blank" className="items"><SiGmail className="icons"/></a>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input 
          type="text" 
          name="name" 
          placeholder="Your Name" 
          value={formData.name} 
          onChange={handleChange} 
          required 
        />
        <input 
          type="email" 
          name="email" 
          placeholder="Your Email" 
          value={formData.email} 
          onChange={handleChange} 
          required 
        />
        <textarea 
          name="message" 
          placeholder="Your Message" 
          value={formData.message} 
          onChange={handleChange} 
          required 
        ></textarea>
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
};

export default Contact;
