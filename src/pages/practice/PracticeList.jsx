import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { practiceProblems } from '../../data/practiceProblems';
import { selectPracticeSolvedIds } from '../../redux/slices/progressSlice';
import './Practice.css';

function PracticeList() {
  const solvedIds = useSelector(selectPracticeSolvedIds);
  const [search, setSearch] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('All');

  const filteredProblems = useMemo(() => {
    return practiceProblems.filter((prob) => {
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        prob.title.toLowerCase().includes(q) ||
        String(prob.num).includes(q) ||
        prob.tags.some((t) => t.toLowerCase().includes(q));

      const matchesDiff =
        difficultyFilter === 'All' || prob.difficulty === difficultyFilter;

      return matchesSearch && matchesDiff;
    });
  }, [search, difficultyFilter]);

  const solvedCount = practiceProblems.filter((p) => solvedIds.includes(p.id)).length;

  return (
    <div className="practice-page">
      <div className="practice-header-card">
        <div>
          <h1 className="practice-title">Coding Practice</h1>
          <p className="practice-subtitle">
            Solve curated LeetCode-style DSA questions directly inside PrepTrack using the Monaco
            code editor, live sample test cases, and Piston execution support.
          </p>
        </div>

        <div className="practice-stat-pill">
          <div className="practice-stat-num">
            {solvedCount} / {practiceProblems.length}
          </div>
          <div className="practice-stat-label">
            Problems<br />Solved
          </div>
        </div>
      </div>

      <div className="practice-toolbar">
        <input
          type="text"
          className="practice-search"
          placeholder="Search by title, number, or topic..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="practice-filters">
          {['All', 'Basic', 'Core'].map((diff) => (
            <button
              key={diff}
              type="button"
              className={`practice-filter-btn ${difficultyFilter === diff ? 'active' : ''}`}
              onClick={() => setDifficultyFilter(diff)}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>

      <div className="practice-table-wrap">
        <table className="practice-table">
          <thead>
            <tr>
              <th style={{ width: '9%' }}>Status</th>
              <th style={{ width: '37%' }}>Problem</th>
              <th style={{ width: '14%' }}>Difficulty</th>
              <th style={{ width: '24%' }}>Topics</th>
              <th style={{ width: '16%', textAlign: 'right' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredProblems.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', color: 'var(--color-text-muted)', padding: '32px' }}>
                  No matching practice problems found.
                </td>
              </tr>
            ) : (
              filteredProblems.map((prob) => {
                const isSolved = solvedIds.includes(prob.id);
                return (
                  <tr key={prob.id}>
                    <td>
                      {isSolved ? (
                        <span
                          title="Solved"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '24px',
                            height: '24px',
                            borderRadius: '50%',
                            background: 'rgba(16, 185, 129, 0.16)',
                            color: '#10b981',
                            fontWeight: 800,
                            fontSize: '0.8rem',
                          }}
                        >
                          ✓
                        </span>
                      ) : (
                        <span
                          title="Not solved yet"
                          style={{
                            display: 'inline-block',
                            width: '18px',
                            height: '18px',
                            borderRadius: '50%',
                            border: '2px solid var(--color-border)',
                          }}
                        />
                      )}
                    </td>

                    <td>
                      <Link
                        to={`/practice/${prob.id}`}
                        style={{
                          fontWeight: 700,
                          color: 'var(--color-text)',
                          textDecoration: 'none',
                        }}
                      >
                        {prob.num}. {prob.title}
                      </Link>
                      <div style={{ fontSize: '0.76rem', color: 'var(--color-text-muted)', marginTop: '2px' }}>
                        Acceptance: {prob.acceptance} • {prob.companies.slice(0, 2).join(', ')}
                      </div>
                    </td>

                    <td>
                      <span className={`dsa-diff-badge ${prob.difficulty.toLowerCase()}`}>
                        {prob.difficulty}
                      </span>
                    </td>

                    <td>
                      {prob.tags.map((tag) => (
                        <span key={tag} className="practice-tag">
                          {tag}
                        </span>
                      ))}
                    </td>

                    <td style={{ textAlign: 'right' }}>
                      <Link to={`/practice/${prob.id}`} className="practice-solve-btn">
                        Solve →
                      </Link>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PracticeList;
