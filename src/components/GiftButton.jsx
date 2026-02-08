import React from 'react';
import '../styles/GiftButton.css';

/**
 * GiftButton Component
 * Interactive button that reveals hidden content and starts music
 */
const GiftButton = ({ onClick, isRevealed }) => {
  return (
    <div className="gift-button-container">
      {!isRevealed && (
        <button className="gift-button" onClick={onClick}>
          Open Your Chocolate Gift 🎁
        </button>
      )}
    </div>
  );
};

export default GiftButton;
