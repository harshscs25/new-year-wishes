import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { siteConfig } from './config/siteConfig.js';
import RoseWall from './components/RoseWall.jsx';
import Welcome from './components/Welcome.jsx';
import Passkey from './components/Passkey.jsx';
import RoseLoader from './components/RoseLoader.jsx';
import PhotoCollage from './components/PhotoCollage.jsx';
import PhotoModal from './components/PhotoModal.jsx';
import LoveLetter from './components/LoveLetter.jsx';
import Ending from './components/Ending.jsx';
import MusicToggle from './components/MusicToggle.jsx';

/**
 * Stages:
 * 'rosewall' -> Stage 1 (renders Welcome behind it as curtains part)
 * 'welcome'  -> Stage 2 & 3 (Welcome scroll + Lock trigger)
 * 'loading'  -> Rotating rose circle transition (~2s)
 * 'memories' -> Stage 5, 6 & 7 (Polaroid collage, Love letter, Ending)
 */
export default function App() {
  const [stage, setStage] = useState('rosewall');
  const [passkeyOpen, setPasskeyOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  // Persistent background audio across all stages
  const audioRef = useRef(null);
  const [isMuted, setIsMuted] = useState(false);
  const [audioMissing, setAudioMissing] = useState(false);

  useEffect(() => {
    const audio = new Audio(siteConfig.music);
    audio.loop = true;
    audio.volume = 0.45;
    audio.preload = 'auto';

    const handleError = () => {
      setAudioMissing(true);
    };

    audio.addEventListener('error', handleError);
    audioRef.current = audio;

    return () => {
      audio.removeEventListener('error', handleError);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const startMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || audioMissing) return;
    audio.muted = false;
    setIsMuted(false);
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Silently ignore missing file or browser autoplay restriction
      });
    }
  }, [audioMissing]);

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || audioMissing) return;

    if (audio.paused) {
      audio.muted = false;
      setIsMuted(false);
      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {});
      }
      return;
    }

    const nextMuted = !audio.muted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
  }, [audioMissing]);

  const handleRoseWallDone = useCallback(() => {
    setStage('welcome');
  }, []);

  const handleOpenLock = useCallback(() => {
    setPasskeyOpen(true);
  }, []);

  const handlePasskeySuccess = useCallback(() => {
    setPasskeyOpen(false);
    setStage('loading');
  }, []);

  const handleLoaderDone = useCallback(() => {
    setStage('memories');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleBackToWelcome = useCallback(() => {
    setSelectedPhoto(null);
    setStage('welcome');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <div className="paper-grain" aria-hidden="true" />

        {/* Stage 2 & 3 stay mounted under the parting rose curtains */}
        {(stage === 'rosewall' || stage === 'welcome') && (
          <Welcome onOpenLock={handleOpenLock} />
        )}

        {/* Stage 1: Rose Wall Curtain Overlay */}
        {stage === 'rosewall' && (
          <RoseWall
            onStartMusic={startMusic}
            onComplete={handleRoseWallDone}
          />
        )}

        {/* Stage 4: Passkey Modal */}
        <Passkey
          isOpen={passkeyOpen}
          onClose={() => setPasskeyOpen(false)}
          onSuccess={handlePasskeySuccess}
        />

        {/* Rotating Rose Circle Loader */}
        <AnimatePresence>
          {stage === 'loading' && (
            <RoseLoader onComplete={handleLoaderDone} />
          )}
        </AnimatePresence>

        {/* Stage 5, 6 & 7: Memories Collage, Love Letter & Ending */}
        {stage === 'memories' && (
          <main className="memories-page">
            <button
              type="button"
              className="back-btn"
              onClick={handleBackToWelcome}
              aria-label="Go back"
            >
              <ArrowLeft size={16} strokeWidth={1.8} />
              <span>{siteConfig.backButtonLabel}</span>
            </button>

            <PhotoCollage onSelectPhoto={setSelectedPhoto} />
            <LoveLetter />
            <Ending />

            <PhotoModal
              photo={selectedPhoto}
              onClose={() => setSelectedPhoto(null)}
            />
          </main>
        )}

        <MusicToggle
          isMuted={isMuted}
          hasError={audioMissing}
          onToggle={toggleMusic}
        />
      </div>
    </MotionConfig>
  );
}
