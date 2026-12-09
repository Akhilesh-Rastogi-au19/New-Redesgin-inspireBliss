
import { useEffect } from "react";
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

import "./index.css";
import "./App.css";

function App() {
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

  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Process />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
