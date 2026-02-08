import React, { useState, useRef, useEffect } from 'react';
import '../styles/MusicPlayer.css';

/**
 * MusicPlayer Component
 * Handles background music playback with play/pause controls
 * Music fades in smoothly when played
 */
const MusicPlayer = ({ isPlaying, onToggle }) => {
  const audioRef = useRef(null);
  const [volume, setVolume] = useState(0);
  const [error, setError] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Multiple music sources as fallbacks
  const musicSources = [
    'https://www.bensound.com/bensound-music/bensound-romantic.mp3',
    'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    '/music/romantic-music.mp3'
  ];

  // Handle audio loaded
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      const handleCanPlay = () => {
        setIsLoaded(true);
        setError(null);
        console.log('Audio loaded successfully!');
      };

      const handleError = (e) => {
        console.error('Audio error:', e);
        setError('Failed to load music');
      };

      audio.addEventListener('canplay', handleCanPlay);
      audio.addEventListener('error', handleError);

      return () => {
        audio.removeEventListener('canplay', handleCanPlay);
        audio.removeEventListener('error', handleError);
      };
    }
  }, []);

  // Handle play/pause and volume fade-in effect
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      if (isPlaying) {
        // Set initial volume
        audio.volume = 0;
        
        // Start playing
        const playPromise = audio.play();
        
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              console.log('Playback started successfully!');
              setError(null);
              
              // Fade in volume over 2 seconds
              let currentVolume = 0;
              const fadeInterval = setInterval(() => {
                if (currentVolume < 0.7 && audio) {
                  currentVolume += 0.05;
                  audio.volume = Math.min(currentVolume, 0.7);
                  setVolume(currentVolume);
                } else {
                  clearInterval(fadeInterval);
                }
              }, 100);

              return () => clearInterval(fadeInterval);
            })
            .catch(err => {
              console.error('Playback failed:', err);
              setError('Click the play button to start music');
            });
        }
      } else {
        // Pause and reset volume
        audio.pause();
        audio.volume = 0;
        setVolume(0);
      }
    }
  }, [isPlaying]);

  return (
    <div className="music-player">
      {/* Audio element with multiple sources */}
      <audio 
        ref={audioRef} 
        loop
        preload="auto"
      >
        {musicSources.map((src, index) => (
          <source key={index} src={src} type="audio/mpeg" />
        ))}
        Your browser does not support the audio element.
      </audio>

      {/* Music control button */}
      <button 
        className={`music-button ${isPlaying ? 'playing' : ''}`}
        onClick={onToggle}
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
        title={error || (isPlaying ? 'Pause music' : 'Play music')}
      >
        <span className="music-icon">{isPlaying ? '⏸️' : '▶️'}</span>
        <span className="music-status">
          {error ? 'Click to Play' : (isPlaying ? 'Playing...' : 'Play Music')}
        </span>
      </button>

      {/* Debug info (remove in production) */}
      {error && (
        <div style={{
          position: 'fixed',
          bottom: '90px',
          right: '30px',
          background: 'rgba(255,255,255,0.9)',
          color: '#333',
          padding: '10px',
          borderRadius: '8px',
          fontSize: '12px',
          maxWidth: '200px'
        }}>
          {error}
        </div>
      )}
    </div>
  );
};

export default MusicPlayer;
