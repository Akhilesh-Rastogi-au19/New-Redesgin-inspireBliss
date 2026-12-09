
import { useState, useEffect } from "react";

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
import "./Gallery.css";

// Automatically generate categories
const categories = [
  "All Events",
  ...new Set(events.map((event) => event.category)),
];

// Event descriptions
const descriptions = {
  1: "A creative live event experience brought to life by InspireBliss Events.",

  2: "A professional healthcare conference bringing experts and industry professionals together.",

  3: "A premium corporate event experience reflecting sophistication and brand excellence.",

  4: "A corporate gathering focused on collaboration and professional engagement.",

  5: "An energetic sporting experience celebrating professional women's volleyball.",

  6: "An exciting sports event filled with energy, teamwork and memorable moments.",

  7: "A professional volleyball league experience celebrating sporting excellence.",
};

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

  // Next image
  const nextImage = () => {
    if (!selectedEvent) return;

    setCurrentImage(
      (prev) =>
        (prev + 1) % selectedEvent.images.length
    );
  };

  // Previous image
  const previousImage = () => {
    if (!selectedEvent) return;

    setCurrentImage(
      (prev) =>
        (prev - 1 + selectedEvent.images.length) %
        selectedEvent.images.length
    );
  };

  // Keyboard controls and body scroll lock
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

        {/* Event Cards */}

        <div className="ib-gallery-grid">

          {filteredEvents.map((event) => (
            <article
              key={event.id}
              className="ib-event-card"
            >

              {/* Event Image Slider */}

              <div className="ib-event-visual">

                {event.images.length > 0 ? (

                  <Swiper
                    modules={[
                      Autoplay,
                      Pagination,
                      Navigation,
                      A11y,
                    ]}
                    slidesPerView={1}
                    loop={event.images.length > 1}
                    speed={700}
                    navigation={
                      event.images.length > 1
                    }
                    pagination={
                      event.images.length > 1
                        ? { clickable: true }
                        : false
                    }
                    autoplay={
                      event.images.length > 1
                        ? {
                            delay: 4000 + event.id * 300,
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
                            />
                          </button>
                        </SwiperSlide>
                      )
                    )}

                  </Swiper>

                ) : (

                  <div className="ib-event-placeholder">
                    <FiImage />
                    <span>Photos coming soon</span>
                  </div>

                )}

                {/* Category Badge */}

                <span className="ib-event-category">
                  {event.category}
                </span>

                {/* Photo Counter */}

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

                <h3>{event.title}</h3>

                <p>
                  {descriptions[event.id] ||
                    "A memorable event experience by InspireBliss Events."}
                </p>

                <div className="ib-event-footer">

                  <button
                    type="button"
                    className="ib-view-photos"
                    disabled={!event.images.length}
                    onClick={() => openGallery(event)}
                  >
                    <FiImage />
                    View Photos
                  </button>

                  <a
                    href="#contact"
                    className="ib-event-inquiry"
                  >
                    Plan Similar Event
                    <FiArrowUpRight />
                  </a>

                </div>

              </div>

            </article>
          ))}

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
