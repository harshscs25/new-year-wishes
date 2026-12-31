import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { siteConfig } from '../config/siteConfig.js';

export default function Ending() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.footer
      className="ending-section"
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 22 }}
      whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: prefersReducedMotion ? 0.2 : 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="ending-heart" aria-hidden="true">
        <Heart size={28} strokeWidth={1.6} />
      </div>
      <h2 className="ending-title">{siteConfig.endingText}</h2>
      <p className="ending-signature">{siteConfig.signature}</p>
    </motion.footer>
  );
}
