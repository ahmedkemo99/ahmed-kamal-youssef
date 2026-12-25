import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Layout, Server, Database, Cpu, Wrench } from 'lucide-react';

const CATEGORIES = [
  { id: 'programming', label: 'Programming', icon: Code2 },
  { id: 'frontend', label: 'Frontend', icon: Layout },
  { id: 'backend', label: 'Backend', icon: Server },
  { id: 'database', label: 'Database', icon: Database },
  { id: 'embedded', label: 'Embedded Systems', icon: Cpu },
  { id: 'tools', label: 'Tools', icon: Wrench },
];

const SKILLS = {
  programming: [
    { name: 'JavaScript', level: 88 },
    { name: 'PHP', level: 82 },
    { name: 'C/C++ (Arduino)', level: 80 },
  ],
  frontend: [
    { name: 'HTML5', level: 95 },
    { name: 'CSS3', level: 90 },
    { name: 'React', level: 85 },
    { name: 'Bootstrap 5', level: 88 },
  ],
  backend: [
    { name: 'Node.js', level: 82 },
    { name: 'PHP', level: 82 },
  ],
  database: [
    { name: 'MySQL', level: 85 },
    { name: 'phpMyAdmin', level: 90 },
  ],
  embedded: [
    { name: 'Arduino', level: 85 },
    { name: 'ESP32', level: 80 },
    { name: 'Proteus', level: 82 },
    { name: 'IoT', level: 78 },
  ],
  tools: [
    { name: 'Git & GitHub', level: 88 },
    { name: 'VS Code', level: 95 },
    { name: 'XAMPP', level: 85 },
    { name: 'Arduino IDE', level: 88 },
  ],
};

const TECH_CLOUD = [
  'AI Engineering', 'Artificial Intelligence (AI)',
  'HTML5', 'CSS3', 'JavaScript', 'PHP', 'React', 'Node.js',
  'Bootstrap 5', 'MySQL', 'phpMyAdmin', 'Git', 'GitHub',
  'VS Code', 'XAMPP', 'Arduino', 'ESP32', 'Proteus', 'IoT',
  'Arduino IDE', 'C/C++',
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState('frontend');

  return (
    <section id="skills" className="section">
      <div className="wrap">
        <div className="section-head">
          <div className="msg-row msg-row-user"><div className="msg-user" dir="rtl">إيه مهاراتك؟</div></div>
          <p className="section-eyebrow">My Skills</p>
          <h2>Technical Expertise</h2>
        </div>

        <div className="segmented" role="tablist" aria-label="Skill categories">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={activeTab === cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={activeTab === cat.id ? 'is-active' : ''}
              >
                <Icon size={15} /> {cat.label}
              </button>
            );
          })}
        </div>

        <motion.div
          className="card skills-panel"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              {SKILLS[activeTab].map((skill, idx) => (
                <div key={skill.name} className="skill-row">
                  <div className="skill-row-head">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="skill-track">
                    <motion.div
                      className="skill-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 0.9, ease: [0.22, 0.61, 0.36, 1], delay: idx * 0.08 }}
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <div className="tech-cloud">
          <p>Technologies &amp; Tools</p>
          <div className="tech-cloud-items">
            {TECH_CLOUD.map((tech, i) => (
              <motion.span
                key={tech}
                className="chip"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.03, ease: 'easeOut' }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
