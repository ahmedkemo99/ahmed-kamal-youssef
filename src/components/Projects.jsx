import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BadgeCheck, Cpu, Globe } from 'lucide-react';
import { GitHubIcon } from './SocialIcons';
import Tilt from './Tilt';
import Modal from './Modal';

const PROJECTS = [
  {
    id: 2,
    title: 'Travel Agency Website',
    category: 'web',
    categoryLabel: 'Frontend Web App',
    icon: Globe,
    gradient: 'from-cyan-500 via-blue-600 to-violet-600',
    glowColor: 'shadow-cyan-500/25',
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
    featured: true,
    github: 'https://github.com/ahmedkamal88/travel_3alatoool',
    demo: null,
  },
  {
    id: 4,
    title: 'Real Estate House Price Prediction',
    category: 'fullstack',
    categoryLabel: 'Machine Learning',
    icon: Cpu,
    gradient: 'from-violet-600 via-blue-600 to-cyan-500',
    glowColor: 'shadow-blue-500/20',
    description: 'House price prediction with linear regression implemented in NumPy and scikit-learn, with data cleaning, normalization and model evaluation.',
    longDescription: 'Predicts house prices from area, bedrooms and location score. Includes missing-value and duplicate handling, MinMax normalization, train/validation/test split, exploratory plots, and R2/MSE evaluation comparing the NumPy normal equation with scikit-learn.',
    tech: ['Python', 'Pandas', 'NumPy', 'scikit-learn'],
    features: ['Data cleaning and normalization','Train / validation / test split','NumPy vs scikit-learn comparison','R2 and MSE evaluation'],
    featured: false,
    github: 'https://github.com/ahmedkemo99/Real-Estate-House-Price-Prediction',
    demo: null,
  },
];

const FILTERS = [
  { id: 'all',      label: 'All Projects' },
  { id: 'web',      label: 'Web'          },
  { id: 'fullstack',label: 'Full Stack'   },
];

