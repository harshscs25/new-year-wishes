import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { siteConfig } from '../config/siteConfig.js';
import LockScreen from './LockScreen.jsx';

/**
 * Renders the quote with configured highlight colors for specific words.
 */
function HighlightedQuote({ text, highlights }) {
  const tokens = text.split(/(\s+)/);

  return (
    <>
      {tokens.map((token, index) => {
        const clean = token.toLowerCase().replace(/[^a-z]/g, '');
        const colorKey = highlights?.[clean];
        if (!colorKey) {
          return <React.Fragment key={index}>{token}</React.Fragment>;
        }
        const match = token.match(/^([^a-zA-Z]*)([a-zA-Z]+)([^a-zA-Z]*)$/);
        if (!match) {
          return <React.Fragment key={index}>{token}</React.Fragment>;
        }
        const [, prefix, word, suffix] = match;
        return (
          <React.Fragment key={index}>
            {prefix}
            <span className={`hl-word hl-${colorKey}`}>{word}</span>
            {suffix}
          </React.Fragment>
        );
      })}
    </>
  );
}

export default function Welcome({ onOpenLock }) {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay = 0) => ({
    initial: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 },
    whileInView: prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.25 },
    transition: {
      duration: prefersReducedMotion ? 0.2 : 0.7,
      delay: prefersReducedMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1],
    },
  });

  return (
    <main className="welcome-stage">
      {/* Vintage dried rose bouquet in top-left corner */}
      <img
        src="/art/dried-rose.jpg"
        alt=""
        aria-hidden="true"
        className="dried-rose-corner"
      />

      <div className="welcome-content">
        {/* Hero Greeting */}
        <motion.section
          className="welcome-hero"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="display-heading welcome-heading">{siteConfig.heading}</h1>
          <p className="welcome-subtext">{siteConfig.subtext}</p>
        </motion.section>

        {/* Couple Watercolor Sketch Illustration */}
        <motion.section className="couple-sketch-wrap" {...fadeUp(0.08)}>
          <img
            src="/art/couple-sketch.jpg"
            alt="A hand-drawn illustration of a couple sitting close together holding hands"
            className="couple-sketch-img"
          />
          <div className="scroll-cue" aria-hidden="true">
            <span>scroll down</span>
            <ChevronDown size={18} strokeWidth={1.6} />
          </div>
        </motion.section>

        {/* Quote Paper Note Card */}
        <motion.section className="paper-card quote-card" {...fadeUp(0.1)}>
          <div className="quote-divider" aria-hidden="true" />
          <p className="quote-text">
            <HighlightedQuote
              text={siteConfig.quote.text}
              highlights={siteConfig.quote.highlights}
            />
          </p>
        </motion.section>

        {/* Stage 3: Animated Padlock Trigger */}
        <LockScreen onOpen={onOpenLock} />
      </div>
    </main>
  );
}
