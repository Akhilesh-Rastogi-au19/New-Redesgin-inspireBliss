import {
  FiGlobe,
  FiBriefcase,
  FiTrendingUp,
  FiActivity,
  FiGrid,
  FiAward,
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
                <span
                  className="ib-service-number"
                  aria-hidden="true"
                >
                  {service.id}
                </span>

                <div
                  className="ib-service-icon"
                  aria-hidden="true"
                >
                  <Icon />
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Services;