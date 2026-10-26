import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import Breadcrumbs from '../common/Breadcrumbs';
import './AppLayout.css';

function AppLayout() {
  return (
    <div className="app-layout">
      <Navbar />

      <div className="app-body">
        <Sidebar />

        <div className="app-main-wrapper">
          <main className="app-main" id="main-content" aria-label="Main content">
            <Breadcrumbs />
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}

export default AppLayout;
