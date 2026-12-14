import React from 'react';
import { Routes, Route } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import ProtectedRoute from './components/common/ProtectedRoute';

import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import DsaTracker from './pages/dsa/DsaTracker';
import DsaCategoryDetail from './pages/dsa/DsaCategoryDetail';
import PracticeList from './pages/practice/PracticeList';
import PracticeWorkspace from './pages/practice/PracticeWorkspace';
import AptitudeTracker from './pages/aptitude/AptitudeTracker';
import AptitudeSectionDetail from './pages/aptitude/AptitudeSectionDetail';
import PlatformPage from './pages/platforms/PlatformPage';
import Roadmap from './pages/Roadmap';
import Goals from './pages/Goals';
import Streak from './pages/Streak';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/goals" element={<Goals />} />
          <Route path="/streak" element={<Streak />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />

          {/* DSA Practice Set & Detail */}
          <Route path="/dsa" element={<DsaTracker />} />
          <Route path="/dsa/:categoryId" element={<DsaCategoryDetail />} />

          {/* Interactive Coding Practice IDE */}
          <Route path="/practice" element={<PracticeList />} />
          <Route path="/practice/:problemId" element={<PracticeWorkspace />} />

          {/* Aptitude Tracker & Detail */}
          <Route path="/aptitude" element={<AptitudeTracker />} />
          <Route path="/aptitude/:sectionId" element={<AptitudeSectionDetail />} />

          {/* External Coding Platform Hubs (Coming Soon) */}
          <Route path="/platforms/:platformId" element={<PlatformPage />} />
          <Route path="/leetcode" element={<PlatformPage directId="leetcode" />} />
          <Route path="/codeforces" element={<PlatformPage directId="codeforces" />} />
          <Route path="/geeksforgeeks" element={<PlatformPage directId="geeksforgeeks" />} />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
