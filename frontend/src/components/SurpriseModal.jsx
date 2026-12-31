import SurpriseReels, { discoveryWorld } from './SurpriseReels';
import { SaveButton } from './Cabinet';
import { WORLDS } from '../data/worlds';
import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, RefreshCw, Sparkles, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const ACCENT_STYLES = {
  play: { color: '#9d7aff', glow: 'rgba(157,122,255,0.45)', label: 'Clockwork Arcade' },
  blue: { color: '#4cc9ff', glow: 'rgba(76,201,255,0.45)', label: 'Clockwork Arcade' },
  learn: { color: '#f4c96b', glow: 'rgba(244,201,107,0.45)', label: 'Curiosity Archive' },
  green: { color: '#f4c96b', glow: 'rgba(244,201,107,0.45)', label: 'Curiosity Archive' },
  experiment: { color: '#e066ff', glow: 'rgba(224,102,255,0.45)', label: 'Invention Lab' },
  purple: { color: '#e066ff', glow: 'rgba(224,102,255,0.45)', label: 'Invention Lab' },
  explore: { color: '#65e4e0', glow: 'rgba(53,214,255,0.45)', label: 'Discovery Deck' },
  bronze: { color: '#3df5c4', glow: 'rgba(61,245,196,0.42)', label: 'Discovery Deck' },
};

export default function SurpriseModal({ isOpen, item, loading, spinning, onFinish, onClose, onEnterWorld, onReroll }) {
  const navigate = useNavigate();
  const { theme: colorMode } = useTheme();
  const isLight = colorMode === 'light';

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const theme = ACCENT_STYLES[item?.accent] || ACCENT_STYLES.play;

  const handleOpen = () => {
    if (!item?.url) return;
    if (item.external) {
      window.open(item.url, '_blank', 'noopener,noreferrer');
    } else if (item.url.startsWith('/topics/') && item.live) {
      // Flask deep-dive route
      window.location.href = item.url;
    } else {
      onClose();
      const world = WORLDS.find(w => w.route === item.url.split('?')[0]);
      if (world) onEnterWorld({ ...world, route: item.url });
      else navigate(item.url);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#02030b]/80 backdrop-blur-lg"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="portal-relic-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 12 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className={spinning ? "relative w-full max-w-md" : `relative w-full max-w-lg max-h-[90svh] overflow-y-auto rounded-3xl p-6 sm:p-8 border ${
              isLight
                ? 'bg-gradient-to-b from-[#ffffff] via-[#faf8f4] to-[#f2eee6] border-[#9a7228]/25 text-[#181a20]'
                : 'bg-gradient-to-b from-[#130f31]/95 via-[#0b0d24]/95 to-[#070817]/95 border-white/15'
            }`}
            style={spinning ? undefined : {
              boxShadow: isLight
                ? '0 28px 70px rgba(24, 26, 32, 0.16), 0 4px 16px rgba(154, 114, 40, 0.08)'
                : `0 0 80px ${theme.glow}, 0 28px 80px rgba(0,0,0,0.8)`,
            }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close portal discovery"
              autoFocus
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/20 hover:bg-black/35 transition-colors"
              style={{ color: spinning || !isLight ? "#fff" : "#171326" }}
            >
              <X className="w-4 h-4" />
            </button>

            {spinning ? <SurpriseReels item={item} onFinish={onFinish} /> : <>
              <div className="relative flex flex-wrap items-center gap-2 mb-5 pr-8">
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold tracking-[0.16em] uppercase border"
                  style={{
                    color: theme.color,
                    borderColor: `${theme.color}66`,
                    background: `${theme.color}1a`,
                  }}
                >
                  <Sparkles className="w-3 h-3" />
                  {loading ? 'Surprise Me' : item?.label || theme.label}
                </span>
                {!loading && item?.category && (
                  <span className="px-3 py-1 rounded-full text-[11px] tracking-[0.12em] uppercase text-slate-300 border border-white/10 bg-white/5">
                    {item.category}
                  </span>
                )}
              </div>

              {loading ? (
                <div role="status" className="relative space-y-4">
                  <p id="portal-relic-title" className="font-display">Finding your surprise...</p>
                  <div className="skeleton h-8 w-4/5" />
                  <div className="skeleton h-4" />
                  <div className="skeleton h-4 w-2/3" />
                </div>
              ) : (
                <div className="relative">
                  {item?.jackpot && <p className="mb-2 font-display text-sm tracking-widest text-[var(--gold)]">✦ Curiosity Jackpot ✦</p>}
                  <h2
                    id="portal-relic-title"
                    className="font-display text-2xl sm:text-3xl font-semibold tracking-wide text-white leading-tight"
                  >
                    {item?.title || 'Unexpected Discovery'}
                  </h2>
                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                    {item?.description}
                  </p>

                  {item?.url && item.kind !== "fallback" && (
                    <SaveButton description={item.description} world={discoveryWorld(item)} url={item.articleUrl || item.url} title={item.title} className="mt-5" />
                  )}
                  <div className="mt-5 flex flex-col sm:flex-row gap-3">
                    <button
                      type="button"
                      onClick={handleOpen}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs tracking-[0.18em] uppercase font-bold text-[#06081a] transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98]"
                      style={{
                        background: `linear-gradient(120deg, ${theme.color}, #eef2ff)`,
                        boxShadow: `0 0 28px ${theme.glow}`,
                      }}
                    >
                      {item?.action_text || 'Enter Portal'}
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={onReroll}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs tracking-[0.16em] uppercase font-semibold text-slate-100 border border-white/20 bg-white/5 hover:bg-white/12 transition-colors"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Spin Again
                    </button>
                  </div>
                </div>
              )}
            </>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
