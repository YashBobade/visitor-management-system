import React from 'react';
import './HeroBanner.css';

const HeroBanner = () => {
  return (
    <div className="hero-banner">
      {/* Background Video */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline 
        className="hero-video"
      >
        {/* Yahan video ka path daalo. Public folder se directly access hota hai */}
        <source src="/visitorbannervideo.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Video ke upar ka overlay text (Dark shade + Text) */}
      <div className="hero-overlay">
        
      </div>
    </div>
  );
};

export default HeroBanner;