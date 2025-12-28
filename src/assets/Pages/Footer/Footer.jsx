import React from 'react';
import './Footer.css';
import { FaPhone, FaFacebook, FaTwitter, FaInstagram, FaLock, FaCcVisa, FaCcMastercard } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        <div className="footer-section">
          <h1 className="ready-title">Readly</h1>
          <div className="phone-section">
            <FaPhone className="phone-icon" />
            <a href="tel:+994555140199" className="phone-link">
              +994 55 514 01 99
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h3 className="section-title">Information</h3>
          <ul className="footer-links">
            <li><a href="/helps">Helps</a></li>
            <li><a href="/faqs">Faqs</a></li>
            <li><a href="/policies">Politics and police</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="section-title">About</h3>
          <ul className="footer-links">
            <li><a href="/helps">Helps</a></li>
            <li><a href="/faqs">Faqs</a></li>
            <li><a href="/policies">Politics and police</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="section-title">In Social Media</h3>
          <ul className="footer-links">
            <li><a href="/helps">Helps</a></li>
            <li><a href="/faqs">Faqs</a></li>
            <li><a href="/policies">Politics and police</a></li>
          </ul>
          <div className="social-icons">
            <a href="#" className="social-icon"><FaFacebook /></a>
            <a href="#" className="social-icon"><FaTwitter /></a>
            <a href="#" className="social-icon"><FaInstagram /></a>
          </div>
        </div>

        <div className="footer-section">
          <h3 className="section-title">Security</h3>
          <div className="security-info">
            <p className="security-text">
              Все платежи защищены 3D Secure or Visa, Visa Electron, Maestro и MasterCard.
            </p>
          </div>
          <div className="payment-methods">
            <FaCcVisa className="payment-icon" />
            <FaCcMastercard className="payment-icon" />
          </div>
        </div>

      </div>

      <div className="copyright-section">
        <div className="copyright-container">
          <p className="copyright-text">
            © 2025 Ready. All Rights Reserved.
          </p>
          <a href="#" className="edit-link">Ask to edit</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;