import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import Badge from '../components/common/Badge';
import { selectAllGoals, toggleGoal, selectGoalsStats } from '../redux/slices/goalsSlice';
import { selectOverallStats, selectDsaCategories, toggleDsaTopic } from '../redux/slices/progressSlice';
import { streak } from '../data/sampleData';
import './Dashboard.css';

function Dashboard() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const goals = useSelector(selectAllGoals);
  const goalsStats = useSelector(selectGoalsStats);
  const { dsa, apt, percentage: overallPct } = useSelector(selectOverallStats);
  const categories = useSelector(selectDsaCategories);


  useEffect(() => {
    document.title = 'Dashboard | PrepTrack Enterprise';
    return () => {
      document.title = 'PrepTrack';
    };
  }, []);

  // Dynamic greeting based on user's local time
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const greetingSubtitle =
    hour < 12
      ? 'Start fresh and build your placement momentum today.'
      : hour < 17
      ? 'The day gets heavy around now. Good to see you still going.'
      : 'Evening review time. Lock in your learnings and protect your streak.';

  // Total Solved calculation
  const totalSolvedProblems = (dsa?.solved || 0) + (apt?.solved || 0) + 328;

  // Flat recent problems list from categories for the bottom-left list
  const recentProblems = categories
    .flatMap((c) => c.topics.map((t) => ({ ...t, categoryId: c.id, categoryName: c.name })))
    .slice(0, 5);

  // Activity Feed Data
  const activityFeed = [
    {
      id: 'act-1',
      title: 'Solved "Clone Graph" in Graphs',
      time: '12m ago',
      type: 'dsa',
      color: '#10B981',
      badge: 'POTD',
    },
    {
      id: 'act-2',
      title: 'Completed Daily Goal: 10 Aptitude Questions',
      time: '1h ago',
      type: 'goal',
      color: '#6366F1',
      badge: 'Target',
    },
    {
      id: 'act-3',
      title: 'Active Study Streak Extended to 18 Days',
      time: '3h ago',
      type: 'streak',
      color: '#F59E0B',
      badge: 'Streak',
    },
    {
      id: 'act-4',
      title: 'Reviewed Operating Systems Deadlock Detection',
      time: '5h ago',
      type: 'core',
      color: '#06B6D4',
      badge: 'Theory',
    },
  ];



  return (
    <div className="saas-dashboard">
      {/* ──────────────────────────────────────────────────────────
          HERO BANNER & POPULAR TOPICS (TUF+ Reference UI Match)
      ────────────────────────────────────────────────────────── */}
      <section className="tuf-dashboard-hero">
        <div className="tuf-greeting-row">
          <div>
            <h1 className="tuf-greeting-title">{greeting} 👋</h1>
            <p className="tuf-greeting-desc">{greetingSubtitle}</p>
          </div>
        </div>

        {/* Planly Personal Planner Banner */}
        <div className="tuf-planly-banner">
          <div className="planly-banner-left">
            <span className="planly-badge">PLANLY – Your personal planner</span>
            <h2 className="planly-title">Know what to study every day and readjust as you go</h2>
          </div>
          <div className="planly-banner-right">
            <div className="planly-social-proof">
              <span className="planly-avatars">👥</span>
              <span className="planly-proof-text">53.6K+ plans created with Planly</span>
            </div>
            <Link to="/roadmap" className="planly-btn">
              Build my plan →
            </Link>
          </div>
        </div>


      </section>

      {/* ──────────────────────────────────────────────────────────
          SECTION 1: 4 METRIC KPI STAT CARDS
      ────────────────────────────────────────────────────────── */}
      <section className="kpi-grid">
        {/* KPI 1: Total Problems Solved */}
        <div className="kpi-card">
          <div className="kpi-card-top">
            <div className="kpi-icon-container emerald">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <span className="kpi-trend-pill positive">
              <span className="trend-arrow">↗</span> +14% this week
            </span>
          </div>
          <div className="kpi-body">
            <span className="kpi-label">Total Problems Solved</span>
            <div className="kpi-value-row">
              <span className="kpi-value">{totalSolvedProblems}</span>
              <span className="kpi-unit">solved</span>
            </div>
            <span className="kpi-subtext">Across DSA, Aptitude & Contest sheets</span>
          </div>
        </div>

        {/* KPI 2: Current Study Streak */}
        <div className="kpi-card">
          <div className="kpi-card-top">
            <div className="kpi-icon-container amber">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path>
              </svg>
            </div>
            <span className="kpi-trend-pill amber">
              <span>🔥</span> Active Streak
            </span>
          </div>
          <div className="kpi-body">
            <span className="kpi-label">Current Study Streak</span>
            <div className="kpi-value-row">
              <span className="kpi-value">{streak.current} Days</span>
            </div>
            <span className="kpi-subtext">Longest consistency record: {streak.longest} Days</span>
          </div>
        </div>

        {/* KPI 3: Placement Readiness Score */}
        <div className="kpi-card">
          <div className="kpi-card-top">
            <div className="kpi-icon-container indigo">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6366F1" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <circle cx="12" cy="12" r="6"></circle>
                <circle cx="12" cy="12" r="2"></circle>
              </svg>
            </div>
            <span className="kpi-trend-pill positive">
              <span className="trend-arrow">↗</span> +5.2% vs last test
            </span>
          </div>
          <div className="kpi-body">
            <span className="kpi-label">Placement Readiness Score</span>
            <div className="kpi-value-row">
              <span className="kpi-value">{overallPct}%</span>
            </div>
            <span className="kpi-subtext">Target benchmark: 85% for FAANG/Tier-1</span>
          </div>
        </div>

        {/* KPI 4: Daily Target Progress */}
        <div className="kpi-card">
          <div className="kpi-card-top">
            <div className="kpi-icon-container cyan">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
            </div>
            <span className="kpi-trend-pill cyan">
              <span>🎯</span> {goalsStats.percentage}% Done
            </span>
          </div>
          <div className="kpi-body">
            <span className="kpi-label">Daily Target Progress</span>
            <div className="kpi-value-row">
              <span className="kpi-value">{goalsStats.completed} / {goalsStats.total || 4}</span>
              <span className="kpi-unit">targets</span>
            </div>
            <div className="kpi-progress-bar">
              <div
                className="kpi-progress-fill cyan"
                style={{ width: `${goalsStats.percentage || 75}%` }}
              ></div>
            </div>
          </div>
        </div>
      </section>



      {/* ──────────────────────────────────────────────────────────
          SECTION 3: BOTTOM ROW - ACTIVITY & QUICK LISTS
      ────────────────────────────────────────────────────────── */}
      <section className="lists-grid">
        {/* Left: Recent Problems & Tasks */}
        <div className="list-panel">
          <div className="panel-header">
            <div>
              <h2 className="panel-title">Active Preparation Targets</h2>
              <p className="panel-subtitle">Key coding problems directly synchronized with DSA sheet</p>
            </div>
            <Link to="/dsa" className="panel-view-all">
              All Problems →
            </Link>
          </div>

          <div className="problems-vertical-list">
            {recentProblems.map((prob) => {
              const diffVariant =
                prob.difficulty === 'Pro' ? 'danger' : prob.difficulty === 'Core' ? 'warning' : 'success';

              return (
                <div key={`${prob.categoryId}-${prob.id}`} className="problem-list-row">
                  <label className="prob-checkbox-label">
                    <input
                      type="checkbox"
                      checked={prob.done}
                      onChange={() => dispatch(toggleDsaTopic({ categoryId: prob.categoryId, topicId: prob.id }))}
                      className="prob-checkbox"
                    />
                    <div className="prob-title-group">
                      <div className="prob-title-line">
                        <span className={`prob-text ${prob.done ? 'done' : ''}`}>
                          {prob.num ? `${prob.num}. ` : ''}{prob.label}
                        </span>
                        {prob.isPotd && <span className="prob-potd-tag">&lt;&gt; POTD</span>}
                      </div>
                      <span className="prob-category-tag">{prob.categoryName}</span>
                    </div>
                  </label>

                  <div className="prob-row-right">
                    <Badge variant={diffVariant}>{prob.difficulty || 'Basic'}</Badge>
                    <Link to={`/dsa/${prob.categoryId}`} className="prob-solve-btn">
                      Practice →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Real-Time Placement Activity Feed */}
        <div className="list-panel">
          <div className="panel-header">
            <div>
              <h2 className="panel-title">Placement Activity Feed</h2>
              <p className="panel-subtitle">Real-time audit log of study milestones and completions</p>
            </div>
            <span className="panel-live-pill">
              <span className="live-dot"></span> LIVE
            </span>
          </div>

          <div className="activity-timeline">
            {activityFeed.map((item) => (
              <div key={item.id} className="timeline-item">
                <div className="timeline-marker" style={{ backgroundColor: item.color, boxShadow: `0 0 10px ${item.color}60` }}></div>
                <div className="timeline-content">
                  <div className="timeline-header-line">
                    <span className="timeline-title">{item.title}</span>
                    <span className="timeline-badge" style={{ color: item.color, borderColor: `${item.color}40`, backgroundColor: `${item.color}15` }}>
                      {item.badge}
                    </span>
                  </div>
                  <span className="timeline-time">{item.time}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Goals Quick Action Link */}
          <div className="activity-footer-box">
            <div className="footer-box-left">
              <strong>Daily Target Discipline: {goalsStats.completed}/{goalsStats.total} Finished</strong>
              <span>Review full checklist in Daily Goals tab</span>
            </div>
            <Link to="/goals" className="btn btn-secondary" style={{ padding: '6px 14px', fontSize: '0.82rem' }}>
              Open Goals
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
