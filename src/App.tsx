import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ParticlesBg from "./components/ParticlesBg";
import CursorFX from "./components/CursorFX";
import FloatingCVButton from "./components/FloatingCVButton";
import PortfolioLayout from "./components/PortfolioLayout"; 

function getViewFromURL() {
  return new URLSearchParams(window.location.search).get("view") || "";
}

export default function App() {
  const [view, setView] = useState<string>(getViewFromURL());

  useEffect(() => {
    const onPop = () => setView(getViewFromURL());        // back/forward
    const onUrlChange = () => setView(getViewFromURL());  // navegación interna (pushState)
    window.addEventListener("popstate", onPop);
    window.addEventListener("urlchange", onUrlChange as EventListener);
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("urlchange", onUrlChange as EventListener);
    };
  }, []);

  return (
    <div className="min-h-dvh">
      <ParticlesBg />
      <CursorFX />
      <FloatingCVButton />
      <Navbar /> {/* si quieres, pásale currentView={view} */}
      
      {view === "sobre-mi" ? (
        <PortfolioLayout />
      ) : (
        <>
          <Hero />
          <Projects />
          <Skills />
          <Contact />
        </>
      )}

      <Footer />
    </div>
  );
}