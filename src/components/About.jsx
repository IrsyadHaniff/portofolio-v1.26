import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
};

function RevealText({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      custom={delay}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section ref={ref} id="about" className="about-section section-pad">
      <RevealText className="section-label-row">
        <span className="section-label-num">01 / ABOUT</span>
        <span className="section-label-title">A LITTLE INTRODUCTION</span>
      </RevealText>

      <div className="about-grid">
        {/* Left: Photo with paralax */}
        <div className="about-photo-wrap">
          <motion.div className="about-photo-inner" style={{ y: imgY }}>
            <img
              src="public/img/1profileabout934-3274-213-221.jpeg"
              alt="Hanif - Developer & Designer"
              className="about-photo"
            />
          </motion.div>
          <div className="about-photo-tag">
            <span>IRSYAD HANIF M.</span>
            <span>WEB DEV — UI/UX</span>
          </div>
        </div>

        {/* Right: Content */}
        <div className="about-content">
          <RevealText delay={1}>
            <p className="about-eyebrow">DIGITAL CRAFTSMANSHIP — 2026</p>
          </RevealText>

          <RevealText delay={2}>
            <h2 className="about-statement">
              I turn complex ideas into{' '}
              <span className="about-statement-accent">simple, useful</span>{' '}
              and memorable digital experiences.
            </h2>
          </RevealText>

          <RevealText delay={3}>
            <p className="about-body">
              Saya percaya desain yang baik bukan hanya tentang bagaimana sesuatu terlihat,
              tetapi juga bagaimana sesuatu bekerja dan dirasakan. Setiap detail adalah sebuah
              keputusan, dan setiap keputusan membentuk pengalaman.
            </p>
          </RevealText>

          <RevealText delay={4}>
            <div className="about-tags">
              {['Web Development', 'UI/UX Design', 'Research & Ideation', 'React.js', 'Figma'].map(t => (
                <span key={t} className="about-tag">{t}</span>
              ))}
            </div>
          </RevealText>

          <RevealText delay={5}>
            <a href="#contact" className="about-cta">
              Let's work together <ArrowUpRight size={15} />
            </a>
          </RevealText>
        </div>
      </div>

      {/* Stats */}
      <RevealText delay={2} className="about-stats">
        {[
          { value: '3+', label: 'Projects Shipped' },
          { value: '2026', label: 'Currently Active' },
          { value: '100%', label: 'Passion for Craft' },
        ].map(({ value, label }) => (
          <div key={label} className="about-stat">
            <span className="about-stat-value">{value}</span>
            <span className="about-stat-label">{label}</span>
          </div>
        ))}
      </RevealText>
    </section>
  );
}
