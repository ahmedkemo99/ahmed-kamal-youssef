import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'certifications', label: 'Certificates' },
];

export default function Navbar() {
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observers = NAV_LINKS.map(({ id }) => {
      const section = document.getElementById(id);
      if (!section) return null;
      const observer = new IntersectionObserver(
        ([entry]) => entry.isIntersecting && setActive(id),
        { rootMargin: '-35% 0px -58% 0px' }
      );
      observer.observe(section);
      return observer;
    }).filter(Boolean);

    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  const scrollTo = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => event.key === 'Escape' && setMobileOpen(false);
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <header className={`site-nav${scrolled ? ' is-scrolled' : ''}`}>
        <nav className="site-nav-inner" aria-label="Main navigation">
          <button className="site-brand" onClick={() => scrollTo('home')} aria-label="Ahmed Kamal Youssef, home">
            <span className="site-brand-mark">AK<span>_</span></span>
            <span className="site-brand-name">AHMED KAMAL<small>ENGINEERING BLUEPRINT</small></span>
          </button>

          <div className="site-nav-links">
            {NAV_LINKS.map((link, index) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={active === link.id ? 'is-active' : ''}
                aria-current={active === link.id ? 'location' : undefined}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>{link.label}
              </button>
            ))}
          </div>

          <div className="nav-actions">
            <ThemeToggle />
            <a className="nav-contact" href="mailto:a.kemo2362003@gmail.com">
              Contact <ArrowUpRight size={14} />
            </a>
          </div>

          <button
            className="nav-menu-toggle"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.button
              className="mobile-nav-backdrop"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)} aria-label="Close navigation menu"
            />
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              className="mobile-nav-panel"
              initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 28 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              <div className="mobile-nav-heading"><span>SHEETS</span><span>SHEET 01—06</span></div>
              {NAV_LINKS.map((link, index) => (
                <button key={link.id} onClick={() => scrollTo(link.id)} className={active === link.id ? 'is-active' : ''}>
                  <span>{String(index + 1).padStart(2, '0')}</span>{link.label}<ArrowUpRight size={15} />
                </button>
              ))}
              <a className="mobile-nav-contact" href="mailto:a.kemo2362003@gmail.com">Contact Ahmed <ArrowUpRight size={15} /></a>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
