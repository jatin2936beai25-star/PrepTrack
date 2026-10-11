import React from 'react';

function ProgressBar({ value = 0, total, percentage, label, showLabel = true, color }) {

  let percent = 0;
  if (typeof percentage === 'number') {
    percent = Math.min(100, Math.max(0, Math.round(percentage)));
  } else if (total && total > 0) {
    percent = Math.min(100, Math.max(0, Math.round((value / total) * 100)));
  } else {
    percent = Math.min(100, Math.max(0, Math.round(value)));
  }

  const displayLabel = label || (total ? `${value} / ${total}` : `${percent}%`);

  return (
    <div className="progress-bar-container">
      {showLabel && (
        <div className="progress-bar-header">
          <span className="progress-bar-percent">{percent}%</span>
          <span className="progress-bar-label">{displayLabel}</span>
        </div>
      )}
      <div className="progress-bar-track">
        <div
          className="progress-bar-fill"
          style={{
            width: `${percent}%`,
            backgroundColor: color || 'var(--color-primary)',
          }}
        />
      </div>
    </div>
  );
}

export default ProgressBar;
