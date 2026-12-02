import { Link } from "react-router-dom";
import { MapPin, Mail, Phone, ArrowUp } from "lucide-react";
import logo from "../../assets/images/logo2.png";
import "./Footer.css";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <img src={logo} alt="IcyTales logo" />
          </Link>
        </div>

        {/* Navigation */}
        <div className="footer-navigation">
          <h3>Navigation</h3>

          <div className="footer-links">
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/shop">Shop</Link></li>
            </ul>

            <ul>
              <li><Link to="/shop">Products</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
        </div>

        {/* Contact information */}
        <div className="footer-contact">

          <div className="footer-contact-item">
            <span className="footer-icon">
              <MapPin size={16} color="white" />
            </span>

            <div>
              <h4>Address:</h4>
              <p>
                121 King Street Melbourne, 3000,
                Australia
              </p>
            </div>
          </div>

          <div className="footer-contact-item">
            <span className="footer-icon">
              <Mail size={16} color="white" />
            </span>

            <div>
              <h4>Email:</h4>
              <a href="mailto:info@example.com">
                info@example.com
              </a>
            </div>
          </div>

        </div>

        {/* Phone and social links */}
        <div className="footer-social">

          <div className="footer-phone">
            <span className="footer-icon">
              <Phone size={16} color="white" />
            </span>

            <div>
              <a href="tel:+123456780123">
                +123456780123
              </a>
              <p>Got Questions? Call us 24/7</p>
            </div>
          </div>

          <div className="social-links">
            <a href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook">
              f
            </a>

            <a href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="X">
              𝕏
            </a>

            <a href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram">
              ◎
            </a>
          </div>

        </div>

        {/* Back to top */}
        <button
          className="back-to-top"
          onClick={scrollToTop}
          aria-label="Back to top"
          type="button"
        >
          <ArrowUp size={19} />
        </button>

        {/* Copyright */}
        {/* <hr /> */}
        <div className="footer-bottom">
          <p>
            Copyright © {new Date().getFullYear()}  BlackRise Themes Inc All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;