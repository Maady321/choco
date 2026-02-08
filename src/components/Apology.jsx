import React from 'react';
import '../styles/Apology.css';

/**
 * Apology Component
 * Displays the heartfelt apology message
 */
const Apology = () => {
  return (
    <section className="apology">
      <div className="apology-content">
        <p className="apology-text">
          I'm sorry I couldn't give you real chocolate today.
        </p>
        <p className="apology-text">
          Not because I forgot.
        </p>
        <p className="apology-text">
          Because I didn't get the chance.
        </p>
        <p className="apology-text emphasis">
          So I made this for you instead.
        </p>
      </div>
    </section>
  );
};

export default Apology;
