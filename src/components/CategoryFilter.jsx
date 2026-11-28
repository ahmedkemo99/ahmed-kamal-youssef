import React from 'react';
import { motion } from 'framer-motion';

export default function CategoryFilter({ categories, active, onChange }) {
  return (
    <div className="flex items-center justify-center gap-2 flex-wrap mb-14">
      {categories.map((cat) => (
        <motion.button
          key={cat}
          onClick={() => onChange(cat)}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className={`px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-300 cursor-pointer ${
            active === cat
              ? 'bg-gradient-to-r from-orange-600 to-stone-600 text-white shadow-lg shadow-orange-500/20 border border-orange-500'
              : 'glass border border-stone-200/50 dark:border-stone-800/40 text-stone-600 dark:text-stone-400 hover:border-orange-500/30'
          }`}
        >
          {cat}
        </motion.button>
      ))}
    </div>
  );
}
