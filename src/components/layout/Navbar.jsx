import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { streak as initialStreak } from '../../data/sampleData';
import './Navbar.css';

function Navbar() {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const userInitials = (user?.name || 'Student')
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <header className="navbar" role="banner" aria-label="PrepTrack application header">
      {/* Left: Brand Identity */}
      <div className="navbar-left">
        <Link to="/dashboard" className="navbar-logo" aria-label="PrepTrack home - go to dashboard">
          <div className="navbar-logo-icon">⚡</div>
          <span className="navbar-brand-name">PrepTrack</span>
          <span className="navbar-pro-badge">PRO</span>
        </Link>
      </div>

      {/* Right: Actions, Streak Flame & Profile Pill */}
      <nav className="navbar-actions" aria-label="User actions">
        {/* Theme Mode Toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          className="navbar-icon-btn"
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? '🌙' : '☀️'}
        </button>

        {/* Daily Streak Flame Pill */}
        <Link
          to="/streak"
          className="navbar-streak-pill"
          aria-label={`Current streak: ${initialStreak.current} days`}
          title="Track preparation streak & consistency"
        >
          <span className="navbar-flame">🔥</span>
          <span className="navbar-streak-count">{initialStreak.current}</span>
          <span className="navbar-streak-label">Days</span>
        </Link>

        {/* High-End Student Profile Pill */}
        <Link
          to="/profile"
          className="navbar-profile-pill"
          aria-label="Go to student profile"
          title="Student Profile & Settings"
        >
          <div className="navbar-avatar">
            {userInitials}
          </div>
          <div className="navbar-user-info">
            <span className="navbar-user-name">{user?.name || 'Jatin Kainth'}</span>
            <span className="navbar-user-role">{user?.targetRole || 'SDE Candidate'}</span>
          </div>
        </Link>
      </nav>
    </header>
  );
}

export default Navbar;
