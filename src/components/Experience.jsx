import React from 'react';
import { motion } from 'framer-motion';

const EXPERIENCE = [
  {
    role: 'Frontend Development Instructor',
    company: 'MSC',
    type: 'Teaching',
    duration: 'Present',
    mode: 'Offline & Online',
    responsibilities: [
      'Teaching Frontend Development fundamentals and advanced concepts.',
      'Delivering both offline and online sessions for students.',
      'Creating curriculum materials and hands-on exercises.',
    ],
  },
  {
    role: 'AI Intern',
    company: 'NTI / Huawei Egyptian Talent Academy',
    type: 'Internship',
    duration: '1 Month',
    mode: 'AI Training Track',
    responsibilities: [
      'Completed an 80-hour Artificial Intelligence training track and earned a 95% score.',
      'Completed the HCIA-AI V4.0 course through Huawei ICT Academy.',
      'The HCIA-AI certificate confirms course completion, not passing the Huawei certification exam.',
    ],
  },
  {
    role: 'Web Developer',
    company: 'Most Electronics',
    type: 'Contract',
    duration: 'Contract',
    mode: 'On-site',
    responsibilities: [
      'Developed web-based catalog solutions for a retail electronics vendor.',
      'Built real-time admin dashboards to manage product inventory and transactions.',
      'Integrated MySQL database backends with XAMPP local server configurations.',
    ],
  },
  {
    role: 'Embedded Systems Intern',
    company: 'IoT & Microcontrollers Training',
    type: 'Internship',
    duration: 'Internship',
    mode: 'On-site',
    responsibilities: [
      'Trained in Arduino and ESP32 IoT architecture and breadboard programming.',
      'Designed circuit layouts and wired sensors for automated response systems.',
      'Conducted circuit simulation and debugging using Proteus.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section alt">
      <div className="wrap">
        <div className="section-head">
          <div className="msg-row msg-row-user"><div className="msg-user" dir="rtl">إيه خبرتك؟</div></div>
          <p className="section-eyebrow">Work History</p>
          <h2>Professional Experience</h2>
        </div>

        <div className="exp-grid">
          {EXPERIENCE.map((exp, index) => (
            <motion.article
              key={`${exp.role}-${exp.company}`}
              className="card exp-card"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: (index % 2) * 0.1, ease: [0.22, 0.61, 0.36, 1] }}
            >
              <div className="exp-top">
                <div>
                  <p className="exp-type">{exp.type}</p>
                  <h3>{exp.role}</h3>
                  <p className="exp-company">{exp.company}</p>
                </div>
                <div className="exp-when">
                  <span className="chip">{exp.duration}</span>
                  <p>{exp.mode}</p>
                </div>
              </div>
              <ul className="exp-list">
                {exp.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
