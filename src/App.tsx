import { lazy, Suspense, useState } from 'react';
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
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { useEffect } from 'react';

// Blue AE loader matching the current site identity (replaces old black spinner)
const PageLoader = () => {
  const [skipped, setSkipped] = useState(false);
  if (skipped) return <div className="min-h-screen" style={{background:'radial-gradient(circle at 20% 15%, rgba(29,79,224,.42), transparent 45%), #0d0f14'}} aria-hidden="true" />;
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden" role="status" aria-label="Loading" onClick={() => setSkipped(true)}
      style={{background:'radial-gradient(circle at 18% 12%, rgba(29,79,224,.48), transparent 46%), radial-gradient(circle at 85% 88%, rgba(125,180,255,.22), transparent 42%), #0d0f14', color:'#f7f4ec', cursor:'pointer'}}>
      <div className="absolute inset-0 opacity-[.14]" style={{backgroundImage:'linear-gradient(rgba(125,180,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(125,180,255,.5) 1px, transparent 1px)', backgroundSize:'72px 72px'}} />
      <div className="relative flex flex-col items-center gap-5 px-6 text-center">
        <img src="/logo.png" alt="AE" className="h-20 w-auto animate-pulse" style={{filter:'brightness(1.9) drop-shadow(0 18px 44px rgba(29,79,224,.65))'}} />
        <div style={{fontFamily:'Archivo, sans-serif', fontWeight:850, letterSpacing:'-.02em', fontSize:'clamp(1.6rem,5vw,2.8rem)', lineHeight:1}}>ABDALLA <span style={{color:'#7db4ff'}}>ELNAGAR</span></div>
        <div className="w-56 h-1 rounded-full overflow-hidden" style={{background:'rgba(247,244,236,.16)'}}>
          <div className="h-full rounded-full" style={{width:'55%', background:'linear-gradient(90deg,#1d4fe0,#7db4ff)', animation:'ae-load 1.1s ease-in-out infinite alternate'}} />
        </div>
        <span className="text-xs font-bold tracking-[.34em]" style={{color:'rgba(247,244,236,.72)'}}>BUILD · SOLVE · SCALE</span>
        <button type="button" onClick={(e)=>{e.stopPropagation(); setSkipped(true);}} className="mt-1 px-4 py-2 rounded-full text-sm font-bold" style={{border:'1px solid rgba(247,244,236,.4)', background:'rgba(13,15,20,.35)'}}>Skip</button>
      </div>
      <style>{`@keyframes ae-load{from{transform:translateX(-70%)}to{transform:translateX(150%)}} @media (prefers-reduced-motion: reduce){*{animation:none!important}}`}</style>
    </div>
  );
};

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
      <div className={`min-h-screen relative overflow-x-clip ${isIt ? 'bg-[#020617]' : 'bg-[#f3f0e9]'}`}>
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
                  background: '#12141a',
                  color: '#f7f4ec',
                  border: '1px solid rgba(18, 20, 26, 0.2)',
                  borderRadius: '14px',
                  fontFamily: 'Inter, system-ui, sans-serif',
                  fontWeight: 600,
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