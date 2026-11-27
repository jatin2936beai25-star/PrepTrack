import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Card from '../../components/common/Card';
import ProgressBar from '../../components/common/ProgressBar';
import Badge from '../../components/common/Badge';
import { selectAptitudeSections, selectAptitudeSummary } from '../../redux/slices/progressSlice';

function AptitudeTracker() {
  const navigate = useNavigate();
  const sections = useSelector(selectAptitudeSections);
  const { total, solved, percentage } = useSelector(selectAptitudeSummary);

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Aptitude Tracker</h1>
          <p className="page-subtitle">Quantitative, Logical Reasoning, and Verbal Ability practice.</p>
        </div>
        <Badge variant={percentage === 100 ? 'success' : 'info'}>
          {solved}/{total} Mastered ({percentage}%)
        </Badge>
      </div>

      <div className="grid-cards">
        {sections.map((sec) => {
          const secTotal = sec.topics.length;
          const secSolved = sec.topics.filter((t) => t.done).length;
          const secPct = secTotal > 0 ? Math.round((secSolved / secTotal) * 100) : 0;

          return (
            <Card
              key={sec.id}
              title={sec.name}
              subtitle={`${secSolved} / ${secTotal} Mastered`}
              headerRight={
                <Badge variant={secPct === 100 ? 'success' : secPct > 0 ? 'info' : 'default'}>
                  {secPct}%
                </Badge>
              }
              onClick={() => navigate(`/aptitude/${sec.id}`)}
            >
              <div style={{ marginTop: '8px' }}>
                <ProgressBar value={secSolved} total={secTotal} color="var(--color-info)" />
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export default AptitudeTracker;
