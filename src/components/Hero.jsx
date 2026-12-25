import React from 'react';
import { motion } from 'framer-motion';
import { Download, Mail, MapPin } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import ProfileImage from '../assets/focus.webp';

const SOCIALS = [
  { icon: GitHubIcon, href: 'https://github.com/ahmedkemo99', label: 'GitHub' },
  { icon: LinkedInIcon, href: 'https://www.linkedin.com/in/ahmed-kamal-182814386/', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:a.kemo2362003@gmail.com', label: 'Email' },
];

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 0.61, 0.36, 1] },
});

export default function Hero() {
  return (
    <section id="home" className="hero-page">
      <div className="wrap">
        <motion.p className="hero-eyebrow" {...fadeUp(0)}>
          AI Engineer · Full Stack Developer · Embedded / IoT
        </motion.p>
        <motion.h1 className="hero-title" {...fadeUp(0.08)}>
          Ahmed Kamal Youssef
        </motion.h1>
        <motion.p className="hero-role" {...fadeUp(0.16)}>
          Building across screens and circuits.
        </motion.p>
        <motion.p className="hero-intro" {...fadeUp(0.24)}>
          Scalable web applications, clear interfaces, and embedded systems
          that connect <strong>software</strong> with the <strong>physical world</strong>.
        </motion.p>

        <motion.div className="hero-actions" {...fadeUp(0.32)}>
          <button className="btn-primary" onClick={() => scrollTo('projects')}>
            View Projects
          </button>
          <a className="btn-secondary" href="/AHMED_KAMAL_YOUSSEF_CV.pdf" download="Ahmed_Kamal_Youssef_CV.pdf">
            <Download size={16} /> Download CV
          </a>
        </motion.div>

        <motion.div className="hero-meta" {...fadeUp(0.4)}>
          <span><span className="dot" />Available for opportunities</span>
          <span className="hero-location"><MapPin size={14} /> Faisal, Giza, Egypt</span>
          <span className="hero-socials" aria-label="Social links">
            {SOCIALS.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noopener noreferrer"
              >
                <Icon size={16} />
              </a>
            ))}
          </span>
        </motion.div>
      </div>

      <motion.div
        className="hero-photo-wrap"
        initial={{ opacity: 0, y: 48, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, delay: 0.45, ease: [0.22, 0.61, 0.36, 1] }}
      >
        <div className="hero-photo">
          <img src={ProfileImage} alt="Ahmed Kamal Youssef" fetchPriority="high" decoding="async" />
        </div>
      </motion.div>
    </section>
  );
}
