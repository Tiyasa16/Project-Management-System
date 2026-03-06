import React from "react";
import "./Footer.css";
import { IMAGES } from "../../utils/constants";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaPhoneAlt,
  FaEnvelope,
  FaGlobe,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Left Section */}
        <div className="footer-left">
          <img src={IMAGES.logo} alt="Logo" className="logo-img" />
          <p>
            Manage your tasks efficiently and collaborate with your team.
          </p>
        </div>

        {/* Contact Section */}
        <div className="footer-contact">
          <h4>Contact Us</h4>

          <div className="contact-item">
            <FaPhoneAlt className="contact-icon" />
            <span>+91 9900112233</span>
          </div>

          <div className="contact-item">
            <FaEnvelope className="contact-icon" />
            <span>support@pms.com</span>
          </div>
        </div>

        {/* Social Section */}
        <div className="footer-social">
          <h4>Follow Us</h4>
          <div className="social-row">
            <a href="#" className="social-icon">
              <FaFacebookF />
            </a>
            <a href="#" className="social-icon">
              <FaXTwitter />
            </a>
            <a href="#" className="social-icon">
              <FaLinkedinIn />
            </a>
            <a href="#www.pms.com" className="social-icon">
              <FaGlobe />
            </a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Project Management System. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
