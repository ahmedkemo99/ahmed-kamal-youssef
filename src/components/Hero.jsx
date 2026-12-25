import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Mail, MapPin } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import ProfileImage from '../assets/focus.webp';
import Tilt from './Tilt';

const SOCIALS = [
  { icon: GitHubIcon, href: 'https://github.com/ahmedkemo99', label: 'GitHub' },
  { icon: LinkedInIcon, href: 'https://www.linkedin.com/in/ahmed-kamal-182814386/', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:a.kemo2362003@gmail.com', label: 'Email' },
];

const BOOT_LINES = [
  '> boot ahmed_kamal.sys',
  '> loading modules: ai / full-stack / embedded ... OK',
  '> interface: screens + circuits ... OK',
  '> status: ONLINE — available for opportunities',
];

const MODULES = [
  { id: 'about', code: 'MOD.01', label: 'About' },
  { id: 'skills', code: 'MOD.02', label: 'Skills' },
  { id: 'experience', code: 'MOD.03', label: 'Experience' },
  { id: 'projects', code: 'MOD.04', label: 'Deployments' },
  { id: 'services', code: 'MOD.05', label: 'Services' },
  { id: 'certifications', code: 'MOD.06', label: 'Certificates' },
];

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

function useBootTyping() {
  const [lines, setLines] = useState([]);
  const [current, setCurrent] = useState('');
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLines(BOOT_LINES);
      return undefined;
    }
    let line = 0;
    let char = 0;
    let timer;
    const tick = () => {
      if (line >= BOOT_LINES.length) return;
      const text = BOOT_LINES[line];
      char += 1;
      setCurrent(text.slice(0, char));
      if (char >= text.length) {
        setLines((prev) => [...prev, text]);
        setCurrent('');
        line += 1;
        char = 0;
        timer = setTimeout(tick, 260);
      } else {
        timer = setTimeout(tick, 18);
      }
    };
    timer = setTimeout(tick, 350);
    return () => clearTimeout(timer);
  }, []);
  return { lines, current, done: lines.length >= BOOT_LINES.length };
}

function useCairoClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit', minute: '2-digit', second: '2-digit',
    hour12: false, timeZone: 'Africa/Cairo',
  }).format(now);
}

export default function Hero() {
  const { lines, current, done } = useBootTyping();
  const clock = useCairoClock();

  return (
    <section id="home" className="hero-page">
      <div className="hero-scanlines" aria-hidden="true" />
      <div className="hero-layout">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="terminal-window" aria-label="System boot sequence">
            <div className="terminal-bar">
              <span className="terminal-dot" /><span className="terminal-dot" /><span className="terminal-dot" />
              <span className="terminal-path">ak@control-room: ~/portfolio</span>
              <span className="terminal-clock">{clock} CAI</span>
            </div>
            <div className="terminal-body">
              {lines.map((line) => <p key={line} className="terminal-line">{line}</p>)}
              {!done && <p className="terminal-line">{current}<span className="terminal-cursor" /></p>}
              {done && <p className="terminal-line terminal-prompt">&gt; whoami<span className="terminal-cursor" /></p>}
            </div>
          </div>

          <p className="hero-role">
            <span className="hero-live-dot" /> AI Engineer · Full Stack Developer · Embedded / IoT
          </p>
          <h1 className="hero-title">
            <span>Ahmed Kamal</span>
            <span className="hero-title-second">Youssef<em>_</em></span>
          </h1>
          <p className="hero-intro">
            Building across <strong>screens</strong> and <strong>circuits</strong> — scalable web
            applications, clear interfaces, and embedded systems that connect software
            with the physical world.
          </p>

          <div className="hero-actions">
            <button className="action-primary" onClick={() => scrollTo('projects')}>
              ./view_deployments <ArrowDownRight size={16} />
            </button>
            <a className="action-secondary" href="/AHMED_KAMAL_YOUSSEF_CV.pdf" download="Ahmed_Kamal_Youssef_CV.pdf">
              <Download size={15} /> download_cv.pdf
            </a>
          </div>

          <div className="hero-bottomline">
            <div className="hero-socials" aria-label="Social links">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} aria-label={label} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer">
                  <Icon size={15} />
                </a>
              ))}
            </div>
            <span className="hero-location"><MapPin size={13} /> Faisal, Giza, Egypt</span>
            <span className="hero-available">● Available for opportunities</span>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: 'easeOut' }}
        >
          <Tilt className="operator-feed" max={7} lift={14}>
            <div className="feed-bar depth-3">
              <span>OPERATOR_FEED // CAM.01</span>
              <span className="feed-rec">● REC {clock}</span>
            </div>
            <div className="feed-frame depth-2">
              <img src={ProfileImage} alt="Ahmed Kamal Youssef" fetchPriority="high" decoding="async" />
              <div className="feed-scan" aria-hidden="true" />
              <span className="hud hud-tl" /><span className="hud hud-tr" />
              <span className="hud hud-bl" /><span className="hud hud-br" />
              <span className="feed-tag">SUBJECT: A. KAMAL</span>
            </div>
            <dl className="feed-telemetry depth-1">
              <div><dt>STATUS</dt><dd className="is-online">ONLINE</dd></div>
              <div><dt>ROLE</dt><dd>AI / FULL-STACK</dd></div>
              <div><dt>STACK</dt><dd>WEB + EMBEDDED</dd></div>
              <div><dt>BASE</dt><dd>FAISAL, GIZA</dd></div>
            </dl>
          </Tilt>
        </motion.div>
      </div>

      <nav className="module-strip" aria-label="Portfolio modules">
        {MODULES.map((m) => (
          <button key={m.id} onClick={() => scrollTo(m.id)}>
            <span>{m.code}</span>{m.label}
          </button>
        ))}
      </nav>
    </section>
  );
}
