import React, { useState } from 'react';
import Hero from './components/Hero';
import Apology from './components/Apology';
import Chocolates from './components/Chocolates';
import Message from './components/Message';
import GiftButton from './components/GiftButton';
import MusicPlayer from './components/MusicPlayer';
import Footer from './components/Footer';
import './App.css';

/**
 * Main App Component
 * Orchestrates all sections and manages state for gift reveal and music playback
 */
function App() {
  // State to track if the gift has been revealed
  const [isRevealed, setIsRevealed] = useState(false);
  // State to track music playback
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  /**
   * Handle gift button click
   * Reveals hidden content (music player will appear, but user must click it)
   */
  const handleGiftClick = () => {
    setIsRevealed(true);
    // Don't autoplay - let user click the music button manually
    // This avoids browser autoplay restrictions
  };

  /**
   * Toggle music playback
   */
  const toggleMusic = () => {
    setIsMusicPlaying(!isMusicPlaying);
  };

  return (
    <div className="app">
      {/* Main content container with card layout */}
      <div className="container">
        {/* Hero section - always visible */}
        <Hero />

        {/* Gift button - hidden after click */}
        <GiftButton onClick={handleGiftClick} isRevealed={isRevealed} />

        {/* Content revealed after button click */}
        {isRevealed && (
          <div className="revealed-content">
            <Apology />
            <Chocolates />
            <Message />
          </div>
        )}

        {/* Footer - always visible */}
        <Footer />
      </div>

      {/* Music player - appears after gift is revealed */}
      {isRevealed && (
        <MusicPlayer isPlaying={isMusicPlaying} onToggle={toggleMusic} />
      )}
    </div>
  );
}

export default App;
