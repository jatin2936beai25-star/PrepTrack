import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import Card from '../components/common/Card';
import { useTheme } from '../context/ThemeContext';
import { resetProgress } from '../redux/slices/progressSlice';

function Settings() {
  const { theme, toggleTheme } = useTheme();
  const dispatch = useDispatch();

  const [settings, setSettings] = useState({
    dailyTargetHours: 4,
    enableNotifications: true,
    reminderTime: '20:00',
    autoSync: true,
  });

  const [feedback, setFeedback] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFeedback('Settings preferences saved successfully!');
    setTimeout(() => setFeedback(''), 3000);
  };

  const handleResetData = () => {
    if (window.confirm('Are you sure you want to reset all DSA and Aptitude progress back to defaults?')) {
      dispatch(resetProgress());
      setFeedback('All topic progress has been reset.');
      setTimeout(() => setFeedback(''), 3000);
    }
  };

  return (
    <div className="page" style={{ maxWidth: '700px' }}>
      <section className="page-header" aria-labelledby="settings-title">
        <div>
          <h1 id="settings-title" className="page-title">Settings</h1>
          <p className="page-subtitle">App preferences, theme, & study schedule configuration.</p>
        </div>
      </section>

      {feedback && (
        <div
          role="status"
          style={{
            padding: '12px 16px',
            backgroundColor: 'rgba(34, 197, 94, 0.15)',
            border: '1px solid var(--color-success)',
            borderRadius: '8px',
            color: 'var(--color-success)',
            fontSize: '0.9rem',
          }}
        >
          ✓ {feedback}
        </div>
      )}

      {/* Theme Context Setting */}
      <Card title="🎨 Appearance & Theme" subtitle="Managed via React Context API (ThemeContext)">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 0' }}>
          <div>
            <strong>Interface Theme</strong>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', margin: '2px 0 0' }}>
              Currently using: <span style={{ textTransform: 'capitalize', color: 'var(--color-primary)' }}>{theme} mode</span>
            </p>
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={toggleTheme}
            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            {theme === 'dark' ? '🌙 Dark Mode' : '☀️ Light Mode'}
          </button>
        </div>
      </Card>

      {/* Preferences Form */}
      <Card title="⚙️ Study Preferences" subtitle="Controlled form handling in React">
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label htmlFor="dailyTargetHours" style={{ display: 'block', fontSize: '0.9rem', marginBottom: '6px' }}>
              Daily Study Target (Hours)
            </label>
            <input
              id="dailyTargetHours"
              name="dailyTargetHours"
              type="number"
              min="1"
              max="16"
              className="input"
              value={settings.dailyTargetHours}
              onChange={handleChange}
              style={{ maxWidth: '180px' }}
            />
          </div>

          <div>
            <label htmlFor="reminderTime" style={{ display: 'block', fontSize: '0.9rem', marginBottom: '6px' }}>
              Daily Reminder Time
            </label>
            <input
              id="reminderTime"
              name="reminderTime"
              type="time"
              className="input"
              value={settings.reminderTime}
              onChange={handleChange}
              style={{ maxWidth: '180px' }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '0.9rem' }}>
              <input
                type="checkbox"
                name="enableNotifications"
                checked={settings.enableNotifications}
                onChange={handleChange}
                style={{ width: '16px', height: '16px' }}
              />
              <span>Enable daily goal reminders & notifications</span>
            </label>

            <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '0.9rem' }}>
              <input
                type="checkbox"
                name="autoSync"
                checked={settings.autoSync}
                onChange={handleChange}
                style={{ width: '16px', height: '16px' }}
              />
              <span>Automatically sync progress to local storage</span>
            </label>
          </div>

          <div>
            <button type="submit" className="btn">
              Save Preferences
            </button>
          </div>
        </form>
      </Card>

      {/* Data Management & Redux Reset */}
      <Card title="📦 Redux Store & Data Reset" subtitle="Reset Redux slices to initial states">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 0' }}>
          <div>
            <strong>Reset Topic Progress</strong>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', margin: '2px 0 0' }}>
              Dispatches <code>resetProgress()</code> action to clear solved checkboxes.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleResetData}
            style={{ color: 'var(--color-danger)', borderColor: 'var(--color-danger)' }}
          >
            Reset Progress
          </button>
        </div>
      </Card>
    </div>
  );
}

export default Settings;
