import React from 'react';
import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';
import FrontEndCertificate from "../assets/FrontEnd.webp";
import BackEndCertificate from "../assets/BackEnd.webp";

// Placeholder certifications — user can fill in real ones later
const CERTIFICATIONS = [
  {
    title: "Front End",
    issuer: "Black Horse Courses",
    date: "29/10/2025",
    image: FrontEndCertificate,
  },
  {
    title: "Back End",
    issuer: "Black Horse Courses",
    date: "29/10/2025",
    image: BackEndCertificate,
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

        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs sm:text-sm font-extrabold tracking-widest text-orange-600 dark:text-orange-400 uppercase mb-3">
            Achievements
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-display tracking-tight text-stone-900 dark:text-white">
            Certifications
          </h2>
          <div className="w-16 h-[3px] bg-gradient-to-r from-orange-500 to-amber-400 mx-auto mt-5 rounded-full" />
        </div>

        {/* Info banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto mb-12 p-5 rounded-2xl bg-orange-500/8 border border-orange-500/20 text-center"
        >
          <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
            <span className="font-bold text-orange-600 dark:text-orange-400">Certifications are being added.</span>{' '}
            This section will be updated with professional certificates as they are earned and verified.
          </p>
        </motion.div>

        {/* Placeholder cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {CERTIFICATIONS.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass border border-dashed border-stone-300/50 dark:border-stone-700/50 rounded-[2rem] p-8 flex flex-col items-center gap-4 text-center opacity-60 hover:opacity-80 transition-opacity"
            >
              <img
                  src={cert.image}
                  alt={cert.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-48 object-cover rounded-xl border border-stone-300"
              />
              <div className="space-y-1">
                <h3 className="font-bold text-sm text-stone-500 dark:text-stone-400 font-display">{cert.title}</h3>
                <p className="text-xs text-stone-400 dark:text-stone-500">{cert.issuer}</p>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-stone-400 dark:text-stone-500">
                <Clock size={11} />
                {cert.date}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
