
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

const quickLinks = [
  { title: "Home", link: "#home" },
  { title: "About Us", link: "#about" },
  { title: "Our Services", link: "#services" },
  { title: "Our Portfolio", link: "#gallery" },
  { title: "Our Process", link: "#process" },
  { title: "Contact Us", link: "#contact" },
];

const services = [
  "Government Events & Summits",
  "Corporate Conferences",
  "Product & Brand Launches",
  "Sports & Live Events",
  "Exhibitions & Brand Activations",
  "Corporate Celebrations",
];

function Footer() {
  const year = new Date().getFullYear();

  const whatsappNumber = contact.whatsapp.replace(/\D/g, "");

  const whatsappLink = whatsappNumber
    ? `https://wa.me/${whatsappNumber}`
    : "";

  return (
    <footer className="ib-footer">

      <div className="ib-footer-container">

        <div className="ib-footer-grid">

          {/* COMPANY INFORMATION */}

          <div className="ib-footer-brand">

            <a href="#home" className="ib-footer-logo">
              Inspire<span>Bliss</span>
              <small>EVENTS</small>
            </a>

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

              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  aria-label="Email"
                >
                  <FiMail />
                </a>
              )}

              {whatsappLink && (
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                >
                  <FaWhatsapp />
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
                  <a href={item.link}>
                    <FiChevronRight />
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>

          </div>

          {/* SERVICES */}

          <div className="ib-footer-column">

            <h3>Our Services</h3>

            <ul>
              {services.map((service) => (
                <li key={service}>
                  <a href="#services">
                    <FiChevronRight />
                    {service}
                  </a>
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

          <a
            href="#home"
            className="ib-footer-back-top"
          >
            Back to Top
            <FiArrowUp />
          </a>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
