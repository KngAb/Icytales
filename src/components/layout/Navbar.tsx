import {Link, NavLink, useLocation} from "react-router-dom";
import { useState } from "react";
import {Search, ShoppingBag, ChevronDown, ArrowRight,} from "lucide-react";
import "./Navbar.css";
import React from 'react';
import logo  from "../../assets/images/b7b9deaed596c16f744aae39aa999d4d351d4444.png";
import { useCart } from "../../context/CartContext";

const Navbar = () => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const toggleDropdown = (menu: string) => {
    setOpenDropdown(openDropdown === menu ? null : menu);
  };
  const closeDropdown = () =>{
    setOpenDropdown(null);
  }
const location = useLocation();

const isPagesActive = ["/team", "/review", "/faq", "/layout1", "/layout2", , "/layout3"].includes(
  location.pathname
);

const isBlogActive = ["/blog", "/blog/details"].includes(
  location.pathname
);
const {cartCount} = useCart();
  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeDropdown}>
        <img src={logo} alt="IcyTales logo" />
        <span >Icy<span className="k">Tales</span></span>
        </Link>

        <nav className="nav-links">
          <NavLink to="/" end onClick={closeDropdown}>
            Home <ChevronDown size={14} />
          </NavLink>
          <NavLink to="/about" onClick={closeDropdown}>
            About Us
          </NavLink>
          <div className="nav-dropdown">
            <button className={`dropdown-trigger ${
            openDropdown === "pages"|| isPagesActive ? "selected" : ""}`} onClick={()=> toggleDropdown("pages")} aria-expanded= {openDropdown === "pages"}>
              Pages <ChevronDown size={14} />
            </button>
            {openDropdown === "pages" &&(
              <div className="dropdown-menu">
                <Link to="/team" onClick={closeDropdown}>Our Team</Link>
                <Link to="/review" onClick={closeDropdown}>Review</Link>
                <Link to="/layout" onClick={closeDropdown}>Shop Layout</Link>
                <Link to="/policy" onClick={closeDropdown}>Privacy Policy</Link>
                <Link to="/conditions" onClick={closeDropdown}>Terms & Conditions</Link>
                <Link to="/signup" onClick={closeDropdown}>Sign Up</Link>
                <Link to="/login" onClick={closeDropdown}>Login</Link>
              </div>
            )}
          </div>
          <div className="nav-dropdown">
            <button className={`dropdown-trigger ${openDropdown === "blog"|| isBlogActive ? "selected" : ""}`} onClick={()=>toggleDropdown("blog")} aria-expanded ={openDropdown === "blog"}>
              Blog <ChevronDown size={14} />
            </button>
            {openDropdown === "blog" && (
              <div className="dropdown-menu">
                <Link to="/blog" onClick={closeDropdown}>Blog Grid</Link>
                <Link to="/blog/details" onClick={closeDropdown}>
                  Blog Details
                </Link>
              </div>
            )}
          </div>
          <NavLink to="/faq" onClick={closeDropdown}>
            FAQ's
          </NavLink>
        </nav>
        <div className="navbar-actions">
          <button className="icon-button" aria-label="Search">
            <Search size={20} />
          </button>

          <Link to="/cart" className="icon-button cart-button" aria-label="Shopping cart">
            <ShoppingBag size={20} />
            <span className="cart-count">{cartCount}</span>
          </Link>

          <Link to="/contact" className="contact-button">
            Contact Us <ArrowRight size={17} />
          </Link>
        </div>
      
      </div>
    </header>
  )
}

export default Navbar