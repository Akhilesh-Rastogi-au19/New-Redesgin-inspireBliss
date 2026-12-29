import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import { Swiper, SwiperSlide } from "swiper/react";

import {
  Autoplay,
  Pagination,
  Navigation,
  A11y,
} from "swiper/modules";

import {
  FiArrowUpRight,
  FiImage,
  FiX,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import events from "../data/events";
import caseStudies from "../data/caseStudies";

import "./Gallery.css";

// Automatically generate categories
const categories = [
  "All Events",
  ...new Set(events.map((event) => event.category)),
];

function Gallery() {
  const [activeCategory, setActiveCategory] =
    useState("All Events");

  const [selectedEvent, setSelectedEvent] =
    useState(null);

  const [currentImage, setCurrentImage] =
    useState(0);

  // Filter events by category
  const filteredEvents =
    activeCategory === "All Events"
      ? events
      : events.filter(
          (event) => event.category === activeCategory
        );

  // Open fullscreen gallery
  const openGallery = (event, index = 0) => {
    if (!event.images.length) return;

    setSelectedEvent(event);
    setCurrentImage(index);
  };

  // Close fullscreen gallery
  const closeGallery = () => {
    setSelectedEvent(null);
    setCurrentImage(0);
  };

  // Next photo
  const nextImage = () => {
    if (!selectedEvent) return;

    setCurrentImage(
      (prev) =>
        (prev + 1) % selectedEvent.images.length
    );
  };

  // Previous photo
  const previousImage = () => {
    if (!selectedEvent) return;

    setCurrentImage(
      (prev) =>
        (prev - 1 + selectedEvent.images.length) %
        selectedEvent.images.length
    );
  };

  // Keyboard navigation and body scroll lock
  useEffect(() => {
    if (!selectedEvent) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedEvent(null);
        setCurrentImage(0);
      }

      if (e.key === "ArrowRight") {
        setCurrentImage(
          (prev) =>
            (prev + 1) % selectedEvent.images.length
        );
      }

      if (e.key === "ArrowLeft") {
        setCurrentImage(
          (prev) =>
            (prev - 1 + selectedEvent.images.length) %
            selectedEvent.images.length
        );
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [selectedEvent]);

  return (
    <section
      id="gallery"
      className="ib-gallery-section"
    >
      <div className="ib-gallery-container">

        {/* Section Heading */}

        <div
          className="ib-gallery-heading"
          data-aos="fade-up"
        >
          <span className="ib-gallery-tag">
            OUR PORTFOLIO
          </span>

          <h2>
            Moments We Create.
            <span> Memories That Last.</span>
          </h2>

          <p>
            Explore our portfolio of extraordinary
            events, unforgettable experiences and
            successful collaborations.
          </p>
        </div>

        {/* Category Filters */}

        <div
          className="ib-gallery-filters"
          data-aos="fade-up"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={
                activeCategory === category
              }
              className={`ib-filter-button ${
                activeCategory === category
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                setActiveCategory(category)
              }
            >
              {category}
            </button>
          ))}
        </div>

        {/* Event Counter */}

        <div className="ib-gallery-results">
          <span>
            Showing {filteredEvents.length} of{" "}
            {events.length} events
          </span>
        </div>

        {/* Empty State */}

        {filteredEvents.length === 0 && (
          <div className="ib-gallery-empty">
            <FiImage />

            <h3>Photos Coming Soon</h3>

            <p>
              More memorable events are on the way.
            </p>
          </div>
        )}

        {/* Event Cards */}

        <div className="ib-gallery-grid">
          {filteredEvents.map((event) => {

            // Match case study with event ID
            const study = caseStudies[event.id];

            return (
              <article
                key={event.id}
                className="ib-event-card"
              >

                {/* Event Image Slider */}

                <div className="ib-event-visual">
                  <Swiper
                    modules={[
                      Autoplay,
                      Pagination,
                      Navigation,
                      A11y,
                    ]}
                    slidesPerView={1}
                    initialSlide={0}
                    loop={event.images.length > 1}
                    speed={700}
                    navigation={
                      event.images.length > 1
                    }
                    pagination={
                      event.images.length > 1
                        ? {
                            clickable: true,
                            dynamicBullets: true,
                          }
                        : false
                    }
                    autoplay={
                      event.images.length > 1
                        ? {
                            delay:
                              4000 + event.id * 150,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                          }
                        : false
                    }
                    className="ib-event-swiper"
                  >
                    {event.images.map(
                      (image, index) => (
                        <SwiperSlide
                          key={`${event.id}-${index}`}
                        >
                          <button
                            type="button"
                            className="ib-event-image-button"
                            onClick={() =>
                              openGallery(event, index)
                            }
                            aria-label={`View ${event.title} photo ${index + 1}`}
                          >
                            <img
                              src={image}
                              alt={`${event.title} - Photo ${index + 1}`}
                              loading="lazy"
                              decoding="async"
                            />
                          </button>
                        </SwiperSlide>
                      )
                    )}
                  </Swiper>

                  {/* Category Badge */}

                  <span
                    className="ib-event-category"
                    title={event.category}
                  >
                    {event.category}
                  </span>

                  {/* Photo Count */}

                  <span className="ib-event-photo-count">
                    <FiImage />
                    {event.images.length} Photos
                  </span>
                </div>

                {/* Event Content */}

                <div className="ib-event-content">
                  <span className="ib-event-label">
                    INSPIREBLISS EXPERIENCE
                  </span>

                  <h3>
                    {study?.title || event.title}
                  </h3>

                  {/* Case Study Heading */}

                  {study && (
                    <h4 className="ib-event-study-heading">
                      {study.heading}
                    </h4>
                  )}

                  {/* Case Study Description */}

                  <p className="ib-event-description">
                    {study?.description ||
                      "A memorable event experience by InspireBliss Events."}
                  </p>

                  {/* Event Footer Buttons */}

                  <div className="ib-event-footer">

                    {/* View Photos */}

                    <button
                      type="button"
                      className="ib-view-photos"
                      onClick={() => openGallery(event)}
                    >
                      <FiImage />
                      View Photos
                    </button>

                    {/* Read Case Study */}

                    {study ? (
                      <Link
                        to={`/case-study/${study.slug}`}
                        className="ib-read-case-study"
                      >
                        Read Case Study
                        <FiArrowUpRight />
                      </Link>
                    ) : (
                      <a
                        href="#contact"
                        className="ib-event-inquiry"
                      >
                        Plan Similar Event
                        <FiArrowUpRight />
                      </a>
                    )}

                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Photo Gallery */}

      {selectedEvent && (
        <div
          className="ib-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selectedEvent.title}
          onClick={closeGallery}
        >

          {/* Lightbox Header */}

          <div
            className="ib-lightbox-header"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <span>{selectedEvent.category}</span>
              <h3>{selectedEvent.title}</h3>
            </div>

            <button
              type="button"
              className="ib-lightbox-close"
              onClick={closeGallery}
              aria-label="Close gallery"
              autoFocus
            >
              <FiX />
            </button>
          </div>

          {/* Fullscreen Image */}

          <div
            className="ib-lightbox-main"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedEvent.images.length > 1 && (
              <button
                type="button"
                className="ib-lightbox-prev"
                onClick={previousImage}
                aria-label="Previous photo"
              >
                <FiChevronLeft />
              </button>
            )}

            <img
              className="ib-lightbox-image"
              src={selectedEvent.images[currentImage]}
              alt={`${selectedEvent.title} - Photo ${currentImage + 1}`}
            />

            {selectedEvent.images.length > 1 && (
              <button
                type="button"
                className="ib-lightbox-next"
                onClick={nextImage}
                aria-label="Next photo"
              >
                <FiChevronRight />
              </button>
            )}
          </div>

          {/* Image Counter */}

          <div
            className="ib-lightbox-counter"
            onClick={(e) => e.stopPropagation()}
          >
            {currentImage + 1} /{" "}
            {selectedEvent.images.length}
          </div>

          {/* Image Thumbnails */}

          <div
            className="ib-lightbox-thumbnails"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedEvent.images.map(
              (image, index) => (
                <button
                  type="button"
                  key={index}
                  className={`ib-lightbox-thumbnail ${
                    currentImage === index
                      ? "active"
                      : ""
                  }`}
                  aria-label={`View photo ${index + 1}`}
                  aria-pressed={currentImage === index}
                  onClick={() =>
                    setCurrentImage(index)
                  }
                >
                  <img
                    src={image}
                    alt={`Thumbnail ${index + 1}`}
                    loading="lazy"
                  />
                </button>
              )
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default Gallery;