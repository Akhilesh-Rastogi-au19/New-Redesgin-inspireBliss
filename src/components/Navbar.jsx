
import { useState } from "react";
import logo from "../assets/banners/logo.png"

import {
  FiHome,
  FiBriefcase,
  FiImage,
  FiHelpCircle,
  FiPhoneCall,
  FiPlus,
  FiMenu,
  FiX,
} from "react-icons/fi";

const navLinks = [
  { name: "Home", href: "#home", icon: FiHome },
  { name: "Services", href: "#services", icon: FiBriefcase },
  { name: "Portfolio", href: "#gallery", icon: FiImage },
  { name: "Why Us", href: "#about", icon: FiHelpCircle },
  { name: "Contact", href: "#contact", icon: FiPhoneCall },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="ib-navbar">
      <div className="ib-navbar-container">

        {/* Logo */}
        <a href="#home" className="ib-logo">
          <img
            src={logo}
            alt="InspireBliss Events Private Limited"
            className="ib-logo-image"
          />
        </a>

        {/* Navigation */}
        <nav
          id="ib-navigation"
          className={`ib-nav-links ${menuOpen ? "active" : ""}`}
        >
          {navLinks.map(({ name, href, icon: Icon }) => (
            <a
              key={name}
              href={href}
              className="ib-nav-item"
              onClick={() => setMenuOpen(false)}
            >
              <Icon />
              <span>{name}</span>
            </a>
          ))}

          {/* Plan Event Button */}
          <a
            href="#contact"
            className="ib-nav-cta"
            onClick={() => setMenuOpen(false)}
          >
            <FiPlus />
            <span>Plan Event</span>
          </a>
        </nav>

        {/* Mobile Menu */}
        <button
          className="ib-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="ib-navigation"
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

      </div>
    </header>
  );
}

export default Navbar;
