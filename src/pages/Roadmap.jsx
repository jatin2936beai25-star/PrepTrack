import React, { useState, useEffect, useMemo } from 'react';
import {
  LEVELS,
  planBeginner, planIntermediate, planAdvanced,
  phasesBeginner, phasesIntermediate, phasesAdvanced,
  TAG_COLORS,
} from '../data/roadmapData';
import './Roadmap.css';

// ── helpers ───────────────────────────────────────────────────────────────────
const STORAGE_LEVEL_KEY = 'pt_roadmap_level';
const STORAGE_PLAN_KEY  = (lvl) => `pt_roadmap_plan_${lvl}`;
const STORAGE_START_KEY = 'pt_roadmap_start';

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch { return fallback; }
}
function save(key, data) { localStorage.setItem(key, JSON.stringify(data)); }

const PLAN_MAP   = { beginner: planBeginner, intermediate: planIntermediate, advanced: planAdvanced };
const PHASES_MAP = { beginner: phasesBeginner, intermediate: phasesIntermediate, advanced: phasesAdvanced };

// ─────────────────────────────────────────────────────────────────────────────
// ONBOARDING SCREEN
// ─────────────────────────────────────────────────────────────────────────────
function LevelSelector({ onSelect }) {
  const [hovered, setHovered] = useState(null);

  return (
    <div className="level-selector-page">
      <div className="level-selector-header">
        <div className="level-selector-badge">PLACEMENT ROADMAP</div>
        <h1 className="level-selector-title">What's your current level?</h1>
        <p className="level-selector-subtitle">
          We'll build a personalised, day-by-day prep plan tailored to where you are right now.
        </p>
      </div>

      <div className="level-cards-grid">
        {Object.values(LEVELS).map((lvl) => (
          <button
            key={lvl.key}
            id={`level-card-${lvl.key}`}
            className={`level-card ${hovered === lvl.key ? 'hovered' : ''}`}
            style={{ '--lvl-color': lvl.color, '--lvl-gradient': lvl.gradient }}
            onMouseEnter={() => setHovered(lvl.key)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => onSelect(lvl.key)}
            aria-label={`Select ${lvl.label} level — ${lvl.badge}`}
          >
            {/* Glow bg */}
            <div className="level-card-glow" aria-hidden="true" />

            {/* Header */}
            <div className="level-card-top">
              <span className="level-card-emoji" aria-hidden="true">{lvl.emoji}</span>
              <span className="level-card-badge">{lvl.badge}</span>
            </div>

            <h2 className="level-card-name">{lvl.label}</h2>
            <p className="level-card-tagline">{lvl.tagline}</p>

            <p className="level-card-desc">{lvl.description}</p>

            {/* Suits */}
            <ul className="level-card-suits" aria-label="This level suits you if:">
              {lvl.suits.map((s, i) => (
                <li key={i} className="level-card-suit-item">
                  <span className="level-suit-check" aria-hidden="true">✓</span>
                  {s}
                </li>
              ))}
            </ul>

            <div className="level-card-cta">
              Start {lvl.label} Plan →
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN ROADMAP VIEW
// ─────────────────────────────────────────────────────────────────────────────
function RoadmapView({ level, onChangeLevel }) {
  const levelMeta = LEVELS[level];
  const basePlan  = PLAN_MAP[level];
  const phases    = PHASES_MAP[level];

  const [plan, setPlan] = useState(() => load(STORAGE_PLAN_KEY(level), basePlan));
  const [startDate, setStartDate] = useState(
    () => localStorage.getItem(STORAGE_START_KEY) || new Date().toISOString().slice(0, 10)
  );
  const [filter, setFilter]       = useState('all');
  const [expandedDay, setExpanded] = useState(null);
  const [search, setSearch]       = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  // Persist plan & start date
  useEffect(() => { save(STORAGE_PLAN_KEY(level), plan); }, [plan, level]);
  useEffect(() => { localStorage.setItem(STORAGE_START_KEY, startDate); }, [startDate]);
  useEffect(() => { document.title = `${levelMeta.label} Roadmap | PrepTrack`; }, [levelMeta]);

  // Today's day index
  const todayDayIndex = useMemo(() => {
    const start = new Date(startDate);
    const today = new Date();
    const diff  = Math.floor((today - start) / 86400000) + 1;
    return Math.max(1, Math.min(diff, plan.length));
  }, [startDate, plan.length]);

  // Toggle a task
  const toggleTask = (dayNum, taskId) => {
    setPlan(prev =>
      prev.map(d =>
        d.day === dayNum
          ? { ...d, tasks: d.tasks.map(t => t.id === taskId ? { ...t, done: !t.done } : t) }
          : d
      )
    );
  };

  // Stats
  const stats = useMemo(() => {
    let totalTasks = 0, doneTasks = 0, doneDays = 0;
    plan.forEach(d => {
      totalTasks += d.tasks.length;
      const dd = d.tasks.filter(t => t.done).length;
      doneTasks += dd;
      if (dd === d.tasks.length) doneDays++;
    });
    return {
      totalTasks, doneTasks, doneDays,
      totalDays: plan.length,
      pct: totalTasks === 0 ? 0 : Math.round((doneTasks / totalTasks) * 100),
    };
  }, [plan]);

  // Phase stats
  const phaseStats = useMemo(() =>
    phases.map(ph => {
      const days = plan.filter(d => d.phase === ph.id);
      let total = 0, done = 0;
      days.forEach(d => { total += d.tasks.length; done += d.tasks.filter(t => t.done).length; });
      return { ...ph, total, done, pct: total ? Math.round((done / total) * 100) : 0 };
    }),
    [plan, phases]
  );

  // Filtered days
  const filteredDays = useMemo(() => {
    let days = plan;
    if (filter !== 'all') days = days.filter(d => d.phase === Number(filter));
    if (search.trim()) {
      const q = search.toLowerCase();
      days = days.filter(d =>
        d.theme.toLowerCase().includes(q) ||
        d.tasks.some(t => t.label.toLowerCase().includes(q))
      );
    }
    return days;
  }, [plan, filter, search]);

  const getDayDate = (dayNum) => {
    const d = new Date(startDate);
    d.setDate(d.getDate() + dayNum - 1);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
  };

  const getDayStatus = (dayNum) => {
    if (dayNum < todayDayIndex) return 'past';
    if (dayNum === todayDayIndex) return 'today';
    return 'upcoming';
  };

  const handleReset = () => {
    setPlan(basePlan);
    save(STORAGE_PLAN_KEY(level), basePlan);
    setConfirmReset(false);
  };

  return (
    <div className="page roadmap-page">

      {/* ── Header ─────────────────────────────────────────────────── */}
      <section className="page-header roadmap-header" aria-label="Roadmap overview">
        <div className="roadmap-title-area">
          <div className="roadmap-level-pill" style={{ background: levelMeta.color + '22', color: levelMeta.color, borderColor: levelMeta.color + '44' }}>
            <span aria-hidden="true">{levelMeta.emoji}</span> {levelMeta.label} — {levelMeta.badge}
          </div>
          <h1 className="page-title">🗺️ Placement Roadmap</h1>
          <p className="page-subtitle">Your personalised {levelMeta.duration}-day plan to crack placements.</p>
        </div>

        <div className="roadmap-header-actions">
          <label className="roadmap-date-label" htmlFor="roadmap-start-date">
            Start Date
            <input
              id="roadmap-start-date"
              type="date"
              className="roadmap-date-input"
              value={startDate}
              onChange={e => setStartDate(e.target.value)}
              aria-label="Roadmap start date"
            />
          </label>
          <button
            id="btn-change-level"
            className="roadmap-action-btn secondary"
            onClick={onChangeLevel}
            aria-label="Change level"
          >
            🔄 Change Level
          </button>
          <button
            id="btn-reset-progress"
            className="roadmap-action-btn danger"
            onClick={() => setConfirmReset(true)}
            aria-label="Reset progress"
          >
            ↺ Reset
          </button>
        </div>
      </section>

      {/* Reset confirm dialog */}
      {confirmReset && (
        <div className="roadmap-confirm-overlay" role="alertdialog" aria-modal="true" aria-label="Confirm reset">
          <div className="roadmap-confirm-box">
            <h3>Reset Progress?</h3>
            <p>All your task completions for the <strong>{levelMeta.label}</strong> plan will be cleared. This cannot be undone.</p>
            <div className="roadmap-confirm-actions">
              <button id="btn-confirm-reset-yes" className="roadmap-action-btn danger" onClick={handleReset}>Yes, Reset</button>
              <button id="btn-confirm-reset-no"  className="roadmap-action-btn secondary" onClick={() => setConfirmReset(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* ── Overall Progress ────────────────────────────────────────── */}
      <div className="roadmap-progress-card card" aria-label="Overall roadmap progress">
        <div className="roadmap-overall">
          {/* Ring */}
          <div className="roadmap-overall-left">
            <div className="roadmap-pct-ring" aria-label={`${stats.pct}% overall`}>
              <svg viewBox="0 0 80 80" width="80" height="80" aria-hidden="true">
                <circle cx="40" cy="40" r="32" className="ring-bg" />
                <circle cx="40" cy="40" r="32" className="ring-fill"
                  style={{ stroke: levelMeta.color }}
                  strokeDasharray={`${(stats.pct / 100) * 201} 201`}
                  strokeLinecap="round"
                />
              </svg>
              <span className="roadmap-pct-label">{stats.pct}%</span>
            </div>
            <div className="roadmap-overall-text">
              <h2>Overall Progress</h2>
              <p>{stats.doneTasks} / {stats.totalTasks} tasks completed</p>
              <p>{stats.doneDays} / {stats.totalDays} days fully done</p>
              <p className="roadmap-today-badge">📅 Today: Day {todayDayIndex}</p>
            </div>
          </div>

          {/* Phase bars */}
          <div className="roadmap-phase-bars">
            {phaseStats.map(ph => (
              <div key={ph.id} className="roadmap-phase-bar-row">
                <span className="roadmap-phase-icon" aria-hidden="true">{ph.icon}</span>
                <span className="roadmap-phase-name" title={ph.name}>{ph.name}</span>
                <div className="roadmap-phase-bar-wrap">
                  <div className="roadmap-phase-bar-fill"
                    style={{ width: `${ph.pct}%`, background: ph.color }}
                    role="progressbar" aria-valuenow={ph.pct}
                    aria-valuemin={0} aria-valuemax={100}
                    aria-label={`${ph.name} ${ph.pct}%`}
                  />
                </div>
                <span className="roadmap-phase-pct">{ph.pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Filter & Search ─────────────────────────────────────────── */}
      <div className="roadmap-filter-bar">
        <div className="roadmap-phase-filters" role="group" aria-label="Filter by phase">
          <button id="filter-all"
            className={`phase-filter-btn ${filter === 'all' ? 'active' : ''}`}
            style={{ '--ph-color': levelMeta.color }}
            onClick={() => setFilter('all')}>
            All Phases
          </button>
          {phases.map(ph => (
            <button key={ph.id}
              id={`filter-phase-${ph.id}`}
              className={`phase-filter-btn ${filter === String(ph.id) ? 'active' : ''}`}
              style={{ '--ph-color': ph.color }}
              onClick={() => setFilter(String(ph.id))}>
              {ph.icon} {ph.name}
            </button>
          ))}
        </div>
        <input
          id="roadmap-search"
          type="search"
          className="roadmap-search"
          placeholder="Search topics or tasks…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          aria-label="Search roadmap"
        />
      </div>

      {/* ── Day Cards ─────────────────────────────────────────────────── */}
      <div className="roadmap-days-list" role="list" aria-label="Day-by-day plan">
        {filteredDays.length === 0 && (
          <p className="roadmap-empty">No days match your search or filter.</p>
        )}

        {filteredDays.map(dayData => {
          const status    = getDayStatus(dayData.day);
          const phaseInfo = phases.find(p => p.id === dayData.phase);
          const dayDone   = dayData.tasks.filter(t => t.done).length;
          const dayTotal  = dayData.tasks.length;
          const dayPct    = Math.round((dayDone / dayTotal) * 100);
          const isExpanded = expandedDay === dayData.day;

          return (
            <article key={dayData.day}
              className={`roadmap-day-card ${status} ${isExpanded ? 'expanded' : ''}`}
              role="listitem"
              aria-label={`Day ${dayData.day}: ${dayData.theme}`}
            >
              <button
                id={`day-btn-${dayData.day}`}
                className="roadmap-day-header"
                onClick={() => setExpanded(isExpanded ? null : dayData.day)}
                aria-expanded={isExpanded}
              >
                <div className="roadmap-day-left">
                  <span className={`roadmap-day-num ${status}`}
                    style={{ background: status === 'today' ? levelMeta.color : undefined }}
                    aria-label={`Day ${dayData.day}`}>
                    {status === 'past' && dayPct === 100 ? '✓' : dayData.day}
                  </span>
                  <div className="roadmap-day-info">
                    <span className="roadmap-day-date">{getDayDate(dayData.day)}</span>
                    <span className="roadmap-day-theme">{dayData.theme}</span>
                    <div className="roadmap-day-tags">
                      {dayData.tags.map(tag => (
                        <span key={tag} className="roadmap-tag"
                          style={{ background: (TAG_COLORS[tag] || '#6366f1') + '22', color: TAG_COLORS[tag] || '#6366f1', borderColor: (TAG_COLORS[tag] || '#6366f1') + '55' }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="roadmap-day-right">
                  {status === 'today' && <span className="roadmap-today-pill" style={{ background: levelMeta.color }}>TODAY</span>}
                  <span className="roadmap-day-progress-text">{dayDone}/{dayTotal}</span>
                  <div className="roadmap-mini-progress" role="progressbar" aria-valuenow={dayPct} aria-valuemin={0} aria-valuemax={100}>
                    <div className="roadmap-mini-fill" style={{ width: `${dayPct}%`, background: phaseInfo?.color || levelMeta.color }} />
                  </div>
                  <span className="roadmap-day-chevron" aria-hidden="true">{isExpanded ? '▲' : '▼'}</span>
                </div>
              </button>

              {isExpanded && (
                <ul className="roadmap-task-list" aria-label={`Tasks for Day ${dayData.day}`}>
                  {dayData.tasks.map(task => (
                    <li key={task.id} className={`roadmap-task-item ${task.done ? 'done' : ''}`}>
                      <label className="roadmap-task-label" htmlFor={`task-${task.id}`}>
                        <input
                          id={`task-${task.id}`}
                          type="checkbox"
                          className="roadmap-task-check"
                          checked={task.done}
                          onChange={() => toggleTask(dayData.day, task.id)}
                          aria-label={task.label}
                          style={{ accentColor: levelMeta.color }}
                        />
                        <span className="roadmap-task-text">{task.label}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ROOT COMPONENT — handles level gate
// ─────────────────────────────────────────────────────────────────────────────
function Roadmap() {
  const [level, setLevel] = useState(() => localStorage.getItem(STORAGE_LEVEL_KEY) || null);

  const handleSelectLevel = (lvl) => {
    localStorage.setItem(STORAGE_LEVEL_KEY, lvl);
    setLevel(lvl);
  };

  const handleChangeLevel = () => {
    // keep progress, just go back to selector
    setLevel(null);
  };

  useEffect(() => {
    document.title = level ? `Roadmap | PrepTrack` : 'Choose Level | PrepTrack';
    return () => { document.title = 'PrepTrack'; };
  }, [level]);

  if (!level) return <LevelSelector onSelect={handleSelectLevel} />;
  return <RoadmapView level={level} onChangeLevel={handleChangeLevel} />;
}

export default Roadmap;
