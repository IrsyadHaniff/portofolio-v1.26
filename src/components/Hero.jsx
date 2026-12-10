import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MapPin, ArrowRight } from 'lucide-react';

/* ── Karakter dengan hover fill effect ── */
function HoverChar({ char, delay }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.span
      className="hn-char"
      data-hovered={hovered}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={{ y: '110%', opacity: 0 }}
      animate={{ y: '0%', opacity: 1 }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {char}
    </motion.span>
  );
}

function AnimatedName({ name, startDelay = 0.7 }) {
  return (
    <span className="hn-word" aria-label={name}>
      {name.split('').map((char, i) => (
        <HoverChar key={i} char={char} delay={startDelay + i * 0.05} />
      ))}
    </span>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '-15%']);
  const nameY  = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const leftY  = useTransform(scrollYProgress, [0, 1], ['0%', '-6%']);

  return (
    <section ref={ref} id="home" className="hn-section">

      {/* Background */}
      <div className="hn-bg" />
      <div className="hn-grain" />

      {/* ── NAMA BESAR — absolute di bawah, z-index rendah ── */}
      <motion.div className="hn-name-layer" style={{ y: nameY }}>
        <div className="hn-name-row">
          <AnimatedName name="IRSYAD" startDelay={0.5} />
          <AnimatedName name="HANIF"  startDelay={0.9} />
        </div>
      </motion.div>

      {/* ── FOTO — absolute tengah, z-index lebih tinggi dari nama ── */}
      <motion.div className="hn-photo-layer" style={{ y: photoY }}>
        <motion.div
          className="hn-photo-inner"
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          <img
            src="public/img/1profilehero838-021-374-03.png"
            alt="Irsyad Hanif"
            className="hn-photo"
          />
          <div className="hn-photo-fade" />
        </motion.div>
      </motion.div>

      {/* ── KONTEN — z-index tertinggi ── */}

      {/* Kiri */}
      <motion.div className="hn-left" style={{ y: leftY }}>
        <motion.div
          className="hn-badge"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="badge-dot" />
          <span>Available for projects</span>
        </motion.div>

        <motion.div
          className="hn-deco-line"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.5, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
        />

        <motion.p
          className="hn-role"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
        >
          Junior Web Developer &amp; UI/UX Designer
        </motion.p>

        <motion.p
          className="hn-desc"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.68 }}
        >
          Dari wireframe sampai kode, mengubah masalah nyata jadi antarmuka yang jelas &amp; fungsional.
        </motion.p>

        <motion.div
          className="hn-meta"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.82 }}
        >
          <MapPin size={11} />
          <span>Kota Tangerang, Indonesia</span>
        </motion.div>

        <motion.div
          className="hn-cta-row"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.95 }}
        >
          <a href="#works" className="hn-cta-btn">
            Explore Work <ArrowRight size={14} />
          </a>
          <a href="#about" className="hn-cta-ghost">About me</a>
        </motion.div>
      </motion.div>

      {/* Kanan — dekorasi */}
      <motion.div
        className="hn-right"
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.75 }}
      >
        <span className="hn-jp">システム設計者計者</span>
        <div className="hn-right-line" />
        <span className="hn-year">2026</span>
      </motion.div>

      {/* Scroll */}
      <motion.div
        className="hn-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        <motion.span
          className="hn-scroll-dot"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <span>scroll</span>
      </motion.div>
    </section>
  );
}
