import React from 'react';
import { motion } from 'framer-motion';
import { Award, Clock, ExternalLink } from 'lucide-react';
import FrontEndCertificate from '../assets/FrontEnd.webp';
import BackEndCertificate from '../assets/BackEnd.webp';

const CERTIFICATES = [
  {
    title: 'Artificial Intelligence (AI)',
    issuer: 'NTI / Huawei Egyptian Talent Academy Track',
    date: '20 Sep – 6 Oct 2026',
    detail: '80 hours · Score: 95%',
    image: '/certificates/nti-ai-course.webp',
    file: '/certificates/nti-ai-course.pdf',
    alt: 'NTI and Huawei Egyptian Talent Academy Artificial Intelligence course certificate',
  },
  {
    title: 'HCIA-AI V4.0 Course',
    issuer: 'Huawei ICT Academy',
    date: 'Issued 4 Oct 2026',
    detail: 'Course completion certificate',
    note: 'Confirms course completion; it does not represent passing the Huawei certification exam.',
    image: '/certificates/hcia-ai-v4-course.webp',
    file: '/certificates/hcia-ai-v4-course.png',
    alt: 'Huawei ICT Academy HCIA-AI V4.0 Course completion certificate',
  },
  {
    title: 'Front End',
    issuer: 'Black Horse Courses',
    date: '29/10/2025',
    image: FrontEndCertificate,
    alt: 'Front End course certificate from Black Horse Courses',
  },
  {
    title: 'Back End',
    issuer: 'Black Horse Courses',
    date: '29/10/2025',
    image: BackEndCertificate,
    alt: 'Back End course certificate from Black Horse Courses',
  },
];

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="w-full py-28 relative overflow-hidden bg-stone-50/40 dark:bg-stone-950/40 flex justify-center"
    >
      <div className="absolute bottom-0 right-1/4 w-[350px] h-[350px] bg-amber-500/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        <div className="text-center mb-14">
          <p className="text-xs sm:text-sm font-extrabold tracking-widest text-orange-600 dark:text-orange-400 uppercase mb-3">
            Learning &amp; Achievements
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-display tracking-tight text-stone-900 dark:text-white">
            Certifications
          </h2>
          <div className="w-16 h-[3px] bg-gradient-to-r from-orange-500 to-amber-400 mx-auto mt-5 rounded-full" />
          <p className="max-w-2xl mx-auto mt-5 text-sm sm:text-base text-stone-500 dark:text-stone-400">
            Selected course completions and professional learning milestones.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {CERTIFICATES.map((certificate, index) => (
            <motion.article
              key={certificate.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: (index % 2) * 0.08 }}
              className="glass group rounded-[1.75rem] p-4 sm:p-5 hover:border-orange-500/30 transition-colors"
            >
              <a
                href={certificate.file || certificate.image}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${certificate.title} certificate`}
                className="relative flex h-56 sm:h-64 items-center justify-center overflow-hidden rounded-2xl border border-stone-700/50 bg-stone-950/60 p-3"
              >
                <img
                  src={certificate.image}
                  alt={certificate.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/65 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-sm">
                  View certificate <ExternalLink size={12} />
                </span>
              </a>

              <div className="px-1 pt-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-stone-900 dark:text-white">
                      {certificate.title}
                    </h3>
                    <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">{certificate.issuer}</p>
                  </div>
                  <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-orange-400/20 bg-orange-400/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-orange-300">
                    <Award size={12} /> Course
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-stone-500 dark:text-stone-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock size={13} className="text-amber-300" />
                    {certificate.date}
                  </span>
                  {certificate.detail && <span>{certificate.detail}</span>}
                </div>

                {certificate.note && (
                  <p className="mt-3 border-t border-stone-700/50 pt-3 text-xs leading-relaxed text-stone-500">
                    {certificate.note}
                  </p>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
