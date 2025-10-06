import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const navigate = useNavigate();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Navigation with smooth scroll
  const handleNavigation = (path, sectionId = null) => {
    // First navigate to the route
    navigate(path);
    
    // Then scroll to section after a small delay to allow route change
    setTimeout(() => {
      if (sectionId) {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        // Scroll to top for main pages
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 100);
  };

  // For same page navigation (when already on the route)
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="footer-waves">
        <div className="wave wave-1"></div>
        <div className="wave wave-2"></div>
        <div className="wave wave-3"></div>
      </div>
      
      <div className="footer-container">
        
        {/* Brand Section */}
        <div className="footer-brand">
          <div className="logo-container">
            <Link to="/" className="footer-logo-link">
              <h2 className="footer-logo">Awais<span>Ali</span></h2>
            </Link>
            <div className="logo-underline"></div>
          </div>
          <p className="footer-description">
            Front-End Developer crafting digital experiences with modern technologies. 
            Passionate about clean code and user-friendly interfaces.
          </p>
          <div className="footer-social">
            <a href="https://github.com/awaisali" target="_blank" rel="noopener noreferrer" className="social-btn">
              <span className="social-icon">⚡</span>
              <span className="social-text">GitHub</span>
            </a>
            <a href="https://linkedin.com/in/awaisali" target="_blank" rel="noopener noreferrer" className="social-btn">
              <span className="social-icon">💼</span>
              <span className="social-text">LinkedIn</span>
            </a>
            <a href="https://instagram.com/awaisali" target="_blank" rel="noopener noreferrer" className="social-btn">
              <span className="social-icon">📸</span>
              <span className="social-text">Instagram</span>
            </a>
            <a href="mailto:awaisdeveloper763@gmail.com" className="social-btn">
              <span className="social-icon">✉️</span>
              <span className="social-text">Email</span>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3 className="section-title">Quick Links</h3>
          <div className="section-links">
            <button 
              className="nav-link" 
              onClick={() => handleNavigation('/', 'hero')}
            >
              <span className="link-bullet">•</span>
              Home
            </button>
            <button 
              className="nav-link" 
              onClick={() => handleNavigation('/about', 'about')}
            >
              <span className="link-bullet">•</span>
              About
            </button>
            <button 
              className="nav-link" 
              onClick={() => handleNavigation('/projects', 'projects')}
            >
              <span className="link-bullet">•</span>
              Projects
            </button>
            <button 
              className="nav-link" 
              onClick={() => handleNavigation('/contact', 'contact')}
            >
              <span className="link-bullet">•</span>
              Contact
            </button>
            <Link to="/" className="nav-link router-link">
              <span className="link-bullet">•</span>
              Home Page
            </Link>
          </div>
        </div>

        {/* Contact Info */}
        <div className="footer-section">
          <h3 className="section-title">Let's Connect</h3>
          <div className="contact-info">
            <div className="contact-item">
              <div className="contact-icon">📧</div>
              <div>
                <p className="contact-label">Email</p>
                <p className="contact-value">awaisdeveloper763@gmail.com</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <div>
                <p className="contact-label">Location</p>
                <p className="contact-value">Pakistan</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">🚀</div>
              <div>
                <p className="contact-label">Status</p>
                <p className="contact-value available">Available for projects</p>
              </div>
            </div>
          </div>
          
          {/* Quick Action Buttons */}
          <div className="footer-actions">
            <Link to="/contact" className="action-btn primary">
              💬 Hire Me
            </Link>
            <Link to="/projects" className="action-btn secondary">
              📁 View Projects
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <div className="copyright">
            <p>© {new Date().getFullYear()} Muhammad Awais Ali. All rights reserved.</p>
          </div>
          <div className="footer-credits">
            <p>Built with <span className="heart">❤️</span> and <Link to="/" className="credit-link">React.js</Link></p>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button className="scroll-top" onClick={scrollToTop} aria-label="Scroll to top">
        <span className="scroll-arrow">↑</span>
        <span className="scroll-text">Top</span>
      </button>
    </footer>
  );
};

export default Footer;