import { useState } from "react";
import { Link } from "react-router-dom";

// Event Modal Context
import { useEventModal } from "../context/EventModalContext";

// Logo
import logo from "../assets/banners/logo.png";

// Icons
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

// Navigation Links
const navLinks = [
  { name: "Home", href: "/#home", icon: FiHome },
  { name: "Services", href: "/#services", icon: FiBriefcase },
  { name: "Portfolio", href: "/#gallery", icon: FiImage },
  { name: "Why Us", href: "/#about", icon: FiHelpCircle },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Global Event Modal
  const { openModal } = useEventModal();

  // Close mobile menu and open event form
  const handleOpenModal = () => {
    setMenuOpen(false);
    openModal();
  };

  return (
    <header className="ib-navbar">
      <div className="ib-navbar-container">

        {/* LOGO */}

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

        {/* NAVIGATION */}

        <nav
          id="ib-navigation"
          className={`ib-nav-links ${menuOpen ? "active" : ""}`}
        >

          {/* Navigation Links */}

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

          {/* CONTACT POPUP BUTTON */}
{/* 
          <button
            type="button"
            className="ib-nav-item"
            onClick={handleOpenModal}
            aria-haspopup="dialog"
          >
            <FiPhoneCall />
            <span>Contact</span>
          </button> */}

          {/* PLAN EVENT POPUP BUTTON */}

          <button
            type="button"
            className="ib-nav-cta"
            onClick={handleOpenModal}
            aria-haspopup="dialog"
          >
            <FiPlus />
            <span>Plan Event</span>
          </button>

        </nav>

        {/* MOBILE MENU TOGGLE */}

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