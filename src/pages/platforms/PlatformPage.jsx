import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  fetchCodeforcesStats,
  fetchLeetCodeStats,
  getCachedPlatformStats,
  getSavedPlatformHandles,
  savePlatformHandle,
} from '../../utils/platformStats';
import './PlatformPage.css';

const PLATFORMS_DATA = {
  leetcode: {
    id: 'leetcode',
    name: 'LeetCode',
    icon: '🟧',
    baseProfileUrl: (u) => `https://leetcode.com/u/${encodeURIComponent(u)}/`,
    fallbackUrl: 'https://leetcode.com',
    placeholder: 'e.g. neal_wu',
    sampleHandle: 'neal_wu',
    subtitle: 'Sync solved breakdown, global ranking, contest rating, and recent AC submissions.',
  },
  codeforces: {
    id: 'codeforces',
    name: 'Codeforces',
    icon: '⚔️',
    baseProfileUrl: (u) => `https://codeforces.com/profile/${encodeURIComponent(u)}`,
    fallbackUrl: 'https://codeforces.com',
    placeholder: 'e.g. tourist',
    sampleHandle: 'tourist',
    subtitle: 'Sync live rating, rank tier, contest count, and recent problem verdicts via Codeforces API.',
  },
};

function getCfRankColor(rank = '') {
  const r = rank.toLowerCase();
  if (r.includes('grandmaster')) return '#ef4444';
  if (r.includes('master')) return '#f59e0b';
  if (r.includes('candidate')) return '#a855f7';
  if (r.includes('expert')) return '#3b82f6';
  if (r.includes('specialist')) return '#06b6d4';
  if (r.includes('pupil')) return '#10b981';
  return '#94a3b8';
}

