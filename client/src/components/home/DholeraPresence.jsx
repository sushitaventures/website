import React from 'react';
import { Link } from 'react-router-dom';
import { SplitText } from '../common/SplitText.jsx';
import './DholeraPresence.css';

// Reuses BusinessPerspective's typography/button classes (perspective-*) for a consistent look.
export const DholeraPresence = () => (
  <section id="dholera-section" className="dholera-root" aria-label="Sushita Ventures in Dholera Smart City">
    <div className="perspective-container">
      <div className="perspective-content-col">
        <SplitText tag="h2" type="words" animation="3d-flip" className="perspective-heading" start="top 85%">
          Sushita Ventures – A Growing Presence in Dholera Smart City
        </SplitText>
        <p className="perspective-sub">Be a Part of Dholera's Growth Story!</p>
        <p className="perspective-p">
          Sushita Ventures is proud to establish its presence in Dholera Smart City, Gujarat – one of India's most
          promising destinations for future industrial, commercial and infrastructure development.
        </p>
        <p className="perspective-p">
          With a vision to be part of Dholera's growth journey, we are exploring opportunities and strengthening our
          presence in this emerging development hub.
        </p>
        <p className="perspective-p">
          Dholera represents a new horizon of possibilities, and Sushita Ventures is committed to being part of this
          exciting transformation.
        </p>
        <p className="dholera-tagline">Discover Dholera. Explore Opportunities. Connect with Sushita Ventures.</p>
        <p className="perspective-p">Your journey towards tomorrow's opportunities begins here!</p>
        <Link to="/contact/" className="perspective-btn">
          Connect With Us
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
      </div>

      <picture className="dholera-banner">
        <source srcSet="/images/home/dholera-smart-city-800.webp 800w, /images/home/dholera-smart-city.webp 1672w" sizes="(max-width: 900px) 100vw, 50vw" type="image/webp" />
        <img
          src="/images/home/dholera-smart-city.jpg"
          width="1672"
          height="941"
          alt="Sushita Ventures – a growing presence in Dholera Smart City, Gujarat: be part of Dholera's growth story"
          loading="lazy"
        />
      </picture>
    </div>
  </section>
);
