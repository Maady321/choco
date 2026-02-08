import React from 'react';
import '../styles/Chocolates.css';

/**
 * Chocolates Component
 * Displays virtual chocolate cards with hover animations
 * Features a big chocolate followed by smaller chocolate cards
 */
const Chocolates = () => {
  // Array of chocolate emojis for variety
  const chocolates = ['🍫', '🍫', '🍫', '🍫', '🍫', '🍫'];

  return (
    <section className="chocolates">
      <h2 className="chocolates-title">Each one is for you 🍫</h2>
      
      {/* Big featured chocolate */}
      <div className="big-chocolate-container">
        <div className="big-chocolate-card">
          <span className="big-chocolate-emoji">🍫</span>
          <p className="big-chocolate-text">A Special Chocolate Just For You</p>
        </div>
      </div>

      {/* Grid of smaller chocolates */}
      <div className="chocolates-grid">
        {chocolates.map((chocolate, index) => (
          <div key={index} className="chocolate-card">
            <span className="chocolate-emoji">{chocolate}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Chocolates;
