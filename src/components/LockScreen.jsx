import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { siteConfig } from '../config/siteConfig.js';

export default function LockScreen({ onOpen }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      className="lock-section"
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
      whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <button
        type="button"
        className="lock-button"
        onClick={onOpen}
        aria-label={`${siteConfig.lockLabel} — enter passkey`}
      >
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { rotate: [-3, 3, -3], y: [0, -3, 0] }
          }
          transition={{
            duration: 3.4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {/* Delicate rose-gold heart padlock matching reference */}
          <svg
            width="54"
            height="62"
            viewBox="0 0 64 72"
            fill="none"
            aria-hidden="true"
          >
            {/* Shackle */}
            <path
              d="M21 31 V20 C21 11, 43 11, 43 20 V31"
              stroke="#C88B72"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            {/* Heart lock body */}
            <path
              d="M32 62 C32 62, 10 49, 10 34 C10 25, 18 20, 25 23 C28.5 24.5, 31 27.5, 32 30 C33 27.5, 35.5 24.5, 39 23 C46 20, 54 25, 54 34 C54 49, 32 62, 32 62 Z"
              fill="#EEB393"
              stroke="#B47258"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Subtle highlight */}
            <path
              d="M16 32 C16 27, 20 25, 24 26"
              stroke="#FCE5D4"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.7"
            />
            {/* Keyhole */}
            <circle cx="32" cy="40" r="3" fill="#5A3E36" />
            <path d="M32 42.5 V48" stroke="#5A3E36" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </motion.div>
        <span className="lock-caption">{siteConfig.lockLabel}</span>
      </button>
    </motion.section>
  );
}
