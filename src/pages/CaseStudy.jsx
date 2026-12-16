import { useState } from "react";

import { useParams, Link } from "react-router-dom";

import {
  FiArrowLeft,
  FiArrowUpRight,
  FiImage,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

import { Swiper, SwiperSlide } from "swiper/react";

import {
  Autoplay,
  Navigation,
  Pagination,
  A11y,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import events from "../data/events";
import caseStudies from "../data/caseStudies";

import "./CaseStudy.css";

function CaseStudy() {
  const { slug } = useParams();

  // Find matching case study
  const studyEntry = Object.entries(caseStudies).find(
    ([, study]) => study.slug === slug
  );

  const eventId = studyEntry
    ? Number(studyEntry[0])
    : null;

  const study = studyEntry
    ? studyEntry[1]
    : null;

  // Find matching event photos
  const event = events.find(
    (item) => item.id === eventId
  );

  if (!study || !event) {
    return (
      <section className="cs-not-found">
        <h1>Case Study Not Found</h1>

        <p>
          This case study is currently unavailable.
        </p>

        <Link to="/#gallery" className="cs-back-link">
          <FiArrowLeft />
          Back to Portfolio
        </Link>
      </section>
    );
  }

  return (
    <CaseStudyContent
      key={slug}
      study={study}
      event={event}
    />
  );
}

function CaseStudyContent({ study, event }) {
  const [activeImage, setActiveImage] = useState(0);

  // Other available case studies
  const relatedEvents = events
    .filter(
      (item) =>
        item.id !== event.id &&
        caseStudies[item.id]
    )
    .sort(
      (a, b) =>
        Number(b.category === event.category) -
        Number(a.category === event.category)
    )
    .slice(0, 3);

  const nextImage = () => {
    setActiveImage(
      (prev) => (prev + 1) % event.images.length
    );
  };

  const previousImage = () => {
    setActiveImage(
      (prev) =>
        (prev - 1 + event.images.length) %
        event.images.length
    );
  };

  return (
    <section className="cs-page">

      <div className="cs-container">

        {/* Back to Portfolio */}

        <Link
          to="/#gallery"
          className="cs-back-link"
        >
          <FiArrowLeft />
          Back to Portfolio
        </Link>

        {/* Event Heading */}

        <div
          className="cs-heading"
          data-aos="fade-up"
        >
          <span className="cs-section-tag">
            INSPIREBLISS CASE STUDY
          </span>

          <span className="cs-category">
            {event.category}
          </span>

          <h1>{study.title}</h1>

          <h2>{study.heading}</h2>
        </div>

        {/* Main Event Banner */}

        <div className="cs-hero-slider">
          <Swiper
            modules={[
              Autoplay,
              Navigation,
              Pagination,
              A11y,
            ]}
            slidesPerView={1}
            loop={event.images.length > 1}
            speed={800}
            navigation={event.images.length > 1}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            autoplay={
              event.images.length > 1
                ? {
                    delay: 4500,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }
                : false
            }
            className="cs-swiper"
          >
            {event.images.map((image, index) => (
              <SwiperSlide key={index}>
                <img
                  src={image}
                  alt={`${study.title} - Photo ${index + 1}`}
                  loading={index === 0 ? "eager" : "lazy"}
                />
              </SwiperSlide>
            ))}
          </Swiper>

          <span className="cs-photo-count">
            <FiImage />
            {event.images.length} Event Photos
          </span>
        </div>

        {/* Event Overview */}

        <div
          className="cs-overview"
          data-aos="fade-up"
        >
          <div className="cs-overview-title">
            <span className="cs-section-tag">
              THE EXPERIENCE
            </span>

            <h2>
              Event <span>Overview.</span>
            </h2>
          </div>

          <div className="cs-overview-content">
            <h3>{study.heading}</h3>

            <p>{study.description}</p>
          </div>
        </div>

        {/* Event Information */}

        <div
          className="cs-information"
          data-aos="fade-up"
        >
          <div className="cs-info-item">
            <span>EVENT</span>
            <h3>{study.title}</h3>
          </div>

          <div className="cs-info-item">
            <span>CATEGORY</span>
            <h3>{event.category}</h3>
          </div>

          <div className="cs-info-item">
            <span>EVENT MANAGEMENT</span>
            <h3>InspireBliss Events</h3>
          </div>

          <div className="cs-info-item">
            <span>PHOTO COLLECTION</span>
            <h3>{event.images.length} Photographs</h3>
          </div>
        </div>

        {/* Event Photo Gallery */}

        <div
          className="cs-gallery-section"
          data-aos="fade-up"
        >
          <div className="cs-gallery-heading">
            <span className="cs-section-tag">
              MOMENTS WE CAPTURED
            </span>

            <h2>
              Event <span>Gallery.</span>
            </h2>

            <p>
              A closer look at the experiences,
              details and memorable moments.
            </p>
          </div>

          <div className="cs-main-photo">
            <img
              src={event.images[activeImage]}
              alt={`${study.title} - Photo ${activeImage + 1}`}
              loading="lazy"
            />

            {event.images.length > 1 && (
              <>
                <button
                  type="button"
                  className="cs-prev-button"
                  onClick={previousImage}
                  aria-label="Previous photo"
                >
                  <FiChevronLeft />
                </button>

                <button
                  type="button"
                  className="cs-next-button"
                  onClick={nextImage}
                  aria-label="Next photo"
                >
                  <FiChevronRight />
                </button>
              </>
            )}

            <span className="cs-image-counter">
              {activeImage + 1} / {event.images.length}
            </span>
          </div>

          {/* Photo Thumbnails */}

          <div className="cs-thumbnails">
            {event.images.map((image, index) => (
              <button
                key={index}
                type="button"
                className={`cs-thumbnail ${
                  activeImage === index ? "active" : ""
                }`}
                onClick={() => setActiveImage(index)}
                aria-label={`View photo ${index + 1}`}
                aria-pressed={activeImage === index}
              >
                <img
                  src={image}
                  alt={`${study.title} thumbnail ${index + 1}`}
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Related Case Studies */}

        {relatedEvents.length > 0 && (
          <div
            className="cs-related-section"
            data-aos="fade-up"
          >
            <div className="cs-gallery-heading">
              <span className="cs-section-tag">
                EXPLORE OUR WORK
              </span>

              <h2>
                More <span>Case Studies.</span>
              </h2>
            </div>

            <div className="cs-related-grid">
              {relatedEvents.map((item) => (
                <Link
                  key={item.id}
                  to={`/case-study/${caseStudies[item.id].slug}`}
                  className="cs-related-card"
                >
                  <div className="cs-related-image">
                    <img
                      src={item.images[0]}
                      alt={item.title}
                      loading="lazy"
                    />
                  </div>

                  <div className="cs-related-content">
                    <span>{item.category}</span>

                    <h3>
                      {caseStudies[item.id].title}
                    </h3>

                    <div className="cs-related-link">
                      Read Case Study
                      <FiArrowUpRight />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Contact CTA */}

        <div
          className="cs-contact-cta"
          data-aos="fade-up"
        >
          <span className="cs-section-tag">
            LET'S CREATE SOMETHING EXTRAORDINARY
          </span>

          <h2>
            Planning a <span>Similar Event?</span>
          </h2>

          <p>
            Let InspireBliss Events bring your
            vision to life with creativity,
            precision and unforgettable experiences.
          </p>

          <Link
            to="/#contact"
            className="cs-contact-button"
          >
            Let's Plan Your Event
            <FiArrowUpRight />
          </Link>
        </div>

      </div>
    </section>
  );
}

export default CaseStudy;