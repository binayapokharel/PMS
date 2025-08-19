import React, { useState } from 'react';
import './Navbar.css'; // Import navbar-specific CSS

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Logo */}
        <div className="nav-logo">
          <h2>AudioHub</h2>
        </div>

        {/* Desktop Menu */}
        <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <a href="/" className="nav-link">Home</a>
          </li>
          <li className="nav-item">
            <a href="#headphones" className="nav-link">Headphones</a>
          </li>
          <li className="nav-item">
            <a href="#speakers" className="nav-link">Speakers</a>
          </li>
          <li className="nav-item">
            <a href="#earbuds" className="nav-link">Earbuds</a>
          </li>
          <li className="nav-item">
            <a href="#accessories" className="nav-link">Accessories</a>
          </li>
          <li className="nav-item">
            <a href="#contact" className="nav-link">Contact</a>
          </li>
        </ul>

        {/* Action Icons */}
        <div className="nav-actions">
          {/* Plus Icon */}
          
        <a href="/addProduct"><div className="nav-plus">
            <svg width="24" height="24" fill="white" viewBox="0 0 24 24">
              <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
            </svg>
          </div></a>

          {/* Cart Icon */}
          <div className="nav-cart">
            <svg width="24" height="24" fill="white" viewBox="0 0 24 24">
              <path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12L8.1 13h7.45c.75 0 1.41-.41 1.75-1.03L21.7 4H5.21l-.94-2H1zm16 16c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
            </svg>
            <span className="cart-count">0</span>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <div className={`nav-toggle ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;