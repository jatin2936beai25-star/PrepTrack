import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/common/Card';

function NotFound() {
  return (
    <div className="notfound-container">
      <Card className="notfound-card">
        <span className="notfound-icon">🛸</span>
        <h1 className="notfound-code">404</h1>
        <h2 className="notfound-title">Page Not Found</h2>
        <p className="notfound-desc">
          The page or tracker module you are looking for does not exist or has been moved.
        </p>
        <div style={{ marginTop: '20px' }}>
          <Link to="/dashboard" className="notfound-btn">
            ← Return to Dashboard
          </Link>
        </div>
      </Card>
    </div>
  );
}

export default NotFound;
