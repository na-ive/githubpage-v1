import React, { useRef, useState, useEffect, useCallback } from "react";
import './styles/global.css';
import NavBar from './components/navbar';
import Hero from './pages/hero';
import About from './pages/about';
import Project from './pages/project';
import Contact from './pages/contact';
import navSections from './data/navsection';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence, useScroll } from 'motion/react';
import LoadingScreen from './components/loadingscreen';
import useSectionScroll from "./data/useSelectionScroll";


function App() {
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingText, setLoadingText] = useState("");
  const containerRef = useRef(null);

  useSectionScroll(containerRef, currentSectionIndex);
  
  const { scrollYProgress } = useScroll({ container: containerRef });
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [prevScrollY, setPrevScrollY] = useState(0);

  const scrollToSection = (id) => {
    const index = navSections.findIndex(sec => sec.id === id);
    if (index !== -1) {
      handleSectionTransition(index);
    }
  };

  const handleSectionTransition = useCallback((nextIndex) => {
    if (isTransitioning) return;
    
    if (nextIndex >= 0 && nextIndex < navSections.length) {
      setIsLoading(true);
      setIsTransitioning(true);
      setLoadingText(navSections[nextIndex].id);

      setTimeout(() => {
        setCurrentSectionIndex(nextIndex);
        if (containerRef.current) {
          containerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
        }
        setIsLoading(false);
        setTimeout(() => setIsTransitioning(false), 500); 
      }, 500);
    }
  }, [isTransitioning]);

  useEffect(() => {
    const unsubscribe = scrollYProgress.onChange((progress) => {
      const currentScrollY = containerRef.current.scrollTop;
      const scrollDirection = currentScrollY > prevScrollY ? 'down' : 'up';
      setPrevScrollY(currentScrollY);

      if (isTransitioning) return;

      if (scrollDirection === 'down' && progress >= 0.99) {
        const nextIndex = currentSectionIndex + 1;
        if (nextIndex < navSections.length) {
          handleSectionTransition(nextIndex);
        }
      } 
      else if (scrollDirection === 'up' && progress <= 0.01) {
        const nextIndex = currentSectionIndex - 1;
        if (nextIndex >= 0) {
          handleSectionTransition(nextIndex);
        }
      }
    });

    return () => {
      unsubscribe();
    };
  }, [scrollYProgress, currentSectionIndex, isTransitioning, prevScrollY, handleSectionTransition]);

  const currentSection = navSections[currentSectionIndex];

  return (
    <div ref={containerRef} className="w-full h-screen bg-background scroll-container">
      <NavBar
        sections={navSections}
        scrollToSection={scrollToSection}
      />
      
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen key="loading" text={loadingText} />}
      </AnimatePresence>

      {currentSection.id !== "hero" ? <div className="h-1 bg-transparant"></div> : <div></div>}

      <motion.section
        key={currentSection.id}
        id={currentSection.id}
        className="min-h-screen flex flex-col justify-center items-center snap-start"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        {currentSection.id === "hero" && <Hero />}
        {currentSection.id === "about" && <About />}
        {currentSection.id === "projects" && <Project />}
        {currentSection.id === "contact" && <Contact />}
      </motion.section>

      {currentSection.id !== "contact" ? <div className="h-1 bg-transparant"></div> : <div></div>}
    </div>
  );
}

export default App;