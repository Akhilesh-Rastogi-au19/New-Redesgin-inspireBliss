import { Link } from "react-router-dom";

// Event Modal Context
import { useEventModal } from "../context/EventModalContext";

import {
  FiInstagram,
  FiFacebook,
  FiMail,
  FiPhone,
  FiMapPin,
  FiArrowUp,
  FiChevronRight,
} from "react-icons/fi";

import { FaWhatsapp } from "react-icons/fa";

import contact from "../data/contact";
import "./Footer.css";

// Quick Navigation Links
const quickLinks = [
  { title: "Home", link: "/#home" },
  { title: "About Us", link: "/#about" },
  { title: "Our Services", link: "/#services" },
  { title: "Our Portfolio", link: "/#gallery" },
  { title: "Our Process", link: "/#process" },
];

// Event Categories
const services = [
  "Government Events & Summits",
  "Corporate Conferences",
  "Auto & Product Launches",
  "Dealer Meets",
  "Exhibitions & Brand Activations",
  "Sports & Live Events",
];

function Footer() {

  // Global Event Modal
  const { openModal } = useEventModal();

  const year = new Date().getFullYear();

  const whatsappNumber = (contact.whatsapp || "").replace(/\D/g, "");

  const whatsappLink = whatsappNumber
    ? `https://wa.me/${whatsappNumber}`
    : "";

  return (
    <footer className="ib-footer">

      <div className="ib-footer-container">

        <div className="ib-footer-grid">

          {/* COMPANY INFORMATION */}

          <div className="ib-footer-brand">

            <Link to="/#home" className="ib-footer-logo">
              Inspire<span>Bliss</span>
              <small>EVENTS</small>
            </Link>

            <p>
              Creating extraordinary experiences through
              creativity, passion and precision.
              Your vision, our inspiration.
            </p>

            <div className="ib-footer-socials">

              {contact.instagram && (
                <a
                  href={contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <FiInstagram />
                </a>
              )}

              {contact.facebook && (
                <a
                  href={contact.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <FiFacebook />
                </a>
              )}


      

            </div>

          </div>

          {/* QUICK LINKS */}

          <div className="ib-footer-column">

            <h3>Quick Links</h3>

            <ul>

              {quickLinks.map((item) => (
                <li key={item.title}>
                  <Link to={item.link}>
                    <FiChevronRight />
                    {item.title}
                  </Link>
                </li>
              ))}

              {/* CONTACT POPUP BUTTON */}

              <li>
                <button
                  type="button"
                  className="ib-footer-modal-link"
                  onClick={openModal}
                  aria-haspopup="dialog"
                >
                  <FiChevronRight />
                  Contact Us
                </button>
              </li>

            </ul>

          </div>

          {/* SERVICES */}

          <div className="ib-footer-column">

            <h3>Our Services</h3>

            <ul>
              {services.map((service) => (
                <li key={service}>
                  <Link to="/#services">
                    <FiChevronRight />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>

          </div>

          {/* CONTACT DETAILS */}

          <div className="ib-footer-column">

            <h3>Get in Touch</h3>

            <div className="ib-footer-contact">

              <div className="ib-footer-contact-item">
                <FiPhone />

                {contact.phone ? (
                  <a href={`tel:${contact.phone}`}>
                    {contact.phone}
                  </a>
                ) : (
                  <span>Contact number coming soon</span>
                )}
              </div>

              <div className="ib-footer-contact-item">
                <FiMail />

                {contact.email ? (
                  <a href={`mailto:${contact.email}`}>
                    {contact.email}
                  </a>
                ) : (
                  <span>Official email coming soon</span>
                )}
              </div>

              <div className="ib-footer-contact-item">
                <FiMapPin />

                {contact.googleMaps ? (
                  <a
                    href={contact.googleMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {contact.address || "View office location"}
                  </a>
                ) : (
                  <span>
                    {contact.address || "Office address coming soon"}
                  </span>
                )}
              </div>

            </div>

          </div>

        </div>

        {/* BOTTOM FOOTER */}

        <div className="ib-footer-bottom">

          <p>
            © {year} InspireBliss Events.
            All rights reserved.
          </p>

          <button
            type="button"
            className="ib-footer-back-top"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            Back to Top
            <FiArrowUp />
          </button>

        </div>

      </div>

    </footer>
  );
}

export default Footer;