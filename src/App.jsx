import { useEffect } from "react";

import {
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import AOS from "aos";
import "aos/dist/aos.css";

// Components
import Process from "./components/Process";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";
import EventModal from "./components/EventModal";

// Pages
import CaseStudy from "./pages/CaseStudy";

// Styles
import "./index.css";
import "./App.css";

// ==============================
// HOMEPAGE COMPONENT
// ==============================

function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Process />
    </>
  );
}

// ==============================
// HANDLE PAGE SCROLLING
// ==============================

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const frame = requestAnimationFrame(() => {
        const element = document.getElementById(
          hash.substring(1)
        );

        if (element) {
          element.scrollIntoView({
            behavior: "smooth",
          });
        }
      });

      return () => cancelAnimationFrame(frame);
    }

    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

// ==============================
// MAIN APP COMPONENT
// ==============================

function App() {
  const location = useLocation();

  // Initialize AOS animations
  useEffect(() => {
    AOS.init({
      duration: 800,
      offset: 80,
      once: true,
      easing: "ease-out-cubic",
      disable: () =>
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches,
    });
  }, []);

  // Refresh animations on route change
  useEffect(() => {
    AOS.refreshHard();
  }, [location.pathname]);

  return (
    <>
      <ScrollToTop />

      {/* Global Navbar */}
      <Navbar />

      <main>
        <Routes>

          {/* Homepage */}
          <Route
            path="/"
            element={<HomePage />}
          />

          {/* Dynamic Case Study Page */}
          <Route
            path="/case-study/:slug"
            element={<CaseStudy />}
          />

          {/* Page Not Found */}
          <Route
            path="*"
            element={
              <div
                style={{
                  padding: "150px 20px",
                  textAlign: "center",
                  color: "#f8f5ec",
                }}
              >
                <h1>404 - Page Not Found</h1>

                <a
                  href="/"
                  style={{ color: "#d4af37" }}
                >
                  Back to Homepage
                </a>
              </div>
            }
          />

        </Routes>
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Global Event Enquiry Popup */}
      <EventModal />
    </>
  );
}

export default App;