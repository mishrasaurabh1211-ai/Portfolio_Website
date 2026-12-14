import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';

const ProjectsPage = lazy(() => import('./pages/Projects/ProjectsPage'));
const ProjectDetails = lazy(() => import('./pages/Projects/ProjectDetails'));
const Resume = lazy(() => import('./pages/Resume/Resume'));
const Experience = lazy(() => import('./pages/Experience/Experience'));
const Certificates = lazy(() => import('./pages/Certificates/Certificates'));

function RouteLoader() {
  return (
    <div
      role="status"
      style={{
        padding: '2.5rem',
        textAlign: 'center',
        color: 'var(--text-secondary)',
      }}
    >
      Loading section...
    </div>
  );
}

export default function App() {
  return (
    <Suspense fallback={<RouteLoader />}>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/projects" replace />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="projects/:projectId" element={<ProjectDetails />} />
          <Route path="resume" element={<Resume />} />
          <Route path="experience" element={<Experience />} />
          <Route path="certificates" element={<Certificates />} />
          <Route path="*" element={<Navigate to="/projects" replace />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
