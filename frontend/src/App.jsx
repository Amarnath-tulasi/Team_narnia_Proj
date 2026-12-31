import { useCallback, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { useReducedMotion } from './hooks/useEnvironment';
import CabinetPage, { CabinetProvider } from './components/Cabinet';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SurpriseModal from './components/SurpriseModal';
import PortalTransition from './components/PortalTransition';
import HomePage from './pages/HomePage';
import PlayWorldPage from './pages/PlayWorldPage';
import LearnWorldPage from './pages/LearnWorldPage';
import TopicPage from './pages/TopicPage';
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

  const request = useRef(0);
  const [spinning, setSpinning] = useState(false);
  const finishSpin = useCallback(() => setSpinning(false), []);
  const closeModal = useCallback(() => {
    request.current++;
    setModalOpen(false);
    setSpinning(false);
  }, []);

  const handleSurprise = useCallback(async () => {
    const id = ++request.current;
    setModalItem(null);
    setSpinning(true);
    setModalOpen(true);
    setModalLoading(true);
    try {
      const data = await getSurprise();
      if (id === request.current) {
        setModalItem({ ...data, jackpot: data.kind !== 'fallback' && Math.random() < 0.3 });
      }
    } finally {
      if (id === request.current) setModalLoading(false);
    }
  }, []);

  const handleOpenSpotlight = useCallback((item) => {
    request.current++;
    setSpinning(false);
    setModalItem(item);
    setModalLoading(false);
    setModalOpen(true);
  }, []);

  const handleEnterWorld = useCallback(
    (world, discovery) => {
      if (!world || transitionWorld) return;
      if (reduced) {
        navigate(world.route);
        if (discovery) handleOpenSpotlight(discovery);
      } else setTransitionWorld({ ...world, discovery });
    },
    [navigate, reduced, transitionWorld, handleOpenSpotlight]
  );

  const handleTransitionComplete = useCallback(() => {
    if (transitionWorld?.discovery) handleOpenSpotlight(transitionWorld.discovery);
    setTransitionWorld(null);
  }, [transitionWorld, handleOpenSpotlight]);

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
          <Route path="/cabinet" element={<CabinetPage />} />
          <Route path="/games" element={<PlayWorldPage onOpenSpotlight={handleOpenSpotlight} />} />
          <Route path="/learning" element={<LearnWorldPage />} />
          <Route path="/topics/:topicId" element={<TopicPage />} />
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
        onClose={closeModal}
        spinning={spinning && !reduced && modalItem?.kind !== "fallback"}
        onFinish={finishSpin}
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
          <CabinetProvider>
            <MultiverseApp />
          </CabinetProvider>
        </BrowserRouter>
      </MotionConfig>
    </ThemeProvider>
  );
}
