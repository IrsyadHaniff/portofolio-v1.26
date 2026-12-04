import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, User, Briefcase, Clock, Mail } from 'lucide-react';

const navItems = [
  { label: 'Home',     href: '#home',    icon: Home },
  { label: 'About',    href: '#about',   icon: User },
  { label: 'Works',    href: '#works',   icon: Briefcase },
  { label: 'Journey',  href: '#journey', icon: Clock },
  { label: 'Contact',  href: '#contact', icon: Mail },
];

export default function BottomNav() {
  const [active, setActive] = useState('home');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Show after small scroll
    const onScroll = () => {
      setVisible(window.scrollY > 60);

      // Determine active section
      const sections = navItems.map(n => n.href.replace('#', ''));
      let current = 'home';
      sections.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) current = id;
        }
      });
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          className="bottom-nav"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Bottom navigation"
        >
          {navItems.map(({ label, href, icon: Icon }) => {
            const id = href.replace('#', '');
            const isActive = active === id;
            return (
              <a
                key={label}
                href={href}
                className={`bn-item${isActive ? ' bn-active' : ''}`}
                onClick={() => setActive(id)}
                aria-label={label}
              >
                <span className="bn-icon-wrap">
                  <Icon size={18} />
                  {isActive && (
                    <motion.span
                      className="bn-active-bg"
                      layoutId="bn-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </span>
                <span className="bn-label">{label}</span>
              </a>
            );
          })}
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
