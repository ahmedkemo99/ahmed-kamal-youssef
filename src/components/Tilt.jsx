import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';

/**
 * Lightweight 3D tilt wrapper: tracks the pointer, rotates the card in
 * perspective with spring smoothing, and exposes --mx/--my (percent) so CSS
 * can paint a moving glass shine. Disabled for touch / reduced motion.
 */
export default function Tilt({ children, className = '', max = 10, lift = 14, onClick, ...rest }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 180, damping: 18, mass: 0.4 });
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 180, damping: 18, mass: 0.4 });
  const z = useSpring(0, { stiffness: 180, damping: 18 });

  const handleMove = (e) => {
    if (reduce || e.pointerType === 'touch' || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    px.set(x); py.set(y); z.set(lift);
    ref.current.style.setProperty('--mx', `${x * 100}%`);
    ref.current.style.setProperty('--my', `${y * 100}%`);
  };
  const reset = () => { px.set(0.5); py.set(0.5); z.set(0); };

  return (
    <motion.div
      ref={ref}
      onClick={onClick}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={{ rotateX, rotateY, z, transformStyle: 'preserve-3d', transformPerspective: 1100 }}
      className={`tilt-card ${className}`}
      {...rest}
    >
      {children}
      <span className="tilt-shine" aria-hidden="true" />
    </motion.div>
  );
}
