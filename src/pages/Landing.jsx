import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/common/Card';

const features = [
  { title: '💻 DSA Tracker', path: '/dsa', desc: 'Track topics across Arrays, Trees, Graphs, and DP with live progress.' },
  { title: '🧠 Aptitude Mastery', path: '/aptitude', desc: 'Quant, Logical, and Verbal modules for placement screening tests.' },
  { title: '🗺️ Structured Roadmap', path: '/roadmap', desc: 'Tailored placement preparation roadmaps with daily milestones.' },
  { title: '🔥 Daily Discipline', path: '/goals', desc: 'Set daily targets and maintain your preparation streak.' },
];

function Landing() {
  return (
    <div className="landing">
      <header className="landing-header">
        <span className="landing-brand">⚡ PrepTrack</span>
        <Link to="/dashboard" className="btn btn-secondary">Open Dashboard →</Link>
      </header>

      <section className="landing-hero">
        <h1 className="landing-title">
          Plan. Prepare. <span style={{ color: 'var(--color-primary)' }}>Get Placed.</span>
        </h1>
        <p className="landing-desc">
          A centralized placement preparation dashboard for college students — DSA, aptitude, roadmap, and daily goals.
        </p>
        <Link to="/dashboard" className="btn">Get Started — View Dashboard →</Link>
      </section>

      <section className="grid-cards" style={{ marginTop: '32px' }}>
        {features.map((f) => (
          <Card key={f.path} title={f.title} subtitle={f.desc}>
            <Link to={f.path} className="landing-link">Open module →</Link>
          </Card>
        ))}
      </section>
    </div>
  );
}

export default Landing;
