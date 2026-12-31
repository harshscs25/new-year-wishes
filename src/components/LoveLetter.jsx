import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { siteConfig } from '../config/siteConfig.js';

export default function LoveLetter() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();

  const fullText = siteConfig.letter;
  const [displayedCount, setDisplayedCount] = useState(prefersReducedMotion ? fullText.length : 0);
  const [skipped, setSkipped] = useState(false);

  const isComplete = skipped || prefersReducedMotion || displayedCount >= fullText.length;

  useEffect(() => {
    if (!isInView || isComplete) return;

    const currentChar = fullText[displayedCount];
    const delay =
      currentChar === '.' || currentChar === '?' || currentChar === '!'
        ? 95
        : currentChar === ','
          ? 45
          : 12;

    const timer = setTimeout(() => {
      setDisplayedCount((prev) => Math.min(prev + 1, fullText.length));
    }, delay);

    return () => clearTimeout(timer);
  }, [displayedCount, fullText, isComplete, isInView]);

  const handleSkip = () => {
    setSkipped(true);
    setDisplayedCount(fullText.length);
  };

  const visibleText = isComplete ? fullText : fullText.slice(0, displayedCount);

  return (
    <motion.section
      ref={sectionRef}
      className="letter-section"
      aria-label="Love letter"
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
      whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: prefersReducedMotion ? 0.2 : 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <article className="lined-letter-card">
        {!isComplete && (
          <div className="letter-actions">
            <button type="button" className="skip-btn" onClick={handleSkip}>
              {siteConfig.skipButtonLabel}
            </button>
          </div>
        )}

        <p className="letter-body">
          <span className="letter-greeting-inline">{siteConfig.letterGreeting} </span>
          {visibleText}
          {!isComplete && <span className="letter-cursor" aria-hidden="true" />}
        </p>
      </article>
    </motion.section>
  );
}
