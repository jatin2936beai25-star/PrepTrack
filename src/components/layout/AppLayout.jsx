import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import Breadcrumbs from '../common/Breadcrumbs';
import './AppLayout.css';

function AppLayout() {
  const location = useLocation();
  const isIdeRoute =
    location.pathname.startsWith('/practice/') && location.pathname !== '/practice';

  return (
    <div className="app-layout">
      <Navbar />

      <div className="app-body">
        <Sidebar />

        <div className="app-main-wrapper">
          <main
            className={`app-main ${isIdeRoute ? 'app-main-ide' : ''}`}
            id="main-content"
            aria-label="Main content"
          >
            {!isIdeRoute && <Breadcrumbs />}
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}

export default AppLayout;
