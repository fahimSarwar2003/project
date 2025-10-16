import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTwitter, FaWhatsapp } from "react-icons/fa";
import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-col">
        <h2 className="logo">MyStore</h2>
        <p>Quality clothes for Gents, Ladies & Kids at the best prices.</p>
      </div>

      <div className="footer-col">
        <h3>Quick Links</h3>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/gents">Gents</Link></li>
          <li><Link to="/ladies">Ladies</Link></li>
          <li><Link to="/kids">Kids</Link></li>
          <li><Link to="/cart">Cart</Link></li>
        </ul>
      </div>

      <div className="footer-col">
        <h3>Follow Us</h3>
        <div className="social-icons">
          <a href="#"><FaFacebook /></a>
          <a href="#"><FaInstagram /></a>
          <a href="#"><FaTwitter /></a>
          <a href="#"><FaWhatsapp /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
