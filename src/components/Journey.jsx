import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Code2, Figma, Lightbulb, BookOpen } from 'lucide-react';

const timeline = [
  {
    year: '2026 — NOW',
    title: 'Information Technology',
    place: 'Universitas Bina Sarana Informatika',
    desc: 'Exploring web development, UI/UX, and digital product experiences.',
  },
  {
    year: '2026',
    title: 'Web Development Intern',
    place: 'Kementerian ATR/BPN — BPSDM',
    desc: 'Contributed to a web-based dashboard for monitoring training and alumni data.',
  },
  {
    year: 'THE BEGINNING',
    title: 'Curiosity became a craft',
    place: 'HTML · CSS · JavaScript',
    desc: 'Started learning how the web works and how thoughtful interfaces come to life.',
  },
];

const tools = [
  { icon: Code2, label: 'Development' },
  { icon: Figma, label: 'UI / UX' },
  { icon: Lightbulb, label: 'Research' },
  { icon: BookOpen, label: 'Learning' },
];

function TimelineItem({ item, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      className="tl-item"
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="tl-left">
        <span className="tl-year">{item.year}</span>
        <div className="tl-dot" />
      </div>
      <div className="tl-right">
        <h3 className="tl-title">{item.title}</h3>
        <p className="tl-place">{item.place}</p>
        <p className="tl-desc">{item.desc}</p>
      </div>
    </motion.div>
  );
}

export default function Journey() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);

  const headRef = useRef(null);
  const headInView = useInView(headRef, { once: true, margin: '-80px' });

  return (
    <section ref={ref} id="journey" className="journey-section section-pad">
      {/* Paralax accent shape */}
      <motion.div className="journey-bg-shape" style={{ y: bgY }} />

      <motion.div
        ref={headRef}
        className="section-label-row"
        initial={{ opacity: 0, y: 20 }}
        animate={headInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <span className="section-label-num">03 / THE JOURNEY</span>
        <span className="section-label-title">ALWAYS LEARNING, ALWAYS BUILDING</span>
      </motion.div>

      <div className="journey-grid">
        {/* Intro */}
        <motion.div
          className="journey-intro"
          initial={{ opacity: 0, y: 40 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, delay: 0.15 }}
        >
          <h2 className="journey-heading">
            Curiosity<br />in <em>motion.</em>
          </h2>
          <p className="journey-intro-body">
            Perjalanan saya di dunia teknologi dimulai dari rasa penasaran terhadap cara sebuah website dibuat.
            Sejak itu, saya terus belajar, bereksperimen, dan mengembangkan kemampuan saya setiap harinya.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="tl-wrap">
          {timeline.map((item, i) => (
            <TimelineItem key={item.year} item={item} index={i} />
          ))}
        </div>
      </div>

      {/* Toolkit strip */}
      <motion.div
        className="toolkit-strip"
        initial={{ opacity: 0, y: 30 }}
        animate={headInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <span className="toolkit-label">MY TOOLKIT</span>
        <div className="toolkit-items">
          {tools.map(({ icon: Icon, label }) => (
            <div key={label} className="toolkit-item">
              <Icon size={14} />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
