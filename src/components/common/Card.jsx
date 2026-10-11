import React from 'react';
import './Card.css';

function Card({ children, className = '', onClick, title, subtitle, headerRight }) {
  const isClickable = Boolean(onClick);

  return (
    <div
      className={`card ${isClickable ? 'card-clickable' : ''} ${className}`.trim()}
      onClick={onClick}
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : undefined}
    >
      {(title || subtitle || headerRight) && (
        <div className="card-header">
          <div>
            {title && <h3 className="card-title">{title}</h3>}
            {subtitle && <p className="card-subtitle">{subtitle}</p>}
          </div>
          {headerRight && <div className="card-header-right">{headerRight}</div>}
        </div>
      )}
      {children}
    </div>
  );
}

export default Card;
