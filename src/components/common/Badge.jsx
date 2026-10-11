import React from 'react';

function Badge({ status, children, variant, className = '' }) {
  const text = children || status || '';

  let badgeVariant = variant || 'default';

  if (!variant && status) {
    const s = String(status).toLowerCase();
    if (s === 'interested' || s === 'planned') {
      badgeVariant = 'muted';
    } else if (s === 'preparing' || s === 'in progress') {
      badgeVariant = 'warning';
    } else if (s === 'applied' || s === 'interview') {
      badgeVariant = 'info';
    } else if (s === 'selected' || s === 'completed') {
      badgeVariant = 'success';
    } else if (s === 'danger' || s === 'not started' || s === 'overdue') {
      badgeVariant = 'danger';
    }
  }

  return (
    <span className={`badge badge-${badgeVariant} ${className}`.trim()}>
      {text}
    </span>
  );
}

export default Badge;
