import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Camera } from 'lucide-react';
import { siteConfig } from '../config/siteConfig.js';

// Organic polaroid collage layout; images render in their true natural aspect ratio
const POLAROID_STYLES = [
  { rotate: -3.5, size: 'lg' },
  { rotate: 2.8, size: 'md' },
  { rotate: -2.2, size: 'md' },
  { rotate: 4.2, size: 'md' },
  { rotate: -4.4, size: 'sm' },
  { rotate: 2.1, size: 'md' },
  { rotate: -3.2, size: 'lg' },
  { rotate: 4.8, size: 'lg' },
  { rotate: -2.6, size: 'md' },
  { rotate: 3.4, size: 'md' },
];

function PolaroidTile({ src, index, onSelect }) {
  const [failed, setFailed] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const meta = POLAROID_STYLES[index % POLAROID_STYLES.length];

  return (
    <motion.button
      type="button"
      className={`polaroid-card polaroid-card--${meta.size}`}
      style={{ rotate: `${meta.rotate}deg` }}
      onClick={() => onSelect({ src, index, failed })}
      initial={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 24, scale: 0.92, rotate: meta.rotate * 1.4 }
      }
      animate={{ opacity: 1, y: 0, scale: 1, rotate: meta.rotate }}
      whileHover={
        prefersReducedMotion
          ? undefined
          : { scale: 1.05, rotate: meta.rotate * 0.25, zIndex: 15 }
      }
      transition={{
        duration: prefersReducedMotion ? 0.2 : 0.52,
        delay: prefersReducedMotion ? 0 : index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      aria-label={`Open memory ${index + 1}`}
    >
      <div className="polaroid-frame">
        {!failed ? (
          <img
            src={src}
            alt={`Memory ${index + 1}`}
            className="polaroid-img"
            loading={index < 4 ? 'eager' : 'lazy'}
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="polaroid-placeholder">
            <Camera size={24} strokeWidth={1.5} aria-hidden="true" />
            <span className="polaroid-placeholder-num">Photo {index + 1}</span>
          </div>
        )}
      </div>
    </motion.button>
  );
}

export default function PhotoCollage({ onSelectPhoto }) {
  return (
    <section className="collage-section" aria-label="Our memories">
      <div className="collage-grid">
        {siteConfig.photos.map((src, index) => (
          <PolaroidTile
            key={`${src}-${index}`}
            src={src}
            index={index}
            onSelect={onSelectPhoto}
          />
        ))}
      </div>
    </section>
  );
}
