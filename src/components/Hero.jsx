import React from "react";
import "../styles/Hero.css";

/**
 * Hero Component
 * Displays the main title and subtitle with animated heart
 */
const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          Happy Chocolate Day <span className="heart-emoji">💝</span>
        </h1>
        <p className="hero-subtitle">A small surprise, just for you</p>
      </div>
    </section>
  );
};

export default Hero;
