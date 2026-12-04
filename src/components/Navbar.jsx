import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const links = [
  { label: 'About',   href: '#about' },
  { label: 'Works',   href: '#works' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    const unsub = scrollY.on('change', v => setScrolled(v > 40));
    return unsub;
  }, [scrollY]);

  return (
    <header className={`navbar${scrolled ? ' navbar-scrolled' : ''}`}>
      <a className="nav-brand" href="#home">
        hanif<sup>®</sup>
      </a>

      {/* Desktop nav (hidden on small screens — BottomNav takes over) */}
      <nav className="nav-links">
        {links.map(({ label, href }) => (
          <a key={label} href={href} className="nav-link">
            {label}
          </a>
        ))}
        <a href="#contact" className="nav-cta-btn">
          Let's talk <ArrowUpRight size={13} />
        </a>
      </nav>
    </header>
  );
}
