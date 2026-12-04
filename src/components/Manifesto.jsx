import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

export default function Manifesto() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const shapeY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);
  const shapeRotate = useTransform(scrollYProgress, [0, 1], [0, 25]);

  return (
    <section className="manifesto-section section-pad">
      {/* Paralax shape */}
      <motion.div
        className="manifesto-orb"
        style={{ y: shapeY, rotate: shapeRotate }}
      />

      <motion.div
        ref={ref}
        className="manifesto-content"
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="manifesto-label">A DESIGN PHILOSOPHY</span>
        <h2 className="manifesto-heading">
          Less, but<br /><em>better.</em>
        </h2>
        <p className="manifesto-body">
          Clarity over clutter. Purpose over decoration.<br />
          Every detail has a reason to be here.
        </p>
      </motion.div>

      <span className="manifesto-index">M / 003</span>
    </section>
  );
}
