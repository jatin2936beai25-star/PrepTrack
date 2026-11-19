import React, { useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useAuth } from '../../context/AuthContext';
import {
  selectDsaCategories,
  selectDsaSummary,
  toggleDsaTopic,
} from '../../redux/slices/progressSlice';
import './DsaTracker.css';

function DsaTracker() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated } = useAuth();

  const categories = useSelector(selectDsaCategories);
  const summary = useSelector(selectDsaSummary);

  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('all'); // 'all' | 'company' | 'pattern' | 'frequency'
  const [viewMode, setViewMode] = useState('table'); // 'table' | 'categories'

  // Flatten all problems from all categories and sort matching the TUF+ screenshot
  // 1. POTD first (Clone Graph)
  // 2. Ordered by problem number (1, 2, 3, 4, 5, 6, 7, 8, ...)
  const allProblems = useMemo(() => {
    const list = categories.flatMap((cat) =>
      cat.topics.map((top) => ({
        ...top,
        categoryId: cat.id,
        categoryName: cat.name,
      }))
    );

    return list.sort((a, b) => {
      if (a.isPotd && !b.isPotd) return -1;
      if (!a.isPotd && b.isPotd) return 1;
      return (a.num || 999) - (b.num || 999);
    });
  }, [categories]);

  // Filter problems by search term and filter chip
  const filteredProblems = useMemo(() => {
    return allProblems.filter((p) => {
      const matchesSearch =
        p.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.categoryName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (p.tags && p.tags.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase())));

      if (!matchesSearch) return false;

      if (activeFilter === 'company') return Boolean(p.company);
      if (activeFilter === 'pattern') return Boolean(p.tags && p.tags.length > 1);
      if (activeFilter === 'frequency') return p.difficulty === 'Core' || p.isPotd;

      return true;
    });
  }, [allProblems, searchTerm, activeFilter]);

  const handleToggle = (categoryId, topicId) => {
    dispatch(toggleDsaTopic({ categoryId, topicId }));
  };

  const basicSolved = summary.basic?.solved || 0;
  const coreSolved = summary.core?.solved || 0;
  const proSolved = summary.pro?.solved || 0;

  return (
    <div className="dsa-page">
      {/* ──────────────────────────────────────────────────────────
          HERO SECTION: Title & Your Progress Panel (TUF+ Replica)
      ────────────────────────────────────────────────────────── */}
      <div className="dsa-hero">
        <div className="dsa-hero-left">
          <h1 className="dsa-hero-title">DSA Practice Set</h1>
          <p className="dsa-hero-desc">
            Build your problem-solving skills with DSA practice organised by topic, pattern, and company.
            Work through different approaches, revisit challenging problems, and prepare for coding interviews.
          </p>

          {/* Quick Filter Chips */}
          <div className="dsa-filter-chips">
            <button
              type="button"
              className={`dsa-chip ${activeFilter === 'company' ? 'active' : ''}`}
              onClick={() => setActiveFilter(activeFilter === 'company' ? 'all' : 'company')}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="3" y1="9" x2="21" y2="9"></line>
                <line x1="9" y1="21" x2="9" y2="9"></line>
              </svg>
              <span>Company Asked</span>
            </button>

            <button
              type="button"
              className={`dsa-chip ${activeFilter === 'pattern' ? 'active' : ''}`}
              onClick={() => setActiveFilter(activeFilter === 'pattern' ? 'all' : 'pattern')}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7"></rect>
                <rect x="14" y="3" width="7" height="7"></rect>
                <rect x="14" y="14" width="7" height="7"></rect>
                <rect x="3" y="14" width="7" height="7"></rect>
              </svg>
              <span>Pattern Based</span>
            </button>

            <button
              type="button"
              className={`dsa-chip ${activeFilter === 'frequency' ? 'active' : ''}`}
              onClick={() => setActiveFilter(activeFilter === 'frequency' ? 'all' : 'frequency')}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
              </svg>
              <span>Asked Frequency</span>
            </button>
          </div>
        </div>

        {/* Top Right Progress Panel (Exact Replica of Reference UI) */}
        <div className="dsa-progress-panel">
          <div className="dsa-progress-header">
            <span>Your Progress</span>
          </div>

          <div className="dsa-progress-main">
            <span className="dsa-progress-pct">{summary.percentage}%</span>
            <div className="dsa-progress-meta-col">
              <span className="dsa-progress-sub">
                {summary.solved} / 1457 problems solved
              </span>
            </div>
            <div className="dsa-lock-badge" title="TUF+ Progress Tracker">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#3b82f6">
                <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
              </svg>
            </div>
          </div>

          <div className="dsa-bar-track">
            <div
              className="dsa-bar-fill"
              style={{ width: `${Math.max(summary.percentage, 3)}%` }}
            ></div>
          </div>

          <div className="dsa-progress-auth-status">
            {isAuthenticated ? (
              <span className="dsa-sync-ok">
                <span className="dsa-green-dot"></span> Synced live to Redux Store
              </span>
            ) : (
              <Link to="/login" className="dsa-login-link">
                Log in/Sign up to track your progress
              </Link>
            )}
          </div>

          {/* 3 Difficulty Columns (Basic / Core / Pro) */}
          <div className="dsa-breakdown-row">
            <div className="dsa-diff-col">
              <div className="dsa-diff-col-meta">
                <span className="dsa-diff-lbl">Basic</span>
                <span className="dsa-diff-cnt">{basicSolved} / 219</span>
              </div>
              <div className="dsa-diff-bar-track">
                <div
                  className="dsa-diff-bar-fill basic"
                  style={{ width: `${(basicSolved / 5) * 100}%` }}
                ></div>
              </div>
            </div>

            <div className="dsa-diff-col">
              <div className="dsa-diff-col-meta">
                <span className="dsa-diff-lbl">Core</span>
                <span className="dsa-diff-cnt">{coreSolved} / 847</span>
              </div>
              <div className="dsa-diff-bar-track">
                <div
                  className="dsa-diff-bar-fill core"
                  style={{ width: `${(coreSolved / 15) * 100}%` }}
                ></div>
              </div>
            </div>

            <div className="dsa-diff-col">
              <div className="dsa-diff-col-meta">
                <span className="dsa-diff-lbl">Pro</span>
                <span className="dsa-diff-cnt">{proSolved} / 391</span>
              </div>
              <div className="dsa-diff-bar-track">
                <div
                  className="dsa-diff-bar-fill pro"
                  style={{ width: `${(proSolved / 3) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ──────────────────────────────────────────────────────────
          SEARCH & CONTROLS ROW
      ────────────────────────────────────────────────────────── */}
      <div className="dsa-controls-row">
        <div className="dsa-search-box">
          <svg className="dsa-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input
            type="text"
            className="dsa-search-input"
            placeholder="Search problems"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button
              type="button"
              className="dsa-search-clear"
              onClick={() => setSearchTerm('')}
              title="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        <div className="dsa-controls-right">
          <span className="dsa-counter">
            1,457 problems
          </span>

          <div className="dsa-view-toggle">
            <button
              type="button"
              className={`dsa-toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
              onClick={() => setViewMode('table')}
              title="Table View (TUF+ style)"
            >
              ☰ Table
            </button>
            <button
              type="button"
              className={`dsa-toggle-btn ${viewMode === 'categories' ? 'active' : ''}`}
              onClick={() => setViewMode('categories')}
              title="Category Cards View"
            >
              ⊞ Categories
            </button>
          </div>
        </div>
      </div>

      {/* ──────────────────────────────────────────────────────────
          MAIN VIEW: TUF+ BORDERLESS DATA TABLE
      ────────────────────────────────────────────────────────── */}
      {viewMode === 'table' ? (
        <div className="dsa-table-container">
          <table className="dsa-table">
            <thead>
              <tr>
                <th style={{ width: '44%' }}>Problem</th>
                <th style={{ width: '16%' }}>Difficulty</th>
                <th style={{ width: '15%' }}>Companies</th>
                <th style={{ width: '25%' }}>Topics</th>
              </tr>
            </thead>
            <tbody>
              {filteredProblems.length === 0 ? (
                <tr>
                  <td colSpan="4" className="dsa-empty-cell">
                    No problems match your search criteria.
                  </td>
                </tr>
              ) : (
                filteredProblems.map((prob) => {
                  const difficultyClass = (prob.difficulty || 'basic').toLowerCase();
                  const mainTag = prob.tags?.[0] || prob.categoryName;
                  const extraTagsCount = (prob.tags?.length || 1) - 1;

                  return (
                    <tr key={`${prob.categoryId}-${prob.id}`} className={prob.done ? 'row-done' : ''}>
                      {/* Problem Column with Custom Circle Checkbox */}
                      <td>
                        <div
                          className="dsa-prob-wrapper"
                          onClick={() => handleToggle(prob.categoryId, prob.id)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              handleToggle(prob.categoryId, prob.id);
                            }
                          }}
                        >
                          <div className={`dsa-circle-check ${prob.done ? 'checked' : ''}`}>
                            {prob.done ? (
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12"></polyline>
                              </svg>
                            ) : (
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="9"></circle>
                              </svg>
                            )}
                          </div>

                          <span className="dsa-prob-title">
                            {prob.num ? `${prob.num}. ` : ''}{prob.label}
                          </span>

                          {prob.isPotd && (
                            <span className="dsa-potd-badge">&lt;&gt; POTD</span>
                          )}
                        </div>
                      </td>

                      {/* Difficulty Column (Basic, Core, Pro) */}
                      <td>
                        <span className={`dsa-diff-badge ${difficultyClass}`}>
                          {prob.difficulty || 'Basic'}
                        </span>
                      </td>

                      {/* Companies Column with Blue Lock or Tag */}
                      <td>
                        <span className="dsa-company-lock" title={prob.company ? `Company: ${prob.company}` : 'Company Asked'}>
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="#3b82f6">
                            <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
                          </svg>
                        </span>
                      </td>

                      {/* Topics Column */}
                      <td>
                        <div className="dsa-topic-group">
                          <span className="dsa-topic-pill">{mainTag}</span>
                          {extraTagsCount > 0 && (
                            <span className="dsa-topic-extra">+{extraTagsCount} more</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      ) : (
        /* Alternative: Category Modules Grid */
        <div className="grid-cards">
          {categories.map((category) => {
            const catTotal = category.topics.length;
            const catSolved = category.topics.filter((t) => t.done).length;
            const catPct = catTotal > 0 ? Math.round((catSolved / catTotal) * 100) : 0;

            return (
              <div
                key={category.id}
                className="card card-clickable"
                onClick={() => navigate(`/dsa/${category.id}`)}
              >
                <div className="card-header">
                  <div>
                    <h3 className="card-title">{category.name}</h3>
                    <p className="card-subtitle">{catSolved} / {catTotal} Solved</p>
                  </div>
                  <span className={`badge ${catPct === 100 ? 'badge-success' : catPct > 0 ? 'badge-warning' : 'badge-default'}`}>
                    {catPct}%
                  </span>
                </div>
                <div style={{ marginTop: '12px' }}>
                  <div className="progress-bar-track">
                    <div
                      className="progress-bar-fill"
                      style={{
                        width: `${catPct}%`,
                        backgroundColor: catPct === 100 ? 'var(--color-success)' : 'var(--color-primary)',
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default DsaTracker;
