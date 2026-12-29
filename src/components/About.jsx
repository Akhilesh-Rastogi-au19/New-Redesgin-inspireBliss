import {
  FiZap,
  FiCheckCircle,
  FiUsers,
  FiTarget,
  FiArrowUpRight,
} from "react-icons/fi";

import aboutImage from "../assets/banners/about.PNG";
import "./About.css";

const features = [
  {
    id: 1,
    icon: FiZap,
    title: "Creative Excellence",
    description:
      "Fresh ideas and innovative concepts designed to make every event stand out.",
  },
  {
    id: 2,
    icon: FiCheckCircle,
    title: "Seamless Execution",
    description:
      "From initial planning to final delivery, we focus on every little detail.",
  },
  {
    id: 3,
    icon: FiUsers,
    title: "Dedicated Team",
    description:
      "Passionate professionals working together to bring your vision to life.",
  },
  {
    id: 4,
    icon: FiTarget,
    title: "Client-Centric Approach",
    description:
      "Customized event experiences built around your goals and expectations.",
  },
];

function About() {
  return (
    <section id="about" className="ib-about-section">
      <div className="ib-about-container">

        <div className="ib-about-heading" data-aos="fade-up">
          <span className="ib-about-tag">
            DISCOVER INSPIREBLISS
          </span>

          <h2>
            Beyond Events.
            <span> Beyond Expectations.</span>
          </h2>

          <p>
            Turning ideas into experiences that leave
            a lasting impression.
          </p>
        </div>

        <div className="ib-about-main">

          <div
            className="ib-about-image-wrapper"
            data-aos="fade-up"
          >
            <img
              src={aboutImage}
              alt="InspireBliss Events"
              loading="lazy"
            />

            <div className="ib-about-image-overlay"></div>

            <div className="ib-about-image-caption">
              <span>INSPIREBLISS EVENTS</span>
              <h3>Imagine. Create. Inspire.</h3>
            </div>
          </div>

          <div
            className="ib-about-content"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <span className="ib-about-small-title">
              WHO WE ARE
            </span>

            <h3>
              We Create Experiences
              <span> That Matter.</span>
            </h3>

            <p>
              InspireBliss Events is an event management
              company dedicated to creating impactful and
              memorable experiences.
            </p>

            <p>
              From government summits and corporate
              conferences to product launches, exhibitions
              and live sporting events, we bring creativity,
              strategic planning and seamless execution
              together.
            </p>

            <p>
              Our approach is simple — understand your
              vision, transform ideas into reality and
              deliver experiences that leave a lasting
              impression.
            </p>

            <a href="#gallery" className="ib-about-button">
              Discover Our Work
              <FiArrowUpRight />
            </a>
          </div>

        </div>

        <div className="ib-why-heading" data-aos="fade-up">
          <span className="ib-about-tag">
            THE INSPIREBLISS DIFFERENCE
          </span>

          <h3>
            Why Choose <span>Us?</span>
          </h3>
        </div>

        <div className="ib-about-features">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.id}
                className="ib-feature-card"
                data-aos="fade-up"
                data-aos-delay={index * 80}
              >
                <span className="ib-feature-number">
                  0{feature.id}
                </span>

                <div className="ib-feature-icon">
                  <Icon />
                </div>

                <h4>{feature.title}</h4>
                <p>{feature.description}</p>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default About;