
import {
  FiMessageCircle,
  FiPenTool,
  FiSettings,
  FiCheckCircle,
  FiArrowUpRight,
} from "react-icons/fi";

import "./Process.css";

const steps = [
  {
    id: "01",
    icon: FiMessageCircle,
    title: "Discover",
    description:
      "We understand your vision, objectives, audience and event requirements to build the right foundation.",
  },
  {
    id: "02",
    icon: FiPenTool,
    title: "Design & Plan",
    description:
      "We transform your ideas into creative concepts, detailed strategies and a comprehensive event plan.",
  },
  {
    id: "03",
    icon: FiSettings,
    title: "Execute",
    description:
      "Our team coordinates logistics, production and on-ground operations to bring your vision to life.",
  },
  {
    id: "04",
    icon: FiCheckCircle,
    title: "Deliver",
    description:
      "We focus on delivering a seamless and memorable event experience, from start to finish.",
  },
];

function Process() {
  return (
    <section id="process" className="ib-process-section">

      <div className="ib-process-container">

        {/* Section Heading */}

        <div
          className="ib-process-heading"
          data-aos="fade-up"
        >
          <span className="ib-process-tag">
            HOW WE WORK
          </span>

          <h2>
            From Vision to <span>Reality.</span>
          </h2>

          <p>
            A thoughtful process. A seamless experience.
            Every detail matters.
          </p>
        </div>

        {/* Process Timeline */}

        <div className="ib-process-timeline">

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <article
                key={step.id}
                className="ib-process-step"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >

                <div className="ib-process-circle">
                  <Icon />
                </div>

                <span className="ib-process-number">
                  STEP {step.id}
                </span>

                <h3>{step.title}</h3>

                <p>{step.description}</p>

              </article>
            );
          })}

        </div>

        {/* Bottom Button */}

        <div
          className="ib-process-action"
          data-aos="fade-up"
        >
          <a
            href="#contact"
            className="ib-process-button"
          >
            Let's Plan Your Event
            <FiArrowUpRight />
          </a>
        </div>

      </div>

    </section>
  );
}

export default Process;
