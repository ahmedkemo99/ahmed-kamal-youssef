import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import Modal from './Modal';

export default function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <Modal onClose={onClose} label={project.title}>
          <div className="relative flex-shrink-0 h-56 sm:h-72 overflow-hidden bg-stone-900">
            <img src={project.image} alt={project.title} loading="lazy" decoding="async" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050a1a]/70 via-transparent to-transparent" />
          </div>
          <div className="modal-scroll p-6 sm:p-8 space-y-6">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">{project.category}</span>
              <h3 className="text-2xl font-black font-display text-stone-900 dark:text-white mt-1">{project.title}</h3>
            </div>
            <div>
              <h4 className="text-[10px] font-extrabold tracking-widest uppercase text-stone-400 mb-2">Overview</h4>
              <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">{project.longDescription || project.description}</p>
            </div>
            <div>
              <h4 className="text-[10px] font-extrabold tracking-widest uppercase text-stone-400 mb-3">Tools Used</h4>
              <div className="flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span key={tool} className="text-[10px] font-bold px-3 py-1.5 rounded-lg bg-stone-100 dark:bg-stone-900 border border-stone-200/60 dark:border-stone-800/60 text-stone-600 dark:text-stone-300 uppercase tracking-wider">{tool}</span>
                ))}
              </div>
            </div>
            {project.link && project.link !== '#' && (
              <div className="pt-4 border-t border-stone-200/60 dark:border-stone-800/60">
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 text-white font-bold text-sm items-center gap-2 shadow-lg shadow-blue-500/30 hover:brightness-110 transition">
                  <ExternalLink size={16} /> View Full Project
                </a>
              </div>
            )}
          </div>
        </Modal>
      )}
    </AnimatePresence>
  );
}
