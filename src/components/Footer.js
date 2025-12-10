import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>🎄 Christmas Bakery</h3>
            <p>Spreading joy with every bite this holiday season!</p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/cakes">Cakes</a></li>
              <li><a href="/pastries">Pastries</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contact Us</h4>
            <p>📞 (555) 123-4567</p>
            <p>📧 info@christmasbakery.com</p>
            <p>📍 123 Holiday Lane, Bakery City</p>
          </div>
          
          <div className="footer-section">
            <h4>Hours</h4>
            <p>Mon - Fri: 7am - 8pm</p>
            <p>Sat - Sun: 8am - 9pm</p>
            <p>Special Christmas Hours Apply</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} Christmas Bakery. Made with ❤️ and lots of flour!</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
