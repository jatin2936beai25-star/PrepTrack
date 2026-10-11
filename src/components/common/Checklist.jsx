import React from 'react';

function Checklist({ items = [], onToggle, onDelete }) {
  if (items.length === 0) {
    return <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>No items.</p>;
  }

  return (
    <ul className="checklist">
      {items.map((item, idx) => {
        const id = item.id !== undefined ? item.id : idx;
        const text = item.label || item.name || item.text || '';
        return (
          <li key={id} className={`checklist-item ${item.done ? 'checklist-item-done' : ''}`} onClick={() => onToggle && onToggle(id)}>
            <label className="checklist-label" onClick={(e) => e.stopPropagation()}>
              <input type="checkbox" className="checklist-checkbox" checked={Boolean(item.done)} onChange={() => onToggle && onToggle(id)} />
              <span className="checklist-text">{text}</span>
            </label>
            {onDelete && (
              <button type="button" className="checklist-delete-btn" onClick={(e) => { e.stopPropagation(); onDelete(id); }}>
                ✕
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default Checklist;
