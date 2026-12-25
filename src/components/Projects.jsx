import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Globe, ArrowUpRight } from 'lucide-react';
import { GitHubIcon } from './SocialIcons';
import Tilt from './Tilt';
import Modal from './Modal';

const PROJECTS = [
  {
    id: 2,
    code: 'DWG.01',
    title: 'Travel Agency Website',
    categoryLabel: 'Frontend Web App',
    icon: Globe,
    description: 'A fully responsive travel booking portal built with React and Vite, featuring multi-page routing, form validation, and modern UI.',
    longDescription:
      'A premium client-facing travel booking interface designed with modern aesthetics and fast performance. Built on React and Vite for blazing-fast load times, it supports multi-page routing via React Router DOM. Features include interactive destination browsing, a booking form with client-side validation (email, date, contact), responsive layout for all screen sizes, and custom animations.',
    tech: ['React', 'Vite', 'HTML5', 'CSS3', 'JavaScript', 'React Router DOM'],
    features: [
      'Multi-page routing with React Router DOM',
      'Interactive destination grid with search',
      'Booking form with live client-side validation',
      'Fully responsive across all screen sizes',
      'Custom animations and modern card layouts',
      'Optimized for speed using Vite bundler',
    ],
    github: 'https://github.com/ahmedkamal88/travel_3alatoool',
  },
  {
    id: 4,
    code: 'DWG.02',
    title: 'Real Estate House Price Prediction',
    categoryLabel: 'Machine Learning',
    icon: Cpu,
    description: 'House price prediction with linear regression implemented in NumPy and scikit-learn, with data cleaning, normalization and model evaluation.',
    longDescription: 'Predicts house prices from area, bedrooms and location score. Includes missing-value and duplicate handling, MinMax normalization, train/validation/test split, exploratory plots, and R2/MSE evaluation comparing the NumPy normal equation with scikit-learn.',
    tech: ['Python', 'Pandas', 'NumPy', 'scikit-learn'],
    features: ['Data cleaning and normalization', 'Train / validation / test split', 'NumPy vs scikit-learn comparison', 'R2 and MSE evaluation'],
    github: 'https://github.com/ahmedkemo99/Real-Estate-House-Price-Prediction',
  },
];

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="deploy-section">
      <div className="deploy-inner">
        <div className="module-header">
          <p className="module-code">SHEET 04 — SELECTED WORK</p>
          <h2>Featured Projects</h2>
          <p className="module-sub">Two finished builds, drawn to spec. Open a sheet for the full specification, or jump straight to the source code.</p>
        </div>

        <div className="deploy-grid">
          {PROJECTS.map((project, i) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 28, rotateX: 8 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="project-tilt-wrap"
              >
                <Tilt max={6} lift={12} onClick={() => setSelected(project)} className="deploy-card group">
                  <div className="deploy-bar depth-3">
                    <span>{project.code}</span>
                    <span className="deploy-status">● COMPLETE</span>
                  </div>
                  <div className="deploy-icon depth-2"><Icon size={30} /></div>
                  <div className="deploy-body depth-1">
                    <span className="deploy-cat">{project.categoryLabel}</span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="deploy-tech">
                      {project.tech.slice(0, 4).map((t) => <span key={t}>{t}</span>)}
                      {project.tech.length > 4 && <span>+{project.tech.length - 4}</span>}
                    </div>
                    <div className="deploy-actions">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="deploy-github"
                      >
                        <GitHubIcon size={15} /> GitHub <ArrowUpRight size={13} />
                      </a>
                      <span className="deploy-open">view_spec →</span>
                    </div>
                  </div>
                </Tilt>
              </motion.div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <Modal onClose={() => setSelected(null)} label={selected.title}>
            <div className="deploy-modal-bar">
              <span>{selected.code} // {selected.categoryLabel.toUpperCase()}</span>
              <span className="deploy-status">● COMPLETE</span>
            </div>
            <div className="modal-scroll deploy-modal-body">
              <h3>{selected.title}</h3>
              <h4>01 / Overview</h4>
              <p>{selected.longDescription}</p>
              <h4>02 / Key Features</h4>
              <ul>
                {selected.features.map((f) => <li key={f}><span>▸</span>{f}</li>)}
              </ul>
              <h4>03 / Technologies</h4>
              <div className="deploy-tech">
                {selected.tech.map((tech) => <span key={tech}>{tech}</span>)}
              </div>
              <div className="deploy-modal-foot">
                <a href={selected.github} target="_blank" rel="noopener noreferrer" className="deploy-github is-solid">
                  <GitHubIcon size={16} /> Source Code
                </a>
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </section>
  );
}
