import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, logout, user } = useAuth();

  const [platformsOpen, setPlatformsOpen] = useState(true);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isDsaActive = location.pathname.startsWith('/dsa');
  const isPracticeActive = location.pathname.startsWith('/practice');
  const isAptitudeActive = location.pathname.startsWith('/aptitude');

  return (
    <aside className="sidebar" aria-label="Main application sidebar">
      <div className="sidebar-top">


        {/* Primary Navigation List */}
        <nav className="sidebar-nav" aria-label="Primary navigation">
          {/* 1. Dashboard */}
          <NavLink
            to="/dashboard"
            className={({ isActive }) => `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`}
            title="Dashboard Overview"
          >
            <span className="sidebar-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7"></rect>
                <rect x="14" y="3" width="7" height="7"></rect>
                <rect x="14" y="14" width="7" height="7"></rect>
                <rect x="3" y="14" width="7" height="7"></rect>
              </svg>
            </span>
            <span className="sidebar-label">Dashboard</span>
          </NavLink>

          {/* 2. DSA Practice Sheet */}
          <NavLink
            to="/dsa"
            className={() => `sidebar-link ${isDsaActive ? 'sidebar-link-active' : ''}`}
            title="DSA Practice Set"
          >
            <span className="sidebar-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6"></polyline>
                <polyline points="8 6 2 12 8 18"></polyline>
              </svg>
            </span>
            <span className="sidebar-label">DSA Sheet</span>
            <span style={{ fontSize: '0.7rem', color: '#10B981', background: 'rgba(16, 185, 129, 0.12)', padding: '1px 6px', borderRadius: '4px', fontWeight: 700 }}>
              HOT
            </span>
          </NavLink>

          {/* 2b. Coding Practice IDE */}
          <NavLink
            to="/practice"
            className={() => `sidebar-link ${isPracticeActive ? 'sidebar-link-active' : ''}`}
            title="Solve Coding Questions in IDE"
          >
            <span className="sidebar-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                <line x1="8" y1="21" x2="16" y2="21"></line>
                <line x1="12" y1="17" x2="12" y2="21"></line>
              </svg>
            </span>
            <span className="sidebar-label">Practice</span>
            <span style={{ fontSize: '0.7rem', color: '#6366F1', background: 'rgba(99, 102, 241, 0.15)', padding: '1px 6px', borderRadius: '4px', fontWeight: 700 }}>
              IDE
            </span>
          </NavLink>

          {/* 3. Aptitude Tracker */}
          <NavLink
            to="/aptitude"
            className={() => `sidebar-link ${isAptitudeActive ? 'sidebar-link-active' : ''}`}
            title="Aptitude & Screening Practice"
          >
            <span className="sidebar-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2a9 9 0 0 1 9 9c0 3.6-2.1 6.8-5.3 8.2l-.7 2.8H9l-.7-2.8A9.01 9.01 0 0 1 3 11a9 9 0 0 1 9-9z"></path>
                <path d="M9 18h6"></path>
                <path d="M10 22h4"></path>
              </svg>
            </span>
            <span className="sidebar-label">Aptitude</span>
          </NavLink>

          {/* 4. Placement Roadmaps */}
          <NavLink
            to="/roadmap"
            className={({ isActive }) => `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`}
            title="Placement Roadmaps & Planly"
          >
            <span className="sidebar-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"></polygon>
                <line x1="9" y1="3" x2="9" y2="18"></line>
                <line x1="15" y1="6" x2="15" y2="21"></line>
              </svg>
            </span>
            <span className="sidebar-label">Roadmaps</span>
          </NavLink>

          {/* 5. Platforms Collapsible Group */}
          <div style={{ marginTop: '8px' }}>
            <button
              type="button"
              className="sidebar-nested-header"
              onClick={() => setPlatformsOpen(!platformsOpen)}
              aria-expanded={platformsOpen}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span className="sidebar-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="2" y1="12" x2="22" y2="12"></line>
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                  </svg>
                </span>
                <span>Platforms</span>
              </div>
              <span style={{ fontSize: '0.75rem', opacity: 0.6 }}>{platformsOpen ? '▾' : '▸'}</span>
            </button>

            {platformsOpen && (
              <div className="sidebar-subnav">
                <NavLink
                  to="/platforms/leetcode"
                  className={({ isActive }) => `sidebar-sublink ${isActive ? 'sidebar-link-active' : ''}`}
                  title="LeetCode Integration"
                >
                  <span style={{ fontSize: '0.82rem' }}>🟧</span>
                  <span style={{ flex: 1 }}>LeetCode</span>
                  <span className="sidebar-soon-tag">Soon</span>
                </NavLink>

                <NavLink
                  to="/platforms/codeforces"
                  className={({ isActive }) => `sidebar-sublink ${isActive ? 'sidebar-link-active' : ''}`}
                  title="Codeforces Integration"
                >
                  <span style={{ fontSize: '0.82rem' }}>⚔️</span>
                  <span style={{ flex: 1 }}>Codeforces</span>
                  <span className="sidebar-soon-tag">Soon</span>
                </NavLink>

                <NavLink
                  to="/platforms/geeksforgeeks"
                  className={({ isActive }) => `sidebar-sublink ${isActive ? 'sidebar-link-active' : ''}`}
                  title="GeeksforGeeks Integration"
                >
                  <span style={{ fontSize: '0.82rem' }}>🟢</span>
                  <span style={{ flex: 1 }}>GeeksforGeeks</span>
                  <span className="sidebar-soon-tag">Soon</span>
                </NavLink>
              </div>
            )}
          </div>

          <div style={{ height: '1px', background: 'var(--color-border-subtle)', margin: '10px 0' }} />

          {/* 6. Daily Goals */}
          <NavLink
            to="/goals"
            className={({ isActive }) => `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`}
            title="Daily Goals & Targets"
          >
            <span className="sidebar-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <circle cx="12" cy="12" r="6"></circle>
                <circle cx="12" cy="12" r="2"></circle>
              </svg>
            </span>
            <span className="sidebar-label">Daily Goals</span>
          </NavLink>

          {/* 7. Streak Heatmap */}
          <NavLink
            to="/streak"
            className={({ isActive }) => `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`}
            title="Streak & Study Discipline"
          >
            <span className="sidebar-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path>
              </svg>
            </span>
            <span className="sidebar-label">Streak Heatmap</span>
          </NavLink>

          {/* 8. Profile */}
          <NavLink
            to="/profile"
            className={({ isActive }) => `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`}
            title="Student Profile"
          >
            <span className="sidebar-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </span>
            <span className="sidebar-label">Profile</span>
          </NavLink>

          {/* 9. Settings */}
          <NavLink
            to="/settings"
            className={({ isActive }) => `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`}
            title="Settings & Preferences"
          >
            <span className="sidebar-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3"></circle>
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
              </svg>
            </span>
            <span className="sidebar-label">Settings</span>
          </NavLink>
        </nav>
      </div>

      {/* Bottom Footer Section */}
      <div className="sidebar-bottom">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 6px', fontSize: '0.78rem', color: 'var(--color-text-subtle)' }}>
          <span>Campus SDE v2.4</span>
          <span style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Active</span>
        </div>

        {isAuthenticated ? (
          <button
            type="button"
            className="sidebar-auth-btn"
            onClick={handleLogout}
            aria-label="Log out of PrepTrack"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
            <span>Logout ({user?.name ? user.name.split(' ')[0] : 'Student'})</span>
          </button>
        ) : (
          <NavLink to="/login" className="sidebar-auth-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
              <polyline points="10 17 15 12 10 7"></polyline>
              <line x1="15" y1="12" x2="3" y2="12"></line>
            </svg>
            <span>Log in / Sign up</span>
          </NavLink>
        )}
      </div>
    </aside>
  );
}

export default Sidebar;
