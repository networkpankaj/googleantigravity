import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ParticleBackground from './components/ParticleBackground';
import ExperienceLiftoff from './components/ExperienceLiftoff';
import './index.css';

function App() {
  return (
    <div className="app-container">
      <section className="hero-section-wrapper">
        <ParticleBackground />
        <div className="hero-content-layer">
          <Header />
          <main className="main-hero-content">
            <Hero />
          </main>
        </div>
      </section>
      <ExperienceLiftoff />
    </div>
  );
}

export default App;
