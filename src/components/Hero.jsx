import React from 'react';
import { motion } from 'framer-motion';
import { Download, Mail, MapPin, Star, ArrowDownRight } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import ProfileImage from '../assets/focus.webp';

const SOCIALS = [
  { icon: GitHubIcon, href: 'https://github.com/ahmedkemo99', label: 'GitHub' },
  { icon: LinkedInIcon, href: 'https://www.linkedin.com/in/ahmed-kamal-182814386/', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:a.kemo2362003@gmail.com', label: 'Email' },
];
const CHIPS = [
  { id: 'projects', label: 'My Projects' },
  { id: 'skills', label: 'My Skills' },
  { id: 'experience', label: 'My Experience' },
  { id: 'certifications', label: 'My Certificates' },
  { id: 'about', label: 'About Me' },
  { id: 'services', label: 'My Services' },
];
const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

export default function Hero() {
  return (
    <section id="home" className="hero-page">
      <div className="wrap hero-collage">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 24, rotate: -1 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 0.6, ease: 'easeOut' }}>
          <p className="tape-label">AHMED KAMAL ★ PORTFOLIO</p>
          <h1 className="hero-title">Ahmed Kamal<span className="hero-title-mark">Youssef</span></h1>
          <p className="hero-role">AI Engineer &amp; Full Stack Developer</p>
          <p className="hero-answer">I am Ahmed Kamal Youssef — AI Engineer &amp; Full Stack Developer. I build scalable web applications, clear interfaces, and Embedded / IoT systems that connect software with the physical world.</p>
          <div className="hero-meta">
            <span className="sticker sticker-yellow"><span className="dot" />Available for opportunities</span>
            <span className="sticker"><MapPin size={14} /> Faisal, Giza, Egypt</span>
            <span className="hero-socials" aria-label="Social links">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} aria-label={label} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer"><Icon size={17} /></a>
              ))}
            </span>
          </div>
          <div className="hero-actions">
            <a className="btn-primary" href="/AHMED_KAMAL_YOUSSEF_CV.pdf" download="Ahmed_Kamal_Youssef_CV.pdf"><Download size={16} /> Download CV</a>
            <a className="btn-secondary" href="mailto:a.kemo2362003@gmail.com"><Mail size={16} /> Email me</a>
          </div>
          <div className="prompt-chips" aria-label="Site sections">
            {CHIPS.map((chip) => <button key={chip.id} className="prompt-chip" onClick={() => scrollTo(chip.id)}>{chip.label}</button>)}
          </div>
        </motion.div>
        <motion.figure className="hero-photo" initial={{ opacity: 0, y: 30, rotate: 5 }} animate={{ opacity: 1, y: 0, rotate: 2.5 }} transition={{ duration: 0.65, delay: 0.15, ease: 'easeOut' }}>
          <span className="tape tape-top" aria-hidden="true" />
          <img src={ProfileImage} alt="Ahmed Kamal Youssef" fetchPriority="high" decoding="async" />
          <figcaption>Ahmed Kamal — AI × Web × Embedded</figcaption>
          <span className="hero-star" aria-hidden="true"><Star size={30} fill="currentColor" /></span>
          <span className="hero-arrow" aria-hidden="true"><ArrowDownRight size={42} /></span>
        </motion.figure>
      </div>
    </section>
  );
}
