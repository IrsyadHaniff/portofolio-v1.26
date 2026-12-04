import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Manifesto from './components/Manifesto';
import Journey from './components/Journey';
import Contact from './components/Contact';
import BottomNav from './components/BottomNav';

// Scroll progress bar
function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className="scroll-progress-track">
      <motion.div
        className="scroll-progress-fill"
        style={{ scaleX: progress / 100, transformOrigin: 'left' }}
      />
    </div>
  );
}

// Page loader
function Loader({ onDone }) {
  return (
    <motion.div
      className="loader"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      onAnimationComplete={onDone}
    >
      <motion.div
        className="loader-inner"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="loader-brand">hanif<sup>®</sup></span>
        <motion.div
          className="loader-bar"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
        />
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      setTimeout(() => setShowContent(true), 100);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && <Loader key="loader" onDone={() => {}} />}
      </AnimatePresence>

      <div className={`site-shell${showContent ? ' site-ready' : ''}`}>
        <ScrollProgress />
        <Navbar />

        <main>
          <Hero />
          <About />
          <Projects />
          <Manifesto />
          <Journey />
          <Contact />
        </main>

        <footer className="site-footer section-pad">
          <a className="footer-brand" href="#home">hanif<sup>®</sup></a>
          <span className="footer-tagline">DESIGNED WITH INTENTION. BUILT WITH CARE.</span>
          <a href="#home" className="footer-top">BACK TO TOP ↑</a>
          <span className="footer-copy">© 2026 HANIF</span>
        </footer>

        {/* Bottom nav — always rendered, animates in after scroll */}
        <BottomNav />
      </div>
    </>
  );
}
