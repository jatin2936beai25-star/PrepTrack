import React, { useState, useRef, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Badge from '../components/common/Badge';
import {
  addGoal,
  toggleGoal,
  deleteGoal,
  setFilter,
  selectFilteredGoals,
  selectGoalFilter,
  selectGoalsStats,
} from '../redux/slices/goalsSlice';
import './Goals.css';

function Goals() {
  const dispatch = useDispatch();
  const goals = useSelector(selectFilteredGoals);
  const currentFilter = useSelector(selectGoalFilter);
  const { total, completed, pending, percentage } = useSelector(selectGoalsStats);

  // Form State (Controlled inputs)
  const [formData, setFormData] = useState({
    label: '',
    category: 'DSA',
    priority: 'Medium',
  });
  const [error, setError] = useState('');
  const [touched, setTouched] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    document.title = `Goals (${completed}/${total}) | PrepTrack`;
    return () => {
      document.title = 'PrepTrack';
    };
  }, [completed, total]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error && value.trim().length >= 3) {
      setError('');
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setTouched(true);

    if (!formData.label.trim()) {
      setError('Task description cannot be empty.');
      inputRef.current?.focus();
      return;
    }

    if (formData.label.trim().length < 3) {
      setError('Task description must be at least 3 characters.');
      inputRef.current?.focus();
      return;
    }

    // Dispatch Redux Toolkit action
    dispatch(
      addGoal({
        label: formData.label,
        category: formData.category,
        priority: formData.priority,
      })
    );

    // Reset Form
    setFormData({ label: '', category: 'DSA', priority: 'Medium' });
    setError('');
    setTouched(false);
    inputRef.current?.focus();
  };

  const getPriorityBadgeVariant = (priority) => {
    switch (priority) {
      case 'High': return 'danger';
      case 'Medium': return 'warning';
      default: return 'default';
    }
  };

  return (
    <div className="goals-container">
      {/* Header */}
      <section className="goals-header-row" aria-label="Goals page header">
        <div>
          <h1 className="goals-main-title">Daily Goals & Focus Targets</h1>
          <p className="goals-main-desc">
            {completed} of {total} targets accomplished ({percentage}% completed today).
          </p>
        </div>
        <span className="goals-badge-pill">
          {completed}/{total} Done
        </span>
      </section>

      {/* Target Progress Bar */}
      <div className="goals-progress-panel">
        <div className="goals-progress-header">
          <span className="goals-progress-title">Today's Discipline Target</span>
          <span className="goals-progress-meta">{percentage}% Achieved</span>
        </div>
        <div className="goals-progress-track">
          <div className="goals-progress-fill" style={{ width: `${percentage}%` }}></div>
        </div>
      </div>

      {/* Controlled Add Task Form */}
      <div className="goals-card">
        <div className="goals-card-head">
          <h2 className="goals-card-title">
            <span>➕</span> Create New Study Target
          </h2>
        </div>

        <form onSubmit={handleFormSubmit} noValidate className="goals-form">
          <div className="goals-field-group">
            <label htmlFor="goal-input" className="goals-label">
              Target Description <span style={{ color: '#EF4444' }}>*</span>
            </label>
            <input
              ref={inputRef}
              id="goal-input"
              name="label"
              className={`goals-input ${error ? 'error' : ''}`}
              placeholder="e.g. Solve 3 Graph & Dynamic Programming problems"
              value={formData.label}
              onChange={handleInputChange}
              onBlur={() => setTouched(true)}
              aria-required="true"
              aria-invalid={Boolean(error)}
            />
            {error && <span className="goals-error-msg">{error}</span>}
          </div>

          <div className="goals-form-row">
            <div className="goals-field-group">
              <label htmlFor="goal-category" className="goals-label">
                Category
              </label>
              <select
                id="goal-category"
                name="category"
                className="goals-input"
                value={formData.category}
                onChange={handleInputChange}
                style={{ cursor: 'pointer' }}
              >
                <option value="DSA">💻 DSA</option>
                <option value="Aptitude">🧠 Aptitude</option>
                <option value="Core CS">⚙️ Core CS (OS/DBMS/CN)</option>
                <option value="System Design">📐 System Design</option>
                <option value="General">🎯 General</option>
              </select>
            </div>

            <div className="goals-field-group">
              <label htmlFor="goal-priority" className="goals-label">
                Priority
              </label>
              <select
                id="goal-priority"
                name="priority"
                className="goals-input"
                value={formData.priority}
                onChange={handleInputChange}
                style={{ cursor: 'pointer' }}
              >
                <option value="High">🔴 High Priority</option>
                <option value="Medium">🟡 Medium Priority</option>
                <option value="Low">🟢 Low Priority</option>
              </select>
            </div>

            <button type="submit" className="goals-submit-btn">
              Add Target
            </button>
          </div>
        </form>
      </div>

      {/* Target List with Redux Filter */}
      <div className="goals-card">
        <div className="goals-card-head">
          <h2 className="goals-card-title">
            <span>📋</span> Active Target Checklist
          </h2>

          <div className="goals-filter-tabs">
            {['all', 'pending', 'completed'].map((f) => (
              <button
                key={f}
                type="button"
                className={`goals-tab-btn ${currentFilter === f ? 'active' : ''}`}
                onClick={() => dispatch(setFilter(f))}
              >
                {f} {f === 'all' ? `(${total})` : f === 'pending' ? `(${pending})` : `(${completed})`}
              </button>
            ))}
          </div>
        </div>

        {goals.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#717791', padding: '28px 0', fontSize: '0.9rem' }}>
            No goals found for this filter.
          </p>
        ) : (
          <div className="goals-items-list">
            {goals.map((goal) => (
              <div key={goal.id} className="goal-item-row">
                <div
                  className="goal-left"
                  onClick={() => dispatch(toggleGoal(goal.id))}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      dispatch(toggleGoal(goal.id));
                    }
                  }}
                >
                  <div className={`goal-circle-check ${goal.done ? 'checked' : ''}`}>
                    {goal.done && (
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    )}
                  </div>
                  <span className={`goal-text ${goal.done ? 'done' : ''}`}>
                    {goal.label}
                  </span>
                </div>

                <div className="goal-right">
                  {goal.category && (
                    <span className="goal-cat-badge">
                      {goal.category}
                    </span>
                  )}
                  {goal.priority && (
                    <Badge variant={getPriorityBadgeVariant(goal.priority)}>
                      {goal.priority}
                    </Badge>
                  )}
                  <button
                    type="button"
                    className="goal-del-btn"
                    onClick={() => dispatch(deleteGoal(goal.id))}
                    title="Delete goal"
                    aria-label={`Delete ${goal.label}`}
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Goals;
