import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const ROUTE_NAMES = {
  dashboard: 'Dashboard',
  dsa: 'DSA Tracker',
  practice: 'Practice',
  'two-sum': '1. Two Sum',
  'valid-parentheses': '20. Valid Parentheses',
  'buy-sell-stock': '121. Best Time to Buy & Sell Stock',
  'maximum-subarray': '53. Maximum Subarray',
  'binary-search': '704. Binary Search',
  aptitude: 'Aptitude',
  roadmap: 'Roadmap',
  goals: 'Daily Goals',
  streak: 'Streak',
  profile: 'Student Profile',
  settings: 'Settings',
  arrays: 'Arrays & Hashing',
  'two-pointers': 'Two Pointers',
  'sliding-window': 'Sliding Window',
  'linked-lists': 'Linked Lists',
  trees: 'Trees',
  graphs: 'Graphs',
  dp: 'Dynamic Programming',
  quant: 'Quantitative Aptitude',
  logical: 'Logical Reasoning',
  verbal: 'Verbal Ability',
  platforms: 'Coding Websites',
  leetcode: 'LeetCode',
  codeforces: 'Codeforces',
  geeksforgeeks: 'GeeksforGeeks',
};

function Breadcrumbs() {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  // If on root or login, don't show breadcrumbs
  if (pathnames.length === 0 || pathnames[0] === 'login') return null;

  return (
    <nav aria-label="Breadcrumb navigation" style={{ marginBottom: '16px' }}>
      <ol
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '8px',
          listStyle: 'none',
          padding: 0,
          margin: 0,
          fontSize: '0.85rem',
          color: 'var(--color-text-muted)',
        }}
      >
        <li>
          <Link
            to="/dashboard"
            style={{
              color: 'var(--color-text-muted)',
              textDecoration: 'none',
              transition: 'color 0.15s',
            }}
            onMouseEnter={(e) => (e.target.style.color = 'var(--color-primary)')}
            onMouseLeave={(e) => (e.target.style.color = 'var(--color-text-muted)')}
          >
            Home
          </Link>
        </li>

        {pathnames.map((name, index) => {
          const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
          const isLast = index === pathnames.length - 1;
          const label = ROUTE_NAMES[name] || decodeURIComponent(name);

          return (
            <React.Fragment key={routeTo}>
              <span aria-hidden="true" style={{ opacity: 0.5 }}>/</span>
              <li>
                {isLast ? (
                  <span
                    aria-current="page"
                    style={{
                      color: 'var(--color-text)',
                      fontWeight: 600,
                    }}
                  >
                    {label}
                  </span>
                ) : (
                  <Link
                    to={routeTo}
                    style={{
                      color: 'var(--color-text-muted)',
                      textDecoration: 'none',
                    }}
                    onMouseEnter={(e) => (e.target.style.color = 'var(--color-primary)')}
                    onMouseLeave={(e) => (e.target.style.color = 'var(--color-text-muted)')}
                  >
                    {label}
                  </Link>
                )}
              </li>
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
}

export default Breadcrumbs;

