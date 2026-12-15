import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';
import logo from '../vflylogo.png'; 

const Navbar = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false); // Mobile menu ke liye

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <div className="navbar">
      <div className="logo">
        <img src={logo} alt="VFyiorns Logo" style={{ height: '60px' }} />
      </div>
      
      {/* Hamburger Icon (Sirf mobile par dikhega) */}
      <div className="hamburger" onClick={toggleMenu}>
        ☰
      </div>

      {/* Nav Links */}
      <div className={`nav-links ${isOpen ? 'active' : ''}`}>
        <Link to="/" onClick={toggleMenu} className={`nav-btn ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
        <Link to="/today" onClick={toggleMenu} className={`nav-btn ${location.pathname === '/today' ? 'active' : ''}`}>Today Client Data</Link>
        <Link to="/all" onClick={toggleMenu} className={`nav-btn ${location.pathname === '/all' ? 'active' : ''}`}>All Client Data</Link>
        <Link to="/add-reference" onClick={toggleMenu} className={`nav-btn ${location.pathname === '/add-reference' ? 'active' : ''}`}>Add Reference</Link>
        <Link to="/revisits" onClick={toggleMenu} className={`nav-btn ${location.pathname === '/revisits' ? 'active' : ''}`}>Revisits</Link>
        <Link to="/about" onClick={toggleMenu} className={`nav-btn ${location.pathname === '/about' ? 'active' : ''}`}>About Us</Link>
        <Link to="/gallery" onClick={toggleMenu} className={`nav-btn ${location.pathname === '/gallery' ? 'active' : ''}`}>Gallery</Link>
      </div>
    </div>
  );
};

export default Navbar;