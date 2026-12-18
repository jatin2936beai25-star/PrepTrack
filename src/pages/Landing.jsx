import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/common/Card';
import { useTheme } from '../context/ThemeContext';
import './Landing.css';

const features = [
  {
    title: '💻 DSA Tracker',
    path: '/dsa',
    desc: 'Track topics across Arrays, Trees, Graphs, and DP with live progress.',
  },
  {
    title: '⚡ Coding Practice IDE',
    path: '/practice',
    desc: 'Solve LeetCode-style DSA problems in a Monaco editor with live test cases.',
  },
  {
    title: '🧠 Aptitude Mastery',
    path: '/aptitude',
    desc: 'Quant, Logical, and Verbal modules for placement screening tests.',
  },
  {
    title: '🗺️ Structured Roadmap',
    path: '/roadmap',
    desc: 'Tailored placement preparation roadmaps with daily milestones.',
  },
];

function Landing() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="landing">
      <div className="landing-container">
        <header className="landing-header">
          <Link to="/" className="landing-brand">
            <span className="landing-brand-icon" aria-hidden="true">⚡</span>
            <span>PrepTrack</span>
            <span className="landing-pro-badge">PRO</span>
          </Link>

          <div className="landing-header-actions">
            <button
              type="button"
              onClick={toggleTheme}
              className="landing-theme-btn"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? '🌙' : '☀️'}
            </button>
            <Link to="/dashboard" className="btn btn-secondary">
              Open Dashboard →
            </Link>
          </div>
        </header>

        <section className="landing-hero">
          <span className="landing-pill">🚀 Centralized Placement Prep Workspace</span>

          <h1 className="landing-title">
            Plan. Prepare. <span className="landing-title-accent">Get Placed.</span>
          </h1>

          <p className="landing-desc">
            A unified placement preparation dashboard for college students — master DSA sheets,
            code in the built-in IDE, sharpen aptitude, and stay consistent with daily goals.
          </p>

          <div className="landing-cta-row">
            <Link to="/dashboard" className="btn landing-cta-primary">
              Get Started — View Dashboard →
            </Link>
            <Link to="/practice" className="btn btn-secondary landing-cta-secondary">
              Open Coding Practice
            </Link>
          </div>
        </section>

        <section className="landing-grid" aria-label="Platform modules">
          {features.map((f) => (
            <div key={f.path} className="landing-card-wrap">
              <Card title={f.title} subtitle={f.desc}>
                <Link to={f.path} className="landing-link">
                  Open module →
                </Link>
              </Card>
            </div>
          ))}
        </section>

        <footer className="landing-footer">
          PrepTrack — Built for focused DSA, Aptitude, and Interview Preparation.
        </footer>
      </div>
    </div>
  );
}

export default Landing;
