import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import Card from '../../components/common/Card';
import ProgressBar from '../../components/common/ProgressBar';
import Badge from '../../components/common/Badge';
import Checklist from '../../components/common/Checklist';
import { selectAptitudeSections, toggleAptitudeTopic } from '../../redux/slices/progressSlice';

function AptitudeSectionDetail() {
  const { sectionId } = useParams();
  const dispatch = useDispatch();
  const sections = useSelector(selectAptitudeSections);
  const sectionData = sections.find((s) => s.id === sectionId);

  if (!sectionData) {
    return (
      <div className="page" style={{ maxWidth: '700px' }}>
        <Link to="/aptitude" className="link-back">← Back to Aptitude</Link>
        <Card title="Section Not Found">Section '{sectionId}' does not exist.</Card>
      </div>
    );
  }

  const topics = sectionData.topics;
  const total = topics.length;
  const solved = topics.filter((t) => t.done).length;
  const pct = total > 0 ? Math.round((solved / total) * 100) : 0;

  const handleToggle = (topicId) => {
    dispatch(toggleAptitudeTopic({ sectionId, topicId }));
  };

  return (
    <div className="page" style={{ maxWidth: '700px' }}>
      <Link to="/aptitude" className="link-back">← Back to Aptitude</Link>

      <div className="page-header">
        <div>
          <h1 className="page-title">{sectionData.name}</h1>
          <p className="page-subtitle">{solved} of {total} topics mastered</p>
        </div>
        <Badge variant={pct === 100 ? 'success' : pct > 0 ? 'info' : 'default'}>{pct}% Done</Badge>
      </div>

      <Card title="Section Progress" subtitle="Updates live across Dashboard & Aptitude Tracker via Redux">
        <ProgressBar value={solved} total={total} color="var(--color-info)" />
      </Card>

      <Card title="Topic Checklist" subtitle="Check off mastered formulas and topics">
        <Checklist items={topics} onToggle={handleToggle} />
      </Card>
    </div>
  );
}

export default AptitudeSectionDetail;
