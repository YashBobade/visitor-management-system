import React from 'react';
import './Footer.css';
import logo from '../vflylogo.png'; // Import kiya hua logo use karenge

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        
        {/* Social Icons */}
        <div className="footer-socials">
          <a href="https://www.facebook.com/vflyorionstechologies" className="social-icon">f</a>
          <a href="https://www.instagram.com/vflyorions_ngp/" className="social-icon">inst</a>
          <a href="https://www.linkedin.com/company/vflyorions-technologies-pvt-ltd/mycompany/" className="social-icon">in</a>
          <a href="https://www.youtube.com/channel/UC_ZsCfvJgZYqOUc9IVxAQqQ" className="social-icon">▶</a>
        </div>

                {/* Center Logo (Image) */}
        

        {/* Copyright Text */}
        <div className="footer-copyright">
          © Copyright 2027 Design & Developed by Eliora Technology Pvt Ltd.
        </div>

      </div>
    </footer>
  );
};

export default Footer;