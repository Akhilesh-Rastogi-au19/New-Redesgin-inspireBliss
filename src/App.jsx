import { useEffect } from "react";

import {
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import AOS from "aos";
import "aos/dist/aos.css";

import Process from "./components/Process";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";

import CaseStudy from "./pages/CaseStudy";

import "./index.css";
import "./App.css";

// Homepage component
function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Process />
      <Contact />
    </>
  );
}

// Handle scrolling on page navigation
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

function App() {
  const location = useLocation();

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

  useEffect(() => {
    AOS.refreshHard();
  }, [location.pathname]);

  return (
    <>
      <ScrollToTop />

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

      <Footer />
    </>
  );
}

export default App;