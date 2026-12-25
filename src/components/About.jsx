import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Code2, Target, Flame, Brain, Award, Globe } from 'lucide-react';

const PRINCIPLES = [
  { icon: Code2, label: 'OOP & Design Patterns' },
  { icon: Brain, label: 'Data Structures & Algorithms' },
  { icon: Target, label: 'SDLC & Agile Methodology' },
  { icon: Award, label: 'Clean Architecture' },
];

const LANGUAGES = [
  { lang: 'Arabic', level: 'Native' },
  { lang: 'English', level: 'Professional' },
];

const INFO = [
  { label: 'Name', value: 'Ahmed Kamal Youssef' },
  { label: 'Location', value: 'Faisal, Giza, Egypt' },
  { label: 'Email', value: 'a.kemo2362003@gmail.com' },
  { label: 'Phone', value: '+20 102 413 0996' },
  { label: 'Status', value: 'Open to Work' },
  { label: 'Year', value: '23 years old' },
];

function FadeUp({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="section alt">
      <div className="wrap">
        <div className="section-head">
          <div className="msg-row msg-row-user"><div className="msg-user" dir="rtl">احكيلي عن نفسك</div></div>
          <p className="section-eyebrow">About Me</p>
          <h2>My Journey &amp; Background</h2>
        </div>

        <div className="about-grid">
          <FadeUp className="about-stack">
            <div className="card about-card">
              <div className="about-card-head">
                <div className="icon-badge"><GraduationCap size={24} /></div>
                <div>
                  <h3>Education</h3>
                  <p>Academic Background</p>
                </div>
              </div>
              <p className="edu-degree">Bachelor of Software Engineering</p>
              <p className="edu-school">New Cairo Technological University (NCTU)</p>
              <p className="edu-meta">4th Year &bull; 2022 – Present</p>
              <div className="edu-note">
                <p className="edu-note-title"><Award size={15} /> Pearson International System</p>
                <p>
                  Completed first two academic years with a <strong>Good</strong> grade
                  through the Pearson International curriculum.
                </p>
              </div>
            </div>

            <div className="card about-card">
              <div className="about-card-head">
                <div className="icon-badge"><Globe size={22} /></div>
                <div><h3>Languages</h3></div>
              </div>
              {LANGUAGES.map(({ lang, level }) => (
                <div key={lang} className="lang-row">
                  <span>{lang}</span>
                  <span className="chip">{level}</span>
                </div>
              ))}
            </div>

            <div className="card about-card passion-card">
              <div className="icon-badge"><Flame size={22} /></div>
              <div>
                <h4>Passion</h4>
                <p>
                  Solving real-world problems through scalable, clean-code software
                  and innovative embedded systems.
                </p>
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.12} className="about-bio">
            <h3>AI Engineer &amp; Full Stack Developer</h3>
            <p>
              I am an AI Engineer and Full Stack Developer focused on applying AI concepts
              alongside designing and developing scalable web applications. I currently study
              Software Engineering at New Cairo Technological University (NCTU) while actively
              building real-world projects and gaining industry experience.
            </p>
            <p>
              I have a strong foundation in Software Engineering principles and am passionate
              about solving complex problems, writing clean and maintainable code, and
              continuously learning new technologies. Beyond the web, I also work on Embedded
              Systems and IoT projects, bridging software with electronic hardware.
            </p>

            <p className="principles-label">Core Engineering Principles</p>
            <div className="principles-grid">
              {PRINCIPLES.map(({ icon: Icon, label }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.07, ease: 'easeOut' }}
                  className="principle"
                >
                  <div className="icon-badge"><Icon size={19} /></div>
                  <span>{label}</span>
                </motion.div>
              ))}
            </div>

            <dl className="info-grid">
              {INFO.map(({ label, value }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