export default function Projects() {
  const [filter, setFilter]       = useState('all');
  const [selected, setSelected]   = useState(null);


  const filtered = filter === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className="w-full py-28 relative overflow-hidden bg-stone-50/40 dark:bg-stone-950/40 flex justify-center"
    >
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-orange-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 md:px-10 relative z-10">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs sm:text-sm font-extrabold tracking-widest text-orange-600 dark:text-orange-400 uppercase mb-3">
            Portfolio
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-display tracking-tight text-stone-900 dark:text-white">
            Featured Projects
          </h2>
          <div className="w-16 h-[3px] bg-gradient-to-r from-orange-500 to-amber-400 mx-auto mt-5 rounded-full" />
        </div>

        {/* Filter tabs */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-14">
          {FILTERS.map((f) => (
            <motion.button
              key={f.id}
              onClick={() => setFilter(f.id)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-300 cursor-pointer ${
                filter === f.id
                  ? 'bg-gradient-to-r from-orange-600 to-stone-600 text-white shadow-lg shadow-orange-500/20 border border-orange-500'
                  : 'glass border border-stone-200/50 dark:border-stone-800/40 text-stone-600 dark:text-stone-400 hover:border-orange-500/30'
              }`}
            >
              {f.label}
            </motion.button>
          ))}
        </div>

        {/* Cards grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => {
              const Icon = project.icon;
              return (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 28, rotateX: 10 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.45 }}
                  className="project-tilt-wrap"
                >
                <Tilt
                  max={8}
                  lift={16}
                  onClick={() => setSelected(project)}
                  className={`glass project-card-3d border border-stone-200/50 dark:border-stone-800/40 rounded-[2rem] overflow-hidden cursor-pointer group flex flex-col h-full`}
                >
                  {/* Card visual header */}
                  <div className={`relative h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}>
                    {/* Background blur orb */}
                    <div className="absolute w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                    <Icon size={64} className="text-white/30 absolute" />
                    <div className="relative z-10 flex flex-col items-center gap-2">
                      <div className="depth-3 w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/20">
                        <Icon size={28} className="text-white" />
                      </div>
                    </div>
                    {project.featured && (
                      <div className="absolute top-4 left-4 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-sm text-white text-[10px] font-bold tracking-widest uppercase border border-white/20">
                        <BadgeCheck size={11} />
                        Featured
                      </div>
                    )}
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="px-4 py-2 rounded-xl bg-white/20 backdrop-blur-sm text-white text-xs font-bold border border-white/20">
                        View Details
                      </span>
                    </div>
                  </div>

                  {/* Card content */}
                  <div className="p-7 flex flex-col flex-grow depth-1">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-orange-600 dark:text-orange-400 mb-2">
                      {project.categoryLabel}
                    </span>
                    <h3 className="text-lg font-bold font-display text-stone-800 dark:text-white mb-2 group-hover:text-orange-600 dark:group-hover:text-amber-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed mb-5 line-clamp-2">
                      {project.description}
                    </p>
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="inline-flex items-center gap-2 text-xs font-bold text-stone-700 dark:text-stone-200 mb-4 hover:text-orange-600">
                        <GitHubIcon size={16} /> GitHub
                      </a>
                    )}
                    <div className="flex flex-wrap gap-1.5 mt-auto">
                      {project.tech.slice(0, 3).map((t) => (
                        <span key={t} className="text-[9px] font-bold px-2.5 py-1.5 rounded-lg bg-stone-100 dark:bg-stone-900 border border-stone-200/50 dark:border-stone-800/50 text-stone-500 dark:text-stone-400 uppercase tracking-wider">
                          {t}
                        </span>
                      ))}
                      {project.tech.length > 3 && (
                        <span className="text-[9px] font-bold px-2.5 py-1.5 rounded-lg bg-orange-500/10 text-orange-600 dark:text-amber-400 border border-orange-500/15 uppercase">
                          +{project.tech.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </Tilt>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* ── Detail Modal (portaled above navbar) ── */}
      <AnimatePresence>
        {selected && (
          <Modal onClose={() => setSelected(null)} label={selected.title}>
            <div className={`relative h-44 sm:h-52 flex-shrink-0 bg-gradient-to-br ${selected.gradient} flex items-center justify-center overflow-hidden`}>
              {React.createElement(selected.icon, { size: 110, className: 'text-white/15 absolute' })}
              <div className="relative z-10 w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/25 flex items-center justify-center shadow-xl">
                {React.createElement(selected.icon, { size: 32, className: 'text-white' })}
              </div>
            </div>
            <div className="modal-scroll p-6 sm:p-8 space-y-6">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">{selected.categoryLabel}</span>
                <h3 className="text-2xl font-black font-display text-stone-900 dark:text-white mt-1">{selected.title}</h3>
              </div>
              <div>
                <h4 className="text-[10px] font-extrabold tracking-widest uppercase text-stone-400 mb-2">Overview</h4>
                <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">{selected.longDescription}</p>
              </div>
              <div>
                <h4 className="text-[10px] font-extrabold tracking-widest uppercase text-stone-400 mb-3">Key Features</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selected.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-stone-600 dark:text-stone-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-1.5 flex-shrink-0" />{f}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-[10px] font-extrabold tracking-widest uppercase text-stone-400 mb-3">Technologies</h4>
                <div className="flex flex-wrap gap-2">
                  {selected.tech.map((tech) => (
                    <span key={tech} className="text-[10px] font-bold px-3 py-1.5 rounded-lg bg-stone-100 dark:bg-stone-900 border border-stone-200/60 dark:border-stone-800/60 text-stone-600 dark:text-stone-300 uppercase tracking-wider">{tech}</span>
                  ))}
                </div>
              </div>
              {selected.github && (
                <div className="pt-4 border-t border-stone-200/60 dark:border-stone-800/60">
                  <a href={selected.github} target="_blank" rel="noopener noreferrer" className="inline-flex px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 text-white font-bold text-sm items-center gap-2 shadow-lg shadow-blue-500/30 hover:brightness-110 transition">
                    <GitHubIcon size={16} /> Source Code
                  </a>
                </div>
              )}
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </section>
  );
}
