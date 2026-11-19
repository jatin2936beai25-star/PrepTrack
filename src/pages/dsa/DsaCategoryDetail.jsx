import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import Card from '../../components/common/Card';
import ProgressBar from '../../components/common/ProgressBar';
import Badge from '../../components/common/Badge';
import { selectDsaCategories, toggleDsaTopic } from '../../redux/slices/progressSlice';

function DsaCategoryDetail() {
  const { categoryId } = useParams();
  const dispatch = useDispatch();
  const categories = useSelector(selectDsaCategories);
  const categoryData = categories.find((c) => c.id === categoryId);

  if (!categoryData) {
    return (
      <div className="page" style={{ maxWidth: '800px' }}>
        <Link to="/dsa" className="link-back">← Back to DSA Practice Set</Link>
        <Card title="Category Not Found">Category '{categoryId}' does not exist.</Card>
      </div>
    );
  }

  const topics = categoryData.topics;
  const total = topics.length;
  const solved = topics.filter((t) => t.done).length;
  const pct = total > 0 ? Math.round((solved / total) * 100) : 0;

  const handleToggle = (topicId) => {
    dispatch(toggleDsaTopic({ categoryId, topicId }));
  };

  return (
    <div className="page" style={{ maxWidth: '850px' }}>
      <Link to="/dsa" className="link-back">← Back to DSA Practice Set</Link>

      <div className="page-header">
        <div>
          <h1 className="page-title">{categoryData.name}</h1>
          <p className="page-subtitle">{solved} of {total} problems completed</p>
        </div>
        <Badge variant={pct === 100 ? 'success' : pct > 0 ? 'warning' : 'default'}>{pct}% Done</Badge>
      </div>

      <Card title="Module Progress" subtitle="Updates live across Dashboard & DSA Practice Set via Redux">
        <ProgressBar value={solved} total={total} />
      </Card>

      <Card title="Problems Checklist" subtitle="Check off solved questions to record progress">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {topics.map((prob) => {
            const diff = prob.difficulty ? prob.difficulty.toLowerCase() : 'basic';
            return (
              <div
                key={prob.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 16px',
                  backgroundColor: 'var(--color-surface-alt)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  opacity: prob.done ? 0.75 : 1,
                  transition: 'all 0.15s ease',
                }}
              >
                <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', flex: 1 }}>
                  <input
                    type="checkbox"
                    checked={prob.done}
                    onChange={() => handleToggle(prob.id)}
                    className="dsa-checkbox"
                  />
                  <span
                    style={{
                      fontWeight: 600,
                      fontSize: '0.9rem',
                      textDecoration: prob.done ? 'line-through' : 'none',
                      color: prob.done ? 'var(--color-text-muted)' : 'var(--color-text)',
                    }}
                  >
                    {prob.num ? `${prob.num}. ` : ''}{prob.label}
                  </span>
                  {prob.isPotd && <span className="dsa-potd-badge">&lt;&gt; POTD</span>}
                </label>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {prob.difficulty && (
                    <span className={`dsa-diff-badge ${diff}`}>
                      {prob.difficulty}
                    </span>
                  )}
                  {prob.company && (
                    <span style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                      🏢 {prob.company}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

export default DsaCategoryDetail;
