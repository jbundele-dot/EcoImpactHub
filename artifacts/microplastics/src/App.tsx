import { useEffect, useRef } from "react";
import Hero from "./components/Hero";
import WhatAre from "./components/WhatAre";
import HowTheyEnter from "./components/HowTheyEnter";
import HealthImpacts from "./components/HealthImpacts";
import Anthropocene from "./components/Anthropocene";
import SocialResponsibility from "./components/SocialResponsibility";
import Sources from "./components/Sources";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  const sectionsRef = useRef<NodeListOf<Element> | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    sectionsRef.current = document.querySelectorAll(".section-reveal");
    sectionsRef.current.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <WhatAre />
      <HowTheyEnter />
      <HealthImpacts />
      <Anthropocene />
      <SocialResponsibility />
      <Sources />
      <Footer />
    </div>
  );
}

export default App;
