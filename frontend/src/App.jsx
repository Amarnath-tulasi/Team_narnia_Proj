import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { useReducedMotion } from './hooks/useEnvironment';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SurpriseModal from './components/SurpriseModal';
import PortalTransition from './components/PortalTransition';
import HomePage from './pages/HomePage';
import PlayWorldPage from './pages/PlayWorldPage';
import LearnWorldPage from './pages/LearnWorldPage';
import DiscoveryWorldPage from './pages/DiscoveryWorldPage';
import { getSurprise } from './services/api';
import { ThemeProvider } from './context/ThemeContext';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function MultiverseApp() {
  const navigate = useNavigate();
  const reduced = useReducedMotion();
  const [transitionWorld, setTransitionWorld] = useState(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalItem, setModalItem] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);

  const handleSurprise = useCallback(async () => {
    setModalOpen(true);
    setModalLoading(true);
    try {
      const data = await getSurprise();
      setModalItem(data);
    } finally {
      setModalLoading(false);
    }
  }, []);

  const handleOpenSpotlight = useCallback((item) => {
    setModalItem(item);
    setModalLoading(false);
    setModalOpen(true);
  }, []);

  const handleEnterWorld = useCallback(
    (world) => {
      if (!world || transitionWorld) return;
      if (reduced) navigate(world.route);
      else setTransitionWorld(world);
    },
    [navigate, reduced, transitionWorld]
  );

  const handleTransitionComplete = useCallback(() => {
    setTransitionWorld(null);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#080a18] text-[#f3f0ff]">
      <ScrollToTop />
      <Navbar onSurprise={handleSurprise} onNavigateWorld={handleEnterWorld} />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={<HomePage onEnterWorld={handleEnterWorld} onSurprise={handleSurprise} />}
          />
          <Route path="/games" element={<PlayWorldPage onOpenSpotlight={handleOpenSpotlight} />} />
          <Route path="/learning" element={<LearnWorldPage />} />
          <Route
            path="/experiments"
            element={<DiscoveryWorldPage group="experiment" onOpenSpotlight={handleOpenSpotlight} />}
          />
          <Route
            path="/explore"
            element={<DiscoveryWorldPage group="explore" onOpenSpotlight={handleOpenSpotlight} />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer onEnterWorld={handleEnterWorld} />

      <SurpriseModal
        isOpen={modalOpen}
        item={modalItem}
        loading={modalLoading}
        onClose={() => setModalOpen(false)}
        onReroll={handleSurprise}
        onEnterWorld={handleEnterWorld}
      />

      <PortalTransition world={transitionWorld} reduced={reduced} onComplete={handleTransitionComplete} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <MultiverseApp />
        </BrowserRouter>
      </MotionConfig>
    </ThemeProvider>
  );
}
