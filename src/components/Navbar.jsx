import { useState } from "react";
import { Link } from "react-router-dom";

import logo from "../assets/banners/logo.png";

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
  { name: "Home", href: "/#home", icon: FiHome },
  { name: "Services", href: "/#services", icon: FiBriefcase },
  { name: "Portfolio", href: "/#gallery", icon: FiImage },
  { name: "Why Us", href: "/#about", icon: FiHelpCircle },
  { name: "Contact", href: "/#contact", icon: FiPhoneCall },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="ib-navbar">
      <div className="ib-navbar-container">

        {/* Logo */}

        <Link
          to="/#home"
          className="ib-logo"
          onClick={() => setMenuOpen(false)}
        >
          <img
            src={logo}
            alt="InspireBliss Events Private Limited"
            className="ib-logo-image"
          />
        </Link>

        {/* Navigation */}

        <nav
          id="ib-navigation"
          className={`ib-nav-links ${menuOpen ? "active" : ""}`}
        >
          {navLinks.map(({ name, href, icon: Icon }) => (
            <Link
              key={name}
              to={href}
              className="ib-nav-item"
              onClick={() => setMenuOpen(false)}
            >
              <Icon />
              <span>{name}</span>
            </Link>
          ))}

          {/* Plan Event Button */}

          <Link
            to="/#contact"
            className="ib-nav-cta"
            onClick={() => setMenuOpen(false)}
          >
            <FiPlus />
            <span>Plan Event</span>
          </Link>
        </nav>

        {/* Mobile Menu */}

        <button
          type="button"
          className="ib-menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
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