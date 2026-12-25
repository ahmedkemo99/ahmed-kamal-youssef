import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

/** Portaled modal: renders on document.body at z-1000, above the navbar.
 *  Locks page scroll, closes on Esc / backdrop click, scrolls inside only. */
export default function Modal({ onClose, children, label }) {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    const prevPadding = document.body.style.paddingRight;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPadding;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose}
      className="modal-backdrop"
      role="dialog" aria-modal="true" aria-label={label}
    >
      <motion.div
        initial={{ scale: 0.95, y: 24, opacity: 0, rotateX: 6 }}
        animate={{ scale: 1, y: 0, opacity: 1, rotateX: 0 }}
        exit={{ scale: 0.95, y: 24, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
        className="modal-panel"
      >
        <button onClick={onClose} className="modal-close" aria-label="Close">
          <X size={20} />
        </button>
        {children}
      </motion.div>
    </motion.div>,
    document.body
  );
}
