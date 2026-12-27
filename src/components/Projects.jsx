import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Globe, ChevronRight } from 'lucide-react';
import { GitHubIcon } from './SocialIcons';
import Modal from './Modal';

const PROJECTS = [
  {
    id: 6,
    title: 'FixPoint',
    categoryLabel: 'Desktop App / C#',
    icon: Globe,
    description: 'A repair-shop management desktop app built with C# Windows Forms and SQLite, covering customers, devices, repair orders, invoices and payments.',
    longDescription: 'FixPoint manages the full repair workflow: customer and device registration, technician assignment, repair orders with status tracking, automatic invoice creation on completion, payments, and delivery after full payment. Built with C# Windows Forms, ADO.NET and SQLite, with role-based access for Admin, Employee and Technician.',
    tech: ['C#', 'Windows Forms', '.NET', 'SQLite', 'ADO.NET'],
    features: ['Customers, devices and technicians management', 'Repair orders with status workflow', 'Automatic invoice on completion', 'Payments and delivery tracking', 'Role-based access: Admin / Employee / Technician'],
    github: 'https://github.com/ahmedkemo99/FixPoint',
  },
  {
    id: 4,
    title: 'Real Estate House Price Prediction',
    categoryLabel: 'Machine Learning',
    icon: Cpu,
    description: 'House price prediction with linear regression implemented in NumPy and scikit-learn, with data cleaning, normalization and model evaluation.',
    longDescription: 'Predicts house prices from area, bedrooms and location score. Includes missing-value and duplicate handling, MinMax normalization, train/validation/test split, exploratory plots, and R2/MSE evaluation comparing the NumPy normal equation with scikit-learn.',
    tech: ['Python', 'Pandas', 'NumPy', 'scikit-learn'],
    features: ['Data cleaning and normalization', 'Train / validation / test split', 'NumPy vs scikit-learn comparison', 'R2 and MSE evaluation'],
    github: 'https://github.com/ahmedkemo99/Real-Estate-House-Price-Prediction',
    linkedin: 'https://lnkd.in/p/dQB2HeEd',
  },
  {
    id: 5,
    title: 'PillSense',
    categoryLabel: 'AI / RAG',
    icon: Cpu,
    description: 'A medication leaflet assistant using RAG with Gemini, Arabic and brand-name normalization, and medicine recognition from a box photo.',
    longDescription: 'Answers medication questions from leaflets for 10 medicines (50 chunks) using retrieval-augmented generation with Gemini. Normalizes Arabic and brand names, recognizes the medicine from a photo of its box, and serves a Gradio interface.',
    tech: ['Python', 'Gemini', 'RAG', 'Gradio'],
    features: ['RAG over 10 medication leaflets', 'Arabic and brand-name normalization', 'Medicine recognition from box photo', 'Gradio interface'],
    github: 'https://github.com/ahmedkemo99/PillSense',
    linkedin: 'https://lnkd.in/p/dkEcpS5F',
  },
  {
    id: 7,
    title: 'Arabic Sentiment Analysis',
    categoryLabel: 'Machine Learning / NLP',
    icon: Cpu,
    description: 'Classifying Arabic text as negative, neutral or positive with classical ML: Arabic cleaning, TF-IDF word + character n-grams, and a Gradio demo.',
    longDescription: 'Arabic sentiment analysis with explicit handling of morphology, dialect spelling, diacritics and letter variants. Compares Logistic Regression, Naive Bayes and Linear SVM on TF-IDF word (1-2) and character (3-5) n-grams, selected by validation Macro F1. Best model (Logistic Regression) reached 79.5% accuracy and 0.778 Macro F1 on a held-out test split of 2,829 Arabic texts.',
    tech: ['Python', 'scikit-learn', 'TF-IDF', 'Gradio', 'pandas'],
    features: ['Arabic cleaning and letter normalization', 'TF-IDF word + character n-grams', 'Logistic Regression vs Naive Bayes vs Linear SVM', '79.5% test accuracy, 0.778 Macro F1', 'Gradio demo'],
    github: 'https://github.com/ahmedkemo99/Arabic-Sentiment-Analysis',
  },
];

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="section">
      <div className="wrap">
        <div className="section-head">
          <p className="section-eyebrow">Selected Work</p>
          <h2>Featured Projects</h2>
          <p className="section-sub">
            Four finished builds. Open a project for the full details,
            or jump straight to the source code.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project, i) => {
            const Icon = project.icon;
            return (
              <motion.article
                key={project.id}
                className="card project-card"
                onClick={() => setSelected(project)}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 0.61, 0.36, 1] }}
              >
                <div className="icon-badge"><Icon size={26} /></div>
                <p className="project-cat">{project.categoryLabel}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.tech.slice(0, 4).map((t) => <span key={t} className="chip">{t}</span>)}
                  {project.tech.length > 4 && <span className="chip">+{project.tech.length - 4}</span>}
                </div>
                <div className="project-actions">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="project-github"
                  >
                    <GitHubIcon size={16} /> GitHub <ChevronRight size={15} />
                  </a>
                  {project.linkedin && (
                    <a
                      href={project.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="project-github"
                    >
                      LinkedIn Post <ChevronRight size={15} />
                    </a>
                  )}
                  <span className="project-open">View details</span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <Modal onClose={() => setSelected(null)} label={selected.title}>
            <div className="modal-scroll">
              <p className="modal-cat">{selected.categoryLabel}</p>
              <h3>{selected.title}</h3>
              <h4>Overview</h4>
              <p>{selected.longDescription}</p>
              <h4>Key Features</h4>
              <ul className="modal-features">
                {selected.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <h4>Technologies</h4>
              <div className="project-tech" style={{ marginTop: 0 }}>
                {selected.tech.map((tech) => <span key={tech} className="chip">{tech}</span>)}
              </div>
              <div className="modal-foot">
                <a href={selected.github} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <GitHubIcon size={17} /> Source Code
                </a>
                {selected.linkedin && (
                  <a href={selected.linkedin} target="_blank" rel="noopener noreferrer" className="btn-primary">
                    LinkedIn Post
                  </a>
                )}
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </section>
  );
}
