import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';

// Lazy load Pages
const HomePage = lazy(() => import('./pages/HomePage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));

// Components
import Layout from './components/layout/Layout';
import ErrorBoundary from './components/common/ErrorBoundary';
import SoftwareBackdrop from './components/common/SoftwareBackdrop';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { useEffect } from 'react';

// Premium custom double ring spinner loader
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-black">
    <div className="flex flex-col items-center gap-4">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 border-4 border-primary/20 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <div className="absolute inset-2 border-4 border-secondary/20 rounded-full"></div>
        <div className="absolute inset-2 border-4 border-secondary border-b-transparent rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1s' }}></div>
      </div>
      <span className="text-gray-400 text-sm font-medium tracking-widest animate-pulse">LOADING</span>
    </div>
  </div>
);

function Shell() {
  const { track } = usePortfolio();
  const isIt = track === 'it';

  // Scrollbar / selection / page backdrop follow the active identity.
  useEffect(() => {
    document.documentElement.classList.toggle('it-mode', isIt);
    document.title = isIt
      ? 'Abdalla Elnagar — System Administrator'
      : 'Abdalla Elnagar — Software Engineer';
    window.scrollTo({ top: 0 });
  }, [isIt]);

  return (
      <div className={`min-h-screen relative overflow-x-hidden ${isIt ? 'bg-[#020617]' : 'bg-[#050b14]'}`}>
        {/* Editorial product-studio backdrop belongs to the software identity only */}
        {!isIt && <SoftwareBackdrop />}
        
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: isIt
              ? {
                  background: 'rgba(4, 16, 31, 0.92)',
                  color: '#e0f2fe',
                  border: '1px solid rgba(103, 232, 249, 0.4)',
                  borderRadius: '16px',
                  backdropFilter: 'blur(12px)',
                }
              : {
                  background: '#000000',
                  color: '#fff',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px',
                },
          }}
        />
        <AnimatePresence mode="wait">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Layout />}>
                <Route index element={<HomePage />} />
                <Route path="projects" element={<ProjectsPage />} />
                <Route path="projects/:id" element={<ProjectDetailPage />} />
              </Route>

              {/* 404 Route */}
              <Route path="admin" element={<AdminPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </AnimatePresence>
      </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <PortfolioProvider>
        <Shell />
      </PortfolioProvider>
    </ErrorBoundary>
  );
}

export default App;