import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Mail, MapPin, Sparkles, ArrowUp } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import ProfileImage from '../assets/focus.webp';

const SOCIALS = [
  { icon: GitHubIcon, href: 'https://github.com/ahmedkemo99', label: 'GitHub' },
  { icon: LinkedInIcon, href: 'https://www.linkedin.com/in/ahmed-kamal-182814386/', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:a.kemo2362003@gmail.com', label: 'Email' },
];

const CHIPS = [
  { id: 'projects', label: 'مشاريعي' },
  { id: 'skills', label: 'مهاراتي' },
  { id: 'experience', label: 'خبرتي' },
  { id: 'certifications', label: 'شهاداتي' },
  { id: 'about', label: 'عني' },
  { id: 'services', label: 'خدماتي' },
];

const ANSWER =
  'أنا أحمد كمال يوسف — AI Engineer & Full Stack Developer. ببني تطبيقات ويب قابلة للتوسع، وواجهات واضحة، وأنظمة Embedded / IoT بتربط السوفتوير بالعالم الحقيقي.';

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

function useTypewriter(text, speed = 26) {
  const [shown, setShown] = useState('');
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(text);
      return undefined;
    }
    let i = 0;
    const timer = setInterval(() => {
      i += 1;
      setShown(text.slice(0, i));
      if (i >= text.length) clearInterval(timer);
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed]);
  return shown;
}

export default function Hero() {
  const typed = useTypewriter(ANSWER);
  const done = typed.length >= ANSWER.length;

  return (
    <section id="home" className="hero-page">
      <div className="wrap chat-thread">
        <motion.div
          className="msg-row msg-row-user"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div className="msg-user" dir="rtl">مين أحمد كمال؟</div>
        </motion.div>

        <motion.div
          className="msg-row"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35, ease: 'easeOut' }}
        >
          <img className="msg-avatar" src={ProfileImage} alt="Ahmed Kamal Youssef" fetchPriority="high" decoding="async" />
          <div className="msg-body">
            <p className="msg-name">Ahmed Kamal <Sparkles size={14} /></p>
            <h1 className="hero-title">Ahmed Kamal Youssef</h1>
            <p className="hero-role">AI Engineer &amp; Full Stack Developer</p>
            <p className="hero-answer" dir="rtl" aria-live="polite">
              {typed}
              {!done && <span className="typing-cursor" aria-hidden="true" />}
            </p>

            <div className="hero-meta">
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
            </div>

            <div className="hero-actions">
              <a className="btn-primary" href="/AHMED_KAMAL_YOUSSEF_CV.pdf" download="Ahmed_Kamal_Youssef_CV.pdf">
                <Download size={16} /> Download CV
              </a>
              <a className="btn-secondary" href="mailto:a.kemo2362003@gmail.com">
                <Mail size={16} /> Email me
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="composer"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7, ease: 'easeOut' }}
        >
          <div className="prompt-chips" dir="rtl" aria-label="أسئلة جاهزة">
            {CHIPS.map((chip) => (
              <button key={chip.id} className="prompt-chip" onClick={() => scrollTo(chip.id)}>
                {chip.label}
              </button>
            ))}
          </div>
          <button className="composer-box" onClick={() => scrollTo('projects')} dir="rtl">
            <span>اسأل عن مشاريعي…</span>
            <span className="composer-send" aria-hidden="true"><ArrowUp size={16} /></span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
