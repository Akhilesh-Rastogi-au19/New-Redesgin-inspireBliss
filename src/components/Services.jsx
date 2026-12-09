
import {
  FiGlobe,
  FiBriefcase,
  FiTrendingUp,
  FiActivity,
  FiGrid,
  FiAward,
  FiArrowUpRight,
} from "react-icons/fi";

import "./Services.css";

const services = [
  {
    id: "01",
    icon: FiGlobe,
    title: "Government Events & Summits",
    description:
      "Strategically planned government initiatives, investment summits, leadership forums and official gatherings.",
  },
  {
    id: "02",
    icon: FiBriefcase,
    title: "Corporate Conferences",
    description:
      "Professional conferences, business meetings, corporate conclaves and networking experiences.",
  },
  {
    id: "03",
    icon: FiTrendingUp,
    title: "Product & Brand Launches",
    description:
      "Impactful product launches and immersive brand experiences that create lasting impressions.",
  },
  {
    id: "04",
    icon: FiActivity,
    title: "Sports & Live Events",
    description:
      "High-energy sporting events, professional leagues, marathons and live entertainment experiences.",
  },
  {
    id: "05",
    icon: FiGrid,
    title: "Exhibitions & Brand Activations",
    description:
      "Creative exhibition stalls, interactive brand activations and engaging promotional experiences.",
  },
  {
    id: "06",
    icon: FiAward,
    title: "Special & Corporate Celebrations",
    description:
      "Memorable dealer meets, corporate anniversaries, award ceremonies and special celebrations.",
  },
];

function Services() {
  return (
    <section id="services" className="ib-services-section">

      <div className="ib-services-container">

        {/* Section Heading */}

        <div
          className="ib-services-heading"
          data-aos="fade-up"
        >
          <span className="ib-services-tag">
            WHAT WE DO
          </span>

          <h2>
            Exceptional Events.
            <span> Expertly Delivered.</span>
          </h2>

          <p>
            End-to-end event solutions tailored to your
            vision, designed with creativity and delivered
            with precision.
          </p>
        </div>

        {/* Services Cards */}

        <div className="ib-services-grid">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <article
                key={service.id}
                className="ib-service-card"
                data-aos="fade-up"
                data-aos-delay={index * 80}
              >

                {/* Card Number */}

                <span className="ib-service-number">
                  {service.id}
                </span>

                {/* Service Icon */}

                <div className="ib-service-icon">
                  <Icon />
                </div>

                {/* Service Content */}

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                {/* Service Link */}

                <a
                  href="#contact"
                  className="ib-service-link"
                >
                  Discuss Your Event
                  <FiArrowUpRight />
                </a>

              </article>
            );
          })}

        </div>

        {/* Bottom CTA */}

        <div
          className="ib-services-cta"
          data-aos="fade-up"
        >

          <div className="ib-services-cta-content">

            <span>LET'S CREATE SOMETHING EXTRAORDINARY</span>

            <h3>Have an event in mind?</h3>

            <p>
              Let's turn your vision into an unforgettable
              experience.
            </p>

          </div>

          <a
            href="#contact"
            className="ib-services-cta-button"
          >
            Plan Your Event
            <FiArrowUpRight />
          </a>

        </div>

      </div>

    </section>
  );
}

export default Services;
