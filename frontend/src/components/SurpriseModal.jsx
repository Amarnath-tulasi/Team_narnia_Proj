import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, RefreshCw, Sparkles, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const ACCENT_STYLES = {
  play: { color: '#9d7aff', glow: 'rgba(157,122,255,0.45)', label: 'Gaming Dimension' },
  blue: { color: '#4cc9ff', glow: 'rgba(76,201,255,0.45)', label: 'Gaming Dimension' },
  learn: { color: '#f4c96b', glow: 'rgba(244,201,107,0.45)', label: 'Knowledge Kingdom' },
  green: { color: '#f4c96b', glow: 'rgba(244,201,107,0.45)', label: 'Knowledge Kingdom' },
  experiment: { color: '#e066ff', glow: 'rgba(224,102,255,0.45)', label: 'Experimental Dimension' },
  purple: { color: '#e066ff', glow: 'rgba(224,102,255,0.45)', label: 'Experimental Dimension' },
  explore: { color: '#35d6ff', glow: 'rgba(53,214,255,0.45)', label: 'Discovery Dimension' },
  bronze: { color: '#3df5c4', glow: 'rgba(61,245,196,0.42)', label: 'Discovery Dimension' },
};

export default function SurpriseModal({ isOpen, item, loading, onClose, onReroll }) {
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
      navigate(item.url);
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
            className={`relative w-full max-w-lg rounded-3xl p-7 sm:p-8 border overflow-hidden ${
              isLight
                ? 'bg-gradient-to-b from-white/95 via-[#f7f3ff]/96 to-[#efe8ff]/95 border-violet-300/45 text-[#171133]'
                : 'bg-gradient-to-b from-[#130f31]/95 via-[#0b0d24]/95 to-[#070817]/95 border-white/15'
            }`}
            style={{
              boxShadow: isLight
                ? `0 28px 80px rgba(76, 29, 149, 0.22), 0 0 40px ${theme.glow}`
                : `0 0 80px ${theme.glow}, 0 28px 80px rgba(0,0,0,0.8)`,
            }}
          >
            {/* Rotating halo glow */}
            <div
              className="pointer-events-none absolute -top-28 -right-24 w-64 h-64 rounded-full blur-3xl opacity-45"
              style={{ background: theme.color }}
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-20 w-52 h-52 rounded-full blur-3xl opacity-25"
              style={{ background: '#4cc9ff' }}
            />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close portal discovery"
              className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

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
                {item?.label || theme.label}
              </span>
              {item?.category && (
                <span className="px-3 py-1 rounded-full text-[11px] tracking-[0.12em] uppercase text-slate-300 border border-white/10 bg-white/5">
                  {item.category}
                </span>
              )}
            </div>

            {loading ? (
              <div className="relative py-10 flex flex-col items-center gap-4 text-center">
                <div
                  className="w-14 h-14 rounded-full border-2 border-transparent animate-spin"
                  style={{ borderTopColor: theme.color, borderRightColor: '#38bdf8' }}
                />
                <p className="font-display text-lg tracking-[0.16em] text-violet-100">
                  Opening a random rift...
                </p>
              </div>
            ) : (
              <div className="relative">
                <h2
                  id="portal-relic-title"
                  className="font-display text-2xl sm:text-3xl font-semibold tracking-wide text-white leading-tight"
                >
                  {item?.title || 'Unexpected Discovery'}
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                  {item?.description}
                </p>

                <div className="mt-7 flex flex-col sm:flex-row gap-3">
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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