function PlatformPage({ directId }) {
  const params = useParams();
  const platformId = (directId || params.platformId || 'leetcode').toLowerCase();
  const platform = PLATFORMS_DATA[platformId] || PLATFORMS_DATA.leetcode;

  const [handleInput, setHandleInput] = useState('');
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const savedHandles = getSavedPlatformHandles();
    const saved = savedHandles[platform.id] || '';
    setHandleInput(saved);
    setError('');

    if (saved) {
      const cached = getCachedPlatformStats(platform.id, saved);
      setStats(cached);
      if (!cached) {
        syncHandle(saved);
      }
    } else {
      setStats(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [platform.id]);

  const syncHandle = async (targetHandle) => {
    const cleaned = targetHandle.trim();
    if (!cleaned) {
      setError(`Please enter a ${platform.name} username.`);
      return;
    }

    savePlatformHandle(platform.id, cleaned);
    setHandleInput(cleaned);

    setLoading(true);
    setError('');
    try {
      const data =
        platform.id === 'leetcode'
          ? await fetchLeetCodeStats(cleaned)
          : await fetchCodeforcesStats(cleaned);
      setStats(data);
    } catch (err) {
      setStats(null);
      setError(err.message === `Please enter a ${platform.name} username.` ? err.message : 'Not found');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    syncHandle(handleInput);
  };

  const profileUrl = handleInput.trim()
    ? platform.baseProfileUrl(handleInput.trim())
    : platform.fallbackUrl;

  return (
    <div className="platform-page">
      {/* Header + Handle Sync Bar */}
      <div className="platform-hero-card">
        <div className="platform-identity">
          <div className="platform-icon-box">{platform.icon}</div>
          <div>
            <div className="platform-title-row">
              <h1 className="platform-title">{platform.name}</h1>
            </div>
            <p className="platform-subtitle">{platform.subtitle}</p>
          </div>
        </div>

        <form className="platform-sync-form" onSubmit={handleSubmit}>
          <input
            type="text"
            className="platform-handle-input"
            placeholder={platform.placeholder}
            value={handleInput}
            onChange={(e) => setHandleInput(e.target.value)}
            aria-label={`${platform.name} username`}
          />
          <button type="submit" className="btn" disabled={loading}>
            {loading ? 'Syncing...' : '↻ Sync Stats'}
          </button>
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            Profile ↗
          </a>
        </form>
      </div>

      {error && <div className="platform-error-box">{error}</div>}

      {/* LEETCODE LIVE DASHBOARD */}
      {platform.id === 'leetcode' && (
        <>
          {!stats && !loading ? (
            <div className="platform-empty-card">
              <strong style={{ fontSize: '1.05rem' }}>Connect your LeetCode username</strong>
              <p style={{ margin: 0, color: 'var(--color-text-muted)', maxWidth: '500px', fontSize: '0.9rem' }}>
                Enter your public LeetCode handle above and click <strong>Sync Stats</strong> to
                view your Easy / Medium / Hard progress and ranking.
              </p>
              <button
                type="button"
                className="platform-demo-btn"
                onClick={() => syncHandle(platform.sampleHandle)}
              >
                Try sample handle ({platform.sampleHandle})
              </button>
            </div>
          ) : stats ? (
            <>
              <div className="platform-profile-banner">
                <div className="platform-user-left">
                  {stats.avatar && (
                    <img src={stats.avatar} alt={stats.username} className="platform-avatar" />
                  )}
                  <div>
                    <div className="platform-user-name">{stats.name}</div>
                    <div className="platform-user-meta">
                      @{stats.username} • Global Rank:{' '}
                      <strong>{stats.ranking ? `#${stats.ranking.toLocaleString()}` : '—'}</strong>
                      {stats.contestRating ? ` • Contest Rating: ${stats.contestRating}` : ''}
                    </div>
                  </div>
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                  Last synced at {stats.syncedAt}
                </div>
              </div>

              <div className="platform-kpi-grid">
                <div className="platform-kpi-card">
                  <span className="platform-kpi-label">Total Solved</span>
                  <span className="platform-kpi-val">{stats.totalSolved}</span>
                  <span className="platform-kpi-sub">Acceptance Rate: {stats.acceptanceRate}</span>
                </div>

                <div className="platform-kpi-card">
                  <span className="platform-kpi-label">Easy</span>
                  <span className="platform-kpi-val" style={{ color: '#10b981' }}>
                    {stats.easySolved}
                  </span>
                  <div className="platform-bar-track">
                    <div
                      className="platform-bar-fill easy"
                      style={{
                        width: `${stats.totalSolved ? Math.round((stats.easySolved / stats.totalSolved) * 100) : 0}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="platform-kpi-card">
                  <span className="platform-kpi-label">Medium</span>
                  <span className="platform-kpi-val" style={{ color: '#f59e0b' }}>
                    {stats.mediumSolved}
                  </span>
                  <div className="platform-bar-track">
                    <div
                      className="platform-bar-fill medium"
                      style={{
                        width: `${stats.totalSolved ? Math.round((stats.mediumSolved / stats.totalSolved) * 100) : 0}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="platform-kpi-card">
                  <span className="platform-kpi-label">Hard</span>
                  <span className="platform-kpi-val" style={{ color: '#ef4444' }}>
                    {stats.hardSolved}
                  </span>
                  <div className="platform-bar-track">
                    <div
                      className="platform-bar-fill hard"
                      style={{
                        width: `${stats.totalSolved ? Math.round((stats.hardSolved / stats.totalSolved) * 100) : 0}%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="platform-section-card">
                <h2 className="platform-section-title">Recent Accepted Submissions</h2>
                {stats.recentSubmissions.length === 0 ? (
                  <p style={{ margin: 0, color: 'var(--color-text-muted)', fontSize: '0.88rem' }}>
                    No recent public submissions returned for this account.
                  </p>
                ) : (
                  <table className="platform-sub-table">
                    <thead>
                      <tr>
                        <th>Problem</th>
                        <th>Language</th>
                        <th>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stats.recentSubmissions.map((sub, i) => (
                        <tr key={`${sub.titleSlug}-${i}`}>
                          <td>
                            <a
                              href={`https://leetcode.com/problems/${sub.titleSlug}/`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="platform-sub-link"
                            >
                              {sub.title} ↗
                            </a>
                          </td>
                          <td>{sub.lang}</td>
                          <td style={{ color: 'var(--color-text-muted)' }}>{sub.timestamp || '—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </>
          ) : null}
        </>
      )}

      {/* CODEFORCES LIVE DASHBOARD */}
      {platform.id === 'codeforces' && (
        <>
          {!stats && !loading ? (
            <div className="platform-empty-card">
              <strong style={{ fontSize: '1.05rem' }}>Connect your Codeforces handle</strong>
              <p style={{ margin: 0, color: 'var(--color-text-muted)', maxWidth: '500px', fontSize: '0.9rem' }}>
                Fetches directly from the official Codeforces REST API — ratings, contest count,
                and your latest problem submissions.
              </p>
              <button
                type="button"
                className="platform-demo-btn"
                onClick={() => syncHandle(platform.sampleHandle)}
              >
                Try sample handle ({platform.sampleHandle})
              </button>
            </div>
          ) : stats ? (
            <>
              <div className="platform-profile-banner">
                <div className="platform-user-left">
                  {stats.avatar && (
                    <img src={stats.avatar} alt={stats.handle} className="platform-avatar" />
                  )}
                  <div>
                    <div className="platform-user-name">
                      {stats.fullName}{' '}
                      <span
                        style={{
                          fontSize: '0.78rem',
                          textTransform: 'capitalize',
                          color: getCfRankColor(stats.rank),
                          marginLeft: '6px',
                        }}
                      >
                        ({stats.rank})
                      </span>
                    </div>
                    <div className="platform-user-meta">
                      @{stats.handle} • Max Rank:{' '}
                      <strong style={{ textTransform: 'capitalize' }}>{stats.maxRank}</strong> •
                      Contribution: {stats.contribution}
                    </div>
                  </div>
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                  Last synced at {stats.syncedAt}
                </div>
              </div>

              <div className="platform-kpi-grid">
                <div className="platform-kpi-card">
                  <span className="platform-kpi-label">Current Rating</span>
                  <span className="platform-kpi-val" style={{ color: getCfRankColor(stats.rank) }}>
                    {stats.rating}
                  </span>
                  <span className="platform-kpi-sub">Rank: {stats.rank}</span>
                </div>

                <div className="platform-kpi-card">
                  <span className="platform-kpi-label">Max Rating</span>
                  <span className="platform-kpi-val">{stats.maxRating}</span>
                  <span className="platform-kpi-sub">Peak: {stats.maxRank}</span>
                </div>

                <div className="platform-kpi-card">
                  <span className="platform-kpi-label">Rated Contests</span>
                  <span className="platform-kpi-val">{stats.contestsCount}</span>
                  <span className="platform-kpi-sub">Official contest history</span>
                </div>

                <div className="platform-kpi-card">
                  <span className="platform-kpi-label">Solved (Recent {stats.sampledSubmissionsCount})</span>
                  <span className="platform-kpi-val" style={{ color: '#10b981' }}>
                    {stats.recentUniqueSolved}
                  </span>
                  <span className="platform-kpi-sub">Unique AC problems in latest 250 runs</span>
                </div>
              </div>

              <div className="platform-section-card">
                <h2 className="platform-section-title">Recent Submissions</h2>
                {stats.recentSubmissions.length === 0 ? (
                  <p style={{ margin: 0, color: 'var(--color-text-muted)', fontSize: '0.88rem' }}>
                    No recent submissions found for this handle.
                  </p>
                ) : (
                  <table className="platform-sub-table">
                    <thead>
                      <tr>
                        <th>Problem</th>
                        <th>Rating</th>
                        <th>Verdict</th>
                        <th>Language</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stats.recentSubmissions.map((sub) => {
                        const isOk = sub.verdict === 'OK';
                        const probUrl =
                          sub.contestId && sub.index
                            ? `https://codeforces.com/contest/${sub.contestId}/problem/${sub.index}`
                            : 'https://codeforces.com/problemset';
                        return (
                          <tr key={sub.id}>
                            <td>
                              <a
                                href={probUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="platform-sub-link"
                              >
                                {sub.index ? `${sub.index}. ` : ''}
                                {sub.name} ↗
                              </a>
                            </td>
                            <td>{sub.problemRating}</td>
                            <td style={{ fontWeight: 700, color: isOk ? '#10b981' : '#ef4444' }}>
                              {sub.verdict}
                            </td>
                            <td style={{ color: 'var(--color-text-muted)' }}>{sub.lang}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>
            </>
          ) : null}
        </>
      )}

      <div style={{ display: 'flex', gap: '10px' }}>
        <Link to="/dsa" className="btn btn-secondary">
          ← Back to DSA Sheet
        </Link>
        <Link to="/practice" className="btn btn-secondary">
          Open Coding Practice IDE →
        </Link>
      </div>
    </div>
  );
}

export default PlatformPage;
