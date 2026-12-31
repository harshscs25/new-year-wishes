import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function MusicToggle({ isMuted, hasError, onToggle }) {
  if (hasError) {
    return null;
  }

  return (
    <button
      type="button"
      className="music-toggle"
      onClick={onToggle}
      aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
      title={isMuted ? 'Unmute music' : 'Mute music'}
    >
      {isMuted ? (
        <VolumeX size={18} strokeWidth={1.7} />
      ) : (
        <Volume2 size={18} strokeWidth={1.7} />
      )}
    </button>
  );
}
