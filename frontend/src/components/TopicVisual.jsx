// Specific symbolic visual banners tailored to each Knowledge Kingdom topic in /learning.

function VoynichVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[radial-gradient(ellipse_at_center,rgba(244,201,107,0.28),#151028_78%)]">
      {/* Open ancient illustrated manuscript */}
      <div className="flex gap-1 drop-shadow-[0_0_24px_rgba(244,201,107,0.28)]">
        <div className="w-16 h-20 rounded-l-md bg-amber-100/90 border border-amber-700/40 p-2 flex flex-col justify-between">
          <div className="h-1 bg-amber-800/45 rounded w-3/4" />
          <div className="h-1 bg-amber-800/45 rounded w-full" />
          <div className="h-1 bg-amber-800/45 rounded w-2/3" />
          <div className="h-1 bg-amber-800/45 rounded w-5/6" />
          <div className="w-4 h-4 rounded-full bg-emerald-700/55 mx-auto" />
        </div>
        <div className="w-16 h-20 rounded-r-md bg-amber-50/90 border border-amber-700/40 p-2 flex flex-col justify-between">
          <div className="h-1 bg-amber-900/40 rounded w-full" />
          <div className="h-1 bg-amber-900/40 rounded w-2/3" />
          <div className="h-1 bg-amber-900/40 rounded w-4/5" />
          <div className="h-1 bg-amber-900/40 rounded w-1/2" />
          <div className="h-1 bg-amber-900/40 rounded w-5/6" />
        </div>
      </div>
    </div>
  );
}

function DyatlovPassVisual() {
  return (
    <div className="relative w-full h-full bg-[linear-gradient(180deg,#0f172a_0%,#1e293b_64%,#090d1a_100%)] overflow-hidden">
      <svg viewBox="0 0 280 130" className="w-full h-full" aria-hidden="true">
        <polygon points="10,120 88,36 164,120" fill="#334155" />
        <polygon points="118,120 198,28 278,120" fill="#1e293b" />
        <polygon points="88,36 106,56 72,56" fill="#e2e8f0" opacity="0.85" />
        <polygon points="198,28 220,54 178,54" fill="#cbd5e1" opacity="0.75" />
        {/* Warm glowing lone tent */}
        <polygon points="122,108 144,82 164,108" fill="#fbbf24" opacity="0.92" />
      </svg>
    </div>
  );
}

function DeadInternetVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.28),#070918_76%)]">
      <svg viewBox="0 0 240 120" className="w-52 h-24" aria-hidden="true">
        <line x1="50" y1="60" x2="120" y2="28" stroke="#c084fc" strokeOpacity="0.45" strokeWidth="1.5" />
        <line x1="50" y1="60" x2="120" y2="92" stroke="#c084fc" strokeOpacity="0.45" strokeWidth="1.5" />
        <line x1="120" y1="28" x2="190" y2="60" stroke="#7dd3fc" strokeOpacity="0.45" strokeWidth="1.5" />
        <line x1="120" y1="92" x2="190" y2="60" stroke="#7dd3fc" strokeOpacity="0.45" strokeWidth="1.5" />
        {[
          [50, 60, '#94a3b8'],
          [120, 28, '#a855f7'],
          [120, 92, '#a855f7'],
          [190, 60, '#38bdf8'],
        ].map(([cx, cy, stroke], i) => (
          <g key={i}>
            <rect x={cx - 12} y={cy - 10} width="24" height="20" rx="5" fill="#131630" stroke={stroke} strokeWidth="2" />
            <circle cx={cx - 4} cy={cy - 1} r="2" fill={stroke} />
            <circle cx={cx + 4} cy={cy - 1} r="2" fill={stroke} />
          </g>
        ))}
      </svg>
    </div>
  );
}

function SimulationVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#060916] overflow-hidden">
      <div className="font-mono text-[10px] leading-4 tracking-[0.28em] text-violet-300/55 text-center select-none">
        <div>01001 10110 01101</div>
        <div className="text-cyan-300/80">11010 01011 10010</div>
        <div>00111 10100 01110</div>
        <div className="text-violet-200/75">10101 00110 11001</div>
      </div>
    </div>
  );
}

function ComputerBugVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.24),#0a1024_76%)]">
      <div className="relative flex items-center gap-3 px-4 py-2 rounded-xl border border-sky-300/35 bg-[#0f172a]/80 font-mono text-xs text-sky-200">
        <span>RELAY #70</span>
        <span className="text-lg">🦋</span>
      </div>
    </div>
  );
}

function ZeroKnowledgeVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.26),#070a1c_76%)]">
      <div className="w-16 h-14 rounded-xl border-2 border-sky-300/70 bg-sky-500/15 flex items-center justify-center shadow-[0_0_24px_rgba(56,189,248,0.35)] relative">
        <div className="absolute -top-6 w-9 h-7 rounded-t-full border-2 border-b-0 border-sky-300/70" />
        <span className="w-3 h-4 rounded-full bg-amber-200 shadow-[0_0_10px_#fde68a]" />
      </div>
    </div>
  );
}

function JellyfishVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[linear-gradient(180deg,#083344_0%,#061428_100%)]">
      <svg viewBox="0 0 100 100" className="w-20 h-20 drop-shadow-[0_0_18px_rgba(94,234,212,0.7)]" aria-hidden="true">
        <path d="M22 46 C22 18, 78 18, 78 46 Z" fill="rgba(94,234,212,0.4)" stroke="#5eead4" strokeWidth="2" />
        <path d="M36 46 Q30 66 38 84" fill="none" stroke="#5eead4" strokeWidth="1.6" />
        <path d="M50 46 Q56 68 48 88" fill="none" stroke="#a5f3fc" strokeWidth="1.6" />
        <path d="M64 46 Q58 66 66 84" fill="none" stroke="#5eead4" strokeWidth="1.6" />
      </svg>
    </div>
  );
}

function QuantumVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[radial-gradient(ellipse_at_center,rgba(94,234,212,0.24),#080d22_76%)]">
      <svg viewBox="0 0 240 110" className="w-48 h-24" aria-hidden="true">
        <path d="M48 55 Q84 22 120 55 T192 55" fill="none" stroke="#67e8f9" strokeWidth="2" strokeDasharray="4 4" />
        <circle cx="48" cy="55" r="14" fill="#0e7490" stroke="#67e8f9" strokeWidth="2" />
        <circle cx="192" cy="55" r="14" fill="#6b21a8" stroke="#e879f9" strokeWidth="2" />
      </svg>
    </div>
  );
}

function AntikytheraVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(217,119,6,0.3),#18120c_76%)]">
      <span className="w-16 h-16 rounded-full border-4 border-dashed border-amber-400/75 shadow-[0_0_24px_rgba(217,119,6,0.45)] flex items-center justify-center">
        <span className="w-7 h-7 rounded-full border-2 border-amber-200/80" />
      </span>
    </div>
  );
}

function EmuWarVisual() {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-end bg-[linear-gradient(180deg,#7c2d12_0%,#c2410c_54%,#1c1917_54%,#1c1917_100%)]">
      <span className="absolute top-4 right-8 w-10 h-10 rounded-full bg-amber-200/90 shadow-[0_0_20px_#fde68a]" />
      <span className="font-mono text-[9px] tracking-[0.28em] uppercase text-amber-100/90 mb-5">
        1932 · AUSTRALIA
      </span>
    </div>
  );
}

function BaaderMeinhofVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(244,114,182,0.28),#160b24_76%)]">
      {[84, 58, 34].map((s, i) => (
        <span
          key={s}
          className="absolute rounded-full border-2"
          style={{ width: `${s}px`, height: `${s}px`, borderColor: i === 2 ? '#f9a8d4' : 'rgba(244,114,182,0.45)' }}
        />
      ))}
      <span className="w-3 h-3 rounded-full bg-white shadow-[0_0_14px_#f472b6]" />
    </div>
  );
}

function MandelaVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center gap-3 bg-[radial-gradient(ellipse_at_center,rgba(244,114,182,0.22),#110c24_76%)]">
      <span className="w-12 h-12 rounded-full border-2 border-pink-300/75 bg-pink-500/20 flex items-center justify-center font-display text-sm text-pink-100">A</span>
      <span className="font-mono text-xs text-slate-400">≠</span>
      <span className="w-12 h-12 rounded-full border-2 border-sky-300/75 bg-sky-500/20 flex items-center justify-center font-display text-sm text-sky-100">B</span>
    </div>
  );
}

function FermiParadoxVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[radial-gradient(ellipse_at_top,rgba(129,140,248,0.3),#050714_76%)]">
      <div className="absolute inset-0 starfield-subtle opacity-80" />
      <span className="relative font-mono text-[10px] tracking-[0.34em] uppercase text-indigo-200/90 px-3 py-1 rounded-full border border-indigo-300/35 bg-indigo-950/60">
        NO SIGNAL
      </span>
    </div>
  );
}

function GreatAttractorVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(253,230,138,0.5)_0%,rgba(129,140,248,0.38)_28%,#060814_74%)]">
      <svg viewBox="0 0 220 120" className="w-52 h-28 opacity-85" aria-hidden="true">
        <ellipse cx="110" cy="60" rx="80" ry="22" fill="none" stroke="#c7d2fe" strokeWidth="1.4" transform="rotate(-14 110 60)" />
        <ellipse cx="110" cy="60" rx="52" ry="14" fill="none" stroke="#fde68a" strokeWidth="1.4" transform="rotate(18 110 60)" />
        <circle cx="110" cy="60" r="10" fill="#fef3c7" />
      </svg>
    </div>
  );
}

const TOPIC_MAP = {
  'The Voynich Manuscript': VoynichVisual,
  'The Dyatlov Pass Incident': DyatlovPassVisual,
  'The Dead Internet Theory': DeadInternetVisual,
  'The Simulation Hypothesis': SimulationVisual,
  'The First Computer Bug': ComputerBugVisual,
  'Zero-Knowledge Proofs': ZeroKnowledgeVisual,
  'The Immortal Jellyfish': JellyfishVisual,
  'Quantum Entanglement': QuantumVisual,
  'The Antikythera Mechanism': AntikytheraVisual,
  'The Great Emu War': EmuWarVisual,
  'The Baader-Meinhof Phenomenon': BaaderMeinhofVisual,
  'The Mandela Effect': MandelaVisual,
  'The Fermi Paradox': FermiParadoxVisual,
  'The Great Attractor': GreatAttractorVisual,
};

const REALM_FALLBACK = {
  Mysteries: 'radial-gradient(ellipse at 50% 45%, rgba(244,201,107,0.34), #0f122b 76%)',
  'Conspiracy Theories': 'radial-gradient(ellipse at 50% 45%, rgba(192,132,252,0.32), #0f122b 76%)',
  Technology: 'radial-gradient(ellipse at 50% 45%, rgba(56,189,248,0.32), #0f122b 76%)',
  Science: 'radial-gradient(ellipse at 50% 45%, rgba(94,234,212,0.3), #0f122b 76%)',
  History: 'radial-gradient(ellipse at 50% 45%, rgba(217,119,6,0.32), #0f122b 76%)',
  Psychology: 'radial-gradient(ellipse at 50% 45%, rgba(244,114,182,0.3), #0f122b 76%)',
  'Space & Cosmos': 'radial-gradient(ellipse at 50% 45%, rgba(129,140,248,0.36), #090c20 76%)',
};

export default function TopicVisual({ title, categoryName }) {
  const Visual = TOPIC_MAP[title];

  return (
    <div className="relative w-full h-32 overflow-hidden border-b border-amber-200/15">
      <div className="w-full h-full transition-transform duration-500 group-hover:scale-105">
        {Visual ? (
          <Visual />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center px-4"
            style={{ background: REALM_FALLBACK[categoryName] || REALM_FALLBACK.Mysteries }}
          >
            <span className="font-display text-xs tracking-[0.22em] uppercase text-amber-100/90 text-center">
              {categoryName || 'Knowledge'}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
