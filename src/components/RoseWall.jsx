import React, { useMemo, useState, useCallback, useRef, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { siteConfig } from '../config/siteConfig.js';

const ROSE_SRCS = [
  '/art/rose-pink.png',
  '/art/rose-peach.png',
  '/art/rose-white.png',
];

/**
 * Generates a dense, staggered grid of individual painterly roses
 * that bloom from top to bottom and cover the viewport completely.
 */
function buildRoseWall() {
  const cols = 10;
  const rows = 9;
  const roses = [];
  let idx = 0;

  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const seed = (r * 37 + c * 19 + 7) % 97;
      const jitterX = ((seed % 11) - 5) * 1.1;
      const jitterY = (((seed * 7) % 11) - 5) * 1.1;
      const x = ((c + (r % 2 === 0 ? 0.35 : 0.65)) / cols) * 100 + jitterX;
      const y = ((r + 0.45) / rows) * 100 + jitterY;
      const size = 148 + (seed % 5) * 24;
      const rotate = (seed % 36) * 10;
      const src = ROSE_SRCS[(r * 2 + c + (seed % 3)) % 3];
      // Cascade cleanly from top row to bottom row
      const delay = r * 0.11 + ((seed % 7) * 0.024);

      roses.push({
        id: `rose-${idx}`,
        x,
        y,
        size,
        rotate,
        src,
        delay,
      });
      idx += 1;
    }
  }
  return roses;
}

export default function RoseWall({ onStartMusic, onComplete }) {
  const prefersReducedMotion = useReducedMotion();
  // phase: 'idle' -> 'filling' -> 'parting'
  const [phase, setPhase] = useState('idle');
  const triggeredRef = useRef(false);
  const timersRef = useRef([]);

  const roses = useMemo(() => buildRoseWall(), []);

  // Preload rose PNGs so tap-to-bloom is instantaneous
  useEffect(() => {
    ROSE_SRCS.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
    return () => {
      timersRef.current.forEach((id) => clearTimeout(id));
    };
  }, []);

  const handleBegin = useCallback(() => {
    if (triggeredRef.current) return;
    triggeredRef.current = true;

    onStartMusic?.();

    if (prefersReducedMotion) {
      setPhase('filling');
      const t1 = setTimeout(() => {
        setPhase('parting');
        const t2 = setTimeout(() => {
          onComplete?.();
        }, 300);
        timersRef.current.push(t2);
      }, 220);
      timersRef.current.push(t1);
      return;
    }

    setPhase('filling');

    // Wait until bottom row finishes blooming (~1.45s), then part from the middle
    const fillTimer = setTimeout(() => {
      setPhase('parting');
      const doneTimer = setTimeout(() => {
        onComplete?.();
      }, 1150);
      timersRef.current.push(doneTimer);
    }, 1480);

    timersRef.current.push(fillTimer);
  }, [onComplete, onStartMusic, prefersReducedMotion]);

  const showPrompt = phase === 'idle';
  const isParting = phase === 'parting';

  return (
    <div
      className={`rose-wall-overlay ${phase !== 'idle' ? 'is-transparent' : ''}`}
      style={{
        background: phase === 'idle' ? '#FAF2EB' : 'transparent',
      }}
    >
      {showPrompt && (
        <motion.button
          type="button"
          className="tap-prompt"
          onClick={handleBegin}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          aria-label={`${siteConfig.tapToBeginText} ${siteConfig.tapToBeginHint}`}
        >
          <motion.div
            className="gift-box-wrap"
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [0, -5, 0], rotate: [-1, 1, -1] }
            }
            transition={{
              duration: 3.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <img
              src="/art/gift-box.jpg"
              alt="Hand-drawn pink gift box"
              className="gift-box-art"
            />
          </motion.div>
          <span className="tap-title">{siteConfig.tapToBeginText}</span>
          <span className="tap-hint">{siteConfig.tapToBeginHint}</span>
        </motion.button>
      )}

      {phase !== 'idle' && (
        <>
          {/* Left Curtain */}
          <motion.div
            className="curtain-half curtain-left"
            initial={{ x: '0%' }}
            animate={{ x: isParting ? '-106%' : '0%' }}
            transition={{
              duration: prefersReducedMotion ? 0.28 : 1.08,
              ease: [0.65, 0, 0.35, 1],
            }}
          >
            <motion.div
              className="curtain-soft-fill"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: prefersReducedMotion ? 0.2 : 1.0, delay: 0.25 }}
            />
            <div className="curtain-inner">
              {roses.map((rose) => (
                <motion.img
                  key={`l-${rose.id}`}
                  src={rose.src}
                  alt=""
                  aria-hidden="true"
                  className="rose-tile-img"
                  style={{
                    left: `${rose.x}%`,
                    top: `${rose.y}%`,
                    width: rose.size,
                    height: rose.size,
                  }}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0, scale: 0.92 }
                      : { opacity: 0, scale: 0.18, y: -24, rotate: rose.rotate - 24 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0, rotate: rose.rotate }}
                  transition={{
                    duration: prefersReducedMotion ? 0.18 : 0.48,
                    delay: prefersReducedMotion ? 0 : rose.delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              ))}
            </div>
          </motion.div>

          {/* Right Curtain */}
          <motion.div
            className="curtain-half curtain-right"
            initial={{ x: '0%' }}
            animate={{ x: isParting ? '106%' : '0%' }}
            transition={{
              duration: prefersReducedMotion ? 0.28 : 1.08,
              ease: [0.65, 0, 0.35, 1],
            }}
          >
            <motion.div
              className="curtain-soft-fill"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: prefersReducedMotion ? 0.2 : 1.0, delay: 0.25 }}
            />
            <div className="curtain-inner">
              {roses.map((rose) => (
                <motion.img
                  key={`r-${rose.id}`}
                  src={rose.src}
                  alt=""
                  aria-hidden="true"
                  className="rose-tile-img"
                  style={{
                    left: `${rose.x}%`,
                    top: `${rose.y}%`,
                    width: rose.size,
                    height: rose.size,
                  }}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0, scale: 0.92 }
                      : { opacity: 0, scale: 0.18, y: -24, rotate: rose.rotate + 24 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0, rotate: rose.rotate }}
                  transition={{
                    duration: prefersReducedMotion ? 0.18 : 0.48,
                    delay: prefersReducedMotion ? 0 : rose.delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              ))}
            </div>
          </motion.div>
        </>
      )}
    </div>
  );
}
