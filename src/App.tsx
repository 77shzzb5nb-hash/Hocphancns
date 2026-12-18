import { MotionConfig } from 'framer-motion';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import AboutMePage from './pages/AboutMePage';
import ProjectsPage from './pages/ProjectsPage';
import ConclusionPage from './pages/ConclusionPage';
import Project01Page from './pages/Project01Page';
import Project02Page from './pages/Project02Page';
import Project03Page from './pages/Project03Page';
import Project04Page from './pages/Project04Page';
import Project05Page from './pages/Project05Page';
import Project06Page from './pages/Project06Page';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <HashRouter>
        <ScrollToTop />
        <Layout>
          <Routes>
            {/* 03 Main Pages */}
            <Route path="/" element={<AboutMePage />} />
            <Route path="/about" element={<AboutMePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/conclusion" element={<ConclusionPage />} />

            {/* 06 Individual Project Subpages */}
            <Route path="/projects/project-01" element={<Project01Page />} />
            <Route path="/projects/project-02" element={<Project02Page />} />
            <Route path="/projects/project-03" element={<Project03Page />} />
            <Route path="/projects/project-04" element={<Project04Page />} />
            <Route path="/projects/project-05" element={<Project05Page />} />
            <Route path="/projects/project-06" element={<Project06Page />} />

            {/* Fallback to About Me */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </HashRouter>
    </MotionConfig>
  );
}
