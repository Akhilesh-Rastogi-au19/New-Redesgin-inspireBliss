
import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiClock,
  FiInstagram,
  FiFacebook,
  FiArrowUpRight,
} from "react-icons/fi";

import { FaWhatsapp } from "react-icons/fa";

import contact from "../data/contact";
import "./Contact.css";

function Contact() {

  const whatsappNumber =
    contact.whatsapp.replace(/\D/g, "");

  const whatsappMessage = encodeURIComponent(
    "Hello InspireBliss Events! I would like to discuss an upcoming event."
  );

  const whatsappLink = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`
    : "";

  const contactItems = [
    {
      id: 1,
      icon: FiPhone,
      title: "Call Us",
      value: contact.phone || "Contact number coming soon",
      link: contact.phone
        ? `tel:${contact.phone}`
        : "",
    },
    {
      id: 2,
      icon: FiMail,
      title: "Email Us",
      value: contact.email || "Official email coming soon",
      link: contact.email
        ? `mailto:${contact.email}`
        : "",
    },
    {
      id: 3,
      icon: FiMapPin,
      title: "Visit Our Office",
      value: contact.address || "Office address coming soon",
      link: contact.googleMaps,
      external: true,
    },
    {
      id: 4,
      icon: FiClock,
      title: "Business Hours",
      value: contact.businessHours || "To be updated",
      link: "",
    },
  ];

  return (
    <section id="contact" className="ib-contact-section">

      <div className="ib-contact-container">

        {/* LEFT SIDE CONTENT */}

        <div
          className="ib-contact-content"
          data-aos="fade-up"
        >

          <span className="ib-contact-tag">
            LET'S CONNECT
          </span>

          <h2>
            Great Events Begin With a
            <span> Conversation.</span>
          </h2>

          <p>
            Have something extraordinary in mind?
            Whether it's a corporate conference,
            product launch, exhibition or a live event,
            we would love to hear from you.
          </p>

          <p>
            Let's bring your vision to life and create
            an unforgettable experience together.
          </p>

          {/* WHATSAPP BUTTON */}

          {whatsappLink ? (
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="ib-contact-whatsapp"
            >
              <FaWhatsapp />
              Connect on WhatsApp
              <FiArrowUpRight />
            </a>
          ) : (
            <button
              type="button"
              className="ib-contact-whatsapp"
              disabled
            >
              <FaWhatsapp />
              Connect on WhatsApp
              <FiArrowUpRight />
            </button>
          )}

          {/* SOCIAL MEDIA */}

          <div className="ib-contact-socials">

            <span>FOLLOW OUR JOURNEY</span>

            <div className="ib-contact-social-links">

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

            </div>

          </div>

        </div>

        {/* RIGHT SIDE CONTACT DETAILS */}

        <div
          className="ib-contact-panel"
          data-aos="fade-up"
          data-aos-delay="100"
        >

          <div className="ib-contact-panel-heading">

            <span>WE ARE HERE FOR YOU</span>

            <h3>Get in Touch</h3>

            <p>
              Reach out to us and let's start planning
              something memorable.
            </p>

          </div>

          <div className="ib-contact-items">

            {contactItems.map((item) => {

              const Icon = item.icon;

              return (
                <div
                  key={item.id}
                  className="ib-contact-item"
                >

                  <div className="ib-contact-icon">
                    <Icon />
                  </div>

                  <div className="ib-contact-item-content">

                    <h4>{item.title}</h4>

                    {item.link ? (
                      <a
                        href={item.link}
                        target={
                          item.external
                            ? "_blank"
                            : undefined
                        }
                        rel={
                          item.external
                            ? "noopener noreferrer"
                            : undefined
                        }
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p>{item.value}</p>
                    )}

                  </div>

                  {item.link && (
                    <FiArrowUpRight
                      className="ib-contact-item-arrow"
                      aria-hidden="true"
                    />
                  )}

                </div>
              );
            })}

          </div>

          <div className="ib-contact-panel-footer">

            <span className="ib-contact-status-dot" />

            Ready to discuss your next event.

          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;
