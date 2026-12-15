import React from 'react';
import './AboutUs.css';
import logo from '../vflylogo.png'; // Logo import kiya

const AboutUs = () => {
  return (
    <div className="about-container">
      
      {/* Header Section */}
      <div className="about-header">
        <img src={logo} alt="VFyiorns Logo" className="about-logo" />
        <h1>About Vflyorions Technologies</h1>
        <p className="about-tagline">Empowering Businesses with BPO, Tech & Marketing Solutions</p>
      </div>

      <div className="about-content-grid">
        
        {/* Left Column: Key Details & Contact */}
        <div className="about-card contact-card">
          <h2>Key Details</h2>
          
          <div className="info-item">
            <span className="icon">📍</span>
            <div>
              <strong>Location</strong>
              <p>Trimurti Nagar / Hingna Road area, Nagpur, Maharashtra, India</p>
            </div>
          </div>

          <div className="info-item">
            <span className="icon">🕒</span>
            <div>
              <strong>Hours</strong>
              <p>Monday–Saturday, 10:00 AM – 6:00 PM</p>
            </div>
          </div>

          <div className="info-item">
            <span className="icon">📞</span>
            <div>
              <strong>Contact</strong>
              <p>+91 91469 02678</p>
              <p>Director@vflyorions.com</p>
            </div>
          </div>

          <div className="info-item">
            <span className="icon">🌐</span>
            <div>
              <strong>Websites</strong>
              <p>Vflyorions Technologies</p>
              <p>Vflyorions BPO</p>
            </div>
          </div>
        </div>

        {/* Right Column: What They Do */}
        <div className="about-card services-card">
          <h2>What We Do</h2>
          
          <div className="service-item">
            <h3>💼 BPO & Outsourcing</h3>
            <p>Voice and non-voice processes, data entry, customer support, lead generation, and recruitment.</p>
          </div>

          <div className="service-item">
            <h3>💻 Tech & Marketing</h3>
            <p>Digital marketing, IT services, and business process support.</p>
          </div>

          <div className="service-item">
            <h3>🎓 Training & Courses</h3>
            <p>Paid programs in areas like graphic design, digital marketing, and Python development.</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AboutUs;