
import { useState, useEffect } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  Pagination,
  EffectFade,
  A11y,
} from "swiper/modules";

import { FiArrowRight } from "react-icons/fi";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

import banner1 from "../assets/banners/banner1.jpg";
import banner2 from "../assets/banners/banner2.png";
import banner3 from "../assets/banners/banner3.png";



import "./Hero.css";

const banners = [
  {
    image: banner1,
    title: "Corporate Events",
  },
  {
    image: banner2,
    title: "Brand Experiences",
  },
  {
    image: banner3,
    title: "Sports & Live Events",
  },
];

const particles = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 11) % 100}%`,
  top: `${(i * 23 + 7) % 100}%`,
  size: `${2 + (i % 4)}px`,
  duration: `${7 + (i % 9)}s`,
  delay: `${-(i % 10)}s`,
  color: i % 4 === 0 ? "#00e5d4" : "#ff7629",
}));

function Hero() {
  const [progress, setProgress] = useState(0);

  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  );

  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const handleChange = (event) => {
      setReducedMotion(event.matches);
    };

    media.addEventListener("change", handleChange);

    return () => {
      media.removeEventListener("change", handleChange);
    };
  }, []);

  return (
    <section id="home" className="ib-split-hero">

      {/* Animated Background */}

      <div className="ib-hero-particles" aria-hidden="true">

        {particles.map((particle) => (
          <span
            key={particle.id}
            className="ib-particle"
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
              backgroundColor: particle.color,
              color: particle.color,
              animationDuration: particle.duration,
              animationDelay: particle.delay,
            }}
          />
        ))}

      </div>

      <div className="ib-split-container">

        {/* LEFT SIDE CONTENT */}

        <div className="ib-split-content">

          <div className="ib-split-label">
            <span className="ib-live-dot"></span>
            PREMIUM EVENT MANAGEMENT COMPANY
          </div>

          <h1>
            Creating <em>Extraordinary</em>
            <br />
            <span>Unforgettable Events.</span>
          </h1>

          <p className="ib-split-description">
            InspireBliss Events transforms your vision
            into extraordinary experiences. From corporate
            conferences and government summits to brand
            launches, exhibitions and live sporting events,
            we bring creativity, passion and precision
            to every occasion.
          </p>

          <div className="ib-split-buttons">

            <a
              href="#contact"
              className="ib-split-primary"
            >
              Plan Your Event
              <FiArrowRight />
            </a>

            <a
              href="#services"
              className="ib-split-secondary"
            >
              Explore Services
            </a>

          </div>

        </div>

        {/* RIGHT SIDE IMAGE SLIDER */}

        <div className="ib-split-visual">

          <Swiper
            key={reducedMotion ? "static" : "animated"}
            modules={[
              Autoplay,
              Pagination,
              EffectFade,
              A11y,
            ]}
            slidesPerView={1}
            loop={true}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            speed={reducedMotion ? 0 : 1000}
            pagination={{
              clickable: true,
            }}
            autoplay={
              reducedMotion
                ? false
                : {
                    delay: 4500,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }
            }
            onAutoplayTimeLeft={(swiper, time, remaining) => {
              setProgress(1 - remaining);
            }}
            className="ib-visual-swiper"
          >

            {banners.map((banner, index) => (
              <SwiperSlide key={index}>

                <div className="ib-visual-slide">

                  <img
                    src={banner.image}
                    alt={banner.title}
                    loading={index === 0 ? "eager" : "lazy"}
                  />

                  <div className="ib-visual-overlay"></div>

                  <div className="ib-visual-caption">
                    <span></span>
                    {banner.title}
                  </div>

                </div>

              </SwiperSlide>
            ))}

          </Swiper>

          {/* Slider Progress Bar */}

          <div
            className="ib-slider-progress"
            aria-hidden="true"
          >
            <div
              style={{
                transform: `scaleX(${reducedMotion ? 0 : progress})`,
              }}
            />
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;
