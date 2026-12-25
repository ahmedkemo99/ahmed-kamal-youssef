import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Download, Mail, MapPin } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import ProfileImage from '../assets/focus.webp';
import Tilt from './Tilt';

const SOCIALS = [
  { icon: GitHubIcon, href: 'https://github.com/ahmedkemo99', label: 'GitHub' },
  { icon: LinkedInIcon, href: 'https://www.linkedin.com/in/ahmed-kamal-182814386/', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:a.kemo2362003@gmail.com', label: 'Email' },
];

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

export default function Hero() {
  return (
    <section id="home" className="hero-page">
      <div className="hero-orb hero-orb-a" aria-hidden="true" />
      <div className="hero-orb hero-orb-b" aria-hidden="true" />
      <div className="hero-orb hero-orb-c" aria-hidden="true" />
      <div className="hero-coordinate hero-coordinate-top" aria-hidden="true">30°00&apos; N / 31°12&apos; E</div>
      <div className="hero-coordinate hero-coordinate-bottom" aria-hidden="true">FIELD NOTES — 2026</div>

      <div className="hero-layout">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div className="hero-kicker">
            <span className="hero-live-dot" />
            <span>AI Engineer · Full Stack Developer</span>
            <i />
            <span>Available for opportunities</span>
          </div>

          <h1 className="hero-title">
            <span>Ahmed</span>
            <span className="hero-title-second">Kamal <em>Youssef.</em></span>
          </h1>

          <div className="hero-caption">
            <span className="hero-caption-index">01—08</span>
            <p>Building across <strong>screens</strong> and <strong>circuits</strong>.</p>
          </div>

          <p className="hero-intro">
            AI Engineer and Full Stack Developer focused on scalable web applications,
            clear interfaces, and embedded systems that connect software with the physical world.
          </p>

          <div className="hero-specialties" aria-label="Areas of work">
            <span>AI engineering</span>
            <span>Web development</span>
            <span>Embedded systems</span>
            <span>Graphic design</span>
          </div>

          <div className="hero-actions">
            <button className="action-primary" onClick={() => scrollTo('projects')}>
              Explore selected work <ArrowDownRight size={17} />
            </button>
            <a className="action-secondary" href="/AHMED_KAMAL_YOUSSEF_CV.pdf" download="Ahmed_Kamal_Youssef_CV.pdf">
              <Download size={16} /> Get my CV
            </a>
          </div>

          <div className="hero-bottomline">
            <div className="hero-socials" aria-label="Social links">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} aria-label={label} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer">
                  <Icon size={16} />
                </a>
              ))}
            </div>
            <div className="hero-location"><MapPin size={14} /> Faisal, Giza, Egypt</div>
            <button className="hero-contact-link" onClick={() => scrollTo('contact')}>
              Start a conversation <ArrowUpRight size={14} />
            </button>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: 'easeOut' }}
        >
          <Tilt className="hero-tilt" max={9} lift={18}>
          <div className="hero-visual-label depth-3"><span>PROFILE / 001</span><span>CAIRO, EG</span></div>
          <div className="hero-portrait-frame depth-2">
            <div className="portrait-registration portrait-registration-top" />
            <div className="portrait-registration portrait-registration-bottom" />
            <img src={ProfileImage} alt="Ahmed Kamal Youssef" fetchPriority="high" decoding="async" />
            <div className="portrait-wash" />
            <svg className="portrait-drawing" viewBox="0 0 520 620" fill="none" aria-hidden="true">
              <path d="M-45 440C65 362 80 188 205 155s171 68 252-11 89-126 122-164" />
              <path d="M-42 474C74 397 97 225 218 190s163 66 245-7 91-123 128-160" />
              <path d="M-36 509C87 433 113 263 232 227s159 62 240-4 93-120 133-155" />
              <path d="M-32 544C98 469 129 303 247 264s154 58 235-1 96-117 138-151" />
              <path d="M-25 578C109 506 145 341 260 301s150 52 231 2 99-113 145-146" />
              <path d="M-16 613C123 542 161 380 274 339s144 48 227 8 103-109 151-141" />
              <path d="M-8 647C137 579 180 418 288 376s140 45 224 14 106-105 158-137" />
              <path d="M20 0v620M100 0v620M180 0v620M260 0v620M340 0v620M420 0v620M500 0v620" className="portrait-gridline" />
              <circle cx="381" cy="154" r="7" className="portrait-marker" />
              <path d="M381 154h91v-42" className="portrait-marker-line" />
            </svg>
            <div className="portrait-stamp"><span>AK</span><small>FIELD<br />ENGINEER</small></div>
          </div>
          <div className="hero-visual-caption depth-3">
            <span>WEB SYSTEMS</span><span className="caption-cross">×</span><span>EMBEDDED WORK</span>
          </div>
          <div className="hero-coordinate-vertical" aria-hidden="true">ENGINEERING / DESIGN / SYSTEMS</div>
          </Tilt>
        </motion.div>
      </div>

      <button className="hero-scroll-cue" onClick={() => scrollTo('about')} aria-label="Scroll to About">
        <span>Scroll to explore</span><span className="scroll-cue-line" /><ArrowDownRight size={14} />
      </button>
    </section>
  );
}
