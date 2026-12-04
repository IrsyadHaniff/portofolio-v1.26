import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, Instagram, Mail } from 'lucide-react';

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="contact" className="contact-section section-pad">
      <motion.div
        ref={ref}
        className="section-label-row"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <span className="section-label-num">04 / CONTACT</span>
        <span className="section-label-title">HAVE A GOOD IDEA?</span>
      </motion.div>

      <div className="contact-main">
        <motion.span
          className="contact-overline"
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          LET'S CREATE SOMETHING MEANINGFUL
        </motion.span>

        <motion.h2
          className="contact-heading"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          Have a project<br />in <em>mind?</em>
        </motion.h2>

        <motion.a
          href="mailto:hello@hanif.dev"
          className="contact-link"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.35 }}
          whileHover={{ gap: '2.5rem' }}
        >
          <Mail size={18} />
          <span>hello@hanif.dev</span>
          <ArrowUpRight size={20} className="contact-arrow" />
        </motion.a>
      </div>

      <motion.div
        className="contact-bottom"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.45 }}
      >
        <span>OPEN TO COLLABORATION & NEW OPPORTUNITIES</span>
        <div className="contact-socials">
          <a href="https://github.com/IrsyadHaniff" target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={16} />
          </a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin size={16} />
          </a>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
            <Instagram size={16} />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
