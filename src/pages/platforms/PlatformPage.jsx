import React from 'react';
import { useParams, Link } from 'react-router-dom';

const PLATFORMS_DATA = {
  leetcode: {
    name: 'LeetCode',
    icon: '🟧',
    url: 'https://leetcode.com',
  },
  codeforces: {
    name: 'Codeforces',
    icon: '⚔️',
    url: 'https://codeforces.com',
  },
  geeksforgeeks: {
    name: 'GeeksforGeeks',
    icon: '🟢',
    url: 'https://www.geeksforgeeks.org',
  },
};

function PlatformPage({ directId }) {
  const params = useParams();
  const platformId = (directId || params.platformId || '').toLowerCase();
  const platform = PLATFORMS_DATA[platformId] || PLATFORMS_DATA.leetcode;

  return (
    <div className="page" style={{ maxWidth: '650px', margin: '40px auto' }}>
      <div
        style={{
          backgroundColor: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-xl)',
          padding: '60px 32px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: '16px',
          boxShadow: 'var(--shadow-md)',
        }}
      >
        <span style={{ fontSize: '3.8rem', lineHeight: 1 }}>{platform.icon}</span>

        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, margin: '0 0 10px', color: 'var(--color-text)' }}>
            {platform.name}
          </h1>
          <span
            style={{
              display: 'inline-block',
              fontSize: '0.85rem',
              fontWeight: 700,
              color: 'var(--color-warning)',
              backgroundColor: 'rgba(245, 158, 11, 0.12)',
              border: '1px solid rgba(245, 158, 11, 0.25)',
              padding: '4px 14px',
              borderRadius: '999px',
            }}
          >
            🚀 Coming Soon
          </span>
        </div>

        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginTop: '16px' }}>
          <Link to="/dsa" className="btn btn-secondary">
            ← Back to DSA
          </Link>
          <a
            href={platform.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
          >
            Visit {platform.name} ↗
          </a>
        </div>
      </div>
    </div>
  );
}

export default PlatformPage;
