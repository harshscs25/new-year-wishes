import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const RING_COUNT = 10;
const RADIUS = 42;

export default function RoseLoader({ onComplete }) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete?.();
    }, prefersReducedMotion ? 700 : 2000);

    return () => clearTimeout(timer);
  }, [onComplete, prefersReducedMotion]);

  return (
    <motion.div
      className="rose-loader-overlay"
      role="status"
      aria-live="polite"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="rose-loader-ring"
        animate={prefersReducedMotion ? undefined : { rotate: 360 }}
        transition={{
          duration: 3.6,
          repeat: Infinity,
          ease: 'linear',
        }}
        aria-hidden="true"
      >
        {Array.from({ length: RING_COUNT }).map((_, i) => {
          const angle = (i / RING_COUNT) * Math.PI * 2;
          const x = Math.cos(angle) * RADIUS;
          const y = Math.sin(angle) * RADIUS;
          const src = i % 2 === 0 ? '/art/rose-pink.png' : '/art/rose-white.png';
          return (
            <img
              key={i}
              src={src}
              alt=""
              className="rose-loader-item"
              style={{
                width: 44,
                height: 44,
                transform: `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${i * 36 + 20}deg)`,
              }}
            />
          );
        })}
      </motion.div>
      <p className="rose-loader-label">LOADING</p>
    </motion.div>
  );
}
