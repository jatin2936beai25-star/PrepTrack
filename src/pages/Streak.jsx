import React from 'react';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import { streak } from '../data/sampleData';
import './Streak.css';

function Streak() {
  const days = Object.entries(streak.activity);

  return (
    <div className="page" style={{ maxWidth: '700px' }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Streak & Discipline</h1>
          <p className="page-subtitle">Track your daily study consistency.</p>
        </div>
        <Badge variant="warning">🔥 {streak.current} Days</Badge>
      </div>

      <div className="streak-stats">
        <Card title="Current Streak" subtitle="Consecutive active days">
          <span className="streak-num">🔥 {streak.current} Days</span>
        </Card>
        <Card title="Longest Record" subtitle="Personal best streak">
          <span className="streak-num">🏆 {streak.longest} Days</span>
        </Card>
      </div>

      <Card title="📅 Recent Activity Heatmap" subtitle="Tasks completed per day">
        <div className="streak-heat-grid">
          {days.map(([date, count]) => (
            <div key={date} className={`streak-cell ${count > 0 ? 'streak-active' : ''}`} title={`${date}: ${count} tasks`}>
              <span>{date.slice(5)}</span>
              <strong>{count}</strong>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export default Streak;
